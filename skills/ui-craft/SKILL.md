---
name: ui-craft
description: "在本 repo 新增或修改任何頁面的視覺呈現時使用——排版、間距、顏色、陰影、視覺層級、版面構成/變化性(不對稱分欄/留白集中/鏡子測試)、動效/轉場時長、hover微互動/scroll動效、換膚 skin 色板、無障礙(ARIA/鍵盤操作)、表單設計、多語言排版(韓文/泰文字長撐版面)、投注/交易記錄這類資料表格、新寫錯誤訊息/空狀態/通知文案、loading/骨架載入畫面、響應式斷點與流體字級(clamp/container query/觸控熱區)、感知效能與圖片字型載入(LCP/CLS/首屏圖別lazy)、儲值提款註冊這類金融頁的信任感與安全信號、深色主題深度與博弈視覺語言、3D 設計(CSS 3D 翻面傾斜/Three.js 場景/重用 unbox-3d 引擎/WebGL fallback)、質感提升(grain 顆粒/分層陰影光感/金屬光澤/避免廉價平面感)、v1.5~v3 轉 Tailwind 時挑值怎麼挑，或是被要求「這個畫面看起來很業餘/雜亂/沒重點/廉價/普通/卡頓/每個區塊都長一樣」時的診斷與修正。Triggers include: 'UI 看起來不對', '幫這個頁面/元件做設計', '視覺層級', '視覺排列/版面構成', '變化性不夠/每頁都一樣', '間距/圓角/陰影怎麼抓', '這個組件看起來很普通/AI 感很重', '動效/轉場怎麼做', '互動能力/手勢/hover效果', '無障礙/ARIA/鍵盤操作', '表單怎麼設計/驗證', '多語言版面會不會爆/文字被裁切', '記錄表格/table 怎麼設計', '錯誤訊息/空狀態文案怎麼寫', 'loading/skeleton 載入畫面怎麼做', 'improve this UI', 'visual hierarchy', 'layout composition', 'design tokens', 'diagnose UI', 'motion/transition', 'micro-interaction', 'accessibility', 'form validation', 'i18n layout', 'data table', 'ux writing', 'error message copy', 'skeleton loading', 'loading state', 'responsive', 'fluid typography', 'clamp', 'breakpoint', 'container query', 'touch target', 'performance', 'LCP', 'CLS', 'image loading', 'lazy load', 'font loading', 'fintech trust', 'payment form', 'deposit/withdrawal UX', 'security signal', 'dark theme', 'dark mode depth', 'casino/game UI', '3D', '3D 設計', '3d card/卡片翻面', 'CSS 3D transform', 'three.js/webgl', 'unbox/拆卡包/盲盒 3D', '質感', '質感提升', 'premium/texture', 'grain/noise 顆粒', '金屬光澤/metallic', '看起來很廉價/很平', '設計要有突破/新意', '設計能力迭代', '活動演出時序/連續圖驗收/開包節奏', '看起來有 AI 感要刪什麼', '收錄外部設計技能', '複製按鈕/已複製/clipboard', 'Intl 數字日期格式/泰文佛曆', '焦點框/forced-colors/高對比', '手機視口/100vh/dvh/svh/安全區/safe-area/鍵盤蓋住按鈕', 'CJK 排版/泰文被裁切/text-autospace/word-break', 'WCAG 2.2/拖曳替代/焦點被遮住/autocomplete', '活動音效/背景音樂/自動播放', '進場退場動畫/@starting-style', 'scroll-driven/view transition', '彈簧 easing/linear()', 'reduced motion', 'text-wrap/文字排版', '活動 UI 美術/遊戲 UI', '簽名形狀/視覺語言', '9-slice 框', '稀有度/色盲', 'game UI', 'HUD', '操縱性設計/dark pattern', '誘導使用者/confirmshaming', '負責任博弈/responsible gambling', '視覺動線/F-pattern', 'OKLCH 色階', '彈窗/dialog/背景跟著捲', '輪播/carousel', 'tab', 'toast 通知', '下拉/tooltip', '可橫向捲動提示', 'hover/active 狀態色推導', '對比/APCA', 'awwwards/godly 靈感', '21st.dev/aceternity/magicui 元件', 'shadertoy', 'three.js 效能', '跑馬燈/數字跳動/掃光/慶祝粒子', '元件授權', 'image-set/CSS 背景多格式', 'content-visibility', 'INP/點擊卡頓/long task', '字型換字跳版/font-size-adjust', '圖示/icon/mask'。整合三十六份公開來源（第1~11、36項為公開 Claude skill，部分檔案照搬；第12~35項為 Utopia／Google web.dev／Material／MDN／Smashing／Chrome modern-web-guidance／遊戲 UI 業界文章／CHI 學術論文／deceptive.design／GambleAware 與 BIT 政策研究／CSS Color 4 規格／Evil Martians／Nielsen Norman Group 等公開官方文件、學術研究或口碑實務文，只取通用原則改寫、不照搬檔案、不宣稱授權），並針對本 repo「每個版本已有完整 token 系統、不得發明新任意值」與「內容逐字保留」的鐵則做了覆寫。第14項金融信任感、第15項博弈視覺語言、第21項負責任博弈查無權威統一來源，已標為自身綜合或多來源互相印證；第16項 3D 以本 repo 既有 unbox-3d 引擎為「既有優先」對象。"
---

# UI 製作與視覺突破技能

> 本技能由 cms_system 發展而來。文中的「本 repo」、v1.5～v6、token 名稱與活動路徑指 cms_system；
> 其他專案只取原則，樣式與規定以自己的為準。

**新設計開工第一步**：先查 [共用入口](../../README.md)，用該專案的查表找出這次要讀本技能的哪幾份
參考檔，填好「設計調用紀錄」再動手。不必整份讀完。

## 來源與改編說明

這份技能整合三十六個外部來源，都是上網搜尋找到、口碑良好的公開分享。
**第 1~11 項與第 36 項是公開的 Claude skill（多為 MIT/Apache，部分檔案照搬）；第 12~35 項
是公開的官方文件／方法論／學術研究／口碑實務文（Utopia、Google web.dev、Google
Material、MDN、Smashing Magazine、Chrome modern-web-guidance、遊戲 UI 業界文章、
CHI 學術論文、deceptive.design、GambleAware／BIT 政策研究、CSS Color 4 規格、
Evil Martians、Nielsen Norman Group 等），不是 skill 檔案，只取跟框架無關的通用
原則改寫，沒有照搬檔案，也不宣稱授權（引用公開文件/研究之原則）。第 14 項「金融
信任感」、第 15 項的「博弈視覺語言」半段、第 21 項「負責任博弈」查不到單一權威
來源，已在對應參考檔標明是我自己的綜合或多來源互相印證、非引用定論；第 16 項 3D
以本 repo 既有的 `event/shared/unbox-3d` 引擎為「既有優先」要重用的對象。**

1. **[s0xDk/refactoring-ui-skill](https://github.com/s0xDk/refactoring-ui-skill)**（MIT
   license）——把 Adam Wathan／Steve Schoger《Refactoring UI》濃縮成可執行規則的 Claude
   skill。`references/diagnose.md`、`references/techniques.md`、`references/systems.md`
   三份是從該 repo **原文照搬**（MIT 授權允許），負責「基本功」：層級、間距、對比、
   陰影、診斷既有畫面哪裡不對。
2. **[Ilm-Alan/frontend-design](https://github.com/Ilm-Alan/frontend-design)**——「八個美學
   錨點」skill，核心價值不是它的八組色票（跟本 repo 無關，未照搬），而是它對抗
   generic/「AI 感」設計的**機制**：動手前先講清楚「這次要有的那一個記憶點是什麼」，
   而不是套用最安全、最預設的元件長相。下方「第二層：突破」是**改寫過的版本**，套進
   本 repo 既有品牌調性，不是原文引用。
3. **[Dammyjay93/interface-design](https://github.com/Dammyjay93/interface-design)**（MIT
   license）——`references/craft-polish-motion.md` 節錄自此 repo（MIT 授權允許），補
   前兩個來源完全沒涵蓋的三塊：**動效時長/easing 的具體數值**、**既有優先的元件/樣式
   升級順序**（native → 既有 class/元件 → 手刻是最後手段，呼應 CLAUDE.md 鐵則）、以及
   驗收記憶點用的**四個具體測試**（互換/瞇眼/記憶點/token 測試）。省略了原技能裡
   「自己發明一套新色彩世界」的部分——跟本 repo 顏色鎖定既有 token 的規則衝突，不收。
4. **[rampstackco/claude-skills](https://github.com/rampstackco/claude-skills)**
   `accessibility-audit` skill（MIT license）——`references/aria-patterns.md` 節錄自
   它的 `references/aria-patterns.md`。前三個來源一直說「手刻元件要補齊鍵盤/焦點/ARIA」
   卻從沒講清楚具體該長什麼樣，這份把 tabs/modal/accordion/toggle/disclosure/
   navigation 這幾種本 repo `site.js` 實際會用到的元件，該有哪些 ARIA attribute、
   該有哪些鍵盤行為，寫成可以直接核對的清單。省略了原技能裡「正式 WCAG 合規稽核
   報告」的格式與嚴重度分級——本 repo 驗收走 CLAUDE.md 既有的逐頁標準，不需要另外
   一份報告交付物。
5. **[szilu/ux-designer-skill](https://github.com/szilu/ux-designer-skill)**（MIT
   license）——補表單（label 位置、驗證時機、錯誤訊息怎麼關聯回欄位）跟導覽項目數量
   這兩塊，前四個來源都沒碰：這個 repo 的存款/提款/註冊這類表單、各版本的
   header-auth／mobile-tabbar 導覽都用得上。也補了幾個前面沒提到的生成式介面通病
   （紫色漸層+玻璃擬態當預設、每個區塊都套一樣的卡片+一樣的留白、hover-only 但沒有
   觸控/鍵盤替代）。
6. **[mindrally/skills](https://github.com/mindrally/skills) 的 internationalization-i18n**
   （Apache License 2.0，依授權標示來源＋說明改動如下）——原文以 React/Vue/React
   Native 技術堆疊為主，跟本 repo 完全不符，**沒有照搬程式碼**，只取「文字變長版面
   要撐得住」「文字不要烤進圖片」這幾個跟框架無關的通用原則，重寫成
   `references/i18n-layout.md`，串起本 repo 既有的 `data-i18n` 機制（`cms-scaffold`
   技能文件化過）跟視覺驗收標準之間一直沒人講的那塊：翻譯到位之後，版面撐不撐得住
   韓文/泰文比中文長 20–50% 這件事。RTL 排版鏡像的部分整段省略——本 repo 語言
   （zh/en/ko/th）都是 left-to-right，用不到。
7. **[Criptso/data-table-standard](https://github.com/Criptso/data-table-standard)**
   （MIT license）——原文 25 條規則鎖定「有後端資料庫、每個使用者能自訂欄位並持久化」
   的互動式資料網格（SaaS 後台那種），本 repo 的 `betting-record.html`／
   `deposit-record.html`／`withdrawal-record.html`／`profit-loss.html` 這類頁面雖然
   真的用 `<table>`，但沒有後端、沒有逐使用者持久化設定，所以「新增欄位寫回資料庫」
   「拖曳排序持久化」這類規則整段不收，只取純前端 CSS/結構就能做到的部分（表頭明度
   對比量測、數值欄位右對齊、長內容 3 行截斷+hover、窄螢幕下首欄/操作欄 sticky
   固定），重寫進 `references/data-tables.md`。原文檔案裡「這份檔案每次編輯都自動
   commit/push」的附帶說明是它自己 repo 的 meta 註記，跟本 repo 無關，沒有照搬那個
   行為。
8. **[luukalleman/premium-design-skill](https://github.com/luukalleman/premium-design-skill)**
   （MIT license）——只取它第五條「Composition breaks the grid intentionally」裡跟
   字型/色票無關的純版面構成手法（不對稱分欄、尺寸對比、留白集中、跨界溢出），重寫進
   `references/layout-composition.md`，補的是使用者明確要求「視覺排列/變化性要加強」
   的這塊：前面幾層都在講單一元件/色彩怎麼做對，這份是整頁/整區塊的版面骨架怎麼
   避免每次都長一樣。原技能其餘內容（指定 serif 展示字型、固定的暖黑/暖白/赤陶色
   palette，整套「奢華編輯感」美學）跟本 repo 既有的各版本品牌識別無關，沒有照搬。
9. **[content-designer/ux-writing-skill](https://github.com/content-designer/ux-writing-skill)**
   （MIT license）——前八個來源都是「視覺」craft，完全沒碰「文字內容」craft。這份補
   錯誤訊息/空狀態/成功訊息/通知該怎麼寫的結構模式，重寫進 `references/ux-writing.md`，
   並且**特別畫出一條跟 CLAUDE.md 衝突的界線**：原技能的「編輯既有文案讓它更好」
   這個使用情境，在本 repo 完全不適用——驗收標準明講「內容逐字保留，不做任何順手
   改寫」，這份參考資料只能用在**新寫**的文案，不能拿來「順手優化」既有頁面的既有
   文字。原文「句長/易讀度」的具體英文字數門檻（8 字=100%理解率這類）是針對英文
   算的，中文/韓文/泰文沒有對應算法，只取背後的精簡原則，沒有照搬數字本身。
10. **[FranciscoYuster/skeleton-loading](https://github.com/FranciscoYuster/skeleton-loading)**
    （MIT license）——原文照搬進 `references/skeleton-loading.md`，補的是前九個來源
    都只提過一句「loading 狀態不能省略」、卻從沒給過具體規格的部分：骨架畫面該在
    什麼時候掛載/撤掉（200ms／3s／10s 的升級門檻）、shimmer 動畫該怎麼做（單一
    方向、單一時間軸，不是每個方塊各自跑）、什麼情況該用骨架而不是 spinner 或
    樂觀更新。CSS 範例原文用 `color-mix(in oklch, currentColor ...)` 取代寫死
    色碼，本來就不需要新增色票，只把 `border-radius` 的寫死 px 值換成本版本既有
    token。
11. **[nutlope/hallmark](https://github.com/nutlope/hallmark)**（MIT license）與
    **[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)**（MIT
    license）——使用者直接貼了這兩個連結要求分析。兩者核心機制（從一句 brief
    產生全新網站的 50 種主題 catalog、`deal.mjs`／`theme.mjs` 隨機配方腳本、自動
    抓圖庫照片、瀏覽器 render 檢查腳本、跨次建置的 `history.json`）是設計給「從零
    生出全新網站」用的，跟本 repo「維護/遷移已經定案的多版本既有頁面」是兩回事，
    整套機制沒有照搬，只取兩者互相印證、跟框架/建置工具無關的部分重寫進
    `references/micro-interactions.md`：hover/進場動效的具體數值（卡片 hover 2px、
    圖片 hover 縮放 1.02–1.03、禁止 3D tilt/走馬燈/定時 tab）、**哪種題材才適合放
    scroll/shader 這類花俏效果的判斷依據**（taste-skill 把電玩/金融科技列為可以用
    的分類——本 repo 的博弈+儲值/提款內容剛好落在這個分類裡，這點直接拿來佐證
    使用者要求的「互動能力加強」方向在這個 repo 是站得住腳的）、兩個避免橫向捲動/
    版面被圖片或長字串撐壞的 CSS 技巧、「鏡子測試」這個更具體的變化性自我測試法、
    以及幾個補充的生成式介面通病（箭頭黏在連結文字後面、手繪瀏覽器外框包裝截圖）。
    hallmark 的 hero 文案字數建議（≤7 字標題這類）一樣只適用新寫文案，跟第七層
    同一條界線。
12. **[Utopia](https://utopia.fyi)（Trys Mudford／James Gilyead 的公開方法論）
    ＋ [web.dev fluid typography](https://web.dev/articles/baseline-in-action-fluid-type)**
    ——不是 skill 檔，只取「斷點管版面重排、clamp 管尺寸連續縮放」「clamp 中間項
    要混 rem 才不會踩死縮放無障礙」這類跟框架無關的通用原則，重寫進
    `references/responsive-fluid.md`，補第五層只碰「文字變長」、卻從沒講過的
    斷點策略/流體字級/container query/觸控人體工學。clamp 端點值仍受第一層 token
    鐵則約束，不新增任意 px。本 repo `site/`／`site-mobile/` 雙版本用得到。
13. **[Google web.dev Core Web Vitals](https://web.dev/articles/vitals)**（公開
    官方文件）——不是 skill 檔，`references/perceived-performance.md` 的門檻數值
    （LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1，真實使用者第 75 百分位）已於該頁親自
    核實。補前面只提過一句「loading 不能省」「CLS 要 0」、卻沒給圖片/字型載入
    具體做法的部分：首屏主圖別 lazy、`<img>` 要寫 width/height、`font-display:
    swap` ＋ preload。本 repo event 頁/吉祥物素材/大量美術圖吃得到。
14. **金融介面信任感（無權威來源，誠實標示）**——搜到的多是實務部落格/廠商內容
    （uxdesign.cc、[phenomenonstudio](https://phenomenonstudio.com/article/fintech-ux-design-patterns-that-build-trust-and-credibility/)、sennalabs 等），
    背後共通原則可對照 Nielsen Norman 一向的「錯誤預防＋即時回饋」。
    `references/trust-fintech.md` 只收多來源互相印證、且不牴觸本 repo 鐵則的原則
    （送出前 review、金額回顯、新帳號雙重確認、狀態即時、送出鍵請求中 disable），
    廠商單方面宣稱的轉換率數字一律不收（查不到原始研究）。**特別畫紅線：禁止為了
    「看起來安全」擺任何無真實憑證支撐的安全標章**（跟第二層「禁止編造/冒充」同一
    條，也是本環境系統規則明訂）。
15. **[Google Material Design 深色主題](https://m2.material.io/design/color/dark-theme)**
    （公開官方文件）＋**博弈/電玩視覺語言（無權威來源）**——`references/dark-casino.md`
    誠實切成兩半：(A) 深色主題取 Material 跟框架無關的原則（底色深灰非純黑、分層靠
    越上層越亮而非陰影、強調色去飽和避免視覺震動），接回本 repo 各深色 skin 既有
    token；(B) 博弈視覺語言搜不到任何權威公開來源，整段標明是**我自己的綜合**
    （一般視覺原則＋既有 skin 做法），當可被推翻的建議，不是引用定論。金屬/光感一律
    用既有金色色階疊階做，不新增寫死色碼；賠率/金額/條款逐字保留。
16. **3D 設計（[web.dev 動畫效能](https://web.dev/articles/animations-and-performance)
    ＋[MDN CSS/JS 動畫效能](https://developer.mozilla.org/en-US/docs/Web/Performance/CSS_JavaScript_animation_performance)
    ＋本 repo 既有引擎）**——不是 skill 檔，`references/three-d.md` 的技術判斷取公開
    文件「CSS 3D vs WebGL 怎麼選、只動 transform/opacity」等跟框架無關的原則；更重要
    的一半是把本 repo **已上線的** Three.js 拆包引擎 `event/shared/unbox-3d/` 抽成
    「3D 既有優先」要先重用的對象與鐵則（3D 顏色走 `--ev-3d-*` token、WebGL 偵測失敗
    退 2D、程式畫接地陰影、資源可釋放、reduced-motion 關自轉、3D 要有鍵盤替代）。
    沒有照搬任何第三方 3D 模板。
17. **質感/texture（Smashing Magazine textures 系列＋SitePoint＋Web Designer Depot
    的口碑實務原則）**——不是 skill 檔，`references/texture-depth.md` 取「grain 要很淡
    且在最上層、可讀性第一、noise 平衡 chaos 與 order」等共通原則；搜到的 Framer/stock
    市集「premium 元件」是廣告，其高級感宣稱不收。grain/漸層/光感/金屬質感的做法全部
    接回本 repo 既有 `--color-*`／金色色階 token（延伸明度，不寫死新 hex），且特別重申
    第二層紅線：質感不是靠套「紫/靛漸層＋玻璃＋發光」那組 AI fallback，是用該版本既有
    品牌色做出別人沒做過的層次。
18. **[GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance)**
    （Apache-2.0，Chrome／Edge／Firefox／MDN 團隊共同維護、專給 coding agent 的現代 Web
    指南）——取 `ui-behaviors/motion`、`animate-element-entry-exit`、`physics-based-easing`
    與 `visual-design/typography` 四份，節錄改寫進 `references/modern-css-motion.md`：
    `@starting-style`＋`allow-discrete` 取代 JS 計時的進退場、Firefox 離散過渡的誤報陷阱、
    reduced-motion 依策略逐個處理（禁全域歸零）、>5 秒自動動態要有暫停鈕、CSS
    scroll-driven 取代 scroll listener、`linear()` 彈簧、文字元件不設固定高度與
    `text-wrap` 用法。**覆寫**：彈簧只限活動慶祝時刻，一般 UI 仍守第三層 <300ms ease-out。
19. **遊戲 UI 美術（[omer-metin game-ui-design skill](https://github.com/omer-metin/skills-for-antigravity)
    ＋[Game Developer：Beastieball UI 視覺語言](https://gamedeveloper.com/art/deep-dive-developing-a-clear-and-consistent-visual-language-in-the-ui-of-beastieball)
    ＋[popey game-art skill](https://tessl.io/registry/skills/github/popey/claude-code-skills/game-art)）**
    ——前者授權未確認、後兩者為文章／原則，皆只取原則改寫進 `references/game-ui-art.md`，
    不照搬檔案。補 CLAUDE.md「主題美術鐵則」一直缺的**具體做法**：簽名形狀＋材質光源＋
    紋樣＋索引色票四項先定、9-slice 框角飾不拉扯、文字壓美術要描邊／銳利陰影／底板、
    稀有度靠框的繁複度不只靠顏色、UI 禁回彈旋轉震動。主機遊戲專屬內容（電視安全區、
    手把按鍵提示）不收；與 CLAUDE.md 共用輔助按鈕規則衝突處以 CLAUDE.md 為準。
20. **Gray et al. 2018 CHI 論文《The Dark (Patterns) Side of UX Design》＋
    [deceptive.design](https://www.deceptive.design)（Harry Brignull 公開整理的
    案例網站）**——不是 skill 檔，`references/dark-patterns.md` 只取論文的五大類
    分類邏輯（Nagging／Obstruction／Sneaking／Interface Interference／Forced
    Action）改寫成本 repo 博弈＋金融頁面會遇到的具體檢查項，不照搬論文全文、不
    宣稱引用其研究數據。本質是把 CLAUDE.md 既有散落的「禁止編造／禁止冒充」紅線
    系統化成可逐一核對的五類清單，不是新規則。
21. **GambleAware 委託 Bournemouth University 的政策研究＋英國 Behavioural
    Insights Team（BIT）博弈網站使用者稽核報告**——查無單一權威標準，
    `references/responsible-play.md` 誠實標示為多份公開政策研究報告互相印證的
    方向，不是法遵文件。只收安全博弈工具可見度、訊息語氣、數字真實性這幾項不
    牴觸本 repo 鐵則、且多來源互相印證的原則；功能本身存不存在仍是業務決策，
    不代表要自己生造相關功能。
22. **[CSS Color Module 4](https://www.w3.org/TR/css-color-4/)（W3C 公開規格，
    `oklch()` 已是標準且主流瀏覽器支援）＋ [Evil Martians OKLCH 系列文章]
    (https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)**——不是
    skill 檔，補在 `references/systems.md` 文末，只取「用 OKLCH 的感知均勻 L 軸
    取代 HSL 需要手動色相旋轉補償」這個計算方法上的改進，最終仍轉換回本 repo
    既有的 hex token 格式寫入，不在 CSS 裡混用 `oklch()` 語法，也不因此放寬
    「不自己發明新色」的鐵則——只是算色階的中間工具換成感知更均勻的色彩空間。
23. **[Nielsen Norman Group — F-Shaped Pattern of Reading on the Web]
    (https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)**
    （公開官方研究文章）——不是 skill 檔，給第一層「Hierarchy 是最重要的技巧」
    這句原本沒有來源佐證的斷言補上眼動追蹤研究依據：使用者在沒有強烈視覺訊號
    時預設是 F 型掃視、不會逐字讀完整頁，所以關鍵資訊要靠層級訊號往前頂，不能
    指望使用者讀到頁面下方才看到。

24. **原生元件模式（[GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance)
    2026-12 npm 版，Apache-2.0）**——取 `dialog`、`prevent-page-scroll-under-modal-dialog`、
    `light-dismiss-a-dialog`、`carousel`、`tabs`、`persistent-toast-notifications`、
    `viewport-aware-dropdowns`、`position-aware-tooltips`、`scrollability-affordance-hints`
    節錄改寫進 `references/native-components.md`：`<dialog>`＋`showModal()` 免手寫焦點鎖定、
    不動 body overflow 的防背景捲動、輪播 snap 與播報、tab 初始狀態寫進 HTML、toast 不搶焦點。
    **覆寫**：既有元件沒被要求不改寫；活動方向鍵仍用共用輔助按鈕美術；新增 polyfill 要先問。
25. **狀態色推導與對比現況（[web.dev Color themes with Baseline CSS features](https://web.dev/articles/baseline-in-action-color-theme)
    ＋[Adrian Roselli：WCAG3 Contrast as of April 2026](https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html)
    ＋[W3C WCAG 3 explainer](https://www.w3.org/TR/2026/DNOTE-wcag-3.0-explainer-20260910/)）**——
    `references/color-derivation.md` 延伸第 22 項的 OKLCH 計算法到 hover／active／淡底色：
    從既有 token 只調 L／alpha、轉回 hex 具名寫進每套 skin；**遵守 `systems.md` 既有決定，
    不在 CSS 混用 `oklch()`／relative color**（要改成 runtime 推導須使用者決定）。對比合規
    仍以 WCAG 2.x 量實際渲染色，APCA 只當參考（WCAG 3 演算法 2026 年仍未定）。
26. **使用者提供的 10 個設計資源站（awwwards、godly、60fps.design、scrolltide、21st.dev、
    Aceternity UI、Magic UI、three.js、Shadertoy、Lovable）**——2026-12-09 逐站查證性質與
    授權後寫進 `references/inspiration-sources.md`：靈感站只取具體技法、不抄外觀；React 元件
    庫只翻譯效果、不搬程式碼（Magic UI 為 MIT 可參考程式碼，Aceternity 自有授權、21st.dev
    逐元件授權、Shadertoy 預設 CC BY-NC-SA 禁商用）；Magic UI 常見動態元件對照本 repo
    適用位置與限制；three.js 官方手冊的按需渲染、像素比、dispose、合併幾何補進第十三層；
    Lovable 與 scrolltide 會產生框架程式碼，不適用。
27. **[Awwwards — Evaluation system]（awwwards.com/about-evaluation）**——不是 skill 檔，
    只取評審面向當**自我檢查的觀點**：設計、可用性、創意、內容四個面向，而且「可用性」
    與「內容」各自獨立、不能被視覺吸走。**只經搜尋結果摘要轉述，直接抓取官方頁失敗
    （連線被重置），權重數字未核實，本技能一律不引用百分比**；也**不拿來替自己打分**
    （`CLAUDE.md` 禁止用主觀分數取代驗收）。與第 26 項不衝突：第 26 項把 awwwards 當
    靈感站取技法，這項只取「四面向」提問。用法見「驗收時的自我檢查」的四面向檢視條。
28. **手機視口與安全區（[web.dev：The large, small, and dynamic viewport units](https://web.dev/blog/viewport-units)
    ＋[Chrome：Prepare for viewport resize behavior changes](https://developer.chrome.com/blog/viewport-resize-behavior)
    ＋[WebKit：Designing Websites for iPhone X](https://webkit.org/blog/7929/designing-websites-for-iphone-x/)
    ＋[MDN：env()](https://developer.mozilla.org/en-US/docs/Web/CSS/env)）**——2026-12-13 直接抓取原文核實。
    `references/mobile-viewport.md`：`svh`／`lvh`／`dvh` 選用、`env(safe-area-inset-*)` 與
    `viewport-fit=cover` 成對、虛擬鍵盤與固定底部列。選用規則是我的判斷，已在檔內標明。
29. **CJK／泰文排版 CSS（[Chrome：four new international features in CSS](https://developer.chrome.com/blog/css-i18n-features)
    ＋MDN 的 `text-autospace`／`text-spacing-trim`／`word-break` 頁面）**——Chrome 文章是 2023 年的，
    支援狀態已過時，只取概念；狀態以 2026-12-13 的 MDN 為準。泰文行高 ≥ 1.6 是論壇與 Mozilla bug
    的經驗值、不是規格，檔內已標明。內容在 `references/i18n-layout.md` 末段。
30. **[W3C：What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)**——
    2026-12-13 直接讀取。`references/aria-patterns.md` 末段整理 2.5.7、2.4.11、2.5.8、3.3.8、
    3.3.7、3.2.6 六條對本 repo 的檢查方式；這是要求摘要，不是合規認證。
31. **活動音效與自動播放（[W3C：Understanding SC 1.4.2 Audio Control](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html)
    ＋[MDN：Autoplay guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)）**——
    2026-12-13 直接讀取。`references/game-ui-art.md` 末段：repo 的 `sound.js` 已涵蓋瀏覽器規則，
    新活動重用它，並要有首屏可見的音效開關。

32. **素材交付與執行效能（[GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance)
    2026-12 npm 版，Apache-2.0）**——取 `deliver-optimized-decorative-images`、
    `resolution-optimized-pseudo-elements`、`defer-rendering-heavy-content`、`lazy-load-video-and-audio`、
    `break-up-long-tasks`、`identify-inp-causes`、`visually-stable-font-fallbacks`、`ui-atoms/icons`、
    `respect-os-text-scale` 節錄改寫進 `references/asset-runtime-performance.md`，把 CLAUDE.md 鐵則 10
    「美術交付包含效能」落成具體做法：CSS 背景美術 `image-set()` 多格式、首屏以下 `content-visibility`、
    INP 分段量測與讓出主執行緒、`font-size-adjust` 防換字跳版、圖示技術選擇與對齊。**覆寫**：各版本既有
    圖示做法先沿用；`text-scale` meta 屬版面決策要先問。
33. **[MDN：Clipboard.writeText()](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText)**——
    2026-12-15 直接讀取。`references/clipboard-feedback.md`：成功文字只在 Promise resolve 後顯示、
    失敗走備援並誠實說失敗；以 `event/shared/unbox-3d/js/share.js` 為範本，並記錄 v2～v6 共 15 處
    複製按鈕都不檢查結果。
34. **[MDN：Intl.NumberFormat()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat)
    ＋本容器 Node 實跑 `Intl.DateTimeFormat`**——`references/i18n-layout.md` 末段：新程式明確傳站台語系；
    泰文日期預設為佛曆（實跑 2569）。只管新寫程式，既有格式照「不順手改」。
35. **MDN：[`:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible)、
    [`forced-colors`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)、
    [`prefers-contrast`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast)**——
    2026-12-15 直接讀取。`references/aria-patterns.md` 末段：有 `outline: 0` 就要有替代焦點樣式、
    強制色彩模式下陰影會被取消。repo 現況：v4／v5／v6 的 `.listing-search input` 沒有可見焦點樣式。

36. **[MengTo/Skills](https://github.com/MengTo/Skills)**（MIT license，Copyright (c) 2026 Meng To，
    提交 `e822e1e`）——2026-12-24 直接讀原始檔。全庫 310 份、12 類，讀了 48 份（多數讀重點），**取方法不搬特效**：
    `references/evidence-method.md` 收先寫看得到的目標、拿掉測試、一次改一個原因、步進時鐘拍連續格、
    演出事件表、獨立複核與技能寫法。拍攝配方在本 repo 卡包活動實跑過。**覆寫**：原作的 0～10 分評審
    改成只寫「哪一格、什麼問題」；React／GSAP／付費生圖服務不採用。

## 第一層：基本功（不能先跳過）——覆寫原技能的「自建 scale」前提

原技能假設你在空白專案「從零定義」spacing/color/shadow scale。這個 repo 不是空白專案：
每個版本（v1.5~v6）都已經有自己完整的 token 系統：

- `vN/site/assets/css/main.css`（及 `v3` 的 `design-system/tokens.css`）裡的 `:root`
  CSS variable：`--color-*`、`--radius-*`、間距、陰影等。
- `vN/site/assets/css/skins/*.css`：同一版本的多套換膚色板，覆寫 `:root[data-skin=...]`。
- v4~v6 另有 `src/vN/theme.css`：`@theme static` 把 Tailwind `--color-*` token 對應回
  上面那組 raw token，`vN/tailwind/`（未來 v1.5~v3 轉換後也會有）比照辦理。

**所以以下規則只借「怎麼做視覺判斷」的方法論，不借「怎麼定義新 scale」**：

> 任何要挑顏色/間距/圓角/陰影數值的情境，一律先查當前版本既有 token 有沒有能用的
> （各版本實際檔案路徑見 `references/repo-tokens-map.md`，`grep` 該檔案的
> `:root`／`@theme` 區塊），找不到才回報使用者討論要不要新增 token，**不自己發明新
> hex/px 任意值**。這跟 CLAUDE.md 鐵則「CSS 復用優先」是同一件事，只是延伸到
> 「視覺判斷」層面而非單純 class 複用。

診斷/改善既有畫面時（"這裡看起來很業餘/雜亂/沒重點"）→ 先讀 `references/diagnose.md`
症狀對照表，逐一核對再動手，不要憑感覺亂調。

**層級（Hierarchy）是最重要的技巧**：不要只靠字級做層級——字級一大一小,大的太大、
小的太小。用**字重＋顏色**做主次區分，字級盡量落在既有 type scale 的中段。三種文字
顏色封頂：主要內容（深色 token）／次要內容（中灰 token）／輔助內容（淺灰 token，僅限
footnote/版權這類，正文絕不用最淺那階）。

**為什麼層級順序比字級大小更重要**（Nielsen Norman Group 多年眼動追蹤研究佐證，
見第 23 項來源）：使用者在沒有強烈視覺訊號引導時，預設行為是 F 型掃視——只精讀
最上面幾行，接著掃過中段，剩下的用視線往下滑過去，不是逐字讀完整頁。這不是
使用者偷懶，是「沒訊號時的最低努力路徑」。所以越關鍵的資訊（手續費、錯誤訊息的
下一步、安全博弈連結）越要靠層級訊號往前頂、不能指望放在頁面下方還會被讀到；
反過來說，不需要每個使用者都看到的次要資訊，刻意往下放也是一種合理的層級決策，
不是什麼都要塞進第一眼視野。

**Hard rules（違反會直接看得出來哪裡壞掉，照抄自來源，數值/邏輯不因翻譯打折）**：
1. 彩色背景上絕不用灰字或降低透明度的白字——灰在白底上是「降低對比」，灰在彩色底上
   是「看起來髒」。要嘛在該版本 token 裡找同色相但飽和度/明度不同的既有變體，真的沒有
   才跟使用者討論。
2. 不用 `%` 寬度做本來就不該縮放的元素（側欄固定寬、主區域 flex）。
3. 不同尺寸的視覺元素跨斷點不能等比例縮放——大的要縮得比小的快。
4. 群組**之間**的間距永遠要大於群組**內部**的間距，否則會出現「這個標籤到底屬於哪個
   欄位」「這段文字算誰的內文」的歸屬歧義——這是功能性 bug，不只是不好看。
5. 不能只用顏色當唯一區分信號（圖表、狀態）——一定要搭圖示/形狀/文字線索，色弱使用者
   靠亮度分層辨識，靠色相不可靠。
6. 對比最低標準：一般文字 4.5:1；「大字」（24px 以上 regular 或 18.66px 以上 bold）
   才適用 3:1，18px regular **不算**大字。非文字的功能性邊框（input 外框、checkbox
   邊）也要 3:1，純裝飾用的分隔線不用。
7. icon 不要遠離原始設計尺寸硬縮放（16–24px 畫的 icon 放大到 48px 會很粗糙），要放大
   就包在一個色塊/圓形容器裡達到視覺尺寸，而不是暴力縮放 icon 本身。

需要處理陰影/深度模擬、圖片相關技巧（文字疊圖片、使用者上傳圖裁切、baseline 對齊、
字距）→ 讀 `references/techniques.md`。

需要新增/調整換膚 skin 色板（同一版本要新增一組 `data-skin`）才需要
`references/systems.md`（色相沿用該版本既有品牌色相去延伸出新色階，不是重新發明一套
完全無關的配色邏輯；對比公式、深色模式的「不要機械式反轉 ramp」規則都在裡面）。

**刻任何互動元件/樣式前，先看 `references/craft-polish-motion.md` 的「既有優先」
升級順序**：native HTML → 本版本既有共用 class/元件 → 手刻是最後手段，且手刻要補齊
完整鍵盤/焦點/ARIA 行為，不能只有外觀。這是 CLAUDE.md「CSS 復用優先」鐵則的具體
落地步驟。

## 第二層：突破——不要交出「安全但普通」的設計

使用者明確要求「設計能力要有新突破、要置入新元素」時，光是把基本功做對（層級正確、
間距不歧義、對比達標）只是**及格線**，不是目標。及格線之上要做到：

1. **動手前先講一句話，講清楚這次的「記憶點」是什麼**。不是「這個 hero 區塊要好看」，
   而是具體到「用一個 XX 手法讓這個區塊跟同版本其他頁不一樣」——例如：用
   `techniques.md` 的 overlap（負 margin 讓卡片跨兩個背景區塊）取代平鋪；用兩階陰影
   （cast + contact）取代單一陰影讓卡片有真實浮起感；用 `techniques.md` 的「打破預設
   元件形狀」把一般的 dropdown 改成帶 icon/描述的多欄選單、把一般的 radio 改成可選卡片；
   或用 `references/layout-composition.md` 的版面構成手法（不對稱分欄、尺寸對比、留白
   集中、跨界溢出）打破「永遠等寬置中網格」。這句話要能被具體驗收（做完後看得出來
   那個記憶點有沒有真的在畫面上）,不是空泛形容詞。
2. **記憶點只能用當前版本既有 token 調色盤跟品牌調性去實現，不能換一套全新美學**。
   例如 v4「紅金喜慶」不會因為要「突破」就變成 Brutalist 純色撞色——突破是「用金/紅
   既有色階做出沒人做過的層次感」，不是「換掉整套美學語言」。這條界線由 CLAUDE.md
   的 token 鐵則決定，優先權高於「要有新意」。
3. **避免生成式介面的通病（AI 感）**：
   - 不要用預設元件的第一個念頭當最終答案——套用前先過一遍
     `techniques.md`「Break the default component shape」一節，問自己「這個 dropdown/
     table/radio 是不是又長得跟教科書範例一模一樣」。
   - 不要為了讓畫面「看起來有內容」而編造假資料、假狀態、假統計數字去填版面——這個
     repo 的驗收標準本來就要求「內容逐字保留、不做任何順手改寫」，編造內容直接違反
     這條，發現版面缺內容要回報使用者，不要自己編。
   - 不要加裝飾性的英文大寫標語、`//` 開頭的假註解式文案、純粹湊字數的說明文字——
     每個畫面上的字串要嘛是真實資料/文案，要嘛是使用者原本就有的既有文案，禁止順手
     加「風味文案」。
4. **一個頁面/區塊只做一個記憶點，不要同時塞三種新手法**——多個手法互相競爭注意力，
   效果會抵消，回到「Hierarchy」一節的道理：每次只放大一件事。
5. **記憶點做完要自己先跑一遍驗收測試，不是自己說好就算數**——見
   `references/craft-polish-motion.md` 最後一節「驗收測試」的互換/瞇眼/記憶點/token
   四個測試，逐一回答，答不出具體位置就是沒做到。
6. **同一頁/同一版本裡，區塊長得太像也是一種沒做到記憶點**：見
   `references/layout-composition.md` 的「變化性稽核」——超過三個卡片/區塊用一模一樣
   的等寬網格+內距+圓角，就是在套公式，不是每個區塊都要打破，但要先意識到自己正在
   重複同一個版面骨架，再判斷這裡適不適合用不對稱分欄/尺寸對比/留白集中/跨界溢出
   打破它。**鏡子測試**（`references/micro-interactions.md`）：做完一個版面決定後
   問自己「換一個差不多的頁面/區塊，會不會剛好套出一模一樣的組合？」會的話換掉
   其中一個決定，並講出來換了哪一個。

## 第三層：打磨與動效——過去完全沒覆蓋、這次新增的能力

基本功跟記憶點之外，還有一類純粹靠執行細節堆出來的「做完 vs 做好」落差，過去這份
技能沒有涵蓋，這次補上（見 `references/craft-polish-motion.md`）：

- **分層/深度要讓人「感覺到但看不到」**：彈出層疊在正確層級上、輸入框比周圍暗一點
  （凹陷感）、邊框低調到瞇眼看才找得到。深度策略（純邊框／淺陰影／多層陰影／色階
  差異）整個版面選一種就不要混用。
- **容易漏掉的打磨細節**：同心圓角（外圈半徑＝內圈半徑＋內距）、動態數字一律
  `font-variant-numeric: tabular-nums`、互動狀態 default/hover/active/focus/
  disabled 缺一不可、點擊熱區至少 40px。
- **動效（這個 repo 的輪播/tab/彈窗/換膚切換都適用）**：UI 動效時長一律 <300ms（按鈕
  按壓 100–160ms、彈窗 200–500ms）；進場用自訂 ease-out
  `cubic-bezier(0.23,1,0.32,1)`，不要用瀏覽器內建 `ease-in`；只對 `transform`／
  `opacity` 做動畫，不要對 width/height/margin 做動畫（會掉幀）；彈出層要從觸發它的
  位置長出來（`transform-origin` 對齊觸發元素），不要從畫面中心長出來；高頻率操作
  （例如語言切換）乾脆不要加動畫，加了反而感覺變慢。

**互動能力要加強時**（使用者明確要求過），先讀 `references/micro-interactions.md`：
- 這個 repo 的題材（博弈/電玩 + 儲值提款這類金融科技內容）剛好落在「可以用 scroll
  觸發/shader 這類花俏效果」的分類裡——不是隨便加，是這個題材本來就站得住腳，單一
  頁面還是只配一到兩個記憶點等級的效果，不是每個區塊都疊特效。
- hover/進場動效有具體數值可以抄：卡片 hover 位移 2px、圖片 hover 在容器內縮放
  1.02–1.03 倍、卡片 loop 動畫一輪 2.5–4 秒且 hover 時重啟；明確禁止 3D tilt、
  無目的走馬燈、定時自動切換的 tab。
- 防止橫向捲動用 `overflow-x: clip`，不要用 `hidden`（會吃掉 sticky）或 `100vw`
  （比實際可視寬度寬）；圖片/卡片網格欄位用 `minmax(0, 1fr)` 不要只寫 `1fr`，避免
  被過長內容撐爆版面——這點也呼應第五層多語言排版的版面彈性要求。

## 第四層：無障礙與表單——同樣是過去完全沒覆蓋的能力

### 無障礙：先原生 HTML，ARIA 是補洞用的

延續第一層「既有優先」的順序：能用原生 `<button>`/`<nav>`/`<input>` 就不要疊加多餘的
`role`（`<button role="button">` 這種是多餘的，而且有時候還會蓋掉正確語意）。真的要
手刻 tabs/modal/accordion/toggle/disclosure 這類元件（本 repo `site.js` 的 header-auth
下拉、彈窗、輪播、betslip 都是這類），該有哪些 ARIA attribute、該有哪些鍵盤行為，
查 `references/aria-patterns.md`——裡面針對每種元件都列好了「必要 ARIA」「必要行為」
「要核對什麼」，不要憑印象亂加 `aria-*`。**沒有 ARIA 好過錯的 ARIA**：漏掉頂多讓某個
功能對輔助科技不可用，加錯的（例如 `aria-expanded` 沒有對應 JS 真的去切換）會讓輔助
科技回報的狀態直接跟實際不符，更糟。

手刻完任何互動元件，拔掉滑鼠跑一次 `references/aria-patterns.md` 最後的鍵盤測試檢查表
（Tab 順序、Enter/Space、方向鍵、Escape、focus 可見、彈窗關閉後 focus 回得去、沒有鍵盤
陷阱）——這是把第一層「手刻要補齊完整鍵盤/焦點/ARIA」這句話兌現成具體動作的地方。

### 表單：存款/提款/註冊這類頁面專用

- **Label 放在欄位上方，不要只靠 placeholder 當 label**——placeholder 一開始打字就消失，
  使用者/輔助科技都會失去上下文。
- **驗證時機**：欄位 blur 時驗證一次；一旦該欄位顯示過錯誤，之後改成即時（每次 input
  都重新驗證），不要等到使用者再次送出才又跳錯誤。
- **錯誤訊息要跟欄位綁在一起**（`aria-describedby` 指到錯誤文字，見
  `references/aria-patterns.md`），顯示在該欄位旁邊，送出時再彙總一次有哪些欄位有誤——
  不要只在頁面最上方丟一句「表單有誤」讓使用者自己去找是哪一欄。
- **只問真的需要的欄位**，必填/選填兩者中人數較少的那一邊才需要特別標示（例如大部分
  欄位都必填，就只標「選填」那幾個，不要每個必填欄位都標星號）。

### 補充幾個生成式介面通病（接續第二層的清單）

- 紫色/靛色漸層 + 玻璃擬態 + 發光陰影當作「預設好看」的樣式——這些是沒有設計決策時
  模型最常見的 fallback，不是本 repo 既有品牌調性的一部分就不要加。
- 每個區塊都套一樣的卡片外框、一樣的留白——跟第一層「群組間距要有輕重之分」矛盾，
  也是最容易被看出來「這是套模板」的地方。
- **hover-only 的互動**（只有滑鼠移上去才會出現的功能）一定要有觸控/鍵盤的對應方式——
  這個 repo 的頁面要在手機上用，純 hover 的功能在觸控裝置上等於不存在。

### 導覽項目數量

桌機主導覽抓 5–7 項是好讀的上限，手機底部 tabbar 抓 3–5 項（這個 repo 多個版本都有
`mobile-tabbar`）。超過這個數量不是「資訊都很重要所以都要放」，是該做分類/收合的訊號。

## 第五層：多語言排版——翻譯到位之後，版面撐不撐得住

這個 repo 用 `data-i18n` 機制支援 zh/en/ko/th 四種語言（`cms-scaffold` 技能有完整
文件），但那解決的是「怎麼換字」，沒有解決「換了字之後版面會不會爆」——這是純視覺
排版問題，見 `references/i18n-layout.md`：

- 按鈕/badge/輸入框的寬度盡量讓內容決定，不要寫死 `width`；真的需要固定寬度的欄位，
  量測基準要用四種語言裡最長的那個，韓文/泰文常比中文長 20–50%。
- 文字一律是真的 HTML 文字節點/屬性，不要烤進圖片——`data-i18n` 掃不到圖片裡的文字，
  遇到這種素材要回報使用者，不要假裝已經處理好。
- 改完視覺之後，額外切到韓文或泰文看同一個斷點，確認沒有文字被裁切/按鈕被撐到換行——
  這跟 `cms-scaffold` 的殘留語言稽核是两件事（稽核抓「沒翻譯到」，這裡抓「翻譯到了
  但排版撐不住」），兩者都要做。
- 視覺調整時如果看到賠率/金額這類數字的千分位/小數格式，不要順手「修正」成自己覺得
  對的格式——格式差異可能是刻意設計，不確定要跟使用者確認，這跟驗收標準「內容逐字
  保留」是同一條界線。

## 第六層：資料表格——投注記錄/交易記錄/盈虧明細這類頁面專用

本 repo 的 `betting-record.html`／`deposit-record.html`／`withdrawal-record.html`／
`profit-loss.html` 這類頁面用的是真的 `<table>`，有專屬規則，見
`references/data-tables.md`：

- 表頭底色跟內文要有實際可量測的明度差（不是肉眼覺得有換色就好），表頭文字對表頭
  底色對比至少 7:1（比一般內文的 4.5:1 更嚴）。
- 數值欄位（金額/賠率/盈虧）右對齊 + 等寬數字，一般文字/狀態/日期欄位置中，長文字
  換行欄位左對齊。
- 同一頁面的日期格式/月份語言要前後一致，日期+時間同時存在時時間放日期下面一行，
  不要擠成一串。
- 長內容（備註/遊戲名稱）3 行截斷 + hover 顯示完整內容；手機寬度橫向捲動時第一欄/
  操作欄用 `position: sticky` 固定。
- 這份參考資料裡「排序/搜尋」那段只在頁面本來就有互動排序功能時才適用，不要為了
  套規則反過來無中生有加功能。

## 第七層：UX 文案——只限新寫的錯誤訊息/空狀態/通知

前六層都是視覺 craft，這層是文字內容 craft，見 `references/ux-writing.md`。
**先確認任務性質**：這層只適用於新增功能/新頁面需要寫全新文案的情況；如果是轉換/
遷移既有頁面，既有文案一律逐字保留，不適用這層——這是跟 CLAUDE.md 驗收標準直接
衝突的紅線，不能因為想把文案寫得更好就順手改掉既有內容。

真的是新寫文案時：

- 錯誤訊息結構是「什麼失敗＋為什麼＋怎麼辦」，不要只寫「發生錯誤」；依嚴重程度分
  表單即時驗證（簡短具體）／系統錯誤（三段式+復原按鈕）／阻斷性錯誤（說清楚後果跟
  需要的動作）。
- 空狀態（本 repo 投注/交易記錄這類頁面常見）要說明為什麼是空的＋給明確下一步，
  不要只寫「尚無資料」。
- 成功/確認訊息用過去式具體說明完成了什麼，高風險動作（出款確認、刪除帳號）要講清楚
  後果。
- 語氣跟著使用者當下情緒走（挫折時同理聚焦解法、謹慎動作時嚴肅交代後果），同一品牌
  聲音維持一致，語氣隨情境調整。
- 新文案一樣要掛 `data-i18n`、四種語言都要寫，原文的英文字數門檻不適用中文/韓文/
  泰文，只取「精簡、前置重點」的原則。

## 第八層：Loading／骨架載入畫面

前面幾層都提過「互動狀態 loading/empty/error 缺一不可」，但從沒給過具體規格——
這層補上，見 `references/skeleton-loading.md`：

- 等待 < 200ms 不要顯示任何 loading 指示；200ms–3s 且版面已知時才用骨架畫面，
  版面未知用 inline spinner，進度可量測用確定式進度條，使用者主動觸發且結果可預期
  （例如收藏按鈕）用樂觀更新，不用 loading 畫面。
- 骨架畫面只能是單一方向、單一時間軸的 shimmer 掃光動畫（1.5–2 秒一輪），不是
  靜態灰色方塊，也不是每個方塊各自閃爍的 pulse；`prefers-reduced-motion` 時完全
  不顯示骨架，改純文字「載入中…」。
- 骨架尺寸跟著真實元件既有 token 走，換上內容那一刻版面不能跳動（CLS 要是 0）。
- 等待時間拉長要有升級機制：200ms 掛骨架 → 3s 換成「仍在載入中」文字+spinner →
  10s 給使用者可以做的動作（重試/取消/轉背景）→ 錯誤就撤掉骨架換成具體失敗原因
  +重試（文案部分適用第七層的只限新寫文案規則）。

## 第九層：響應式／流體排版——斷點與尺寸的分工

第五層只碰「文字變長版面撐不撐得住」，沒碰「跨裝置寬度的系統化策略」。這層補上，
見 `references/responsive-fluid.md`：

- **分工**：版面骨架重排（單欄↔雙欄、側欄收合、tabbar 出現）用離散斷點；字級/間距/
  圓角這類連續尺寸用 `clamp()` 流體縮放，省掉一堆中間斷點各調一次。判斷法：這個值
  「跨斷點突然變」還是「跟著視窗連續變」。
- **clamp 中間項一定要有 `rem` 成分，不能純 `vw`**——純 vw 的文字在使用者放大瀏覽器
  字級時完全不變大，直接踩死無障礙。最小/最大端點用既有 type scale 既有階，不新增
  任意 px（受第一層 token 鐵則約束）。
- **mobile-first**：基礎寫窄螢幕、用 `min-width` 往上疊桌機，不要反過來 `max-width`
  往下砍。
- **container query**：同時出現在寬主欄和窄側欄的元件，依自己容器寬決定佈局（`@container`）
  而非視窗寬，才能到處重用不出錯。
- **觸控人體工學**：點擊熱區 ≥44px、相鄰可點元素留 ≥8px；手機輸入框字級 ≥16px 避免
  iOS 自動放大跳版；桌機 hover 功能手機要有 tap 版本。

## 第十層：感知效能／資源載入

前面只提過一句「loading 不能省」「CLS 要 0」，沒給圖片/字型的具體載入做法。這層
補上（數值已於 web.dev 核實），見 `references/perceived-performance.md`：

- 三個目標（真實使用者第 75 百分位）：**LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1**。
- **圖片最常見自傷**：首屏主圖（hero/banner）千萬**不要** `loading="lazy"`——會延後
  LCP；首屏圖用 eager ＋ `fetchpriority="high"`。要捲動才看到的圖才掛 lazy（event 頁
  長圖、記錄頁下方內容）。
- **每張 `<img>` 要寫 `width`/`height`（或 `aspect-ratio`）**先占位，圖到不把下面內容
  往下推（CLS），跟第八層骨架同一個目標。
- **字型**：`font-display: swap`（先用系統字，別讓文字整段隱形）＋關鍵字型 preload；
  CJK/泰文字型檔巨大，子集化＋`unicode-range` 分檔尤其重要，CJK 常直接優先系統字。
- 只對 `transform`/`opacity` 做動畫（第三層同一條），兼顧流暢與 INP。

## 第十一層：金融介面信任感——儲值/提款/註冊專用

本 repo 的存款/提款/註冊頁需要「看起來可信、安全」。這層講**版面/狀態/互動**層面的
信任感，見 `references/trust-fintech.md`（文案的既有內容仍逐字保留，不碰）：

- **金額動作：確認 > 速度**。送出前給 review 畫面（金額＋方式＋手續費＋實收/實扣）；
  **金額原樣回顯**讓使用者看到小數點沒按錯；新提款帳號雙重確認；手續費/到帳時間
  先講清楚。
- **狀態即時且不自打臉**：送出後立刻給處理中/成功狀態，延遲或前後不一致的確認反而
  摧毀信任；成功用具體過去式（接第七層），失敗給原因＋下一步。
- **送出鍵請求中 disable**，防重複送出（重複出款是真災難）。
- **安全信號要真材實料**：鎖頭/加密/已驗證標籤只能在真的成立時放；**禁止為了「看
  起來安全」擺任何無真實憑證支撐的安全標章**——跟第二層「禁止編造/冒充」同一條紅線，
  也是本環境系統規則明訂不得產生的內容。缺真實後端行為的標「佔位」。

## 第十二層：深色主題深度 ＋ 博弈視覺語言

本 repo 多版本有多套深色系 `data-skin`。這層講深色怎麼做出深度、博弈題材的視覺語言
怎麼接回既有 token，見 `references/dark-casino.md`（來源誠實切兩半）：

- **(A) 深色主題（Material 公開指南改寫）**：底色用深灰不用純黑（純黑對比過猛、看不到
  陰影分層全失）；深色沒法用陰影做深度，改用**越上層越亮**的亮度階差分層；強調色要
  **去飽和**避免在深底上視覺震動；正文對比拉高。全部用該 skin 既有 token，不自己塞
  `#000`/高飽和色，不機械式反轉淺色 ramp（接第一層 `systems.md`）。
- **(B) 博弈/電玩視覺語言（我的綜合，非權威來源，可被推翻）**：金屬/光感用既有金色
  色階多階層次（暗金→亮金→高光）＋多層陰影做，**不新增寫死金色碼**；獎項/金額/CTA
  靠對比節奏頂成焦點（第二層「一次放大一件事」），不是整頁每塊都一樣亮一樣滿；特效
  題材上站得住腳但單頁限一到兩個、要能被 `prefers-reduced-motion` 關掉；「貴/興奮」
  靠對比與克制高光，不是堆到滿版（瞇眼測試還能看出重點才過）。賠率/金額/條款逐字保留。

## 第十三層：3D 設計——既有優先，先重用 unbox-3d

使用者要求「做更多 3D 設計」。這層講 3D 怎麼做、且先重用本 repo 既有引擎，見
`references/three-d.md`：

- **先分清兩種 3D**：卡片翻面/傾斜/視差/轉場＝**CSS 3D transform**（元素仍是可點、
  可被輔助科技讀的 DOM）；真實打光/材質/自由視角/大量物件＝**WebGL/Three.js**。
  不確定先試 CSS 3D（GPU 跑、退化乾淨、免建置）。
- **WebGL 既有優先**：要做「拆/開/轉/揭曉」這類 3D 互動，**先重用 `event/shared/
  unbox-3d/`**（已上線的拆卡包/盲盒共用引擎，新活動原則上只改 config/theme/img，
  免建置），不要又從零接一套 Three.js。
- **本 repo 3D 鐵則**（從 unbox-3d 抽出）：3D 顏色一律走 `--ev-3d-*` token（第一層
  token 鐵則延伸到 3D，禁材質寫死 hex）；WebGL 偵測失敗要乾淨退 2D，不留空白/報錯；
  接地陰影程式畫、取 `--ev-3d-shadow`；geometry/material/texture 收 disposables
  離場 dispose；Three.js 子集由 `tools/event-3d` 產生，不塞整包原版。
- **CSS 3D**：`perspective`＋`preserve-3d`＋`rotateX/Y`/`translateZ`；只動
  `transform`/`opacity`（第三/十層同條）；`will-change` 用完拿掉；tilt 要是有意義的
  回饋不是無故亂抖（接第三層）。
- **效能與無障礙（3D 最常漏）**：`prefers-reduced-motion` 必須關自轉/自動開場（unbox
  已處理）；低階機先量幀率；離屏暫停 render loop；3D 互動要有鍵盤替代（接第四層）；
  載入期間先骨架/2D 佔位（第八/十層）。

## 第十四層：質感與表面層次（texture / premium polish）

使用者要求「提升設計質感」。這層講怎麼把「平、廉價」做成「有材質、有光」，見
`references/texture-depth.md`。核心：**質感＝可控的細節，不是更多裝飾**；廉價感多半
是面太平、層次太假（純色大色塊、單一硬陰影、機械漸層）。

- **Grain/noise**：一層全幅 `::after` 鋪 noise 放最上層（`pointer-events:none`＋低
  opacity＋`mix-blend-mode`），**很淡才對**（看得出有噪點就太重）；優先 SVG
  `feTurbulence` 不塞大張 PNG；**不疊在正文/表格/數字上**（可讀性第一）。
- **漸層**：避免死板兩點機械漸層，用多點柔和/同色相明度漸層＋極淡 grain 打散色帶；
  色標全走既有 token，**不寫死新 hex**；不要套第二層點名的「紫/靛＋玻璃＋發光」AI
  fallback。
- **光感深度**：分層陰影（cast+contact，接第三層）＋邊緣高光/內陰影模擬上方來光；
  一頁只用一種深度策略別混用；深色主題的光感走第十二層。
- **金屬/光澤（博弈紅金，接第十二層）**：多階金色漸層（暗金→亮金→一條窄高光）＋
  分層陰影＋極淡 grain，全用既有金色色階 token 疊，**不新增寫死金色碼**；高光是窄亮線
  不是整塊發光；動態光澤 <300ms、只動 transform/opacity、reduced-motion 能關。
- **界線**：質感只加在視覺表面，**不改任何內容**（賠率/金額/文案/條款逐字保留）；
  不引進外部 premium kit 的色票/字型，缺 token 支撐的效果先回報討論加 token。

## 第十五層：現代 CSS 動效與文字——原生 API 取代 JS

新增或重寫互動時的首選實作，見 `references/modern-css-motion.md`（既有 class 能用仍先沿用）：

- 進退場用 `@starting-style`＋`transition-behavior: allow-discrete`（獨立一行），
  `<dialog>`／popover 再加 `overlay`；Firefox 不支援 `display` 離散過渡且
  `CSS.supports()` 會誤報，需要可靠退場用 `data-closing`＋等 `getAnimations()`。
  reduced-motion 下動畫沒跑、`transitionend` 不觸發，流程要先判空陣列。
- reduced-motion 依策略逐個處理，**禁止全域 `animation-duration: 0.01ms`**；保留顏色
  回饋、關掉位移縮放旋轉；>5 秒自動動態（跑馬燈／輪播／粒子）要有可見可鍵盤操作的
  暫停鈕；閃爍 ≤3 次／秒。
- 捲動效果用 CSS scroll-driven（`animation-timeline`），不支援時顯示最終狀態。
- `linear()` 彈簧只用於活動慶祝時刻、不套 opacity、要 fallback easing。
- 文字元件不設固定 height（用 `min-block-size`）；clamp max ≤ 2.5×min；標題用
  `text-wrap: balance`（有框盒子除外）、段落用 `pretty`、不套 `*`。

## 第十六層：活動頁 UI 美術——把主題鐵則落成做法（event/ 專用）

CLAUDE.md 主題美術鐵則說「要什麼」，這層說「怎麼做」，見 `references/game-ui-art.md`：

- 動手前先寫出**簽名形狀、材質＋光源方向、紋樣、色票索引**四項，所有元件（標題、
  次數、箭頭、主按鈕、彈窗、紀錄、空狀態）都由它們變化；換主題不能只換色。
- 可變長度的框用 9-slice：角飾固定、邊與中心伸縮，三語最長／最短都截圖驗角飾。
- 文字壓美術：2px 描邊／銳利小陰影／20–40% 底板，禁大範圍模糊陰影；關鍵數字 ≥20px。
- 稀有度用框的繁複度＋文字標籤，不只靠顏色；用 DevTools 色盲模擬截圖檢查。
- 點擊區 ≥44px、主操作 ≥56px，但共用輔助按鈕可見美術維持 36px（放大透明熱區）。
- UI 禁回彈／旋轉／滑入／震動；震動只給舞台世界；細節集中在舞台與主操作，邊角降密度。

## 第十七層：操縱性設計模式紅線（Dark Patterns）

這層之前散落在各層的「禁止編造假資料」「禁止冒充」紅線，這次用學界公開分類
系統化成可逐一核對的清單，見 `references/dark-patterns.md`：

- **五大類**：Nagging（糾纏）／Obstruction（阻礙，進去容易出來難）／Sneaking
  （偷渡，隱藏關鍵資訊/預先勾選加購）／Interface Interference（視覺權重/文案
  語氣誤導，如 confirmshaming）／Forced Action（強制不相關動作才能繼續）。
- **本 repo 最常踩到的點**：event 頁的倒數/剩餘次數/「最後一組」必須是真實
  資料，不能是裝飾性假急迫感（跟第二層「禁止編造」同一條紅線）；儲值/訂閱
  的「取消/退出」步驟不能刻意比「加入」步驟更多更繞；拒絕/取消選項的文案
  不能用罪惡感語氣（接第七層文案語氣規則，同理不等於操縱）。
- **界線**：發現既有頁面已經有符合這幾類的設計，先回報使用者討論，不要自己
  默默改掉既有商業邏輯；但新增功能/新頁面時不能主動把這些手法設計進去。

## 第十八層：負責任博弈 UX 信號（儲值/投注/會員等級頁面適用）

本 repo 是博弈/儲值內容，這層補的是「安全博弈工具的資訊揭露與可見度」角度，
見 `references/responsible-play.md`（來源誠實標示為多份公開政策研究報告互相
印證，不是法遵文件）：

- 若產品**已有**限額設定/自我排除/現實檢查這類安全博弈工具，連結要跟其他
  次要連結（頁尾版權）有視覺區隔、命名全站一致，不要埋在最不顯眼的地方。
- 這類功能**存不存在是業務決策**，沒有的功能不要自己生造一個假連結去
  「看起來負責任」——那是第二層「禁止冒充」紅線。
- 新寫的相關提示文案語氣同理不究責；倒數/機率/優惠條件這類數字必須真實、
  且在使用者決定前就完整呈現（跟第十七層 Sneaking／虛假稀缺同一條界線）。
- 不取代使用者自己對實際營運司法管轄區法規的核對。

## 第十九層：原生元件模式——彈窗、輪播、tab、toast、下拉

新增這類元件或修它們的 bug 時，見 `references/native-components.md`（既有元件沒被要求不改寫）：

- 阻斷式彈窗用 `<dialog>`＋`showModal()`，瀏覽器已處理焦點鎖定／Esc／inert／焦點歸還，
  不再手寫；危險確認 autofocus 放「取消」；防背景捲動用 `overscroll-behavior: contain`
  （dialog 與 `::backdrop`），**禁止動 body/html 的 overflow 或 fixed**。
- 選單／下拉／提示框／toast 用 `popover`，不是 dialog；下拉不亂加 `role="menu"`。
- 輪播用原生 scroll snap＋具名按鈕＋`role="status"` 播報；目前張數不只靠顏色。
- tab 初始狀態寫在 HTML（避免閃出全部 panel），不加 `aria-controls`，選中指示用 border。
- toast 同一具名容器、不搶焦點、彈窗開著時延後、重要資訊別處也查得到。
- 可橫向捲動的列要有淡出或陰影提示。

## 第二十層：狀態色推導——hover／active／淡底色

版本沒有對應的狀態 token 時，見 `references/color-derivation.md`：

- 先查既有 token → 沒有且只是同色明暗／透明變化 → 用 OKLCH 只調 L／alpha 算出新階，
  **轉回 hex 具名寫進 token 檔，每套 skin 各算一次** → 新色相仍回報使用者。
- 不在 CSS 新增 `oklch()`／relative color／`color-mix()`（`systems.md` 既有決定）。
- 對比以 WCAG 2.x 量實際渲染色（內文 4.5、UI 3）；APCA 只當參考，不寫進驗收數字。

## 第二十一層：外部靈感與元件站——取技法、不搬程式碼

參考 awwwards／godly／60fps.design／21st.dev／Aceternity／Magic UI／three.js／Shadertoy 等站時，
見 `references/inspiration-sources.md`：

- 靈感站：挑 2–3 個參考，寫出具體技法（時長、構圖、字級對比）再用既有 token 實作，不抄整頁。
- 元件站：React／framer-motion／GSAP／Lenis 程式碼**不進 repo**，翻成 CSS／原生 JS；
  搬程式碼前確認授權可商用並在 commit 記來源（Shadertoy 預設禁商用、Aceternity 自有授權）。
- 常見效果（掃光、數字跳動、跑馬燈、慶祝粒子、逐字進場、游標光暈）依對照表放在對的位置，
  補減少動態、離屏暫停；逐字動畫用 `Intl.Segmenter`（泰文不能依字元切）；慶祝粒子用主題形狀。
- three.js：靜止時按需渲染、像素比上限 2、換場景 `dispose()`、大量小物件合併或 instancing。

## 第二十二層：手機視口、CJK／泰文排版、WCAG 2.2 與活動音效

過去沒覆蓋的四個缺口，細節在參考檔：

- **手機視口**（`references/mobile-viewport.md`）：手機全高用 `svh` 當上限、寬度算出的值當下限，
  不要單用 `100vh`；`env(safe-area-inset-*)` 要和 `viewport-fit=cover` 成對（v4／v5／v6 現況只寫
  了 `env()`、沒設 cover，要不要改是版面決策，先問使用者）；表單頁別把唯一送出鈕放在 fixed 底部。
- **CJK／泰文排版**（`references/i18n-layout.md` 末段）：`lang` 跟著語系；`text-autospace` 已是新瀏覽器
  預設，中英混排寬度會變，pixel-diff 看到差異先查它；韓文可用 `keep-all`、中日文不行；泰文行高
  以實際渲染驗收。
- **WCAG 2.2**（`references/aria-patterns.md` 末段）：拖曳要有按鈕替代、固定列別蓋住焦點、密碼欄加
  `autocomplete`（現況 62 個密碼欄 0 個有）。
- **活動音效**（`references/game-ui-art.md` 末段）：重用 `sound.js`；有背景音樂的活動，音效開關要在首屏
  可見、可鍵盤操作。

## 第二十三層：素材交付、執行效能與圖示

美術套上頁面之後的效能與圖示，見 `references/asset-runtime-performance.md`：

- CSS 背景／偽元素美術用 `image-set()`（AVIF → WebP → PNG，舊寫法 fallback 放前面）；**可能是 LCP 的
  大圖不要只放 CSS 背景**，改 `<img>`／`<picture>` 或 preload。新格式檔照素材標準登錄並記容量。
- 首屏以下的大區塊 `content-visibility: auto`＋`contain-intrinsic-size`；首屏內不要用。
- 點擊卡頓先用 Performance 錄、分清輸入延遲／處理時間／呈現延遲；長迴圈讓出主執行緒（`scheduler.yield`
  ＋`setTimeout` fallback）；先讀後寫避免強制同步版面；按鈕先給按下回饋。
- web 字型加 `font-size-adjust: from-font`，封鎖字型後四語不換行不位移。
- 圖示：先沿用版本既有做法；單色用 mask＋`currentColor`、不用 filter 上色；對比 ≥3:1；flex 裡
  `flex: none`；只有圖示的按鈕要有四語名稱；mask 圖示加 `forced-color-adjust: none`。

## 第二十四層：複製回饋、Intl 格式、焦點框與高對比

- **複製／分享**（`references/clipboard-feedback.md`）：「已複製」只在 `writeText()` resolve 後才顯示，
  失敗走備援並誠實說失敗，範本是 `share.js`。現況 v2～v6 共 15 處都無條件顯示成功，要修需使用者決定。
- **數字與日期**（`references/i18n-layout.md` 末段）：新程式用 `Intl` 並傳站台語系；泰文日期預設佛曆
  （2569），選西曆還是佛曆是產品決策。既有格式不順手改。
- **焦點與高對比**（`references/aria-patterns.md` 末段）：寫了 `outline: 0` 就要有 `:focus-visible`／
  `:focus-within` 替代；強制色彩模式下陰影會消失，新元件要有邊框保底。現況紀錄頁搜尋輸入框沒有可見焦點。

## 第二十五層：證據式流程——先說要看到什麼，再拍下來比

細節在 `references/evidence-method.md`。活動演出、重大改版、被退件重做時必讀；小修只用前兩點。

- **動手前三行**：關鍵一刻、截圖上能判斷對錯的目標、不能壞的對照畫面。
- **一次只改一個原因**；同一缺點改兩次還在，就換方向查形狀、時機、遮擋或素材，不再調同一個數值。
- **拿掉測試**：覺得雜或有 AI 感時，先說出元素的工作再想像拿掉，更清楚就刪。主題美術鐵則優先。
- **演出用步進時鐘拍 50ms 連續圖**（假時鐘要 `pauseAt`，只 `install` 不會停）；結果文字、數字、音效
  不得早於造成它的動作，效果只讀資料層的同一份結果。
- **複核者沒參與製作**，先寫「看起來發生了什麼」再對目標；回報寫哪一格、什麼問題，不寫分數。

## 驗收時的自我檢查

- 新設計有「設計調用紀錄」，而且「採用」逐項有畫面或量測證據？沒用到的有刪掉？
- 記憶點是否真的體現在畫面上，還是只停留在描述？互換/瞇眼/記憶點/token 四個測試
  （見 `references/craft-polish-motion.md` 最後一節）有沒有全部通過？
- 同一頁/同一版本裡有沒有超過三個區塊用一模一樣的等寬網格+內距+圓角？適合打破的
  地方有沒有用上不對稱分欄/尺寸對比/留白集中/跨界溢出其中一種（見
  `references/layout-composition.md`）？
- 有沒有用到當前版本既有 token 以外的任意色碼/px 值？（`grep` 新增的 CSS/inline style
  找 `#[0-9a-f]{3,6}`、裸 `px` 數字，逐一確認來源是既有 token 還是自己編的）
- 新增的互動元件是不是先檢查過 native HTML／本版本既有共用 class 才手刻的？手刻的
  有沒有照 `references/aria-patterns.md` 核對必要 ARIA、跑過鍵盤測試檢查表（拔滑鼠
  能不能完整操作）？
- 有加動效的地方時長是否 <300ms、用的是自訂 ease-out、只對 transform/opacity 做
  animate？有加 scroll/shader 類花俏效果嗎？是不是這個博弈/金融科技題材站得住腳、
  而不是為了加而加？
- 橫向捲動用的是 `overflow-x: clip` 而不是 `hidden`/`100vw`？圖片/卡片網格欄位有
  用 `minmax(0, 1fr)` 嗎？
- 有表單的頁面：label 是否在欄位上方、錯誤訊息是否綁定對應欄位且送出時有彙總？
- 有固定寬度的按鈕/badge/欄位嗎？換成韓文/泰文看同一個斷點會不會被裁切或撐到換行？
- 有 `<table>` 的頁面：表頭對比量過了嗎？數值欄位右對齊+等寬數字了嗎？
- 有新寫文案（錯誤訊息/空狀態/通知）嗎？是新增功能才寫的，還是不小心順手改了既有
  頁面的既有文字？後者直接違反驗收標準，要改回原文。
- 有加 loading/骨架畫面嗎？200ms 才掛載了嗎？shimmer 是單一方向單一時間軸，不是
  靜態方塊或各自閃爍的 pulse？`prefers-reduced-motion` 時有沒有改成純文字狀態？
- 響應式：版面只在設計好的斷點重排、中間尺寸不破版嗎？放大瀏覽器到 200% 文字有
  跟著變大嗎（clamp 中間項有 rem 成分）？流體字級端點是既有 token 階，沒新增 px？
  點擊熱區 ≥44px、手機輸入框字級 ≥16px？
- 效能：首屏主圖是 eager 不是 lazy？所有 `<img>` 有 width/height 或 aspect-ratio？
  用 web 字的有 `font-display: swap` ＋ 關鍵字型 preload？本機量過 LCP/CLS 沒明顯惡化
  （正式站未親眼確認要寫明）？
- 金融頁：金額動作有 review/確認＋原樣回顯金額嗎？送出後狀態即時、成功具體、失敗給
  原因＋下一步？送出鍵請求中有 disable 防重複？有沒有擺任何無真實憑證支撐的安全標章
  （有＝違規，拔掉）？
- 深色/博弈：分層靠亮度階差不是陰影？強調色去飽和不震動？金屬/光感用既有金色 token
  疊階、沒新增寫死金色碼？重點（獎項/金額/CTA）有靠對比頂出來？特效限量、能被
  reduced-motion 關掉？賠率/金額/條款有沒有被動到？
- 3D：新 3D 是先重用 `event/shared/unbox-3d` 還是又從零接 Three.js（後者要有理由）？
  3D 顏色全走 `--ev-3d-*` token、沒在材質寫死 hex？有 WebGL 偵測＋2D fallback（沒
  WebGL 看到 2D 不是空白/報錯）？`prefers-reduced-motion` 下自轉/自動動畫有停？CSS 3D
  只動 transform/opacity、`will-change` 用完拿掉？3D 互動有鍵盤替代、離屏有暫停 render？
- 質感：grain 是「幾乎看不到但感覺得到」、沒疊在正文/數字上、沒塞大張 PNG？漸層色標
  是既有 token 延伸不是新寫死 hex、沒套成紫/靛＋玻璃＋發光 AI fallback？用了分層陰影
  （cast+contact）＋邊緣高光、一頁只一種深度策略？金屬是既有金色 token 疊階、高光是
  窄亮線不是整塊發光？可讀性沒被質感犧牲（瞇眼重點還在、正文還清楚）？
- 現代動效：進退場用 `@starting-style`、Firefox 退場有替代、reduced-motion 下流程不卡、
  沒有全域歸零？>5 秒自動動態有暫停鈕？彈簧只在慶祝時刻？文字元件沒固定 height？
- 活動美術：說得出簽名形狀／材質光源／紋樣／色票索引？9-slice 角飾在三語下完整？
  稀有度在色盲模擬下分得出？文字壓美術有描邊或底板？UI 沒有回彈或震動？
- 原生元件：新彈窗是 `<dialog>`＋`showModal()`、沒有動 body overflow？輪播／tab／toast
  照 `references/native-components.md` 自我檢查過？沒有順手改寫沒被要求的既有元件？
- 狀態色：新狀態色是既有 token 或 OKLCH 推導後以 hex 具名寫進每套 skin？CSS 沒混用
  `oklch()`？對比用 WCAG 2.x 量實際渲染色？
- 外部參考：取的是具體技法不是外觀？沒有 React／GSAP／Lenis 程式碼進 repo？移植程式碼的
  授權可商用並記來源？3D 靜止時有停止渲染？
- 素材與效能：CSS 背景美術有 `image-set()`、LCP 圖沒有只放 CSS？首屏以下大區塊有
  `content-visibility`＋估計高度？點擊卡頓量過並分段？封鎖字型後版面不跳？圖示對比 ≥3:1、
  icon-only 按鈕有名稱？
- Hard rules 七條有沒有踩到任何一條？
- 操縱性設計：倒數/剩餘次數/機率/優惠條件是真實資料還是裝飾性假急迫感？
  「取消/退出」類操作有沒有刻意比「加入」類更繞？拒絕選項文案有沒有罪惡感
  語氣？有沒有任何預先勾選的加購/訂閱選項？
- 負責任博弈：若有安全博弈相關功能，連結是否夠明顯、命名一致？有沒有為了
  「看起來負責任」生造不存在的功能或假連結？
- 是否符合本 repo 驗收標準（視覺 pixel-diff、功能互動點、內容逐字保留、console 不變多）？
- 四面向檢視（只當提問清單，不打分、不寫成「這頁幾分」）：**設計**——層級／配色／
  質感有沒有過第一層與第二層？**可用性**——手機 360／390 單手能完成主流程、錯誤與空
  狀態有處理？**創意**——能說出一個非通用範本的記憶點（見互換測試）？**內容**——文案、
  三語長度、數字格式逐字保留？其中可用性與內容不得被漂亮的視覺蓋過去（第 27 項來源）。
- 手機視口：全高用 `svh` 加寬度下限而不是 `100vh`？新增的固定邊緣元件有 `env(safe-area-inset-*)`，
  且回報寫明該頁 meta 有沒有 `viewport-fit=cover`？表單頁鍵盤開著按得到送出鈕？模擬器看不到的
  網址列、Home 指示條、虛擬鍵盤，回報標「未實機驗證」？
- CJK／泰文：中英混排差幾 px 時先排除 `text-autospace`？韓文以外沒亂用 `keep-all`？最長泰文字串在
  `overflow: hidden` 的容器裡聲調符號沒被裁？
- WCAG 2.2：新拖曳互動有按鈕替代？固定底部列沒整個蓋住鍵盤焦點？新密碼欄有 `autocomplete`、可貼上？
- 活動音效：重用 `sound.js`、沒有載入就 `play()`？有背景音樂的頁面，音效開關在首屏、可鍵盤操作、
  有 `aria-pressed`？
- 複製／分享按鈕：成功文字是在 Promise resolve 後才顯示？HTTP 或拒絕權限的失敗情境測過，沒測就標未驗證？
- 新寫的數字／日期用 `Intl` 並傳站台語系？泰文日期有決定要佛曆還是西曆（沒決定就先問）？
- 有 `outline: 0` 的元件都有替代焦點樣式？新元件在 `forced-colors: active` 下仍有邊界？
- 活動演出：有 50ms 連續圖、格與格之間確實有變化？結果沒有早於動作、不是突然跳到結果頁？離屏動畫數為 0？
