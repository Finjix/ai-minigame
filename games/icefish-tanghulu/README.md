# 瀑布捕鱼 · 糖葫芦版（BJ-试玩07瀑布捕鱼-糖葫芦版）

改编自源工程 `D:/GOF3D9435_瀑布捕鱼_工程包_1130`（GOF3D9435 旋转锤碎冰捕鱼，糖葫芦版 V7.3，成片 `参考/GOF3D9435_糖葫芦版_V7.3_投放版.mp4`）。
源工程是出片用的 three.js 时间线工程（`web_tg11_hb/`，卡通渲染 + 描边 + GTAO），和瀑布捞鱼不是同一个工程，玩法、模型、代码都是新的；试玩外壳照 `shared/playable/` 和已交付的游戏。

## 玩法（照成片改成可玩）

1. 主角走到营地左边下河，身边弹出一圈锤子转起来（3 把）。顺流漂下来的冰块挨 3 锤就碎（巨冰 10 锤），冻在里面的糖葫芦串飞到背上摞起来（满 10 根）。没砸的冰冲下瀑布。
2. 背着串站到熬糖锅边的地贴上，串一根根飞进锅里蘸糖，蘸好的成品插到草把子上。
3. 站到草把子旁边（圈）把成品拿到背上，走到柜台后的绿框，串越过柜台飞到排队的三个人手里；他们拿齐了欢呼着走回人群，后面的人马上补上来。排队的都拿着了，多出来的串飞给后面人群（人群里一阵「糖葫芦雨」、冒笑脸）。每卖一根，钱砖落在柜台右边。
4. 走过去收钱，钱砖摞在背上，右上角现金跟着涨。
5. 踩地块付钱：**100 锤子 3 → 6 把**（背 16 根）→ **500 锤子 6 → 8 把**（背 24 根，冰更快碎）→ **700 建坝**（13 根木桩从水里一根根冒出来挡住冰，冰都堆在坝前，镜头转过去看）。买完 2.4 秒结束。
6. 人群：两百来人一直在动（站着晃、举手抗议、拿到货欢呼），头上一阵阵冒生气脸；排队的人等货时抗议 / 站着轮着来。

自动玩约 57 秒结束：开局等 1.5 秒，解锁约在 10 / 30 / 54 秒（`PORT=… node tools/flowcheck.mjs icefish-tanghulu`，无头 3 倍速），最后一个地块在 60 秒中间页之前买完。自动玩背的货一旦够买下一个地块就提前回去（`chooseTarget` 的 `enough`），所以有几趟只砸 4–6 根。
数值都在 `src/config.js` 的 `T`：一根成品卖 25（一块钱砖），一个顾客要 4–6 根，冰 16 块、每 0.4 秒补一块、每 6 块一块巨冰。

## 画面怎么来的

- **环境底图**：在源工程页面里（`web_tg11_hb/fullA.html` + 糖葫芦版出片参数 + 实时档 `ss49=0&rc49=0`）用一台远处近正交、俯仰和偏航与成片相机一样的相机（D = 3000）分块渲，走源工程自己的后期（描边、GTAO、泛光、调色）。静止 / 会动按整条时间线每秒摆一遍分（`tools/bake/classify.js`：全程可见、世界矩阵没变过的才算环境；地块和地贴另外单列）。产物 2120 × 2344、64 像素每米，16 位视深（B 通道：河面 128、瀑布水帘 255）。
- **水**：河面细节顺着 +z 流、水帘往下流（两相交替，`world.js`）；离岸、桩子 12 像素以内的水面不流（不然会把桩子的影子「流」成鬼影）。
- **主角**：源工程的 hero94（Tripo 蒙皮网格，原网格 2.2 万面不减；源工程改过的兜帽 / 腰身几何、白毛圈、胡子、背带挂件都在），颜色是源工程材质链（deepBlue 等）在 UV 空间烘的 `hero.jpg`。
- **顾客**：源工程的 cust95（cust94 骨骼上挂的程序零件，顶点色）。动作 idle / walk / cheer / complain 是在源工程里按 `pose()`（含 Q 版腿短、胳膊外张）逐帧采样烘进骨骼轨道的（`tools/bake/chars.js`）。排队的三个人用 3800 面的版本；人群用 1200 面的版本，启动时烘成 26 个姿势帧、每帧一个实例化网格（`src/crowd.js`），人群都朝镜头方向（源工程 `yawTo`），脸露出来。
- **道具**：生串、成品串（源工程 `tghFruitGeo` / `plate()`，顶点色 + Phong 糖衣高光）、锤子（`hammer()`）从源工程页面导出再减面；钱砖照源工程 `billTex` 用画布画。冰块是 UE 冰块网格 `bing.glb` + 简化的半透明冰材质（`ice.png` 四个通道：雾面、边缘、裂纹、白边），挨锤闪白、裂纹一层层出来。
- **描边**：所有会动的东西都有背面外扩描边（`world.js` 的 `outline()`，按位置合并的平滑法线外扩，蒙皮网格的描边壳绑同一副骨架）。灯光照源工程 `core.js`（天光 0.24π、正面补光 0.158π、太阳 0.77π、方位 -24°、高度角 57.5°），材质补边缘光和环境光（源工程 rimMat + ambBoost）。
- **地块、地贴、气泡**：源工程 `st94.js` 的升级牌、交货地贴、柜台绿框、需求气泡里的糖葫芦图标，导出成 PNG 直接用。
- **声音**：源工程自己的音效库（`声音/音效源`，按 `音效对照表.csv` 的起点、截长、淡入淡出、滤波、增益剪），配乐是糖葫芦版进片的 tgA（成片第 0 秒 = 原曲 6.03 秒，取 32 秒循环），结束音沿用已交付游戏的。

没做的：瀑布下面红衣人抢冰、爬梯偷袭那几段剧情（成片里是过场，不是玩家的循环）。瀑布下面红方的木筏（甲板、网框、旗子）按用户要求从底图里去掉了：`env.js` 的剔除区 `CUT`（包围盒整个落在区里的静止网格连同描边壳不画，岸边雪团、浮冰留着）。

## 重新出资源（在仓库根目录跑）

1. 起服务（源工程根目录当静态根，`/repo/node_modules` 借仓库的 GLTFExporter）：`BAKE_GAME=icefish-tanghulu TW_ROOT="D:/GOF3D9435_瀑布捕鱼_工程包_1130" PORT=8772 node tools/serve.mjs`
2. 底图：`node games/icefish-tanghulu/tools/probe.mjs games/icefish-tanghulu/tools/bake/classify.js games/icefish-tanghulu/tools/bake/env.js "--qs=shr=30&ggam=0.92&ggy0=2&ggy1=3"`（约 10 秒）。`ggy0/ggy1` 把源工程调色里「屏幕下半截伽马 0.91」改成整张图统一 0.92：分块渲染时它会在每一块里从上到下渐变一次，块和块之间成了一条色阶（2026-12-01 用户指出下方雪地岩壁的分割线）
3. 人物：`node games/icefish-tanghulu/tools/probe.mjs games/icefish-tanghulu/tools/bake/chars.js`；道具、地贴：`…/tools/bake/props.js`
4. `node games/icefish-tanghulu/tools/assets.mjs`（GLB 减面压缩）、`python -I games/icefish-tanghulu/tools/tex.py`（贴图、底图 jpg、深度量化）、`python -I games/icefish-tanghulu/tools/sfx.py`（音效、配乐）
5. `node tools/build.mjs icefish-tanghulu`

产物在 `build/icefish-tanghulu/bake/`。`probe.mjs` 也能直接在源工程页面里跑一段 JS（`-e "…"`），量坐标、看物体用。

## 开发

浏览器调试：服务起来后打开 `http://localhost:8772/games/icefish-tanghulu/index.html`（`?speed=3` 加速，`?zoom=0.5` 拉近，`?debug=1` 显示状态，`?log=1` 每次换目标打一行 `[tgt]`）。控制台里 `__dbg.paused = true` 定格、`__dbg.look = [x, y, z]` 挪镜头；窗格在后台时加 `?raf=timer`。
微信：开发者工具导入 `games/icefish-tanghulu/minigame/`（测试号 AppID 已写在 `project.config.json`；试玩 AppID 要上传时再按 [tryplay-upload.md](../../docs/tryplay-upload.md) 建，名字 `BJ-试玩07瀑布捕鱼-糖葫芦版`）。
包大小 4,084,414 字节（上限 4,194,304，余量约 110 KB）：再加资源先看底图 jpg 质量和配乐长度。
