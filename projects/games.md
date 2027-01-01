# games

適用：《記憶水晶》《勇氣超人》《無盡之戰》《星之旅途》與新作的新頁面、新元件、換主題、改版、新動效、新美術需求。
先看：該遊戲最新交接、已核准的基準圖與 [採用鐵則](../notes/games/ADOPTION.md)。已定案的沿用。
關鍵一刻怎麼想：玩家按下後最在意哪一刻，例如命中或揭曉。
界線：遊戲專用的技能、收件與逐作紀錄仍在 games 的 game-library，先用它的查詢指令找，再看這裡。

「可用筆記」的編號見 [學習筆記](../NOTES.md)。

| 要做的事 | 先讀 | 可用筆記 |
|---|---|---|
| **開新遊戲、大改版（鐵則，必查）** | [game-toolbox](../skills/game-toolbox/SKILL.md) 填一頁簡報與工具選用表，再接 [game-workflow](../skills/game-workflow/SKILL.md) | N01 |
| 角色設計、三視圖 | [E14 三視圖、四視圖、非人型綁骨與動作驗收](../notes/games/handoffs/2026-12-22-t-pose.md)、[E42 法線參考](../notes/games/handoffs/2026-12-23-library-cel-normal-reference.md) | N01 N14 |
| T 字三視原稿分檔、手指邊界與模型回傳 | [E62 三視圖分檔與 Tripo 接件](../notes/games/E62-turnaround-slicing.md) | |
| 人形步態、支撐腳、衣襬、手肘變形與握把對位 | [E30 步頻、綁骨與蒙皮](../notes/games/handoffs/2026-12-22-library-pet-gestures.md)、[E47 連續中斷、走跑接招與網格拉伸檢查](../notes/games/handoffs/2026-12-26-interrupted-animation-blends.md)、[E50 無裂縫減面、單次綁骨與動作證據](../notes/games/handoffs/2026-12-28-welded-mesh-rig-qa.md) | — |
| 多尾、多肢、飛行與縮殼守護獸 | [E51 截面驗數、零點局部修正與骨架驗收](../notes/games/handoffs/2026-12-28-guardian-branch-count-rig.md)、[E50 焊接減面](../notes/games/handoffs/2026-12-28-welded-mesh-rig-qa.md) | — |
| 特效檢視與版本複審、關節擠壓、穿插、角色分階光影、高解析材質、臉手分區與遠景模型、戰鬥流暢度、幀間隔採樣與實例裁切 | [E53 檢視與匯出流程](../notes/games/handoffs/2026-12-29-auditable-art-review.md) |
| 自由飛行、地表分級、姿態跳變、物理時鐘、逐幀錄影、互動回放與預編譯 | [E54 自由飛行](../notes/games/E54-flight-camera-terrain.md) |
| 直橫轉向、三段視角、手機安全區、航點留白、工具列伸縮與繪製幀間隔 | [E55 三段視角](../notes/games/E55-camera-modes.md) |
| 多語字標、原件與圖案對位、手機長名稱和左右按鈕 | [E56 多語字標](../notes/games/E56-localized-title.md) |
| 飛行聲場、衝刺疊加與姿勢保持、語音避讓、撞擊震動、分段震感與取消 | [E57 飛行聲場與淨空](../notes/games/E57-airflow.md) |
| 雙技能冷卻、空中事件、護盾最後一步、拾取、密技榜單、長按放手誤觸、慢速載圖、流星與航道遮擋 | [E63 雙技能與隨機事件](../notes/games/E63-dual-skills.md) |
| 掠水尾流、重力飛沫、岸界、水面深度及動態畫布 | [E58 水面與地形遮擋](../notes/games/E58-water-depth.md) |
| 開放圖資、地標投影、街廓批次、航圖、離線重試與授權 | [E59 開放圖資製作可飛行城市](../notes/games/E59-public-map.md) |
| 模型像不像設計圖、收模型交件、反覆修模型 | [model-outline-check](../skills/model-outline-check/SKILL.md)，量不到質感，仍要看圖 | N01 N14 |
| 反覆試玩、輪數、進場語言、逐幀比對、離線播放器及章節對時 | [E60 試玩循環與語言規則](../notes/games/E60-playtest-loop.md) |
| 程序植栽、近景花海、翻沙、樹影、海面反射視錐與街廓分塊排序 | [E61 用程式長出自然物](../notes/games/E61-code-made-nature.md) | N11 N12 N13 |
| 招式、命中、首領演出 | [E44 證據式製作](../notes/games/handoffs/2026-12-24-library-mengto-method.md)、[game-feel](../skills/game-feel/SKILL.md)、[evidence-method](../skills/ui-craft/references/evidence-method.md) | N03 N04 N05 N06 N24 · [E47 中斷混合](../notes/games/handoffs/2026-12-26-interrupted-animation-blends.md) |
| 抽卡、開箱、結算 | [E44 證據式製作](../notes/games/handoffs/2026-12-24-library-mengto-method.md)、[game-ui-art](../skills/ui-craft/references/game-ui-art.md) | N04 N05 N06 N20 |
| 3D 場景製作、鏡頭、實機驗收、跨部門交接 | [game-3d-scene-qa](../skills/game-3d-scene-qa/SKILL.md) 先填[規格單](../skills/game-3d-scene-qa/references/brief.md)，檢查[近景、風場、水流、材質和速度](../skills/game-3d-scene-qa/references/production.md)。自由視角三點各八向，用 20 項量測與[離線工具](../skills/game-3d-scene-qa/scene-review.html)留證。同一機位回歸另接 [scene-review](../skills/scene-review/SKILL.md)。 |
| 場景、材質、光影 | [E52 氛圍圖集、灰階遮罩與透明接縫](../notes/games/handoffs/2026-12-28-atmosphere-atlas-qa.md)、 [E46 場景逐房、模型對照與命中幀](../notes/games/handoffs/2026-12-26-scene-match.md)、[E45 關卡底材分層](../notes/games/handoffs/2026-12-26-layered-terrain.md)、[threejs-materials-lighting](../skills/threejs-materials-lighting/SKILL.md)、[level-design](../skills/level-design/SKILL.md) | N08 N10 N22 · [E48 分段遭遇與通路](../notes/games/handoffs/2026-12-27-horde-gates.md) |
| 通用 3D 道具、模型減面、圖集合批 | [E49 SimReady 素材庫（研究）](../notes/games/handoffs/2026-12-28-simready-props.md)、[threejs-gltf-loading](../skills/threejs-gltf-loading/SKILL.md)、[performance-optimization](../skills/performance-optimization/SKILL.md)、[E50 無裂縫減面、單次綁骨與動作證據](../notes/games/handoffs/2026-12-28-welded-mesh-rig-qa.md) | N22 |
| 環境動態、拖尾 | [threejs-aaa-vfx-builder](../skills/threejs-aaa-vfx-builder/SKILL.md) | N11 N12 N13 |
| 做新招式特效、調色、截圖檢查 | [E63 特效工作台與配方檔](../notes/games/E63-vfx-bench.md)、[threejs-aaa-vfx-builder](../skills/threejs-aaa-vfx-builder/SKILL.md) | |
| 遊戲介面、HUD、背包 | [E40 角色對話與雙方喊招](../notes/games/handoffs/2026-12-22-library-speech-layer.md)、[threejs-game-ui-designer](../skills/threejs-game-ui-designer/SKILL.md)、[game-ui-art](../skills/ui-craft/references/game-ui-art.md)、[mobile-viewport](../skills/ui-craft/references/mobile-viewport.md) | N02 N16 N19 · [E13 多語重整](../notes/games/handoffs/2026-12-22-theme-controls.md) |
| 音效、配樂 | [E32 音效搜尋](../notes/games/handoffs/2026-12-22-library-sound-sources.md)、[本機配樂 ACE-Step](../skills/game-toolbox/references/tools-2026-12-30.md) | N07 |
| 給 GPT 的美術需求 | [素材設計鐵則](https://github.com/littlebow11549/games/blob/HEAD/AGENTS.md)、[製作流程](https://github.com/littlebow11549/games/blob/HEAD/docs/GAME_DEV_PROCESS.md) | N01 N14 N15 |
| 效能 | [performance-optimization](../skills/performance-optimization/SKILL.md) | N12 N22 |
| 換引擎、裝新工具 | [game-toolbox](../skills/game-toolbox/SKILL.md)、[E41 工具對照](../notes/games/handoffs/2026-12-23-library-oss-game-stack.md) | — |
