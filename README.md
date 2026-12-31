# AI 微信试玩小游戏

把玩法视频改编为微信原生小游戏，也可以从[游戏列表](#小游戏)选一款做[迭代、换皮或玩法衍生](docs/video-to-minigame.md#基于已有游戏迭代)。每款游戏独立打包，浏览器预览和微信开发者工具使用同一份 Three.js 代码。

[制作流程](docs/video-to-minigame.md) · [交付自查与排错](docs/lessons.md) · [试玩上传](docs/tryplay-upload.md) · [正式上线门禁](docs/tryplay-upload.md#正式上线门禁) · [Agent 指南与定稿规则](AGENTS.md)

## 快速开始

在仓库根目录打开 PowerShell，使用 Node.js 22.12 或更高版本。以下以水下巨木为例。

```powershell
npm ci    # 首次安装或锁文件变更后执行
node tools/build.mjs underwater-log
npm run serve
```

- 浏览器打开[水下巨木预览](http://127.0.0.1:8770/games/underwater-log/index.html)。修改源码后重新打包并刷新。
- 微信开发者工具导入 `games/underwater-log/minigame/`。
- 在另一个终端运行 `node tools/flowcheck.mjs underwater-log` 检查自动玩。完整交付检查见[第 6 步](docs/video-to-minigame.md#第-6-步-验证)。

命令中的 `underwater-log` 可换成下表的目录名。只运行已有游戏时无需源工程。

## 自动游玩内录

安装上述依赖，确保本机可运行 Edge、`ffmpeg` 和 `ffprobe`。工具直接读取各游戏的 `minigame/`，无需启动预览服务。改过源码时先重新打包。

```powershell
# 单款，默认输出到 build/videos/
node tools/record.mjs waterfall-fishing-sushi

# 多款，按顺序录制到指定目录
node tools/record.mjs waterfall-fishing-sushi dongpo-pork dongpo-pork-nohall --out D:/试玩内录

# 独立 HTML 试玩包
node tools/record.mjs --html D:/GOFCN_拉网捕鱼_试玩.html D:/GOFCN44065_围炉煮冰_试玩.html --out D:/试玩内录
```

[内录工具](tools/record.mjs)逐帧读取 WebGL 画布，同步混合游戏配乐和音效，从加载页录到结束页自动跳转前。输出竖屏 MP4，720×1280、30 fps、H.264 CRF 22，音频为 AAC 双声道、44.1 kHz、目标 192 kbps。默认保留同名文件，重录覆盖时加 `--overwrite`。

新游戏需保留现有的 `window.__dbg` 调试接口、通关标记 `GM.G.endAt` 和试玩外壳的结束与跳转回调。未通关、结束页不足、混音静音或成片解码失败时停止，临时文件留在 `build/<游戏名>/record-*/` 供排查。

`--html` 适用于拉网捕鱼、围炉煮冰这类资源内嵌的试玩包。工具只读原文件，先录制加载页，再合成 `#wrap` 的 WebGL 场景与 `#ui` 的画布。通过 `window.READY` 判断加载完成，接收 `super_html.game_end` 和 `download`，拦截跳转并从结束回调起保留 5 秒动画。旧包不提供仓库游戏的通关标记，需结合时长和画面检查是否超时。临时文件在 `build/html/`。

## 小游戏

| 目录名 | 玩法与资源说明 | 适合参考的做法 |
|---|---|---|
| `waterfall-fishing` | [瀑布捞鱼](games/waterfall-fishing/README.md) · 下塘捕鱼、加工、卖货、雇工 | V17 写实合成、栅栏互动、人群动作 |
| `underwater-log` | [水下巨木](games/underwater-log/README.md) · 磨木、添柴、烤肉、升级柜台 | V20 写实投影、背包排布、自动寻路 |
| `waterfall-fishing-sushi` | [瀑布捞鱼 · 寿司版](games/waterfall-fishing-sushi/README.md) | V17 卡通换皮、重烘材质与配乐替换 |
| `waterfall-fishing-sushi-10` | [BJ-试玩10瀑布捞鱼寿司版-金鱼多捞](games/waterfall-fishing-sushi-10/README.md) · 金鱼和现做寿司 | 一网最多捞三条、金鱼切三盘、柜台自动加热鱼片做寿司 |
| `waterfall-fishing-sushi-11` | [BJ-试玩11瀑布捞鱼寿司版-回转寿司](games/waterfall-fishing-sushi-11/README.md) · 回转寿司 | 鱼片须经六格烤炉加热成寿司，回转台自动出餐，顾客取餐付款 |
| `waterfall-fishing-sushi-12` | [BJ-试玩12瀑布捞鱼寿司版-镜像](games/waterfall-fishing-sushi-12/README.md) | 05 左右镜像，捞鱼、切鱼装盒、柜台售卖 |
| `waterfall-fishing-sushi-13` | [BJ-试玩13瀑布捞鱼寿司版-金鱼多捞镜像](games/waterfall-fishing-sushi-13/README.md) | 10 左右镜像，金鱼、一网多捞、柜台自动加热 |
| `waterfall-fishing-sushi-14` | [BJ-试玩14瀑布捞鱼寿司版-回转寿司镜像](games/waterfall-fishing-sushi-14/README.md) | 11 左右镜像，六格烤炉在左边，回转台出餐 |
| `waterfall-fishing-sushi-15` | [BJ-试玩15瀑布捞鱼寿司版-横向视角](games/waterfall-fishing-sushi-15/README.md) | 05 横向视角，向右下水，向左送餐 |
| `waterfall-fishing-sushi-16` | [BJ-试玩16瀑布捞鱼寿司版-纵向视角](games/waterfall-fishing-sushi-16/README.md) | 05 纵向视角，向上下水，向下送餐 |
| `elevator-sushi` | [BJ-试玩17电梯寿司](games/elevator-sushi/README.md) | 楼上雇厨师，滑到楼下装盒卖寿司，雇帮手、铺传送带，触发寿司洪流 |
| `fishing-orders` | [BJ-试玩18自动捞鱼订单对抗版](games/fishing-orders/README.md) | 水轮捞鱼、加工送单，击退偷鱼者，建围墙、双传送带和箭塔，打通货车码头 |
| `bear-fishing` | [BJ-试玩19抢鱼之熊](games/bear-fishing/README.md) | 冰湖撒网、运鱼过熊群，卖鱼排雇护卫、建双哨塔和自动运鱼带 |
| `icefish-archers` | [BJ-试玩20冰河渔场-连弩散射](games/icefish-archers/README.md) | 普通版渔场，四排鱼群、五箭连射，招六名弓手，接通两条传送带，扩建汤锅区 |
| `bear-fishing-croc` | [BJ-试玩21抢鱼之熊-鳄鱼突袭](games/bear-fishing-croc/README.md) | 等大鳄鱼游远再撒网，躲开雪道上的小鳄鱼，雇护卫、建双塔守住运鱼路线 |
| `snow-camp` | [BJ-试玩22雪境营地-区域解锁](games/snow-camp/README.md) | 飞斧狩猎、侧闪反击、受击掉肉。招募猎手夹击白熊、围猎猛犸。四种敌人被击败时爆出大量肉，本局不再刷新。接通双传送带，烤肉接单、开门探索 |
| `snow-camp-23` | [BJ-试玩23雪境营地-破冰救援](games/snow-camp-23/README.md) | 每个猎区的首领身后有两名冰封猎人。绕到背后挥斧救人，最多八人跟随并独立瞄准射程内的怪物投矛 |
| `snow-camp-24` | [BJ-试玩24雪境营地-冰晶矿场](games/snow-camp-24/README.md) | 蓝衣猎人和矿工各用一把大矿镐，升级增加体积和攻速。收紫晶、炼金锭、接订单 |
| `desert-well-25` | [BJ-试玩25沙海营地-绿洲水井](games/desert-well-25/README.md) | 用月牙刃狩猎，把肉投入动力炉。水泵从井中抽水，逐瓶装好交给商队，绿洲随销量扩张 |
| `underwater-log-q` | [水下巨木 · Q 版](games/underwater-log-q/README.md) | V21 卡通换皮、按原版清单匹配网格 |
| `icefish-tanghulu` | [瀑布捕鱼 · 糖葫芦版](games/icefish-tanghulu/README.md) · 砸冰取串、熬糖、卖货、建坝 | 独立玩法、时间线导出、冰面折射 |
| `dongpo-pork` | [砂锅东坡肉 · 有食堂版](games/dongpo-pork/README.md) · 投柴生火、打包卖货、顾客进食堂 | D14 写实底图、解锁补丁、风雪、多种居民 |
| `dongpo-pork-nohall` | [砂锅东坡肉 · 无食堂版](games/dongpo-pork-nohall/README.md) · 顾客买完直接离场 | D15 复用 D14 玩法代码，独立底图、配乐和封面 |

## 目录约定

| 路径 | 用途 |
|---|---|
| `games/<游戏名>/src/` | 源码入口 `main.js`，布局和数值见 `config.js` |
| `games/<游戏名>/minigame/` | 微信工程。`game.js` 加载打包产物 `js/main.js`，`assets/` 存资源，`index.html` 供浏览器调试 |
| `games/<游戏名>/tools/` | 该游戏专用的烘焙、压缩和资源处理脚本 |
| `shared/playable/` | 各游戏共用的微信适配、加载、声音、界面和跳转逻辑 |
| `tools/` | 跨游戏的开发与交付工具 |
| `_ref/`、`build/<游戏名>/` | 成片参考帧和本地中间产物，均不入库 |

## 常用命令

| 任务 | 命令 |
|---|---|
| 打包指定游戏 | `node tools/build.mjs <游戏名> [其他游戏名…]`，省略名称或运行 `npm run build` 会重建全部游戏 |
| 启动预览或烘焙服务 | `node tools/serve.mjs`，仅监听本机 `127.0.0.1`，默认端口 8770。烘焙用的 `BAKE_GAME`、`TW_ROOT` 见[第 4 步](docs/video-to-minigame.md#第-4-步-画面与资源) |
| 流程回归 | `node tools/flowcheck.mjs <游戏名>`，可选 `--hold`、`--hold=20`、`--tap=<秒>`、`--shots=<目录>` |
| 摇杆与直接收款回归 | `node tools/controlcheck.mjs <游戏名>`，适用于接入共享摇杆和钱包的游戏，需启动预览服务 |
| 19、20、21 玩法回归 | `node tools/marketcheck.mjs`，离线测试步伐、接货、自动转身、射速、存货、收支、护鱼、鳄鱼捕食、靠岸时机、受击和中途接管 |
| 22 区域解锁回归 | `node games/snow-camp/tools/check.mjs`，检查转身、换目标、跨区战斗、帮手伤害与闪避、受击掉肉和余额、击败后不刷新、满背补捡、炉边碰撞、营门、分次付款、库存收支、双传送带与中途接管 |
| 23 玩法回归 | `node games/snow-camp/tools/variantcheck.mjs`，检查冰封位置、绕行通路、破冰、投矛、四区战斗、收支和中途接管 |
| 22、24 换皮对照 | 启动预览服务后执行 `node games/snow-camp/tools/skincheck.mjs`，核对主角正背面、巨鳄脊骨、雪地、雪松、冰湖、冰原、矿镐数量与三档尺寸、真实攻速、单击伤害和两版建设顺序 |
| 25 绿洲水井回归 | `node games/desert-well-25/tools/check.mjs`，检查肉排投炉、无燃料停泵、逐瓶灌装与售水、绿洲生长、四区战斗、库存收支与中途接管 |
| 定格截图或读取状态 | `node tools/shot.mjs <游戏名> "<网址参数>" "<条件>" <输出.jpg> [张数] [间隔毫秒]`，输出写 `--eval` 时计算表达式 |
| 查看模型体积 | `node tools/glbsize.mjs <模型.glb> [其他模型.glb…]` |
| 导出离线网页 | 正常打包后运行 `node tools/html.mjs <游戏名> [输出.html]`，默认输出 `build/<游戏名>/<游戏名>.html` |
| 操作微信开发者工具 | `node tools/wxide.mjs <工具名> --project <minigame 绝对路径>` |
| 管理试玩 AppID 和版本 | `node tools/tryplay.mjs --help`，操作步骤见[上传说明](docs/tryplay-upload.md) |

调试构建可选 `--dev`（不压缩，带源码映射）、`--dbg`（状态浮层）或 `--nodom`（在微信模拟器中屏蔽 DOM）。调试结束后重新正常打包。

`flowcheck` 和 `shot` 需要先启动预览服务，默认使用本机 Edge。可用 `CHROME_PATH` 指定浏览器路径。更换端口时，在服务和测试终端中都设置 `$env:PORT`。

## 微信开发者工具 MCP（Windows）

1. 开启开发者工具的「设置 → 安全设置 → 服务端口」，复制 MCP Token。在 PowerShell 运行 `Get-Command wechatide` 确认 CLI 可用。
2. 将 Token 单独保存到 `%LOCALAPPDATA%\ai-minigame\wechat-devtools.token`。目录不存在时先创建。
3. 首次运行 `wechatide -c codex-ai-minigame check_wechatide_status`，按提示授权。如返回 `taskId`，用 `wechatide -c codex-ai-minigame polling_task_result --task-id <taskId>` 查询结果。
4. 保持开发者工具运行，在 Codex 信任项目并开启新会话。运行 `codex mcp get wechat-devtools` 检查配置。刷新 Token 后更新本机文件，再开新会话。

命令行工具 `wxide.mjs` 默认使用标准安装目录。自定义安装时用 `WXIDE_DIR` 指定目录，必要时用 `WXIDE_EXE` 指定可执行文件。客户端名由 `WXIDE_CLIENT` 设置，默认 `codex-ai-minigame`。
