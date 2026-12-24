# 複製／分享的成功回饋：結果出來才說「已複製」

> 來源：MDN〈Clipboard: writeText()〉，2026-12-15 讀取。事實：`writeText()` 回傳 Promise，
> **剪貼簿真的更新後才 resolve**；不被允許時 reject `NotAllowedError`；只能在安全環境（HTTPS）使用；
> Baseline widely available（2020 年 3 月起）。其餘規則是本技能判斷。
> repo 現況為 2026-12-15 的 grep，沒有在瀏覽器實測失敗情境。

## 規則

- **成功文字只在 Promise resolve 後顯示。** 同步的 `try { navigator.clipboard.writeText(x) } catch {}`
  抓不到 Promise 的 reject，而且「已複製」會在剪貼簿還沒寫成時就出現。
- **失敗要走備援再誠實說失敗**：`!window.isSecureContext` 或 reject 時，先 `input.select()` 再
  `document.execCommand('copy')`；備援也失敗就顯示「複製失敗，請手動選取」，並讓文字保持選取狀態。
- **回饋要讓螢幕閱讀器聽得到**：只把按鈕文字從「複製」換成「已複製」不會被朗讀；用既有 toast，或在
  按鈕旁放 `role="status"` 的文字區。
- 錢包／收款地址這類「複製錯了會損失金錢」的內容，地址本身要保持完整可見，不要只靠按鈕。

## repo 內已有的正確做法（新程式照它寫）

`event/shared/unbox-3d/js/share.js:66-78`：先檢查 `navigator.clipboard && window.isSecureContext`，
`writeText(url).then(done, fallback)`，備援失敗顯示 `t('share.copyFailed')`。

## repo 現況（要不要修由使用者決定）

`v2`～`v6` 的 `site*/assets/js` 共 **15 處** `clipboard.writeText`（v2 6、v3 3、v4 2、v5 2、v6 2），
**沒有任何一處檢查結果**，成功文字無條件顯示。例：`v6/site/assets/js/site.js:1187`（儲值轉帳資訊複製，
沒有 `.catch`、「已複製」立刻出現）、`site.js:1795-1802`（推薦連結，有 `.catch(fallback)`，但「Copied」
仍無條件顯示）。依 `CLAUDE.md` 回報誠實規則 14，這屬於「可能顯示成功但沒成功」；修正要動 5 個版本、
15 處，且需新增「複製失敗」的四語系文案，是跨版本的行為與文案變更，不要順手改。

## 驗收

- 在 HTTP（非安全環境）或拒絕剪貼簿權限時按複製，畫面是否誠實顯示失敗。
- 成功時剪貼簿內容真的等於畫面上的地址／連結（貼到輸入框比對）。
- 失敗情境沒測到就在回報標「未驗證」。
