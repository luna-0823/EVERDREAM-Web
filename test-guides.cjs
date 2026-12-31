// Run from site root with playwright-core and Chrome. Pass the deployed site URL to test live.
const {chromium}=require("playwright-core"),fs=require("fs"),path=require("path"),assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({channel:"chrome",headless:true});
 const online=process.argv[2],base=online||"http://localhost/";
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
 p.setDefaultTimeout(12000);
 if(!online)await p.route("**/*",r=>{
  const u=new URL(r.request().url()),file=path.resolve("."+u.pathname);
  if(u.hostname!=="localhost"||!file.startsWith(process.cwd()+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return r.abort();
  return r.fulfill({path:file});
 });
 p.on("pageerror",e=>{console.error("ERROR",e.message);process.exitCode=1});
 try{
 await p.goto(base+"index.html");
 assert.equal(await p.locator(".realm-island-card").count(),10);
 const links=await p.locator(".realm-island-card").evaluateAll(a=>a.map(e=>e.href));
 let ids=[];
 for(const url of links){
  await p.goto(url);const a=p.locator(".realm-catalog-card");
  assert(await a.count(),url);
  ids.push(...await a.evaluateAll(a=>a.map(e=>new URL(e.href).searchParams.get("id"))));
 }
 assert.equal(new Set(ids).size,308);assert.equal(ids.length,308);
 console.log("10 islands / 308 unique links");
 for(const id of ["pa-2048","pa-connect4","pa-tetris","pa-frogger","pa-animalquiz",...(online?["dream-farm","starlight-journey","starmoon-atelier","midnight-case","rhythm-stars","wonder-party","skybound-flight","hextris"]:[])]){
 try{
 await p.goto(base+"game.html?id="+id,{waitUntil:"domcontentloaded"});
 const dialog=p.locator("#gameGuideDialog");
 await dialog.waitFor();
 const goal=await p.innerText("#gameGuideGoal");
 await p.tap("#guideLang");assert.notEqual(await p.innerText("#gameGuideGoal"),goal);
 await p.tap("#guideLang");assert.equal(await p.innerText("#gameGuideGoal"),goal);
 await p.tap("#confirmGameGuide");await dialog.waitFor({state:"hidden"});
 if(await p.isVisible("#startConfiguredGame"))await p.tap("#startConfiguredGame");
 const frame=p.frameLocator("#gameFrame");
 if(id.startsWith("pa-")){
 await frame.locator("#game-stage>*").first().waitFor({state:"attached"});
 assert(!/could not load/i.test(await frame.locator("#game-stage").innerText()));
 const status=frame.locator("#case-status");
 await frame.locator("body").evaluate(body=>{const node=body.ownerDocument.createElement("span");node.id="case-status";node.textContent="Score: 7";body.append(node)});
 await frame.getByText("得分: 7",{exact:true}).first().waitFor({state:"attached"});
 await status.evaluate(n=>n.firstChild.data="Score: 8");
 await frame.getByText("得分: 8",{exact:true}).first().waitFor({state:"attached"});
 if(id==="pa-tetris"||id==="pa-frogger"){await frame.locator("#touch-pad button").nth(2).tap()}
 }else{
 await frame.locator("body > :not(script,style,link)").first().waitFor({state:"attached"});
 console.log(id,(await frame.locator("body").innerText()).slice(0,50));
 }
 for(const method of ["esc","outside","x"]){
 await p.tap("#openGameGuide");await dialog.waitFor();
 if(method==="esc")await p.keyboard.press("Escape");
 if(method==="outside")await p.mouse.click(3,3);
 if(method==="x")await p.tap("#closeGameGuide");
 await dialog.waitFor({state:"hidden"});
 }
 await p.setViewportSize({width:1280,height:720});
 await p.click("#languageToggle");await frame.locator('html[lang="en"]').waitFor({state:'attached'});
 await p.click("#languageToggle");await frame.locator('html[lang="zh-CN"]').waitFor({state:'attached'});
 console.log("PASS",id);await p.setViewportSize({width:390,height:844});
 }catch(e){console.error("FAIL",id,e.message.slice(0,180));process.exitCode=1}
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});