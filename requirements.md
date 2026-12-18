# Abiting Pokédex 網站需求

網站維持 React／Vite 純前端架構，正式站為 `https://list.abitingpokedex.com`，使用 GitHub Pages；以 Vite 建置後執行 `node generate-pokemon-pages.mjs` 產生靜態頁面，不在 GitHub Pages 執行後端。中英文詳細頁、canonical 與 sitemap 使用尾斜線。

## 首頁導覽

首頁頁首的 Champions SP Calculator 右側新增「Abiting's DigiDex」按鈕，文字前加入與 Calculator 相同的閃電圖示，連至 `https://digidex.abiting.cc`，沿用 Calculator 的樣式與開新分頁行為。原 Calculator 連結不變；窄螢幕允許按鈕換行，避免溢出。

## 自訂底部 banner

所有 1,025 個英文寶可夢詳細頁移除 Fonelora location changer banner，包含原 #600–800 對照組。英文頁不顯示自訂底部 banner、關閉按鈕或對應 spacer。

繁中頁依 `client/src/data/pokemonNumbers.json` 的實際全國圖鑑編號分流，既有圖片、連結與 alt 保持不變：

| 編號 | 廣告 | 目的網址 |
| --- | --- | --- |
| #1–200 | Pokémon GO | https://app.abiting.cc/archives/4656 |
| #201–332 | AbiURL | https://abiurl.me |
| #333–555 | Pikmin | https://app.abiting.cc/archives/5672 |
| #556–677 | AbiURL | https://abiurl.me |
| #678–778 | Office | https://app.abiting.cc/archives/3932 |
| #779–887 | AbiURL | https://abiurl.me |
| #888–999 | Pokémon GO | https://coai.abiting.cc/archives/2899 |
| #1000–1025 | AbiURL | https://abiurl.me |

繁中 banner 在手機、平板、桌機均顯示，保留關閉功能。ResizeObserver 同步底部 spacer 與 banner 高度；關閉後兩者一起移除。

## 保留功能

中英文 AdSense 載入器、頁內 slot `4399239344`、至少 1700 px 的左右側欄 slot `7821030489` 不變。Google 自動廣告由使用者在 AdSense 後台管理。

保留 GA4 `G-2DDN0GHTTZ`、Ahrefs、Impact 驗證與現有 SEO。繁中所有 Champions SP 計算器連結維持 `https://abitingpokedex.com/sp-calculator-zh/`，英文及其他連結不變。
