<!-- 來源：GoogleChrome/modern-web-guidance（Apache-2.0）2026-12 npm 版的 ui-components/dialog、
     ui-behaviors/prevent-page-scroll-under-modal-dialog、light-dismiss-a-dialog、ui-components/carousel、
     tabs、persistent-toast-notifications、ui-atoms/viewport-aware-dropdowns、position-aware-tooltips、
     scrollability-affordance-hints。依 Apache-2.0 標示來源；節錄改寫，非逐字，並加入本 repo 覆寫。
     瀏覽器支援取自該版指南，套用前若有疑慮再查 MDN／webstatus.dev。 -->

# 原生元件模式：彈窗、輪播、tab、toast、下拉

**既有優先**：本 repo 各版本已有自寫的彈窗／tab／輪播。**沒被要求就不要把既有元件
改寫成原生版本**（CLAUDE.md 規則 19）。本檔用在：新增元件、或使用者要求修這類元件的
bug（例如彈窗背後頁面會跟著捲、Esc 關不掉、焦點跑掉）時，作為首選修法。

## 1. 彈窗：先分類再選元素

| 情境 | 用什麼 |
|---|---|
| 阻斷式（確認、表單、登入、扣次數確認、結果彈窗） | `<dialog>` ＋ `showModal()`（或 `command="show-modal"`） |
| 開著也能繼續操作頁面的面板 | `<dialog popover>`，要有看得到的關閉鈕 |
| 選單、下拉、提示框、hovercard、toast | 語意元素加 `popover` 屬性，**不是** `<dialog>` |

用 `showModal()` 時瀏覽器已經提供：背景 inert、焦點鎖定、最上層、`::backdrop`、Esc／
返回手勢關閉、關閉後焦點回到觸發鈕。所以：
- **不要**再加 `role="dialog"`、`aria-modal`、手寫 focus trap、手動切 `inert`、Esc 監聽。
- **不要**用 `show()` 或 `open` 屬性開阻斷式彈窗。
- 用 `aria-labelledby` 指向標題；`autofocus` 放主要欄位；**扣次數／刪除這類危險確認，
  `autofocus` 放在安全選項（取消）**。
- 關閉前要做的邏輯掛 `close`／`cancel` 事件，不要掛 click。
- 點背景關閉：`closedby="any"`（Safari 不支援，需用「點擊座標在 dialog 外框之外才
  `close()`」的 fallback）；有未儲存內容用 `closedby="none"` 並給確認路徑。永遠保留
  看得到的關閉鈕。

**背景頁不跟著捲（手機彈窗最常見 bug）**：
```css
dialog:modal { overscroll-behavior: contain; }
dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }
```
- **禁止**在 `html`／`body` 設 `overflow: hidden` 或 `position: fixed` 鎖捲動
  （會讓捲軸消失造成橫向跑版、捲動位置跳回頂端）。
- 這招在 Safari 尚未完整支援，屬漸進增強；不要用 `@supports (overscroll-behavior)` 偵測
  （所有瀏覽器都回 true）。
- 背景 `::backdrop` 顏色用版本既有的遮罩 token，不寫死 rgba。

## 2. 輪播（banner、活動獎品列）

- 底層用原生捲動＋scroll snap：`overflow-x: auto; scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;`，每張 `scroll-snap-align: center`。
- 上一張／下一張用真的 `<button>` 並有可讀名稱（不是沒標籤的箭頭圖）；**活動頁的左右
  方向鍵仍用 CLAUDE.md 規定的共用輔助按鈕美術**，只補語意與名稱。
- 每張投影片 `role="group"`、`aria-roledescription="slide"`、`aria-label="1 / 3"`；
  外層具名 region。捲動停下後用一個隱藏的 `role="status"` 播報目前是第幾張。
- 目前張數的指示點**不能只靠顏色**（加外框、變長或變大）；控制項對比 ≥ 3:1；點擊範圍
  至少 24px（本 repo 觸控規則仍是 44px，取較大者）。
- 上一張按鈕被停用而焦點在它身上時，把焦點移到「下一張」，不要讓焦點消失。
- 自動輪播超過 5 秒要有暫停鈕（見 `modern-css-motion.md` §2）。
- 目前**不要**用 `::scroll-button()`／`::scroll-marker`（支援不足）。

## 3. Tab

- 頁面導覽不要做成 tab 語意（那是連結）。
- tab 用 `<button type="button">`，`aria-selected` 標選中，panel 用 `role="tabpanel"`
  並具名；**不要加 `aria-controls`**（沒有讀屏軟體使用）。
- 初始狀態要寫在 HTML：非選中 panel 先有 `hidden`，選中 tab 先有 `aria-selected="true"`，
  否則 JS 跑完前所有 panel 會一起閃出來（造成 CLS）。
- 選中指示不能只靠顏色，用偽元素的 border 畫底線；**不要用 box-shadow 或背景色當唯一
  指示**（Windows 高對比模式會把它們拿掉）。
- 可用 `hidden="until-found"` 讓瀏覽器頁內搜尋找得到未選中的內容，並用 `beforematch`
  同步選中狀態；此時 panel 本身不要加 padding／邊框／背景，也避免 panel 之間的 `gap`。

## 4. Toast 通知

- 用 `popover="manual"`，所有 toast 都放進同一個具名容器（`role="region" aria-label="通知"`）。
- 一定有可用鍵盤操作的關閉鈕，但**出現時不搶焦點**；使用者關掉正在聚焦的 toast 時，
  焦點移到下一則或回到原處。
- 重要資訊不能只出現在會自動消失的 toast 裡，頁面上要有別的地方查得到（例如紀錄頁）。
- 彈窗開著時**不要**在背景跳 toast，也不要把 toast 放進彈窗裡；等彈窗關了再顯示。
- 播報：支援 `ariaNotify()` 時用它，否則用 `role="status"` live region；只播報可見文字。
- 字放大 200%、320 寬時內容仍完整可見。

## 5. 下拉與提示框

- 下拉內容是一組按鈕時，用 `popover` 包按鈕群，**不要隨手加 `role="menu"`**（那需要
  完整的選單鍵盤行為）。
- 位置跟隨觸發鈕可用 CSS anchor positioning，配 `position-try-fallbacks: flip-block,
  flip-inline` 讓它碰到視窗邊緣自動翻面。Firefox 尚未支援：要嘛條件式載入 polyfill
  （先用 `CSS.supports("anchor-name: --a")` 偵測），要嘛 fallback 成固定在觸發鈕下方
  的簡單定位。新增 polyfill 屬於新增依賴，要先問使用者。
- 提示框箭頭用 `::before`／`::after` 畫，不增加 DOM。

## 6. 可捲動提示（tab 列、獎品列、表格）

- 內容可橫向捲動時要讓人看得出「還有更多」：
  - 一排同類項目（tab、籌碼、輪播）、背景不是純色或沒有邊框 → 用**淡出遮罩**
    （`mask-image`＋scroll-driven animation；兩個 fade 變數要用 `@property` 註冊才會漸變）。
  - 內容要一路清楚到邊緣（長文字、表格、表單）或被固定頭尾夾住 → 用**陰影**
    （捲動容器自己的 `::before`／`::after` sticky，不加額外 DOM）。
- 有 snap 或可聚焦項目時，`scroll-padding-inline` 設成 fade 寬度，避免被選中的項目停在淡出區。

## 自我檢查

- 新彈窗是 `<dialog>`＋`showModal()`？沒有重複手寫 trap／Esc／aria-modal？危險確認的
  autofocus 在「取消」？背景頁不會跟著捲、也沒有動 body overflow？
- 輪播：原生 snap、按鈕有名稱、目前張數不只靠顏色、停用按鈕不吃掉焦點？
- tab：初始狀態寫在 HTML、沒加 aria-controls、選中指示用 border 不是 box-shadow？
- toast：同一個容器、不搶焦點、彈窗開著時延後顯示、重要資訊別處查得到？
- 下拉：沒有亂加 role="menu"、碰邊會翻面、Firefox 有 fallback？
- 可橫捲的列看得出還有更多？
