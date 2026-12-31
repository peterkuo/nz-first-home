# 產品評審報告 — `nz-first-home`（NZ First Home & DTI Check）

- **評審日期**：2026-12-27（多觀點產品評審團 2.0 · 批次 B6-B）
- **綜合評分**：**88 / 100**（🟡 堪用待打磨｜微調手機操作列與補 R105 後可達 90+）
- **地區與版本**：`data-region="NZ"`（硬法規地區限定，UI `[en]`、`v001 · Beta`）

## 五維評分

| 構面 | 分數 | 評語 |
|---|---:|---|
| 價值與痛點契合 | 92 | 整合 KiwiSaver 首購提領（保留 $1,000）、RBNZ LVR 與 DTI 門檻，4 種合法身份互斥設計防呆佳 |
| 視覺品味與克制 | 89 | 紙面風格一致、等寬數字清晰，SVG 瓶頸圖具資訊價值 |
| 跨端版面與實機體驗 | 84 | 桌機清爽；手機結果卡 `Copy summary` 折成兩行且 `Reset` 單獨落到下一排，頂列 `hdrH=97` 偏高 |
| 技術體質與離線隱私 | 88 | 零錯誤、零 CDN、離線單檔完整，缺 R105 `!important`（live `hidViol=0`） |
| 雙導流與規範合規 | 91 | `#moreApps` 放「？」底部，`#shareBtn` 依 R053 放主頁結果卡，合規 |

## 底線核查（R105 / R110 / R042）
- **R105**：⚠️ 缺 `[hidden] { display: none !important; }`（實機 `hidViol=0`）。
- **R110 / R042**：✅ `#moreApps` 僅在「？」底部，`#shareBtn` 置於主頁結果區符合帶參數試算工具分流。
- **尊重 `KNOWLEDGE.md`**：尊重 4 種互斥 NZ 買家模式與 New Build DTI 雙重提示，不建議拆成自由勾選以免產生非法組合。

## 實機截圖觀察（Desktop 1280×800 / Mobile 390×844）
- **桌機**：最大可購屋價 `NZ$595,000` 與 4 組身分卡整齊對稱，零破版。
- **手機**：`Share result` 與 `Copy summary` 併排導致 `Copy summary` 折成兩行、`Reset` 孤立於下方；加上單語 `Automatic` 下拉佔去頂列第二排。

## Top 3 高槓桿優化建議
1. **優化手機結果卡按鈕列**：改為精簡文案（如 `Share` / `Copy` / `Reset`）或合理分欄，避免 `Copy summary` 折行與 `Reset` 落單。
2. **補齊 R105**：新增全域 `[hidden] { display: none !important; }`。
3. **精簡單語頂列**：移除 Beta 期無實質語系可切換的 `#language` 下拉，釋放手機首屏高度。
