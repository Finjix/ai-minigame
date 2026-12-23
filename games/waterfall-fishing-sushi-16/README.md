# BJ-试玩16瀑布捞鱼寿司版-纵向视角

[试玩 05](../waterfall-fishing-sushi/README.md) 的纵向视角版，保持竖屏和原俯角。向上划过栈桥下水，向下回到院子，在左侧加工台取货，再向下到柜台售卖。开场镜头对准院子中线，保留左右两道栅栏。

每盒寿司卖 20，收益直接飞到主角身上。依次花 200 雇渔工、200 铺传送带、400 雇售货员。渔工抓的鱼可以从鱼框取走，传送带和售货员解锁后分别自动交鱼、送餐。

## 资源和验证

[入口](src/main.js)加载[开场取景配置](src/config.js)和 05 的主循环。按[重烘场景说明](../waterfall-fishing-sushi/README.md#重烘-15-和-16-的场景)从 V17 工程生成本版颜色、深度和水流方向。仅修改玩法代码时直接打包即可。

浏览器 3 倍速在 17.0、31.9、48.9 秒解锁，微信开发者工具在 16.9、31.5、47.9 秒解锁。正常包预估 3,844,781 字节，使用试玩 AppID `wx3377e4da27fbda06`，2026-12-15 上传[开发版 1.0.0](../../docs/tryplay-upload.md)。未测手机真机和扬声器。

在仓库根目录运行，浏览器测试前另开终端运行 `npm run serve`。

```powershell
node tools/build.mjs waterfall-fishing-sushi-16
node tools/flowcheck.mjs waterfall-fishing-sushi-16 --shots=build/waterfall-fishing-sushi-16
node tools/flowcheck.mjs waterfall-fishing-sushi-16 --hold
node tools/flowcheck.mjs waterfall-fishing-sushi-16 --hold=20
node tools/controlcheck.mjs waterfall-fishing-sushi-16
node tools/html.mjs waterfall-fishing-sushi-16 "build/waterfall-fishing-sushi-16/BJ-试玩16瀑布捞鱼寿司版-纵向视角.html"
```
