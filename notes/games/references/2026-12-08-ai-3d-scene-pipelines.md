# AI 製作 3D 遊戲場景的流程研究（Blender／Tripo／MCP）

整理日期：2026-12-08。起因：勇氣超人 3-0 試做的 3D 模型像玩具，使用者提供三份參考，要求研究別人怎麼做到。

## 來源與取得方式
| 來源 | 取得方式 | 未取得 |
|---|---|---|
| Lummox（X）「Claude Code + Blender」日本城堡貼文 | 使用者截圖 | 原文與影片（X 需登入，本環境讀不到） |
| YouTube「AI 生成 3D 遊戲場景：Codex + Blender 三維模型方法與 HD-2D 實戰教學」 | 標題（oEmbed）＋使用者截的 8 張畫面 | 影片其他段落、字幕 |
| [mcp-for-blender（原 blender-mcp）](https://github.com/ahujasid/mcp-for-blender) | 讀 README | 工具表後半段 |
| [Poly Haven API](https://api.polyhaven.com/assets?type=models) | 本環境實測可連線，可列出與下載 | — |
| Blender Studio 風格化建模文章 | 403，未讀到 | 全文 |

## 三條做法

### A. 概念圖 → 拆單體道具 → Tripo 轉模型（影片中 @zer0point_eth 的流程）
1. **截實機畫面疊畫**：截引擎裡的實際畫面，用 AI 圖像直接在上面畫綠洲、岩石。概念圖因此和遊戲鏡頭角度完全一致。
2. 定稿。
3. **拆成 20 多張單體道具圖**（白底），用 Tripo Agentic Canvas 批次生成：每件約 5,000 面四邊形、附 2K **無光照**貼圖的 GLB。
4. 擺進 Godot，與概念圖左右拉簾對比。他一個下午做完一整片沙漠區域。

重點：模型和貼圖都是 AI 由圖生成，不是手工或用程式拼；貼圖不含光照，明暗由畫風本身表現，引擎只加簡單的光和陰影。

### B. Python 驅動 Blender，用程式把零件一件件組起來（Lummox）
- 工具：Blender MCP（讓 Claude 操作開著的 Blender）、Codex 或 Claude Code 寫建造指令碼、glTF 匯出、放進 Godot 或 Three.js。
- 關鍵一句：**「第一版看起來像玩具，所以我讓它把 7,648 片屋瓦一片一片鋪上去。」**擺脫玩具感靠的是把真實的零件結構做出來（瓦、樑、柱、窗格），用程式大量重複，而不是放一塊大方塊。
- 他的另一則貼文（動畫）：先畫前、側、背參考，再建模、綁骨架，讓 Claude Code 處理重複性的設定。
- 另一位 13 年經驗的開發者也公開類似流程：描述資產 → Python 在背景驅動 Blender → 輸出含骨架、動畫、碰撞體的 .glb。

### C. mcp-for-blender：把 A 和 B 接在一起
- Claude Code 安裝方式：`claude mcp add blender uvx mcp-for-blender`，Blender 裡啟用外掛並按 Start MCP Server。
- 提供的工具：
  - `execute_blender_code`：執行 Python。
  - `look`：多角度、多種著色模式看畫面，讓 AI 能「看著改」。
  - `generate_3d`：一次呼叫就用 Tripo、Hunyuan3D、Rodin 或 Meshy 生成並匯入模型。
  - `search_assets`／`import_asset`：從 Poly Haven、Sketchfab、Poly Pizza 搜尋與匯入素材。
- 金鑰：Poly Haven 免金鑰；Tripo、Meshy 等要自己的金鑰或付費方案；Sketchfab、Hunyuan3D 要金鑰。
- 注意：socket 沒有驗證，只能在本機使用；預設會回傳匿名使用統計，可用 `DISABLE_TELEMETRY=true` 關閉。

## 對照本 repo 的現況（3-0 試做）
| 項目 | 我們目前 | 參考做法 | 差距 |
|---|---|---|---|
| 概念圖 | AR-001 概念圖，角度和遊戲鏡頭不同 | 從實機截圖疊畫 | 要改成從遊戲畫面疊畫 |
| 道具模型 | 程式或 Blender 拼基本形狀 | Tripo 由單體圖生成 | 有機、複雜的造型要改用 Tripo |
| 結構件 | 一面隔板就是一個方塊 | 零件一件件組、大量重複 | 要做到布面、框、腳座、接縫、拼塊這種細度 |
| 貼圖 | 程式畫的紋理加即時光 | 2K 無光照手繪貼圖 | 改用無光照貼圖 |
| 檢查 | 算圖後看一張 | 多角度看、拉簾對比 | 加上拉簾對比 |

## 本環境實測
- Blender 5.3 可用 `pip install bpy` 在背景執行，原型見 `02_brave_guy/proto/office30-blender/`。
- Poly Haven API 可連線，有 522 個免費 CC0 模型，其中與室內相關的約 200 個（椅、桌、櫃、檯燈、盆栽、書、筆電、相框等）。這些是寫實掃描風格，跟手繪概念圖不同，只適合拿來試結構或測比例。
- Tripo：本環境沒有金鑰。可用使用者電腦上的本地 Claude 對話透過 Chrome 操作已登入的 Tripo，或提供 API 金鑰。

## 建議採用的流程（待使用者決定）
1. 截 3-0 遊戲畫面，GPT 疊畫出定稿概念圖。
2. GPT 拆成單體道具圖（白底、無光照）。
3. 道具用 Tripo 轉成 GLB；牆、隔板、地板這類結構件由 Blender 指令碼按零件組裝。
4. 在 Three.js 擺放，碰撞取道具底座，與概念圖做拉簾對比後交使用者驗收。

## 追加：已安裝的外部技能（2026-12-09）
來源 [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills)（Apache-2.0）。從 79 個中挑出 8 個跟本 repo 有關的，原樣複製到 `.claude/skills/`，各資料夾附 LICENSE、NOTICE、SOURCE.txt：
- `threejs-scene-setup`、`threejs-gltf-loading`、`threejs-materials-lighting`：Three.js 場景、GLB 載入（Tripo 模型進遊戲會用到）、材質與燈光。
- `create-game-assets`：美術風格指南、資產品質檢查、3D 由概念到遊戲的流程（含碰撞用簡化代理模型、LOD、GLB）。
- `level-design`、`camera-systems`、`game-feel`、`performance-optimization`。
- 安裝前已掃描，沒有網路或執行外部指令的程式碼；`create-game-assets/scripts/` 只依賴 Pillow。
- 2026-12-30 再查：已增為 82 項左右，新增的 game-loop 重點收在 [E60](../E60-playtest-loop.md)，其餘沒有新增安裝。
- 這套技能沒有 Blender 建模、Tripo 等 AI 3D 生成、HD-2D 的內容，這部分仍依本筆記的流程 A～C。

## 追加：用程式碼做 3D 影片的技能 nano-code2video（2026-12-25）

起因：使用者提供 [图图 Elle 的 X 貼文](https://x.com/Elleelledu/status/2136317568814358713)，主題是「AI＋Blender 建模為什麼有塑膠味，8 個開源 3D 技能」。
**取得範圍**：只從 X 官方嵌入介面讀到開頭與第 1 個技能名稱。第 2～8 個、貼文說的塑膠味原因、附圖都沒讀到，拿到截圖再補。
**查證方式**：第 1 個技能讀了四篇報導，沒有直接讀原始倉庫，也沒有安裝或試跑。以下狀態都是「讀過（二手）」。

| 項目 | 內容 |
|---|---|
| 是什麼 | NVIDIA 研究團隊放在 `NVlabs/nanolize` 的技能，Apache-2.0。教代理寫程式算出影片，不是影片生成模型 |
| 支援 | Python 2D、GLSL、Blender、Three.js／Canvas、C++、程式音效 |
| 做法 | 先鎖解析度、幀率、秒數與亂數種子；所有鏡頭寫在一張表；6～8 張關鍵格拼成一張看一兩次；完整算圖一次；最後用 ffprobe 加一張拼圖檢查 |
| 省多少 | 開發者自己的 23 組比較：平均程式碼少 51.4%、token 少 68.7%、花費少 53.2%。部分組別沒有盲測畫質，沒有公布時間 |
| 另有多代理版 | 需要 Linux Slurm 叢集與 Blender 4.5 LTS。10 秒 540p 影片要 96～171 分鐘、1.5～2.13 億輸入 token；40 秒拉力賽車示範用了 515 個代理、約 4,500 美元 |

**對我們的判斷**
- 可用：遊戲過場、宣傳短片、特效預覽的檢查流程，見 [NOTES](../../../NOTES.md) N24。
- 不用：多代理版。成本與設備不符，與「適度派代理」的規則衝突。
- 不解決塑膠味：這個技能省的是 token 與程式碼量，查到的報導沒有說它改善材質。塑膠味照 N08（反射光板、粗糙度變化、倒角）與本檔 B 段（把真實零件結構做出來）處理。
- 安裝前注意：整包複製會連帶裝上常駐的 `nano-coding`，只要影片就單獨複製 `nano-code2video`；先審查內容再裝。

來源：[AI News on X](https://ai-on-x.takushio2525.com/en/articles/20261224-nvidia-nano-code2video-skill/)、[XERJ](https://xerj.org/science/nvidia-nano-code2video)、[i10X](https://i10x.ai/news/nvidia-nano-code2video-open-source-3d-blender-agent-harness-results)、[The Decoder](https://the-decoder.com/nvidias-open-source-nano-code2video-agent-turns-code-into-editable-3d-scenes/)
