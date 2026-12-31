# BJ-试玩25沙海营地-绿洲水井

在微信开发者工具导入 [minigame/](minigame/)。本版以[试玩 22 雪境营地](../snow-camp/README.md)的四区战斗和营地建设为基础，沿用[试玩 24 冰晶矿场](../snow-camp-24/README.md)的单件武器和巨鳄动作。猎物掉肉，商队需要瓶装水，肉负责给水泵供能。

## 从狩猎到售水

1. 轻划移动，靠近猎物后自动挥动月牙刃。红圈出现时离开落点。命中会得到肉，击败后还会爆出一批肉，怪物不会刷新。背满后可以继续攻击，多出的肉留在地上。受击震退并损失随身货物的 20%，向上取整，最多 8 份，优先掉肉。钞票保留。
2. 靠近水井的虚线圈，主角把肉投进右边的动力炉。传送带也送到同一炉口。炉火点燃后飞轮和活塞运转，左边的管道从井中抽水，喷头下的瓶子从底部开始变蓝。从首次投料起一直使用常规跟拍宽度 1080。开局远景和接通供水带后的收尾镜头保留。
3. 每块肉供一瓶水，离开后仍会处理剩余燃料。冷炉点火需要 0.115 秒。前四瓶每瓶 0.245 秒，之后每瓶 0.145 秒。瓶子灌满后封盖、移出、放平，落到货垫上才可取走。缺料后停机，下次投料再启动。
4. 把瓶装水送到柜台，商队每人要 4 瓶。每签收 1 瓶付 20，每单共 80，钞票直接飞向主角。肉无法在柜台直接结账。井边的绿洲按已签收的瓶数扩大，签收 90 瓶后达到最大范围。到达柜台但未签收的瓶子不计入。
5. 升级月牙刃，招募两名猎手，打开新猎区。接上来料带后，猎手采集的肉直接送往动力炉。接上供水带后，成瓶自动运往柜台。

肉和瓶装水各能背 48 份。成品垫最多 80 瓶，柜台最多 64 瓶。投料时就预留成品位，肉在空中、等待供能、瓶子飞向货垫这三个阶段共用同一个位置。规则和抛物轨迹见 [rules.js](src/rules.js)，井台和设备动作见 [well.js](src/well.js)，通用的搬运、传送和结算见 [items.js](../snow-camp/src/items.js)。共享代码中的 `raw` 表示肉，`cooked` 表示成瓶，`grill` 表示成品垫。

## 战斗和建设

| 猎区 | 怪物 | 生命 | 击败时额外掉肉 |
|---|---|---:|---:|
| 东侧沙地 | 巨鳄 | 120 | 120 |
| 北侧峡谷 | 猛犸 | 72 | 80 |
| 西北水湾 | 双髻鲨 | 96 | 40 |
| 西南岩地 | 岩兽 | 120 | 56 |

主角每次命中造成 4 点伤害，猎手造成 6 点。每人一把月牙刃，三档间隔为 0.50、0.34、0.25 秒，尺寸依次为 1.10、1.33、1.56 倍。沿用 [24 的扫弧判定](../snow-camp-24/src/mining.js)，刃尖扫到目标再计算命中和闪白。普通命中停顿 115 毫秒，击败时 145 毫秒，停顿结束后沿原方向继续旋转。主角和猎手都能侧闪。自动赶路和手动满幅移动均为每秒 473 单位，投料、取水和交货都逐件完成。

自动玩依次购买武器升级 100、东侧猎手 150、第二次升级 200、北门 200、来料带 150、北侧猎手 150、西北门 300、西南门 400、供水带 150，共 1800。地块支持分次付款。沿用[试玩外壳配置](../snow-camp/src/config.js)，开局等待 1.5 秒，松手即停，普通区域停手 2.5 秒恢复自动玩。到 60 秒还没建设完时显示 5 秒中间页。最后一项建设后 2.4 秒或满 115 秒结束，结束页保留 5 秒。

## 资源与声音

- 只读源工程 `D:/区域解锁玩法` 的主角网格、手指动画、人物、肉排、收款、地块、订单底图和加载页脚沿用 22 的烘焙结果。主角换成青绿色服装，商队采用浅色头巾。巨鳄复用 24 的颌关节、步态、脊骨和投影，取消矿石挂件。
- [沙地与绿洲](src/terrain.js)、[棕榈和仙人掌](src/plants.js)、井台、炉子、水泵、摊位采用三维几何和着色器。瓶装水与月牙刃由 [kits.mjs](tools/kits.mjs) 生成，订单、货垫与装备图标从对应模型投影。肉排和原料垫直接用 22 的原件。
- 本版配乐为 Sound 生成的原创器乐曲《逐水商队》，使用乌德琴、手鼓和长笛。保留 0.28 秒前奏，之后每 24 秒循环，32 kHz、48 kbps 单声道 MP3。动作音效沿用已有资产。灌满时播放水声，点火时播放炉火音效。重烘保留 [bgm.mp3](minigame/assets/audio/bgm.mp3)、[audio.json](minigame/assets/audio/audio.json) 和封面。

## 构建与复测

在仓库根目录运行。已有资产可以直接构建。如需重烘模型与订单，先执行 `node games/snow-camp/tools/variant-assets.mjs 25`，构建并启动预览服务后执行 `node games/snow-camp/tools/variant-cover.mjs 25`。封面从本版首屏取景，页脚使用 `TW_ROOT` 下的交付贴图，默认根目录为 `D:/区域解锁玩法`。

```powershell
node tools/build.mjs snow-camp snow-camp-23 snow-camp-24 desert-well-25
node tools/serve.mjs
```

保持服务运行，另开终端执行下列检查和导出命令。录制命令默认保护同名文件。

```powershell
node games/desert-well-25/tools/check.mjs
node tools/flowcheck.mjs desert-well-25 --speed=1 --shots=build/desert-well-25/check
node tools/flowcheck.mjs desert-well-25 --hold
node tools/flowcheck.mjs desert-well-25 --hold=20
node tools/flowcheck.mjs desert-well-25 --tap=4.6
node tools/flowcheck.mjs desert-well-25 --tap=3.4
node tools/controlcheck.mjs desert-well-25
node games/snow-camp/tools/check.mjs
node games/snow-camp/tools/variantcheck.mjs
node games/snow-camp/tools/skincheck.mjs
foreach ($game in 'snow-camp','snow-camp-23','snow-camp-24') {
  node tools/flowcheck.mjs $game --speed=1 "--shots=build/desert-well-25/check/$game"
}
node tools/html.mjs desert-well-25 "build/desert-well-25/out/BJ-试玩25沙海营地-绿洲水井.html"
node tools/record.mjs desert-well-25 --out build/desert-well-25/out
```

[本版回归](tools/check.mjs)覆盖直接交肉、离开后灌装、燃料耗尽、货垫满仓后恢复、两条带供货、出瓶首帧和 1512 组投炉轨迹。24 至 240 fps 共九档固定帧率下，最后一条带在 72.20 至 75.24 秒建成。36 次中途接管均完成九项建设，最晚 84.60 秒结束。

浏览器 1 倍速自动玩在 73.26 秒完成最后一项建设，75.68 秒进入结束页。第 60 秒暂停，5 秒倒计时后从原进度继续。以上时间按游戏时钟计算。持续按住、按住 20 秒、两次定时接管、微小位移和松手停止均通过。离线版首次到井边投肉、取水期间，镜头目标宽度始终为 1080。

微信开发者工具 780 × 1688 模拟器连续两轮完成九项建设和四场战斗。最后一项分别在 73.41、73.44 秒完成，各项建设时刻两轮最大相差 0.04 秒。首轮完成 24 单，75.8 秒进入结束页，80.8 秒记录自动跳转回调。控制台未见脚本或音频加载报错。此前另测模拟滑动和受击掉肉。

本地估算 3,347,229 字节，距 4 MiB 余 847,075 字节。保留开发测试配置，未上传。真机性能、外放、震动、微信实际跳转及平台包体待验证。
