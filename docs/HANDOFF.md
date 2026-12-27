# nz-first-home 接手紀錄

## 專案定位與地區標記
- **產品名稱**：NZ First Home & DTI Check（中文：紐西蘭首購 KiwiSaver 與 DTI）
- **Slug / Repo**：`nz-first-home` / `peterkuo/nz-first-home`（預計）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`NZ`**（公開清單 `webApps` 標記 `data-region="NZ"`）。
- **語系政策**：Beta 期產品內文 UI 支援英文（`en`），不支援之首選語系自動回退 `en`；`tools/directory-names.json` 已填齊全部 18 語系簡短名稱並註明紐西蘭（New Zealand / NZ）。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，保留 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`）精確白名單連結，含完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nz-first-home --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nz-first-home
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：**已完成乾淨本機 `git commit`（分支 `main`）與本機清單登記，待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**。
- **預計儲存庫**：`https://github.com/peterkuo/nz-first-home`（Public，主分支 `main`，Pages 根目錄 `/`）
- **預計正式網址**：`https://peterkuo.github.io/nz-first-home/`
- **Local 測試清單**：已透過 `catalog.mjs --add nz-first-home "NZ First Home & DTI Check"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（`v001`，同步產出零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 KiwiSaver $1,000 下限、RBNZ LVR 層級、6×/7× DTI 邊界、`(A)` 類 `en` 語系回退、18 語 `directory-names.json`、`#moreApps` 與 `#feedback` 離線白名單及 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nz-first-home --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nz-first-home`（併發閘門保護下）：PASS（5/5 gates）
- 無頭 Edge 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`file://offline.html`、4 模式切換、Reset + Undo、`?` 彈窗 `#moreApps` 與 `#feedback`）：PASS（0 溢位、0 遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 模型依據（2025–2026）：
  - **KiwiSaver First Home Withdrawal**：須保留至少 NZ$1,000 帳戶餘額（僅限自住首購，投資物件不可提領；註明 Kāinga Ora First Home Grant 已於 2024 年 5 月停辦）。
  - **RBNZ LVR 頭期款層級（含 2025 年 12 月速度限制放寬）**：自住現房標準 20%（銀行享 25% 低頭期款 <20% 額度）、新建案享 LVR 豁免（銀行常見 10%–20%）、Kāinga Ora First Home Loan 5%（LVR 豁免）、投資現房標準 30%（銀行享 10% 低頭期款額度）。
  - **RBNZ DTI 收入倍數上限**：自住 **6×** 年總收入、投資 **7×** 年總收入（計入現有學貸、車貸與信用卡額度；新建案豁免 RBNZ DTI 硬上限，仍受銀行還款能力審查）。

## 已知限制與下一步
- 各紐西蘭商業銀行仍會以測試利率（serviceability test rate）審查實際還款能力，高於 RBNZ 宏觀審慎上限者未必核貸；Kāinga Ora First Home Loan 亦受地區房價與年收入上限規範。
- 本對話收尾後，交由常駐窗口「GH 發布員」單線建立 GitHub 倉、推送 `main`、啟用 Pages 與投遞 `directory-queue`（帶 `data-region="NZ"` 與 `Beta` 標記）。
- 日後轉正（移除 `Beta`）前，須通過 5 角色黑盒假人驗貨（Persona QA）並評估補齊 18 語系 UI。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T23:58:40.903Z
- **GitHub 儲存庫**：https://github.com/peterkuo/nz-first-home（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/nz-first-home/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs nz-first-home --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
