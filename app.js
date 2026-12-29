const copy={
zh:{navWorld:"王国地图",navGames:"游戏大厅",navAbout:"关于王国",modeStandard:"普通模式",modeCompact:"简洁模式",heroEyebrow:"A WORLD BEYOND IMAGINATION",heroTitleA:"每一座岛屿",heroTitleB:"都是新的冒险",heroDescription:"穿越云海，探索失落的秘境。在永梦王国，每一次选择都将开启一段不同的旅程。",explore:"探索王国",browseGames:"浏览全部游戏",heroFootnote:"TEN REALMS · ENDLESS WAYS TO PLAY",artCaption:"浮于云端的永梦之境",scroll:"向下探索",worldEyebrow:"THE TEN REALMS",worldTitle:"十座岛屿，十种奇遇",worldIntro:"每一座岛屿都有自己的秘密。选择你的目的地，开始探索。",libraryEyebrow:"THE GAME COLLECTION",libraryTitle:"发现你的下一场游戏",libraryIntro:"每一款游戏都是王国的一段旅程。所有游戏拥有同等的探索与体验价值。",closingEyebrow:"YOUR STORY STARTS HERE",closingTitle:"王国的大门，始终为你敞开。",exploreAgain:"再次探索",search:"搜索游戏",all:"全部",puzzle:"益智解谜",simulation:"模拟经营",adventure:"冒险剧情",creative:"创意装扮",mystery:"推理游戏",strategy:"策略桌游",arcade:"反应竞技",word:"文字游戏",music:"音乐节奏",party:"多人派对",coming:"即将开放",toast:"这款游戏正在准备中，敬请期待。"},
en:{navWorld:"World Map",navGames:"Game Library",navAbout:"About",modeStandard:"Standard",modeCompact:"Compact",heroEyebrow:"A WORLD BEYOND IMAGINATION",heroTitleA:"Every island",heroTitleB:"holds an adventure",heroDescription:"Cross the sea of clouds and uncover forgotten wonders. In Everdream, every choice opens a different journey.",explore:"Explore the Kingdom",browseGames:"Browse All Games",heroFootnote:"TEN REALMS · ENDLESS WAYS TO PLAY",artCaption:"A dreamland above the clouds",scroll:"SCROLL TO EXPLORE",worldEyebrow:"THE TEN REALMS",worldTitle:"Ten islands. Ten wondrous realms.",worldIntro:"Every island keeps its own secrets. Choose a destination and begin.",libraryEyebrow:"THE GAME COLLECTION",libraryTitle:"Find your next adventure",libraryIntro:"Every game is a journey in the kingdom. Each title has equal place in our collection.",closingEyebrow:"YOUR STORY STARTS HERE",closingTitle:"The gates of the kingdom are always open.",exploreAgain:"Explore Again",search:"Search games",all:"All",puzzle:"Puzzle",simulation:"Simulation",adventure:"Adventure",creative:"Creative",mystery:"Mystery",strategy:"Strategy",arcade:"Arcade",word:"Word",music:"Music",party:"Party",coming:"COMING SOON",toast:"This game is being prepared. Stay tuned."}
};
const realms=[
["01","月光小镇","MOONLIGHT VILLAGE","✿","simulation","#427d77","#1b3150","#c0d9a0"],
["02","智慧圣殿","TEMPLE OF WISDOM","◇","puzzle","#3a6885","#172a4e","#8dd4e3"],
["03","星辰森林","STARLIGHT FOREST","✧","adventure","#345e62","#162744","#a4d8b7"],
["04","星月衣坊","STARMOON ATELIER","❀","creative","#815d85","#352b58","#e4b6d6"],
["05","迷雾档案馆","MIST ARCHIVES","⌑","mystery","#5b637d","#202642","#b9c5e8"],
["06","王国棋院","ROYAL BOARD HALL","♜","strategy","#8b704e","#3a2d48","#e9cc91"],
["07","闪电竞技场","LIGHTNING ARENA","ϟ","arcade","#496a91","#1b2b50","#9cd6ef"],
["08","星语图书馆","STARLANGUAGE LIBRARY","✧","word","#6c5f91","#282c57","#d1b9f3"],
["09","音律殿堂","MELODY PALACE","♫","music","#7b648f","#34284f","#e4b8d7"],
["10","欢乐嘉年华","WONDER CARNIVAL","✺","party","#9a705e","#45304e","#f4c38e"]
];
const games=[
["skybound-flight","天空竞速 · 飞行棋","Skybound Flight","party","✈","#315d79","#172b4e","#9dd9dc"],
["crystal-sudoku","水晶数独","Crystal Sudoku","puzzle","▦","#397b83","#172d4c","#a6e5d7"],
["arcane-2048","魔法2048","Arcane 2048","puzzle","✧","#6a5b9a","#25264e","#c7b8fa"],
["memory-match","记忆秘境","Memory Match","arcade","❖","#426b88","#1c2c50","#a8d6e8"],
["dream-farm","梦幻农场","Dream Farm","simulation","♧","#477c64","#1d3d42","#b4df9c"],
["starlight-journey","星辰旅途","Starlight Journey","adventure","✦","#3b6586","#202c58","#b6d6f5"],
["starmoon-atelier","星月衣坊","Starmoon Atelier","creative","❀","#805f8a","#3c2c5b","#edc2df"],
["midnight-case","午夜档案","The Midnight Case","mystery","⌕","#5b6689","#242b4d","#c2c9e8"],
["quick-reflex","极速反应","Quick Reflex","arcade","ϟ","#3d718d","#1b3152","#a6e6ef"],
["word-oracle","神谕猜词","Word Oracle","word","✧","#77679a","#2d2c58","#d6c1ff"],
["rhythm-stars","星音节拍","Rhythm Stars","music","♫","#805b89","#39264f","#efb8e6"],
["wonder-party","欢乐派对","Wonder Party","party","✺","#98704f","#4b334d","#f3d19a"]
];
let lang=localStorage.getItem("everdream-language")||"zh";let mode=localStorage.getItem("everdream-mode")||"standard";let filter="all";
const t=k=>copy[lang][k]||k;
function applyPrefs(){document.documentElement.lang=lang==="zh"?"zh-CN":"en";document.body.classList.toggle("compact",mode==="compact");document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(copy[lang][k])el.textContent=t(k)});document.getElementById("languageToggle").textContent=lang==="zh"?"EN":"中文";document.getElementById("modeToggle").querySelector("[data-i18n]").textContent=t(mode==="standard"?"modeStandard":"modeCompact");document.getElementById("gameSearch").placeholder=lang==="zh"?"搜索游戏名称":"Search games";renderRealms();renderFilters();renderGames()}
function renderRealms(){document.getElementById("realmGrid").innerHTML=realms.map(r=>`<a class="realm-card" href="#games" data-category="${r[4]}" data-symbol="${r[3]}" style="--realm-a:${r[5]};--realm-b:${r[6]};--realm-glow:${r[7]}"><span class="realm-number">${r[0]} / REALM</span><span><span class="realm-name">${lang==="zh"?r[1]:r[2]}</span><br/><span class="realm-en">${lang==="zh"?r[2]:r[1]}</span></span><span class="realm-arrow">↗</span></a>`).join("");document.querySelectorAll(".realm-card").forEach(el=>el.addEventListener("click",()=>{filter=el.dataset.category;renderFilters();renderGames()}))}
const categories=["all","puzzle","simulation","adventure","creative","mystery","strategy","arcade","word","music","party"];
function renderFilters(){document.getElementById("filters").innerHTML=categories.map(c=>`<button class="filter-button ${filter===c?"active":""}" data-filter="${c}">${t(c)}</button>`).join("");document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;renderFilters();renderGames()}))}
function renderGames(){const q=document.getElementById("gameSearch").value.trim().toLowerCase();const list=games.filter(g=>(filter==="all"||g[3]===filter)&&(!q||(g[1]+g[2]).toLowerCase().includes(q)));document.getElementById("gameGrid").innerHTML=list.map((g,i)=>`<button class="game-card" data-game="${g[0]}" style="text-align:left;color:inherit;--game-a:${g[5]};--game-b:${g[6]};--game-glow:${g[7]}"><span class="game-art" data-glyph="${g[4]}"><span class="game-status">${t("coming")}</span></span><span class="game-meta"><span><span class="game-title">${lang==="zh"?g[1]:g[2]}</span><br/><span class="game-category">${t(g[3])}</span></span><span class="game-number">${String(games.indexOf(g)+1).padStart(2,"0")}</span></span></button>`).join("");document.querySelectorAll("[data-game]").forEach(b=>b.addEventListener("click",()=>showToast(t("toast"))))}
let toastTimer;function showToast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600)}
document.getElementById("languageToggle").addEventListener("click",()=>{lang=lang==="zh"?"en":"zh";localStorage.setItem("everdream-language",lang);applyPrefs()});
document.getElementById("modeToggle").addEventListener("click",()=>{mode=mode==="standard"?"compact":"standard";localStorage.setItem("everdream-mode",mode);applyPrefs()});
document.getElementById("gameSearch").addEventListener("input",renderGames);
document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));
applyPrefs();
