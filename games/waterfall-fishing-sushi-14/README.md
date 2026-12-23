# BJ-试玩14瀑布捞鱼寿司版-回转寿司镜像

[试玩 11](../waterfall-fishing-sushi-11/README.md) 的左右镜像版。开场背 6 盘鱼片。把鱼片送到左侧六格烤炉，加热后的寿司自动上回转台，每份 40。生鱼片不能直接售卖。依次花 580 雇渔工、300 铺传送带、500 雇售货员。

[入口](src/main.js)先启用[场景镜像](../waterfall-fishing-sushi/src/mirror.js)，再加载试玩 11 的入口。沿用该版的数值、资源和烘焙命令。摇杆按屏幕方向移动，顾客气泡跟随镜像后的位置，地块价格和界面文字保持正向。

## 验证与打包

浏览器 3 倍速在 18.4、31.4、46.9 秒解锁，微信开发者工具在 18.1、30.8、46.6 秒解锁。正常包估算 4,029,709 字节，使用试玩 AppID `wxdbf27d97c29fe7dd`，2026-12-15 上传[开发版 1.0.0](../../docs/tryplay-upload.md)。未测手机真机和扬声器。

在仓库根目录执行，浏览器回归需另开终端运行 `npm run serve`。

```powershell
node tools/build.mjs waterfall-fishing-sushi-14
node tools/flowcheck.mjs waterfall-fishing-sushi-14 --shots=build/waterfall-fishing-sushi-14
node tools/controlcheck.mjs waterfall-fishing-sushi-14
node games/waterfall-fishing-sushi/tools/routecheck.mjs --mirror
node games/waterfall-fishing-sushi/tools/variantcheck.mjs --mirror
node tools/html.mjs waterfall-fishing-sushi-14 "build/waterfall-fishing-sushi-14/BJ-试玩14瀑布捞鱼寿司版-回转寿司镜像.html"
```

