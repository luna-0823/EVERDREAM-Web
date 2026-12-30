const languageKey="everdream-language";
let lang=localStorage.getItem(languageKey)||"zh";
const labels={zh:{eyebrow:"THE TEN REALMS",heading:"探索十座岛屿，开启不同冒险",subheading:"每座岛屿都有自己的游戏世界。选择你喜欢的玩法，直接进入。",search:"搜索游戏",all:"全部岛屿",count:"款游戏",realm:"进入岛屿",games:"款游戏",realms:[
"智慧圣殿","月光小镇","星辰森林","星月衣坊","迷雾档案馆","王国棋院","闪电竞技场","星语图书馆","音律殿堂","欢乐嘉年华"],
cats:["益智解谜","模拟经营","冒险剧情","创意装扮","推理游戏","策略桌游","反应竞技","文字游戏","音乐节奏","多人派对"]},
en:{eyebrow:"THE TEN REALMS",heading:"Explore ten realms. Find your kind of play.",subheading:"Every island has its own collection of games. Choose a realm and start playing.",search:"Search games",all:"All realms",count:"games",realm:"Explore realm",games:"games",realms:[
"Temple of Wisdom","Moonlight Town","Starlight Forest","Starmoon Atelier","Mist Archive","Kingdom Chess Hall","Lightning Arena","Starlit Library","Hall of Melody","Wonder Carnival"],
cats:["Puzzle","Simulation","Adventure","Creative Dress-up","Mystery","Strategy Board Games","Reaction Arcade","Word Games","Music Rhythm","Party"]}};
const realms=[
["wisdom","益智解谜","Puzzle","✧","linear-gradient(135deg,#375e72,#172d4b)","智慧圣殿","Temple of Wisdom",["crystal-sudoku","arcane-2048","memory-match"]],
["moonlight","模拟经营","Simulation","☾","linear-gradient(135deg,#477b72,#1c3c45)","月光小镇","Moonlight Town",["dream-farm"]],
["forest","冒险剧情","Adventure","✦","linear-gradient(135deg,#356c55,#182f37)","星辰森林","Starlight Forest",["starlight-journey"]],
["atelier","创意装扮","Creative Dress-up","❀","linear-gradient(135deg,#8b628c,#392d55)","星月衣坊","Starmoon Atelier",["starmoon-atelier"]],
["archive","推理游戏","Mystery","⌕","linear-gradient(135deg,#64718b,#27334c)","迷雾档案馆","Mist Archive",["midnight-case"]],
["chess","策略桌游","Strategy Board Games","♜","linear-gradient(135deg,#9b8051,#463b37)","王国棋院","Kingdom Chess Hall",["skybound-flight","royal-reversi"]],
["arena","反应竞技","Reaction Arcade","ϟ","linear-gradient(135deg,#477ca1,#203752)","闪电竞技场","Lightning Arena",["quick-reflex"]],
["library","文字游戏","Word Games","字","linear-gradient(135deg,#76679d,#332d55)","星语图书馆","Starlit Library",["word-oracle"]],
["melody","音乐节奏","Music Rhythm","♫","linear-gradient(135deg,#9a6688,#422c50)","音律殿堂","Hall of Melody",["rhythm-stars"]],
["carnival","多人派对","Party","✺","linear-gradient(135deg,#b17d58,#563d3c)","欢乐嘉年华","Wonder Carnival",["wonder-party"]]
];
const games={
"skybound-flight":["天空竞速·飞行棋","Skybound Flight","2–4人棋盘对战，支持电脑对手","Board game for 2–4 players, with a local AI opponent"],
"crystal-sudoku":["水晶数独","Crystal Sudoku","数独谜题、提示与笔记","Sudoku puzzles, hints and notes"],
"arcane-2048":["魔法2048","Arcane 2048","合并数字，挑战2048","Merge tiles and reach 2048"],
"memory-match":["记忆秘境","Memory Match","翻牌配对，考验记忆","Flip and match pairs"],
"dream-farm":["梦幻农场","Dream Farm","种植、经营并恢复浮空岛","Grow crops and restore a floating island"],
"starlight-journey":["星辰旅途","Starlight Journey","探索场景、物品与任务","Explore rooms, items and quests"],
"starmoon-atelier":["星月衣坊","Starmoon Atelier","服饰搭配与造型保存","Dress-up, styling and saved looks"],
"midnight-case":["午夜档案","Midnight Case","搜集线索、审问嫌疑人","Gather clues and question suspects"],
"royal-reversi":["王国棋院","Royal Reversi","黑白棋与电脑对弈","Reversi with computer opponents"],
"quick-reflex":["极速反应","Quick Reflex","反应速度挑战","Reaction-time challenge"],
"word-oracle":["神谕猜词","Word Oracle","根据颜色提示猜词","Guess the hidden word from color clues"],
"rhythm-stars":["星音节拍","Rhythm Stars","原创节奏谱按键挑战","Original beat-chart timing challenge"],
"wonder-party":["欢乐派对","Wonder Party","多人轮流进行限时词语挑战","Pass-and-play timed word challenges"]};
function render(){document.documentElement.lang=lang==="zh"?"zh-CN":"en";document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=labels[lang][el.dataset.i18n]);const search=document.getElementById("searchGames");search.placeholder=labels[lang].search;document.getElementById("languageToggle").textContent=lang==="zh"?"EN":"中文";drawRealms();}
function drawRealms(){const q=document.getElementById("searchGames").value.trim().toLowerCase();const grid=document.getElementById("realmGrid");let total=0;grid.innerHTML=realms.map((r,i)=>{const matches=r[7].filter(id=>{const g=games[id];return !q||(g[0]+g[1]+g[2]+g[3]).toLowerCase().includes(q)});if(!matches.length)return "";total+=matches.length;return `<section class="realm-section" id="realm-${r[0]}"><div class="realm-heading"><div><span class="realm-number">0${i+1} / REALM</span><h2>${lang==="zh"?r[5]:r[6]}</h2><p>${labels[lang].cats[i]}</p></div><span class="realm-symbol" style="background:${r[4]}">${r[3]}</span></div><div class="realm-games">${matches.map(id=>{const g=games[id];return `<a class="realm-game" href="./game.html?id=${id}"><span class="realm-game-icon">${r[3]}</span><span class="realm-game-copy"><strong>${lang==="zh"?g[0]:g[1]}</strong><small>${lang==="zh"?g[2]:g[3]}</small></span><span class="realm-game-arrow">↗</span></a>`}).join("")}</div></section>`}).join("");document.getElementById("gameCount").textContent=total+" "+labels[lang].count;}
document.getElementById("languageToggle").addEventListener("click",()=>{lang=lang==="zh"?"en":"zh";localStorage.setItem(languageKey,lang);render();});
document.getElementById("searchGames").addEventListener("input",drawRealms);render();