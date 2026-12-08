'use strict';
function calculate(people,hours,share,review,setup){
 const x=[people,hours,share,review,setup];
 if(x.some(v=>typeof v!=="number"||!Number.isFinite(v))||!Number.isInteger(people)||people<1||people>100000||hours<0||hours>168||share<0||share>100||review<0||review>100||setup<0||setup>1000000)return null;
 const baseline=people*hours,gross=baseline*share/100,net=gross*(1-review/100);
 return {baseline,gross,net,annual:net*48,payback:net>0?setup/net:null};
}
function initPlanner(){
 const f=document.getElementById("planner-form");if(!f)return;
 const keys=["people","hours","share","review","setup"],number=new Intl.NumberFormat("en-US",{maximumFractionDigits:1});
 const get=id=>document.getElementById(id),val=k=>get(k).value.trim()===""?NaN:Number(get(k).value);
 function update(){
 const input=keys.map(val),result=calculate(...input),status=get("planner-status"),summary=get("planner-summary"),copy=get("copy-plan"),download=get("download-plan");
 if(!result){["weekly","yearly","payback","baseline","gross"].forEach(id=>get(id).textContent="—");status.textContent="Enter values within the ranges shown to calculate a scenario.";summary.value="";copy.disabled=true;download.disabled=true;return;}
 const fmt=v=>number.format(v);
 get("weekly").textContent=fmt(result.net)+" h";get("yearly").textContent=fmt(result.annual)+" h";get("payback").textContent=result.payback===null?"Not reached":fmt(result.payback)+" weeks";
 get("baseline").textContent=fmt(result.baseline)+" h/week";get("gross").textContent=fmt(result.gross)+" h/week";
 status.textContent=result.net===0?"This scenario does not recover time. Revisit the task or review overhead.":"Illustrative scenario only — validate it with a real pilot.";
 summary.value=["AI workflow experiment — Amplify Labs AI","Baseline: "+fmt(result.baseline)+" team hours/week ("+input[0]+" people × "+input[1]+" hours).","Assumptions: AI handles "+input[2]+"%; review uses "+input[3]+"% of gross recovered time; setup "+input[4]+" hours.","Net potential: "+fmt(result.net)+" hours/week; "+fmt(result.annual)+" hours/year at 48 working weeks.","Setup time recovery: "+(result.payback===null?"not reached":fmt(result.payback)+" weeks")+".","Not measured savings or a financial forecast.","Experiment: choose 10 representative, permitted examples; record current time and quality; compare AI-assisted results including review and correction; stop if critical errors occur; decide whether the measured improvement justifies ongoing use.","Define the workflow and minimum acceptable quality before testing."].join("\n");copy.disabled=false;download.disabled=false;
 }
 f.addEventListener("input",update);f.addEventListener("submit",e=>{e.preventDefault();update()});f.addEventListener("reset",()=>setTimeout(update,0));
 get("copy-plan").addEventListener("click",async()=>{const field=get("planner-summary"),msg=get("copy-status");if(!field.value)return;try{if(!navigator.clipboard||!window.isSecureContext)throw Error("Clipboard not available");await navigator.clipboard.writeText(field.value);msg.textContent="Plan copied.";}catch{field.focus();field.select();msg.textContent="Plan selected. Use your device's Copy command.";}});
 get("download-plan").addEventListener("click",()=>{const field=get("planner-summary");if(!field.value)return;const url=URL.createObjectURL(new Blob([field.value],{type:"text/plain;charset=utf-8"}));const link=document.createElement("a");link.href=url;link.download="ai-workflow-experiment.txt";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 update();
}
document.addEventListener('DOMContentLoaded',initPlanner);
