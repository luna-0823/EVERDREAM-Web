# EVERDREAM Third-Party Notices

EVERDREAM deploys the full 300-game Pixel Arcade catalogue plus eight additional open-source games. Every upstream repository is pinned to a commit. Original license files are retained in the deployed `vendor/<project>/` directory.

| Games | Upstream project | Pinned commit | License | Notes |
|---|---|---|---|---|
| 300 mini-games: 77 logic, 57 word, 63 arcade, 57 strategy, 46 quiz | https://github.com/HossamBalaha/Pixel-Arcade | 13aa3a0bcaadf2babe2d853faea4fd8829c68a38 | MIT | Full catalogue manifest and 300 game scripts. Existing EVERDREAM Sudoku, 2048, Memory, Reversi, Reaction Test and Wordle entries use these catalogue games instead of duplicate implementations. |
| Hextris | https://github.com/Hextris/hextris | 3f4847dc8fd7dab3d1c87e6324b9159d92fbd396 | GPL-3.0 | HTML5 hexagonal puzzle; retain source and LICENSE.md when redistributing. |
| Skybound Flight | https://github.com/ZTMYO/MinimalistAeroplaneChess | bfb5573358a27d8ec7798c9414c5c3deb0ae5a3b | AGPL-3.0 | Local 2–4 player and AI flight chess. Static build excludes online room hosting; complete frontend/shared/backend source is published under vendor/flight-chess-source. |
| Dream Farm | https://github.com/ZhuangHT-1201/starlit-haven | db57b44c75ebc3e8bd7afe53fa308d46d785e60a | MIT | Floating-island farming simulation. |
| Starlight Journey | https://github.com/ThePix/QuestJS | 72fef6a7315b2d977d8b4f57c358a11ba85d765a | MIT | Interactive-fiction engine with upstream example. |
| Starmoon Atelier | https://github.com/wolfderechter/DollMaker | 4fd5adcf48640e238401bb2b4dd75c3702be644c | MIT | Canvas dress-up game. |
| Midnight Case | https://github.com/Nawab-AS/murder-mystery | 322c5eac920df1642edfae8fb9fc9619161a2708 | MIT | Browser mystery investigation. |
| Rhythm Stars | https://github.com/ChloeLiang/rhythm-game | 4995fbf1573f0dbdfac00bfe99c18523b610f24d | MIT (code) | Third-party soundtrack and original chart removed; deployment uses an original timing chart. |
| Wonder Party | https://github.com/NullLabTests/basta-game | f89f1128b4b16698625a842c9cec6f6e0b437b0a | MIT | Local multiplayer word-category party game. |

## Canonical Ten Realm mapping
- 智慧圣殿: Pixel Arcade `logic` (77)
- 月光小镇: Dream Farm (1)
- 星辰森林: Starlight Journey (1)
- 星月衣坊: Starmoon Atelier (1)
- 迷雾档案馆: Midnight Case (1)
- 王国棋院: Pixel Arcade `strategy` (57) + Skybound Flight (1)
- 闪电竞技场: Pixel Arcade `arcade` (63) + Hextris (1)
- 星语图书馆: Pixel Arcade `word` (57) + `quiz` (46)
- 音律殿堂: Rhythm Stars (1)
- 欢乐嘉年华: Wonder Party (1)

## Integration changes
- Full Pixel Arcade manifest is read by the EVERDREAM island catalogue; each game deep-links into its original upstream module.
- EVERDREAM's ten-island home, island pages, filters, language controls and responsive layouts are original integration code.
- Game pages include an in-game Chinese/English switch and common UI translation bridge.
- Pixel Arcade games tagged `ai` or `versus-ai` are marked in the catalogue. Reversi retains upstream positional AI.
- Skybound Flight / Chinese Ludo has been removed. Hextris is deployed in Lightning Arena under GPL-3.0.
- Rhythm Stars does not redistribute its upstream commercial music; the build removes that file and uses an original generated timing chart.

## License and media rights
Preserve each upstream LICENSE / LICENCE file and copyright notice. A code license does not automatically grant rights to unrelated third-party music, images, fonts or trademarks.
