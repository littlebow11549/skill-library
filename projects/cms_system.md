# cms_system

適用：CMS 各版前台、Studio 與活動頁的新頁面、新元件、換主題、改版、新動效、新美術需求。
先看：該版本的 token、`docs/EVENT_THEME_RESKIN.md` 與活動的鎖定規格。已定案的沿用。
關鍵一刻怎麼想：玩家最在意哪一秒，例如撕開到看見獎品。
界線：主題美術鐵則優先。共用配置、輔助按鈕、機率、扣次與發獎不因設計改動。

「可用筆記」的編號見 [學習筆記](../NOTES.md)。

| 要做的事 | 先讀 | 可用筆記 |
|---|---|---|
| 活動含即時 3D 場景或自由鏡頭 | [game-3d-scene-qa](../skills/game-3d-scene-qa/SKILL.md) 的取景表、可達性與效能抽樣，固定視角可用 fixed 模式。 |
| 新活動頁、換主題 | [event-workflow](../skills/event-workflow/SKILL.md)、[docs/EVENT_THEME_RESKIN.md](../notes/cms/event-theme-reskin.md)、[game-ui-art](../skills/ui-craft/references/game-ui-art.md) | N01 N02 N03 N04 |
| 開包、開箱、轉盤、開獎演出 | [event-workflow](../skills/event-workflow/SKILL.md)、[evidence-method](../skills/ui-craft/references/evidence-method.md) §3～§4、[three-d](../skills/ui-craft/references/three-d.md) | N04 N05 N06 N07 |
| 3D 道具、材質、金屬框 | [three-d](../skills/ui-craft/references/three-d.md)、[texture-depth](../skills/ui-craft/references/texture-depth.md) | N08 N09 N10 |
| 環境動態（花瓣、星星、風沙） | `CLAUDE.md` 主題美術鐵則 7、[modern-css-motion](../skills/ui-craft/references/modern-css-motion.md) | N11 N12 N13 |
| 吉祥物、人物動畫 | [character-motion-rabbit](../skills/character-motion-rabbit/SKILL.md)（必讀） | N04 N14 |
| 給 GPT 的美術需求單 | [event-workflow](../skills/event-workflow/SKILL.md)、[docs/ASSET_STANDARD.md](https://github.com/mootech-asia/cms_system/blob/main/docs/ASSET_STANDARD.md)、[docs/GPT_TAKEOVER.md](https://github.com/mootech-asia/cms_system/blob/main/docs/GPT_TAKEOVER.md) | N01 N14 N15 |
| 音效、配樂 | [event-workflow](../skills/event-workflow/SKILL.md) 音效來源、[game-ui-art](../skills/ui-craft/references/game-ui-art.md) 末段 | N07 |
| 活動裡的狀態列、道具列、浮動面板 | [game-ui-art](../skills/ui-craft/references/game-ui-art.md)、[mobile-viewport](../skills/ui-craft/references/mobile-viewport.md) | N16 |
| 一般頁面版面、首頁區塊 | [layout-composition](../skills/ui-craft/references/layout-composition.md)、[responsive-fluid](../skills/ui-craft/references/responsive-fluid.md)、[systems](../skills/ui-craft/references/systems.md)、[techniques](../skills/ui-craft/references/techniques.md)、[repo-tokens-map](../skills/ui-craft/references/repo-tokens-map.md) | N02 N17 |
| 卡片、按鈕、面板質感 | [texture-depth](../skills/ui-craft/references/texture-depth.md)、[micro-interactions](../skills/ui-craft/references/micro-interactions.md) | N10 N18 N19 |
| 進場、轉場、捲動動效 | [craft-polish-motion](../skills/ui-craft/references/craft-polish-motion.md)、[modern-css-motion](../skills/ui-craft/references/modern-css-motion.md) | N17 N20 |
| 跑馬燈 | [inspiration-sources](../skills/ui-craft/references/inspiration-sources.md) §3 | N21 |
| 換膚、深色主題、狀態色 | [dark-casino](../skills/ui-craft/references/dark-casino.md)、[color-derivation](../skills/ui-craft/references/color-derivation.md)、[repo-tokens-map](../skills/ui-craft/references/repo-tokens-map.md) | N02 |
| 儲值、提款、註冊表單 | [trust-fintech](../skills/ui-craft/references/trust-fintech.md)、[dark-patterns](../skills/ui-craft/references/dark-patterns.md)、[responsible-play](../skills/ui-craft/references/responsible-play.md)、[aria-patterns](../skills/ui-craft/references/aria-patterns.md) | N02 |
| 複製、分享按鈕 | [clipboard-feedback](../skills/ui-craft/references/clipboard-feedback.md) | — |
| 紀錄表格 | [data-tables](../skills/ui-craft/references/data-tables.md)、[i18n-layout](../skills/ui-craft/references/i18n-layout.md) | — |
| 彈窗、分頁、下拉 | [native-components](../skills/ui-craft/references/native-components.md)、[aria-patterns](../skills/ui-craft/references/aria-patterns.md) | N17 |
| 錯誤、空狀態、通知文案 | [ux-writing](../skills/ui-craft/references/ux-writing.md)、[i18n-layout](../skills/ui-craft/references/i18n-layout.md) | — |
| 載入與速度 | [skeleton-loading](../skills/ui-craft/references/skeleton-loading.md)、[perceived-performance](../skills/ui-craft/references/perceived-performance.md)、[asset-runtime-performance](../skills/ui-craft/references/asset-runtime-performance.md) | N22 |
| 「看起來普通、雜、廉價」 | [diagnose](../skills/ui-craft/references/diagnose.md)、[evidence-method](../skills/ui-craft/references/evidence-method.md) §2 | N02 N03 |
| 新版本骨架 | [cms-scaffold](../skills/cms-scaffold/SKILL.md)、[repo-tokens-map](../skills/ui-craft/references/repo-tokens-map.md) | — |
| 截圖、驗收、交件 | [evidence-method](../skills/ui-craft/references/evidence-method.md)、[scripts/pre-report-check.sh](https://github.com/mootech-asia/cms_system/blob/main/scripts/pre-report-check.sh) | N03 N23 |
