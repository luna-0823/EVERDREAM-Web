# EVERDREAM Third-Party Notices

EVERDREAM fetches the following open-source games during GitHub Pages deployment. Every source is pinned to a commit SHA. The original license files are retained under the corresponding deployed `vendor/<project>/` directory.

| EVERDREAM title(s) | Upstream project | Pinned commit | License | Integration notes |
|---|---|---|---|---|
| Skybound Flight | https://github.com/netmanfisher/chinese-ludo | 0e5291fea3da2177744c9a07c6afdba1ef3a92bf | MIT | Complete 2–4 local player Chinese Ludo board and rules. Shared language preference bridged. Upstream does not include AI yet. |
| Crystal Sudoku, Arcane 2048, Memory Match, Royal Board Hall, Quick Reflex, Word Oracle | https://github.com/HossamBalaha/Pixel-Arcade | 13aa3a0bcaadf2babe2d853faea4fd8829c68a38 | MIT | Shared game runtime and individual game modules opened by upstream game IDs. |
| Dream Farm | https://github.com/ZhuangHT-1201/starlit-haven | db57b44c75ebc3e8bd7afe53fa308d46d785e60a | MIT | Floating-island farming and management game; browser local saves. |
| Starlight Journey | https://github.com/ThePix/QuestJS | 72fef6a7315b2d977d8b4f57c358a11ba85d765a | MIT | QuestJS browser interactive-fiction engine with upstream example adventure. |
| Starmoon Atelier | https://github.com/wolfderechter/DollMaker | 4fd5adcf48640e238401bb2b4dd75c3702be644c | MIT | Dress-up canvas, drag/drop, local saves and export. |
| Midnight Case | https://github.com/Nawab-AS/murder-mystery | 322c5eac920df1642edfae8fb9fc9619161a2708 | MIT | Browser mystery game with branching investigation. |
| Rhythm Stars | https://github.com/ChloeLiang/rhythm-game | 4995fbf1573f0dbdfac00bfe99c18523b610f24d | MIT (code) | Third-party soundtrack and upstream song chart are excluded. Deployment uses an original generated timing chart and does not redistribute the copyrighted audio. |
| Wonder Party | https://github.com/NullLabTests/basta-game | f89f1128b4b16698625a842c9cec6f6e0b437b0a | MIT | Local multiplayer BASTA / Scattergories word-category party game. |

## Integration modifications
- Chinese Ludo reads `everdream-language` from localStorage and listens for language changes from the EVERDREAM shell.
- Rhythm Stars' upstream commercial soundtrack and original chart are removed from the deployed copy; an original timing chart is generated for the game.
- EVERDREAM's launcher, bilingual game shell, genre classification, search and navigation are original integration code.

## Rights and attribution
- Preserve each upstream LICENSE / LICENCE file and copyright notice.
- A code license does not automatically grant rights to unrelated third-party media. The copyrighted music track from the rhythm-game upstream is not redistributed.
- Each upstream project's assets remain in its own folder with its upstream notices. Review asset provenance separately before repurposing artwork outside the original game.
