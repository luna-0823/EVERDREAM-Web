# CASE 003-C3｜第四批25款游戏玩法说明验收记录

日期：2026-12-31

## 结果摘要

- 游戏目录：308款。
- 本批逐款检查：25款。
- 本批新增完整中英文六项说明：25款。
- 本批新增 `source`：25款。
- 本批保留待核实：0款。
- 累计 `source`：176款。
- 当前 `pending`：132款。
- 其中129款仍缺少至少一项专属说明字段；另外3款为此前已检查但存在规则差异的记录，继续保留 `pending`。

## 本批游戏

1. pa-hoopshot — 投篮
2. pa-idiomguess — 猜习语
3. pa-jotto — 五字母探词
4. pa-juggler — 杂耍接球
5. pa-jumpcatchgame — 跳跃接币
6. pa-kakurasu — 加权涂格
7. pa-kakuro — 数和
8. pa-kenken — 算独
9. pa-knightstour — 骑士巡游
10. pa-konane — 夏威夷跳棋
11. pa-kuphkido — 反井字棋
12. pa-lanerunner — 三道疾驰
13. pa-lasermaze — 激光迷阵
14. pa-letterboxed — 方框接词
15. pa-lettercount — 数字母
16. pa-letterdrop — 接字母
17. pa-letterweaver — 织字谜
18. pa-liarsdice — 吹牛骰
19. pa-linesofaction — 连线棋
20. pa-lits — 四格分区
21. pa-logicgrid — 逻辑推理
22. pa-logoguess — 品牌猜谜
23. pa-lottopicker — 幸运选号
24. pa-lunarlander — 登月舱
25. pa-lyricsquiz — 歌词猜歌

## 核实依据与边界

- 对照项目内 `native-help.js` 的25条原始英文帮助。
- 检查上游 Pixel Arcade 对应游戏源码 `js/games/<id>.js` 的交互、状态、计分和结束逻辑。
- 源码阅读使用上游仓库当前 `main` 分支；项目部署工作流固定拉取的上游提交为 `13aa3a0bcaadf2fdb2d853faea4fd8829c68a38`。本批没有修改上游游戏本体。
- 说明已覆盖游戏目标、操作方式、玩法流程、胜负或结束条件及新手技巧。
- 设备能力根据源码输入处理器记录；未完成手机真机完整对局的项目明确保留未验证说明。

## 设备与测试边界

- Jump Catch 源码包含明确的 touchstart、pointer 和屏幕 JUMP 按钮处理。
- Juggler、Letter Drop、Fruit/Canvas 类游戏的指针和触摸坐标处理需在真机上继续验证。
- Jotto、Kakuro、KenKen、Letter Boxed、Letter Weaver 等存在文本/数字键盘输入要求；手机软键盘适配未实测。
- Liar's Dice、棋盘类游戏和多选问答主要使用点击控件，尚未完成真机完整对局。
- 本批25款均未完成手机真机完整对局测试，因此不宣称全量手机兼容。

## 静态数据验收

本批提交后读取 `guides.js` 并解析检查：
- 总记录：308。
- `source`：176。
- `pending`：132。
- 缺少至少一个中英文说明字段的记录：129。
- 本批25款：25/25均为 `source`，中英文六项字段齐全。
- 全部 `source` 记录的中英文玩法步骤未发现重复。
- 本批没有空白字段或缺失来源路径。

剩余132款 pending 中，129款缺少完整字段，另外3款为此前记录的规则差异问题。没有放宽全量检查断言，也没有将三款规则异常记录强行标记完成。

## GitHub 同步

### 私人仓库 EVERDREAM
- 玩法说明提交：`93df4b88dbf65a996ed2ce3e2cf6d8aa164bcb2a`
- Actions：成功，Run https://github.com/luna-0823/EVERDREAM/actions/runs/52918874970
- [查看私人仓库](https://github.com/luna-0823/EVERDREAM)

### 公开仓库 EVERDREAM-Web
- 玩法说明同步提交：`f8df83e7ab9bae42d313d47d53bfc161e45206fc`
- Pages部署：成功，Run https://github.com/luna-0823/EVERDREAM-Web/actions/runs/52918911797
- 构建日志：`Static records: 308 Incomplete: 129`
- 已上传GitHub Pages构建产物并创建对应提交的部署。
- [查看公开仓库](https://github.com/luna-0823/EVERDREAM-Web)
