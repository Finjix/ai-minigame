# 微信试玩开发版上传与正式发布

仅按用户要求操作。微信开发者工具负责上传代码，服务商平台负责创建试玩 AppID、关联小游戏和管理版本。只要求上传开发版时，完成第 1–3 步即停止，保留线上版本。正式发布须通过[正式上线门禁](#正式上线门禁)。

## 正式上线门禁

**先下线旧版，回查通过后才能上线新版。** 提审后会自动上线时，门禁必须在提审前完成。手动发布、批量发布和临时脚本都遵守同一顺序。

1. 准备好目标开发包，核对版本号和包 ID。按工程配置中的**试玩 AppID** 核对平台名称和关联小游戏。逐个试玩处理，不动同一小游戏下的其他试玩。`versions` 只查开发版，不能用来判断旧版是否在线。
2. 在服务商平台的「线上版本」查看全部历史。若目标包已在线，停止重复发布。对照版本号和线上版本 ID，先下线该试玩所有仍为「已发布」的旧版。下线可能影响在投广告。
3. 提交前立即运行下方只读检查。首次发布须查明确无历史版本，更新时须确认所有旧版均为「已下线」。下线失败、有版本发布中、数据不全或查询失败时，停止提审和上线。排除问题后重新检查，禁止先上新再下旧。

```powershell
# 沿用下方上传流程中的 $project，保持服务商平台登录
$appId = (Get-Content -Raw "$project/project.config.json" | ConvertFrom-Json).appid
node tools/tryplay.mjs release-check $appId
if ($LASTEXITCODE -ne 0) { throw "上线门禁未通过，停止发布 $appId" }
```

检查默认核对「无尽冬日」的关联，其他小游戏加 `--bind <小游戏AppID>`。命令只做回查，不会下线、提审或发布。确认输出为目标试玩的 `PASS` 且退出码为 0 才能继续，不能复用上次检查结果或绕过门禁调用发布接口。

上线后再查「线上版本」，确认只有目标版本为「已发布」，旧版均已下线。记录试玩 AppID、旧版 ID 和下线结果、新版版本号、线上版本 ID、正式包 ID 及上线时间。未确认时报告实际状态，不重复提交。

## 选择试玩 AppID

以下是仓库记录，关联小游戏为「无尽冬日」`wxada4175c8b2a9864`。版本可能变化，重传前用 `versions` 核对平台记录。新游戏沿用 `BJ-试玩<两位序号><游戏名>`，按平台列表确定序号。

| 游戏目录 | 试玩名称 | 试玩 AppID | 上次记录 |
|---|---|---|---|
| `waterfall-fishing` | BJ-试玩03瀑布捞鱼 | `wxa1ed39683c61fdc3` | 1.0.4 · 2026-11-30 |
| `underwater-log` | BJ-试玩04水下巨木 | `wxf9e7f3d2077359a5` | 1.0.5 · 2026-11-30 |
| `waterfall-fishing-sushi` | BJ-试玩05瀑布捞鱼-寿司版 | `wxbfa4801cafec04ad` | 1.0.2 · 2026-12-14 |
| `underwater-log-q` | BJ-试玩06水下巨木-Q版 | `wx739dec16ebc28d7a` | 1.0.0 · 2026-12-01 |
| `icefish-tanghulu` | BJ-试玩07瀑布捕鱼-糖葫芦版 | `wxf96d9d00c0d4b4ae` | 1.0.5 · 2026-12-02 |
| `dongpo-pork` | BJ-试玩08砂锅东坡肉-有食堂版 | `wxb987f4231958d5ed` | 1.0.0 · 2026-12-14 |
| `dongpo-pork-nohall` | BJ-试玩09砂锅东坡肉-无食堂版 | `wxe424ba440e408dee` | 1.0.0 · 2026-12-14 |
| `waterfall-fishing-sushi-10` | BJ-试玩10瀑布捞鱼寿司版-金鱼多捞 | `wx60fc63b7df1e7843` | 1.0.0 · 2026-12-15 |
| `waterfall-fishing-sushi-11` | BJ-试玩11瀑布捞鱼寿司版-回转寿司 | `wx6eb136b99c9b4734` | 1.0.0 · 2026-12-15 |
| `waterfall-fishing-sushi-12` | BJ-试玩12瀑布捞鱼寿司版-镜像 | `wxdfdfabcd34ab679e` | 1.0.0 · 2026-12-15 |
| `waterfall-fishing-sushi-13` | BJ-试玩13瀑布捞鱼寿司版-金鱼多捞镜像 | `wxb9606738aa97e9f0` | 1.0.0 · 2026-12-15 |
| `waterfall-fishing-sushi-14` | BJ-试玩14瀑布捞鱼寿司版-回转寿司镜像 | `wxdbf27d97c29fe7dd` | 1.0.0 · 2026-12-15 |
| `waterfall-fishing-sushi-15` | BJ-试玩15瀑布捞鱼寿司版-横向视角 | `wx25bb34bc647b98c2` | 1.0.0 · 2026-12-15 |
| `waterfall-fishing-sushi-16` | BJ-试玩16瀑布捞鱼寿司版-纵向视角 | `wx3377e4da27fbda06` | 1.0.0 · 2026-12-15 |
| `elevator-sushi` | BJ-试玩17电梯寿司 | `wxdc9d78bdeaca40ad` | 1.0.0 · 2026-12-18 |
| `fishing-orders` | BJ-试玩18自动捞鱼订单对抗版 | `wxb9addc4824ea09a7` | 1.0.2 · 2026-12-18 |
| `bear-fishing` | BJ-试玩19抢鱼之熊 | `wx4072cf8d477ed782` | 1.0.2 · 2026-12-23 |
| `icefish-archers` | BJ-试玩20冰河渔场-连弩散射 | `wx12b276d6c469d640` | 1.0.3 · 2026-12-23 |
| `bear-fishing-croc` | BJ-试玩21抢鱼之熊-鳄鱼突袭 | `wx38b72e56fbee2b04` | 1.0.1 · 2026-12-23 |

### 2026-12-23 试玩 21 雪道和双塔鳄鱼

[BJ-试玩21抢鱼之熊-鳄鱼突袭](../games/bear-fishing-croc/README.md) 正式版 1.0.1，线上版本 ID 2。上传包 1,253,921 字节。北京时间 18:08:07 上传，18:08:44 提审，18:08:45 上线。微信平台已确认正式版本和上线时间。

- 开发版 `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfrOQClcLaN3fOCw0h2E`
- 正式版 `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhpX8GgZVjFk_qAXqvfQ`

北京表只替换 K22 的预览附件。刷新后核对文件名为 `BJ-试玩21抢鱼之熊-鳄鱼突袭-1.0.1_自动试玩.mp4`。保留首次提审日期、备注、名称和表中已有的试玩方向。

湖中保留大鳄鱼，雪道和双塔使用缩至 64% 的陆地鳄鱼。试玩 19、20、21 各通过 31 组玩法回归，21 另通过 30 组靠岸与扑咬测试、5 组延迟恢复测试。微信开发者工具通过无 DOM 启动和滑动接管检查。正常包 55.21 秒解锁传送带，60.3 秒结束，65.3 秒跳转。iOS、安卓真机与外放音效待测。

### 2026-12-23 试玩 21 鳄鱼突袭首次发布

[BJ-试玩21抢鱼之熊-鳄鱼突袭](../games/bear-fishing-croc/README.md) 正式版 1.0.0，线上版本 ID 1。上传包 1,261,052 字节。北京时间 17:33:51 上传，17:35:42 提审，17:35:43 上线。已回查微信平台的线上版本。

- 开发版 `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfrOQClcLaN5utNgGoYc`
- 正式版 `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhpX8GgZVjFqLNXax3oQ`

北京表第 22 行按首次提审日期登记，A22 备注提审时间和试玩 AppID，C22 试玩方向留空。刷新后已核对 K22 的附件为 `BJ-试玩21抢鱼之熊-鳄鱼突袭-1.0.0_自动试玩.mp4`。

试玩 19、20、21 各通过 31 组玩法回归。试玩 21 另通过 30 组靠岸与扑咬测试、5 组错过时机后恢复自动玩的测试。微信开发者工具通过无 DOM 启动和滑动接管检查。恢复正常包后，55.16 秒解锁传送带，60.3 秒结束，65.3 秒跳转。iOS、安卓真机与外放音效待测。

### 2026-12-23 试玩 19、20 顾客接餐与补位

试玩 19 同排顾客成批爆钱离场，试玩 20 按交付顺序逐个爆钱离场。后排依次补位，货款直接飞向主角。北京表只替换 K20、K21 的自动试玩视频，刷新后已核对版本号。保留原有试玩方向、日期和名称。

两款各通过 31 组玩法回归和微信无 DOM 启动、滑动接管检查。恢复正常包后核对构建文件与预览所用版本一致。微信模拟器分别在 56.0 秒和 56.2 秒结束，5 秒后跳转。iOS、安卓真机和外放音效未验证。下表时间为北京时间。

| 正式版名称 | 线上版本 ID | 上传包字节数 | 提审 | 上线 | 开发版 ID | 正式版 ID |
|---|---:|---:|---|---|---|---|
| BJ-试玩19抢鱼之熊-1.0.2 | 3 | 1,251,003 | 15:48:17 | 15:48:19 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfrftjkUcA0uxD2ZMFF0` | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhpEKLohfYS3qSpyukvU` |
| BJ-试玩20冰河渔场-连弩散射-1.0.3 | 4 | 3,962,066 | 15:48:20 | 15:48:22 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfpMERFlxhCIQ8tdt7fc` | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhrWTcfNLa6XmQ_-yLCU` |

### 2026-12-22 试玩 20 背弩调整

正式版 `BJ-试玩20冰河渔场-连弩散射-1.0.2`，线上版本 ID 3，上传包 3,960,001 字节。北京时间 19:52:21 提审，19:52:22 上线。收弩后固定弩身、弩弦和箭的挂点。

- 开发版 `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfpMERFlxhCVAGnH7cF0`
- 正式版 `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhrWTcfNLa6KQulnE_f8`

### 2026-12-22 试玩 19、20 角色动作更新

两款正式版均为 1.0.1，线上版本 ID 均为 2。表中为北京时间。北京表保留首次提审日期和试玩名称，更新「试玩预览」。刷新后已核对第 20、21 行的附件名均含 1.0.1。编辑期间列位置有变化，后续按表头定位。

两款各通过 31 组玩法回归。微信模拟器正常包分别在 55.6 秒和 56.0 秒结束，5 秒后跳转。无 DOM 包滑动接管后均恢复自动玩并通关。iOS、安卓真机和外放音效未验证。

| 正式版名称 | 上传包字节数 | 提审 | 上线 | 开发版 ID | 正式版 ID |
|---|---:|---|---|---|---|
| BJ-试玩19抢鱼之熊-1.0.1 | 1,248,678 | 17:51:47 | 17:51:48 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfrftjkUcA0od6RtlmU0` | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhpEKLohfYSxWrEhpkOo` |
| BJ-试玩20冰河渔场-连弩散射-1.0.1 | 3,968,195 | 17:51:49 | 17:51:51 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfpMERFlxhCSYRe8N8xA` | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhrWTcfNLa6Pqt4qNBOU` |

### 2026-12-22 正式发布记录

试玩 19、20 首次发布 1.0.0，线上版本 ID 均为 1。以下为北京时间，北京表日期取首次提交审核时间。

| 试玩 | 上传包字节数 | 提审 | 上线 | 开发版 ID | 正式版 ID |
|---|---:|---|---|---|---|
| 19 | 1,246,536 | 17:28:34 | 17:28:36 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfrftjkUcA0myZWsevYs` | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhpEKLohfYS-hVtzxiM8` |
| 20 | 3,966,106 | 17:28:37 | 17:28:39 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfpMERFlxhCflvWLh_Sg` | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhrWTcfNLa6Bud0cW-jw` |

### 2026-12-18 试玩 18 厨师尺寸调整

正式版 `BJ-试玩18自动捞鱼订单对抗版-1.0.2`，线上版本 ID 3，北京时间 13:12:38 提审，13:12:40 上线。

- 开发版 `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfqgm9EHzRJB6e64L3-s`
- 正式版 `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRho4Lmdj8iC1rJEIUfmU`

正式版 `BJ-试玩18自动捞鱼订单对抗版-1.0.1`，线上版本 ID 2，北京时间 13:07:19 提审，13:07:22 上线。平台要求版本名称唯一，更新时追加版本号，试玩名称保持不变。

- 开发版 `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfqgm9EHzRJEuWOomwXw`
- 正式版 `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRho4Lmdj8iCwiunvQnFM`

### 2026-12-18 正式发布记录

试玩 17、18 首次发布 1.0.0，线上版本 ID 均为 1。以下为北京时间，北京表日期取首次提交审核时间。

| 试玩 | 上传包字节数 | 提审 | 上线 | 开发版 ID | 正式版 ID |
|---|---:|---|---|---|---|
| 17 | 4,044,253 | 12:53:29 | 12:53:31 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfvD6DZVxuLMCOoW1D10` | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhtYm5Ubutw-n2HosmNU` |
| 18 | 4,141,231 | 12:53:33 | 12:53:35 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfqgm9EHzRJILDbCOHJk` | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRho4Lmdj8iC9k__2Fqlw` |

### 2026-12-15 寿司版正式发布记录

10–16 均首次发布 1.0.0，线上版本 ID 为 1。北京表日期及备注取微信服务商平台最早线上历史版本的提交审核时间，以下均为北京时间。

| 试玩 | 提交审核 | 正式上线 | 线上试玩包 ID |
|---|---|---|---|
| 10 金鱼多捞 | 17:50:53 | 17:50:55 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhoZX8O2vJCyikifkWDU` |
| 11 回转寿司 | 17:51:07 | 17:51:10 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhui4JFhfDmx-TejifA8` |
| 12 镜像 | 17:51:12 | 17:51:14 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhq0nJcH9_HlWGVR0z58` |
| 13 金鱼多捞镜像 | 17:51:16 | 17:51:18 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhqQMOvwT3t7g31VCH6I` |
| 14 回转寿司镜像 | 17:51:20 | 17:51:22 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhsz0Eh4OVRJ7k0I0VRU` |
| 15 横向视角 | 17:51:24 | 17:51:26 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhqjC_fVUF8w1GmgwXTQ` |
| 16 纵向视角 | 17:51:28 | 17:51:30 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CRhvjqREyNx-ghjhURcZg` |

### 2026-12-15 寿司版开发版上传记录

| 试玩 | 上传时间 | 包体（字节） | 试玩包 ID |
|---|---|---:|---|
| 10 金鱼多捞 1.0.0 | 17:26:31 | 4,027,174 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfqCq47FIv7YEibccbf8` |
| 11 回转寿司 1.0.0 | 17:27:11 | 4,028,007 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfs7xv4DYWi7FZrWGVBg` |
| 12 镜像 1.0.0 | 17:27:49 | 3,998,064 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfov0YH5AxVwP6I9FsZM` |
| 13 金鱼多捞镜像 1.0.0 | 17:28:29 | 4,027,445 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfoKklAvdi3NDWQzioh0` |
| 14 回转寿司镜像 1.0.0 | 17:29:08 | 4,028,278 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfuqHb8_0ebaeP9U8s2Y` |
| 15 横向视角 1.0.0 | 17:29:52 | 3,899,520 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfo5ABUTGUwp-wFBAfv0` |
| 16 纵向视角 1.0.0 | 17:30:31 | 3,843,276 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSft6F8LAMgRltm8J1wII` |

### 2026-12-14 开发版上传记录

| 试玩 | 上传时间 | 包体（字节） | 试玩包 ID |
|---|---|---:|---|
| 05 寿司版 1.0.2 | 14:58:10 | 3,994,534 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfvvvGfYvk6VyHClH4WY` |
| 08 有食堂版 1.0.0 | 14:58:24 | 4,045,269 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfv75zpwgRG5BEcvppUY` |
| 09 无食堂版 1.0.0 | 14:58:38 | 4,029,962 | `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSftzjA5kQ7wfFck-ciIU` |

糖葫芦版 1.0.5 的历史试玩包 ID 为 `playable@wxada4175c8b2a9864@CBgAA8J0ky4CSfoTDLbtL_lDi6CXZj-M`。

## 1. 登录并确认关联

```powershell
node tools/tryplay.mjs login
node tools/tryplay.mjs games
node tools/tryplay.mjs list BJ-试玩
```

`login` 使用无头 Edge，默认选择「上海青笛科技有限公司」，可用 `--org` 指定。登录态保存在 `build/tryplay/profile/`。打印 `QR` 时将对应的 `build/tryplay/login-qr.jpg` 发给用户扫码。脚本等待最多 5 分钟，看到 `LOGGED IN` 后继续。首页占位图无法登录。

- **已有 AppID** 时，核对名称和 `bind_appid`，用 `node tools/tryplay.mjs versions <试玩AppID>` 查现有开发版本。
- **首次创建**时运行 `node tools/tryplay.mjs create "<试玩名称>"`。脚本复用同名记录，默认关联上表的小游戏。其他关联对象用 `--game "<小游戏名称>" --bind <小游戏AppID>` 指定。核对输出的 `APPID` 和 `bind`。
- 更新**工程配置**前，先关闭对应项目窗口，再把试玩 AppID 写入 `games/<游戏名>/minigame/project.config.json` 的 `appid`。小游戏 AppID 用于关联，测试号用于开发。

## 2. 验证并上传

按[制作流程第 6 步](video-to-minigame.md#第-6-步-验证)完成回归和 `--nodom` 验证，恢复正常包。使用开发者工具 MCP 的 `upload`，也可以在仓库根目录用 PowerShell 上传。下例中 `$game`、`$version`、`$name` 分别是游戏目录名、版本号和平台上的试玩名称。

```powershell
$project = (Resolve-Path "games/$game/minigame").Path
node tools/wxide.mjs upload --project $project --upload-version $version --desc $name
```

首版用 `1.0.0`，重传递增版本号。检查返回的 `success` 和包大小，再到服务商平台按试玩 AppID 核对。

## 3. 核对版本与体验码

```powershell
$appId = (Get-Content -Raw "$project/project.config.json" | ConvertFrom-Json).appid
node tools/tryplay.mjs versions $appId
node tools/tryplay.mjs qr $appId
node tools/tryplay.mjs stop  # 还要正式发布时，完成上线回查后再关闭
```

`versions` 和 `qr` 均可传多个 AppID。逐个对照版本号、上传时间、上传人、备注和试玩包 ID。更新上表，向用户提供试玩 AppID、版本号、试玩包 ID 和 `build/tryplay/preview-<AppID>.jpg` 体验码。说明提审状态和 iOS、安卓实测情况。

## 常见问题

- **开发者工具只列出测试号**时，用 `tryplay.mjs list` 查试玩 AppID。网页的「开发版本」列表需要按 AppID 筛选。
- **登录或创建页面卡住**时，查看 `game.weixin.qq.com` 的 iframe。登录二维码来自点击「登录」后的请求。创建表单可能保留上次输入，提交前核对名称和关联游戏。提交后没查到记录时，先到平台核实。
- 模拟器正常但**手机启动失败、画面异常或无声**时，先查[真机兼容](lessons.md#真机兼容)。需上传调试包排查时，`--dbg` 会启用 vConsole，收集报错后恢复正常构建。

[微信试玩 API 文档](https://developers.weixin.qq.com/minigame/dev/guide/open-ability/playable/api.html) · [接入文档](https://docs.qq.com/doc/DUFpxWUpOdGhEb0FJ)
