#!/usr/bin/env python3
"""Generate and validate the site's machine-readable discovery layer (stdlib only, no network).

Source of truth: the public HTML files listed in sitemap.xml. Run at the repository root:

    python3 scripts/build-discovery.py          # regenerate JSON-LD, <name>.md, llms.txt, llms-full.txt
    python3 scripts/build-discovery.py --check  # regenerate in memory, fail if committed output is stale/invalid

Generated, idempotent output:
  * a linked Organization/WebSite JSON-LD graph on the homepage (marked data-generated="discovery")
  * Article JSON-LD on blog articles that lack their own Article block (hand-written blocks are never replaced)
  * one Markdown rendition per public HTML page (index.html -> index.md, foo.html -> foo.md, dir/index.html -> dir/index.md)
    advertised with <link rel="alternate" type="text/markdown">
  * /llms.txt (curated index) and /llms-full.txt (all page text)
Pages with noindex, and any page absent from sitemap.xml (404, thank-you, survey response pages), are excluded.
GitHub Pages cannot do Accept-header negotiation or set response headers; Markdown is served as static .md files.
"""
import datetime, html, json, re, subprocess, sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse

ROOT = Path(__file__).resolve().parent.parent
ORIGIN = "https://amplifylabsai.com"
SITE_NAME = "Amplify Labs AI"
SITE_DESC = ("Independent applied AI research and engineering lab in Michigan: agent systems, mobile computing, "
             "live media and practical AI guidance.")
LOGO = ORIGIN + "/assets/brand/og-image.png"
# Public profile links already published on the site's own about page; nothing else is asserted.
FOUNDERS = [
    {"@type": "Person", "name": "Julie Holton Smith", "jobTitle": "Co-founder",
     "sameAs": ["https://www.linkedin.com/in/julieholtonsmith/", "https://mconnexions.com/"]},
    {"@type": "Person", "name": "David Silva Smith", "jobTitle": "Co-founder",
     "sameAs": ["https://www.linkedin.com/in/davidssmith/", "https://github.com/davidsilvasmith"]},
]
ORG_SAMEAS = ["https://www.youtube.com/channel/UCJJNza2vmVIRfwhyUUTtmtw"]
# The missing-page field note deliberately links to a nonexistent URL to demonstrate the 404 page.
INTENTIONAL_BROKEN = {ORIGIN + "/blog/omamoblie-pixel-11-pro-xl"}
# Only directives that cannot break the existing analytics, newsletter, Stripe or embed flows. A <meta> CSP cannot set
# frame-ancestors/report-uri and is not a substitute for response headers, which GitHub Pages does not allow.
SECURITY_META = ('<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests; object-src \'none\'; base-uri \'self\'" data-generated="discovery">'
                 '<meta name="referrer" content="strict-origin-when-cross-origin" data-generated="discovery">')
MD_MARK = "<!-- discovery:md -->"
LD_ATTR = 'data-generated="discovery"'
SKIP_TAGS = {"script", "style", "svg", "noscript", "template", "form", "button", "nav", "header", "footer", "iframe", "select", "input", "textarea"}
BLOCK = {"p", "div", "section", "article", "aside", "ul", "ol", "li", "h1", "h2", "h3", "h4", "h5", "h6",
         "blockquote", "pre", "table", "tr", "figure", "figcaption", "details", "summary", "dl", "dt", "dd", "hr", "br"}


def sitemap_urls():
    return re.findall(r"<loc>([^<]+)</loc>", (ROOT / "sitemap.xml").read_text(encoding="utf-8"))


def resolve_path(path):
    """Map a public URL path to its source file the way GitHub Pages serves it.

    Canonical public routes are extensionless (/about -> about.html) or directory URLs (/blog/ -> blog/index.html).
    A path that still ends in .html resolves as a legacy alias to the same file. Returns None if nothing is served.
    """
    rel = path.lstrip("/")
    candidates = [rel + "index.html"] if (not rel or rel.endswith("/")) else [rel, rel + ".html", rel + "/index.html"]
    for c in candidates:
        f = ROOT / c
        if f.is_file(): return f
    return None


def url_to_file(url):
    return resolve_path(urlparse(url).path)


def canonical_url(rel):
    """Clean public URL for a source file: foo.html -> /foo, dir/index.html -> /dir/, index.html -> /."""
    if rel == "index.html": return ORIGIN + "/"
    if rel.endswith("/index.html"): return ORIGIN + "/" + rel[:-len("index.html")]
    return ORIGIN + "/" + (rel[:-5] if rel.endswith(".html") else rel)


def md_rel(html_rel):
    return html_rel[:-5] + ".md"


class Meta(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = ""; self.desc = ""; self.canonical = ""; self.robots = ""; self._t = False
        self.h1 = ""; self._h1 = False; self.eyebrow = ""; self._eb = False; self.has_alt = False
        self.has_article_ld = False; self.has_generated_ld = False; self._ld = False; self.ld_buf = ""

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == "title": self._t = True
        elif tag == "meta":
            n = (a.get("name") or "").lower()
            if n == "description": self.desc = a.get("content", "")
            if n == "robots": self.robots = a.get("content", "")
        elif tag == "link":
            if a.get("rel") == "canonical": self.canonical = a.get("href", "")
            if a.get("rel") == "alternate" and a.get("type") == "text/markdown": self.has_alt = True
        elif tag == "h1": self._h1 = True
        elif tag == "br" and self._h1: self.h1 += " "
        elif tag == "span" and "eyebrow" in (a.get("class") or "") and not self.eyebrow: self._eb = True
        elif tag == "script" and a.get("type") == "application/ld+json":
            self._ld = True; self.ld_buf = ""
            if "data-generated" in a: self.has_generated_ld = True

    def handle_endtag(self, tag):
        if tag == "title": self._t = False
        elif tag == "h1": self._h1 = False
        elif tag == "span": self._eb = False
        elif tag == "script" and self._ld:
            self._ld = False
            if '"Article"' in self.ld_buf or '"BlogPosting"' in self.ld_buf: self.has_article_ld = True

    def handle_data(self, d):
        if self._t: self.title += d
        if self._h1: self.h1 += d
        if self._eb: self.eyebrow += d
        if self._ld: self.ld_buf += d


class ToMarkdown(HTMLParser):
    def __init__(self, base):
        super().__init__(convert_charrefs=True)
        self.base = base; self.out = []; self.skip = 0; self.in_main = False; self.seen_main = False
        self.href = []; self.list = []; self.pre = False; self.cells = []; self.row = []; self.rows = []

    def w(self, s): self.out.append(s)

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == "main": self.in_main = self.seen_main = True; return
        if not self.in_main: return
        if tag in SKIP_TAGS or a.get("hidden") is not None or a.get("aria-hidden") == "true":
            if tag not in {"br", "hr", "img", "input"}: self.skip += 1
            return
        if self.skip: return
        if tag in BLOCK: self.w("\n")
        if re.fullmatch(r"h[1-6]", tag): self.w("\n" + "#" * int(tag[1]) + " ")
        elif tag == "li": self.w("  " * max(len(self.list) - 1, 0) + ("- " if not self.list or self.list[-1] == "ul" else "1. "))
        elif tag in ("ul", "ol"): self.list.append(tag)
        elif tag == "a":
            h = a.get("href", "")
            self.href.append(urljoin(self.base, h) if h and not h.startswith(("#", "javascript:")) else None)
            if self.href[-1]: self.w("[")
        elif tag in ("strong", "b"): self.w("**")
        elif tag in ("em", "i"): self.w("*")
        elif tag == "code" and not self.pre: self.w("`")
        elif tag == "pre": self.pre = True; self.w("\n```\n")
        elif tag == "blockquote": self.w("> ")
        elif tag == "img":
            alt = (a.get("alt") or "").strip()
            if alt: self.w(f"![{alt}]({urljoin(self.base, a.get('src', ''))})")
        elif tag == "br": self.w("  \n")
        elif tag == "hr": self.w("\n---\n")
        elif tag == "tr": self.row = []
        elif tag in ("td", "th"): self.cells = []; self.w("\x00")

    def handle_endtag(self, tag):
        if tag == "main": self.in_main = False; return
        if not self.in_main: return
        if tag in SKIP_TAGS:
            if self.skip: self.skip -= 1
            return
        if self.skip: return
        if tag in BLOCK: self.w("\n")
        if tag in ("ul", "ol") and self.list: self.list.pop()
        elif tag == "a":
            h = self.href.pop() if self.href else None
            if h: self.w(f"]({h})")
        elif tag in ("strong", "b"): self.w("**")
        elif tag in ("em", "i"): self.w("*")
        elif tag == "code" and not self.pre: self.w("`")
        elif tag == "pre": self.pre = False; self.w("\n```\n")
        elif tag in ("td", "th"): self.w("\x01")

    def handle_data(self, d):
        if not self.in_main or self.skip: return
        self.w(d if self.pre else re.sub(r"\s+", " ", d))

    def text(self):
        t = "".join(self.out)
        # tables: turn \x00cell\x01 runs into pipe rows
        t = re.sub(r"(?:\x00([^\x00\x01]*)\x01\s*)+", lambda m: "| " + " | ".join(
            c.strip() for c in re.findall(r"\x00([^\x00\x01]*)\x01", m.group(0))) + " |\n", t)
        t = t.replace("\x00", "").replace("\x01", "")
        t = re.sub(r"[ \t]+\n", "\n", t)
        t = re.sub(r"\n{3,}", "\n\n", t)
        t = re.sub(r"\*\*\s*\*\*", "", t)
        return t.strip() + "\n"


def parse_date(meta, rel):
    m = re.search(r"([A-Z][a-z]+ \d{1,2}, \d{4})", meta.eyebrow)
    if m:
        try: return datetime.datetime.strptime(m.group(1), "%B %d, %Y").date().isoformat()
        except ValueError: pass
    try:
        out = subprocess.run(["git", "log", "--diff-filter=A", "--follow", "--format=%cs", "--", rel],
                             cwd=ROOT, capture_output=True, text=True, timeout=30).stdout.split()
        if out: return out[-1]
    except Exception: pass
    return None


def ld_script(obj):
    return f'<script type="application/ld+json" {LD_ATTR}>{json.dumps(obj, ensure_ascii=False, separators=(",", ":"))}</script>'


def homepage_graph(meta):
    org = {"@type": "Organization", "@id": ORIGIN + "/#organization", "name": SITE_NAME, "url": ORIGIN + "/",
           "logo": {"@type": "ImageObject", "url": LOGO}, "description": SITE_DESC,
           "foundingLocation": {"@type": "Place", "name": "Michigan, USA"},
           "founder": [dict(p, **{"@id": ORIGIN + "/about#" + p["name"].lower().replace(" ", "-")}) for p in FOUNDERS],
           "sameAs": ORG_SAMEAS}
    site = {"@type": "WebSite", "@id": ORIGIN + "/#website", "url": ORIGIN + "/", "name": SITE_NAME,
            "description": meta.desc or SITE_DESC, "inLanguage": "en-US", "publisher": {"@id": ORIGIN + "/#organization"}}
    return {"@context": "https://schema.org", "@graph": [org, site]}


def article_ld(meta, url, date, img):
    o = {"@context": "https://schema.org", "@type": "Article", "headline": re.sub(r"\s+", " ", meta.h1).strip() or meta.title.split("|")[0].strip(),
         "description": meta.desc, "author": {"@type": "Person", "name": "David Silva Smith"},
         "publisher": {"@type": "Organization", "@id": ORIGIN + "/#organization", "name": SITE_NAME, "logo": {"@type": "ImageObject", "url": LOGO}},
         "mainEntityOfPage": {"@type": "WebPage", "@id": url}, "inLanguage": "en-US"}
    if date: o["datePublished"] = date; o["dateModified"] = date
    if img: o["image"] = img
    return o


def process(url, f):
    rel = f.relative_to(ROOT).as_posix()
    src = f.read_text(encoding="utf-8")
    meta = Meta(); meta.feed(src)
    if "noindex" in meta.robots.lower(): return None
    new = src
    is_article = rel.startswith("blog/") and rel != "blog/index.html"
    m_img = re.search(r'<meta property="og:image" content="([^"]+)"', src)
    if rel == "index.html" and not meta.has_generated_ld:
        new = new.replace("</head>", ld_script(homepage_graph(meta)) + "</head>", 1)
    elif rel == "index.html":
        new = re.sub(r'<script type="application/ld\+json" ' + LD_ATTR + r'>.*?</script>', lambda m: ld_script(homepage_graph(meta)), new, flags=re.S)
    elif is_article:
        art = article_ld(meta, url, parse_date(meta, rel), m_img.group(1) if m_img else None)
        if meta.has_generated_ld:
            new = re.sub(r'<script type="application/ld\+json" ' + LD_ATTR + r'>.*?</script>', lambda m: ld_script(art), new, flags=re.S)
        elif not meta.has_article_ld:
            new = new.replace("</head>", ld_script(art) + "</head>", 1)
    new = re.sub(r'<meta (?:http-equiv="Content-Security-Policy"|name="referrer") [^>]*data-generated="discovery">', "", new)
    new = new.replace("</head>", SECURITY_META + "</head>", 1)
    mdr = md_rel(rel)
    link = f'<link rel="alternate" type="text/markdown" href="{ORIGIN}/{mdr}">'
    if meta.has_alt: new = re.sub(r'<link rel="alternate" type="text/markdown" href="[^"]*">', link, new, count=1)
    else: new = new.replace("</head>", link + "</head>", 1)
    conv = ToMarkdown(url); conv.feed(src)
    title = (re.sub(r"\s+", " ", meta.h1).strip() or meta.title.split("|")[0].strip())
    body = conv.text()
    if not re.search(r"(?m)^# ", body): body = f"# {title}\n\n" + body
    md = f"{MD_MARK}\n---\ntitle: {json.dumps(title, ensure_ascii=False)}\nurl: {url}\n" + (f"description: {json.dumps(meta.desc, ensure_ascii=False)}\n" if meta.desc else "") + f"---\n\n{body}"
    return {"rel": rel, "url": url, "html": new, "md_rel": mdr, "md": md, "title": title, "desc": meta.desc, "is_article": is_article, "body": body}


SECTIONS = [("Core pages", lambda r: r in {"index.html", "about.html", "services.html", "contact.html", "tools.html", "newsletter.html", "case-studies.html", "privacy.html"}),
            ("Research", lambda r: r.startswith("research/") or r.startswith("state-of-ai/") or r.startswith("talks/")),
            ("Insights and field notes", lambda r: r.startswith("blog/") or r[:2] == "20" or r.startswith("news/")),
            ("Programs", lambda r: True)]


def llms(pages):
    lines = [f"# {SITE_NAME}", "", f"> {SITE_DESC}", "",
             "Every page below has a plain Markdown rendition (the same path ending in .md). Facts on this site are labeled as research or demonstration unless stated otherwise. "
             f"The complete text of all pages is in [llms-full.txt]({ORIGIN}/llms-full.txt).", ""]
    used = set()
    for name, pred in SECTIONS:
        items = [p for p in pages if p["rel"] not in used and pred(p["rel"])]
        if not items: continue
        lines += [f"## {name}", ""]
        for p in items:
            used.add(p["rel"])
            lines.append(f"- [{p['title']}]({ORIGIN}/{p['md_rel']})" + (f": {p['desc']}" if p["desc"] else ""))
        lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def llms_full(pages):
    parts = [f"# {SITE_NAME} — full public text\n\n> {SITE_DESC}\n\nGenerated from the public pages listed in {ORIGIN}/sitemap.xml.\n"]
    for p in pages:
        parts.append(f"\n---\n\nSource: {p['url']}\n\n{p['body']}")
    return "".join(parts)


def validate(pages, outputs):
    errs = []
    planned = set(outputs)
    for p in pages:
        for m in re.finditer(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', p["html"], re.S):
            try: json.loads(m.group(1))
            except ValueError as e: errs.append(f"{p['rel']}: invalid JSON-LD ({e})")
        if p["rel"] == "index.html" and '"WebSite"' not in p["html"]: errs.append("index.html: missing WebSite JSON-LD")
        if p["is_article"] and not re.search(r'"@type":\s*"(Article|BlogPosting)"', p["html"]): errs.append(f"{p['rel']}: no Article JSON-LD")
        if len(p["body"].split()) < 30 and p["rel"] not in {"newsletter.html"}: errs.append(f"{p['rel']}: Markdown suspiciously short")
        if re.search(r"(?i)(password|api[_-]?key|secret)\s*[:=]\s*\S{8,}", p["md"]): errs.append(f"{p['rel']}: possible secret in Markdown")
    for rel, text in outputs.items():
        for m in re.finditer(r"\]\((https://amplifylabsai\.com/[^)\s]*)\)", text):
            u = m.group(1)
            if "#" in u: u = u.split("#")[0]
            path = urlparse(u).path.lstrip("/")
            if u in INTENTIONAL_BROKEN or path in planned or (ROOT / path).is_file() or url_to_file(u): continue
            if True:
                errs.append(f"{rel}: dead internal link {u}")
    return errs


HTML_LINK = re.compile(r'(?:href|content|action)="((?:https://amplifylabsai\.com)?[^"\s]*?\.html)(?:[#?][^"]*)?"')
# Documented exceptions where a literal .html path is correct: the 404 page itself (not a routable URL).
HTML_EXCEPTIONS = {"/404.html"}


def clean_url_errors(pages):
    """Reject public .html in canonical/sitemap/navigation links, and canonical/sitemap/source-file mismatches."""
    errs, seen = [], {}
    for p in pages:
        want = canonical_url(p["rel"])
        if p["url"] != want: errs.append(f"sitemap: {p['url']} should be the clean route {want}")
        if p["url"] in seen: errs.append(f"sitemap: duplicate route {p['url']}")
        seen[p["url"]] = p["rel"]
        m = re.search(r'<link rel="canonical" href="([^"]*)"', p["html"])
        if not m or m.group(1) != want: errs.append(f"{p['rel']}: canonical {m.group(1) if m else None} != {want}")
        for h in HTML_LINK.findall(p["html"]):
            path = urlparse(h).path if h.startswith("http") else h
            if path in HTML_EXCEPTIONS: continue
            errs.append(f"{p['rel']}: public link to .html file {h} (use the clean URL)")
        for h in re.findall(r'href="([^"#?]+)', p["html"]):
            if h.startswith(("http", "mailto:", "tel:", "javascript:", "data:")): continue
            full = urljoin(p["url"], h)
            target = resolve_path(urlparse(full).path)
            if target is None and full not in INTENTIONAL_BROKEN: errs.append(f"{p['rel']}: dead internal link {h}")
    return errs


def main():
    check = "--check" in sys.argv
    pages = []
    for url in sitemap_urls():
        f = url_to_file(url)
        if f is None: print(f"warn: sitemap URL without file: {url}", file=sys.stderr); continue
        r = process(url, f)
        if r: pages.append(r)
    outputs = {p["md_rel"]: p["md"] for p in pages}
    outputs["llms.txt"] = llms(pages); outputs["llms-full.txt"] = llms_full(pages)
    for p in pages: outputs[p["rel"]] = p["html"]
    errs = validate(pages, {k: v for k, v in outputs.items() if not k.endswith(".html")}) + clean_url_errors(pages)
    stale = [rel for rel, text in outputs.items() if not (ROOT / rel).is_file() or (ROOT / rel).read_text(encoding="utf-8") != text]
    if check:
        for e in errs: print("ERROR", e)
        for s in stale: print("STALE", s)
        print(f"{len(pages)} pages, {len(errs)} errors, {len(stale)} stale")
        sys.exit(1 if errs or stale else 0)
    if errs:
        for e in errs: print("ERROR", e)
        sys.exit(1)
    for rel in stale: (ROOT / rel).write_text(outputs[rel], encoding="utf-8")
    print(f"{len(pages)} pages; wrote {len(stale)} files")


if __name__ == "__main__":
    main()
