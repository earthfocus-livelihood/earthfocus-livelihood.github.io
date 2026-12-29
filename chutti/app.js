{
const LIVE = !!window.API, C = LeaveCore, $ = id => document.getElementById(id), KEY = 'eff-leave-test-3', SH = !LIVE && window.LeaveSheet;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pad = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const now = () => { const d = new Date(); return `${today()}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };

/* ---------- bhasha: [Hinglish, English, Hindi] ---------- */
const T = {
  title: ['Team ki chutti', 'Team leave', 'टीम की छुट्टी'],
  demo: ['Test version, sample data ke saath', 'Test version with sample data', 'टेस्ट वर्ज़न, सैंपल डेटा के साथ'],
  shLoad: ['Attendance sheet load ho rahi hai…', 'Loading the attendance sheet…', 'अटेंडेंस शीट लोड हो रही है…'], shOk: ['Attendance sheet ka live data: {0}', 'Live data from the attendance sheet: {0}', 'अटेंडेंस शीट का लाइव डेटा: {0}'], shOld: ['Sheet abhi nahi khuli. Pichla data: {0}', 'Could not open the sheet. Showing earlier data: {0}', 'शीट अभी नहीं खुली। पिछला डेटा: {0}'],
  shBad: ['Sheet nahi khuli, isliye sample data dikh raha hai. {0}', 'Could not open the sheet, so this is sample data. {0}', 'शीट नहीं खुली, इसलिए सैंपल डेटा दिख रहा है। {0}'], shMiss: ['Inka record jaanch lein: {0}', 'Please check the records of: {0}', 'इनका रिकॉर्ड जाँच लें: {0}'], shAgain: ['Refresh karein', 'Refresh', 'रिफ़्रेश करें'],
  'sh-auth': ['Claude ki Settings me Google Sheets connector phir se jodein.', 'Reconnect Google Sheets in Claude settings.', 'Claude की Settings में Google Sheets कनेक्टर फिर से जोड़ें।'], 'sh-allow': ['Google Sheets ki anumati dein, phir “Refresh karein” dabayein.', 'Allow Google Sheets, then press Refresh.', 'Google Sheets की अनुमति दें, फिर “रिफ़्रेश करें” दबाएँ।'], 'sh-none': ['Ise Claude app me ya claude.ai par apne account se kholein.', 'Open this in the Claude app or on claude.ai with your account.', 'इसे Claude ऐप में या claude.ai पर अपने अकाउंट से खोलें।'], 'sh-err': ['Thodi der baad “Refresh karein” dabayein.', 'Press Refresh in a little while.', 'थोड़ी देर बाद “रिफ़्रेश करें” दबाएँ।'],
  vpc: ['Computer', 'Computer', 'कंप्यूटर'], vph: ['Mobile', 'Mobile', 'मोबाइल'], as: ['Is staff ke roop me dekhein', 'View as', 'इस स्टाफ़ के रूप में देखें'], reset: ['Reset karein', 'Reset', 'रीसेट करें'],
  home: ['Home', 'Home', 'होम'], apply: ['Chutti ke liye aavedan', 'Apply for leave', 'छुट्टी के लिए आवेदन'], applyS: ['Aavedan', 'Apply', 'आवेदन'], mine: ['Meri chuttiyan', 'My leave', 'मेरी छुट्टियाँ'], asks: ['Approval', 'Approvals', 'स्वीकृति'], team: ['Team', 'Team', 'टीम'], rules: ['Niyam', 'Rules', 'नियम'],
  hi: ['Namaste, {0} ji', 'Hello, {0}', 'नमस्ते, {0} जी'], year: ['Chutti varsh: {0}', 'Leave year: {0}', 'छुट्टी वर्ष: {0}'], left: ['{0} me se baaki', 'remaining of {0}', '{0} में से शेष'],
  leftN: ['{0} baaki', '{0} remaining', '{0} शेष'], nopay: ['Vetan nahi milega', 'No pay', 'वेतन नहीं मिलेगा'], free: ['Koi seema nahi', 'No limit', 'कोई सीमा नहीं'], moreT: ['Aur prakaar', 'More types', 'और प्रकार'], lessT: ['Kam dikhayein', 'Show fewer', 'कम दिखाएँ'], calN: ['Isme Ravivar aur avkash ke din bhi gine jaate hain.', 'Sundays and holidays are also counted.', 'इसमें रविवार और अवकाश के दिन भी गिने जाते हैं।'],
  taken: ['upyog hui', 'used', 'उपयोग हुई'], others: ['Kul chutti se alag', 'Outside the total', 'कुल छुट्टी से अलग'], kul: ['Kul', 'Total', 'कुल'], li: ['Upyog hui', 'Used', 'उपयोग हुई'], bachi: ['Baaki', 'Balance', 'शेष'], waitS: ['Pending', 'Pending', 'लंबित'], yourLeft: ['Aapki {0} me se {1} chuttiyan baaki hain.', 'You have {1} of {0} days remaining.', 'आपकी {0} में से {1} छुट्टियाँ शेष हैं।'], fromP: ['Kul chutti me shaamil', 'Counts in total', 'कुल छुट्टी में शामिल'], sep: ['Kul chutti se alag', 'Outside the total', 'कुल छुट्टी से अलग'], tPool: ['Kul chutti me gini jaaye', 'Counts in the total', 'कुल छुट्टी में गिनी जाए'],
  totH: ['Varshik kul chutti', 'Total leave per year', 'वार्षिक कुल छुट्टी'], totAll: ['Sabhi staff ke liye', 'For all staff', 'सभी स्टाफ़ के लिए'], totEx: ['In staff ki kul chutti alag hai', 'These staff have a different total', 'इन स्टाफ़ की कुल छुट्टी अलग है'], addE: ['Staff jodein', 'Add staff', 'स्टाफ़ जोड़ें'], pick: ['Naam chunein', 'Choose a name', 'नाम चुनें'], tOn: ['Chalu', 'On', 'चालू'], tDays: ['Varshik seema (din)', 'Yearly limit (days)', 'वार्षिक सीमा (दिन)'], tMon: ['Maasik seema (din)', 'Monthly limit (days)', 'मासिक सीमा (दिन)'], perM: ['Har mahine {0} din', '{0} day a month', 'हर महीने {0} दिन'], tNow: ['Purv soochna zaroori nahi', 'No advance notice needed', 'पूर्व सूचना ज़रूरी नहीं'], tPaid: ['Vetan sahit', 'Paid', 'वेतन सहित'], tFem: ['Sirf mahila staff ke liye', 'Women staff only', 'सिर्फ़ महिला स्टाफ़ के लिए'], tCal: ['Ravivar aur avkash bhi ginein', 'Count Sundays and holidays', 'रविवार और अवकाश भी गिनें'], addT: ['Naya prakaar jodein', 'Add leave type', 'नया प्रकार जोड़ें'], tHelp: ['Seema na rakhni ho to din khaali chhodein.', 'Leave the days blank for no limit.', 'सीमा न रखनी हो तो दिन ख़ाली छोड़ें।'],
  week: ['Agle 7 din me kaun chutti par rahenge', 'On leave in the next 7 days', 'अगले 7 दिन में कौन छुट्टी पर रहेंगे'], today: ['Aaj', 'Today', 'आज'], allin: ['Sabhi upasthit', 'Everyone present', 'सभी उपस्थित'], sunday: ['Avkash', 'Holiday', 'अवकाश'], more: ['+{0} anya', '+{0} more', '+{0} अन्य'],
  waitN: ['{0} aavedan aapke approval ke liye pending hain', '{0} requests are pending your approval', '{0} आवेदन आपकी स्वीकृति के लिए लंबित हैं'], wait1: ['1 aavedan aapke approval ke liye pending hai', '1 request is pending your approval', '1 आवेदन आपकी स्वीकृति के लिए लंबित है'], see: ['Dekhein', 'Review', 'देखें'],
  recent: ['Aagami chuttiyan', 'Upcoming leave', 'आगामी छुट्टियाँ'], none: ['Koi aagami chutti nahi hai.', 'You have no upcoming leave.', 'कोई आगामी छुट्टी नहीं है।'],
  kind: ['Chutti ka prakaar', 'Type of leave', 'छुट्टी का प्रकार'], from: ['Kab se', 'From', 'कब से'], to: ['Kab tak', 'To', 'कब तक'], half: ['Aadha din', 'Half day', 'आधा दिन'], why: ['Kaaran (vaikalpik)', 'Reason (optional)', 'कारण (वैकल्पिक)'],
  sickh: ['Bimari ka naam batana zaroori nahi hai.', 'You do not need to name the illness.', 'बीमारी का नाम बताना ज़रूरी नहीं है।'],
  d1: ['{0} din', '{0} day', '{0} दिन'], dn: ['{0} din', '{0} days', '{0} दिन'], dh: ['Aadha din', 'Half day', 'आधा दिन'],
  skip: ['Beech ke {0} avkash din nahi gine gaye hain.', '{0} holidays in between are not counted.', 'बीच के {0} अवकाश दिन नहीं गिने गए हैं।'], goes: ['Approval denge: {0}', 'Approver: {0}', 'स्वीकृति देंगे: {0}'], or: [' ya ', ' or ', ' या '], autoOk: ['Aapki chutti seedhe darj ho jayegi.', 'Your leave is recorded directly.', 'आपकी छुट्टी सीधे दर्ज हो जाएगी।'],
  lateW: ['Niyam ke anusaar {0} din pehle soochna deni hoti hai. Aap aavedan bhej sakte hain, manager ko iski jaankari dikhegi.', 'The rule is {0} days’ notice. You can still apply; your manager will see this.', 'नियम के अनुसार {0} दिन पहले सूचना देनी होती है। आप आवेदन भेज सकते हैं, मैनेजर को इसकी जानकारी दिखेगी।'],
  send: ['Aavedan bhejein', 'Submit request', 'आवेदन भेजें'], sent: ['Aavedan bhej diya gaya', 'Request submitted', 'आवेदन भेज दिया गया'], saved: ['Chutti darj ho gayi', 'Leave recorded', 'छुट्टी दर्ज हो गई'],
  ok: ['Approved', 'Approved', 'स्वीकृत'], wait: ['Pending', 'Pending', 'लंबित'], no: ['Rejected', 'Rejected', 'अस्वीकृत'], off: ['Cancelled', 'Cancelled', 'रद्द'],
  cancel: ['Cancel karein', 'Cancel', 'रद्द करें'], cancelled: ['Chutti cancel ho gayi', 'Leave cancelled', 'छुट्टी रद्द हो गई'], sure: ['Haan, cancel karein', 'Yes, cancel', 'हाँ, रद्द करें'],
  edit: ['Edit karein', 'Edit', 'संपादित करें'], editH: ['Chutti edit karein', 'Edit leave', 'छुट्टी संपादित करें'], editS: ['Badlav save karein', 'Save changes', 'बदलाव सेव करें'], edited: ['Chutti update ho gayi', 'Leave updated', 'छुट्टी अपडेट हो गई'], again: ['Yeh chutti approve ho chuki hai. Tareekh ya prakaar badalne par dobara approval lagega.', 'This leave is already approved. Changing the dates or type needs approval again.', 'यह छुट्टी स्वीकृत हो चुकी है। तारीख़ या प्रकार बदलने पर दोबारा स्वीकृति लगेगी।'], wasT: ['Badlav hua. Pehle: {0}', 'Changed. Earlier: {0}', 'बदलाव हुआ। पहले: {0}'],
  by: ['{0} dwara', 'By {0}', '{0} द्वारा'], nomine: ['Abhi koi chutti darj nahi hai. “Chutti ke liye aavedan” se shuru karein.', 'No leave recorded yet. Start with “Apply for leave”.', 'अभी कोई छुट्टी दर्ज नहीं है। “छुट्टी के लिए आवेदन” से शुरू करें।'],
  noasks: ['Koi aavedan pending nahi hai.', 'No requests are pending.', 'कोई आवेदन लंबित नहीं है।'], after: ['Approval ke baad {0} din baaki rahenge', '{0} days remaining after approval', 'स्वीकृति के बाद {0} दिन शेष रहेंगे'], lateT: ['Kam samay ki soochna', 'Short notice', 'कम समय की सूचना'], clash: ['Isi samay chutti par: {0}', 'Also on leave then: {0}', 'इसी समय छुट्टी पर: {0}'], backup: ['Pehla approval {0} ko dena hai. Aap bhi approve kar sakte hain.', '{0} should review first. You can also approve.', 'पहली स्वीकृति {0} को देनी है। आप भी स्वीकृत कर सकते हैं।'],
  yes: ['Approve karein', 'Approve', 'स्वीकृत करें'], nay: ['Reject karein', 'Reject', 'अस्वीकृत करें'], noteL: ['Reject karne ka kaaran', 'Reason for rejecting', 'अस्वीकृत करने का कारण'], back: ['Wapas jaayein', 'Go back', 'वापस जाएँ'], undo: ['Undo karein', 'Undo', 'पूर्ववत करें'], undone: ['Nirnay wapas liya gaya', 'Decision undone', 'निर्णय वापस लिया गया'], done: ['Aapke pichle nirnay', 'Your recent decisions', 'आपके पिछले निर्णय'],
  rem: ['Pending aavedan ke reminder (0 = band)', 'Reminders for pending requests (0 = off)', 'लंबित आवेदन के रिमाइंडर (0 = बंद)'], rem1: ['Manager ko reminder (ghante baad)', 'Remind the manager after (hours)', 'मैनेजर को रिमाइंडर (घंटे बाद)'], rem2: ['Varishth adhikari ko soochna (ghante baad)', 'Inform the next level after (hours)', 'वरिष्ठ अधिकारी को सूचना (घंटे बाद)'], remP: ['Reminder subah 8 se raat 8 baje ke beech hi bheje jaate hain.', 'Reminders go out only between 8 am and 8 pm.', 'रिमाइंडर सुबह 8 से रात 8 बजे के बीच ही भेजे जाते हैं।'],
  login: ['Login karein', 'Log in', 'लॉगिन करें'], mob: ['Mobile number', 'Mobile number', 'मोबाइल नंबर'], pin: ['PIN (6 ank)', 'PIN (6 digits)', 'पिन (6 अंक)'], logout: ['Logout', 'Log out', 'लॉगआउट'], busy: ['Kripya pratiksha karein…', 'Please wait…', 'कृपया प्रतीक्षा करें…'],
  nT: ['Phone par turant notification paayein', 'Get notifications on your phone', 'फ़ोन पर तुरंत नोटिफ़िकेशन पाएँ'], nB: ['Chutti ke aavedan aur nirnay ki soochna turant milegi, app band ho tab bhi.', 'You will be notified of requests and decisions at once, even when the app is closed.', 'छुट्टी के आवेदन और निर्णय की सूचना तुरंत मिलेगी, ऐप बंद हो तब भी।'], nOn: ['Notification chalu karein', 'Turn on notifications', 'नोटिफ़िकेशन चालू करें'], nIos: ['iPhone me pehle Share button dabakar “Add to Home Screen” karein, phir wahan se app kholein.', 'On iPhone, first tap Share, then “Add to Home Screen”, and open the app from there.', 'iPhone में पहले Share बटन दबाकर “Add to Home Screen” करें, फिर वहाँ से ऐप खोलें।'], nNo: ['Is phone me notification band hai. Browser ki site settings me jaakar “Allow” karein.', 'Notifications are blocked on this phone. Choose “Allow” in the browser’s site settings.', 'इस फ़ोन में नोटिफ़िकेशन बंद है। ब्राउज़र की साइट सेटिंग में जाकर “Allow” करें।'], nBad: ['Is browser me notification uplabdh nahi hai. Kripya Chrome me kholein.', 'This browser does not support notifications. Please use Chrome.', 'इस ब्राउज़र में नोटिफ़िकेशन उपलब्ध नहीं है। कृपया Chrome में खोलें।'], nOk: ['Notification chalu hai', 'Notifications are on', 'नोटिफ़िकेशन चालू है'], nTest: ['Test bhejein', 'Send a test', 'टेस्ट भेजें'], nOff: ['Band karein', 'Turn off', 'बंद करें'], nSent: ['Test bheja gaya, kuch second me aayega', 'Test sent, it should arrive in a few seconds', 'टेस्ट भेजा गया, कुछ सेकंड में आएगा'], nFail: ['Notification chalu nahi ho paya. Kripya dobara koshish karein.', 'Could not turn on notifications. Please try again.', 'नोटिफ़िकेशन चालू नहीं हो पाया। कृपया दोबारा कोशिश करें।'],
  'e-wrong': ['Mobile number ya PIN galat hai.', 'The mobile number or PIN is wrong.', 'मोबाइल नंबर या पिन ग़लत है।'], 'e-locked': ['Kai baar galat jaankari di gayi. Kripya 30 minute baad koshish karein.', 'Too many incorrect attempts. Please try again in 30 minutes.', 'कई बार ग़लत जानकारी दी गई। कृपया 30 मिनट बाद कोशिश करें।'], 'e-login': ['Kripya dobara login karein.', 'Please log in again.', 'कृपया दोबारा लॉगिन करें।'], 'e-net': ['Internet connection nahi hai. Kripya dobara koshish karein.', 'No internet connection. Please try again.', 'इंटरनेट कनेक्शन नहीं है। कृपया दोबारा कोशिश करें।'], 'e-server': ['Server me samasya hai. Kripya thodi der baad koshish karein.', 'There is a server problem. Please try again shortly.', 'सर्वर में समस्या है। कृपया थोड़ी देर बाद कोशिश करें।'], 'e-busy': ['Server abhi vyast hai. Kripya dobara koshish karein.', 'The server is busy. Please try again.', 'सर्वर अभी व्यस्त है। कृपया दोबारा कोशिश करें।'],
  prev: ['Pichla mahina', 'Previous month', 'पिछला महीना'], next: ['Agla mahina', 'Next month', 'अगला महीना'], lv1: ['Level 1', 'Level 1', 'लेवल 1'], lv2: ['Level 2 (final)', 'Level 2 (final)', 'लेवल 2 (अंतिम)'], noLv2: ['Zaroori nahi', 'Not needed', 'ज़रूरी नहीं'], okBy: ['{0} ne approve kiya', 'Approved by {0}', '{0} ने स्वीकृत किया'], noBy: ['{0} ne reject kiya', 'Rejected by {0}', '{0} ने अस्वीकृत किया'], waitBy: ['{0} ke paas pending', 'Pending with {0}', '{0} के पास लंबित'], later: ['Level 1 ke baad', 'After level 1', 'लेवल 1 के बाद'], ask1: ['Level 1 approval', 'Level 1 approval', 'लेवल 1 स्वीकृति'], ask2: ['Level 2, final approval', 'Level 2, final approval', 'लेवल 2, अंतिम स्वीकृति'], yesF: ['Final approve karein', 'Give final approval', 'अंतिम स्वीकृति दें'], okL1: ['Level 1 approval ho gaya, ab final approval baaki hai', 'Level 1 approved, final approval is next', 'लेवल 1 स्वीकृति हो गई, अब अंतिम स्वीकृति बाकी है'], finW: ['Final baaki', 'Final pending', 'अंतिम बाकी'], soonH: ['Level 1 par pending', 'Pending at level 1', 'लेवल 1 पर लंबित'], soonP: ['Level 1 approval ke baad yeh aavedan aapke paas final approval ke liye aayenge.', 'These come to you for final approval after level 1.', 'लेवल 1 स्वीकृति के बाद ये आवेदन अंतिम स्वीकृति के लिए आपके पास आएँगे।'], noApp: ['Aapka approver abhi tay nahi hai. Aavedan pending rahega.', 'Your approver is not set yet. The request will stay pending.', 'आपका अप्रूवर अभी तय नहीं है। आवेदन लंबित रहेगा।'], notSet: ['Abhi tay nahi', 'Not set yet', 'अभी तय नहीं'], away: ['{0} ko chutti par', 'On leave on {0}', '{0} को छुट्टी पर'],
  reg: ['Staff ka chutti balance', 'Staff leave balance', 'स्टाफ़ की शेष छुट्टियाँ'], name: ['Naam', 'Name', 'नाम'], find: ['Naam khojein', 'Search name', 'नाम खोजें'], all: ['Sabhi cluster', 'All clusters', 'सभी क्लस्टर'], office: ['Office aur anya', 'Office and others', 'ऑफ़िस और अन्य'], copy: ['Excel ke liye copy karein', 'Copy for Excel', 'Excel के लिए कॉपी करें'], copied: ['Copy ho gaya, Excel me paste karein', 'Copied, paste it into Excel', 'कॉपी हो गया, Excel में पेस्ट करें'], nocopy: ['Copy nahi ho paya', 'Could not copy', 'कॉपी नहीं हो पाया'], nobody: ['Koi staff nahi mila.', 'No staff found.', 'कोई स्टाफ़ नहीं मिला।'],
  rulesH: ['Chutti ke niyam', 'Leave rules', 'छुट्टी के नियम'], rulesP: ['Varshik kul chutti tay hai. Baaki niyam abhi prastavit hain. Yahan kiya gaya badlav turant lagu hota hai.', 'The yearly totals are final. The other rules are proposed. Changes made here apply at once.', 'वार्षिक कुल छुट्टी तय है। बाकी नियम अभी प्रस्तावित हैं। यहाँ किया गया बदलाव तुरंत लागू होता है।'],
  r1: ['Chutti ke prakaar', 'Types of leave', 'छुट्टी के प्रकार'], startM: ['Chutti varsh ka pehla mahina', 'Leave year starts in', 'छुट्टी वर्ष का पहला महीना'], halfR: ['Aadhe din ki chutti ki anumati', 'Allow half-day leave', 'आधे दिन की छुट्टी की अनुमति'], sunR: ['Ravivar ko chutti me na ginein', 'Do not count Sundays', 'रविवार को छुट्टी में न गिनें'],
  r2: ['Purv soochna (din)', 'Advance notice (days)', 'पूर्व सूचना (दिन)'], ns: ['1 se 2 din ki chutti', 'Leave of 1 to 2 days', '1 से 2 दिन की छुट्टी'], nl: ['2 din se adhik ki chutti', 'Leave of more than 2 days', '2 दिन से अधिक की छुट्टी'], bd: ['Pichli tareekh ki chutti (adhiktam din)', 'Back-dated leave (maximum days)', 'पिछली तारीख़ की छुट्टी (अधिकतम दिन)'],
  r3: ['Approval ki zimmedari', 'Who approves whose leave', 'स्वीकृति की ज़िम्मेदारी'], r4: ['Avkash ke din', 'Holidays', 'अवकाश के दिन'], addH: ['Avkash jodein', 'Add holiday', 'अवकाश जोड़ें'], hn: ['Naam', 'Name', 'नाम'], date: ['Tareekh', 'Date', 'तारीख़'], del: ['Hatayein', 'Remove', 'हटाएँ'], save: ['Niyam save karein', 'Save rules', 'नियम सेव करें'], rsaved: ['Niyam save ho gaye', 'Rules saved', 'नियम सेव हो गए'],
  cap: ['Patch captain', 'Patch captain', 'पैच कैप्टन'], inch: ['Cluster incharge', 'Cluster incharge', 'क्लस्टर इंचार्ज'], support: ['Driver aur drone team', 'Drivers and drone team', 'ड्राइवर और ड्रोन टीम'], officeT: ['APC, JPC aur Veterinary', 'APC, JPC and Veterinary', 'APC, JPC और पशु चिकित्सा'], sahT: ['JPC ke sahyogi', 'JPC assistants', 'JPC के सहयोगी'], jpc: ['Unke JPC', 'Their JPC', 'उनके JPC'], pc: ['Program Coordinator', 'Program Coordinator', 'प्रोग्राम कोऑर्डिनेटर'], om: ['Operations Manager', 'Operations Manager', 'ऑपरेशन्स मैनेजर'], pm: ['Program Manager', 'Program Manager', 'प्रोग्राम मैनेजर'], coo: ['COO', 'COO', 'COO'], auto: ['Approval zaroori nahi', 'No approval needed', 'स्वीकृति ज़रूरी नहीं'],
  'e-type': ['Kripya chutti ka prakaar chunein.', 'Please choose a type of leave.', 'कृपया छुट्टी का प्रकार चुनें।'], 'e-dates': ['Kripya dono tareekh bharein.', 'Please fill in both dates.', 'कृपया दोनों तारीख़ें भरें।'], 'e-order': ['“Kab tak” ki tareekh “Kab se” se pehle nahi ho sakti.', 'The “To” date cannot be before the “From” date.', '“कब तक” की तारीख़ “कब से” से पहले नहीं हो सकती।'], 'e-long': ['Ek aavedan me 6 mahine se adhik chutti nahi li ja sakti.', 'One request cannot exceed 6 months.', 'एक आवेदन में 6 महीने से अधिक छुट्टी नहीं ली जा सकती।'], 'e-past': ['{0} din se purani tareekh ke liye aavedan nahi kiya ja sakta.', 'You cannot apply for dates more than {0} days ago.', '{0} दिन से पुरानी तारीख़ के लिए आवेदन नहीं किया जा सकता।'], 'e-zero': ['Chuni hui tareekhon par pehle se avkash hai.', 'The selected dates are already holidays.', 'चुनी हुई तारीख़ों पर पहले से अवकाश है।'], 'e-overlap': ['In tareekhon par aapki chutti pehle se darj hai.', 'You already have leave on these dates.', 'इन तारीख़ों पर आपकी छुट्टी पहले से दर्ज है।'], 'e-balance': ['Aapki sirf {0} din ki chutti baaki hai. Atirikt din ke liye doosra prakaar chunein.', 'You have only {0} days remaining. Choose another type for the extra days.', 'आपकी सिर्फ़ {0} दिन की छुट्टी शेष है। अतिरिक्त दिन के लिए दूसरा प्रकार चुनें।'], 'e-month': ['Yeh chutti har mahine sirf {0} din mil sakti hai. Atirikt din ke liye doosra prakaar chunein.', 'This leave is limited to {0} day a month. Choose another type for the extra days.', 'यह छुट्टी हर महीने सिर्फ़ {0} दिन मिल सकती है। अतिरिक्त दिन के लिए दूसरा प्रकार चुनें।'], 'e-note': ['Kripya kaaran likhein.', 'Please write a reason.', 'कृपया कारण लिखें।'], 'e-gone': ['Is aavedan par nirnay ho chuka hai.', 'This request has already been decided.', 'इस आवेदन पर निर्णय हो चुका है।'], 'e-deny': ['Aapko iski anumati nahi hai.', 'You are not allowed to do this.', 'आपको इसकी अनुमति नहीं है।'], 'e-num': ['Kripya sahi sankhya bharein: chutti 366 din tak, purv soochna 60 din tak.', 'Enter a valid number: leave up to 366 days, notice up to 60 days.', 'कृपया सही संख्या भरें: छुट्टी 366 दिन तक, पूर्व सूचना 60 दिन तक।'], 'e-tname': ['Har prakaar ka naam likhein aur kam se kam ek chalu rakhein.', 'Name every type and keep at least one on.', 'हर प्रकार का नाम लिखें और कम से कम एक चालू रखें।']
};
const ROLE = { 'Cluster incharge': T.inch, 'Patch captain': T.cap, 'Driver': ['Driver', 'Driver', 'ड्राइवर'], 'Drone aur camera': ['Drone aur camera', 'Drone and camera', 'ड्रोन और कैमरा'], 'MEL JPC sahyogi': ['MEL JPC sahyogi', 'MEL JPC assistant', 'MEL JPC सहयोगी'], 'Convergence JPC sahyogi': ['Convergence JPC sahyogi', 'Convergence JPC assistant', 'Convergence JPC सहयोगी'], 'AgroForestry JPC sahyogi': ['AgroForestry JPC sahyogi', 'AgroForestry JPC assistant', 'AgroForestry JPC सहयोगी'], 'Operations Manager': T.om, 'Program Manager': T.pm, 'Livelihood Program Coordinator': ['Livelihood Program Coordinator', 'Livelihood Program Coordinator', 'लाइवलीहुड प्रोग्राम कोऑर्डिनेटर'], 'Veterinary': ['Veterinary', 'Veterinary', 'पशु चिकित्सा'] };
const CL = { Gudma: 'गुदमा', Garhi: 'गढ़ी', Parsamau: 'परसामऊ', Kareli: 'करेली', Khajra: 'खजरा', Mukki: 'मुक्की', Dhanvaar: 'धनवार' };
const EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const HI = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
const DAYS = [['Ravi', 'Som', 'Mangal', 'Budh', 'Guru', 'Shukra', 'Shani'], ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि']];

/* ---------- data (test me isi browser me rehta hai) ---------- */
const fresh = () => ({ people: LIVE ? [] : PEOPLE, leaves: LIVE || SH ? [] : sampleLeaves(today()), settings: JSON.parse(JSON.stringify(C.DEFAULTS)), seq: 0 });
let S = fresh(), ui = { as: '', lang: 0, tab: 'home', f: null, ask: null, sure: null, month: today().slice(0, 7), day: today(), cl: '', q: '', set: null };
let token = null, view = null, push = '', sh = { st: SH ? 'load' : '' };
const store = LIVE ? { get() { try { return JSON.parse(localStorage.getItem('eff-chutti')); } catch { return null; } }, put() { try { localStorage.setItem('eff-chutti', JSON.stringify({ token, lang: ui.lang, state: view && { people: S.people, settings: S.settings, mine: S.leaves, view, me: ui.as } })); } catch {} } } : { get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } }, put() { try { localStorage.setItem(KEY, JSON.stringify({ leaves: SH ? S.leaves.filter(l => l.id[0] === 'L') : S.leaves, settings: S.settings, seq: S.seq, as: ui.as, lang: ui.lang, ph: ui.ph, old: sh.keep })); } catch {} } };
const L = v => Array.isArray(v) ? v[ui.lang] : v;
const t = (k, ...a) => { let s = L(T[k]); a.forEach((v, i) => s = s.replace(`{${i}}`, v)); return s; };
const tn = id => esc(L(C.typeOf(S, id).n));
const P = id => C.find(S.people, id), nm = id => esc(P(id)?.name);
const mon = m => (ui.lang === 2 ? HI : EN)[m];
const dt = (d, w) => `${w ? DAYS[ui.lang][C.dow(d)] + ', ' : ''}${+d.slice(8)} ${ui.lang === 2 ? mon(d.slice(5, 7) - 1) : mon(d.slice(5, 7) - 1).slice(0, 3)}${d.slice(0, 4) !== today().slice(0, 4) ? ' ' + d.slice(0, 4) : ''}`;
const span = l => l.from === l.to ? dt(l.from, 1) : `${dt(l.from)} – ${dt(l.to)}`;
const days = (n, half) => n === .5 && half ? t('dh') : t(n > 1 ? 'dn' : 'd1', n);
const role = p => esc(L(ROLE[p.role] || p.role)) + (p.cluster ? ' · ' + (ui.lang === 2 ? CL[p.cluster] : p.cluster) : '');
const tag = s => `<span class="tag ${{ ok: 'ok', wait: 'wait', no: 'no-t', off: 'off-t' }[s]}">${t(s)}</span>`;
const yr = y => S.settings.startMonth === 1 ? y : `${y}-${pad((y + 1) % 100)}`;
const ICON = { home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', apply: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M12 10v7M8.500 13.500h7"/>', mine: '<path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7"/>', asks: '<circle cx="12" cy="12" r="9"/><path d="M8 12.500l3 3 5-6"/>', team: '<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3.500 3.500 0 010 6.500M17.500 14.500c2 .8 3.500 2.500 3.500 5.500"/>', rules: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>' };
let V, timer;
const awayOn = d => C.isOff(S, d) ? [] : V.team.filter(l => l.from <= d && l.to >= d);
const holiday = d => S.settings.holidays.find(h => h.d === d);

function toast(msg, act) {
  clearTimeout(timer); const b = $('toast'); b.textContent = msg; b.hidden = false;
  if (act) { const x = document.createElement('button'); x.type = 'button'; x.textContent = t('undo'); x.onclick = act; b.append(x); }
  timer = setTimeout(() => b.hidden = true, act ? 8000 : 3500);
}
/* Test me niyam yahin chalte hain, asli app me server par. Dono ka jawab ek jaisa: true ya false. */
const LOCAL = {
  apply: f => C.apply(S, V.me, f, today(), now()), edit: f => C.edit(S, V.me, f, today(), now()), cancel: d => C.cancel(S, V.me, d.id, today()),
  decide: d => C.decide(S, d.me ? P(d.me) : V.me, d.id, d.yes, d.note, now()), undo: d => C.undo(S, d.me ? P(d.me) : V.me, d.id), settings: d => C.saveSettings(S, V.me, d.set)
};
async function call(path, data) {
  let r;
  try { r = await (await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ...data, path, token }) })).json(); } catch { r = { error: 'net' }; }
  if (r.error === 'login' && token) { token = view = null; store.put(); draw(); }
  return r;
}
function take(st) { S.people = st.people; S.settings = st.settings; S.leaves = st.mine; ui.as = st.me; view = st.view; }
let busy = false;
async function act(path, data) {
  if (busy) return false;
  if (!LIVE) { try { LOCAL[path](data); store.put(); return true; } catch (e) { if (!e.code) throw e; toast(t('e-' + e.code, e.data)); return false; } }
  busy = true; document.body.classList.add('busy');
  const r = await call(path, data);
  busy = false; document.body.classList.remove('busy');
  if (r.error) { toast(t(T['e-' + r.error] ? 'e-' + r.error : 'e-server', r.data)); return false; }
  take(r.state); store.put(); return true;
}
/* ---------- demo: office ki attendance sheet se asli data ---------- */
function shTake(d) {
  const mine = S.leaves.filter(l => l.id[0] === 'L' && !(l.status === 'ok' && d.leaves.some(x => x.who === l.who && x.from <= l.to && x.to >= l.from)));
  S.leaves = [...d.leaves, ...mine];
  SH.settle(S.settings, d.totals);
}
const shTime = n => { const d = new Date(n); return `${dt(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`)}, ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const shText = () => sh.st === 'load' ? t('shLoad') : sh.st === 'bad' ? t('shBad', t(sh.why)) : t(sh.st === 'old' ? 'shOld' : 'shOk', shTime(sh.at)) + (sh.data.miss.length ? ' · ' + t('shMiss', sh.data.miss.map(id => P(id).name).join(', ')) : '');
async function shLoad() {
  sh.st = 'load'; draw();
  try { const d = await SH.load(S.people, today()); sh = { st: 'ok', at: Date.now(), data: d }; sh.keep = { at: sh.at, data: d }; shTake(d); store.put(); } catch (e) {
    const c = e?.code, deny = ['needs_reauth', 'server_not_connected', 'selection_required', 'blocked_by_policy', 'approval_required', 'consent_required', 'not_granted'].includes(c);
    if (!c) console.error(e);
    if (sh.keep && !deny && c !== 'none') { sh = { st: 'old', at: sh.keep.at, data: sh.keep.data, keep: sh.keep }; shTake(sh.data); }
    else { sh = { st: 'bad', why: ['needs_reauth', 'server_not_connected', 'selection_required'].includes(c) ? 'sh-auth' : deny ? 'sh-allow' : c === 'none' ? 'sh-none' : 'sh-err' }; S.leaves = [...sampleLeaves(today()), ...S.leaves.filter(l => l.id[0] === 'L')]; }
  }
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) && document.activeElement.id !== 'as'; if (!typing || ui.tab !== 'apply') draw(); else $('demo-t').textContent = shText();
}
let last = 0;
async function refresh() {
  if (!token || busy || Date.now() - last < 5000) return;
  last = Date.now(); const r = await call('state', {});
  if (r.error || busy) return;
  if (r.token) token = r.token;
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || ['apply', 'rules'].includes(ui.tab) || ui.ask;
  const same = JSON.stringify(view) === JSON.stringify(r.state.view);
  take(r.state); vapid = r.vapid; store.put();
  if (!same && !typing) draw(); else if (!V) draw();
}

/* ---------- phone notification ---------- */
let vapid = '';
const kv = (k, v) => new Promise((ok, no) => { const o = indexedDB.open('eff-chutti', 1); o.onupgradeneeded = () => o.result.createObjectStore('kv'); o.onerror = no; o.onsuccess = () => { const x = o.result.transaction('kv', 'readwrite'), q = v === undefined ? x.objectStore('kv').get(k) : x.objectStore('kv').put(v, k); x.oncomplete = () => { o.result.close(); ok(q.result); }; x.onerror = no; }; });
async function pushState() {
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), alone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return ios && !alone ? 'ios' : 'bad';
  if (Notification.permission === 'denied') return 'no';
  const reg = await navigator.serviceWorker.getRegistration('./'), sub = await reg?.pushManager.getSubscription();
  return sub && Notification.permission === 'granted' ? 'on' : 'ask';
}
const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function pushSend(sub) { await kv('token', token); await kv('lang', ui.lang); await kv('api', API); return call('sub', { endpoint: sub.endpoint, lang: ui.lang }); }
async function pushOn() {
  try {
    if (await Notification.requestPermission() !== 'granted') { push = await pushState(); return draw(); }
    if (!vapid) vapid = (await call('state', {})).vapid;
    await navigator.serviceWorker.register('sw.js', { scope: './' }); const reg = await navigator.serviceWorker.ready;
    await kv('since', Date.now());
    const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(vapid) });
    if ((await pushSend(sub)).error) throw 0;
    push = 'on'; draw(); toast(t('nOk')); call('test', {});
  } catch (e) { console.error(e); push = await pushState(); draw(); toast(t('nFail')); }
}
async function pushOff() {
  try { const reg = await navigator.serviceWorker.getRegistration('./'), sub = await reg?.pushManager.getSubscription(); if (sub) { await call('unsub', { endpoint: sub.endpoint }); await sub.unsubscribe(); } await kv('token', ''); } catch (e) { console.error(e); }
  push = 'ask';
}
const pushCard = () => !LIVE || !push ? '' : push === 'on' ? `<div class="note on"><b>${t('nOk')}</b><div class="btns"><button type="button" id="ntest">${t('nTest')}</button><button type="button" id="noff">${t('nOff')}</button></div></div>` : `<div class="note"><div><b>${t('nT')}</b><p>${t({ ask: 'nB', ios: 'nIos', no: 'nNo', bad: 'nBad' }[push])}</p></div>${push === 'ask' ? `<button type="button" class="go" id="non">${t('nOn')}</button>` : ''}</div>`;

/* ---------- screens ---------- */
const ring = b => { const c = 2 * Math.PI * 44, p = b.total ? Math.max(0, b.left) / b.total : 0; return `<div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="44" stroke-dasharray="${p * c} ${c}"${p ? '' : ' style="stroke:none"'}/></svg><span class="big">${b.left}</span><small>${t('left', b.total)}</small></div>`; };
const names = a => a.map(nm).join(t('or'));
/* Approval kahan tak pahuncha */
const steps = l => !l.two && !(l.by1 && l.by) ? '' : `<ol class="steps"><li class="${l.by1 ? 'dn' : 'now'}">${t('lv1')}: ${l.by1 ? t('okBy', nm(l.by1)) : t('waitBy', names(l.next))}</li><li class="${l.status === 'ok' ? 'dn' : l.status === 'no' ? 'bad' : l.by1 ? 'now' : ''}">${t('lv2')}: ${l.status === 'ok' ? t('okBy', nm(l.by)) : l.status === 'no' ? t('noBy', nm(l.by)) : l.by1 ? t('waitBy', names(l.next)) : t('later')}</li></ol>`;
const mineRow = l => `<div class="item"><div><b>${span(l)}</b> · ${days(l.days, l.half)}</div><div class="act">${tag(l.status)}</div><div class="mut">${tn(l.type)}${l.reason ? ' · ' + esc(L(l.reason)) : ''}${l.by && l.by !== l.who && !l.by1 ? ' · ' + t('by', nm(l.by)) : ''}${l.note ? (l.by1 ? ' · ' : ': ') + esc(l.note) : ''}</div>${steps(l)}${l.canCancel ? `<div class="btns"><button type="button" data-edit="${l.id}">${t('edit')}</button><button type="button" data-cancel="${l.id}" class="${ui.sure === l.id ? 'no' : ''}">${t(ui.sure === l.id ? 'sure' : 'cancel')}</button></div>` : ''}</div>`;
const scr = {
  home() {
    const n = V.asks.length, up = V.mine.filter(l => l.to >= today() && (l.status === 'ok' || l.status === 'wait')).reverse();
    return `<div class="hero"><div><h2>${t('hi', esc(V.me.name.split(' ')[0]))}</h2><p class="mut">${role(V.me)}<br>${t('year', yr(V.year))}</p></div><div class="rings">${ring(V.bal.pool)}<dl><div><dt>${t('kul')}</dt><dd>${V.bal.pool.total}</dd></div><div><dt>${t('li')}</dt><dd>${V.bal.pool.used}</dd></div><div><dt>${t('waitS')}</dt><dd>${V.bal.pool.wait}</dd></div></dl></div><div><button class="go" type="button" data-go="apply">${t('apply')}</button></div></div>
    ${push === 'on' ? '' : pushCard()}
    ${n ? `<div class="head tag wait" style="padding:10px 16px;white-space:normal;font-size:16px;display:flex"><span>${n === 1 ? t('wait1') : t('waitN', n)}</span><button type="button" data-go="asks">${t('see')}</button></div>` : ''}
    ${V.scope === 'me' ? '' : `<section><h2>${t('week')}</h2><div class="week">${[0, 1, 2, 3, 4, 5, 6].map(i => { const d = C.add(today(), i), a = awayOn(d), o = C.isOff(S, d), h = holiday(d); return `<div class="${o ? 'off' : ''}"><b>${i ? dt(d, 1) : t('today')}</b><div>${o ? (h ? esc(L(h.n)) : t('sunday')) : a.length ? a.slice(0, 4).map(l => nm(l.who) + (l.half ? ` (${t('dh')})` : '')).join('<br>') + (a.length > 4 ? '<br>' + t('more', a.length - 4) : '') : `<span class="mut">${t('allin')}</span>`}</div></div>`; }).join('')}</div></section>`}
    <section><h2>${t('recent')}</h2>${up.length ? `<div class="list">${up.map(mineRow).join('')}</div>` : `<p class="empty">${t('none')}</p>`}</section>${push === 'on' ? pushCard() : ''}`;
  },
  login() { return `<form class="form login" id="login"><h2>${t('login')}</h2><label>${t('mob')}<input id="lm" type="tel" inputmode="numeric" autocomplete="username" maxlength="15" required></label><label>${t('pin')}<input id="lp" type="password" inputmode="numeric" autocomplete="current-password" maxlength="6" required></label><button class="go" id="lb">${t('login')}</button></form>`; },
  apply() {
    const f = ui.f ||= { type: S.settings.types.find(x => C.may(x, V.me)).id, from: '', to: '', half: false, reason: '' };
    const on = S.settings.types.filter(x => C.may(x, V.me)), big = on.length > 6, shown = !big || ui.allT ? on : on.filter((x, i) => i < 5 || x.id === f.type);
    const pool = C.balance(f.id ? C.without(S, f.id) : S, V.me.id, V.year).pool;
    return `<div><h2>${t(f.id ? 'editH' : 'apply')}</h2><p>${t('yourLeft', pool.total, pool.left)}</p></div>${f.ok ? `<p class="warn">${t('again')}</p>` : ''}<form class="form" id="form" novalidate><label>${t('kind')}</label><div class="types" role="group" aria-label="${t('kind')}">${shown.map(x => `<button type="button" data-type="${x.id}" aria-pressed="${f.type === x.id}">${esc(L(x.n))}<small>${!x.paid ? t('nopay') : x.mon ? t('perM', x.mon) : x.days !== null ? t('leftN', C.leftOf(S, V.me.id, x.id, V.year)) : t(x.pool ? 'fromP' : 'sep')}</small></button>`).join('')}${big ? `<button type="button" id="moret" aria-expanded="${!!ui.allT}">${t(ui.allT ? 'lessT' : 'moreT')}<small>${ui.allT ? '' : '+' + (on.length - shown.length)}</small></button>` : ''}</div>
    <div class="two"><label>${t('from')}<input type="date" id="from" value="${esc(f.from)}"></label><label>${t('to')}<input type="date" id="to" value="${esc(f.to)}"></label></div>
    <label class="chk" id="halfrow"><input type="checkbox" id="half"${f.half ? ' checked' : ''}>${t('half')}</label>
    <label>${t('why')}<textarea id="reason" maxlength="300">${esc(f.reason)}</textarea></label>${f.type === 'sick' ? `<p class="mut">${t('sickh')}</p>` : ''}
    <div class="sum" id="sum" aria-live="polite"></div><button class="go" id="send">${t(f.id ? 'editS' : 'send')}</button>${f.id ? `<button type="button" data-go="mine">${t('back')}</button>` : ''}</form>`;
  },
  mine() { return `<div class="head"><h2>${t('mine')}</h2><button class="go" type="button" data-go="apply">${t('apply')}</button></div>${V.mine.length ? `<div class="list">${V.mine.map(mineRow).join('')}</div>` : `<p class="empty">${t('nomine')}</p>`}`; },
  asks() {
    return `<h2>${t('asks')}</h2>${V.asks.length ? `<div class="asks">${V.asks.map(a => { const p = P(a.who), rej = ui.ask === a.id; return `<article class="ask">${a.two ? `<div><span class="tag lv">${t(a.lv === 2 ? 'ask2' : 'ask1')}</span></div>` : ''}<div><h3>${nm(a.who)}</h3><p class="mut">${role(p)}</p></div><div><p class="big">${span(a)}</p><p>${days(a.days, a.half)} · ${tn(a.type)}</p></div>${L(a.reason) ? `<p>${esc(L(a.reason))}</p>` : ''}
      ${a.left !== null ? `<p class="mut">${t('after', a.left)}</p>` : ''}${a.late ? `<p class="warn">${t('lateT')}</p>` : ''}${a.was ? `<p class="warn">${t('wasT', `${span(a.was)}, ${tn(a.was.type)}`)}</p>` : ''}${a.clash.length ? `<p class="warn">${t('clash', [...new Set(a.clash)].map(nm).join(', '))}</p>` : ''}${a.by1 ? `<p class="okl">${t('lv1')}: ${t('okBy', nm(a.by1))}</p>` : ''}${a.first ? '' : `<p class="mut">${t('backup', names(a.next))}</p>`}
      ${rej ? `<label>${t('noteL')}<textarea id="note" maxlength="300"></textarea></label><div class="two"><button type="button" data-back>${t('back')}</button><button type="button" class="no" data-no="${a.id}">${t('nay')}</button></div>` : `<div class="two"><button type="button" class="no" data-rej="${a.id}">${t('nay')}</button><button type="button" class="go" data-yes="${a.id}">${t(a.two && a.lv === 2 ? 'yesF' : 'yes')}</button></div>`}</article>`; }).join('')}</div>` : `<p class="empty">${t('noasks')}</p>`}
    ${V.soon?.length ? `<section><h2>${t('soonH')}</h2><p class="mut">${t('soonP')}</p><div class="list">${V.soon.map(l => `<div class="item"><div><b>${nm(l.who)}</b></div><div class="act mut">${span(l)} · ${days(l.days, l.half)}</div><div class="mut">${t('waitBy', names(l.next))}</div></div>`).join('')}</div></section>` : ''}
    ${V.done.length ? `<section><h2>${t('done')}</h2><div class="list">${V.done.map(l => `<div class="item"><div><b>${nm(l.who)}</b></div><div class="act">${l.status === 'wait' ? `<span class="tag wait">${t('finW')}</span>` : tag(l.status)}</div><div class="mut">${span(l)} · ${days(l.days, l.half)}${l.note ? ' · ' + esc(l.note) : ''}</div></div>`).join('')}</div></section>` : ''}`;
  },
  team() {
    const [y, m] = ui.month.split('-').map(Number), first = `${ui.month}-01`, n = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const cells = Array.from({ length: n }, (_, i) => { const d = `${ui.month}-${pad(i + 1)}`, a = awayOn(d), h = holiday(d); return `<button type="button" data-day="${d}" aria-pressed="${ui.day === d}" class="${C.isOff(S, d) ? 'off' : a.length ? 'has' : ''}${d === today() ? ' today' : ''}" aria-label="${dt(d, 1)}, ${a.length}"><b>${i + 1}</b>${h ? `<small>${esc(L(h.n))}</small>` : ''}${a.slice(0, 2).map(l => `<small>${nm(l.who)}</small>`).join('')}${a.length > 2 ? `<small>${t('more', a.length - 2)}</small>` : ''}${a.length ? `<span class="n">${a.length}</span>` : ''}</button>`; }).join('');
    const a = awayOn(ui.day);
    return `<section><div class="mon"><button type="button" data-mon="-1" aria-label="${t('prev')}">‹</button><h2>${mon(m - 1)} ${y}</h2><button type="button" data-mon="1" aria-label="${t('next')}">›</button></div>
    <div class="cal">${DAYS[ui.lang].map(d => `<span>${d}</span>`).join('')}${'<div></div>'.repeat(C.dow(first))}${cells}</div></section>
    <section><h3>${t('away', dt(ui.day, 1))}</h3>${a.length ? `<div class="list">${a.map(l => `<div class="item"><div><b>${nm(l.who)}</b></div><div class="act mut">${span(l)}</div><div class="mut">${role(P(l.who))}${l.type ? ' · ' + tn(l.type) : ''}${l.half ? ' · ' + t('dh') : ''}</div></div>`).join('')}</div>` : `<p class="empty">${C.isOff(S, ui.day) ? t('sunday') : t('allin')}</p>`}</section>
    ${V.register.length ? `<section><h2>${t('reg')} <span class="mut">${yr(V.year)}</span></h2><div class="filters"><input id="q" type="search" placeholder="${t('find')}" aria-label="${t('find')}" value="${esc(ui.q)}">${C.full(V.me) ? `<select id="cl" aria-label="Cluster"><option value="">${t('all')}</option>${Object.keys(CL).map(c => `<option value="${c}"${ui.cl === c ? ' selected' : ''}>${ui.lang === 2 ? CL[c] : c}</option>`).join('')}<option value="-"${ui.cl === '-' ? ' selected' : ''}>${t('office')}</option></select>` : ''}<button type="button" id="copy">${t('copy')}</button></div><table><thead><tr><th>${t('name')}</th><th>${t('kul')}</th><th>${t('li')}</th><th>${t('bachi')}</th></tr></thead><tbody id="reg"></tbody></table></section>` : ''}`;
  },
  rules() {
    const s = ui.set ||= JSON.parse(JSON.stringify(S.settings)), num = (k, l) => `<label>${t(l)}<input type="number" inputmode="decimal" min="0" max="366" id="s-${k}" data-s="${k}" value="${esc(s[k])}"></label>`, chk = (k, l) => `<label class="chk"><input type="checkbox" id="s-${k}" data-s="${k}"${s[k] ? ' checked' : ''}>${t(l)}</label>`;
    const tierN = k => t(k === 'office' ? 'officeT' : k === 'sah' ? 'sahT' : k);
    const coo = S.people.some(p => p.tier === 'coo');
    return `<div><h2>${t('rulesH')}</h2><p class="mut">${t('rulesP')}</p></div><form class="set" id="set" novalidate>
    <section><h3>${t('totH')}</h3>${num('total', 'totAll')}<p class="mut">${t('totEx')}</p>${Object.keys(s.extra).map(k => `<div class="hol ex"><b>${nm(k)}</b><input type="number" inputmode="decimal" min="0" max="366" id="ex-${k}" data-ex="${k}" aria-label="${nm(k)}" value="${esc(s.extra[k])}"><button type="button" data-exx="${k}">${t('del')}</button></div>`).join('')}<label>${t('addE')}<select id="adde"><option value="">${t('pick')}</option>${S.people.filter(p => !(p.id in s.extra)).map(p => `<option value="${p.id}">${esc(p.name)} (${role(p)})</option>`).join('')}</select></label></section>
    <section><h3>${t('r1')}</h3><p class="mut">${t('tHelp')}</p><div class="tys">${s.types.map((x, i) => x.id.startsWith('sh-') ? '' : `<div class="ty${x.on ? '' : ' offt'}"><input id="tn-${i}" data-ti="${i}" data-tk="n" maxlength="40" aria-label="${t('name')}" placeholder="${t('name')}" value="${esc(L(x.n))}"><label>${t('tDays')}<input type="number" inputmode="decimal" min="0" max="366" id="td-${i}" data-ti="${i}" data-tk="days" value="${esc(x.days ?? '')}"></label><label>${t('tMon')}<input type="number" inputmode="decimal" min="0" max="31" id="tm-${i}" data-ti="${i}" data-tk="mon" value="${esc(x.mon ?? '')}"></label>${[['on', 'tOn'], ['pool', 'tPool'], ['paid', 'tPaid'], ['now', 'tNow'], ['cal', 'tCal'], ['fem', 'tFem']].map(([k, l]) => `<label class="chk"><input type="checkbox" id="t${k}-${i}" data-ti="${i}" data-tk="${k}"${x[k] ? ' checked' : ''}>${t(l)}</label>`).join('')}</div>`).join('')}</div><div><button type="button" id="addt">${t('addT')}</button></div><label>${t('startM')}<select id="s-startMonth" data-s="startMonth"><option value="4"${+s.startMonth === 4 ? ' selected' : ''}>${mon(3)}</option><option value="1"${+s.startMonth === 1 ? ' selected' : ''}>${mon(0)}</option></select></label>${chk('half', 'halfR')}${chk('sundayOff', 'sunR')}</section>
    <section><h3>${t('r2')}</h3><div class="two">${num('noticeShort', 'ns')}${num('noticeLong', 'nl')}</div>${num('backDays', 'bd')}</section>
    <section><h3>${t('rem')}</h3><div class="two">${num('remind1', 'rem1')}${num('remind2', 'rem2')}</div><p class="mut">${t('remP')}</p></section>
    <section><h3>${t('r3')}</h3><div class="route">${C.GROUPS.filter(k => k !== 'coo' || coo).map(k => `<div class="rt"><b>${tierN(k)}</b><label>${t('lv1')}<select id="r-${k}" data-r="${k}">${s.route[k] ? '' : `<option value="" selected>${t('notSet')}</option>`}${['inch', 'jpc', 'pc', 'om', 'pm', 'coo', 'auto'].filter(o => (o !== 'jpc' || k === 'sah') && o !== k && (o !== 'coo' || coo) && (o !== 'inch' || k === 'cap')).map(o => `<option value="${o}"${s.route[k] === o ? ' selected' : ''}>${t(o)}</option>`).join('')}</select></label><label>${t('lv2')}<select id="q-${k}" data-q2="${k}">${['', 'pc', 'om', 'pm', 'coo'].filter(o => o !== k && (o !== 'coo' || coo)).map(o => `<option value="${o}"${(s.route2?.[k] || '') === o ? ' selected' : ''}>${t(o || 'noLv2')}</option>`).join('')}</select></label></div>`).join('')}</div></section>
    <section><h3>${t('r4')}</h3>${s.holidays.map((h, i) => `<div class="hol"><input type="date" id="hd-${i}" data-hd="${i}" aria-label="${t('date')}" value="${esc(h.d)}"><input id="hn-${i}" data-hn="${i}" aria-label="${t('hn')}" placeholder="${t('hn')}" maxlength="60" value="${esc(L(h.n))}"><button type="button" data-hx="${i}">${t('del')}</button></div>`).join('')}<div><button type="button" id="addh">${t('addH')}</button></div></section>
    <div><button class="go">${t('save')}</button></div></form>`;
  }
};
function regRows() {
  const q = ui.q.trim().toLowerCase();
  return V.register.filter(r => { const p = P(r.id); return (!ui.cl || (ui.cl === '-' ? !p.cluster : p.cluster === ui.cl)) && p.name.toLowerCase().includes(q); });
}
const rest = r => S.settings.types.filter(x => !x.pool).reduce((n, x) => n + r.bal[x.id].used, 0);
function drawReg() { const b = $('reg'); if (b) b.innerHTML = regRows().map(r => `<tr><td>${nm(r.id)}<small>${role(P(r.id))}</small></td><td>${r.bal.pool.total}</td><td>${r.bal.pool.used}${rest(r) ? `<small>+${rest(r)} ${t('others')}</small>` : ''}</td><td><b>${r.bal.pool.left}</b></td></tr>`).join('') || `<tr><td colspan="4">${t('nobody')}</td></tr>`; }
function drawSum() {
  const f = ui.f, b = $('sum'); if (!b) return;
  $('halfrow').hidden = !S.settings.half || !f.from || f.from !== f.to;
  $('to').min = f.from;
  const who = V.approvers.map(nm).join(t('or')), who2 = (V.finals || []).map(nm).join(t('or')), foot = `<p>${who && who2 ? `${t('lv1')}: ${who}<br>${t('lv2')}: ${who2}` : who ? t('goes', who) : t(S.settings.route[C.grp(V.me)] === 'auto' ? 'autoOk' : 'noApp')}</p>`;
  if (!f.from || !f.to) { $('send').disabled = true; b.innerHTML = foot; return; }
  try {
    const l = C.check(S, V.me, f, today()), skip = C.diff(f.from, f.to) + 1 - Math.ceil(l.days);
    b.innerHTML = `<p class="big">${days(l.days, l.half)}</p>${skip ? `<p class="mut">${t('skip', skip)}</p>` : ''}${C.typeOf(S, l.type).cal ? `<p class="mut">${t('calN')}</p>` : ''}${foot}${l.late ? `<p class="warn">${t('lateW', l.need)}</p>` : ''}`; $('send').disabled = false;
  } catch (e) { if (!e.code) throw e; b.innerHTML = `<p class="err">${t('e-' + e.code, e.data)}</p>`; $('send').disabled = true; }
}
function tabs() { return ['home', 'apply', 'mine', ...(V.approves ? ['asks'] : []), ...(V.scope === 'me' ? [] : ['team']), ...(V.admin ? ['rules'] : [])]; }
function draw(top) {
  if (SH) { document.body.classList.toggle('phone', !!ui.ph); $('pcph').innerHTML = ['pc', 'ph'].map(k => `<button type="button" data-ph="${k}" aria-pressed="${(k === 'ph') === !!ui.ph}">${t('v' + k)}</button>`).join(''); }
  $('demo').hidden = LIVE; $('out').hidden = !LIVE || !token; $('out').textContent = t('logout');
  if (LIVE && !view) { V = null; document.documentElement.lang = ui.lang === 1 ? 'en' : 'hi'; $('title').textContent = t('title'); $('nav').hidden = true; document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === ui.lang)); $('main').innerHTML = token ? `<p class="empty">${t('busy')}</p>` : scr.login(); return; }
  $('nav').hidden = false;
  if (!LIVE) S.settings = C.noCoo(S.people, S.settings);
  V = LIVE ? { ...view, me: P(ui.as) } : C.view(S, P(ui.as), today());
  if (!tabs().includes(ui.tab)) ui.tab = 'home';
  document.documentElement.lang = ui.lang === 1 ? 'en' : 'hi';
  $('title').textContent = t('title'); $('demo-t').textContent = SH ? shText() : t('demo'); if (SH) { $('sync').textContent = t('shAgain'); $('sync').disabled = sh.st === 'load'; } $('demo-l').textContent = t('as'); $('reset').textContent = t('reset');
  $('as').innerHTML = S.people.map(p => `<option value="${p.id}"${p.id === ui.as ? ' selected' : ''}>${esc(p.name)} (${role(p)})</option>`).join('');
  document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === ui.lang));
  $('nav').innerHTML = tabs().map(k => `<button type="button" data-go="${k}"${k === ui.tab ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>${t(k === 'apply' ? 'applyS' : k)}${k === 'asks' && V.asks.length ? `<i>${V.asks.length}</i>` : ''}</button>`).join('');
  if (sh.st === 'load' && !sh.at) { $('main').innerHTML = `<p class="empty">${t('shLoad')}</p>`; return; }
  $('main').innerHTML = scr[ui.tab](); drawReg(); if (ui.tab === 'apply') drawSum();
  if (top) { scrollTo(0, 0); if (SH) $('scr').scrollTop = 0; }
}
function go(k) { $('toast').hidden = true; ui.tab = k; ui.ask = ui.sure = ui.set = null; draw(1); }

/* ---------- clicks ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.l) { ui.lang = +d.l; store.put(); draw(); if (push === 'on') kv('lang', ui.lang).catch(() => {}); }
  else if (b.id === 'non') { b.disabled = true; pushOn(); }
  else if (b.id === 'noff') { b.disabled = true; pushOff().then(() => draw()); }
  else if (b.id === 'ntest') call('test', {}).then(r => toast(t(r.error ? 'nFail' : 'nSent')));
  else if (b.id === 'out') { b.disabled = true; pushOff().then(() => { token = view = null; push = ''; S = fresh(); ui.tab = 'home'; store.put(); b.disabled = false; draw(1); }); }
  else if (d.go) { if (ui.f?.id) ui.f = null; go(d.go); }
  else if (d.edit) { const l = C.find(S.leaves, d.edit); ui.f = { id: l.id, ok: l.status === 'ok', type: l.type, from: l.from, to: l.to, half: !!l.half, reason: L(l.reason) || '' }; go('apply'); }
  else if (d.type) { ui.f.type = d.type; draw(); }
  else if (d.cancel) { if (ui.sure !== d.cancel) { ui.sure = d.cancel; draw(); } else { ui.sure = null; act('cancel', { id: d.cancel }).then(r => { if (V) draw(); if (r) toast(t('cancelled')); }); } }
  else if (d.rej) { ui.ask = d.rej; draw(); $('note').focus(); }
  else if ('back' in d) { ui.ask = null; draw(); }
  else if (d.yes || d.no) {
    const id = d.yes || d.no, me = V.me.id, a = V.asks.find(x => x.id === id), two = a?.two && a.lv === 1;
    act('decide', { me, id, yes: !!d.yes, note: d.no ? $('note').value : '' }).then(r => { if (!r) return; ui.ask = null; draw(); toast(t(!d.yes ? 'no' : two ? 'okL1' : 'ok'), () => act('undo', { me, id }).then(r => { if (r) { draw(); toast(t('undone')); } })); });
  }
  else if (d.day) { ui.day = d.day; draw(); }
  else if (d.mon) { let [y, m] = ui.month.split('-').map(Number); m += +d.mon; if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; } ui.month = `${y}-${pad(m)}`; ui.day = ui.month === today().slice(0, 7) ? today() : `${ui.month}-01`; draw(); }
  else if (d.exx) { delete ui.set.extra[d.exx]; draw(); }
  else if (d.hx) { ui.set.holidays.splice(+d.hx, 1); draw(); }
  else if (b.id === 'moret') { ui.allT = !ui.allT; draw(); }
  else if (b.id === 'addt') { let n = 1; while (ui.set.types.some(x => x.id === 'x' + n)) n++; ui.set.types.push({ id: 'x' + n, n: '', days: '', mon: '', on: true, pool: true, paid: true, now: false, cal: false, fem: false }); draw(); $('tn-' + (ui.set.types.length - 1)).focus(); }
  else if (b.id === 'addh') { ui.set.holidays.push({ d: '', n: '' }); draw(); $('hd-' + (ui.set.holidays.length - 1)).focus(); }
  else if (d.ph) { ui.ph = d.ph === 'ph'; store.put(); draw(1); }
  else if (b.id === 'sync') shLoad();
  else if (b.id === 'reset') { S = fresh(); if (sh.data) shTake(sh.data); ui.f = ui.set = null; store.put(); go('home'); }
  else if (b.id === 'copy') {
    const txt = [[t('name'), 'Role', 'Cluster', t('kul'), t('li'), t('bachi'), ...S.settings.types.map(x => `${L(x.n)} (${t('taken')})`)], ...regRows().map(r => { const p = P(r.id); return [p.name, p.role, p.cluster, r.bal.pool.total, r.bal.pool.used, r.bal.pool.left, ...S.settings.types.map(x => r.bal[x.id].used)]; })].map(r => r.join('\t')).join('\n');
    try { navigator.clipboard.writeText(txt).then(() => toast(t('copied')), () => toast(t('nocopy'))); } catch { toast(t('nocopy')); }
  }
});
document.addEventListener('input', e => {
  const x = e.target, d = x.dataset, v = x.type === 'checkbox' ? x.checked : x.value;
  if (x.id === 'adde') { if (v) { ui.set.extra[v] = ui.set.total; draw(); $('ex-' + v).focus(); } }
  else if (d.ex) ui.set.extra[d.ex] = v;
  else if (d.tk) { ui.set.types[d.ti][d.tk] = v; if (d.tk === 'on') x.closest('.ty').classList.toggle('offt', !v); }
  else if (x.id === 'q') { ui.q = v; drawReg(); }
  else if (x.id === 'cl') { ui.cl = v; drawReg(); }
  else if (d.s) ui.set[d.s] = v; else if (d.r) ui.set.route[d.r] = v; else if (d.q2) (ui.set.route2 ||= {})[d.q2] = v; else if (d.hd) ui.set.holidays[d.hd].d = v; else if (d.hn) ui.set.holidays[d.hn].n = v;
  else if (['from', 'to', 'half', 'reason'].includes(x.id)) { ui.f[x.id] = v; if (x.id === 'from' && v && (!ui.f.to || ui.f.to < v)) { ui.f.to = v; $('to').value = v; } if (x.id !== 'reason') drawSum(); }
});
$('as').addEventListener('change', e => { ui.as = e.target.value; ui.f = null; ui.cl = ui.q = ''; store.put(); go(ui.tab); });
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'form') { const ed = ui.f.id, auto = S.settings.route[C.grp(V.me)] === 'auto'; $('send').disabled = true; act(ed ? 'edit' : 'apply', ui.f).then(r => { if (r) { ui.f = null; go('mine'); toast(t(ed ? 'edited' : auto ? 'saved' : 'sent')); } else if ($('send')) $('send').disabled = false; }); }
  if (e.target.id === 'set') act('settings', { set: ui.set }).then(r => { if (r) { go('rules'); toast(t('rsaved')); } });
  if (e.target.id === 'login') { $('lb').disabled = true; $('lb').textContent = t('busy'); call('login', { mobile: $('lm').value, pin: $('lp').value }).then(async r => { if (r.error) { $('lb').disabled = false; $('lb').textContent = t('login'); return toast(t(T['e-' + r.error] ? 'e-' + r.error : 'e-server')); } token = r.token; vapid = r.vapid; take(r.state); store.put(); push = await pushState().catch(() => 'bad'); if (push === 'on') push = 'ask'; ui.tab = tabOf() || 'home'; draw(1); }); }
});

function start(d) {
  const o = store.get();
  if (o?.leaves && o.settings) { S.leaves = o.leaves; if (o.settings.total === undefined) { o.settings.types = [...S.settings.types, ...(o.settings.types || []).filter(x => /^x\d/.test(x.id)).map(x => ({ ...x, pool: true }))]; delete o.settings.casual; delete o.settings.sick; } const def = S.settings.types; S.settings = Object.assign(S.settings, o.settings); if (!S.settings.om) { ['office', 'pc'].forEach(k => { if (S.settings.route[k] === 'pm') S.settings.route[k] = 'om'; }); S.settings.om = 1; } if (!S.settings.route.sah || !S.settings.route.om) ['sah', 'office', 'pc', 'om', 'pm'].forEach(k => { S.settings.route[k] = C.DEFAULTS.route[k]; S.settings.route2[k] = C.DEFAULTS.route2[k]; }); def.forEach((x, i) => { const y = C.find(S.settings.types, x.id); if (!y) S.settings.types.splice(i, 0, x); else { if (y.fem === undefined) y.fem = x.fem; if (Array.isArray(y.n)) y.n = x.n; } }); S.seq = o.seq || 0; ui.as = P(o.as) ? o.as : ui.as; ui.lang = [0, 1, 2].includes(o.lang) ? o.lang : 0; ui.ph = !!o.ph; sh.keep = o.old; }
  if (d?.ui) Object.assign(ui, d.ui);
  draw(); if (SH) shLoad();
}
const tabOf = () => { const h = location.hash.slice(1); return h === 'asks' || h === 'mine' ? h : ''; };
async function live() {
  const o = store.get(); ui.lang = [0, 1, 2].includes(o?.lang) ? o.lang : 0; token = o?.token || null;
  if (token && o.state) take(o.state);
  ui.tab = tabOf() || 'home'; draw(); refresh();
  push = await pushState().catch(() => 'bad'); if (V && ui.tab === 'home') draw();
  if (push === 'on' && token) { const reg = await navigator.serviceWorker.getRegistration('./'); pushSend(await reg.pushManager.getSubscription()); }
}
if (LIVE) {
  navigator.serviceWorker?.register('sw.js', { scope: './' }).catch(() => {});
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); }); setInterval(() => { if (!document.hidden) refresh(); }, 60000);
  navigator.serviceWorker?.addEventListener('message', e => { if (e.data?.tab && V) { ui.tab = e.data.tab; draw(1); } last = 0; refresh(); });
  addEventListener('hashchange', () => { if (V && tabOf()) go(tabOf()); });
  live();
}
const hot = LIVE ? null : window.claude?.hot;
hot?.snapshot?.(() => ({ ui }));
if (!LIVE) hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
