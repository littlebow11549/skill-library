<!-- 來源：使用者 2026-12-09 提供的「10 個提升設計水準的網站」清單。各站性質與授權於 2026-12-09 查證：
     scrolltide.co、60fps.design、21st.dev 首頁文字（curl）；Magic UI LICENSE（GitHub，MIT）；
     ui.aceternity.com/licence（自有授權）；Shadertoy 預設授權取自第三方整理（Godot Shaders 授權頁，
     Shadertoy 自身條款頁有 Cloudflare 驗證，容器內未能親讀）；three.js 官方手冊 manual/pages
     （rendering-on-demand、responsive、cleanup、optimize-lots-of-objects）。 -->

# 外部靈感與元件站：怎麼用、哪些不能直接搬

這些網站能拓寬「看過的好設計」，但本 repo 是**免框架的 HTML／CSS／JS＋Tailwind token**，
而且是**商業博弈站**。所以規則只有一條：**取技法與觀察，不搬程式碼和外觀**；真的要移植
程式碼時，先過授權，再翻成本 repo 寫法。

## 1. 十個站的定位與用法

| 站 | 實際內容（已查證） | 本 repo 怎麼用 | 不能做 |
|---|---|---|---|
| awwwards.com | 得獎網站作品集 | 第二層「記憶點」找參考：挑 2–3 個，寫下**具體技法**（構圖、字級對比、轉場編排） | 整頁照抄版面或品牌外觀 |
| godly.website | 精選創意網站 | 同上 | 同上 |
| 60fps.design | iOS App 動效錄影（約 2,150 段、499 個 App，部分付費） | 觀察**時長、先後順序、哪個元素先動**，寫成數值再套第三／十五層 | 照搬 iOS 專屬手勢；買付費方案（要先問） |
| scrolltide.co | 付費（終身 $299）的捲動電影感模板／提示詞，技術棧 React／Next／Framer Motion／GSAP／Lenis | 只看分類當點子清單 | 購買、貼 React／GSAP 程式碼、用 Lenis 接管捲動 |
| 21st.dev | 12,000+ React 元件市集，**授權逐個元件不同** | 看效果怎麼做 → 翻成 CSS／原生 JS | 沒看該元件授權欄就搬 |
| ui.aceternity.com | React 動態元件；**自有授權**，禁止把原始碼再散布 | 看效果 | 搬程式碼（授權不明確，要搬先問使用者） |
| magicui.design | React＋Tailwind 動態元件，**MIT**（已讀 LICENSE） | 唯一可以參考程式碼的元件庫；移植時保留 MIT 聲明 | 直接貼 React／motion 程式碼 |
| threejs.org | 3D 函式庫與官方手冊 | 補第十三層效能做法（見 §4） | 繞過既有 `unbox-3d` 從零接 |
| shadertoy.com | shader 範例；**未標註者預設 CC BY-NC-SA 3.0（禁止商業使用）** | 只當學習與效果參考 | 把沒有寬鬆授權的 shader 用在本站 |
| lovable.dev | 由文字產生 React 應用程式 | 不適用：會產生框架程式碼，違反「不得含框架殘留」 | 產出的程式碼進 repo |

**移植程式碼的授權流程**：確認授權為 MIT／Apache／BSD 等允許商用者 → 在 commit message
寫來源網址與授權 → 檔案頂端保留授權要求的聲明（純技術註解，不寫歷程）→ 授權不明就不搬、
回報使用者。

## 2. 把 React 效果翻成本 repo 寫法

- framer-motion／motion 動畫 → CSS transition／`@starting-style`／scroll-driven，或 Web
  Animations API（`el.animate()`）。GSAP 時間軸 → 分段 CSS 動畫加 `animation-delay`。
- 寫死的 Tailwind 色（`bg-purple-500`）或 hex → 換成該版本既有 token。
- `useEffect` 監聽 → 原生事件；`IntersectionObserver` 控制離屏暫停。
- 每個效果都要補：`prefers-reduced-motion`、鍵盤／觸控替代、手機效能（360 寬實測）。

## 3. 常見動態元件 → 本 repo 的適用位置與規則

以 Magic UI 元件清單為對照（名稱為原庫名稱）：

| 效果 | 適用位置 | 規則 |
|---|---|---|
| shimmer-button、shiny-button、shine-border、border-beam、animated-shiny-text | 主按鈕、LEGENDARY 獎項框的掃光 | 第十四層「窄亮線」做法；只掃一次或間隔 ≥3 秒；只動 transform；減少動態時關閉 |
| number-ticker | 獎金、剩餘次數跳動 | `font-variant-numeric: tabular-nums` 防寬度抖動；DOM 最終值正確、動畫期間不逐格播報；減少動態時直接顯示 |
| marquee | 活動跑馬燈、得獎名單 | 複製的那份內容加 `aria-hidden`；hover／focus 暫停＋可見暫停鈕（>5 秒規則） |
| confetti、sparkles、meteors、particles、light-rays | 中獎慶祝、環境動態 | 形狀要屬於主題（沙粒、星屑、花瓣），**不用通用彩帶**；粒子上限、離屏暫停、閃爍 ≤3 次／秒；依 CLAUDE.md 鐵則 7 驗肉眼可辨 |
| blur-fade、text-animate、text-reveal、typing-animation | 標題進場 | 優先第十五層原生寫法；**逐字拆分動畫要用 `Intl.Segmenter` 以字形切**，直接依字元切會把泰文母音／聲調符號切開而顯示錯誤；整段要保留完整文字給讀屏 |
| magic-card、glare-hover（游標光暈） | 桌機卡片 hover | 只在 `@media (hover: hover)` 生效，手機不做；光暈用 CSS 變數記錄指標位置 |
| grid／dot／hexagon-pattern、noise-texture | 背景紋樣 | 用主題紋樣取代通用格線（第十六層「紋樣」）；淡、不壓字 |
| bento-grid | 首頁／活動入口 | 套第二層版面構成（尺寸對比），不是每格一樣大 |
| progressive-blur、backdrop 類模糊 | 頂欄、底部操作區 | `backdrop-filter` 在低階手機很耗效能，限一處並量測 |
| text-3d-flip、卡片 3D 傾斜 | 僅活動翻卡／開包 | 一般 UI 仍禁 3D tilt（micro-interactions）；活動 3D 先用 `unbox-3d` |
| aurora-text、animated-gradient-text、neon-gradient-card、rainbow-button | 幾乎不用 | 正是第二層點名的「漸層＋發光」AI 感預設；只有主題真的需要且用既有 token 時才考慮 |
| dock、smooth-cursor、pointer、cool-mode、globe、terminal、safari／iphone 外框 | 不適用 | 手機為主沒有游標；裝置外框屬已禁止的包裝手法 |

## 4. three.js 官方手冊的效能做法（補第十三層）

- **按需渲染**：場景靜止時不要跑 `requestAnimationFrame` 迴圈，只在模型載入完成、相機或
  使用者操作、資料變動時才 render（手冊 rendering-on-demand：持續渲染靜止場景只會耗電）。
  卡包開完停在結果、寶箱待選這類狀態都適用。
- **尺寸與像素比**：canvas 大小交給 CSS，渲染尺寸依顯示尺寸×`devicePixelRatio` 調整
  （手冊 responsive）；手機高像素比時把像素比上限設在 2，避免 3 倍屏把 GPU 拖垮
  （上限值是本 repo 的效能取捨，不是手冊原文）。
- **釋放資源**：three.js 不會自動回收，換模型／關閉 iframe 時對 texture、geometry、
  material 呼叫 `dispose()`；一張 1024×1024 貼圖解壓後約佔 4–6 MB 記憶體（手冊 cleanup）。
- **大量物件**：很多相同小物件（粒子、星星、金幣）合併幾何或用 instancing，減少繪製次數
  （手冊 optimize-lots-of-objects）。

## 5. shader 效果（Shadertoy 類）

- 授權：未標註授權者預設 CC BY-NC-SA 3.0，**禁止商業使用**，本站不得採用；只有作者明確
  標示寬鬆授權（例如 MIT）時才可移植，並保留聲明。
- 效能：全螢幕 fragment shader 在手機很重——用較低解析度的 canvas 再放大、離屏與背景分頁
  暫停、減少動態時改靜態圖、WebGL 不可用時退回圖片（同第十三層 fallback）。
- 自己寫的 shader 色彩也只能來自既有 token（以 uniform 傳入），不寫死顏色。

## 自我檢查

- 這次參考了哪個站？取的是哪個具體技法（寫得出時長、構圖或做法），而不是「做得像它」？
- 有沒有任何 React／GSAP／Lenis／framer-motion 程式碼進 repo？（不得有）
- 移植的程式碼授權允許商用、來源寫進 commit、聲明有保留？shader 不是預設 NC 授權？
- 動態效果有減少動態版本、離屏暫停、手機 360 寬實測？逐字動畫用 `Intl.Segmenter`？
- 慶祝粒子是主題形狀，不是通用彩帶？沒有用上「漸層＋發光」AI 預設？
