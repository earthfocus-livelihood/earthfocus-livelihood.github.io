/* Livelihood site: ⓘ nishaan — har hisse ke paas chhota "i" button; click/tap par batata hai ki yeh kya dikhata hai,
   kaise gina gaya aur data kahan se aaya. Teen bhasha: hl (Hinglish), en, hi. Patch report, RG, NBL aur Map — sab me yahi file. */
(function () {
  if (window.__INFO) return; window.__INFO = 1;
  function lang() {
    try { var q = new URLSearchParams(location.search).get('lang'); if (q) return q; } catch (e) {}
    try { var m = (JSON.parse(localStorage.getItem('lpr-f') || '{}') || {}).mlang; return !m || m === 'mix' ? 'hl' : m; } catch (e) { return 'hl'; }
  }
  var PS = ['Patch report sheet ke "Summary" tab se (har patch ki ek line).', 'From the Patch report sheet "Summary" tab (one row per patch).', 'Patch report शीट के "Summary" टैब से (हर पैच की एक लाइन)।'];
  var FIL = ['Upar chune Donor / Cluster / Patch / Saal ke hisaab se.', 'Follows the Donor / Cluster / Patch / Year chosen at the top.', 'ऊपर चुने डोनर / क्लस्टर / पैच / साल के हिसाब से।'];
  var PER = ['Upar chune samay (is hafte, is mahine…) ke hisaab se.', 'Follows the time period chosen at the top (this week, this month…).', 'ऊपर चुने समय (इस हफ़्ते, इस महीने…) के हिसाब से।'];
  var WA = ['Data: staff ki WhatsApp subah/shaam ki report (Daily data tab).', 'Data: staff WhatsApp morning/evening reports (Daily data tab).', 'डेटा: स्टाफ़ की WhatsApp सुबह/शाम की रिपोर्ट (Daily data टैब)।'];
  var SKS = ['Data: Shikra (Zoho Creator) ke kaam.', 'Data: Shikra (Zoho Creator) tasks.', 'डेटा: Shikra (Zoho Creator) के काम।'];
  function J(a, b) { return [a[0] + ' ' + b[0], a[1] + ' ' + b[1], a[2] + ' ' + b[2]]; }
  function E(hl, en, hi, x) { var r = [hl, en, hi]; (x || []).forEach(function (a) { r = J(r, a); }); return r; }

  /* ---------- Likhawat: id → [hl, en, hi] ---------- */
  var I = {
    /* Dashboard */
    d_patch: E('Kitne patch is chunav me aate hain.', 'How many patches are in this selection.', 'इस चुनाव में कितने पैच आते हैं।', [FIL, PS]),
    d_acre: E('Sabhi chune patch ki zameen ka jod (acre). Yeh sheet me likha acre hai, map par napa hua nahi.', 'Total land of the selected patches, in acres. This is the acreage written in the sheet, not measured on the map.', 'चुने गए सभी पैच की ज़मीन का जोड़ (एकड़)। यह शीट में लिखा एकड़ है, मैप पर नापा हुआ नहीं।', [PS]),
    d_hh: E('Kitne kisan parivar (household) patch me hain, "Farmer households (HH)" column ka jod.', 'Number of farmer households in the patches: total of the "Farmer households (HH)" column.', 'पैच में कितने किसान परिवार हैं: "Farmer households (HH)" कॉलम का जोड़।', [PS]),
    d_ben: E('Laabharthi = parivar ke sabhi sadasya jinko fayda milta hai, "Beneficiaries" column ka jod.', 'Beneficiaries = all family members who benefit: total of the "Beneficiaries" column.', 'लाभार्थी = परिवार के सभी सदस्य जिन्हें फ़ायदा मिलता है: "Beneficiaries" कॉलम का जोड़।', [PS]),
    d_plants: E('Lagaye gaye kul paudhe = Aam + Baans + Desi (jo sheet me likhe hain). Isme mare paudhe bhi shaamil hain.', 'Total plants planted = Mango + Bamboo + Native (as written in the sheet). Dead plants are included.', 'लगाए गए कुल पौधे = आम + बांस + देसी (जो शीट में लिखे हैं)। इसमें मरे पौधे भी शामिल हैं।', [PS]),
    d_inc: E('Kisano ki ab tak ki kul aay (shuruaat se), "Income (INR)" column ka jod. Samay ka filter yahan nahi lagta.', 'Farmers\' total income so far (since the start): total of the "Income (INR)" column. The period filter does not apply here.', 'किसानों की अब तक की कुल आय (शुरुआत से): "Income (INR)" कॉलम का जोड़। समय का फ़िल्टर यहाँ नहीं लगता।', [PS]),
    d_exp: E('Patch par ab tak ka kul kharch, "Total expense (INR)" column ka jod. Poora byora Expenses tab me.', 'Total spent on the patches so far: total of the "Total expense (INR)" column. Full detail is in the Expenses tab.', 'पैच पर अब तक का कुल खर्च: "Total expense (INR)" कॉलम का जोड़। पूरा ब्योरा Expenses टैब में।', [PS]),
    d_mix: E('Lagaye paudhon me Aam, Baans aur Desi ka hissa (%). Kisi naam par click karein to patch-wise list khulegi.', 'Share of Mango, Bamboo and Native in the plants planted (%). Click a name to open the patch-wise list.', 'लगाए पौधों में आम, बांस और देसी का हिस्सा (%)। किसी नाम पर क्लिक करें तो पैच-वार सूची खुलेगी।', [PS]),
    d_pa: E('Prati acre paudhe = kul lagaye paudhe ÷ kul acre.', 'Plants per acre = total plants planted ÷ total acres.', 'प्रति एकड़ पौधे = कुल लगाए पौधे ÷ कुल एकड़।', [PS]),
    d_surv: E('Survival rate = lagaye paudhon me se kitne % zinda hain. Har patch ka sabse naya saal (Saal 1/2/3) liya, lagaye paudhon ke hisaab se ausat. 100% se upar ko 100% maana. "Lagbhag jeevit" = lagaye × survival %.', 'Survival rate = what % of the plants planted are alive. Each patch\'s latest year (Year 1/2/3) is used, averaged by plants planted. Above 100% is taken as 100%. "About … alive" = planted × survival %.', 'जीवित दर = लगाए पौधों में से कितने % ज़िंदा हैं। हर पैच का सबसे नया साल (साल 1/2/3) लिया, लगाए पौधों के हिसाब से औसत। 100% से ऊपर को 100% माना। "लगभग जीवित" = लगाए × जीवित %।', [['Data: Summary Patch Sheet ka survival hissa.', 'Data: survival part of the Summary Patch Sheet.', 'डेटा: Summary Patch Sheet का जीवित दर वाला हिस्सा।']]),
    d_ie: E('Aay aur kharch ka saar, shuruaat se ab tak. Samay ka filter yahan nahi lagta.', 'Summary of income and expense, from the start till now. The period filter does not apply here.', 'आय और खर्च का सार, शुरुआत से अब तक। समय का फ़िल्टर यहाँ नहीं लगता।', [PS]),
    d_src: E('Sabse zyada aay kis srot se aayi (Sarkari yojna, antraphsal, pashupalan, baans, aam) aur kul aay me uska %.', 'Which source brought the most income (govt schemes, intercrop, livestock, bamboo, mango) and its % of total income.', 'सबसे ज़्यादा आय किस स्रोत से आई (सरकारी योजना, अंतरफसल, पशुपालन, बांस, आम) और कुल आय में उसका %।', [PS]),
    d_asset: E('Bani sampatti = patch me bani cheezon ki keemat (talab, kuan, borewell, drip, pump aadi), "Assets created (INR)" column.', 'Assets created = value of things built in the patch (pond, well, borewell, drip, pump etc.): the "Assets created (INR)" column.', 'बनी संपत्ति = पैच में बनी चीज़ों की कीमत (तालाब, कुआँ, बोरवेल, ड्रिप, पंप आदि): "Assets created (INR)" कॉलम।', [PS]),
    d_r100: E('Har ₹100 kharch par kitni aay + sampatti bani = (aay + bani sampatti) ÷ kul kharch × 100. ₹100 se upar = kharch se zyada fayda.', 'Income + assets for every ₹100 spent = (income + assets created) ÷ total expense × 100. Above ₹100 = more return than spend.', 'हर ₹100 खर्च पर कितनी आय + संपत्ति बनी = (आय + बनी संपत्ति) ÷ कुल खर्च × 100। ₹100 से ऊपर = खर्च से ज़्यादा फ़ायदा।', [PS]),
    d_assets: E('Patch me bane paani ke dhaanche aur vermi bed ki ginti. Bhandaran kshamta = talab/kuan me kitna paani ruk sakta hai (litre). Kisi sankhya par click se patch-wise list.', 'Count of water structures and vermi beds built in the patches. Storage capacity = how much water ponds/wells can hold (litres). Click a number for the patch-wise list.', 'पैच में बने पानी के ढांचे और वर्मी बेड की गिनती। भंडारण क्षमता = तालाब/कुएँ में कितना पानी रुक सकता है (लीटर)। किसी संख्या पर क्लिक से पैच-वार सूची।', [PS]),
    d_now: E('Chune samay me kya kaam hua: upar Shikra me diye gaye kaam (shuru ≤ samay ka ant aur ant ≥ samay ki shuruaat), neeche shaam ki WhatsApp report me likhi sankhya.', 'Work in the chosen period: above, Shikra tasks running in the period (start ≤ period end and end ≥ period start); below, numbers written in the evening WhatsApp reports.', 'चुने समय में क्या काम हुआ: ऊपर Shikra में दिए गए काम (शुरू ≤ समय का अंत और अंत ≥ समय की शुरुआत), नीचे शाम की WhatsApp रिपोर्ट में लिखी संख्या।', [PER, SKS, WA]),
    d_cl: E('Har cluster me kitna acre aur kitne patch.', 'Acres and number of patches in each cluster.', 'हर क्लस्टर में कितना एकड़ और कितने पैच।', [PS]),
    d_dn: E('Har donor ke patch ka acre. Ek patch ke kai donor ho sakte hain, isliye jod kul acre se zyada ho sakta hai.', 'Acres of each donor\'s patches. A patch can have more than one donor, so the total can be more than total acres.', 'हर डोनर के पैच का एकड़। एक पैच के कई डोनर हो सकते हैं, इसलिए जोड़ कुल एकड़ से ज़्यादा हो सकता है।', [PS]),
    d_top: E('Acre ke hisaab se sabse bade 8 patch.', 'The 8 largest patches by acres.', 'एकड़ के हिसाब से सबसे बड़े 8 पैच।', [PS]),
    d_dws: E('Har donor ke patch, acre, parivar, laabharthi, paudhe aur aay ka jod.', 'For each donor: patches, acres, households, beneficiaries, plants and income added up.', 'हर डोनर के पैच, एकड़, परिवार, लाभार्थी, पौधे और आय का जोड़।', [FIL, PS]),
    d_pws: E('Har patch ki poori line: cluster, donor, gaon, shuruaat ka saal, acre, parivar, paudhe, aay, kharch.', 'One full row per patch: cluster, donor, village, start year, acres, households, plants, income, expense.', 'हर पैच की पूरी लाइन: क्लस्टर, डोनर, गाँव, शुरुआत का साल, एकड़, परिवार, पौधे, आय, खर्च।', [FIL, PS]),
    w_tile: E('Shaam ki report me jo sankhya likhi gayi (jaise kitne paudhon me thala / sinchai / jeevamrit), unka jod. Ek patch ki ek din ki report ek baar gini jaati hai.', 'Total of the numbers written in the evening reports (e.g. how many plants got basin / irrigation / jeevamrit). Each patch-day report is counted once.', 'शाम की रिपोर्ट में जो संख्या लिखी गई (जैसे कितने पौधों में थाला / सिंचाई / जीवामृत), उनका जोड़। एक पैच की एक दिन की रिपोर्ट एक बार गिनी जाती है।', [PER, WA]),
    iss_open: E('Manager ke mudde / feedback jinka status abhi "Khula" hai.', 'Manager issues / feedback whose status is still "Open".', 'मैनेजर के मुद्दे / फ़ीडबैक जिनका स्टेटस अभी "खुला" है।', [PER, ['Data: Issues tab.', 'Data: Issues tab.', 'डेटा: Issues टैब।']]),
    /* Monthly */
    m_h: E('Donor ko bhejne layak mahine ki report, apne aap banti hai. Chuna samay, donor aur patch ke hisaab se. Word / PDF me download kar sakte hain.', 'Monthly report ready to send to the donor, built automatically for the chosen period, donor and patch. Can be downloaded as Word / PDF.', 'डोनर को भेजने लायक महीने की रिपोर्ट, अपने आप बनती है। चुने समय, डोनर और पैच के हिसाब से। Word / PDF में डाउनलोड कर सकते हैं।', [WA, SKS]),
    m_gl: E('Mahine ki jhalak: upar ke 6 aankde. ▲▼ = pichhli utni hi avadhi se badlaav.', 'Month at a glance: the 6 headline numbers. ▲▼ = change from the same length of time just before.', 'महीने की झलक: ऊपर के 6 आँकड़े। ▲▼ = पिछली इतनी ही अवधि से बदलाव।', [PER]),
    m_pw: E('Kitne patch se is samay kaam ki report aayi.', 'How many patches sent a work report in this period.', 'कितने पैच से इस समय काम की रिपोर्ट आई।', [PER, WA]),
    m_fm: E('Report me likhi kisano se mulakat ki sankhya ka jod.', 'Total of farmer contacts written in the reports.', 'रिपोर्ट में लिखी किसानों से मुलाकात की संख्या का जोड़।', [PER, WA]),
    m_act: E('Report me darj kaam (har kaam ek baar, Activity map ke naam se mila kar).', 'Activities recorded in the reports (each activity once, matched by the Activity map names).', 'रिपोर्ट में दर्ज काम (हर काम एक बार, Activity map के नाम से मिलाकर)।', [PER, WA]),
    m_met: E('Shikra ke kaam jinme Done ≥ Target ho gaya.', 'Shikra tasks where Done ≥ Target.', 'Shikra के काम जिनमें Done ≥ Target हो गया।', [PER, SKS]),
    m_ch: E('Report me likhi dikkatein (kitni baar aayi).', 'Challenges written in the reports (how many times).', 'रिपोर्ट में लिखी दिक्कतें (कितनी बार आईं)।', [PER, WA]),
    m_sum: E('Upar ke aankdon se apne aap bana saar. AI se likha ho to bhejne se pehle padh kar theek karein.', 'Summary made automatically from the numbers above. If AI wrote it, read and correct before sending.', 'ऊपर के आँकड़ों से अपने आप बना सार। AI ने लिखा हो तो भेजने से पहले पढ़कर ठीक करें।', []),
    m_ind: E('Key Indicators: pehle Shikra ke chalu kaam (target / done), phir woh kaam jo sirf WhatsApp report me aaye. Sheet ke Monthly tab jaisa hi niyam.', 'Key indicators: first the running Shikra tasks (target / done), then work that appeared only in WhatsApp reports. Same rule as the sheet\'s Monthly tab.', 'मुख्य संकेतक: पहले Shikra के चालू काम (target / done), फिर वो काम जो सिर्फ़ WhatsApp रिपोर्ट में आए। शीट के Monthly टैब जैसा ही नियम।', [PER, SKS, WA]),
    m_actm: E('Mahine ke kaam, vishay (theme) ke hisaab se group karke, report ke vakya se.', 'Activities of the month, grouped by theme, from the report sentences.', 'महीने के काम, विषय (theme) के हिसाब से समूह बनाकर, रिपोर्ट के वाक्यों से।', [PER, WA]),
    m_chal: E('Dikkatein aur unka agle din ka plan, report se.', 'Challenges and the next-day plan for them, from the reports.', 'दिक्कतें और उनका अगले दिन का प्लान, रिपोर्ट से।', [PER, WA]),
    m_pic: E('Donor ke photo folder (Google Drive) se 4–6 achhi photo chunein.', 'Pick 4–6 good photos from the donor\'s photo folder (Google Drive).', 'डोनर के फ़ोटो फ़ोल्डर (Google Drive) से 4–6 अच्छी फ़ोटो चुनें।', []),
    /* Shikra / Report */
    sk_h: E('Shikra me diye gaye kaam jo chune samay me chal rahe the. "Samay se peechhe" = band nahi hua aur aakhri tareekh nikal gayi.', 'Shikra tasks running in the chosen period. "Overdue" = not closed and the end date has passed.', 'Shikra में दिए गए काम जो चुने समय में चल रहे थे। "समय से पीछे" = बंद नहीं हुआ और आख़िरी तारीख निकल गई।', [PER, FIL, SKS]),
    sk_over: E('Band nahi hue kaam jinki aakhri tareekh aaj se pehle thi.', 'Tasks not closed whose end date is before today.', 'बंद नहीं हुए काम जिनकी आख़िरी तारीख आज से पहले थी।', [SKS]),
    rep_h: E('Har patch ki shaam ki report ka saar: kya kaam hua, 10 mukhya kaam me se kya report me nahi aaya, dikkatein aur Shikra ka baaki kaam.', 'Summary of each patch\'s evening reports: work done, which of the 10 main activities did not appear, problems, and pending Shikra work.', 'हर पैच की शाम की रिपोर्ट का सार: क्या काम हुआ, 10 मुख्य काम में से क्या रिपोर्ट में नहीं आया, दिक्कतें और Shikra का बाकी काम।', [PER, FIL, WA]),
    rep_fb: E('Manager ke diye feedback / mudde aur unka status.', 'Feedback / issues raised by managers and their status.', 'मैनेजर के दिए फ़ीडबैक / मुद्दे और उनका स्टेटस।', [PER, ['Data: Issues tab.', 'Data: Issues tab.', 'डेटा: Issues टैब।']]),
    /* Income */
    inc_h: E('Kisano ki kul aay, shuruaat se ab tak. Samay ka filter yahan nahi lagta.', 'Farmers\' total income from the start till now. The period filter does not apply here.', 'किसानों की कुल आय, शुरुआत से अब तक। समय का फ़िल्टर यहाँ नहीं लगता।', [FIL, PS]),
    inc_hh: E('Prati parivar ausat aay = kul aay ÷ kisan parivar.', 'Average income per household = total income ÷ farmer households.', 'प्रति परिवार औसत आय = कुल आय ÷ किसान परिवार।', [PS]),
    inc_ac: E('Prati acre aay = kul aay ÷ kul acre.', 'Income per acre = total income ÷ total acres.', 'प्रति एकड़ आय = कुल आय ÷ कुल एकड़।', [PS]),
    inc_on: E('Kitne patch me aay shuru ho chuki hai (aay > 0) / kul patch.', 'How many patches have started earning (income > 0) / total patches.', 'कितने पैच में आय शुरू हो चुकी है (आय > 0) / कुल पैच।', [PS]),
    inc_ia: E('Aay + bani sampatti ka jod.', 'Income plus assets created.', 'आय + बनी संपत्ति का जोड़।', [PS]),
    inc_src: E('Aay kis srot se aayi: sarkari yojna (convergence), antraphsal / mishrit kheti, pashupalan, baans bikri, aam / bagwani.', 'Where the income came from: govt schemes (convergence), intercrop / mixed farming, livestock, bamboo sales, mango / horticulture.', 'आय किस स्रोत से आई: सरकारी योजना (convergence), अंतरफसल / मिश्रित खेती, पशुपालन, बांस बिक्री, आम / बागवानी।', [PS]),
    inc_gov: E('Sarkari yojna wali aay ka yojna-wise byora (SBM, MNREGA, Horticulture aadi).', 'Scheme-wise breakup of government scheme income (SBM, MNREGA, Horticulture etc.).', 'सरकारी योजना वाली आय का योजना-वार ब्योरा (SBM, MNREGA, Horticulture आदि)।', [['Data: har patch sheet ka "Total Income" tab.', 'Data: each patch sheet\'s "Total Income" tab.', 'डेटा: हर पैच शीट का "Total Income" टैब।']]),
    inc_dn: E('Har donor ke patch ki aay. Ek patch kai donor ka ho sakta hai.', 'Income of each donor\'s patches. A patch can belong to more than one donor.', 'हर डोनर के पैच की आय। एक पैच कई डोनर का हो सकता है।', [PS]),
    inc_top: E('Sabse zyada aay wale 8 patch.', 'The 8 patches with the highest income.', 'सबसे ज़्यादा आय वाले 8 पैच।', [PS]),
    inc_pw: E('Har patch ki aay, srot ke hisaab se.', 'Each patch\'s income, by source.', 'हर पैच की आय, स्रोत के हिसाब से।', [PS]),
    inc_bl: E('Baseline = shuru se pehle parivar ki saalana aay (EFF Baseline Survey). Project se aay ko baseline se mila kar % badhotari. Jinka baseline 0 ya khaali hai woh ginti me nahi.', 'Baseline = household yearly income before the project (EFF Baseline Survey). Project income is compared with it as % growth. Households with 0 or blank baseline are left out.', 'Baseline = शुरुआत से पहले परिवार की सालाना आय (EFF Baseline Survey)। Project से आय को baseline से मिलाकर % बढ़ोतरी। जिनका baseline 0 या खाली है वो गिनती में नहीं।', []),
    /* Expenses */
    exp_h: E('Har patch workbook ke "Expenses" tab ki sabhi entries ka jod, shuruaat se.', 'Total of all entries in each patch workbook\'s "Expenses" tab, from the start.', 'हर पैच workbook के "Expenses" टैब की सभी entries का जोड़, शुरुआत से।', [FIL]),
    exp_t: E('Kharch 3 prakar me: Material/Assets (cheezein jo bachti hain), Consumables (khaad, beej aadi), Operations (mazdoori, yatra aadi).', 'Expense in 3 types: Material/Assets (things that last), Consumables (manure, seed etc.), Operations (labour, travel etc.).', 'खर्च 3 प्रकार में: Material/Assets (चीज़ें जो बचती हैं), Consumables (खाद, बीज आदि), Operations (मज़दूरी, यात्रा आदि)।', [FIL]),
    exp_pw: E('Har patch ka kharch prakar ke hisaab se, aur prati acre. Laal "Sheet me kul" = sheet ki "Total Expenses till date" cell entries ke jod se alag hai.', 'Each patch\'s expense by type, and per acre. Red "Total in sheet" = the sheet\'s "Total Expenses till date" cell differs from the sum of entries.', 'हर पैच का खर्च प्रकार के हिसाब से, और प्रति एकड़। लाल "Sheet में कुल" = शीट की "Total Expenses till date" cell entries के जोड़ से अलग है।', []),
    exp_all: E('Har kharch entry alag line me. Upar khoj aur prakar ka filter.', 'Every expense entry as its own row. Search and type filter above.', 'हर खर्च entry अलग लाइन में। ऊपर खोज और प्रकार का फ़िल्टर।', []),
    /* Beneficiaries */
    ben_h: E('Kisan parivar aur unke sadasya ki jaankari.', 'Details of farmer households and their members.', 'किसान परिवार और उनके सदस्यों की जानकारी।', [FIL, ['Data: Livelihood Patch Report ka "Beneficiary details" tab.', 'Data: "Beneficiary details" tab of the Livelihood Patch Report.', 'डेटा: Livelihood Patch Report का "Beneficiary details" टैब।']]),
    ben_hh: E('Zameen wale parivar (har EFF ID ek parivar). Do patch me ho to do baar gine jaate hain.', 'Land-owning households (each EFF ID is one household). If in two patches, counted twice.', 'ज़मीन वाले परिवार (हर EFF ID एक परिवार)। दो पैच में हों तो दो बार गिने जाते हैं।', []),
    ben_m: E('Sabhi parivar ke sadasya ki ginti.', 'Count of all household members.', 'सभी परिवार के सदस्यों की गिनती।', []),
    ben_avg: E('Ausat parivar aakaar = sadasya ÷ parivar.', 'Average household size = members ÷ households.', 'औसत परिवार आकार = सदस्य ÷ परिवार।', []),
    ben_edu: E('Sadasya ki padhai ka star (sabse zyada 5).', 'Members\' education level (top 5).', 'सदस्यों की पढ़ाई का स्तर (सबसे ज़्यादा 5)।', []),
    ben_job: E('Sadasya ka mukhya pesha (sabse zyada 5).', 'Members\' main occupation (top 5).', 'सदस्यों का मुख्य पेशा (सबसे ज़्यादा 5)।', []),
    ben_list: E('Har parivar ka card, sadasya ke saath. Upar khoj se naam / ID dhoondein.', 'A card per household with its members. Use search above to find a name / ID.', 'हर परिवार का कार्ड, सदस्यों के साथ। ऊपर खोज से नाम / ID ढूँढें।', []),
    /* Others */
    ps_h: E('Chune patch ki Google Sheet ke sabhi tab yahan live dikhte hain. Sheet me badlaav lagbhag 2 minute me yahan aata hai.', 'All tabs of the chosen patch\'s Google Sheet, live. A change in the sheet shows here in about 2 minutes.', 'चुने पैच की Google Sheet के सभी टैब यहाँ live दिखते हैं। शीट में बदलाव लगभग 2 मिनट में यहाँ आता है।', []),
    wp_h: E('Target = lage paudhe / kisan parivar (sheet se). Done = shaam ki report me likhi sankhya ka jod. % = Done ÷ Target.', 'Target = plants planted / farmer households (from the sheet). Done = total of numbers in evening reports. % = Done ÷ Target.', 'Target = लगे पौधे / किसान परिवार (शीट से)। Done = शाम की रिपोर्ट में लिखी संख्या का जोड़। % = Done ÷ Target।', [PER, WA]),
    out_h: E('Nayi zameen / kisan jodne wali outreach team ki report. Yeh kisi donor se juda nahi.', 'Reports of the outreach team that finds new land / farmers. Not linked to any donor.', 'नई ज़मीन / किसान जोड़ने वाली आउटरीच टीम की रिपोर्ट। यह किसी डोनर से जुड़ा नहीं।', [PER]),
    out_v: E('Kitne alag gaon me sampark hua.', 'How many different villages were contacted.', 'कितने अलग गाँव में संपर्क हुआ।', [PER]),
    out_a: E('Report me jitne acre ka zikr aaya uska jod (lagbhag; "suchna / lakshya" wali entry chhod kar).', 'Total acres mentioned in the reports (approximate; "info / target" entries left out).', 'रिपोर्ट में जितने एकड़ का ज़िक्र आया उसका जोड़ (लगभग; "सूचना / लक्ष्य" वाली entry छोड़कर)।', [PER]),
    daily_h: E('Subah / shaam ki har WhatsApp report, nayi sabse upar. Baaki sabhi report isi data se banti hain.', 'Every morning / evening WhatsApp report, newest first. All other reports are built from this data.', 'सुबह / शाम की हर WhatsApp रिपोर्ट, नई सबसे ऊपर। बाकी सारी रिपोर्ट इसी डेटा से बनती हैं।', [PER]),
    iss_h: E('Manager ke mudde / feedback aur unka jawab. Status: Khula, Band, Jaankari.', 'Manager issues / feedback and the replies. Status: Open, Closed, Info.', 'मैनेजर के मुद्दे / फ़ीडबैक और उनका जवाब। स्टेटस: खुला, बंद, जानकारी।', [PER]),

    /* RG */
    rg_given: E('RG diya = kisano ko diya gaya Recoverable Grant. Har saal ke Patch Summary tab ke "Paid to farmers" column se.', 'RG given = recoverable grant paid to farmers. From the "Paid to farmers" columns of each year\'s Patch Summary tab.', 'RG दिया = किसानों को दिया गया Recoverable Grant। हर साल के Patch Summary टैब के "Paid to farmers" कॉलम से।', []),
    rg_ret: E('RG wapas = kisano ne jitna lauta diya. Usi tab ke "Received by farmers" column se.', 'RG returned = what farmers have repaid. From the "Received by farmers" columns of the same tab.', 'RG वापस = किसानों ने जितना लौटा दिया। उसी टैब के "Received by farmers" कॉलम से।', []),
    rg_out: E('Bakaya raashi = diya − wapas − maaf kiya gaya. FY 2024-25 sheet me "Account Write off" wala paisa bakaya me nahi gina jaata.', 'Outstanding = given − returned − written off. Amounts marked "Account Write off" in the FY 2024-25 sheet are not counted as outstanding.', 'बकाया राशि = दिया − वापस − माफ़ किया गया। FY 2024-25 शीट में "Account Write off" वाला पैसा बकाया में नहीं गिना जाता।', []),
    rg_pct: E('Recovery rate = wapas ÷ diya × 100.', 'Recovery rate = returned ÷ given × 100.', 'वसूली दर = वापस ÷ दिया × 100।', []),
    rg_year: E('Har grant year (FY) me diya gaya poora RG, kitna wapas aaya aur kitna baaki.', 'All RG given in each grant year (FY), split into returned and still outstanding.', 'हर grant year (FY) में दिया गया पूरा RG, कितना वापस आया और कितना बाकी।', []),
    rg_patch: E('Jis patch ka sabse zyada RG baaki hai woh pehle. "All years" me ek patch ke sabhi saal jod kar.', 'Patches with the most still due come first. Under "All years", a patch\'s years are added together.', 'जिस पैच का सबसे ज़्यादा RG बाकी है वो पहले। "All years" में एक पैच के सभी साल जोड़कर।', []),
    rg_act: E('RG kis kaam ke liye diya gaya (drip, pashu, aadi) aur har ka kitna wapas aaya.', 'What the RG paid for (drip, cattle etc.) and how much of each has come back.', 'RG किस काम के लिए दिया गया (ड्रिप, पशु आदि) और हर एक का कितना वापस आया।', []),
    rg_month: E('Kisano ne kis mahine kitna RG lautaya (paisa milne ki tareekh se), grant year ke rang me.', 'RG repaid by farmers each month (by date received), coloured by grant year.', 'किसानों ने किस महीने कितना RG लौटाया (पैसा मिलने की तारीख से), grant year के रंग में।', [['Data: receipt register ("Payment recived date", "RG Funds Received - Details", "RG – Fund Receipt & Collection Summary").', 'Data: receipt registers ("Payment recived date", "RG Funds Received - Details", "RG – Fund Receipt & Collection Summary").', 'डेटा: रसीद रजिस्टर ("Payment recived date", "RG Funds Received - Details", "RG – Fund Receipt & Collection Summary")।']]),
    rg_pw: E('Is FY me har patch ka RG: diya, wapas, bakaya aur %.', 'Each patch\'s RG in this FY: given, returned, outstanding and %.', 'इस FY में हर पैच का RG: दिया, वापस, बकाया और %।', []),
    rg_fw: E('Har kisan ka RG: diya, wapas, bakaya. Patch ki sheet ke kisan tab se.', 'Each farmer\'s RG: given, returned, outstanding. From the farmer tabs of the patch sheet.', 'हर किसान का RG: दिया, वापस, बकाया। पैच शीट के किसान टैब से।', []),
    rg_aw: E('Is FY me kaam (activity) ke hisaab se RG.', 'RG in this FY by activity.', 'इस FY में काम (activity) के हिसाब से RG।', []),
    rg_fund: E('RG khate ka saal-wise hisaab. Khate me balance = shuru ka balance + paisa aaya − kisano ko diya − campus aur baaki kaam me laga. ✓ = sheet ka balance is jod se milta hai. "RG book hua" = us saal kitna RG tay hua.', 'Year-wise accounts of the RG fund. Balance = opening balance + funds received − paid to farmers − used for campus and other work. ✓ = the sheet balance matches this sum. "RG booked" = RG committed that year.', 'RG खाते का साल-वार हिसाब। खाते में बैलेंस = शुरू का बैलेंस + पैसा आया − किसानों को दिया − कैंपस और बाकी काम में लगा। ✓ = शीट का बैलेंस इस जोड़ से मिलता है। "RG बुक हुआ" = उस साल कितना RG तय हुआ।', [['Data: "RG Fund Tracking (2024–2030)" sheet.', 'Data: "RG Fund Tracking (2024–2030)" sheet.', 'डेटा: "RG Fund Tracking (2024–2030)" शीट।']]),
    rg_rc: E('Har wapsi ki entry: tareekh, kisan, patch, raashi.', 'Every repayment entry: date, farmer, patch, amount.', 'हर वापसी की entry: तारीख, किसान, पैच, राशि।', []),

    /* NBL */
    n_tool: E('NBL Planning Tool: kisan → patch ki yojna, kharch aur kamai ka hisaab, saal dar saal. Saved data nbl/data.json se; yahan badlaav sirf aapke browser me rehta hai.', 'NBL Planning Tool: farmer → patch plans, costs and earnings year by year. Saved data from nbl/data.json; changes here stay only in your browser.', 'NBL Planning Tool: किसान → पैच की योजना, खर्च और कमाई का हिसाब, साल दर साल। सेव डेटा nbl/data.json से; यहाँ बदलाव सिर्फ़ आपके ब्राउज़र में रहता है।', []),
    n_where: E('Step 1: kisan ek scenario ke saath set aur lock hota hai. Step 2: lock kisan patch me jode jaate hain.', 'Step 1: a farmer is set up and locked with one scenario. Step 2: locked farmers are added to a patch.', 'चरण 1: किसान एक scenario के साथ सेट और लॉक होता है। चरण 2: लॉक किसान पैच में जोड़े जाते हैं।', []),
    n_all: E('Sabhi saved patch ek saath: kharch, kamai, break-even. Har patch ke Results ke hisaab se.', 'All saved patches together: spend, earnings, break-even, as counted in each patch\'s Results.', 'सभी सेव पैच एक साथ: खर्च, कमाई, break-even। हर पैच के Results के हिसाब से।', []),
    n_bf: E('Har kisan ka hissa. Saanjha kharch acre ke hisaab se baanta gaya.', 'Each farmer\'s share; shared costs split by acres.', 'हर किसान का हिस्सा। साझा खर्च एकड़ के हिसाब से बाँटा गया।', []),
    n_ev: E('Kharch banam kamai. Kharch = EFF ka kharch + kisan ki apni laagat; kamai = fasal + bani sampatti. RG ginna hai ya nahi, tick se chunein.', 'Spend vs earned. Spend = EFF spend + farmers\' own costs; earned = harvest + assets created. Tick whether to count RG.', 'खर्च बनाम कमाई। खर्च = EFF का खर्च + किसान की अपनी लागत; कमाई = फसल + बनी संपत्ति। RG गिनना है या नहीं, टिक से चुनें।', []),
    n_run: E('Har saal ke ant me patch kahan khada hai: ab tak ki kamai − ab tak ka kharch. Shunya se upar = break-even ho gaya.', 'Where the patch stands at the end of each year: earned so far − spent so far. Above zero = break-even reached.', 'हर साल के अंत में पैच कहाँ खड़ा है: अब तक की कमाई − अब तक का खर्च। शून्य से ऊपर = break-even हो गया।', []),
    n_effm: E('EFF ka paisa kis kaam me ja raha hai (lakh ₹ aur %).', 'Where EFF\'s money goes, by cost group (₹ lakh and %).', 'EFF का पैसा किस काम में जा रहा है (लाख ₹ और %)।', []),
    n_finc: E('Kisano ki kamai kis srot se (baans, aam, antraphsal aadi), lakh ₹ aur %. Aaj ke bhaav par; Net = kisan ki apni nakad laagat ke baad.', 'Where farmers\' income comes from (bamboo, mango, intercrop etc.), ₹ lakh and %. At today\'s prices; Net = after the farmer\'s own cash costs.', 'किसानों की कमाई किस स्रोत से (बांस, आम, अंतरफसल आदि), लाख ₹ और %। आज के भाव पर; Net = किसान की अपनी नकद लागत के बाद।', []),
    n_head: E('EFF budget mad (head) ke hisaab se.', 'EFF budget by budget head.', 'EFF बजट मद (head) के हिसाब से।', []),
    n_be: E('Har kisan ka saal ke ant me ab tak ka hisaab (kamai − kharch). Hara = break-even ho gaya.', 'Each farmer\'s running total (earned − spent) at the end of each year. Green = broken even.', 'हर किसान का साल के अंत में अब तक का हिसाब (कमाई − खर्च)। हरा = break-even हो गया।', []),
    n_as: E('Yeh aankde kin maanyataon (bhaav, paidavaar, laagat) par tike hain. "Common" wale sab patch me ek jaise.', 'The assumptions (prices, yields, costs) behind these numbers. "Common" ones are the same for all patches.', 'ये आँकड़े किन मान्यताओं (भाव, पैदावार, लागत) पर टिके हैं। "Common" वाले सब पैच में एक जैसे।', []),
    n_hh: E('Ek parivar, alag-alag zameen upyog scenario: prati acre aur prati parivar kharch banam kamai.', 'One household, different land-use scenarios: spend vs earned per acre and per household.', 'एक परिवार, अलग-अलग ज़मीन उपयोग scenario: प्रति एकड़ और प्रति परिवार खर्च बनाम कमाई।', []),
    n_cost: E('EFF kharch: Saal 1 me set-up, Saal 2 me dobara paudharopan; mazdoori, overhead, teeka, keet niyantran common maanyata ke saalon tak.', 'EFF cost: set-up in Year 1, replanting in Year 2; manpower, overheads, vaccination, pest control for the years set in common assumptions.', 'EFF खर्च: साल 1 में सेट-अप, साल 2 में दोबारा पौधारोपण; मज़दूरी, overhead, टीका, कीट नियंत्रण common मान्यता के सालों तक।', []),
    n_harv: E('Is patch ki saal-wise paidavaar aur bhaav.', 'This patch\'s harvest and prices, year by year.', 'इस पैच की साल-वार पैदावार और भाव।', []),
    n_what: E('Kharab ya achhe halaat aazmaayein (baans ka bhaav aadha, fasal 2 saal der se aadi). Kuch save nahi hota.', 'Try worse or better cases (bamboo price halved, harvest 2 years late etc.). Nothing is saved.', 'खराब या अच्छे हालात आज़माएँ (बांस का भाव आधा, फसल 2 साल देर से आदि)। कुछ सेव नहीं होता।', []),
    n_chk: E('Data me galti ki jaanch (khaali ya ulti value).', 'Checks for data mistakes (blank or odd values).', 'डेटा में गलती की जाँच (खाली या उल्टी value)।', []),
    n_setup: E('Patch ka naam, saal, acre aur kisan chunein.', 'Patch name, years, acres and farmers.', 'पैच का नाम, साल, एकड़ और किसान चुनें।', []),

    /* Map */
    mp_dash: E('Drone survey (Datasee) me gine paudhe: Lagaye, Zinda, Mare aur Survival % = zinda ÷ (zinda + mare). Bina patch chune sab patch; patch ya kisan par click karne se usi ka. Har patch ka chuna (ya sabse naya) survey.', 'Plants counted in the drone survey (Datasee): Planted, Alive, Dead and Survival % = alive ÷ (alive + dead). With no patch chosen: all patches; click a patch or farmer to see just that. Uses each patch\'s chosen (or newest) survey.', 'ड्रोन सर्वे (Datasee) में गिने पौधे: लगाए, ज़िंदा, मरे और जीवित % = ज़िंदा ÷ (ज़िंदा + मरे)। बिना पैच चुने सब पैच; पैच या किसान पर क्लिक करने से उसी का। हर पैच का चुना (या सबसे नया) सर्वे।', []),
    mp_yr: E('Saal = Patch report sheet me likha patch ka "Start year" (us saal ki barsaat me paudharopan). Chunne par sirf us saal ke patch dikhte hain.', 'Year = the patch\'s "Start year" in the Patch report sheet (planted in that year\'s monsoon). Choosing one shows only that year\'s patches.', 'साल = Patch report शीट में लिखा पैच का "Start year" (उस साल की बरसात में पौधारोपण)। चुनने पर सिर्फ़ उस साल के पैच दिखते हैं।', []),
    mp_drone: E('Datasee drone ki photo (bahut saaf, 2–3 cm). Patch chunne par purani tareekh bhi chun sakte hain.', 'Datasee drone photo (very sharp, 2–3 cm). After choosing a patch you can pick an older date.', 'Datasee ड्रोन की फ़ोटो (बहुत साफ़, 2–3 cm)। पैच चुनने पर पुरानी तारीख भी चुन सकते हैं।', []),
    mp_pl: E('Drone se gine har paudhe ka bindu (zoom 16+ par). Aam narangi, Baans hara, Desi baingani, mara laal.', 'A dot for each plant counted by drone (zoom 16+). Mango orange, bamboo green, native purple, dead red.', 'ड्रोन से गिने हर पौधे का बिंदु (zoom 16+ पर)। आम नारंगी, बांस हरा, देसी बैंगनी, मरा लाल।', []),
    mp_ds: E('Is survey me drone ne kitne paudhe gine, prakar ke hisaab se. 2025 ke survey me sirf "lagaye" ki ginti hai.', 'Plants counted by drone in this survey, by type. 2025 surveys only have "planted" counts.', 'इस सर्वे में ड्रोन ने कितने पौधे गिने, प्रकार के हिसाब से। 2025 के सर्वे में सिर्फ़ "लगाए" की गिनती है।', [['Data: Datasee ki public KML (Mango/Bamboo/Native _Alive/_Dead).', 'Data: Datasee public KMLs (Mango/Bamboo/Native _Alive/_Dead).', 'डेटा: Datasee की public KML (Mango/Bamboo/Native _Alive/_Dead)।']]),
    mp_dvs: E('Drone ki ginti banam sheet me likha survival. Sheet % = Summary sheet ka sabse naya saal (Y3/Y2/Y1); drone % = zinda ÷ (zinda + mare). Laal = 10 ank se zyada antar.', 'Drone count vs survival written in the sheet. Sheet % = latest year in the Summary sheet (Y3/Y2/Y1); drone % = alive ÷ (alive + dead). Red = more than 10 points apart.', 'ड्रोन की गिनती बनाम शीट में लिखा जीवित दर। शीट % = Summary शीट का सबसे नया साल (Y3/Y2/Y1); ड्रोन % = ज़िंदा ÷ (ज़िंदा + मरे)। लाल = 10 अंक से ज़्यादा अंतर।', []),
    mp_fence: E('Patch sheet ke "Expenses" tab ki fencing wali entries (jaali, chain link, pole, gate, taar…). ₹/metre = fencing kharch ÷ seema ki lambai.', 'Fencing entries from the patch sheet\'s "Expenses" tab (mesh, chain link, poles, gate, wire…). ₹/metre = fencing spend ÷ boundary length.', 'पैच शीट के "Expenses" टैब की फेंसिंग वाली entries (जाली, chain link, पोल, गेट, तार…)। ₹/मीटर = फेंसिंग खर्च ÷ सीमा की लंबाई।', []),
    mp_water: E('Patch ke paani wale kharch (talab lining, borewell, pump, pipe, drip…), patch sheet ke "Expenses" tab se.', 'Water spending of the patch (pond lining, borewell, pump, pipe, drip…), from the patch sheet\'s "Expenses" tab.', 'पैच के पानी वाले खर्च (तालाब lining, बोरवेल, पंप, पाइप, ड्रिप…), पैच शीट के "Expenses" टैब से।', []),
    mp_plant: E('Paudharopan ka kharch (gaddhe, khaad, paudhe…). Kisan ka hissa "Beneficiary Expenses" tab se, patch ka "Expenses" tab se.', 'Plantation spending (pits, compost, saplings…). Farmer share from the "Beneficiary Expenses" tab, patch total from the "Expenses" tab.', 'पौधारोपण का खर्च (गड्ढे, खाद, पौधे…)। किसान का हिस्सा "Beneficiary Expenses" टैब से, पैच का "Expenses" टैब से।', []),
    mp_farm: E('Kisan plot ki seema Datasee ki Boundary.kml se. Acre = map par napa hua. Kharch = patch sheet ke "Beneficiary Expenses" tab me is kisan ki EFF ID wali entries.', 'Farm plot boundary from Datasee Boundary.kml. Acres = measured on the map. Expenses = entries for this farmer\'s EFF ID in the patch sheet\'s "Beneficiary Expenses" tab.', 'किसान प्लॉट की सीमा Datasee की Boundary.kml से। एकड़ = मैप पर नापा हुआ। खर्च = पैच शीट के "Beneficiary Expenses" टैब में इस किसान की EFF ID वाली entries।', []),
    mp_patch: E('Patch ki seema = Datasee ke sabhi kisan plots ko jod kar bani bahari lakeer. Lambai metre me. Asli fencing ki KML milne par aur sahi hoga.', 'Patch boundary = outer line of all the Datasee farm plots joined together. Length in metres. Will be exact once a real fencing KML is available.', 'पैच की सीमा = Datasee के सभी किसान प्लॉट को जोड़कर बनी बाहरी लकीर। लंबाई मीटर में। असली फेंसिंग की KML मिलने पर और सही होगा।', []),
    mp_pond: E('Talab ka area drone photo me dikhe paani se napa gaya (Datasee "Waterbodies"), survey ke din jitna paani tha.', 'Pond area is measured from the water seen in the drone photo (Datasee "Waterbodies"), as on the survey day.', 'तालाब का एरिया ड्रोन फ़ोटो में दिखे पानी से नापा गया (Datasee "Waterbodies"), सर्वे के दिन जितना पानी था।', []),
    mp_3d: E('3D view: Datasee drone photo par har paudha chhote ped jaisa (Aam narangi, Baans hara, Desi baingani, mara laal), talab neela, fencing jaali + khambe. Jagah drone ki ginti se; oonchai napi hui nahi, prakar dikhane ke liye. Kisi bhi cheez par click se jaankari aur kharcha.', '3D view: on the Datasee drone photo each plant is a small tree (mango orange, bamboo green, native purple, dead red), pond blue, fence as mesh + poles. Positions from the drone count; heights are not measured, they show the type. Click anything for details and expenses.', '3D व्यू: Datasee ड्रोन फ़ोटो पर हर पौधा छोटे पेड़ जैसा (आम नारंगी, बांस हरा, देसी बैंगनी, मरा लाल), तालाब नीला, फेंसिंग जाली + खंभे। जगह ड्रोन की गिनती से; ऊँचाई नापी हुई नहीं, प्रकार दिखाने के लिए। किसी भी चीज़ पर क्लिक से जानकारी और खर्च।', []),
    mp_fd: E('Drone photo par fencing ke khambon par click karke line kheenchein. Lambai, andar ka area aur ₹/metre nikalta hai; KML download kar sakte hain. Kheenchi line pehle sirf aapke browser me rehti hai.', 'Click along the fence poles on the drone photo to draw the line. It gives length, area inside and ₹/metre; you can download KML. A drawn line stays only in your browser at first.', 'ड्रोन फ़ोटो पर फेंसिंग के खंभों पर क्लिक करके लाइन खींचें। लंबाई, अंदर का एरिया और ₹/मीटर निकलता है; KML डाउनलोड कर सकते हैं। खींची लाइन पहले सिर्फ़ आपके ब्राउज़र में रहती है।', [])
  };

  /* ---------- Kahan lagana hai: likhe shabd → id ---------- */
  // "*" ant me = shuru se milna kaafi (jaise "Income: ₹2 crore")
  var M = {
    'पैच': 'd_patch', 'एकड़ ज़मीन': 'd_acre', 'किसान परिवार (HH)': 'd_hh', 'लाभार्थी': 'd_ben', 'कुल पौधे': 'd_plants', 'अब तक की आय': 'd_inc', 'कुल खर्च': 'd_exp',
    'पौधों का मिश्रण': 'd_mix', 'प्रति एकड़ पौधे': 'd_pa', 'जीवित पौधे (Survival rate)': 'd_surv', 'आय और खर्च (सार)': 'd_ie', 'किसानों की आय': 'd_inc', 'सबसे बड़ा आय स्रोत': 'd_src',
    'बनी संपत्ति': 'd_asset', 'हर ₹100 खर्च पर आय + संपत्ति': 'd_r100', 'Assets': 'd_assets', 'इस समय का काम*': 'd_now', 'क्लस्टर-वार ज़मीन': 'd_cl', 'डोनर-वार ज़मीन': 'd_dn',
    'सबसे बड़े पैच': 'd_top', 'Donor-wise summary': 'd_dws', 'Patch-wise details': 'd_pws',
    'आम: सिंचाई (पौधे)': 'w_tile', 'आम: थाला': 'w_tile', 'आम: जीवामृत (पौधे)': 'w_tile', 'बांस: मिट्टी चढ़ाई + थाला': 'w_tile', 'बांस: सफाई, मिट्टी, थाला': 'w_tile', 'जीवामृत बनाने वाले किसान': 'w_tile', 'आम: थाला (पौधे)': 'w_tile',
    'खुले मुद्दे': 'iss_open',
    'Earth Focus Foundation · Nature-Based Livelihoods': 'm_h', 'Month at a glance': 'm_gl', 'महीने की झलक': 'm_gl', 'पैच में काम हुआ': 'm_pw', 'किसानों से मुलाकात': 'm_fm', 'दर्ज काम': 'm_act',
    'Shikra: Target पूरा': 'm_met', 'Shikra: लक्ष्य पूरा': 'm_met', 'दिक्कतें दर्ज': 'm_ch', 'सार (Summary)': 'm_sum', 'b) Update on Key Indicators': 'm_ind', 'c) Update on Activities for the Month': 'm_actm',
    'f) Challenges/Risks': 'm_chal', 'g) Picture Gallery': 'm_pic',
    'Summary': 'm_sum', 'सार': 'm_sum', 'f) Challenges / Risks': 'm_chal', 'b) मुख्य संकेतकों की प्रगति': 'm_ind', 'c) इस महीने के काम': 'm_actm', 'f) चुनौतियाँ / जोखिम': 'm_chal', 'g) फ़ोटो गैलरी': 'm_pic',
    'Patches with work': 'm_pw', 'Farmer contacts': 'm_fm', 'Activities recorded': 'm_act', 'Shikra: targets met': 'm_met', 'Challenges reported': 'm_ch', 'Open issues': 'iss_open',
    'Shikra tasks*': 'sk_h', 'समय से पीछे': 'sk_over', 'Report*': 'rep_h', 'Manager feedback*': 'rep_fb',
    'Income*': 'inc_h', 'किसानों की कुल आय': 'inc_h', 'प्रति परिवार औसत आय': 'inc_hh', 'प्रति एकड़ आय': 'inc_ac', 'पैच में आय शुरू': 'inc_on', 'आय + संपत्ति': 'inc_ia',
    'आय के स्रोत': 'inc_src', 'सरकारी योजना का ब्योरा': 'inc_gov', 'डोनर-वार आय': 'inc_dn', 'सबसे ज़्यादा आय वाले पैच': 'inc_top', 'पैच-वार आय': 'inc_pw', 'Baseline के मुकाबले आय*': 'inc_bl',
    'Expenses*': 'exp_h', 'खर्च का ब्योरा': 'exp_t', 'पैच-वार खर्च': 'exp_pw', 'सारी entries*': 'exp_all',
    'Beneficiaries*': 'ben_h', 'परिवार (ज़मीन वाले)': 'ben_hh', 'सदस्य': 'ben_m', 'औसत परिवार आकार': 'ben_avg', 'शिक्षा': 'ben_edu', 'पेशा': 'ben_job', 'परिवार-वार जानकारी*': 'ben_list',
    'Patch sheet': 'ps_h', 'Work progress*': 'wp_h', 'Outreach*': 'out_h', 'गाँव संपर्क': 'out_v', 'एकड़ ज़िक्र (लगभग)': 'out_a', 'Daily data*': 'daily_h', 'Issues*': 'iss_h',
    /* RG (English / Hinglish source) */
    'RG given': 'rg_given', 'RG returned': 'rg_ret', 'Outstanding': 'rg_out', 'Recovery rate': 'rg_pct', 'Returned vs outstanding, by grant year': 'rg_year', 'Outstanding by patch': 'rg_patch',
    'By activity': 'rg_act', 'Repayments by month': 'rg_month', 'Patch-wise': 'rg_pw', 'Farmer-wise': 'rg_fw', 'Activity-wise*': 'rg_aw', 'Wapsi ki entries (receipts)': 'rg_rc', 'RG fund: saal-wise hisaab-kitaab': 'rg_fund', 'RG fund: year-wise accounts': 'rg_fund', 'Repayment entries (receipts)': 'rg_rc',
    /* NBL */
    'NBL planning tool: farmers, patches and recoverable grants': 'n_tool', 'Where the farmers are': 'n_where', 'All patches together': 'n_all', 'By farmer': 'n_bf', 'Expense vs earned': 'n_ev',
    'Running total: money earned minus money spent': 'n_run', "Where EFF's money goes": 'n_effm', "Where farmers' income comes from": 'n_finc', 'EFF budget by head': 'n_head',
    'Break-even by farmer': 'n_be', 'Break-even by farmer and per acre': 'n_be', 'What these numbers assume': 'n_as', 'Common assumptions': 'n_as', 'Assumptions': 'n_as', 'Household (HH) tracker: 4 scenarios': 'n_hh',
    'EFF cost': 'n_cost', 'Farmer income': 'n_finc', 'Money spent vs money earned': 'n_ev', 'Harvest and prices, by year (this patch)': 'n_harv', 'What if: stress-test this patch': 'n_what',
    'Checks': 'n_chk', 'Patch set-up': 'n_setup', 'All saved patches, on one common basis': 'n_all'
  };
  var PRE = [], EX = {};
  Object.keys(M).forEach(function (k) { if (k.slice(-1) === '*') PRE.push([k.slice(0, -1), M[k]]); else EX[k] = M[k]; });
  PRE.sort(function (a, b) { return b[0].length - a[0].length; });

  function orig(el) {
    var s = '';
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) s += (n.__o !== undefined ? n.__o : n.nodeValue);
      else if (n.nodeType === 1 && !n.classList.contains('efi') && !/^(BUTTON|SELECT|INPUT)$/.test(n.tagName)) s += orig(n);
    }
    return s;
  }
  function vis(el) { var s = ''; for (var n = el.firstChild; n; n = n.nextSibling) { if (n.nodeType === 3) s += n.nodeValue; else if (n.nodeType === 1 && !n.classList.contains('efi') && !/^(SELECT|INPUT)$/.test(n.tagName)) s += vis(n); } return s; }
  function norm(s) { return s.replace(/[ⓘ›]/g, '').replace(/\s+/g, ' ').trim(); }
  function find(t, head) {
    if (EX[t]) return EX[t];
    if (!head) return null;
    for (var i = 0; i < PRE.length; i++) { var p = PRE[i][0]; if (t.indexOf(p) === 0 && (t.length === p.length || !/[A-Za-z\u0900-\u097F]/.test(t.charAt(p.length)))) return PRE[i][1]; }
    return null;
  }
  function btn(id) { var b = document.createElement('button'); b.type = 'button'; b.className = 'efi'; b.setAttribute('data-i', id); b.setAttribute('data-notr', ''); b.setAttribute('aria-label', 'info'); b.textContent = 'i'; return b; }

  var SEL = 'h1,h2,h3,h4,.rg-kpi-lab,.big>div>span,.stat>span:first-child,.tiles>div>span,.tile-btn>span,.kpi>span,th';
  var SKIPTH = /^(पैच|Patch|Donor|Village|Cluster|FY)$/;
  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    var list = root.querySelectorAll(SEL);
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.hasAttribute('data-ik') || el.closest('.leaflet-container,[data-noinfo],.ibox')) continue;
      var t = norm(orig(el));
      if (!t || t.length > 90) { el.setAttribute('data-ik', ''); continue; }
      if (el.tagName === 'TH' && SKIPTH.test(t)) { el.setAttribute('data-ik', ''); continue; }
      var id = find(t, /^H[1-4]$/.test(el.tagName));
      el.setAttribute('data-ik', id || '');
      if (id && !/^(rg|n|mp)_/.test(id) && !el.closest('#view')) id = null;
      if (id && I[id] && !el.querySelector('.efi')) el.appendChild(btn(id));
    }
  }
  window.__infoScan = function () { scan(document.body); };

  /* ---------- Popover ---------- */
  var css = '.efi{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:15px;height:15px;margin:0 0 0 5px;border-radius:50%;border:1.3px solid currentColor;font:italic 700 10px/1 Georgia,serif;opacity:.5;cursor:pointer;vertical-align:1px;flex:none;text-transform:none;letter-spacing:0;color:inherit}' +
    'button.efi{border-radius:50%!important;border:1.3px solid currentColor!important;background:none!important;padding:0!important;width:15px!important;height:15px!important;min-width:0!important;min-height:0!important;box-shadow:none!important}' +
    '.efi:hover,.efi:focus-visible,.efi.on{opacity:1;color:#1b6b4a;outline:none}' +
    '.ibox{position:fixed;z-index:99999;max-width:340px;background:#fff;color:#2b2b2b;border:1px solid #d9e3dc;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:12px 14px 12px;font:13.5px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:left;white-space:normal}' +
    '.ibox b{display:block;font-size:13.5px;margin:0 22px 4px 0;color:#1b6b4a}.ibox .x{all:unset;position:absolute;top:6px;right:9px;cursor:pointer;font-size:16px;color:#777;padding:2px 4px}' +
    '@media (max-width:600px){.ibox{left:10px!important;right:10px;max-width:none;top:auto!important;bottom:12px}}' +
    '@media print{.efi,.ibox{display:none!important}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  var box = null, cur = null;
  function close() { if (box) { box.remove(); box = null; } if (cur) { cur.classList.remove('on'); cur = null; } }
  function open(b) {
    close();
    var id = b.getAttribute('data-i'), t = I[id]; if (!t) return;
    var L = lang(), k = L === 'en' ? 1 : L === 'hi' ? 2 : 0;
    var host = b.parentElement, src = host && host.tagName === 'DIV' && b.previousElementSibling ? b.previousElementSibling : host;
    var title = src ? norm(vis(src)) : '';
    box = document.createElement('div'); box.className = 'ibox'; box.setAttribute('data-notr', ''); box.setAttribute('role', 'dialog');
    var h = document.createElement('b'); h.textContent = title.length > 70 ? title.slice(0, 70) + '…' : title;
    var p = document.createElement('div'); p.textContent = t[k];
    var x = document.createElement('button'); x.type = 'button'; x.className = 'x'; x.textContent = '✕'; x.setAttribute('aria-label', 'close');
    box.appendChild(x); if (title) box.appendChild(h); box.appendChild(p);
    document.body.appendChild(box); cur = b; b.classList.add('on');
    var r = b.getBoundingClientRect(), w = box.offsetWidth, hh = box.offsetHeight, vw = innerWidth, vh = innerHeight;
    var left = Math.min(Math.max(8, r.left - 20), vw - w - 8), top = r.bottom + 8;
    if (top + hh > vh - 8) top = Math.max(8, r.top - hh - 8);
    box.style.left = left + 'px'; box.style.top = top + 'px';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.efi');
    if (b) { e.preventDefault(); e.stopPropagation(); if (cur === b) close(); else open(b); return; }
    if (box && (e.target.closest('.ibox .x') || !e.target.closest('.ibox'))) close();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  addEventListener('scroll', function () { if (box && innerWidth > 600) close(); }, true);

  var pend = false;
  new MutationObserver(function () { if (pend) return; pend = true; Promise.resolve().then(function () { pend = false; scan(document.body); }); })
    .observe(document.documentElement, { childList: true, subtree: true });
  if (document.body) scan(document.body); else document.addEventListener('DOMContentLoaded', function () { scan(document.body); });
})();
