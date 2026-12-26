# nz-first-home 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes nz-first-home`，核對收件匣和適用範圍。無可靠基準時重讀完整原文。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（**必先完整讀完第一層「願景／憲法／真人原話」與第二層「給人看的技術真相」，絕不擅改真人原話與憲法**）、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。保留既有修改。討論定案、出現隱性技術取捨、解坑或換題時依共用庫 `docs/KNOWLEDGE.md` 自動記錄重點並定期壓縮；使用者說「`收尾`」時依共用庫標準收尾 SOP 一次完成交接、知識更新、未提交盤點、釋鎖與共通規範建議。新偏好依共用流程維護，不在多個專案重複改寫。
- 只有本產品負責窗口可依授權改本產品。直接討論、指定文件化、疑慮、取捨與回顧依共用庫的私人工作紀錄規範辦理。先累積的事項待確認後才施工。跨案問題回報，不代改其他 App。
- 每次交付內容修改後先核對 `origin/main`，第一次預覽前執行 `node tools/prepare-preview.mjs` 編下一版並建置單檔，再跑 `node --test tools/verify.mjs`，確認離線檔與來源同步。用 `node tools/preview.mjs` 預覽。

## 本專案特有規範與地區分類（NZ / (A) 類硬地區限定）

- **地區分類**：本專案屬於 `webapp-kit/languages.md` 定義之 **(A) 類硬法規／硬格式地區限定 App**，地區代碼（ISO 3166-1 alpha-2）為 **`NZ`**，公開清單 `webApps` 標記為 `data-region="NZ"`。
- **介面語系策略**：Beta 期產品內文 UI 支援英文（`en`），首選瀏覽器語系不支援時自動回退至 `en`；公開清單 `tools/directory-names.json` 已填齊全部 18 語系簡短在地名稱並註明紐西蘭（New Zealand / NZ）。轉正前可依 `languages.md` 評估補齊 18 語系 UI。
- **目前版號狀態**：首版標記為 `v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。
- **雙導流按鈕與白名單**：
  - 作品主頁連結（`id="moreApps"`）固定指向 `https://peterkuo.github.io/webApps/`，只放「？」彈窗底部，不放主頁。
  - 分享按鈕（`id="shareBtn"` 與 `id="copySummary"`）依 `R053` 放於主頁結果卡片高動機處。
  - `offline.html` 保留 `#moreApps` 與 `#feedback` 連結，且列入 `tools/verify.mjs` 與 `tools/history.mjs` 精確白名單。
- **免責底線**：主畫面結果區與「？」說明頁須清楚標示「僅供本機試算參考，非正式法律／稅務／財務意見」及 2025–2026 年紐西蘭官方法規常數依據（KiwiSaver 首購提領須留至少 NZ$1,000、RBNZ LVR 頭期款層級與 2025 年 12 月放寬後速度限制、RBNZ DTI 自住 6 倍／投資 7 倍上限與新建案豁免）。
