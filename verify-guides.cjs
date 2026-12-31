const fs=require("node:fs"),assert=require("node:assert/strict"),vm=require("node:vm");
global.window=global;
for(const file of ["app.js","realm.js","language-runtime.js","guides.js","native-help.js"])new vm.Script(fs.readFileSync(file,"utf8"));
require("./guides.js");require("./native-help.js");
const html=fs.readFileSync("game.html","utf8");
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
const extra=JSON.parse(html.match(/const games=(\{[\s\S]*?\n\});/)[1]);
require("./vendor/pixel-arcade/js/catalog.js");
const expected=[...__pendingCatalog.map(g=>"pa-"+g.id),...Object.keys(extra)];
assert.deepEqual(EDGuides.map(g=>g.id).sort(),expected.sort());
assert.equal(new Set(expected).size,expected.length);
const missing=[],seen=new Set();
for(const g of EDGuides){
 if(g.id.startsWith("pa-")){
  assert(EDHelp[g.id]?.trim(),g.id);
  assert(fs.existsSync(g.source),g.source);
 }else if(process.argv.includes("--deployed"))assert(fs.existsSync(extra[g.id][5].split("?")[0]),g.id);
 for(const lang of ["zh","en"]){
  const copy=g[lang];assert(copy.name.trim()&&copy.goal.trim(),g.id);
  const gaps=["controls","steps","end","tip"].filter(k=>!copy[k]?.trim());
  if(gaps.length){missing.push([g.id,lang,...gaps]);assert.equal(g.status,"pending",g.id)}
  if(g.status==="source"){
   assert(!seen.has(copy.steps),g.id);seen.add(copy.steps);
   assert(!/以游戏.*为准|follow the game.s instructions/i.test(copy.steps));
  }
 }
}
console.log("Static records:",expected.length,"Incomplete:",new Set(missing.map(r=>r[0])).size);
if(process.argv.includes("--strict"))assert.equal(missing.length,0,"Unfinished bilingual guides");