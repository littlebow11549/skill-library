<!-- 來源：web.dev〈Color themes with Baseline CSS features〉（David A. Herron，2025-12-11）、
     W3C CSS Color 5 Working Draft（contrast-color() 狀態）、
     Evil Martians〈OKLCH in CSS: why we moved from RGB and HSL〉、
     Adrian Roselli〈WCAG3 Contrast as of April 2026〉與 W3C WCAG 3 explainer（APCA 狀態）。
     皆取原則改寫，未照搬。 -->

# 色彩推導：從既有 token 算出狀態色，不寫死新色碼

本 repo 鐵則是「顏色一律用既有 `--color-*` token，不寫死任意色碼」。實務上常卡在
「hover 要深一點、停用要淡一點、選中底色要一個很淡的品牌色」，而版本裡沒有剛好那一階。
過去的做法是回報討論，或偷偷寫一個 hex。這份給第三條路：**從既有 token 用 OKLCH 推導出新階，具名寫回 token 檔**。

## 1. 先查、再推導、最後才討論新增

1. 先查該版本 token 檔（`references/repo-tokens-map.md`）有沒有現成的 hover／active／
   subtle 階——有就直接用。
2. 沒有、而且需要的是**同一個顏色的狀態變化**（變深、變淺、透明度）→ 照下面 §2 推導，
   **定義成具名 token 放在該版本的 token 檔**（`:root` 與每個 skin），不要散落在元件裡；
   推導出的 token 要在回報裡列出來。
3. 需要的是**新的色相**（新的強調色、新的狀態色）→ 不能推導，照舊回報使用者決定。

## 2. 推導方式：OKLCH 計算、寫回 hex token（配合 `systems.md` 文末既有決定）

`references/systems.md` 已定：**OKLCH 只當計算中間工具，寫進 CSS 的 token 維持跟現有變數
一致的 hex 格式，不在本 repo CSS 混用 `oklch()`／relative color 語法**。本檔遵守這個決定：

1. 取既有 token 的 hex，轉成 OKLCH（DevTools 顏色選擇器可直接切 OKLCH，或用 Node／Python
   小算式；一次性計算不進 repo）。
2. 只調 L（變深／變淺，例如 L × 0.88 做 hover、× 0.78 做 active）或 alpha，**H、C 不動**
   （深色主題強調色可另外把 C × 0.8 降彩度，接第十二層）。HSL 的亮度不是人眼亮度，不要在
   HSL 裡調。
3. 轉回 hex（超出 sRGB 色域時以降 C 拉回，不要直接截斷），具名寫進該版本 token 檔；
   **每一套 skin 都要用該 skin 的原色各算一次**，寫在對應的 `[data-skin=…]` 區塊，
   不能只算預設 skin。
4. 回報時列出：來源 token、調整參數、產出的 hex、放在哪個檔案／skin。
5. Tailwind 版本另把新 token 對應進 `src/vN/theme.css`，改完 `npm run build`（CLAUDE.md
   回報規則 7）。

**例外需使用者決定**：若想在 runtime 用 `oklch(from var(--token) …)`／`color-mix()` 讓
skin 換色時狀態色自動重算（少寫很多 token），這會改變上述既有決定，要先問使用者，不能自行
採用。（既有的 `skeleton-loading.md` 範例用 `color-mix(in oklch, currentColor …)` 是唯一
已存在的例外，不要擴大使用。）

## 3. 對比：推導不保證對比合格，一定要量

- 合規基準仍是 **WCAG 2.x**：內文 4.5:1、大字與非文字 UI 元件（框線、圖示、指示點）3:1。
- **APCA 不是現行標準**：WCAG 3 仍是草案，用哪種對比演算法尚未決定（2026 年仍在爭議，
  正式版預估 2028 以後）。可以把 APCA 當補充參考，但驗收、回報一律寫 WCAG 2.x 數字。
- 量的是**實際渲染出來的 sRGB 色**（DevTools 檢查元素看對比，或 Playwright 讀
  computed color 後計算），不是 OKLCH 的 L 值——L 差距大不代表對比夠。
- 推導色疊在半透明或圖片上時，以最不利的那一塊背景量。
- `contrast-color()`（自動挑黑或白字）仍屬草案階段的新功能，不要依賴它產生正式畫面的
  文字色。

## 4. 好看的推導 vs 廉價的推導

- 深色主題的強調色要**降彩度**，不是只調亮度（接第十二層）；`calc(c * 0.8)` 比原彩度
  更不刺眼。
- 兩色漸層中間出現灰濁帶時，用 OKLCH 算出一個中間色標（寫成 hex token）插進去，
  而不是在 CSS 寫 `in oklch` 插值（同 §2 決定）；色標仍只用既有 token 或其推導。
- 不要用推導憑空生出一整組三角色、互補色等新配色——那等於發明新品牌色，違反鐵則。
  色相轉動（`calc(h + 120)`）只適合使用者明確要求做新主題探索時，且結果要給使用者決定。

## 自我檢查

- 新顏色是既有 token、或從既有 token 用 OKLCH 推導、以 hex 具名放在 token 檔？
- 推導只動 L／alpha（深色降 C），不是在 HSL 調？CSS 裡沒有新增 `oklch()`／relative color？
- 每一套 skin 都各自算過並截圖確認？
- 對比用 WCAG 2.x 量過實際渲染色（內文 4.5、UI 3），沒有拿 APCA 或 L 值充當？
