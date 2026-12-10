/* Amplify Labs AI: banner-free, production-only website measurement with regional consent defaults. */
(function installAnalytics(win,doc){
  "use strict";
  const id="G-9QXDX2YK2J",key="amplify-analytics-consent-v1";
  if(!["amplifylabsai.com","www.amplifylabsai.com"].includes(win.location.hostname)||win.__amplifyAnalyticsInstalled)return;
  win.__amplifyAnalyticsInstalled=true;
  let active=false,choice=null;
  const privacySignal=win.navigator?.globalPrivacyControl===true;
  try{choice=win.localStorage.getItem(key);}catch(_){}
  const disable="ga-disable-"+id;win[disable]=true;
  const url=new URL(win.location.href),cleanPage=url.origin+url.pathname;
  let referrer="";
  try{const u=new URL(doc.referrer);if(["https:","http:"].includes(u.protocol))referrer=u.origin;}catch(_){}
  const campaign={};
  const sources=["chatgpt","linkedin","facebook","x","twitter","newsletter","google","bing","email","qr","catech","partner","event","reddit","instagram","youtube","bluesky","threads"];
  const mediums=["social","organic","email","referral","qr","event","partner","newsletter","cpc","direct","ai"];
  for(const [param,field,allowed] of [["utm_source","campaign_source",sources],["utm_medium","campaign_medium",mediums],["utm_campaign","campaign_name",["state-of-ai-2026","one-minute-ai","amplify-labs-ai"]]]){
    const v=(url.searchParams.get(param)||"").toLowerCase();if(allowed.includes(v))campaign[field]=v;
  }
  const denied={ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied"};
  function event(name){if(active&&typeof win.gtag==="function")win.gtag("event",name,{send_to:id});}
  function start(){
    if(active||privacySignal||choice==="decline")return;active=true;win[disable]=false;win.dataLayer=win.dataLayer||[];
    win.gtag=function(){win.dataLayer.push(arguments);};
    win.gtag("consent","default",denied);
    win.gtag("consent","default",{...denied,analytics_storage:"granted",region:["US"]});
    if(choice==="allow")win.gtag("consent","update",{...denied,analytics_storage:"granted"});
    win.gtag("js",new Date());
    win.gtag("config",id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:cleanPage,page_referrer:referrer,...campaign});
    win.gtag("event","page_view",{send_to:id,page_location:cleanPage,page_referrer:referrer,page_title:doc.title});
    const tag=doc.createElement("script");tag.async=true;tag.src="https://www.googletagmanager.com/gtag/js?id="+id;doc.head.appendChild(tag);
  }
  function save(value){choice=value;try{win.localStorage.setItem(key,value);}catch(_){}}
  function stop(){
    const wasActive=active;active=false;win[disable]=true;
    if(wasActive&&typeof win.gtag==="function")win.gtag("consent","update",denied);
    {
      for(const item of doc.cookie.split(";")){
        const name=item.split("=")[0].trim();
        if(name==="_ga"||name.startsWith("_ga_")){
          doc.cookie=name+"=; Max-Age=0; Path=/; SameSite=Lax";
          doc.cookie=name+"=; Max-Age=0; Path=/; Domain=amplifylabsai.com; SameSite=Lax";
        }
      }
      if(wasActive)win.location.reload();
    }
  }
  function make(tag,cls,text){const el=doc.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;}
  const style=make("style");
  style.textContent=".amplify-analytics-panel{position:fixed;bottom:16px;right:16px;width:min(420px,calc(100% - 32px));box-sizing:border-box;z-index:10000;padding:16px;border:1px solid #a5b8ad;border-radius:12px;background:#fff;color:#15332a;box-shadow:0 8px 28px #10251f26;font:14px/1.45 system-ui,sans-serif}.amplify-analytics-panel[hidden]{display:none!important}.amplify-analytics-panel p{margin:0 0 12px;color:#15332a}.amplify-analytics-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.amplify-analytics-actions button{font:600 14px/1.2 system-ui,sans-serif;padding:10px 12px;border:1px solid #245743;border-radius:7px;background:#fff;color:#15332a;cursor:pointer}.amplify-analytics-actions a{color:#245743;text-decoration:underline}.amplify-analytics-settings{font:inherit;background:transparent;color:inherit;border:0;text-decoration:underline;cursor:pointer;padding:8px 0;display:inline-block}.amplify-analytics-actions button:focus-visible,.amplify-analytics-settings:focus-visible,.amplify-analytics-actions a:focus-visible{outline:2px solid #187c59;outline-offset:3px}";
  doc.head.appendChild(style);
  const panel=make("section","amplify-analytics-panel");panel.id="amplify-analytics-preferences";panel.setAttribute("aria-label","Cookie preferences");
  panel.appendChild(make("p","","We use optional cookies to understand how our website is used and improve it. You can accept or reject optional cookies and change your choice at any time. See our privacy policy for details."));
  const actions=make("div","amplify-analytics-actions"),allow=make("button","","Accept optional cookies"),decline=make("button","","Reject optional cookies"),privacy=make("a","","Privacy policy");
  allow.type=decline.type="button";privacy.href="/privacy.html";
  if(privacySignal){allow.disabled=true;panel.appendChild(make("p","","Your browser privacy signal is active. Optional cookies and measurement are off."));}
  actions.appendChild(allow);actions.appendChild(decline);actions.appendChild(privacy);panel.appendChild(actions);doc.body.appendChild(panel);
  const settings=make("button","amplify-analytics-settings","Cookie preferences");settings.type="button";settings.setAttribute("aria-controls",panel.id);
  (doc.querySelector("footer .wrap")||doc.querySelector("footer")||doc.body).appendChild(settings);
  function show(on){panel.hidden=!on;settings.setAttribute("aria-expanded",String(on));}
  show(false);
  allow.addEventListener("click",()=>{if(privacySignal)return;save("allow");show(false);if(active)win.gtag("consent","update",{...denied,analytics_storage:"granted"});else start();});
  decline.addEventListener("click",()=>{save("decline");show(false);stop();});
  settings.addEventListener("click",()=>{show(panel.hidden);if(!panel.hidden)allow.focus();});
  if(privacySignal||choice==="decline")stop();else start();
  doc.addEventListener("click",(e)=>{
    if(!active)return;
    const a=e.target&&typeof e.target.closest==="function"?e.target.closest("a[href]"):null;if(!a)return;
    const raw=a.getAttribute("href")||"";
    if(a.id==="brief-email"){event("business_inquiry_intent");return;}
    if(raw.startsWith("mailto:")){event("contact_email_intent");return;}
    if(raw.startsWith("tel:")){event("contact_phone_intent");return;}
    let u;try{u=new URL(raw,win.location.href);}catch(_){return;}
    if(u.hostname==="prodigious-builder-5756.kit.com"){event("newsletter_signup_intent");return;}
    if(u.hostname==="buy.stripe.com"||u.hostname==="checkout.stripe.com"){event("founding_checkout_intent");return;}
    if((u.hostname==="docs.google.com"&&u.pathname.startsWith("/forms/"))||u.hostname==="forms.gle"){event("survey_open_intent");return;}
    if(u.origin!==url.origin)return;
    if(u.pathname==="/newsletter.html"&&url.pathname!==u.pathname)event("newsletter_visit_intent");
    else if((u.pathname==="/services.html"||u.pathname==="/contact.html")&&url.pathname!==u.pathname)event("business_visit_intent");
    else if(["/state-of-ai/2026/","/state-of-ai/2026/index.html","/survey/","/survey/index.html"].includes(u.pathname))event("survey_open_intent");
    else if(["/founding-customers/","/founding-customers/index.html"].includes(u.pathname)&&url.pathname!==u.pathname)event("founding_program_visit_intent");
  },true);
})(window, document);
