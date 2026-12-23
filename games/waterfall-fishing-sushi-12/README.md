# BJ-试玩12瀑布捞鱼寿司版-镜像

[试玩 05](../waterfall-fishing-sushi/README.md) 的左右镜像版。下水捞鱼，回到右侧加工台交鱼、取寿司盒，再到柜台售卖。每盒 20，依次花 200 雇渔工、200 铺传送带、400 雇售货员。

[入口](src/main.js)先启用[场景镜像](../waterfall-fishing-sushi/src/mirror.js)，再加载试玩 05 的入口。沿用该版的数值、资源和烘焙命令。摇杆按屏幕方向移动，顾客气泡跟随镜像后的位置，地块价格和界面文字保持正向。

## 验证与打包

浏览器 3 倍速在 17.0、31.7、48.4 秒解锁，微信开发者工具在 16.9、29.0、49.1 秒解锁。正常包估算 3,999,495 字节，使用试玩 AppID `wxdfdfabcd34ab679e`，2026-12-15 上传[开发版 1.0.0](../../docs/tryplay-upload.md)。未测手机真机和扬声器。

在仓库根目录执行，浏览器回归需另开终端运行 `npm run serve`。

```powershell
node tools/build.mjs waterfall-fishing-sushi-12
node tools/flowcheck.mjs waterfall-fishing-sushi-12 --shots=build/waterfall-fishing-sushi-12
node tools/controlcheck.mjs waterfall-fishing-sushi-12
node tools/html.mjs waterfall-fishing-sushi-12 "build/waterfall-fishing-sushi-12/BJ-试玩12瀑布捞鱼寿司版-镜像.html"
```

