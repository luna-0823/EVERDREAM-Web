const languageKey="everdream-language";
let lang=localStorage.getItem(languageKey)||"zh";
const labels={zh:{eyebrow:"THE KINGDOM OF ENDLESS PLAY",heading:"选择一款游戏，开始冒险",subheading:"十二款不同类型的小游戏，全部可以直接试玩。",search:"搜索游戏",all:"全部分类",puzzle:"益智解谜",simulation:"模拟经营",adventure:"冒险剧情",creative:"创意装扮",mystery:"推理游戏",strategy:"策略桌游",arcade:"反应竞技",word:"文字游戏",music:"音乐节奏",party:"多人派对",play:"开始游戏",count:"款游戏"},en:{eyebrow:"THE KINGDOM OF ENDLESS PLAY",heading:"Choose a game and begin",subheading:"Twelve different games, ready to play in your browser.",search:"Search games",all:"All categories",puzzle:"Puzzle",simulation:"Simulation",adventure:"Adventure",creative:"Creative",mystery:"Mystery",strategy:"Strategy",arcade:"Arcade",word:"Word",music:"Music",party:"Party",play:"Play",count:"games"}};
const games=[
["skybound-flight","天空竞速 · 飞行棋","Skybound Flight","party","✈","同设备轮流玩 / 电脑对战","Pass-and-play / AI opponent"],
["crystal-sudoku","水晶数独","Crystal Sudoku","puzzle","▦","经典九宫格数字谜题","Classic 9×9 number puzzle"],
["arcane-2048","魔法2048","Arcane 2048","puzzle","✧","合并数字，挑战2048","Merge tiles to reach 2048"],
["memory-match","记忆秘境","Memory Match","arcade","❖","翻牌配对，考验记忆","Flip and match pairs"],
["dream-farm","梦幻农场","Dream Farm","simulation","♧","播种、收获、经营农场","Plant, harvest and manage"],
["starlight-journey","星辰旅途","Starlight Journey","adventure","✦","选择决定故事走向","Choices shape your story"],
["starmoon-atelier","星月衣坊","Starmoon Atelier","creative","❀","自由搭配你的造型","Create your own outfit"],
["midnight-case","午夜档案","The Midnight Case","mystery","⌕","搜集线索，找出真相","Find clues and solve the case"],
["royal-reversi","王国棋院","Royal Board Hall","strategy","♜","双人黑白棋策略对弈","Two-player Reversi strategy"],
["quick-reflex","极速反应","Quick Reflex","arcade","ϟ","测试你的反应速度","Test your reaction speed"],
["word-oracle","神谕猜词","Word Oracle","word","字","有限次数猜出隐藏单词","Guess the hidden word"],
["rhythm-stars","星音节拍","Rhythm Stars","music","♫","跟随节拍按键得分","Hit the beat and score"],
["wonder-party","欢乐派对","Wonder Party","party","✺","多人轮流挑战派对题目","Pass-the-device party prompts"]
];
function render(){document.documentElement.lang=lang==="zh"?"zh-CN":"en";document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=labels[lang][el.dataset.i18n]);const search=document.getElementById("searchGames");search.placeholder=labels[lang].search;document.getElementById("languageToggle").textContent=lang==="zh"?"EN":"中文";const filter=document.getElementById("categoryFilter");const old=filter.value||"all";filter.innerHTML=["all","puzzle","simulation","adventure","creative","mystery","strategy","arcade","word","music","party"].map(k=>`<option value="${k}">${labels[lang][k]}</option>`).join("");filter.value=old;drawGames();}
function drawGames(){const q=document.getElementById("searchGames").value.trim().toLowerCase();const cat=document.getElementById("categoryFilter").value;const items=games.filter(g=>(cat==="all"||g[3]===cat)&&(!q||(g[1]+g[2]+g[5]+g[6]).toLowerCase().includes(q)));document.getElementById("gameGrid").innerHTML=items.map(g=>`<a class="simple-game-card" href="./game.html?id=${g[0]}"><span class="simple-game-icon">${g[4]}</span><span><span class="simple-game-title">${lang==="zh"?g[1]:g[2]}</span><span class="simple-game-sub">${lang==="zh"?g[5]:g[6]}</span></span><span class="simple-game-arrow">→</span></a>`).join("");document.getElementById("gameCount").textContent=items.length+" "+labels[lang].count;}
document.getElementById("languageToggle").addEventListener("click",()=>{lang=lang==="zh"?"en":"zh";localStorage.setItem(languageKey,lang);render();});
document.getElementById("searchGames").addEventListener("input",drawGames);document.getElementById("categoryFilter").addEventListener("change",drawGames);render();