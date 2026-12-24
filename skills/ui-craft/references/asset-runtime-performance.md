<!-- 來源：GoogleChrome/modern-web-guidance（Apache-2.0）2026-12 npm 版：performance/deliver-optimized-decorative-images、
     resolution-optimized-pseudo-elements、defer-rendering-heavy-content、lazy-load-video-and-audio、
     break-up-long-tasks、identify-inp-causes，visual-design/visually-stable-font-fallbacks，
     ui-atoms/icons，accessibility/respect-os-text-scale。節錄改寫，非逐字；瀏覽器支援取自該版指南。
     本檔補 `perceived-performance.md`（LCP／格式／fetchpriority）沒寫到的部分，不重複。 -->

# 美術素材交付、執行效能與圖示

CLAUDE.md 主題美術鐵則 10 要求「美術交付包含效能」。`perceived-performance.md` 講了首屏圖與格式，
這份補：**CSS 背景美術怎麼給多格式**、**長頁面怎麼省渲染**、**互動卡頓（INP）怎麼查**、**字型換字
不跳版**、**圖示怎麼做才一致**。

## 1. CSS 背景美術：`image-set()` 多格式＋多倍率

本 repo 活動大量用 CSS 背景放框、面板、紋樣。用 `image-set()` 讓瀏覽器自己挑：

```css
.ev-panel {
  background-image: url("images/xx_IMG012_panel.png");          /* 舊瀏覽器 fallback，必須寫在前面 */
  background-image: image-set(
    url("images/xx_IMG012_panel.avif") type("image/avif"),
    url("images/xx_IMG012_panel.webp") type("image/webp"),
    url("images/xx_IMG012_panel.png")  type("image/png")
  );
}
```
- 格式順序**由最省到最不省**（AVIF → WebP → PNG／JPEG）；瀏覽器取第一個支援的。
- 需要高倍率時加 `1x`／`2x` 描述；交付尺寸依實際顯示大小×像素密度，不要只給一張超大圖。
- `::before`／`::after` 的裝飾圖也能用（`content: image-set(...)` 或 `background-image`），
  不用為裝飾多加 DOM。
- **例外**：可能是 LCP 的大圖（活動主視覺、首屏 banner）**不要只放在 CSS 背景**——CSS 裡的圖
  預載掃描器看不到，會拖慢 LCP。改用 `<img>`／`<picture>`，或加 `<link rel="preload" as="image"
  imagesrcset=…>`。
- 新增格式等於新增交付檔：依 `docs/ASSET_STANDARD.md` 命名、登錄 manifest，記錄壓縮前後容量
  （鐵則 10），並在實際顯示尺寸檢查透明邊緣與漸層色帶。

## 2. 長頁面省渲染：`content-visibility`

- 首屏**以下**的大區塊（紀錄列表、規則說明、長獎品清單、頁尾）加 `content-visibility: auto`，
  **一定要配 `contain-intrinsic-size: auto 600px`**（估計高度），否則離屏時高度變 0、捲軸亂跳（CLS）。
- **不要**加在首屏內的元素（反而延遲首屏繪製）。
- 頻繁切換顯示的面板（tab 內容、規則彈層）可用 `content-visibility: hidden` 取代 `display: none`，
  切換更快且保留狀態。
- 頁內搜尋需要找得到的收合內容用 `hidden="until-found"`（第十九層 tab 同一招）。

## 3. 媒體延遲載入

- 首屏以下的 `<video>` 可加 `loading="lazy"`（目前只有 Chrome／Edge 150+ 支援，其他瀏覽器正常
  載入，屬漸進增強；要全面生效改用 `IntersectionObserver`）。
- `<video>` **一定寫整數 width／height**，否則未載入時是 300×150，可能永遠不進可視區而不載入。
- 首屏或 LCP 的影片**不要** lazy。
- 判斷 lazy 媒體載完不要靠 `window` 的 `load` 事件（它不等 lazy 媒體）。
- 活動音效／背景音樂仍照第二十二層：重用 `sound.js`，不要為了 lazy 改成 `<audio>` 元素。

## 4. 互動卡頓（INP）：點了按鈕畫面慢半拍

INP 門檻 ≤ 200ms（`perceived-performance.md`）。活動頁開包、轉盤、結果彈窗這類一次做很多事的
點擊最容易超標。

- **先量再改**：DevTools Performance 錄一次點擊，看延遲落在哪一段——
  - 輸入延遲（點之前主執行緒就在忙：粒子、輪播計時器）；
  - 處理時間（事件處理函式本身太重）；
  - 呈現延遲（之後的樣式／版面計算太大）。
- **長迴圈切段**：一次處理很多資料（產生大量粒子、渲染長紀錄列表）時，每 ~50ms 讓出主執行緒：
  ```js
  const yieldToMain = () =>
    ('scheduler' in window && 'yield' in scheduler) ? scheduler.yield()
                                                    : new Promise(r => setTimeout(r, 0));
  ```
  （`scheduler.yield()` Safari 不支援，必須保留 `setTimeout` fallback。）
- **避免強制同步版面**：在改完 DOM 之後立刻讀 `offsetHeight`／`getBoundingClientRect()`／
  `getComputedStyle()` 會逼瀏覽器馬上重算。先把所有「讀」做完，再一起「寫」。
- **先給回饋**：點擊後第一件事是讓按鈕進入按下／處理中狀態（第十一層 disable 防重複），
  重的工作放到下一幀之後。
- 回報 INP 數字要標明模擬條件（CPU 降速倍率、網速），不是實機保證（鐵則 10）。

## 5. 字型換字不跳版

- 用 web 字型時，字型還沒到之前顯示的備用字型大小不同，換字瞬間文字寬高改變（CLS、按鈕換行）。
- `font-size-adjust: from-font;` 讓備用字型依主字型的 x-height 對齊大小（Baseline 2024：Chrome 127、
  Firefox 118、Safari 17）。不支援時退而用 `@font-face` 的 `size-adjust`／`ascent-override`／
  `descent-override` 調備用字型。
- 驗收：DevTools 暫時封鎖字型檔，比較前後按鈕與標題有沒有換行或位移。四語都要看（泰文、韓文
  的備用字型差異通常最大）。

## 6. 圖示

**先查該版本既有的圖示做法**（sprite、inline SVG、mask），沿用；以下只在新增或修圖示問題時用。

- 怎麼選：
  - 單色、要跟著文字色或 skin 換色 → CSS `mask` ＋ `background-color: currentColor`；
  - 多色圖示 → 背景圖或 `<img>`；
  - 要改圖示內部形狀或做動畫 → inline SVG；
  - 重複使用、只需要換色 → SVG `<use>` 引用 sprite。
  - **不要**用 `<img>`＋CSS `filter` 重新上色（無法準確對到 token 色）。
- 對比：圖示對背景至少 **3:1**，每套 skin（含深色）都要量。
- 對齊與尺寸：
  - 跟文字並排時以大寫字高置中（`vertical-align: calc(0.5cap - 圖示高/2)`），`middle` 通常偏低；
  - 放在 flex 按鈕裡要 `flex: none`，否則長文案（泰文）會把圖示擠到 0；
  - 圖示加 `pointer-events: none`，避免變成點擊目標。
- 高對比模式：用 mask 畫的圖示加 `forced-color-adjust: none`，不然 Windows 高對比模式會讓它消失。
- 只有圖示的按鈕一定要有可讀名稱（`aria-label` 或隱藏文字），名稱也要掛 `data-i18n` 四語。
- 同一組圖示線寬、圓角、視覺重量要一致；圖示畫給 16–24px 的不要放大到 48px 用
  （`techniques.md`「Everything has an intended size」）。
- 活動頁的分享／音效／方向鍵仍是共用輔助按鈕，不在這裡另做。

## 7. 系統字級（新）

- Chrome／Edge 146+ 支援 `<meta name="text-scale" content="scale">`，讓網頁跟著手機系統字級放大；
  加了之後**不得**在 `:root`／`html` 設 `font-size`。本 repo 各版本是否採用屬版面決策，**先問使用者**，
  不自行加。不論加不加，字級用 rem、有文字的元件不設固定高度（第十五層），本來就要撐得住放大。

## 自我檢查

- CSS 背景美術有 `image-set()` 多格式且 fallback 寫在前面？LCP 大圖沒有只放在 CSS 背景？
- 新增的格式檔有登錄 manifest、記錄壓縮前後容量？
- `content-visibility: auto` 只用在首屏以下、都有 `contain-intrinsic-size`？
- 點擊卡頓先用 Performance 錄過、知道慢在哪一段？長迴圈有讓出主執行緒且有 Safari fallback？
- 封鎖 web 字型後，四語的按鈕與標題沒有換行或位移？
- 圖示沒用 filter 上色、對比 ≥3:1、flex 裡有 `flex: none`、只有圖示的按鈕有四語名稱？
