# 瀑布捞鱼 · 寿司版（BJ-试玩05瀑布捞鱼-寿司版）

[瀑布捞鱼](../waterfall-fishing/README.md) 的换皮：沿用原有生产和升级数值，更新了手动操控和收款方式。画面采用寿司版卡通工程 `V17寿司版_工程包_1111`（成片 `参考/V17寿司版_1080_带落版.mp4`）的风格。

## 同系列版本

05 的主循环也供[试玩 10](../waterfall-fishing-sushi-10/README.md)和[试玩 11](../waterfall-fishing-sushi-11/README.md)使用。05 保留原来的切鱼装寿司流程。10 加入金鱼和柜台加热，11 使用独立烤炉和回转台。版本差异由各自的入口和配置启用。修改共用逻辑后按[已有游戏迭代流程](../../docs/video-to-minigame.md#基于已有游戏迭代)回归。

[试玩 12](../waterfall-fishing-sushi-12/README.md)、[试玩 13](../waterfall-fishing-sushi-13/README.md)、[试玩 14](../waterfall-fishing-sushi-14/README.md) 分别加载 05、10、11 的入口，先由 [mirror.js](src/mirror.js) 打开场景左右镜像。世界坐标、烘焙取色和阴影相机保持原样。游戏相机、底图采样和摇杆横轴一起翻转，地块价格单独校正。更新 Three.js 时要复查场景渲染期间的正面判定。两项专用回归脚本加 `--mirror` 可测 13 和 14。

[试玩 15](../waterfall-fishing-sushi-15/README.md) 和 [试玩 16](../waterfall-fishing-sushi-16/README.md) 直接复用 05 的玩法。两版保持竖屏，分别从院子东侧、南侧看向场景。开局取景点放在各自的 `src/config.js`，地块按烘焙相机的前向轴旋转。

### 重烘 15 和 16 的场景

将 `V17寿司版_工程包_1111.zip` 解压至 `build/source15/`。在仓库根目录打开两个 PowerShell 终端，分别设置相同的源工程目录和端口。第一个终端运行以下命令。

```powershell
$env:TW_ROOT = (Resolve-Path 'build/source15/V17寿司版_工程包_1111').Path
$env:PORT = '8794'
$env:BAKE_GAME = 'waterfall-fishing-sushi'
node tools/serve.mjs
```

第二个终端用[两个相机的参数](tools/bake/steps/views.js)重烘静态场景。两组中间产物各有独立目录，保留 05 的 `bake/env`。仅压缩环境贴图，角色、道具、音效和界面沿用 05。

```powershell
$env:TW_ROOT = (Resolve-Path 'build/source15/V17寿司版_工程包_1111').Path
$env:PORT = '8794'
$base = 'waterfall-fishing-sushi'
node "games/$base/tools/bake/run.mjs" "games/$base/tools/bake/steps/views.js"
$env:TEX_ONLY = 'env'
$env:ENVQ = '86'
foreach ($n in 15,16) {
  python -I "games/$base/tools/tex.py" "build/$base/bake/$n" "games/$base-$n/minigame/assets"
}
Remove-Item Env:TEX_ONLY, Env:ENVQ
node tools/build.mjs waterfall-fishing-sushi-15 waterfall-fishing-sushi-16
```

## 和写实版不一样的地方

| 项 | 写实版 `waterfall-fishing` | 寿司版 `waterfall-fishing-sushi` |
|---|---|---|
| 底图 `env/*` | V17 写实合成（`real.js`） | 寿司版工程实时档（`rq=bjkv3s9r5k_live` + `live_look.js` 描边、AO）+ 出片的 139 个网址参数，同一台烘焙相机（`steps/env.js` 从写实版的 meta 反推取景框）；静止 / 会动按全片每 30 帧摆一遍分（`bake_lib.js` 的 `classify`，和写实版同一套） |
| 人物、道具贴图 `tex/*.jpg` | 写实材质链按 UV 烘 | 寿司版材质链按 UV 烘（`steps/chars.js`）；固有色和写实版几乎一样（卡通感来自源工程的打光和描边），钞票换成寿司版去掉「$」的 qian4 |
| 模型 `models/*.glb` | — | 主角、顾客、厨师、鱼、寿司盒导出来面数、动作和写实版一样，直接用写实版处理好的；钞票换成寿司版的 qian4（`assets.mjs cash.glb`） |
| 调色 | 整体 `uGr` 1.03,0.92,1.16,1.06，会动的东西做旧（饱和 0.62、亮度 0.85、偏暖），暗角 0.12 | 都不要（`1,1,1,1`，`uMS/uMK/uMT` = 1，暗角 0） |
| 加载页封面 `ui/cover.jpg` | 写实成片 | 寿司版成片第 9 秒的帧，糊化 |
| 声音 | 共用音效 + 写实版配乐 | 音效、结束音照搬；配乐换成寿司版成片的 `music_D` 前 27.1 秒（降 5.1 dB 和写实版一样响，最后 1 秒淡出，`audio.json` 的 `loop` 改成 0.05–26.6） |

游戏里的人物是 Lambert 光照，没有源工程的卡通分层光和描边（底图里静止的东西有描边）。试玩 AppID `wxbfa4801cafec04ad`（2026-12-14 上传开发版 1.0.2），重传照 [tryplay-upload.md](../../docs/tryplay-upload.md)。

### 重新烘焙（寿司版）

1. `BAKE_GAME=waterfall-fishing-sushi TW_ROOT=D:/V17寿司版_工程包_1111 PORT=8772 node tools/serve.mjs`
2. `PORT=8772 node games/waterfall-fishing-sushi/tools/bake/run.mjs games/waterfall-fishing-sushi/tools/bake/steps/env.js`（底图 + 深度 + 流向，约 1 分钟），`…/steps/chars.js`（人物、道具贴图和 GLB）
3. `python -I games/waterfall-fishing-sushi/tools/tex.py`，`node games/waterfall-fishing-sushi/tools/assets.mjs cash.glb`

以下为寿司版的玩法和开发说明。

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
3. 走到柜台后的虚线框，盒子越过柜台飞到排队顾客头上，人群里下一阵「肉雨」，满意打钩、欢呼一下、换下一个人。顾客等货时举手抗议、招手催、跺脚；柜台两边贴着栅栏的第一排一直在推、拍、用肩膀撞栅栏，被推的木桩闪红、往院子里晃；后面的人群也时不时举手、招手、双手举起、跺脚（动作移植自原工程 `custactions.js`，人群的动作启动时烘成姿势帧，见 `src/crowdacts.js`）。
4. 每盒 20，顾客拿货后两捆面额 10 的钞票直接飞到主角背上，离开柜台也能到账。右上角同步更新余额，`billDisplay` 只限制背上显示 36 捆。
5. 踩价格地块付钱：**200 雇渔工**（自动往鱼框捕鱼，主角改从鱼框背 16 条）→ **200 传送带**（鱼框直送加工台）→ **400 售货员**（自动送货）。买完 2.4 秒结束。

手动移动用[无死区共享摇杆](../../shared/playable/joystick.js)，朝向和渔网按屏幕滑动方向即时对齐。自动玩保持扫网动作，货值足够买地就去交货。3 倍速浏览器回归一局约在 17.0 / 28.7 / 47.1 秒解锁，49.5 秒结束。捕鱼和取货批次会影响解锁时间。预估包体 3,996,034 字节。

## 写实画面怎么来的

- **环境**：在原工程的 V17 写实合成管线（`web/real.js`，12 张 AI 写实图按相机投回 3D）里，用一台远处近正交、和成片同俯角/偏航的相机分块渲出整个场景，得到一张 1656×2592 的写实底图 + 逐像素视深 + 水面流向（`tools/bake/`）。成片没拍到的树和树根用 `tools/fixenv.py` 补成写实的。
  游戏相机就是这台烘焙相机，只用 `setViewOffset` 取主角周围的窗口；环境用一个全屏三角形画出来并写 `gl_FragDepth`，人、鱼、货与栅栏、柜台的前后遮挡逐像素正确。
- **柜台两边的栅栏**：原工程里这两段圆木逐根单独摆（要闪红、晃），烘焙时被藏掉了，游戏里用 3D 圆柱补回来；颜色取底图里西边那段同款圆木（同一台烘焙相机，按相对位置投影取色），所以和底图一样写实（`src/fence.js`，`?fencedbg=1` 看对齐）。
- **水**：河和瀑布的细节沿烘出的流向流动；塘面轻微晃动；鱼在水面下染水色。
- **会动的东西**：原工程的巴斯特（原始网格、2048 贴图）、厨师（原始网格 602 面，贴图直接从原工程 citizen 图集按 UV 框裁）、顾客、鱼、寿司盒、钞票模型（FBX → GLB，材质链在 UV 空间烘成颜色贴图），统一过成片的写实做旧调色；底图和会动的东西再过同一套整体调色（`world.js` 的 `uGr`，比成片稍亮稍艳，`?gr=增益,伽马,饱和,对比` 调），同一层颗粒和暗角；太阳方向的阴影图投到写实地面上；世界空间飘雪。

## 开发（在仓库根目录跑）

```powershell
node tools/build.mjs waterfall-fishing-sushi
```

浏览器调试：`node tools/serve.mjs` 后打开 `http://localhost:8770/games/waterfall-fishing-sushi/index.html`（`?speed=3` 加速，`?zoom=0.4` 拉近，`?debug=1` 显示状态）。控制台里 `__dbg.paused = true` 定格、`__dbg.look = [x, y, z]` 挪镜头；窗格在后台时加 `?raf=timer`。
微信：开发者工具导入 `games/waterfall-fishing-sushi/minigame/`（试玩 AppID 已写在 `project.config.json`）。

重新烘焙写实版资源（写实版的做法，需要原工程目录，默认 `D:/AI 3D 写实版 工程/20261027_Township换皮_V17写实`，环境变量 `TW_ROOT` 可改）：
1. `node tools/serve.mjs`，浏览器打开 `/web/bake_env.html?real=1&realset=v2&…`（参数见原工程 README 的 v3b 重渲命令，另加 `realgrain=0&realvig=0`），控制台里 `import('/web/bake_lib.js')` 后用 `BK.frame / BK.applyHide / BK.bakeAll` 出环境；`import('/web/bake_chars.js')` 后用 `BC.exportChar / exportProp / exportCrowd` 出人物和道具。产物写到 `build/waterfall-fishing-sushi/bake/`。
2. 把 `env/color.png`、`env/depth.png` 另存成 `color_orig.png`、`depth_orig.png`，跑 `python -I games/waterfall-fishing-sushi/tools/fixenv.py`（补树）。
3. `python -I games/waterfall-fishing-sushi/tools/tex.py`（贴图；只重做厨师：`TEX_ONLY=chef`），`node games/waterfall-fishing-sushi/tools/assets.mjs`（GLB 压缩）。
