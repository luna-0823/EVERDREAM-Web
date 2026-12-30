const languageKey="everdream-language";
let lang=localStorage.getItem(languageKey)||"zh";
const labels={zh:{eyebrow:"THE KINGDOM OF ENDLESS PLAY",heading:"选择一款游戏，开始冒险",subheading:"十三款来自开源项目的游戏，按玩法分类，点击即可试玩。",search:"搜索游戏",all:"全部分类",puzzle:"益智解谜",simulation:"模拟经营",adventure:"冒险剧情",creative:"创意装扮",mystery:"推理游戏",strategy:"策略桌游",arcade:"反应竞技",word:"文字游戏",music:"音乐节奏",party:"多人派对",count:"款游戏"},en:{eyebrow:"THE KINGDOM OF ENDLESS PLAY",heading:"Choose a game and begin",subheading:"Thirteen open-source games, organised by genre and ready to play.",search:"Search games",all:"All categories",puzzle:"Puzzle",simulation:"Simulation",adventure:"Adventure",creative:"Creative",mystery:"Mystery",strategy:"Strategy",arcade:"Arcade",word:"Word",music:"Music",party:"Party",count:"games"}};
const games=[
["skybound-flight","天空竞速 · 飞行棋","Skybound Flight","strategy","✈","2–4人同设备飞行棋","2–4 player local aeroplane chess"],
["crystal-sudoku","水晶数独","Crystal Sudoku","puzzle","▦","多难度数独与提示","Sudoku with levels and hints"],
["arcane-2048","魔法2048","Arcane 2048","puzzle","✧","合并数字，挑战2048","Merge tiles and reach 2048"],
["memory-match","记忆秘境","Memory Match","puzzle","❖","翻牌配对，考验记忆","Flip and match pairs"],
["dream-farm","梦幻农场","Dream Farm","simulation","♧","种植、经营并恢复浮空岛","Grow crops and restore a floating island"],
["starlight-journey","星辰旅途","Starlight Journey","adventure","✦","探索场景、物品与任务","Explore rooms, items and quests"],
["starmoon-atelier","星月衣坊","Starmoon Atelier","creative","❀","服饰搭配与造型保存","Dress-up, styling and saved looks"],
["midnight-case","午夜档案","Midnight Case","mystery","⌕","搜集线索、审问嫌疑人","Gather clues and question suspects"],
["royal-reversi","王国棋院","Royal Board Hall","strategy","♜","黑白棋与电脑对弈","Reversi with computer opponents"],
["quick-reflex","极速反应","Quick Reflex","arcade","ϟ","反应速度挑战","Reaction-time challenge"],
["word-oracle","神谕猜词","Word Oracle","word","字","颜色提示猜出隐藏单词","Guess the hidden word from color clues"],
["rhythm-stars","星音节拍","Rhythm Stars","music","♫","原创节奏谱按键挑战","Original beat-chart timing challenge"],
["wonder-party","欢乐派对","Wonder Party","party","✺","多人轮流进行限时词语挑战","Pass-and-play timed word challenges"]
];
function render(){document.documentElement.lang=lang==="zh"?"zh-CN":"en";document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=labels[lang][el.dataset.i18n]);const search=document.getElementById("searchGames");search.placeholder=labels[lang].search;document.getElementById("languageToggle").textContent=lang==="zh"?"EN":"中文";const filter=document.getElementById("categoryFilter");const old=filter.value||"all";filter.innerHTML=["all","puzzle","simulation","adventure","creative","mystery","strategy","arcade","word","music","party"].map(k=>`<option value="${k}">${labels[lang][k]}</option>`).join("");filter.value=old;drawGames();}
function drawGames(){const q=document.getElementById("searchGames").value.trim().toLowerCase();const cat=document.getElementById("categoryFilter").value;const items=games.filter(g=>(cat==="all"||g[3]===cat)&&(!q||(g[1]+g[2]+g[5]+g[6]).toLowerCase().includes(q)));document.getElementById("gameGrid").innerHTML=items.map(g=>`<a class="simple-game-card" href="./game.html?id=${g[0]}"><span class="simple-game-icon">${g[4]}</span><span><span class="simple-game-title">${lang==="zh"?g[1]:g[2]}</span><span class="simple-game-sub">${lang==="zh"?g[5]:g[6]}</span></span><span class="simple-game-arrow">→</span></a>`).join("");document.getElementById("gameCount").textContent=items.length+" "+labels[lang].count;}
document.getElementById("languageToggle").addEventListener("click",()=>{lang=lang==="zh"?"en":"zh";localStorage.setItem(languageKey,lang);render();});
document.getElementById("searchGames").addEventListener("input",drawGames);document.getElementById("categoryFilter").addEventListener("change",drawGames);render();