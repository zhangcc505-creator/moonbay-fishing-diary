[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/zhangcc505-creator/moonbay-fishing-diary/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/zhangcc505-creator/moonbay-fishing-diary/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

Entered in [Make the best fishing game](https://make.fun/bounty/best-fishing-game-20261213-1200) on make.fun. Run it: open `game/index.html` in a desktop browser, or `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` to hand it in.

# 🌙 月亮湾钓鱼日记 · Moonbay Fishing Diary

黄昏的湖边，木码头上坐着一位渔夫。按住蓄力、松开抛竿，看鱼漂在晚霞里轻轻浮动；
鱼漂猛地沉下去的那一瞬间提竿，再和水下的鱼来一场张力拉锯——
钓上来的鱼进图鉴、卖金币、升级装备，直到夜幕落下、萤火虫亮起，一天结算。

单个 HTML 文件、Canvas 全部手写绘制（晚霞、远山、芦苇、码头、渔夫剪影、
水面波光、水下鱼影），无任何外部图片与网络资源，离线可玩；
音效由 WebAudio 实时合成（抛竿、落水、咬钩、收线、卖鱼、传说金鱼的号角）。

## 🎮 玩法

| 阶段 | 操作 |
| --- | --- |
| 蓄力抛竿 | 按住鼠标 / 空格蓄力（力度条来回摆动），松开抛竿，力气越大抛得越远 |
| 等鱼咬钩 | 鱼影在水下靠近鱼漂，会先轻轻试探（鱼漂小动）；**别提前提竿**，会把鱼吓跑 |
| 提竿时机 | 鱼漂猛地沉下、出现「!」的瞬间点击提竿：0.35 秒内是「完美提竿」，太晚鱼就跑了 |
| 收线拉锯 | 按住收线、松开放松，让**张力指针停在绿色区**；鱼会挣扎冲刺把张力顶高——满格断线，太松太久鱼挣脱 |
| 钓获卡片 | 鱼名、重量、稀有度（普通 ★ / 稀有 ★★ / 传说金鱼 ★★★）、售价；可收进鱼篓或直接卖掉 |
| 商店 `B` | 卖掉鱼篓里的鱼得金币；升级鱼饵（稀有率↑）、鱼竿（张力绿区更宽）、浮漂（提竿窗口更长） |
| 图鉴 `C` | 10 种鱼的收集进度、钓获次数与最大重量，未钓到的只有剪影 |
| 一天计时 | 4 分钟一天：黄昏 → 暮色 → 夜晚，光线、太阳、月亮、星星、灯笼、萤火虫随之变化；天黑后出结算单（总钓获 / 总收入 / 最大一条） |

鱼种：小白条、鲫鱼、鲢鱼、鲤鱼、草鱼（普通）；黄颡鱼、鲈鱼、黑鱼、鳜鱼（稀有）；
以及只在传说里出现的金色「传说金鱼」。重量随机，越重越值钱，挣扎也越凶。

## ▶️ 运行方式

- **直接玩**：用桌面浏览器打开 `game/index.html` 即可（离线、键盘 + 鼠标，也支持触屏点按）。
- **打包**：Node.js 22+ 运行 `node main.ts`，会校验并把静态文件复制到 `dist/`。
- **截图**：`screenshots/` 里是实机游玩截图（抛竿 / 收线 / 钓获卡片 / 商店）。

## 🗂️ 结构

```
main.ts            打包脚本（Node 22）：校验 + 复制 game/ 到 dist/
game/index.html    游戏本体（单文件，全部逻辑与绘制）
screenshots/       实机截图
README.md          本文件
```

## 🛠️ 技术

- 原生 Canvas 2D 分层绘制：渐变晚霞、太阳/月亮、星空、远山、倒影波光、水下半透明鱼影、芦苇与萤火虫
- 状态机驱动玩法：蓄力 → 抛竿 → 等待/试探 → 咬钩窗口 → 张力收线 → 钓获卡片 → 商店/图鉴/结算
- WebAudio 合成音效，零音频文件；零图片、零网络请求
