# 主題美術、環境效果與活動效能驗證

本次提交提供實際頁面供檢視，不代表使用者已通過品牌／美術終審。

| 使用者要求 | 對應修改與直接證據 | 驗證範圍／限制 |
|---|---|---|
| 「這些都設計得很爛。沒有按照主題去做高質感的設計。請你優化」 | 宇宙：雕刻星盤、銀金框、紫水晶琺瑯；沙漠：黃銅、綠松石、翡翠琺瑯。次數、操作、箭頭與跑馬燈各自製作原圖。[宇宙場景](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-jewel/card_pack-scene.png)、[沙漠場景](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-jewel/blind_box-scene.png)、[宇宙跑馬燈](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-jewel/card_pack-ticker.png)、[沙漠跑馬燈](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-jewel/blind_box-ticker.png) | 主對話檢視 390px 套圖與局部，三語／360、390、1440px 功能及內容檢查；不是自評分數 |
| 「你是在敷衍我嗎？」與重複神燈花邊截圖 | 移除沙漠重複神燈貼圖，換成連接側框的黃銅拱頂，內容使用深綠琺瑯與象牙字。[規則與六筆紀錄](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-jewel/blind_box-en-360-info.png) | 三語長文、6 筆舊紀錄與新增第 7 筆，見 folio.json |
| 「卡包的環境氣氛設計你也沒做。我有說要閃耀的星星。跟宇宙氣旋」「盲盒的花瓣還有風暴請強烈豐富一點」 | 使用透明星雲體積圖雙層反向旋轉、82 顆明暗星光；沙漠使用雙層漂移沙塵、36 片翻動花瓣、90 條風沙。[宇宙連續畫面](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-jewel/card-motion.mp4)、[沙漠連續畫面](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-jewel/desert-motion.mp4)、[代表影格](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-jewel/motion-contact.png) | 觀看代表影格的氣旋方位、星芒亮度、花瓣位置與沙塵變化；不是只靠 Canvas 像素不同。減少動態靜態／離屏暫停通過 |
| 「把這種設計程度寫進整個repo的設計鐵則裡」 | 根目錄 CLAUDE.md 的 10 項設計鐵則、AGENTS.md 入口、event-workflow 技能同步要求 | 適用整個 repo；含材質造型、完整元件、圖片／動畫效能與直接視覺驗收 |
| 「要對圖片做最佳化壓縮。以及整個event的效能最佳化」 | 四個活動靜態交付圖 89 張分析、48 張採用壓縮，5,689,424 → 5,193,158 bytes（減少 496,266 bytes，約 485 KiB）。保留尺寸、alpha 與原稿。3D 上限 30fps／DPR 1.5，靜止寶箱不重繪、離屏及背景分頁停排程、星光漸層快取、揭曉圖延後預載 | compression.json 逐圖記錄；PSNR 只是篩選而非美術驗收。performance.json 記錄四活動真實請求與操作。原稿、未使用圖及動畫來源不等於下載量；原有轉盤的動畫 WebP／poster／依序預載保留 |

## 驗證結果

- `verify-unbox-art.cjs`：兩款 × en/ko/th × 390/1440，共 12 次開獎／收藏流程；另測 360×640 按鈕、儲存／剪貼簿拒絕、空資料、零次數、resolver 錯誤回復、WebGL 降級。見 gameplay.json。
- `verify-unbox-folio.cjs`：兩款 × 三語 × 360/1440，共 12 組；分享／音效／焦點還原、舊紀錄圖示、7 筆紀錄、44px 點擊範圍。見 folio.json。
- `verify-unbox-polish.cjs`：兩款六個位置皆可用滑鼠點選，三語主標保持正確。見 interactions.json。第一次與數個 SwiftShader 瀏覽器同跑時逾時，隔離重跑通過；不把並行軟體 GPU 負載當成產品已修正的缺陷。
- `verify-unbox-scenes.cjs`：動態／減少動態／離屏暫停、180° 手勢、寶箱蓋開啟影格、三件實體寶物及揭曉中換語言。見 scenes.json。
- `check-event-loading.cjs`：兩轉盤三語、動畫下載失敗保留 poster、關鍵圖卡住仍釋放載入層。見 wheel-loading.txt。
- `check-event-split.cjs`：兩轉盤三語 × 390/1440，分享及開獎；3 種舊網址轉址與社群 metadata。見 wheel-flows.json。

## 效能量測條件

`check-event-performance.cjs`：本機 HTTP 靜態伺服器、Chromium SwiftShader、390×844、冷快取、CPU 6 倍降速、1.6 Mbps／150ms；資源 bytes 是載入層消失時已完成的 encodedBodySize，不含尚未完成的背景預載。rAF 間隔不等於 WebGL 實際 FPS；3D 主動限制 30fps。每個活動都在同樣限制下實際開到結果畫面。

| 活動 | 進站至可操作 | 2 秒待機主執行緒耗時 | 已完成資源 bytes |
|---|---:|---:|---:|
| 宇宙卡包 | 10.54 秒 | 853 ms | 1,807,498 |
| 沙漠寶箱 | 9.60 秒 | 649 ms | 1,697,468 |
| 幸運轉盤 | 4.07 秒 | 1,118 ms | 563,183 |
| 生存轉盤 | 3.69 秒 | 1,254 ms | 497,626 |

兩款 3D 活動以 draw call 計數驗證離屏後停止 WebGL 繪製，返回後仍可開獎。測量不代表實機保證，也不宣稱固定速度提升百分比。本機伺服器無 HTTP 壓縮，部署 CDN 傳輸條件不同。

未驗證：實體 iOS／Android 的 GPU、耗電與喇叭輸出；正式會員／後台派獎。這些頁面仍是 mock 活動，沒有改動獎率或正式派獎。

## 提交與交付檢查

- 主題美術、壓縮與效能程式：`aaa6c24`。
- 保留 main 新增的音效／背景音樂掛鉤：`7d77f8f`；設定檔交付指標同步更新。背景音樂新音檔仍依 AUDIO_REQUEST.md 待製，本次未宣稱交付音檔。
- 四份交付清單已提交列均無不符；卡包 57／66、盲盒 53／62、幸運轉盤 39／64、生存轉盤 30／45。分母包含音效／原始檔等尚未提交項目；不是全部美術需求均已交付。各清單輸出見 `*-delivery-final.txt`。
