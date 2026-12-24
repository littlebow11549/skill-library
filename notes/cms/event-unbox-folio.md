# 資訊冊頁與工具列改版驗證

程式／素材 commit：`483b784`；資源版號 `20261118-folio1`。這次範圍為兩款活動的規則、獎品紀錄、中獎跑馬燈及頂部分享／音效按鈕。

| 使用者原話 | 變更 | 證據與驗證範圍 | 未驗證 |
|---|---|---|---|
| 這些設計也太隨便了吧 | 撤掉浮貼標題牌，重做內嵌標題、規則編號、分隔與文字層級；獎品改為圖示、名稱、日期與稀有度分層排列 | [宇宙](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-folio/card_pack-info.jpg)、[沙漠](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-folio/blind_box-info.jpg)，各有六筆既有紀錄；[12 組測試](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-folio/matrix.json)涵蓋 en/ko/th × 360/1440 | 實體手機 |
| 給我好好做！ 按照風格來做 | 新製銀色星盤與神燈黃銅雕花美術；宇宙星圖底與冷銀檔案面板，沙漠綠松石底與暖色冊頁 | 兩張資訊區實際截圖；圖片槽 folioHeader，900×300；各自主題的 WebP 為 19KB／62KB | 母語者美術校對 |
| 都沒設計 | 頂部分享／音效重做為銀藍軌道外框及黃銅琺瑯外框，內嵌線條 SVG、44px 點擊區、靜音叉號、分享展開及焦點狀態 | [宇宙工具列](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-folio/card_pack-toolbar.jpg)、[沙漠工具列](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-folio/blind_box-toolbar.jpg)、[宇宙靜音](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-folio/card_pack-muted.jpg)、[沙漠靜音](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-folio/blind_box-muted.jpg)。實測分享開啟、Escape 關閉與焦點返回、語系網址，以及音效按鈕切換 | 實體裝置揚聲器音量 |

`node scripts/verify-unbox-folio.cjs`：PASS。兩頁 × 三語 × 360/1440；六筆舊紀錄保留並補查獎品圖示，新增一次抽獎後七筆紀錄，次數減一；分享、靜音、焦點、無橫向溢出、無 runtime／HTTP 錯誤。

`node scripts/verify-unbox-art.cjs`：[PASS](https://github.com/mootech-asia/cms_system/blob/HEAD/docs/event-unbox-folio/regression.json)。兩頁 × 三語 × 390/1440 的初始／開啟／結果／領取、360×640 操作區，儲存／剪貼簿拒絕、空獎品、零次數、取得獎項失敗與 WebGL fallback。

圖文與資料仍由既有 config／mock 提供；沒有刪除使用者紀錄或更改獎項機率。新紀錄另存 icon，舊紀錄依獎品名稱查找圖示；查無對應時顯示裝飾符號。美術原稿為 PNG 點陣圖；頂部圖示則為可編輯 SVG 路徑。

以上圖片為本機瀏覽器證據；發布後另檢查正式站。公開站 Playwright 使用容器的憑證忽略設定，正常 TLS 驗證的 curl 另外比對正式檔案。
