# 手機視口、安全區與虛擬鍵盤

> 來源與可信度，2026-12-13 直接抓取原文核實：
> web.dev〈The large, small, and dynamic viewport units〉、Chrome 開發者文件〈Prepare for
> viewport resize behavior changes coming to Chrome on Android〉、WebKit 部落格〈Designing
> Websites for iPhone X〉、MDN `env()`。標「本技能判斷」的是我依這些事實做的選用規則，不是
> 規格；標「推論」的沒有在實機驗證。
> 本 repo 現況為 2026-12-13 的 grep 結果，不是畫面驗收。

## 一、`100vh` 在手機會跑掉：改用 `svh`／`lvh`／`dvh`

事實（web.dev）：手機瀏覽器的網址列等工具列會收合。`vh` 的大小不隨工具列變，所以
`100vh` 的元素在剛載入、工具列展開時會比可見區高、被切到底；捲動後工具列收起才剛好。
三組新單位：`lv*`（工具列收起時的大視口）、`sv*`（工具列展開時的小視口，固定不變）、
`dv*`（動態視口，大小夾在 sv 與 lv 之間、隨工具列即時變）。

選用規則（本技能判斷）：

| 要做的事 | 用 | 原因 |
|---|---|---|
| 舞台／彈窗的**最大高度**、算圖片尺寸 | `svh` | 值固定，載入時不被切、捲動時不抖 |
| 貼齊「此刻可見區」的全屏遮罩、底部固定列的容器 | `dvh` | 會隨工具列重算；內容多的版面可能跟著抖，別拿來算大圖尺寸 |
| 純裝飾背景、不影響操作 | `lvh` | 工具列收起時才剛好鋪滿 |
| 手機上的「全高」 | 不要單用 `100vh` | 載入時會被切 |

寫法：舊瀏覽器不認識新單位時整條宣告會被丟掉，所以先寫 `vh` 再寫 `svh` 當層疊後備：
`max-height: 80vh; max-height: 80svh;`。

**短 iframe（CMS 內嵌活動）要特別小心**：`CLAUDE.md`「短視窗活動場景」規定場景必須保留
**依寬度計算的最小高度**，不得只用視窗高度減固定 UI。所以 `svh` 只能當上限或彈性項，下限
仍由寬度算出（例：`min-height: max(66vw, …)` 之類），在 iframe 裡的 `svh` 指的是 iframe
自己的視窗高度，不是手機螢幕。

repo 現況：舞台尺寸已用 `svh` 當上限、寬度當下限，範例是
`event/20261111_lucky_wheel/assets/css/event.css:230`：
`--ev-wheel-size: min(84vw, 380px, max(calc((100svh - 340px) / 1.32), 66vw))`
（`max(…, 66vw)` 就是依寬度算的下限）。同樣的寫法在 `event/shared/unbox-3d/css/unbox.css:20,155`、
`event/20261118_card_pack/assets/css/theme.css:119`、`event/20261118_blind_box/assets/css/theme.css:107`。
`event/` 底下 CSS 唯一的 `100vh` 是 `20261204_christmas_star/assets/css/theme.css:121` 的
繩長自訂屬性後備值，不是全高版面。新增活動場景照這個既有作法，不要回頭用 `100vh`。

## 二、安全區：`env(safe-area-inset-*)` 要和 `viewport-fit=cover` 成對

事實（WebKit）：`viewport-fit` 預設是 `auto`，Safari 會自動把內容內縮到安全區（避開瀏海、
圓角、Home 指示條），空出來的地方填 `<body>`／`<html>` 的背景色。設成 `viewport-fit=cover`
才會讓頁面排滿整個螢幕；排滿之後內容會被瀏海或底部手勢區蓋住，才需要用
`env(safe-area-inset-top|right|bottom|left)` 補 padding。MDN：這四個值在視口是矩形、
沒有被遮住的區域時為 0。

推論（沒在實機驗證）：沒設 `viewport-fit=cover` 的頁面，Safari 已經自己內縮，`env()` 補的
padding 等於 0，是無害的空操作，但畫面也不是「滿版」。

repo 現況（grep `safe-area-inset`，對照該 HTML 的 viewport meta 有無 `viewport-fit`）：

| 目錄 | 用到 `safe-area-inset` 的 HTML | 其中 meta 有 `viewport-fit` 的 |
|---|---|---|
| v2/site-mobile | 26 | 26 |
| v2/site | 12 | 0 |
| v4/site | 25 | 0 |
| v5/site | 25 | 0 |
| v6/site | 32 | 0 |
| v1.5、v3 site／site-mobile | 0 | 0 |

也就是只有 `v2/site-mobile` 成對。v4／v5／v6 手機底部導覽
（`max-[720px]:pb-[calc(6px_+_env(safe-area-inset-bottom))]`）與客服浮鈕
（`bottom-[calc(64px_+_env(safe-area-inset-bottom))]`）寫了 `env()`，但頁面沒設 cover。
**不要順手把 meta 改成 cover**：它會讓整頁延伸到原本被內縮的區域，底部導覽背景、固定表頭、
橫向模式左右邊都要重驗，是版面決策，要先問使用者。

新增固定在螢幕邊緣的元件時：寫成 `calc(基準 + env(safe-area-inset-bottom, 0px))`，並在
回報裡寫明該頁 meta 有沒有 `viewport-fit=cover`；沒有就不要宣稱「已處理安全區」。

## 三、虛擬鍵盤與固定底部列

事實（Chrome）：Chrome 108 起 Android 版鍵盤彈出時**不再縮小 Layout Viewport**，只縮 Visual
Viewport（預設 `resizes-visual`），行為和 iOS Safari 接近。`position: fixed` 依 Layout
Viewport 定位，所以固定在底部的列會被鍵盤蓋住。viewport meta 可加
`interactive-widget=resizes-content` 讓兩個視口一起縮（Chrome 108 以上；Chrome 文章註明
iOS 版 Chrome 因底層是 WebKit 不支援）。

規則（本技能判斷）：

- 儲值、提款、改密碼這類表單頁，**不要把唯一的送出鈕放在 `position: fixed` 底部**；放在內容流
  末端，或用 `position: sticky; bottom: 0` 並實測鍵盤開著時還按得到。
- 輸入框取得焦點後，若被鍵盤蓋住，用 `scrollIntoView({ block: 'center' })` 把它帶回可見區。
- 聊天視窗輸入列、底部彈出式面板另外單獨測一次鍵盤開啟狀態。
- 手機輸入框字級 ≥ 16px 避免 iOS 聚焦放大（見第九層）。

## 四、驗收

- 視窗：360×640、390×844、短 iframe（高度 < 500）。主按鈕可見、舞台不被切、`svh` 沒有把
  下限壓到比寬度算出的最小高度還小。
- 鍵盤：在有輸入框的頁面聚焦欄位，確認送出鈕仍按得到。
- **模擬器的限制要寫進回報**：Playwright／DevTools 的手機模擬沒有真的網址列伸縮、Home 指示條與
  虛擬鍵盤，這三項只能寫「未實機驗證」，不能用模擬截圖當通過。
