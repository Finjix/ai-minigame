# 瀑布捞鱼 · 寿司版（BJ-试玩05瀑布捞鱼-寿司版）

[瀑布捞鱼](../waterfall-fishing/README.md) 的换皮：玩法、数值、试玩外壳、模型和代码全部照搬，只把画面换成寿司版卡通工程 `V17寿司版_工程包_1111`（成片 `参考/V17寿司版_1080_带落版.mp4`）的样子。

## 和写实版不一样的地方

| 项 | 写实版 `waterfall-fishing` | 寿司版 `waterfall-fishing-sushi` |
|---|---|---|
| 底图 `env/*` | V17 写实合成（`real.js`） | 寿司版工程实时档（`rq=bjkv3s9r5k_live` + `live_look.js` 描边、AO）+ 出片的 139 个网址参数，同一台烘焙相机（`steps/env.js` 从写实版的 meta 反推取景框）；静止 / 会动按全片每 30 帧摆一遍分（`bake_lib.js` 的 `classify`，和写实版同一套） |
| 人物、道具贴图 `tex/*.jpg` | 写实材质链按 UV 烘 | 寿司版材质链按 UV 烘（`steps/chars.js`）；固有色和写实版几乎一样（卡通感来自源工程的打光和描边），钞票换成寿司版去掉「$」的 qian4 |
| 模型 `models/*.glb` | — | 主角、顾客、厨师、鱼、寿司盒导出来面数、动作和写实版一样，直接用写实版处理好的；钞票换成寿司版的 qian4（`assets.mjs cash.glb`） |
| 调色 | 整体 `uGr` 1.03,0.92,1.16,1.06，会动的东西做旧（饱和 0.62、亮度 0.85、偏暖），暗角 0.12 | 都不要（`1,1,1,1`，`uMS/uMK/uMT` = 1，暗角 0） |
| 加载页封面 `ui/cover.jpg` | 写实成片 | 寿司版成片第 9 秒的帧，糊化 |
| 声音 | 共用音效 + 写实版配乐 | 音效、结束音照搬；配乐换成寿司版成片的 `music_D` 前 27.1 秒（降 5.1 dB 和写实版一样响，最后 1 秒淡出，`audio.json` 的 `loop` 改成 0.05–26.6） |

游戏里的人物是 Lambert 光照，没有源工程的卡通分层光和描边（底图里静止的东西有描边）。试玩 AppID 还没建（`project.config.json` 现在是测试号 `wx75786dc63b21f1bc`），上传前照 [tryplay-upload.md](../../docs/tryplay-upload.md) 建 `BJ-试玩05瀑布捞鱼-寿司版`。

### 重新烘焙（寿司版）

1. `BAKE_GAME=waterfall-fishing-sushi TW_ROOT=D:/V17寿司版_工程包_1111 PORT=8772 node tools/serve.mjs`
2. `PORT=8772 node games/waterfall-fishing-sushi/tools/bake/run.mjs games/waterfall-fishing-sushi/tools/bake/steps/env.js`（底图 + 深度 + 流向，约 1 分钟），`…/steps/chars.js`（人物、道具贴图和 GLB）
3. `python -I games/waterfall-fishing-sushi/tools/tex.py`，`node games/waterfall-fishing-sushi/tools/assets.mjs cash.glb`

以下是写实版 README 的内容，玩法、数值、开发命令都一样（命令里的游戏名换成 `waterfall-fishing-sushi`）。

## 目录

| 路径 | 是什么 |
|---|---|
| `minigame/` | 微信小游戏工程（用微信开发者工具打开这个目录）。`game.js` 入口 → `js/main.js`（打包产物）+ `assets/` |
| `minigame/index.html` | 浏览器调试页（同一个打包文件；上传时被 `packOptions.ignore` 排除） |
| `src/` | 游戏源码（ES 模块，Three.js r186）。试玩外壳（微信适配、加载、声音、2D 界面）在 `../../shared/playable/` |
| `tools/` | 这个游戏专用的资源烘焙、压缩、底图修补脚本（依赖原工程） |
| `../../build/waterfall-fishing-sushi/` | 烘焙中间产物（不进仓库） |

## 玩法（照成片改成可玩）

1. 主角走出院门、上栈桥跳进鱼塘，身前的红色扇形网扫到的鱼一条条跳到背上（满 10 条）。
2. 背鱼到加工台，鱼飞上台，厨师切好装盒，码在出货位；主角站在圈里接货。
3. 走到柜台后的虚线框，盒子越过柜台飞到排队顾客头上，人群里下一阵「肉雨」，满意打钩、欢呼一下、换下一个人；柜台后冒出钞票。顾客等货时举手抗议、招手催、跺脚；柜台两边贴着栅栏的第一排一直在推、拍、用肩膀撞栅栏，被推的木桩闪红、往院子里晃；后面的人群也时不时举手、招手、双手举起、跺脚（动作移植自原工程 `custactions.js`，人群的动作启动时烘成姿势帧，见 `src/crowdacts.js`）。
4. 站在框里收钱（钞票码在虚线框右边的空地上，不被柜台和顾客头上的货挡住），钞票摞成绿柱，右上角现金跟着涨。
5. 踩价格地块付钱：**200 雇渔工**（自动往鱼框捕鱼，主角改从鱼框背 16 条）→ **200 传送带**（鱼框直送加工台）→ **400 售货员**（自动送货）。买完 2.4 秒结束。

自动玩约 57–60 秒结束：开局等 1.5 秒，解锁约在 19.5 / 38–42 / 55–58 秒（`node tools/flowcheck.mjs waterfall-fishing`，无头 3 倍速，几次之间差两三秒，随帧率变），赶在 60 秒中间页之前买完最后一个地块，所以不碰屏幕时中间页不弹。试玩外壳（引导、自动玩、中间页、强制结束和跳转、埋点）照 [定稿规则](../../AGENTS.md)，用的是 `shared/playable/`。

## 写实画面怎么来的

- **环境**：在原工程的 V17 写实合成管线（`web/real.js`，12 张 AI 写实图按相机投回 3D）里，用一台远处近正交、和成片同俯角/偏航的相机分块渲出整个场景，得到一张 1656×2592 的写实底图 + 逐像素视深 + 水面流向（`tools/bake/`）。成片没拍到的树和树根用 `tools/fixenv.py` 补成写实的。
  游戏相机就是这台烘焙相机，只用 `setViewOffset` 取主角周围的窗口；环境用一个全屏三角形画出来并写 `gl_FragDepth`，人、鱼、货与栅栏、柜台的前后遮挡逐像素正确。
- **柜台两边的栅栏**：原工程里这两段圆木逐根单独摆（要闪红、晃），烘焙时被藏掉了，游戏里用 3D 圆柱补回来；颜色取底图里西边那段同款圆木（同一台烘焙相机，按相对位置投影取色），所以和底图一样写实（`src/fence.js`，`?fencedbg=1` 看对齐）。
- **水**：河和瀑布的细节沿烘出的流向流动；塘面轻微晃动；鱼在水面下染水色。
- **会动的东西**：原工程的巴斯特（原始网格、2048 贴图）、厨师（原始网格 602 面，贴图直接从原工程 citizen 图集按 UV 框裁）、顾客、鱼、寿司盒、钞票模型（FBX → GLB，材质链在 UV 空间烘成颜色贴图），统一过成片的写实做旧调色；底图和会动的东西再过同一套整体调色（`world.js` 的 `uGr`，比成片稍亮稍艳，`?gr=增益,伽马,饱和,对比` 调），同一层颗粒和暗角；太阳方向的阴影图投到写实地面上；世界空间飘雪。

## 开发（在仓库根目录跑）

```powershell
node tools/build.mjs waterfall-fishing
```

浏览器调试：`node tools/serve.mjs` 后打开 `http://localhost:8770/games/waterfall-fishing-sushi/index.html`（`?speed=3` 加速，`?zoom=0.4` 拉近，`?debug=1` 显示状态）。控制台里 `__dbg.paused = true` 定格、`__dbg.look = [x, y, z]` 挪镜头；窗格在后台时加 `?raf=timer`。
微信：开发者工具导入 `games/waterfall-fishing-sushi/minigame/`（测试号 AppID 已写在 `project.config.json`）。

重新烘焙写实版资源（写实版的做法，需要原工程目录，默认 `D:/AI 3D 写实版 工程/20261027_Township换皮_V17写实`，环境变量 `TW_ROOT` 可改）：
1. `node tools/serve.mjs`，浏览器打开 `/web/bake_env.html?real=1&realset=v2&…`（参数见原工程 README 的 v3b 重渲命令，另加 `realgrain=0&realvig=0`），控制台里 `import('/web/bake_lib.js')` 后用 `BK.frame / BK.applyHide / BK.bakeAll` 出环境；`import('/web/bake_chars.js')` 后用 `BC.exportChar / exportProp / exportCrowd` 出人物和道具。产物写到 `build/waterfall-fishing-sushi/bake/`。
2. 把 `env/color.png`、`env/depth.png` 另存成 `color_orig.png`、`depth_orig.png`，跑 `python -I games/waterfall-fishing-sushi/tools/fixenv.py`（补树）。
3. `python -I games/waterfall-fishing-sushi/tools/tex.py`（贴图；只重做厨师：`TEX_ONLY=chef`），`node games/waterfall-fishing-sushi/tools/assets.mjs`（GLB 压缩）。
