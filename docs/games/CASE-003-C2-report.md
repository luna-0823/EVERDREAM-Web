# CASE 003-C2｜第三批25款游戏玩法说明验收记录

日期：2026-12-31

## 结果摘要

- 游戏目录：308款。
- 本批源码检查：25款。
- 本批新增完整中英文六项说明：25款。
- 本批新增 `source`：25款。
- 本批待核实：0款。
- 累计 `source`：151款。
- 当前 `pending`：157款。
- 其中154款仍缺少至少一项专属说明字段；另外3款为此前已发现的规则差异问题，继续保留 `pending`。

## 本批游戏

1. pa-foodquiz — 食材猜菜
2. pa-framed — 表情猜电影
3. pa-fruitslice — 切水果
4. pa-futoshiki — 不等式方阵
5. pa-gears — 齿轮传动
6. pa-geographyquiz — 地理问答
7. pa-ghostword — 幽灵接词
8. pa-gofish — 钓鱼纸牌
9. pa-golfcards — 高尔夫纸牌
10. pa-gravityflip — 重力翻转
11. pa-halma — 跳棋
12. pa-hangman — 猜词救人
13. pa-hanoi — 汉诺塔
14. pa-hasamishogi — 夹将棋
15. pa-hashi — 桥梁谜题
16. pa-heardle — 听音续奏
17. pa-hex — 六角连线
18. pa-hexdodge — 六角闪避
19. pa-hexpuzzle — 六角拼图
20. pa-heyawake — 房间涂格
21. pa-hidato — 数链
22. pa-hiddenproverb — 隐藏谚语
23. pa-higherlower — 比大小
24. pa-historyquiz — 历史问答
25. pa-hitori — 数独消重

## 核实依据

- 上游 Pixel Arcade 固定版本：`13aa3a0bcaadf2babe2d853faea4fd8829c68a38`。
- 逐款读取对应游戏源码 `js/games/<id>.js`。
- 对照项目内 `native-help.js` 的原始英文帮助。
- 对照 `guides.js` 中的游戏元数据、输入标签和现有说明结构。
- 玩法、回合、分数、胜负条件及输入方式按源码和帮助内容核对。
- 特别记录键盘输入、触屏/指针操作、画布控制、浏览器音频和可选在线词库等设备依赖。

## 设备与测试边界

- 已按源码记录每款游戏的主要输入方式。
- 切水果源码包含指针拖动及触摸事件。
- 幽灵接词和猜词救人有屏幕字母键盘；数链等数字填格游戏仍依赖键盘输入。
- 听音续奏依赖浏览器音频播放；猜词救人可选的 Wikipedia 标题模式需要网络。
- 本批25款均未完成手机真机完整对局测试，因此没有宣称全部手机兼容。

## 自动化静态验收

本地数据检查结果：
- 静态记录：308。
- 完整 `source`：151。
- 待处理 `pending`：157。
- 缺少至少一个中英文说明字段：154。
- 本批25款：25/25均为 `source`，六项中英文内容齐全。
- 全部 `source` 记录的玩法步骤未发现重复。
- 没有发现通用占位短语。

全量严格检查仍未通过是预期结果：157款仍为 `pending`，其中154款缺少字段，另外3款为此前已发现的规则差异问题。没有放宽断言，也没有将这3款强行标记完成。

GitHub Actions 构建将继续执行 `node verify-guides.cjs`，检查静态记录、ID、双语字段和重复说明。

## GitHub 同步

### 私人仓库 EVERDREAM
- 玩法说明提交：`192124593c4aead205757780f2c006394b021cf2`
- [查看私人仓库](https://github.com/luna-0823/EVERDREAM)

### 公开仓库 EVERDREAM-Web
- 玩法说明同步提交：`87c8d1a6617e8bbd2a949d7db5fbbbc4293ca701`
- [查看公开仓库](https://github.com/luna-0823/EVERDREAM-Web)

### CI 运行结果
- 私人仓库 Actions：成功，Run https://github.com/luna-0823/EVERDREAM/actions/runs/52918069034
- 公开仓库 Pages：构建与静态校验通过，Run https://github.com/luna-0823/EVERDREAM-Web/actions/runs/52918073584（部署步骤当时仍在进行中）。
