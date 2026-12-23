# BJ-试玩11瀑布捞鱼寿司版-回转寿司

从[试玩 05](../waterfall-fishing-sushi/README.md)衍生。在瀑布下捞鱼，上岸交给厨师，拿起切好的鱼片送到右侧烤炉。加热完成后，寿司自动进入回转台。玩家放下最后一盘即可离开，顾客拿到寿司后直接付款。

## 烤炉和回转台

- 生鱼片只能用于加工。开场手持 6 盘鱼片，回转台为空，顾客只点寿司。柜台没有投料框，拿着鱼片走到顾客面前不会扣货或收款。
- 厨师每条鱼切出 1 盘浅盘鱼片。进烤炉旁的寿司圈，每 0.17 秒可放 1 份，共 6 个位置。鱼片离盘、落到烤网上翻面，加热 0.94 秒后变成黑盘寿司。满炉时余货仍留在手里，腾出位置后继续投料。
- 回转台 12 格，3.25 秒转一圈。烤炉把寿司送到最近的空格，抛出时占格，落稳后顾客才能拿。台面没有空格时，寿司留在炉面等待。
- 每位顾客要 4–5 份寿司，每份 40。签收时付款，每捆 10，背上最多显示 36 捆，超出部分照常入账和使用。
- 花 580 雇渔工，运鱼上限从 10 条升至 14 条，运鱼片上限从 12 盘升至 14 盘。花 300 铺传送带，让鱼筐直送厨房。最后花 500 雇售货员，她每批最多取 4 盘鱼片，送至同一烤炉。

## 验证

- 用同一批 6 盘鱼片手动测试。只去旧柜台，保留 6 盘，收入 0。只烤 3 盘再去旧柜台，保留 3 盘，收入 120。全部加热后售完，收入 240。三条路线松手后均能自动通关。
- 整局回归逐盘追踪从上炉到顾客签收的记录，核对回转台、在途货物、售货员投料、收入和支出。3 倍速浏览器回归在 18.3、31.4、46.9 秒解锁，49.3 秒结束，54.3 秒跳转。
- 微信开发者工具正常包在 18.1、30.8、46.6 秒解锁，49.0 秒结束，54.0 秒跳转。无 DOM 包模拟滑动后在 51.1 秒完成最后解锁，58.5 秒跳转。包体估算 4,029,136 字节。未测手机真机和扬声器。

## 工程和复测

[入口](src/main.js)依次导入微信适配、[配置](src/config.js)和 05 的主循环。[回转台](src/carousel.js)用同一条闭合轨迹计算履带、格位和取餐坐标。[烤炉](src/grill.js)和 10 的柜台共用[加热逻辑](../waterfall-fishing-sushi/src/griddle.js)。[鱼片](../waterfall-fishing-sushi/src/fillets.js)取自 05 寿司模型外层鱼肉，成品复用原寿司盒。微信[工程](minigame/)使用试玩 AppID `wx6eb136b99c9b4734`，2026-12-15 上传[开发版 1.0.0](../../docs/tryplay-upload.md)。

基础资源按 [05 的烘焙说明](../waterfall-fishing-sushi/README.md#重新烘焙寿司版)处理。第一条命令从原模型烘焙两款共用的鱼片图标。浏览器回归前另开终端运行 `node tools/serve.mjs`，两项专用回归均检查 10 和 11。

```powershell
node games/waterfall-fishing-sushi/tools/variant-assets.mjs
node tools/build.mjs waterfall-fishing-sushi-10 waterfall-fishing-sushi-11
node tools/flowcheck.mjs waterfall-fishing-sushi-11 --shots=build/waterfall-fishing-sushi-11
node tools/controlcheck.mjs waterfall-fishing-sushi-11
node games/waterfall-fishing-sushi/tools/variantcheck.mjs
node games/waterfall-fishing-sushi/tools/routecheck.mjs
node tools/html.mjs waterfall-fishing-sushi-11
```
