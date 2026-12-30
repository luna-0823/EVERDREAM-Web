/* EVERDREAM unified bilingual runtime.
 * Uses a free public translation endpoint for visible UI text; user-entered content is never sent.
 */
(function(){
"use strict";
const KEY="everdream-language";
const CACHE="everdream-translation-cache-v1";
let lang=localStorage.getItem(KEY)==="en"?"en":"zh";
const originalNodes=new WeakMap();
const originalAttrs=new WeakMap();
const cache=new Map();
let queue=[],running=0,scheduled=false,failed=0,batchMode=true,overlay=null;
const MAX_WORKERS=3;
const excluded="SCRIPT,STYLE,NOSCRIPT,TEXTAREA,INPUT,SELECT,OPTION,CODE,PRE,KBD,SAMP";
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
function cacheKey(text,target){return target+":"+hash(text);}
function getCached(text,target){
 const k=cacheKey(text,target);
 if(cache.has(k))return cache.get(k);
 try{const v=localStorage.getItem(CACHE+":"+k);if(v){cache.set(k,v);return v;}}catch(e){}
 return null;
}
function putCached(text,target,value){
 const k=cacheKey(text,target);cache.set(k,value);
 try{localStorage.setItem(CACHE+":"+k,value);}catch(e){}
}
function shouldTranslate(text){
 const s=text.trim();
 if(!s||s.length<2||/^([0-9\s.,:;!?+\-=/()%#*]+)$/.test(s))return false;
 if(!/[A-Za-z\u00C0-\u024F]/.test(s))return false;
 if(s.length>700)return false;
 return true;
}
function translateRemote(text,target){
 const params=new URLSearchParams({client:"gtx",sl:"auto",tl:target==="zh"?"zh-CN":"en",dt:"t",q:text});
 return fetch("https://translate.googleapis.com/translate_a/single?"+params.toString(),{method:"GET",mode:"cors",credentials:"omit"})
 .then(r=>{if(!r.ok)throw Error("translation endpoint "+r.status);return r.json();})
 .then(data=>{
   const result=(data[0]||[]).map(part=>part&&part[0]||"").join("");
   if(!result)throw Error("empty translation");
   putCached(text,target,result);
   return result;
 });
}
function enqueue(text,target,apply){
 const cached=getCached(text,target);
 if(cached!==null){apply(cached);return;}
 if(batchMode)showLanguageOverlay();
 if(queue.some(x=>x.text===text&&x.target===target)){queue.find(x=>x.text===text&&x.target===target).callbacks.push(apply);return;}
 queue.push({text,target,callbacks:[apply]});pump();
}
function showLanguageOverlay(){
 if(overlay||!document.body||window!==window.top||document.body.classList.contains("game-shell"))return;
 overlay=document.createElement("div");overlay.id="everdream-language-loading";
 overlay.textContent=lang==="zh"?"正在统一页面语言…":"Applying your language…";
 Object.assign(overlay.style,{position:"fixed",inset:"0",zIndex:"2147483647",display:"grid",placeItems:"center",background:"rgba(8,14,30,.94)",color:"#f4e6c2",font:"500 15px system-ui,sans-serif",letterSpacing:".04em",textAlign:"center",padding:"24px"});
 document.body.appendChild(overlay);
}
function finishBatch(){if(batchMode&&queue.length===0&&running===0){if(overlay){overlay.remove();overlay=null;}batchMode=false;}}
function pump(){
 while(running<MAX_WORKERS&&queue.length){
  const item=queue.shift();running++;
  translateRemote(item.text,item.target).then(result=>item.callbacks.forEach(fn=>fn(result))).catch(()=>{
    failed++;item.callbacks.forEach(fn=>fn(null));
  }).finally(()=>{running--;pump();finishBatch();});
 }
}
function targetLang(){return lang==="zh"?"zh":"en";}
function unavailable(){return lang==="zh"?"翻译暂不可用":"Translation unavailable";}
function translateTitle(){const title=document.title;if(!shouldTranslate(title))return;enqueue(title,targetLang(),result=>{if(result)document.title=result;else document.title=unavailable();});}
function translateTextNode(node){
 if(!node||!node.parentElement||node.parentElement.closest(excluded+" ,[data-no-translate]"))return;
 if(!originalNodes.has(node))originalNodes.set(node,node.nodeValue);
 const original=originalNodes.get(node);
 if(!shouldTranslate(original))return;
 const target=targetLang();
 enqueue(original,target,result=>{
  if(!node.isConnected)return;
  if(result){if(node.nodeValue!==result)node.nodeValue=result;}
  // Keep the original text on failure. Rewriting it would requeue the same request.
 });
}
function translateAttribute(el,attr){
 const key=attr;
 let values=originalAttrs.get(el);if(!values){values={};originalAttrs.set(el,values);}
 if(!(key in values))values[key]=el.getAttribute(attr)||"";
 const original=values[key];if(!shouldTranslate(original))return;
 enqueue(original,targetLang(),result=>{
  if(el.isConnected){const value=result||unavailable();if(el.getAttribute(attr)!==value)el.setAttribute(attr,value);}
 });
}
function scan(root){
 if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let node;while((node=walker.nextNode()))translateTextNode(node);
 if(root.nodeType===1){
  ["placeholder","title","aria-label","alt"].forEach(a=>{if(root.hasAttribute(a))translateAttribute(root,a);});
  root.querySelectorAll("[placeholder],[title],[aria-label],[alt]").forEach(el=>["placeholder","title","aria-label","alt"].forEach(a=>{if(el.hasAttribute(a))translateAttribute(el,a);}));
 }
}
function setLanguage(next){
 if(next!=="zh"&&next!=="en")return;
 lang=next;batchMode=true;
 document.documentElement.lang=lang==="zh"?"zh-CN":"en";
 try{localStorage.setItem(KEY,lang);}catch(e){}
 translateTitle();
 scan(document.body);
 finishBatch();
 document.dispatchEvent(new CustomEvent("everdream:language",{detail:{language:lang}}));
}
window.EVERDREAM_I18N={get language(){return lang;},setLanguage,refresh:()=>scan(document.body),translate:text=>new Promise(resolve=>enqueue(String(text),targetLang(),resolve))};
window.addEventListener("storage",e=>{if(e.key===KEY)setLanguage(e.newValue);});
window.addEventListener("message",e=>{if(e.data&&e.data.type==="EVERDREAM_LANGUAGE")setLanguage(e.data.language);});
window.addEventListener("everdream:language-change",e=>setLanguage(e.detail&&e.detail.language));
document.addEventListener("DOMContentLoaded",()=>{translateTitle();scan(document.body);});
if(document.body){document.documentElement.lang=lang==="zh"?"zh-CN":"en";translateTitle();scan(document.body);finishBatch();}
if(document.documentElement){
 new MutationObserver(records=>records.forEach(record=>{
  if(record.type==="characterData")translateTextNode(record.target);
  else record.addedNodes.forEach(node=>{if(node.nodeType===3)translateTextNode(node);else if(node.nodeType===1)scan(node);});
 })).observe(document.documentElement,{subtree:true,childList:true,characterData:true});
}
})();
