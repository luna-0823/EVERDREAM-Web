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
| 07 | 闪电竞技场 · Lightning Arena | 反应竞技 | 极速反应 |
| 08 | 星语图书馆 · Starlit Library | 文字游戏 | 神谕猜词 |
| 09 | 音律殿堂 · Hall of Melody | 音乐节奏 | 星音节拍 |
| 10 | 欢乐嘉年华 · Wonder Carnival | 多人派对 | 欢乐派对 |

## AI policy
- Zero cost: no remote model API, no API key, no hosted inference.
- Flight Chess: local heuristic opponent chooses a legal move, prioritising launch, exact finish and capture opportunities.
- Reversi: retain upstream positional AI.
- Other games are primarily solo/puzzle/creative/party experiences and do not need a fabricated AI opponent.

## Language policy
- The EVERDREAM language preference is stored under `everdream-language` as `zh` or `en`.
- The game wrapper always has a visible in-game language control.
- Flight Chess reads the selected language from the query/localStorage and accepts postMessage updates; its own language dropdown remains available.
- Other upstream games receive the shared preference and common UI text translation. Long narrative/game-specific strings may require per-game localization and are not falsely marked fully translated.

## Responsive policy
- Realm catalogue uses two columns on desktop and one column on narrow screens.
- Game wrapper fills the available viewport and preserves usable controls.
- Flight Chess scales the board image and token coordinates together; side panels collapse under the board on smaller screens.
- Imported games remain isolated in same-origin iframes to prevent style/script collisions.

## Acceptance tests
- Every game appears only under its canonical realm.
- Switching language on the game page updates the wrapper and Flight Chess internal UI.
- Flight Chess has a complete visible board and can play with human or local AI opponent.
- Reversi AI mode remains available.
- Desktop, tablet and phone layouts avoid horizontal overflow.
- GitHub Actions downloads pinned upstream commits, checks required assets/licenses, validates Ludo syntax and deploys to Pages.
