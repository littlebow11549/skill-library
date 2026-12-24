# 3D 設計

> 來源兩半，誠實切開：
> **(A) 技術判斷**＝web.dev 動畫效能指南＋MDN CSS/JS 動畫效能＋Josh Comeau 的
> 動畫文章（公開文件/口碑文章，非 skill 檔照搬），只取「CSS 3D vs WebGL 怎麼選、
> 只動 transform/opacity」這類跟框架無關的原則。
> **(B) 本 repo 既有做法**＝`event/shared/unbox-3d/` 這套已經上線的 Three.js 拆包
> 引擎，是 repo 裡「3D 既有優先」要先重用的對象，不是從零造。
> **沒有照搬任何第三方 3D 模板**。

## 一、先分清楚兩種「3D」，不要搞混

| 需求 | 用什麼 | 本 repo 現況 |
|---|---|---|
| 卡片 hover 翻面、傾斜、視差、頁面轉場 | **CSS 3D transform**（`perspective`／`preserve-3d`／`rotateX/Y`／`translateZ`） | 既有，各頁可直接做 |
| 真 3D 場景：環形排列可拖曳、燈光、開蓋動畫、粒子 | **WebGL / Three.js** | **已有** `event/shared/unbox-3d`（拆卡包/盲盒共用引擎） |

判斷法：元素還是「有內容、要能點、要能被輔助科技讀」的 DOM，只是想讓它翻/傾/浮
→ CSS 3D（元素仍是互動 DOM 節點，這是 CSS 3D 最大優勢）。需要真實打光/材質/自由
視角/大量物件 → WebGL。**不確定時先試 CSS 3D**：它在 GPU 上跑、退化乾淨、不需要
建置。

## 二、WebGL/3D 場景：既有優先，先重用 unbox-3d

要做「拆、開、轉、揭曉」這類 3D 互動前，**先看 `event/shared/unbox-3d`**（README 在
同目錄）——它已經把這類活動的 select→ready→loading→opening→reveal 全流程、音效、
i18n、換皮、分享都做好了，新活動原則上只改 `config.js`（type／圖片槽／文案）＋
`theme.css`（色票）＋ `assets/img/`，免建置。**不要為了「做個新 3D」又從零接一套
Three.js**。真的要新場景，照它的既有模式做（下面幾條就是從它抽出來的規則）。

## 三、本 repo 的 3D 鐵則（從 unbox-3d 抽出、新 3D 一律照辦）

1. **3D 顏色一律走 `--ev-3d-*` token**：包裝側面、補光、接地陰影的顏色都讀
   `theme.css` 的 `--ev-3d-accent`／`--ev-3d-ground`／`--ev-3d-item-N`／
   `--ev-3d-shadow`，換主題只換圖/換色票不改程式。**這是第一層 token 鐵則延伸到
   3D**——禁止在 Three.js 材質裡寫死 hex。
2. **WebGL 偵測失敗要乾淨退 2D**：scene.js 先用測試 canvas 確認 `webgl2||webgl`
   在、`WebGLRenderer` 建得起來，建不起來回傳 null，由 app.js 改用 2D 圖片。
   任何新 3D 都要有這個 fallback，不能讓沒 WebGL 的裝置看到空白或 console 報錯。
3. **接地陰影用程式畫**（素材不烤地面陰影），顏色取 `--ev-3d-shadow`——素材換主題
   時陰影才會跟著色票走。
4. **資源要可釋放**：建立的 geometry/material/texture 收進 disposables，離場時
   dispose，避免 iframe 反覆開關漏記憶體。
5. **three.min.js 是用到的子集**，由 `tools/event-3d` 產生——要加新 Three.js 類別
   走那個建置流程重出子集，不要整包塞原版 Three.js 進 repo。

## 四、CSS 3D：給既有頁面加 3D 感（不開 WebGL）

- 容器設 `perspective`（越小越誇張，一般 600–1200px），子元素 `transform-style:
  preserve-3d`，再 `rotateX/Y`、`translateZ` 做翻面/浮起/傾斜。
- **只對 `transform`／`opacity` 做動畫**（第三層、第十層同一條）——不要對
  width/height/top/left 做 3D 動畫，會掉幀。
- `will-change: transform` 只加在真的會動的元素，且動完要拿掉；整頁亂加會吃記憶體
  反而更卡。
- 傾斜類（hover tilt）幅度要克制：第三層已禁「3D tilt 當裝飾亂加」——這裡的界線是
  **有意義的回饋**（卡片被拿起、被翻開）才用，不是每張卡都無故抖動。

## 五、效能與無障礙（3D 最容易漏的兩塊）

- **`prefers-reduced-motion` 必須關掉自轉/自動開場動畫**：unbox 的 scene.js／
  unbox.css 都已處理——任何新 3D 自轉、視差、自動播放的動畫，在 reduced-motion
  下要停成靜態或大幅減弱。這是無障礙硬需求，不是加分項。
- **低階機先測**：WebGL 在舊硬體上 CPU/GPU 負擔可能很重（web.dev/MDPI 都提過），
  真 3D 場景上線前在低階手機量一次幀率，卡就降多邊形數/關陰影/降像素比。
- **離屏暫停**：3D 場景不在視窗內（iframe 捲出畫面/分頁切走）要暫停 render loop，
  不要在背景一直燒 GPU。
- **3D 也要能鍵盤操作**：unbox 的環形選擇有箭頭切換——任何 3D 選擇/互動要有非拖曳
  的鍵盤替代（方向鍵/Tab），接第四層 `aria-patterns.md`。
- 載入 3D 資源期間照第八層/第十層：先骨架/2D 佔位，別讓使用者對著空白等。

## 六、驗收

- 新 3D 是先重用 `unbox-3d` 既有引擎，還是又從零接 Three.js？（後者要有理由）
- 3D 顏色全走 `--ev-3d-*` token，沒有在材質裡寫死 hex？
- 有 WebGL 偵測＋2D fallback？沒 WebGL 的裝置看到的是 2D 不是空白/報錯？
- `prefers-reduced-motion` 下自轉/自動動畫有停？低階機量過幀率？
- CSS 3D 只動 transform/opacity？`will-change` 用完有拿掉？
- 3D 互動有鍵盤替代？離屏有暫停 render？
- 賠率/金額/活動內容逐字保留（3D 再炫也不改內容/數字格式，接第五、十二層）？

## 補充：three.js 官方手冊效能做法

按需渲染、像素比上限、`dispose()` 記憶體估算、合併幾何／instancing 的細節見
`references/inspiration-sources.md` §4。
