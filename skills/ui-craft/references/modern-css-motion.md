<!-- 來源：GoogleChrome/modern-web-guidance（Apache-2.0，Chrome／Edge／Firefox／MDN 團隊共同維護、
     專給 coding agent 用的現代 Web 指南）的 ui-behaviors/motion、animate-element-entry-exit、
     physics-based-easing 與 visual-design/typography 四份指南。依 Apache-2.0 標示來源；
     內容為節錄改寫（非逐字），程式碼片段改用本 repo token／慣例，並加上與本 repo 鐵則衝突時的覆寫。
     瀏覽器支援版本取自該指南 2026-12 版本，引用前若涉及新功能請再查 MDN／webstatus.dev。 -->

# 現代 CSS 動效與文字排版（取代 JS 的原生做法）

本檔補第三層／第九層沒講到的「瀏覽器已原生支援、不用再寫 JS 或套件」的做法。
**既有優先仍然成立**：版本裡已有能用的 transition／class 就沿用，這裡只在新增或
重寫互動時當作首選實作方式。

## 1. 進場／退場動畫：`@starting-style` ＋ `allow-discrete`

本 repo 的彈窗、抽屜、toast、活動結果面板常見寫法是 JS 先移除 `hidden`、下一幀再加
class 觸發 transition。現代寫法不需要 JS 計時：

```css
.panel {
  opacity: 1;
  translate: 0;
  transition: display, opacity ease-out, translate ease-out;
  transition-duration: 200ms;          /* 時長仍守第三層：彈窗 200–300ms */
  transition-behavior: allow-discrete; /* 必須獨立一行，放進 shorthand 舊瀏覽器會整行丟掉 */
}
@starting-style {                      /* 沒有這段，第一次顯示不會有進場動畫 */
  .panel { opacity: 0; translate: 0 8px; }
}
.panel[hidden] { display: none; opacity: 0; translate: 0 8px; }
```

- `<dialog>`／`[popover]` 這類 top-layer 元素，transition 清單要再加 `overlay`，退場
  期間才會留在最上層。
- `@starting-style` 只管進場；退場是「轉到 hidden 狀態」的 transition。
- 支援：`@starting-style`、`transition-behavior` 已 Baseline（Chrome 117／Firefox 129／
  Safari 17.4–17.5）。**Firefox 不支援 `display` 的離散過渡，而且 `CSS.supports()`
  會誤報 true**；需要可靠退場時，改用 `data-closing` 屬性先跑淡出、等
  `el.getAnimations()` 的 `finished`（加 2s 逾時保護）再設 `hidden`。
- 移除元素前等動畫：`await Promise.race([Promise.allSettled(el.getAnimations().map(a => a.finished)), timeout(2000)])`。
  **reduced-motion 下動畫沒跑時 `transitionend` 不會觸發**，所以要先判斷
  `getAnimations()` 是空陣列就直接繼續，否則流程會卡住（常見 bug：彈窗關不掉）。

## 2. 減少動態：依策略選 media query，不要全域歸零

- 「關掉就不要動畫」→ 把動畫寫在 `@media (prefers-reduced-motion: no-preference)` 裡
  （預設靜態、使用者允許才加動畫）。
- 「只是調參數」（縮短、拿掉位移）→ 正常宣告，在 `@media (prefers-reduced-motion: reduce)`
  覆寫 `translate: none`、縮短時長。
- **禁止**全域 `* { animation-duration: 0.01ms }`：有些動畫瞬切反而更突兀，要逐個處理。
- 保留非空間性的變化（顏色、背景色的 hover／active 回饋）；關掉或軟化位移、縮放、
  旋轉、持續循環動畫。
- 超過 5 秒、與其他內容並存的自動動態（跑馬燈、輪播、背景粒子）**要有可見、可用鍵盤
  操作的暫停鈕**（WCAG 2.2.2）；`prefers-reduced-motion` 不能代替它。暫停／播放切換鈕
  改文字就好，不要再加 `aria-pressed`。
- 任何情況都不得每秒閃爍超過 3 次（WCAG 2.3.1）——中獎閃光、霓虹閃爍特效要量。
- 動畫停住時元素必須落在可見的最終狀態，focus／選取指示仍然看得到。

## 3. 揭示效果與捲動效果

- 幾何揭示／淡出用 `clip-path`、`mask-image`；**它們也會裁掉 focus 外框**，可 focus 的
  元素要把 focus 指示畫在沒被裁的父層。
- 非必要的捲動效果（視差、進場浮現、捲動進度條、縮小的 header）優先用 CSS
  scroll-driven animations（`animation-timeline: view()／scroll()`），不要再掛 JS
  scroll listener。不支援的瀏覽器直接顯示最終狀態即可（`@supports (animation-timeline: view())`
  包起來），不要讓內容停在透明。
- 複雜版面狀態切換（列表↔詳情、tab 內容交換）可用 View Transitions；同樣包在
  reduced-motion 判斷裡，且只當加分，不支援時直接切換。
- 第三層「scroll/shader 類花俏效果要題材站得住腳」的判斷仍然先做，原生 API 只是讓它
  比較便宜，不是加效果的理由。

## 4. 物理感 easing：`linear()` 彈簧——只用在慶祝時刻

`linear()` 已 Baseline（Chrome 113／Firefox 112／Safari 17.2），可以純 CSS 做彈簧／回彈：

```css
.reward-pop {
  transition: scale 400ms ease-out;  /* 先宣告一般 easing 當 fallback */
  transition-timing-function: linear(0, 0.214 14.7%, 0.386 23.7%, 0.598 31.9%, 0.999 44.7%, 0.807 52.6%, 0.762 56%, 0.747 59.4%, 0.758 62.4%, 0.793 65.6%, 0.999 77.4%, 0.961 81.2%, 0.949 84.8%, 0.956 88%, 0.993 95.5%, 1);
}
```

**本 repo 覆寫**：一般 UI（按鈕、tab、彈窗、選單）維持第三層的 <300ms 自訂 ease-out，
**不用彈簧／回彈**（`references/game-ui-art.md` 的動暈規則也禁止 UI 回彈）。彈簧只限
活動的「獎項揭曉、數字跳動、徽章蓋章」這類慶祝時刻，而且：
- 一定要寫 duration（`linear()` 不會自己算時長）。
- 只套在 `scale`／`translate`，**不套在 `opacity`**（超出 0–1 會閃）。
- reduced-motion 時改 `transition: none` 或純淡入。
- 多段彈簧曲線放成共用 CSS variable（例如活動 shared CSS），不要每個元件複製一份。

## 5. 文字排版（Chrome typography 指南，補第五／九層）

- `line-height` 用無單位數字（1.5），不要寫 px，繼承時才會跟字級等比。
- 字級用 rem（尊重使用者根字級）；`vw` 只能放在 `clamp()` 中間項，且 **max ≤ 2.5 × min**，
  瀏覽器放大到 200% 才放得大（WCAG 1.4.4）。端點值仍只能用既有 token 階。
- 有文字的元件（按鈕、badge、tab、卡片）**不設固定 height**，要最小高度用
  `min-block-size`。要撐得住 WCAG 1.4.12 文字間距測試（行高 1.5、段距 2em、字距
  0.12em、詞距 0.16em）——這跟第五層韓文／泰文撐版是同一個檢查。
- 長網址／帳號／交易編號用 `overflow-wrap: anywhere`（或 `break-word`）。
- 內文寬度上限約 60–80 字元寬（`max-width: 60ch`），320px 寬時不得出現橫向捲動
  （WCAG 1.4.10），連續內文避免 `white-space: nowrap`。
- 標題、`<th>` 用 `text-wrap: balance`；長段落用 `text-wrap: pretty`。**有背景／邊框／
  陰影的盒子不要用 balance**（會在盒子尾端留一段空白），也**不要套在 `*`**（有效能成本）。
  中文／泰文斷行行為未經本 repo 實測，套用後要用四語截圖確認。
- 不用 `text-align: justify`（必要時配 `hyphens: auto` 且 `<html lang>` 要正確）；
  不靠全大寫表示強調，用字重或 `<strong>`。

## 自我檢查

- 新寫的進退場有 `@starting-style`、`allow-discrete` 獨立一行、top-layer 加了 `overlay`？
  Firefox 退場有 `data-closing` 方案？reduced-motion 下 `getAnimations()` 空陣列時流程不卡？
- reduced-motion 是逐個處理不是全域歸零？>5 秒的自動動態有暫停鈕？閃爍 ≤3 次／秒？
- 捲動效果是 CSS scroll-driven 並有不支援時的最終狀態？
- 彈簧／回彈只出現在慶祝時刻、沒套在 opacity、有 fallback easing？
- 有文字的元件沒有固定 height？clamp 的 max ≤ 2.5 × min？balance 沒用在有框的盒子上？
