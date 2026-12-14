# 从玩法视频到微信试玩小游戏

[定稿规则](../AGENTS.md#定稿规则)统一外壳行为和画面要求。[游戏列表](../README.md#小游戏)提供各类工程的实现和烘焙命令。[经验库](lessons.md)按现象查原因。

## 第 1 步 看片与拆解

准备成片、只读源工程和最接近的已交付游戏。先对照场景、玩法和模型确认能复用什么。同名题材可能来自不同工程，例如糖葫芦版和瀑布捞鱼。确认是同一玩法换画面时走[换皮](#换皮)流程。

1. 将成片按秒抽到 `_ref/`，关键动作和过渡再加密抽帧。记录成片时间与源工程帧号的偏移。
2. 列出节拍表。每行记时间、镜头、主角动作、配角和后排人群动作、道具数量、特效、界面与文字。同步列出可复用的模型、音效、logo 和脚本。
3. 从表中提炼可重复的核心循环与升级顺序。短暂过场可作为场景细节保留。自动玩应在中间页前完成最后一次解锁，目标为 50–57 秒。最后一次升级发生在镜头外时，用 `heroFocus` 带镜头看结果。

```powershell
New-Item -ItemType Directory -Force _ref/film
ffmpeg -i 成片.mp4 -vf fps=1 _ref/film/f_%02d.jpg
```

## 第 2 步 搭工程

按[目录约定](../README.md#目录约定)建 `games/<游戏名>/`，参照[瀑布捞鱼](../games/waterfall-fishing/README.md)。先跑通加载、操控、自动玩和结束，再打磨画面。保留 `?speed=`、`?zoom=`、`?debug=1`、`?raf=timer`、`window.__dbg`、首帧回调 `window.__ready` 和 `[flow]` 日志，方便后续回归。

| 实现位置 | 复用内容 |
|---|---|
| `minigame/game.js` | 第一次 `wx.createCanvas()` 的结果存到 `GameGlobal.__mainCanvas`，再加载 `js/main.js`。同目录准备 `game.json`、`project.config.json`、`index.html` 和 `assets/` |
| [shared/playable](../shared/playable/) | `adapter.js` 补微信环境，`platform.js` 处理平台差异、触摸、资源、埋点和跳转，`loader.js`、`audio.js`、`util.js` 处理加载、音频和数学运算 |
| [ui.js](../shared/playable/ui.js) 和 [midjump.js](../shared/playable/midjump.js) | `buildAtlas` 通过 `bubIcon`、`extra` 接入游戏图标，`createMid` 控制中间页 |
| 最接近的游戏 `src/` | `main.js` 管主循环、加载页和自动接管，`world.js` 渲染底图与阴影，`items.js` 管物品和堆叠，`fx.js` 画地块、引导圈和箭头 |
| 各游戏 `tools/` | 选与源工程渲染方式匹配的烘焙、贴图、模型和声音脚本，具体命令看该游戏 README |

**同一素材包的多个版本**共用一份玩法代码。参考[无食堂版入口](../games/dongpo-pork-nohall/src/main.js)，先导入设置版本开关的模块，再导入主版本入口，让 `config.js` 读到开关。每版各有 `minigame/`，复用相同模型和贴图，按版本选择底图、音效、配乐和封面。烘焙脚本按版本接收参数，例如 `tex.py 14` 和 `tex.py 15`。

## 第 3 步 接入试玩外壳

按[外壳时间表](../AGENTS.md#试玩外壳)配置 `T`。接入位置可对照[水下巨木入口](../games/underwater-log/src/main.js)。

- **摇杆**复用 [joystick.js](../shared/playable/joystick.js)。按下处为原点，不设死区，仅在位移为零时停止并跳过归一化。宽 1080 时满速半径 36，超出后底座跟随。用相机 R、U 轴反解地面方向，短划按距离平方根给速。手动移动用 `moveManual` 直接转向，沿用游戏的碰撞检测。镜头平移和起停动作要跟上手指，保留自动玩的平滑转向。初始化 `auto: false`、`lastTouch: 0`、`firstTouch: Infinity`。玩家接管过才重设 `autoT`，避免开局引导闪烁。切后台和弹中间页时释放摇杆，仅在按住时更新松手时间。
- 主角在**功能区**拿货、放货或付款时，`game.js` 更新 `hero.actT`，在 `updateHero` 末尾标记 `hero.wait`。`busy(t)` 检查最近动作和仍在进行的等待。`updateFlow` 只在玩家松手、尚未恢复自动玩且距 `relT` 未到 `busyMax` 时按忙碌状态刷新 `lastTouch`。满载时只做动画的动作不延长等待。
- 每个模拟步在 `updateFlow` 后调用 `MID.check(gameT, rt, flow.ended || GM.G.endAt < Infinity)` 判断是否弹出**中间页**。弹出时停止追帧，循环外调用 `MID.update(rt)`。触摸先交给 `MID.touch(x, y, rt)`，界面最后画 `MID.draw(rt)`。
- 进入**结束页**时停止交互和付款，压暗背景。大 logo 按不透明区域居中，宽 560，按钮宽 600。结束页全屏可点，中间页只认按钮。分别忽略弹出后前 0.5 秒和 0.4 秒的误触。加载失败时微信端用 `autoJump()` 交还平台。
- 用 `sysInfo().safeTop` 和 `menu.bottom` 确定**界面布局**，避开刘海与胶囊菜单。状态和报错浮层只用于调试包、`?debug=1` 或开发者工具。

### 埋点

| 事件 | 编号及调用时机 |
|---|---|
| 启动、首帧、首次触摸 | 1001、1003、1004 和 2001 |
| 解锁、玩法节点 | 1008–1010 和各游戏的 2xxx，沿用成品编号 |
| 结束、点击 | 1011 和 1013 通知结束，1012 每次点击都报，自动跳转不报点击 |
| 时长 | `updateFlow` 开头调用 `reportTime(t)`。按 30、60、70、80、90、100、110、120 秒报 3000 + 秒数，结束页继续计时，先上报再跳转 |
| 中间页 | 3200 弹出，3201 倒计时结束并继续游戏 |

## 第 4 步 画面与资源

静态环境烘成颜色和深度图，角色、道具与动态效果在游戏里渲染。保留源工程的世界坐标、相机朝向和画风。

### 选择烘焙方式

`tools/serve.mjs` 将 `/web/bake_*` 映射到游戏的 `tools/bake/`，让烘焙页能按原相对路径加载只读源工程。`/repo/node_modules/` 提供仓库的 Three.js 扩展，`POST /_save?p=…` 把产物写到 `build/<游戏名>/bake/`。

```powershell
$env:BAKE_GAME = 'underwater-log'
$env:TW_ROOT = 'D:/AI 3D 写实版 工程/水下巨木_写实投影版工程_V20'
$env:PORT = '8771'
node tools/serve.mjs
```

在另一个终端运行游戏 README 中的烘焙脚本。示例中的 `PORT=8771 node …` 是 Bash 写法，PowerShell 先设 `$env:PORT = '8771'`，再执行 `node …`。`probe.mjs` 的源页面端口用 `SRC_PORT`。

| 源工程 | 实现入口 | 关键操作 |
|---|---|---|
| 写实合成或投影 | [水下巨木 run.mjs](../games/underwater-log/tools/bake/run.mjs)、[瀑布捞鱼](../games/waterfall-fishing/README.md) | 用源工程的 `REAL_LISTS` 或时间线分类隐藏动态物体，保留已带写实材质的水面。将按相机距离选 mip 的逻辑改成按每米像素选取（`patchLod`） |
| Three.js 逐帧渲染 | [糖葫芦版 probe.mjs](../games/icefish-tanghulu/tools/probe.mjs)、[东坡肉 probe.mjs](../games/dongpo-pork/tools/probe.mjs) | 等 `window.READY`，在同一页取 `scene`、`camera` 和 `renderer`。每秒采样时间线，全程可见且世界矩阵不变的网格才烘进底图，排除会换贴图的地块和地贴 |

### 底图与遮挡

1. 使用与成片相同俯角和偏航的远距离近正交相机（参考距离 3000），按可走区域向四周扩半屏。用 `setViewOffset` 分块渲染，按块中心移动阴影范围。保留源工程的描边、AO 和调色。烘焙时关闭或统一按屏幕位置变化的渐变、暗角等效果，检查接缝两侧亮度。
2. 按「屏宽像素 ÷ 镜头横向米数」估算每米像素。颜色图以约八成为起点，先高分辨率烘焙再缩小。东坡肉以 128 像素/米烘焙，颜色保留 112，深度保留 64。可用四邻点锐化和细颗粒恢复质感。
3. 导出颜色图、16 位深度图和按需生成的流向图。深度图 B 通道标水面。写实投影再渲一张覆盖度图（`realdbg=1`），按覆盖区域设置 `meta.clamp`，用 `fixenv.py` 补小块缺口。
4. 游戏沿用烘焙相机平移取景。全屏三角形绘制底图并写 `gl_FragDepth`，动态阴影投到底图。需要显示水下物体时下压水面深度，瀑布捞鱼使用 0.55 米。
5. 仅在解锁前后变化的建筑，烘开场和全解锁两帧。按世界坐标把颜色和深度差异分给各地块，打成补丁图集，在深度图 B 通道存羽化遮罩，解锁时淡入。参考[东坡肉 tex.py](../games/dongpo-pork/tools/tex.py) 的 `GROUPS` 和 [world.js](../games/dongpo-pork/src/world.js) 的 `setPatch`。
6. 对照分类清单逐项补回动态物体和隐藏的透明层，尤其是栅栏、灶火、灯光晕、蒸汽、雪幕和地吹雪。朝向相同的同款物体可用 `BAKE_VP` 投影到底图取色，其余物体用 UV 烘焙。

### 模型、动作与材质

- 优先复用处理过的**模型**。用 `GLTFExporter` 导出程序生成的几何体，去掉游戏会重建的描边壳。按源工程 `pose()` 每 1/30 秒采样骨骼动作，保留动画之后的比例和姿势修正。
- 烘焙**贴图**时，在 UV 空间渲染已套好源工程材质的网格，按材质变体设置独立缓存键。原图集只用一角时按 UV 框裁切。逐张查看人物、道具、招牌和 UI，画布生成的招牌可复用源工程绘制方法。人物和道具纹理用 `RepeatWrapping`。参考[水下巨木的贴图烘焙](../games/underwater-log/tools/bake/bake_props.js)。
- 用 glTF Transform **压缩模型和动作**。移除已外置的嵌入贴图、未用属性和片段，合并重复数据。按骨骼名合并动作，按清单裁循环段并补末帧插值，再重采样。保留主角原网格和手指动作，配角和道具按需减面。按源工程 `targetLength`、`targetHeight` 校准道具大小、朝向和底面中心。
- 检查**蒙皮权重**时，若源工程使用 `fixSkinWeights`，沿用其加载修复逻辑，对比压缩前后修正的顶点数。量化改变权重时跳过该模型的量化。用定格姿势表检查手套、帽兜、背带和袖口。
- 移植**前排人群**的动作和排程，后排按「动作 × 姿势帧」实例化绘制。用 `SkinnedMesh.getVertexPosition` 取蒙皮后的顶点再烘焙姿势帧，程序零件直接采样。参考[前排动作](../games/waterfall-fishing/src/custactions.js)、[后排排程](../games/waterfall-fishing/src/crowdacts.js)和[东坡肉人群](../games/dongpo-pork/src/crowd.js)。

### 按成片选择效果

| 场景 | 做法 |
|---|---|
| 写实调色 | 底图、动态物体和自行采样底图的着色器共用 `uGr`。手机上可略提亮、提高饱和度，轻微暗角。用 `?gr=增益,伽马,饱和度,对比度` 对照成片调，检查控制台着色器错误 |
| 河水与透明物体 | 水面细节按流向分两相交替。冰的折射层查底图和阴影图，外层叠棱线、白絮和贴水泡沫。冰内物品单独实例化，随时间扭动。见[糖葫芦版 ice.js](../games/icefish-tanghulu/src/ice.js) |
| 风雪与积雪 | 按源工程分层，同尺寸截图测雪片大小、密度和速度。远近雪花及镜头前雪片合成一个 `Points`，地吹雪和雪幕共用贴地平面。积雪按地面世界坐标叠起伏、法线、冷色暗部和闪点。见[东坡肉 snow.js](../games/dongpo-pork/src/snow.js) 和 [world.js](../games/dongpo-pork/src/world.js) |
| 灯光与蒸汽 | 按源工程高度摆放，检查底图深度是否遮挡贴片。见[东坡肉 detail.js](../games/dongpo-pork/src/detail.js) |

**首轮交付前**，按[自查表](lessons.md#交付自查)截同一阶段、同一镜头的画面，用 `?zoom=` 对齐地块大小。并排核对场景物品、道具数量与堆高、人物种类和姿势、特效、UI 与文字，列出缺项并补齐。检查用户指定位置时以用户截图为准。

## 第 5 步 玩法与自动玩

### 坐标和动作

- `config.js` 的 `L` 放布局、碰撞和交互点，`T` 放数值。按深度图量可走范围。区分地面坐标 `[x,z]` 和世界坐标 `[x,y,z]`，到达半径应小于目标点到交互区边缘的距离。
- 空手、搬运、游泳分别匹配姿势。手持物跟手腕骨骼走，背负物按蒙皮后的轮廓向后让出半个进深。按动作抽帧检查，落在背负物内的角色顶点应为 0。
- 同时背货和钱时，按实际尺寸左右并排，留约 6 厘米间隔，约 0.1 秒过渡。只背一样时居中，过长的木材可把钞票放在后面。参考[水下巨木 game.js](../games/underwater-log/src/game.js) 的 `side`。
- 排队时先算每帧最远可到位置，再限制移动量。新物体在首次渲染前摆到出生点。

### 生产和升级

1. 需要限量时先按物品高度和成片堆高确定背包容量，常见总高约 2.5–3.5 米。用单价、价格、产速调节节奏。
2. 顾客每拿一件就结算，主角和帮手共用 [wallet.js](../shared/playable/wallet.js)。调用 `receive` 让钱从顾客直接飞到主角，取消收钱堆位、站位、引导和二次拾取。背上模型数可封顶，超出部分照常入账和支付。前排拿满后余货可以卖给后排。首块地价格按首趟能收到的金额确定。
3. 超过一次运力的地块允许分次支付。背满就去付，站上地块后持续付款，直到交清或货物用完。为剩余货物和下游满仓安排去处。
4. 帮手和传送带的产出直接送到下一环。满载时可保留动作、暂停出货。检查帮手与主角间距、后续升级是否仍有效，以及最终解锁时镜头里是否还有足够物品展示效果。

### 自动接管

- 取货、交货和解锁的目标条件与实际动作保持一致。货值够买下一块地就去交货。最后一件货送出后即可离开，按余额、在途款和已送出未签收的货值规划下一步，只花已到账的钱。
- 用外扩障碍矩形的角构建可见图，按最短路绕行。起点贴墙时该矩形用原尺寸，新障碍生成在角色位置时允许往外走。逐个测试从障碍物后面脱困，参考[水下巨木 stuck.js](../games/underwater-log/tools/stuck.js)。
- 调数值时看 `G.log` 或 `[tgt]` 的时间、目标、背包、现金和库存。上一段长期满仓而下一段空仓时，检查运力、冷却和在途上限。

## 第 6 步 验证

### 浏览器回归

按[快速开始](../README.md#快速开始)正常打包并启动服务。另开 PowerShell 终端，替换游戏目录名后运行。用默认 3 倍速对照历史结果，改用 `--speed` 时同时记录倍速。

```powershell
$game = 'underwater-log'
node tools/flowcheck.mjs $game --shots=build/$game
node tools/flowcheck.mjs $game --hold
node tools/flowcheck.mjs $game --hold=20
```

| 场景 | 验收要点 |
|---|---|
| 自动玩 | 开局等待符合配置，正常解锁通关。结束页第 1 秒和第 4 秒截图均可见，时长打点早于自动跳转 |
| `--hold` | 持续按住，验证中间页弹出、倒计时恢复、强制结束、跳转和 8 个时长节点 |
| `--hold=20` | 按到第 20 秒松手。中间页打断自动玩后应直接继续 |
| `--tap=<秒>` | 在路上和功能区各选时刻按 0.2 秒后松开。在路上约 2.5 秒恢复，忙碌时最多 10.5 秒。重复几次排查卡住或目标来回切换 |

前三条都应通过。对比每次解锁时间和游戏 README，改过价格、运力或背包上限后更新记录。卡住时加 `--q=log=1 --dump=<秒>` 看当时的位置、路径和背包。需要自定义状态可用 `--dumpx="d.GM.G.target"`。用真实主循环测时间，单独调用 `GM.update` 会跳过外壳逻辑。

接入共享摇杆和钱包后，运行 `node tools/controlcheck.mjs <游戏名>`，检查短划、反向、斜划、松手、取消和超额收付。另截取交货后离开柜台的画面，确认钱跟人走。

### 截图和性能

按[交付自查](lessons.md#交付自查)检查各阶段。`shot.mjs` 在条件满足时定格并截取画布，表达式中的 `d` 代表 `window.__dbg`。多张截图横向拼接。

```powershell
node tools/shot.mjs $game "speed=3&zoom=0.8" "d.st().gameT >= 10" build/view.jpg 3 500
node tools/shot.mjs $game "speed=3" "d.GM.state().hero.p" --eval
```

手动调试可设 `__dbg.paused = true`、`__dbg.look = [x,y,z]`。页面在后台时加 `?raf=timer`。分别测 `GM.update` 和 `world.render`，用 `renderer.info.render` 查看三角形和绘制次数。以 60 fps 为目标，解锁角色提前参加 `renderer.compile`，人群只绘制镜头内实例，按需关闭人群投影。

### 微信开发者工具

1. 用 `open_project_window` 打开 `games/<游戏名>/minigame/`，用 `simulator_screenshot` 看画面、`automation_game_action` 模拟滑动。改代码后用 `simulator_refresh` 重新编译。
2. 跑完一局用 `get_simulator_console` 读取 `grep -n .`，检查本次运行的首帧、解锁、帧率、结束和错误。若自动玩触发中间页，单独复测并对比两局各次解锁时间。用截图确认结束页在跳转前仍显示。调试状态可用 `--dbg`，完成后恢复正常包。
3. MCP 不可用时走 `tools/wxide.mjs`。登录过期时运行 `cli.bat login -f image -o <二维码.png> -r <结果.json>`，把二维码发给用户。其他问题见[开发工具排错](lessons.md#开发工具)。

```powershell
$project = (Resolve-Path "games/$game/minigame").Path
node tools/wxide.mjs open_project_window --project $project
node tools/wxide.mjs simulator_screenshot --project $project
node tools/wxide.mjs get_simulator_console --project $project --command "grep -n ."
```

### 包大小与真机

- 正常包须小于 4 MiB（4,194,304 字节）。`build.mjs` 估算包大小时排除 `index.html`、`dev/` 和本机私有配置，达到上限时提示压缩，仍会输出构建结果。上传大小以开发者工具为准。空间不足时按[压缩顺序](lessons.md#包体压缩)处理。
- 上传前用 `node tools/build.mjs $game --nodom` 在微信模拟器验证无 DOM 时能启动，再执行 `node tools/build.mjs $game` 恢复正常包并复查。核对 JSON 编码、微信接口返回值和数据贴图，见[真机兼容](lessons.md#真机兼容)。
- 上传开发版本后取体验码，在 iOS 和安卓上分别检查加载、画面、交互和声音。在交付说明里区分已测环境和未验证项。

## 第 7 步 交付

按[迭代规则](../AGENTS.md#迭代规则)整理文档，报告解锁时间、包大小、验证结果和已知差异。

- 用户要离线网页时，用 `node tools/html.mjs $game` 导出，按 `file://` 打开并截图确认。需要放到桌面时用 `[Environment]::GetFolderPath('Desktop')` 获取实际目录。
- 用户要求上传开发版本时按[上传说明](tryplay-upload.md)操作。

## 换皮

沿用原版玩法与数值，按[操控与收款](../AGENTS.md#操控与收款)更新旧版交互，替换新成片对应的资源。参考[寿司版](../games/waterfall-fishing-sushi/README.md)和[水下巨木 Q 版](../games/underwater-log-q/README.md)。

1. 以原版为基础建 `games/<原版>-<皮肤>/`。更新 `project.config.json` 的项目名，先用测试号。能共用入口和玩法代码时按第 2 步组织。
2. 用 `Get-FileHash` 比较两版 GLB / FBX。复用一致的模型，检查网格、动作和材质差异，重新处理改动过的道具。
3. 从原版 `meta.json` 还原烘焙相机和 `clamp`。卡通工程走自己的 `composer`，没有静态分类时按原版清单匹配网格。
4. 按新工程的 UV 重烘贴图，对照成片校色。卡通版先关闭写实做旧和暗角，再校准着色器里的固定颜色。
5. 从新成片取加载封面，核对配乐和音效，按第 6 步回归。对比原版解锁时间，并将开局、中段、收尾截图与新片并排检查。
