// Native page strings live in app, realm and guides. Only translate known UI labels in hosted frames.
(()=>{
 const key="everdream-language",embedded=window!==window.top;
 let lang=localStorage.getItem(key)==="en"?"en":"zh";
 const words={
 "Score":"得分","Time":"时间","Best":"最佳","Best score":"最高分","High score":"最高分","Moves":"步数","Level":"关卡","Lives":"生命","Round":"回合","Turns":"轮次","Points":"分数","Time left":"剩余时间","Player":"玩家","Player 1":"玩家一","Player 2":"玩家二","Your turn":"轮到你了","You":"你","AI":"电脑","vs AI":"对战电脑","AI thinking":"电脑思考中","2P":"双人","2 Players":"两人对战","Difficulty":"难度","Easy":"简单","Med":"普通","Medium":"普通","Normal":"普通","Hard":"困难","Mode":"模式","Classic":"经典","Start":"开始","Start game":"开始游戏","Play":"开始","Play again":"再玩一次","New game":"新游戏","Restart":"重新开始","Reset":"重置","Pause":"暂停","Paused":"已暂停","Resume":"继续","Continue":"继续","Game over":"游戏结束","You win":"你赢了","You lose":"你输了","You lost":"你输了","Draw":"平局","Victory":"胜利","Defeat":"失败","Try again":"再试一次","Help":"帮助","How to play":"玩法说明","Hint":"提示","Solve":"求解","Share":"分享","Close":"关闭","Next":"下一步","Back":"返回","Submit":"提交","Clear":"清空","Shuffle":"打乱","Undo":"撤销","Settings":"设置","Sound":"音效","Music":"音乐","Confirm":"确认","Cancel":"取消","Save":"保存","Correct":"正确","Wrong":"错误","Answer":"答案","Question":"问题","Skip":"跳过","Rotate":"旋转","Delete all dolls":"删除全部人偶","Create A New Doll":"创建人偶","Save Dolls":"保存人偶","Save As image":"保存图片","Switch Doll":"切换人偶","Toggle Multiselect":"切换多选","Hair":"发型","Dress":"服装","Face":"脸部","Shoes":"鞋子","Accessory":"配饰","结束一天":"End day","收获":"Harvest","播种":"Plant","本地游戏":"Local game","开始对局":"Start match","重新开始":"Restart"
 };
 const map=new Map(Object.entries(words).map(([k,v])=>[k.toLowerCase(),v]));
 function translate(s){
  if(typeof s!=="string")return s;
  if(lang==="en")return /[\u4e00-\u9fff]/.test(s)?s.replace(/^\s*(\S+)\s*$/,(_,v)=>map.get(v)||_):s;
  return s.replace(/^([^a-zA-Z\u4e00-\u9fff]*)([a-zA-Z][a-zA-Z ]*?[a-zA-Z0-9]|2P)([!:：. …\d/\-]*)$/i,(all,a,k,b)=>{
   const value=map.get(k.toLowerCase());
   return value?a+value+b:all;
  });
 }
 const saved=new WeakMap();
 function update(node){
  if(!node.parentElement||node.parentElement.closest("script,style,textarea,code,pre,[contenteditable],[data-no-translate]"))return;
  const old=saved.get(node),current=node.data;
  const raw=old&&old.out===current?old.raw:current,out=translate(raw);
  if(raw!==out||old)saved.set(node,{raw,out});
  if(current!==out)node.data=out;
 }
 function scan(root){
  if(!root||!embedded)return;
  if(root.nodeType===3)return update(root);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(walker.nextNode())update(walker.currentNode);
 }
 function setLanguage(next){
  if(!["en","zh"].includes(next))return;
  const changed=lang!==next;lang=next;
  document.documentElement.lang=lang==="zh"?"zh-CN":"en";
  if(localStorage.getItem(key)!==lang)localStorage.setItem(key,lang);
  if(changed){scan(document.body);document.dispatchEvent(new CustomEvent("everdream:language",{detail:{language:lang}}))}
 }
 window.EVERDREAM_I18N={get language(){return lang},setLanguage,refresh:()=>scan(document.body),translate:async s=>translate(s)};
 setLanguage(lang);
 addEventListener("storage",e=>{if(e.key===key)setLanguage(e.newValue)});
 addEventListener("message",e=>{if(e.origin===location.origin&&e.source===parent&&e.data?.type==="EVERDREAM_LANGUAGE")setLanguage(e.data.language)});
 addEventListener("everdream:language-change",e=>setLanguage(e.detail?.language));
 if(!embedded)return;
 scan(document.body);
 new MutationObserver(records=>{
  for(const r of records){
   if(r.type==="characterData")update(r.target);
   else for(const n of r.addedNodes)if(n.isConnected)scan(n);
  }
 }).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
 // Translate a small, known set of HUD labels only. Leave puzzle text untouched.
 if(location.pathname.includes("/pixel-arcade/")&&window.CanvasRenderingContext2D){
  for(const method of ["fillText","strokeText"]){
   const proto=CanvasRenderingContext2D.prototype,draw=proto[method];
   proto[method]=function(text,...args){
    return draw.call(this,/^(?:score|level|best|time|game over|paused|you win|you lose|lives)\b/i.test(text)?translate(text):text,...args);
   };
  }
 }
})();