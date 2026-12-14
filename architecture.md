# Abiting Pokédex 架構

現有 React 19、TypeScript、Vite 7、Tailwind 與 Wouter 架構不變。沿用紫色圖鑑介面、既有資料、樣式、依賴與 Git 歷史，不新增後端或資料庫。

`client/src/App.tsx` 以 lazy loading 載入首頁、雙語寶可夢詳細頁、about 及既有 legacy redirect。`client/src/components/BottomAnchorAd.tsx` 是自訂底部 banner 的唯一分流元件，透過 `pokemonNumbers.json` 判定編號；僅已知寶可夢的繁中路徑產生 banner。英文路徑回傳 null，因此不建立圖片、關閉按鈕或 spacer。中文保持 fixed bottom、1150 px 最大內容寬度、原圖比例、ResizeObserver 留白及關閉行為。

`InlineDetailAd.tsx` 與 `DesktopSideAds.tsx` 管理手動 AdSense；`client/index.html` 保留共用追蹤及驗證。這些與自訂 banner 移除互相獨立。

本地開發沿用 `pnpm dev --port 3000 --strictPort`，由管理系統 runtime 啟動。`client/public/manus-routes.json` 列出既有路由供管理系統預覽，不改寫站內導航或 SEO。

GitHub Pages 依 `.github/workflows/deploy.yml` 執行 `pnpm exec vite build --base=/`、`node generate-pokemon-pages.mjs` 並複製 index 至 404.html。`server/index.ts` 不參與 Pages 執行。所有既有網域與網站識別保留。
