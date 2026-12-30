# EVERDREAM Ten Realms — Game, AI, Language and Responsive Map

## Canonical realm assignments
| # | Realm | Genre | Games |
|---|---|---|---|
| 01 | 智慧圣殿 · Temple of Wisdom | 益智解谜 | 水晶数独、魔法2048、记忆秘境 |
| 02 | 月光小镇 · Moonlight Town | 模拟经营 | 梦幻农场 |
| 03 | 星辰森林 · Starlight Forest | 冒险剧情 | 星辰旅途 |
| 04 | 星月衣坊 · Starmoon Atelier | 创意装扮 | 星月衣坊 |
| 05 | 迷雾档案馆 · Mist Archive | 推理游戏 | 午夜档案 |
| 06 | 王国棋院 · Kingdom Chess Hall | 策略桌游 | 天空竞速·飞行棋、王国棋院黑白棋 |
| 07 | 闪电竞技场 · Lightning Arena | 反应竞技 | 六角方块及街机游戏 |
| 08 | 星语图书馆 · Starlit Library | 文字游戏 | 神谕猜词 |
| 09 | 音律殿堂 · Hall of Melody | 音乐节奏 | 星音节拍 |
| 10 | 欢乐嘉年华 · Wonder Carnival | 多人派对 | 欢乐派对 |

## Game integration\n- Skybound Flight uses ZTMYO/MinimalistAeroplaneChess pinned at bfb5573358a27d8ec7798c9414c5c3deb0ae5a3b (AGPL-3.0). It is built as a static frontend for local 2–4 player and local AI play. Online rooms are disabled because GitHub Pages cannot host the project WebSocket backend. Complete corresponding source is published under vendor/flight-chess-source.\n\n## Game replacement
- Removed Skybound Flight / Chinese Ludo from the public catalogue and deployment pipeline.
- Added Hextris to Lightning Arena.
- Upstream: https://github.com/Hextris/hextris
- Pinned commit: 3f4847dc8fd7dab3d1c87e6324b9159d92fbd396
- License: GNU GPL-3.0; retain the original license and source when redistributing.
- Popularity selection: comparable release-download counts are not exposed for these browser-game repositories. GitHub stars are used as a popularity proxy. Hextris has approximately 2.4k stars. 2048 is already included in Pixel Arcade, so it is not duplicated.

## AI policy
- Zero cost: no remote model API, no API key, no hosted inference.
- Reversi retains upstream positional AI.
- Do not fabricate AI modes for games without an opponent mechanic.

## Language and responsive policy
- Shared language preference: `everdream-language`, values `zh` and `en`.
- The game wrapper has a visible language control.
- DOM-based game text receives the shared language runtime; canvas-rendered text may need source-level localization.
- Realm catalogue uses two columns on desktop and one column on narrow screens.
- Imported games remain isolated in same-origin iframes.

## Acceptance tests\n- Flight Chess opens from Kingdom Chess Hall and supports local multiplayer / AI modes without a backend.
- Hextris appears in Lightning Arena and opens from its game card.
- Flight Chess is absent from the launcher and deployment assets.
- Desktop, tablet and phone layouts avoid horizontal overflow.
- GitHub Actions verifies pinned source, GPL license and JavaScript syntax.
