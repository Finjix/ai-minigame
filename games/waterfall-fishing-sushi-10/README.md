# BJ-试玩10瀑布捞鱼寿司版-金鱼多捞

从[试玩 05](../waterfall-fishing-sushi/README.md)衍生。划过栈桥下水，用同一张扇形网捞普通鱼和金鱼。上岸交鱼，去砧板旁取鱼片，送进原柜台白框。柜台自动把鱼片加热成寿司，顾客拿到寿司后直接付钱。玩家放下最后一盘就能离开。

## 捞鱼和出餐

- 塘里有 3 条金鱼，桥头 1 条，瀑布下 2 条。它们沿不同路线游动、跃出水面，被捞走后 7 秒回到鱼塘。扇形网半径 3.05 米，每 0.56 秒最多捞 3 条。
- 普通鱼切出 1 盘鱼片，金鱼切出 3 盘，整批有空位才下刀。厨师每 0.32 秒处理一条鱼，出货台最多放 24 盘。
- 柜台有 5 个加热位。主角和售货员优先放在自己面前的空位上。鱼片离盘上炉，落稳后翻面，加热 0.83 秒变成黑盘寿司。顾客换人时，做好的寿司留在柜台等下一位。每人要 4–5 份，每份 20，每捆 10。主角背上最多显示 36 捆，超出仍能入账和支付。
- 花 200 雇售货员，她会往返砧板和柜台送鱼片。花 420 雇渔工，主角运鱼上限从 10 条升至 13 条，运鱼片上限从 12 盘升至 14 盘。最后花 600 铺传送带，鱼筐直送砧板。

## 验证

- 固定 60 帧的手动路线回归中，向侧面浅水划捕到 9 条普通鱼，向桥头前方划捕到 10 条鱼，其中 2 条是金鱼。两条路线均能松手后自动通关。
- 3 倍速浏览器回归在 12.6、28.2、49.1 秒解锁，51.5 秒结束，56.5 秒跳转。测试还核对了金鱼产量、切鱼与加热的先后、售货员出餐、移动收款和支付总额。
- 微信开发者工具正常包在 12.5、30.1、50.6 秒解锁，53.0 秒结束，58.0 秒跳转。无 DOM 包模拟滑动后在 54.1 秒完成最后解锁，61.5 秒跳转。包体估算 4,028,303 字节。未测手机真机和扬声器。

## 工程和复测

[入口](src/main.js)依次导入微信适配、[配置](src/config.js)和 05 的主循环。[金鱼](src/golden.js)沿用 05 的鱼模型和贴图。[柜台](src/counter.js)和 11 的烤炉共用[加热逻辑](../waterfall-fishing-sushi/src/griddle.js)。[鱼片](../waterfall-fishing-sushi/src/fillets.js)取自 05 寿司模型外层的鱼肉，保留原纹理，在浅色托盘上摆三片。微信[工程](minigame/)使用试玩 AppID `wx60fc63b7df1e7843`，2026-12-15 上传[开发版 1.0.0](../../docs/tryplay-upload.md)。

基础资源按 [05 的烘焙说明](../waterfall-fishing-sushi/README.md#重新烘焙寿司版)处理。第一条命令从原模型烘焙两款共用的鱼片图标。浏览器回归前另开终端运行 `node tools/serve.mjs`，两项专用回归均检查 10 和 11。

```powershell
node games/waterfall-fishing-sushi/tools/variant-assets.mjs
node tools/build.mjs waterfall-fishing-sushi-10 waterfall-fishing-sushi-11
node tools/flowcheck.mjs waterfall-fishing-sushi-10 --shots=build/waterfall-fishing-sushi-10
node tools/controlcheck.mjs waterfall-fishing-sushi-10
node games/waterfall-fishing-sushi/tools/variantcheck.mjs
node games/waterfall-fishing-sushi/tools/routecheck.mjs
node tools/html.mjs waterfall-fishing-sushi-10
```
