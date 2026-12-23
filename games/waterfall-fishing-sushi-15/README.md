# BJ-试玩15瀑布捞鱼寿司版-横向视角

[试玩 05](../waterfall-fishing-sushi/README.md) 的横向视角版，保持竖屏和原俯角。向右划过栈桥下水，向左返回院子，在上方加工台取货，再向左到柜台售卖。开场镜头稍向鱼塘偏移，让主角、栈桥和鱼群同时入镜。

每盒寿司卖 20，收益直接飞到主角身上。依次花 200 雇渔工、200 铺传送带、400 雇售货员。渔工抓的鱼可以从鱼框取走，传送带和售货员解锁后分别自动交鱼、送餐。

## 资源和验证

[入口](src/main.js)加载[开场取景配置](src/config.js)和 05 的主循环。按[重烘场景说明](../waterfall-fishing-sushi/README.md#重烘-15-和-16-的场景)从 V17 工程生成本版颜色、深度和水流方向。仅修改玩法代码时直接打包即可。

浏览器 3 倍速在 16.9、28.9、45.6 秒解锁，微信开发者工具在 16.9、31.7、50.0 秒解锁。正常包预估 3,901,026 字节，使用试玩 AppID `wx25bb34bc647b98c2`，2026-12-15 上传[开发版 1.0.0](../../docs/tryplay-upload.md)。未测手机真机和扬声器。

在仓库根目录运行，浏览器测试前另开终端运行 `npm run serve`。

```powershell
node tools/build.mjs waterfall-fishing-sushi-15
node tools/flowcheck.mjs waterfall-fishing-sushi-15 --shots=build/waterfall-fishing-sushi-15
node tools/flowcheck.mjs waterfall-fishing-sushi-15 --hold
node tools/flowcheck.mjs waterfall-fishing-sushi-15 --hold=20
node tools/controlcheck.mjs waterfall-fishing-sushi-15
node tools/html.mjs waterfall-fishing-sushi-15 "build/waterfall-fishing-sushi-15/BJ-试玩15瀑布捞鱼寿司版-横向视角.html"
```
