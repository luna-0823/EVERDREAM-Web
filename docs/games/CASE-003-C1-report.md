# CASE 003-C1｜第二批25款游戏玩法说明验收记录

日期：2026-12-31

## 结果摘要

- 游戏目录：308款。
- 本批源码检查：25款。
- 本批新增完整中英文六项说明：25款。
- 本批新增 `source`：25款。
- 本批保留待核实：0款。
- 累计 `source`：126款。
- 当前 `pending`：182款。
- 其中179款仍缺少至少一项专属说明字段；另有此前已检查但存在规则差异的3款继续保留 `pending`。

本批仅更新以下25条 `guides.js` 记录的中英文说明、设备判断和状态；其他游戏记录未修改。完成主批次后，又根据源码补充了国家轮廓连胜分、五骰计分类别分值和法克尔组合分值，未改变记录数量。

## 本批游戏

1. pa-countryoutline — 国家轮廓
2. pa-crazyeights — 疯狂八点
3. pa-crossmath — 算术填格
4. pa-crossword — 纵横填字
5. pa-crosswordle — 交叉猜词
6. pa-cryptogram — 名言解码
7. pa-darts — 飞镖
8. pa-defineme — 看释义猜词
9. pa-diceroll — 五骰计分
10. pa-digger — 宝石矿工
11. pa-dodgeballgame — 躲避球
12. pa-dominoeschain — 多米诺接龙
13. pa-dominoessolitaire — 多米诺拼图
14. pa-dominosa — 骨牌分区
15. pa-dotdashmini — 数字连点
16. pa-emojidle — 表情猜短语
17. pa-emojiquiz — 表情问答
18. pa-equationbuilder — 算式工坊
19. pa-estimation — 估算挑战
20. pa-farkle — 法克尔骰子
21. pa-fillapix — 数字绘图
22. pa-fillin — 单词嵌格
23. pa-fillomino — 数块分区
24. pa-fishcatch — 钓鱼
25. pa-flagquiz — 国旗问答

## 核实依据

- 上游 Pixel Arcade 固定版本：`13aa3a0bcaadf2babe2d853faea4fd8829c68a38`。
- 逐款读取对应游戏源码 `js/games/<id>.js`。
- 对照项目内 `native-help.js` 的原始英文帮助。
- 对照 `guides.js` 中的游戏元数据、输入标签和现有说明结构。
- 说明按实际源码机制编写；键盘依赖、触屏事件、指针事件和画布输入分别记录。

## 设备与测试边界

- 已根据源码记录每款游戏的输入方式。
- 宝石矿工源码包含屏幕方向控制板；躲避球源码包含 pointer 和 touch 事件。
- 部分填字、解码、数字填格游戏依赖键盘输入，手机软键盘兼容性尚未实测。
- 本批25款均未完成手机真机完整对局测试，因此没有宣称全部手机兼容。
- 本批没有修改第三方游戏本体，也没有更改上游帮助或许可证。

## 自动化验收

私人仓库和公开仓库的 GitHub Actions 均执行：

`node verify-guides.cjs`

结果：
- 静态记录：308。
- 缺少至少一个双语字段的记录：179。
- 脚本通过。
- 25款本批记录均为 `source`，六项中英文内容齐全。
- 126款 `source` 说明步骤未发现重复。
- 没有发现禁止的通用占位短语。

全量严格检查仍未通过是预期结果：182款仍为 `pending`，其中179款缺少字段，另外3款为此前已发现的规则差异问题。未放宽断言，也未将这3款强行标记完成。

## GitHub 同步与部署

### 私人仓库 EVERDREAM
- 玩法说明提交：`c63291266e2efbd98f0574658715c30deaf5f8b7`
- CI 工作流提交：`1668d8d6deb7b7022d23976ea76d261f1728adb4`
- Actions：成功
- Run：https://github.com/luna-0823/EVERDREAM/actions/runs/52916449919

### 公开仓库 EVERDREAM-Web
- 玩法说明同步提交：`183e14d2f62b5f5507507921039a113caad0f624`
- CI 工作流提交：`3d1782f076af1211fe6d6f91f4a8fe951ebc2f05`
- Pages：部署成功
- Run：https://github.com/luna-0823/EVERDREAM-Web/actions/runs/52916467332

已核对 `guides.js`、`verify-guides.cjs`、`native-help.js`、`game.html`、`language-runtime.js`、`index.html`、`realm.html`、`styles.css`，两仓库内容一致。部署任务日志确认线上构建使用本批最新说明数据。

## 后续

下一批从当前 `pending` 中排除此前已核实但有规则疑问的三款后，继续按目录顺序选择尚未检查的25款。优先保持源码依据、双语准确性和保守的设备兼容声明。
