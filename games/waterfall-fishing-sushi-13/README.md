# BJ-试玩13瀑布捞鱼寿司版-金鱼多捞镜像

[试玩 10](../waterfall-fishing-sushi-10/README.md) 的左右镜像版。一网最多捞 3 条鱼。普通鱼切出 1 盘鱼片，金鱼切出 3 盘。右侧加工台取货，柜台自动加热，每份寿司 20。依次花 200 雇售货员、420 雇渔工、600 铺传送带。

[入口](src/main.js)先启用[场景镜像](../waterfall-fishing-sushi/src/mirror.js)，再加载试玩 10 的入口。沿用该版的数值、资源和烘焙命令。摇杆按屏幕方向移动，顾客气泡跟随镜像后的位置，地块价格和界面文字保持正向。

## 验证与打包

浏览器 3 倍速在 12.8、28.4、48.5 秒解锁，微信开发者工具在 12.5、28.1、48.6 秒解锁。正常包估算 4,028,876 字节，使用试玩 AppID `wxb9606738aa97e9f0`，2026-12-15 上传[开发版 1.0.0](../../docs/tryplay-upload.md)。未测手机真机和扬声器。

在仓库根目录执行，浏览器回归需另开终端运行 `npm run serve`。

```powershell
node tools/build.mjs waterfall-fishing-sushi-13
node tools/flowcheck.mjs waterfall-fishing-sushi-13 --shots=build/waterfall-fishing-sushi-13
node tools/controlcheck.mjs waterfall-fishing-sushi-13
node games/waterfall-fishing-sushi/tools/routecheck.mjs --mirror
node games/waterfall-fishing-sushi/tools/variantcheck.mjs --mirror
node tools/html.mjs waterfall-fishing-sushi-13 "build/waterfall-fishing-sushi-13/BJ-试玩13瀑布捞鱼寿司版-金鱼多捞镜像.html"
```

