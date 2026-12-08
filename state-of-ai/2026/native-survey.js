/* Native Michigan State of AI 2026 questionnaire.
 * Public live schema + confirmed submissions via the dedicated Apps Script bridge.
 * Answers remain in memory; never in URLs, browser storage or analytics. */
(() => {
'use strict';
const $=id=>document.getElementById(id), app=$('native-app'), form=$('native-form'), step=$('native-step'), frame=$('native-bridge');
const config=window.MSAI_CONFIG||{}, params=new URLSearchParams(location.search), source=params.get('source');
const fallbackUrl=new URL($('survey-direct').href);
const initialSources=['CATECH','LEAP','Michigan Business Network','Lansing Chamber','Direct link / word of mouth'];
if(initialSources.includes(source)){fallbackUrl.searchParams.set('usp','pp_url');fallbackUrl.searchParams.set('entry.1138935037',source);}
$('survey-direct').href=fallbackUrl.toString();$('fallback-link').href=fallbackUrl.toString();
const showFallback=()=>{$('native-loading').hidden=true;app.hidden=true;$('native-fallback').hidden=false;};
if(location.protocol!=='https:'||!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(config.endpoint||'')||!window.crypto||!crypto.getRandomValues){showFallback();return;}
const rand=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const channel=rand(), pending=new Map();let bridge=null,bridgeOrigin=null, schema=null,token=null,answers=Object.create(null),index=0,busy=false,uncertain=false,submitted=false,lockedPayload=null,ready=false,groups=[];
const trustedOrigin=o=>o==='https://script.google.com'||/^https:\/\/(?:[a-z0-9-]+\.)?googleusercontent\.com$/i.test(o);
function descendant(w,target,depth=0){if(w===target)return true;if(depth>5)return false;try{for(let i=0;i<Math.min(w.length,10);i++){if(descendant(w.frames[i],target,depth+1))return true;}}catch(e){}return false;}
function rpc(action,payload){return new Promise((resolve,reject)=>{if(!bridge)return reject(new Error('connection'));const id=rand(),timer=setTimeout(()=>{pending.delete(id);reject(new Error('timeout'));},action==='submit'?45000:20000);pending.set(id,{resolve,reject,timer});bridge.postMessage({kind:'msai-request',channel,rpc:id,action,payload},bridgeOrigin);});}
const startupTimer=setTimeout(()=>{if(!ready&&!schema)showFallback();},25000);
window.addEventListener('message',async e=>{
  const d=e.data;if(!d||d.kind!=='msai-bridge'||d.channel!==channel||!trustedOrigin(e.origin)||!descendant(frame.contentWindow,e.source))return;
  if(d.ready&&!ready){ready=true;bridge=e.source;bridgeOrigin=e.origin;
    try{const result=await rpc('schema');if(!result.ok||!result.schema||!result.token)throw new Error('schema');
      schema=result.schema;token=result.token;const sourceItem=schema.items.find(q=>q.id==='1407930597');if(sourceItem&&sourceItem.choices&&sourceItem.choices.includes(source))answers[sourceItem.id]=source;
      buildGroups();if(!groups.length)throw new Error('empty');clearTimeout(startupTimer);$('native-loading').hidden=true;$('native-fallback').hidden=true;app.hidden=false;render(false);
    }catch(err){clearTimeout(startupTimer);showFallback();}return;}
  if(e.source!==bridge||e.origin!==bridgeOrigin||!pending.has(d.rpc))return;
  const p=pending.get(d.rpc);clearTimeout(p.timer);pending.delete(d.rpc);p.resolve(d.result);
});
const bridgeUrl=new URL(config.endpoint);bridgeUrl.searchParams.set('channel',channel);frame.src=bridgeUrl.toString();
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
function buildGroups(){
  const core=schema.items.filter(q=>q.section==='core'),team=schema.items.filter(q=>q.section===schema.teamPage&&q.type!=='section'),follow=schema.items.filter(q=>q.section===schema.followupPage&&q.type!=='section');
  const firstIds=['863676795','2000958944','1041209289','2005252480'];
  const contextIds=['1760247553','1794410006','1340034810','1793458983','778196232','1614376487'];
  const challenges=core.filter(q=>q.type==='notice'||firstIds.includes(q.id)),context=core.filter(q=>contextIds.includes(q.id)),usage=core.filter(q=>!challenges.includes(q)&&!context.includes(q));
  groups=[{id:'challenge',title:'Your biggest AI challenge',intro:'Start with your experience, in your own words.',items:challenges},{id:'context',title:'About your work',intro:'Help us make comparisons between similar professionals and organizations.',items:context},{id:'usage',title:'AI in your everyday work',intro:'Share how you use AI, your spending and the results you see.',items:usage},{id:'team',title:'Team or organization details',intro:'Answer only what you know; all estimates are optional.',items:team},{id:'followup',title:'Stay connected',intro:schema.items.find(q=>q.id===schema.followupPage)?.help||'Everything here is optional.',items:follow}].filter(g=>g.items.length);
}
const visibleGroups=()=>groups.filter(g=>g.id!=='team'||answers[schema.gateId]==='Yes, I can answer');
function getGroup(){return visibleGroups()[index];}
function setAnswer(q,value){if(value===''||value===null||(Array.isArray(value)&&!value.length))delete answers[q.id];else answers[q.id]=value;if(q.id===schema.gateId&&value!=='Yes, I can answer')groups.find(g=>g.id==='team')?.items.forEach(x=>delete answers[x.id]);}
function renderQuestion(q){
  if(q.type==='notice'){const n=el('div','native-notice');n.append(el('strong','',q.title),el('p','',q.help));return n;}
  const fs=el('fieldset','native-question');const legend=el('legend','native-legend',q.title);fs.append(legend);
  if(q.help)fs.append(el('p','native-help',q.help));
  const old=answers[q.id],controlId='q-'+q.id;
  if(q.type==='text'||q.type==='paragraph'){
    const input=el(q.type==='paragraph'?'textarea':'input','native-input');input.id=controlId;input.setAttribute('aria-label',q.title);input.value=typeof old==='string'?old:'';
    if(q.type==='paragraph'){input.rows=4;input.maxLength=6000;input.placeholder='Share your experience…';}
    else{input.maxLength=500;input.type=q.id==='1928056931'?'email':q.id==='189275564'?'tel':'text';input.autocomplete=q.id==='1928056931'?'email':q.id==='189275564'?'tel':'off';}
    input.addEventListener('input',()=>{setAnswer(q,input.value);input.removeAttribute('aria-invalid');});fs.append(input);return fs;
  }
  if(q.type==='select'){
    const s=el('select','native-input');s.setAttribute('aria-label',q.title);const blank=el('option','','Select an answer (optional)');blank.value='';s.append(blank);
    q.choices.forEach(c=>{const o=el('option','',c);o.value=c;s.append(o);});s.value=old||'';s.addEventListener('change',()=>setAnswer(q,s.value));fs.append(s);return fs;
  }
  const isCheck=q.type==='checkbox', scale=q.type==='scale', choices=scale?Array.from({length:q.max-q.min+1},(_,i)=>String(q.min+i)):q.choices||[];
  const list=el('div',scale?'native-options native-scale':'native-options');
  const selected=isCheck?(Array.isArray(old)?old:[]):typeof old!=='undefined'?[String(old)]:[];
  const otherValue=selected.find(v=>!choices.includes(v));let otherInput=null,otherBox=null;
  const inputs=[];
  function update(){
    let vals=inputs.filter(x=>x.checked).map(x=>x.value);
    if(otherBox?.checked){const v=otherInput.value.trim();if(v)vals.push(v);}
    if(isCheck){const none=choices.find(x=>x.indexOf("I don't currently use AI")===0);if(none&&vals.includes(none)&&vals.length>1){vals=vals.filter(x=>x!==none);inputs.forEach(x=>{if(x.value===none)x.checked=false;});}setAnswer(q,vals);}
    else setAnswer(q,vals.length?(scale?Number(vals[0]):vals[0]):'');
  }
  choices.forEach((c,i)=>{const label=el('label','native-choice'),input=el('input');input.type=isCheck?'checkbox':'radio';input.name=controlId;input.value=c;input.id=controlId+'-'+i;input.checked=selected.includes(c);inputs.push(input);
    input.addEventListener('change',()=>{if(isCheck&&input.checked&&c.indexOf("I don't currently use AI")===0){inputs.forEach(x=>{if(x!==input)x.checked=false;});if(otherBox)otherBox.checked=false;}if(!isCheck&&otherBox)otherBox.checked=false;if(otherInput)otherInput.hidden=!otherBox.checked;update();});
    label.append(input,el('span','',c));list.append(label);});
  if(q.other){const label=el('label','native-choice'),row=el('div','native-other');otherBox=el('input');otherBox.type=isCheck?'checkbox':'radio';otherBox.name=controlId;otherBox.id=controlId+'-other';otherBox.checked=typeof otherValue==='string';label.append(otherBox,el('span','','Other (please specify)'));otherInput=el('input','native-input');otherInput.type='text';otherInput.maxLength=300;otherInput.value=otherValue||'';otherInput.placeholder='Your answer';otherInput.setAttribute('aria-label',q.title+' — other answer');otherInput.hidden=!otherBox.checked;
    otherBox.addEventListener('change',()=>{if(!isCheck&&otherBox.checked)inputs.forEach(x=>{x.checked=false;});otherInput.hidden=!otherBox.checked;if(otherBox.checked)otherInput.focus();update();});otherInput.addEventListener('input',update);row.append(label,otherInput);list.append(row);}
  fs.append(list);
  if(scale&&(q.left||q.right)){const ends=el('div','native-scale-labels');ends.append(el('span','',q.left),el('span','',q.right));fs.append(ends);}
  if(!isCheck){const clear=el('button','native-clear','Clear answer');clear.type='button';clear.addEventListener('click',()=>{inputs.forEach(x=>{x.checked=false;});if(otherBox){otherBox.checked=false;otherInput.hidden=true;otherInput.value='';}setAnswer(q,'');});fs.append(clear);}
  return fs;
}
function message(s,error=false){const m=$('native-message');m.textContent=s;m.classList.toggle('is-error',error);m.hidden=!s;}
function render(scroll=true){
  const current=getGroup();if(!current)return;const gs=visibleGroups(),n=gs.length;
  step.replaceChildren();const h=el('h3','native-step-title',current.title);h.tabIndex=-1;step.append(h,el('p','native-step-intro',current.intro));current.items.forEach(q=>step.append(renderQuestion(q)));
  $('step-label').textContent=current.title;$('step-count').textContent='Step '+(index+1)+' of '+n;$('step-progress').value=Math.round((index+1)/n*100);
  $('native-back').hidden=index===0;$('native-next').textContent=index===n-1?'Submit response →':'Continue →';message('');
  if(scroll){h.focus({preventScroll:true});$('questionnaire').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}
}
function validateVisible(){const group=getGroup();for(const q of group.items){if(q.id==='1928056931'&&answers[q.id]){const input=$('q-'+q.id);if(!input.checkValidity()){input.setAttribute('aria-invalid','true');message('Please enter a valid email address, or leave it blank.',true);input.focus();return false;}}}return true;}
function setBusy(on){busy=on;$('native-back').disabled=on||uncertain;$('native-next').disabled=on;$('native-next').textContent=on?'Submitting securely…':uncertain?'Check submission status':'Submit response →';step.querySelectorAll('input,textarea,select,button').forEach(n=>{n.disabled=on||uncertain;});}
async function submit(){
  if(busy||submitted)return;
  if(!lockedPayload){const copy=JSON.parse(JSON.stringify(answers));lockedPayload={token,version:schema.version,answers:copy,honeypot:$('native-website').value};}
  setBusy(true);message('Sending your response securely…');
  try{const result=await rpc('submit',lockedPayload);if(result?.ok===true&&result.receipt){submitted=true;app.hidden=true;$('native-done').hidden=false;$('native-confirmation').textContent=schema.confirmation||'Your response has been recorded.';answers=Object.create(null);lockedPayload=null;$('native-done').scrollIntoView({block:'start'});return;}
    if(!result||['pending','transport','conflict'].includes(result.code)){uncertain=true;message(result?.message||'We could not confirm your response. Check the status without submitting a second response.',true);}
    else{uncertain=false;lockedPayload=null;message(result.message||'We could not save your response. Your answers are still here.',true);}
  }catch(e){uncertain=true;message('We could not confirm whether the response was saved. Your answers are still here. Check submission status; please do not start another survey yet.',true);}
  finally{if(!submitted)setBusy(false);}
}
$('native-back').addEventListener('click',()=>{if(!busy&&!uncertain&&index>0){index--;render();}});
form.addEventListener('submit',e=>{e.preventDefault();if(busy)return;if(uncertain){submit();return;}if(!validateVisible())return;const gs=visibleGroups();if(index<gs.length-1){index++;render();}else submit();});
})();
