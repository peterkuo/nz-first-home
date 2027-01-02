'use strict';

const messages = {
  en: {
    title: 'NZ First Home & KiwiSaver Calc (2026)',
    skipToMain: 'Skip to calculator',
    appName: 'NZ First Home & KiwiSaver',
    appSub: '3-Yr KiwiSaver · AUS Super Excl. · Kāinga Ora 5% FHL · 1.2% LMI',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone single-file HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'NZ 2026: KiwiSaver 3-Yr Rule (Leave NZ$1k, Excl. AUS Super) · Kāinga Ora FHL 5% Deposit (NZ$95k/NZ$150k Caps, 1.2% LMI) · First Home Grant $0',
    msKs: 'KiwiSaver',
    msDep: '5% Deposit',
    msLmi: '1.2% LMI',
    inputsHeading: 'KiwiSaver & First Home Loan Inputs (2026)',
    resetBtn: 'Reset',
    presetSingle: 'Single $600k',
    presetUnder3: 'Under 3 Yrs',
    presetAus: 'AUS Transfer',
    presetCouple: 'Couple $700k',
    lblKsBal: 'KiwiSaver Balance (NZD)',
    hintKsBal: 'Total KiwiSaver balance (0–5,000,000 NZD, ungrouped). Must leave at least NZ$1,000.00 in account.',
    lblKsYears: 'KiwiSaver Membership (Years)',
    hintKsYears: 'Years as a KiwiSaver member (0–80). Statutory minimum of 3.00 years required to withdraw.',
    lblAus: 'AUS Super Transfer (NZD)',
    hintAus: 'Funds transferred from an Australian complying super scheme (excluded from first-home withdrawal).',
    lblIncome: 'Gross Annual Income (NZD)',
    hintIncome: 'Prior 12-month gross household income before tax. Checked against Kāinga Ora FHL cap.',
    lblPrice: 'Property Price (NZD)',
    hintPrice: 'Target home purchase price (1–50,000,000 NZD, ungrouped). Regional house price caps abolished.',
    lblHousehold: 'Household Type (FHL Cap)',
    hhSingleNoDep: 'Single, no dep ($95k)',
    hhSingleWithDep: 'Single w/ dep ($150k)',
    hhJoint: 'Couple / joint ($150k)',
    hintHousehold: 'Kāinga Ora FHL gross income caps: NZ$95,000 (single, no dependents) or NZ$150,000 (with dependents / joint).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'KiwiSaver & First Home Loan Estimate',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiKs: 'KiwiSaver Withdrawable',
    kpiDep: 'FHL 5% Min Deposit',
    kpiLmi: '1.2% LMI Fee',
    kpiFhl: 'FHL Income Check',
    breakdownHeading: 'Itemized 2026 NZ First-Home Breakdown',
    rowKs3Yr: 'KiwiSaver 3-Year Membership Rule',
    rowKsWithdrawable: 'Max KiwiSaver Withdrawable',
    rowKsRetained: 'Retained in KiwiSaver ($1k + AUS / locked)',
    rowFhg: 'First Home Grant (Discontinued May 2024)',
    rowIncomeCap: 'Kāinga Ora FHL Income Cap',
    rowFhlStatus: 'FHL Income Eligibility',
    rowMinDep5: 'FHL 5% Minimum Deposit',
    rowKsGap: 'KiwiSaver vs 5% Deposit',
    rowBaseLoan: '95% Base Loan Principal',
    rowLmi: "1.2% Lender's Mortgage Insurance (LMI)",
    rowTotalLoan: 'Total Loan if LMI Capitalised',
    rowStd20: 'Standard 20% Deposit Benchmark',
    ksRulePass: 'Met (≥ 3 years)',
    ksRuleFail: 'Not met (< 3 years — NZ$0 withdrawable)',
    fhlKpiPass: 'Eligible',
    fhlKpiFail: 'Over cap',
    fhlRowPass: 'Eligible (headroom: {amt})',
    fhlRowFail: 'Ineligible (over cap by {amt})',
    ksGapExact: 'Exact match to 5% deposit (NZ$0.00 gap)',
    ksGapSurplus: 'Surplus +{amt} above 5% deposit',
    ksGapShortfall: 'Shortfall {amt} cash needed for 5%',
    stAllPass: 'KiwiSaver 3-year rule met and household income is within the Kāinga Ora First Home Loan cap.',
    stKsBlocked: 'KiwiSaver membership is under 3 years — NZ$0.00 can be withdrawn. Full 5% deposit must come from other savings.',
    stFhlOver: 'Household income exceeds the Kāinga Ora FHL cap — standard bank deposit rules (typically 20% LVR) apply.',
    stBothWarn: 'Both KiwiSaver (< 3 years) and Kāinga Ora FHL income cap are not met for this scenario.',
    errInvalidInput: 'Check highlighted input — enter valid ungrouped NZD amounts and membership years.',
    sourcesHeading: 'Legal Basis (2026) & Scope Limits',
    caveatText: 'Estimates 2026 New Zealand KiwiSaver first-home withdrawal (IRD) and Kāinga Ora First Home Loan eligibility & 1.2% LMI offline. Excludes bank serviceability/credit checks, RBNZ bank-specific DTI/LVR policies, solicitor/LIM fees, and second-chance withdrawal exceptions. Not financial or legal advice.',
    aboutBody: '100% offline New Zealand first-home calculator implementing 2026 IRD KiwiSaver withdrawal rules (3-year membership, NZ$1,000 minimum retained balance, Australian complying super transfer exclusion, First Home Grant discontinued May 2024 = NZ$0) and Kāinga Ora First Home Loan (5% deposit, NZ$95,000 / NZ$150,000 income caps, 1.2% LMI). Zero network tracking.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates…',
    latest: 'Already on the latest version.',
    updated: 'Updated — reload to use the new version.',
    updateFailed: 'Update check failed (offline).',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic updates).',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app link copied to clipboard.',
    csvDone: 'CSV exported.',
    copyFailed: 'Clipboard blocked — copy manually below.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was modified in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved',
    corruptNotice: 'Saved browser data is unreadable or corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear data & reset inputs',
    clearFailedNotice: 'Could not clear browser storage — retry below.',
    retryClear: 'Retry clear',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '紐西蘭首購 KiwiSaver 與 FHL 試算 (2026)',
    skipToMain: '跳至試算表',
    appName: '紐西蘭首購 KiwiSaver 試算',
    appSub: '3 年資格 · 扣除澳洲退休金 · Kāinga Ora 5% 首購貸 · 1.2% LMI',
    langLabel: '語言',
    offlineSave: '離線版本',
    offlineTitle: '下載單檔離線 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: '紐西蘭 2026：KiwiSaver 滿 3 年（留存 NZ$1k、排除澳洲退休金）· Kāinga Ora 5% 首購貸（年收上限 $95k/$150k、1.2% LMI）· 首購補助 $0',
    msKs: 'KiwiSaver 可提',
    msDep: '5% 自備款',
    msLmi: '1.2% LMI',
    inputsHeading: 'KiwiSaver 與首購貸款輸入 (2026)',
    resetBtn: '重設',
    presetSingle: '單身 $600k',
    presetUnder3: '未滿 3 年',
    presetAus: '澳洲轉入',
    presetCouple: '伴侶 $700k',
    lblKsBal: 'KiwiSaver 總餘額 (NZD)',
    hintKsBal: 'KiwiSaver 帳戶總餘額（0–5,000,000 NZD，勿加千分位）。帳戶至少須留存 NZ$1,000.00。',
    lblKsYears: 'KiwiSaver 加入年資（年）',
    hintKsYears: '加入 KiwiSaver 累計年資（0–80）。法定須滿 3.00 年方可申請首購提領。',
    lblAus: '澳洲退休金轉入金額 (NZD)',
    hintAus: '自澳洲合規退休金轉入之資金不可用於紐西蘭首購提領，將自可提金額扣除。',
    lblIncome: '過去 12 個月稅前年收入 (NZD)',
    hintIncome: '家庭稅前年總收入，用於核對 Kāinga Ora 首購貸款年收入上限。',
    lblPrice: '目標購屋價格 (NZD)',
    hintPrice: '目標購屋總價（1–50,000,000 NZD，勿加千分位）。地區房價上限已廢除。',
    lblHousehold: '家庭類型（FHL 收入上限）',
    hhSingleNoDep: '單身無撫養 ($95k)',
    hhSingleWithDep: '單親有撫養 ($150k)',
    hhJoint: '伴侶／共同買方 ($150k)',
    hintHousehold: 'Kāinga Ora 首購貸年收上限：單身無撫養 NZ$95,000；有撫養或共同買方 NZ$150,000。',
    saveToggle: '儲存在此瀏覽器',
    clearSaved: '清除已存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: 'KiwiSaver 與首購貸款試算結果',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiKs: 'KiwiSaver 可提領',
    kpiDep: 'FHL 5% 最低頭期',
    kpiLmi: '1.2% LMI 保費',
    kpiFhl: 'FHL 收入檢核',
    breakdownHeading: '2026 紐西蘭首購法定明細',
    rowKs3Yr: 'KiwiSaver 滿 3 年資格',
    rowKsWithdrawable: 'KiwiSaver 最高可提領',
    rowKsRetained: '帳戶留存金額（$1k + 澳洲轉入／未解鎖）',
    rowFhg: 'First Home Grant（2024 年 5 月已停辦）',
    rowIncomeCap: 'Kāinga Ora FHL 年收入上限',
    rowFhlStatus: 'FHL 收入資格判定',
    rowMinDep5: 'FHL 5% 最低自備款',
    rowKsGap: 'KiwiSaver 對照 5% 頭期',
    rowBaseLoan: '95% 基本貸款本金',
    rowLmi: '1.2% 房貸保險費 (LMI)',
    rowTotalLoan: '若將 LMI 併入貸款之總額',
    rowStd20: '一般銀行 20% 自備款參考',
    ksRulePass: '符合（≥ 3 年）',
    ksRuleFail: '未滿 3 年（可提領 NZ$0.00）',
    fhlKpiPass: '符合上限',
    fhlKpiFail: '超出上限',
    fhlRowPass: '符合資格（尚有餘裕：{amt}）',
    fhlRowFail: '不符資格（超出上限 {amt}）',
    ksGapExact: '剛好等於 5% 自備款（差額 NZ$0.00）',
    ksGapSurplus: '超出 5% 頭期 +{amt}',
    ksGapShortfall: '尚缺現金 {amt} 以達 5%',
    stAllPass: '符合 KiwiSaver 滿 3 年提領條件，且家庭年收入在 Kāinga Ora 首購貸上限內。',
    stKsBlocked: 'KiwiSaver 加入未滿 3 年，可提領金額為 NZ$0.00，5% 自備款須由其他儲蓄支應。',
    stFhlOver: '家庭年收入超出 Kāinga Ora 首購貸上限，不適用 5% 頭期方案（一般銀行通常需 20% 自備款）。',
    stBothWarn: '此情境同時未達 KiwiSaver 滿 3 年門檻，且超出 Kāinga Ora 首購貸年收入上限。',
    errInvalidInput: '請檢查標示欄位：請輸入有效的無千分位 NZD 金額與年資。',
    sourcesHeading: '2026 法源依據與試算範圍',
    caveatText: '本工具於本機離線試算 2026 紐西蘭 IRD KiwiSaver 首購提領規則與 Kāinga Ora First Home Loan 資格及 1.2% LMI。未涵蓋個別銀行授信／還款能力審查、RBNZ 銀行別 DTI／LVR 限額、律師費、LIM 報告費與二次首購例外，不構成財務或法律建議。',
    aboutBody: '100% 離線紐西蘭首購試算工具，完整實作 2026 IRD KiwiSaver 首購提領規範（滿 3 年資格、留存 NZ$1,000、扣除澳洲退休金轉入、首購補助自 2024/5/22 停辦為 NZ$0）與 Kāinga Ora 首購貸（5% 頭期、NZ$95k／$150k 年收上限、1.2% LMI）。零網路追蹤。',
    browserUpdates: '線上自動更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '已是最新版本。',
    updated: '已更新，重新整理即可使用新版。',
    updateFailed: '檢查更新失敗（離線中）。',
    fixedVersion: '單檔離線快照（不自動更新）。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨連結。',
    csvDone: '已匯出 CSV 檔案。',
    copyFailed: '剪貼簿受限，請於下方手動複製。',
    manualCopyLabel: '剪貼簿受限，請選取並複製下方文字：',
    undoNotice: '已更新輸入數值。',
    undoBtn: '復原',
    conflictNotice: '已存資料已在其他分頁變更。',
    reloadLatest: '重新載入最新',
    overwriteSaved: '覆寫已存資料',
    corruptNotice: '瀏覽器已存資料損毀或無法讀取。',
    recoverDefaults: '復原處理',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除資料並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存空間，請重試。',
    retryClear: '重試清除',
    shareApp: "分享這個 App"
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined') {
  module.exports = { messages };
}
