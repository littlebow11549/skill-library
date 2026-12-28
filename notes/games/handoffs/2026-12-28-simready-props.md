# E49｜SimReady 現成道具搜尋、減面與貼圖合批（研究）

日期：2026-12-28。收件狀態：原文、工具說明、關鍵程式及索引已讀；只讀取公開 metadata／索引，沒有安裝或執行第三方腳本、下載模型、轉 glTF、修改或部署遊戲。以下是新需求的候選做法，不是已驗收的正式工具。

## 來源與實際核對

- [Yzz 歪日記原文](https://www.threads.com/@note_yzproject/post/DhcQHhnIwcd) 分享自行製作的工具。
- [nvidia-simready-3d](https://github.com/typeu910722-gife/nvidia-simready-3d/tree/c2b926c5adcc480fd684114f5251a5da1865422b)（非 NVIDIA 官方工具，MIT）。核對 README、SKILL.md、scripts/sr.py、scripts/library.py、scripts/kit.py、web/props.js、tests/test_search.py；以該提交為研究基準。
- [NVIDIA SimReady Assets 官方資料集](https://huggingface.co/datasets/nvidia/simready-assets/tree/c87614185fef57102b9c9dc1d44b5fa7a2a5d844)；官方頁標示 3,285 個 USD 資產、506 GB、CC BY 4.0。另用自行撰寫的只讀程式解壓作者的 index.json.gz（254,469 bytes），核對 3,285 筆，不是實際搜尋精準度測試。
- [塑膠箱單件 packaging metadata](https://huggingface.co/datasets/nvidia/simready-assets/blob/c87614185fef57102b9c9dc1d44b5fa7a2a5d844/storage_crate_plasticBlack_a01/com.nvidia.simready.packaging.json) 確認該件 CC-BY-4.0、package ID 與 hash；不代表逐件已檢查。[CC BY 4.0 條款摘要](https://creativecommons.org/licenses/by/4.0/)允許商用和修改，須適當署名、連結授權、註明改動，且不得暗示原作者背書。
- [SimReady Central 官方規格](https://docs.omniverse.nvidia.com/simready/latest/simready-central.html)：USD 結構、物理標記與驗證為模擬準備，並非自動成為手機遊戲可用資產。其他供應者的資料集不可一律視為同一授權。

## 方法與限制

先讀 E45／E46（場景構圖、材質）及 threejs-gltf-loading、threejs-materials-lighting、performance-optimization。通用、靜態環境道具優先從可商用既有素材庫找，不用基本幾何體硬湊，也不為現有的核准資產重建或扣 Tripo 點；專屬角色、守護獸、奇幻武器造型、整棟建築、地形與遊戲專屬地標維持原畫及專屬製作流程。

1. 先列該關主視覺、材質、尺寸、可走區、現有道具缺口、下載與執行預算。以作者 find／cats 查名目，再用 show 只取縮圖選材；命名與中文詞典／風格標籤不等於實物，必看圖。拒收不符設計或含真品牌標誌的素材。
2. 只下載核准的少量資產，保留 USD 母檔、來源固定提交、package ID、原始 license/BOM、原始與產物 SHA256、下載量與改動說明。所有原稿留在 source，不發布大批未使用資產。作者目前 fetch 用 resolve/main，index update 排除 .json/.txt；正式流程必須另抓單件授權 metadata，固定版號，不能只靠工具產出的 credit 文案。
3. 在隔離工作目錄審查程式與依賴後再試跑（作者 check 會編譯小段 C，Windows 可能需編譯器，gpu 會下載壓縮工具；未審查不自動執行）。先取 3～5 件做 kit／sheet／compare，人眼審原型輪廓、開口、薄片、貼圖、金屬反射及同風格；低面數失真、UV 鏡射字樣、玻璃、植栽和網格不能默認通過。作者提供面數／貼圖尺寸指南，但依本作實際距離訂預算。Windows/Mac 作者未完整驗證。
4. 以共用材質圖集整合常一起出現的靜態物件（base color、normal、roughness/ORM；確認金屬與透明屬性符合目標），保留一般 glTF 及 KTX2 測試方案，避免只依賴外部 CDN，合批以房間/區塊為單位；動態物件獨立。真實大小採公尺，作者輸出 Y-up、底部中心、+X 正面，依既有遊戲座標規格轉正並量測。碰撞體只是近似盒/柱，不能覆寫已驗收地圖通路、危險區、原碰撞與觸發點。審查現有 GLTFLoader、貼圖解碼及場景卸載；不強制引進新引擎。
5. 實際遊戲鏡頭、手機尺寸 Chrome 320/390、桌機，同位置原始／新材質對照，檢查頂部與背面、落地接觸、遮擋、受光、動態與通路。記錄三角面、draw calls、貼圖展開記憶體、傳輸 bytes、首屏與 FPS（實體手機另測），原有音效、資源版本和玩法不變。只有獨立驗收後才正式使用。核對 GitHub Pages 發布尺寸；KTX2 顯卡記憶體減少不等同整站下載量同比縮小。
6. 正式版附可見素材署名與授權資訊並保留轉製方法；把授權與來源跟著資產歸檔，不把另一套全庫或工具腳本直接抄進遊戲。

## 作者的結果和本次獨立核對（兩者分開）

| 19 種道具（作者 README） | 原始 | 合批後 | 再做 GPU 壓縮 |
|---|---:|---:|---:|
| 三角面 | 1,265,604 | 9,144 | 9,144 |
| 貼圖張數 | 62 | 3 | 3 |
| 貼圖顯卡記憶體 | 1,915 MB | 64 MB | 16 MB |

上表為作者測試，尚未在我方電腦重現。約 99.28% 三角面減少、最終貼圖顯卡記憶體減少約 99.16%；不可當所有模型的效能保證。作者街角雜貨攤展示 203 個擺放實例，靜態合批一個網格，但實際渲染包含陰影及其他通道，不能宣稱整個遊戲只有一次 draw call。來源：[README](https://github.com/typeu910722-gife/nvidia-simready-3d/blob/c2b926c5adcc480fd684114f5251a5da1865422b/README.md)。

獨立索引抽樣只確認檔名、縮圖存在及作者索引列出的原始檔容量（非實測下載、非產物大小）：塑膠箱 37.8 MB、復古木椅 57.2 MB、立方紙箱 6.17 MB、台式書籍 6.19 MB、不鏽鋼杓 37.8 MB。產出要按需取用；不要盲目執行作者 demo（說明約 300 MB）。可先搜尋箱、櫃、工作台、木椅、食品、盆栽，依縮圖和規則挑選。

## 逐作評估（研究，未接入）

| 遊戲／用途 | 判斷 |
|---|---|
| 勇氣超人 | 高：校園、辦公室、村落及現代街景的小家具、櫃子、書籍、工具、箱子，先核對核准造型。 |
| 無盡之戰 | 高：礦道、車站、工業遺跡的一般道具；須重做對應材質與破損，保留通路與石破／守護獸等專屬內容。 |
| 星之旅途 | 有條件：驛站木椅、書籍、桌面用品、燭台等作候選，需符合暮色奇幻美學，不能直接塞入現代工業品。 |
| 衝啊小巴隊長／記憶水晶 | 有條件：未來獨立 3D 場景的通用配件可評估；現行 2D 寶石、五章關卡地標與角色維持核准設計。 |
| 庭院試玩、狗狗波特、喵來神掌等 | 有條件：花盆、庭園用品、箱籃等裝飾，只在需求新開時試用；不替換核准角色、水流或風動。 |

下一個合適任務：先以勇氣超人 3～5 件通用校園／辦公室道具作獨立測試，證據齊全才將本筆記升級成可重用執行技能。本輪 0 點、不改正式遊戲、不下載模型，不聲稱第三方工具已實測。
