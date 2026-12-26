# nz-first-home 知識庫

## 🎯 願景、憲法與真人原話
- **產品定位**：專為紐西蘭（`NZ`）首購族與買房規劃者設計的本機零上傳試算工具，把 **KiwiSaver 首購提領（保留 NZ$1,000 下限）**、**RBNZ LVR 頭期款層級**與 **RBNZ DTI（自住 6 倍／投資 7 倍）** 三道門檻整合在同一張瓶頸雷達圖，一秒看懂自己卡在頭期款還是收入倍數。
- **品味憲法**：依 `webapp-kit/docs/TASTE.md` 採極簡低彩度紙面風格、純線條 SVG 圖示（零廉價 emoji）、等寬數字不抖動、首屏立即可用、手機觸控 ≥ 44×44px。

## 💡 給人看的技術真相與決策依據
- **為何把 4 種紐西蘭身份做成互斥模式而非自由交叉勾選**：Kāinga Ora First Home Loan（5%）與 KiwiSaver 首購提領僅限自住首購（Owner-Occupier），投資客依法不得動用 KiwiSaver 首購提領；用 4 個真實可行的 NZ 情境預設（`Owner · Existing`、`Owner · New Build`、`First Home Loan`、`Investor · Existing`）能避免出現不合法組合。
- **新建案（New Build）的 DTI 雙重提示**：依 RBNZ 規範新建案豁免 DTI 硬上限，但紐西蘭商業銀行仍會執行高利率壓力測試（Servicing test）；因此在圖表與結果欄仍保留 6 倍 DTI 參考線與超標提醒，既不假裝被 RBNZ 擋下，也不讓買家忽略還款風險。
- **分享按鈕防頭盔測試卡住**：`#shareBtn` 在 `navigator.webdriver` 為真時跳過原生 `navigator.share` 直接走剪貼簿複製提示，避免無頭瀏覽器自動化煙霧測試被系統分享彈窗卡住。

## ⭐ 核心決策與踩坑解法
- `calc.js` 採純函式＋UMD 匯出（`typeof module !== 'undefined'`），同時供瀏覽器與 `tools/verify.mjs` 邊界單元測試驗證。
- `tools/directory-names.json` 須填齊 18 語系簡短名稱並註明紐西蘭地區；產品內文 Beta 期維持 `en`（不支援語系回退 `en`）。

## 📥 近期收件區
- （2026-12-27）Phase 2 `v001 · Beta` 首版完成，待 GH 發布員統一建倉與投遞公開清單。
