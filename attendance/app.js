{
const LIVE = !!window.API, C = AttCore, SH = window.AttSheet, $ = id => document.getElementById(id), KEY = 'eff-attendance-test-1', LEAVE_URL = 'https://earthfocus-livelihood.github.io/chutti/';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pad = n => String(n).padStart(2, '0');
const day = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, today = () => day(new Date());
const now = () => { const d = new Date(); return `${day(d)}T${ui.clk || `${pad(d.getHours())}:${pad(d.getMinutes())}`}`; }; /* ui.clk: preview me chuna hua samay */

/* ---------- bhasha: [Hinglish, English, Hindi] ---------- */
const T = {
  title: ['Team ki attendance', 'Team attendance', 'टीम की उपस्थिति'],
  shLoad: ['Attendance sheet load ho rahi hai…', 'Loading the attendance sheet…', 'अटेंडेंस शीट लोड हो रही है…'],
  shOk: ['Preview. {0} tak office ki sheet ka asli data. {1} ki attendance aur location namoona hai.', 'Preview. Real office sheet data up to {0}. Attendance and locations for {1} are samples.', 'प्रीव्यू। {0} तक ऑफ़िस की शीट का असली डेटा। {1} की उपस्थिति और लोकेशन सैंपल है।'],
  shBad: ['Test version. Sheet nahi khuli, isliye yeh sample data hai. {0}', 'Test version. The sheet did not open, so this is sample data. {0}', 'टेस्ट वर्ज़न। शीट नहीं खुली, इसलिए यह सैंपल डेटा है। {0}'],
  shMiss: ['Sheet me naam nahi mila: {0}', 'Not found in the sheet: {0}', 'शीट में नाम नहीं मिला: {0}'],
  shAgain: ['Refresh karein', 'Refresh', 'रिफ़्रेश करें'],
  'sh-auth': ['Claude ki Settings me Google Sheets connector phir se jodein.', 'Reconnect Google Sheets in Claude settings.', 'Claude की Settings में Google Sheets कनेक्टर फिर से जोड़ें।'],
  'sh-allow': ['Google Sheets ki anumati dein, phir “Refresh karein” dabayein.', 'Allow Google Sheets, then press Refresh.', 'Google Sheets की अनुमति दें, फिर “रिफ़्रेश करें” दबाएँ।'],
  'sh-none': ['Ise Claude app me ya claude.ai par apne account se kholein.', 'Open this in the Claude app or on claude.ai with your account.', 'इसे Claude ऐप में या claude.ai पर अपने अकाउंट से खोलें।'],
  'sh-err': ['Thodi der baad “Refresh karein” dabayein.', 'Press Refresh in a little while.', 'थोड़ी देर बाद “रिफ़्रेश करें” दबाएँ।'],
  vpc: ['Computer', 'Computer', 'कंप्यूटर'], vph: ['Mobile', 'Mobile', 'मोबाइल'], as: ['Is staff ke roop me dekhein', 'View as', 'इस स्टाफ़ के रूप में देखें'], reset: ['Reset karein', 'Reset', 'रीसेट करें'],
  home: ['Home', 'Home', 'होम'], dash: ['Dashboard', 'Dashboard', 'डैशबोर्ड'], team: ['Team', 'Team', 'टीम'], reg: ['Register', 'Register', 'रजिस्टर'], how: ['Kaise chalega', 'How it works', 'कैसे चलेगा'], rules: ['Niyam', 'Rules', 'नियम'],
  hi: ['Namaste, {0} ji', 'Hello, {0}', 'नमस्ते, {0} जी'],
  ask: ['Aaj ki attendance lagayein', 'Mark today’s attendance', 'आज की उपस्थिति लगाएँ'], askOff: ['Aaj avkash hai. Kaam par hain tabhi lagayein.', 'Today is a holiday. Mark only if you are working.', 'आज अवकाश है। काम पर हैं तभी लगाएँ।'],
  p: ['Upasthit', 'Present', 'उपस्थित'], h: ['Aadha din', 'Half day', 'आधा दिन'], a: ['Anupasthit / chutti', 'Absent / leave', 'अनुपस्थित / छुट्टी'], aS: ['Anupasthit', 'Absent', 'अनुपस्थित'], miss: ['Baaki', 'Not marked', 'बाकी'], off: ['Avkash', 'Holiday', 'अवकाश'], leave: ['Anupasthit · approved chutti', 'Absent · approved leave', 'अनुपस्थित · स्वीकृत छुट्टी'], fromL: ['Chutti app se apne aap', 'Automatic from the leave app', 'छुट्टी ऐप से अपने आप'], hadL: ['Is din approved chutti thi', 'Had approved leave this day', 'इस दिन स्वीकृत छुट्टी थी'], doneL: ['Aaj aapki chutti approved hai, isliye anupasthit lag gaya hai', 'Your leave is approved today, so you are marked absent', 'आज आपकी छुट्टी स्वीकृत है, इसलिए अनुपस्थित लग गया है'], came: ['Phir bhi kaam par aaye hain?', 'Came to work anyway?', 'फिर भी काम पर आए हैं?'],
  tryL: ['Preview: is staff ki aaj ki chutti approve karke dekhein', 'Preview: approve this person’s leave for today', 'प्रीव्यू: इस स्टाफ़ की आज की छुट्टी स्वीकृत करके देखें'], tryX: ['Preview: yeh chutti hatayein', 'Preview: remove this leave', 'प्रीव्यू: यह छुट्टी हटाएँ'], locNeed: ['Location milne par hi upasthit lagega.', 'You are marked present only when location is received.', 'लोकेशन मिलने पर ही उपस्थित लगेगा।'],
  doneP: ['Aaj aap upasthit hain', 'You are present today', 'आज आप उपस्थित हैं'], doneH: ['Aaj aapka aadha din laga hai', 'You are marked for half a day', 'आज आपका आधा दिन लगा है'], doneA: ['Aaj aap anupasthit / chutti par hain', 'You are absent / on leave today', 'आज आप अनुपस्थित / छुट्टी पर हैं'],
  byO: ['{0} dwara', 'by {0}', '{0} द्वारा'], bySh: ['Office ki sheet se', 'From the office sheet', 'ऑफ़िस की शीट से'], toH: ['Aadha din karein', 'Change to half day', 'आधा दिन करें'], toP: ['Poora din karein', 'Change to full day', 'पूरा दिन करें'],
  onLeave: ['Chutti par hain?', 'On leave?', 'छुट्टी पर हैं?'], leaveL: ['Chutti app me aavedan karein', 'Apply in the leave app', 'छुट्टी ऐप में आवेदन करें'],
  oldT: ['Yeh din abhi baaki hain', 'These days are still not marked', 'ये दिन अभी बाकी हैं'],
  myM: ['Mera mahina', 'My month', 'मेरा महीना'], ring: ['{0} din me se', 'of {0} days', '{0} दिन में से'], extra: ['Avkash me kaam', 'Worked on holidays', 'अवकाश में काम'], away: ['Anupasthit / chutti', 'Absent / leave', 'अनुपस्थित / छुट्टी'],
  tmN: ['Aapki team me {0} logon ki aaj ki attendance baaki hai', '{0} people in your team have not marked today', 'आपकी टीम में {0} लोगों की आज की उपस्थिति बाकी है'], see: ['Dekhein', 'View', 'देखें'],
  prev: ['Pichla', 'Previous', 'पिछला'], next: ['Agla', 'Next', 'अगला'], find: ['Naam khojein', 'Search name', 'नाम खोजें'], all: ['Sabhi cluster', 'All clusters', 'सभी क्लस्टर'], office: ['Office aur anya', 'Office and others', 'ऑफ़िस और अन्य'], nobody: ['Koi staff nahi mila.', 'No staff found.', 'कोई स्टाफ़ नहीं मिला।'],
  fill: ['Attendance lagayein', 'Mark', 'उपस्थिति लगाएँ'], fix: ['Sudhaarein', 'Correct', 'सुधारें'], close: ['Band karein', 'Close', 'बंद करें'], noteL: ['Kaaran (pehle se lagi attendance badalne par zaroori)', 'Reason (needed when changing an existing entry)', 'कारण (पहले से लगी उपस्थिति बदलने पर ज़रूरी)'], was: ['Pehle: {0}', 'Earlier: {0}', 'पहले: {0}'],
  saved: ['Attendance lag gayi', 'Attendance saved', 'उपस्थिति लग गई'],
  name: ['Naam', 'Name', 'नाम'], tP: ['Kul upasthit', 'Total present', 'कुल उपस्थित'], tW: ['Kaam ke din', 'Working days', 'काम के दिन'], tA: ['Anupasthit', 'Absent', 'अनुपस्थित'], tM: ['Baaki', 'Not marked', 'बाकी'], tE: ['Avkash me kaam', 'Holiday work', 'अवकाश में काम'],
  copy: ['Excel ke liye copy karein', 'Copy for Excel', 'Excel के लिए कॉपी करें'], copied: ['Copy ho gaya, Excel me paste karein', 'Copied, paste it into Excel', 'कॉपी हो गया, Excel में पेस्ट करें'], nocopy: ['Copy nahi ho paya', 'Could not copy', 'कॉपी नहीं हो पाया'],
  key: ['1 = poora din, ½ = aadha din, 0 = anupasthit ya chutti, • = baaki', '1 = full day, ½ = half day, 0 = absent or on leave, • = not marked', '1 = पूरा दिन, ½ = आधा दिन, 0 = अनुपस्थित या छुट्टी, • = बाकी'],
  rulesH: ['Attendance ke niyam', 'Attendance rules', 'उपस्थिति के नियम'], rulesP: ['Yeh niyam abhi prastavit hain.', 'These rules are proposed for now.', 'ये नियम अभी प्रस्तावित हैं।'],
  bd: ['Staff apni attendance kitne din peeche tak laga sakta hai (location ka niyam band ho tabhi)', 'How many days back staff can mark their own (only when the location rule is off)', 'स्टाफ़ अपनी उपस्थिति कितने दिन पीछे तक लगा सकता है (लोकेशन का नियम बंद हो तभी)'], fd: ['Manager kitne din peeche tak sudhaar sakta hai', 'How many days back a manager can correct', 'मैनेजर कितने दिन पीछे तक सुधार सकता है'], rm: ['Attendance baaki ho to reminder ka samay (live app me chalega)', 'Reminder time if not marked (works in the live app)', 'उपस्थिति बाकी हो तो रिमाइंडर का समय (लाइव ऐप में चलेगा)'],
  halfR: ['Aadhe din ki attendance ki anumati', 'Allow half days', 'आधे दिन की उपस्थिति की अनुमति'], sunR: ['Ravivar ko avkash maanein', 'Sunday is a holiday', 'रविवार को अवकाश मानें'], r4: ['Avkash ke din', 'Holidays', 'अवकाश के दिन'], addH: ['Avkash jodein', 'Add holiday', 'अवकाश जोड़ें'], del: ['Hatayein', 'Remove', 'हटाएँ'], date: ['Tareekh', 'Date', 'तारीख़'], save: ['Niyam save karein', 'Save rules', 'नियम सेव करें'], rsaved: ['Niyam save ho gaye', 'Rules saved', 'नियम सेव हो गए'],
  'e-deny': ['Aapko iski anumati nahi hai.', 'You are not allowed to do this.', 'आपको इसकी अनुमति नहीं है।'], 'e-future': ['Aane wale din ki attendance abhi nahi lag sakti.', 'Future days cannot be marked yet.', 'आने वाले दिन की उपस्थिति अभी नहीं लग सकती।'], 'e-past': ['{0} din se purani attendance yahan se nahi badal sakti.', 'Entries older than {0} days cannot be changed here.', '{0} दिन से पुरानी उपस्थिति यहाँ से नहीं बदल सकती।'], 'e-locked': ['Yeh attendance manager ya office ne lagayi hai. Badalne ke liye unse kahein.', 'Your manager or the office marked this. Ask them to change it.', 'यह उपस्थिति मैनेजर या ऑफ़िस ने लगाई है। बदलने के लिए उनसे कहें।'], 'e-leave': ['Chutti ke liye chutti app me aavedan karein.', 'Please apply in the leave app.', 'छुट्टी के लिए छुट्टी ऐप में आवेदन करें।'], 'e-note': ['Kripya badalne ka kaaran likhein.', 'Please write a reason for the change.', 'कृपया बदलने का कारण लिखें।'], 'e-num': ['Kripya sahi sankhya bharein.', 'Please enter a valid number.', 'कृपया सही संख्या भरें।'],
  demoLoc: ['Preview me asli GPS nahi chalta. Dekhne ke liye location chunein:', 'Real GPS does not run in this preview. Choose a location to try:', 'प्रीव्यू में असली GPS नहीं चलता। देखने के लिए लोकेशन चुनें:'], dl1: ['Patch par', 'At the patch', 'पैच पर'], dl2: ['Patch se 3 km door', '3 km from the patch', 'पैच से 3 km दूर'], dl3: ['Location band hai', 'Location is off', 'लोकेशन बंद है'],
  loc: ['Location', 'Location', 'लोकेशन'], locAt: ['{0} patch par', 'at patch {0}', '{0} पैच पर'], locNear: ['{0} patch se {1}', '{1} from patch {0}', '{0} पैच से {1}'], locNo: ['Location nahi mili', 'No location', 'लोकेशन नहीं मिली'], map: ['Map par dekhein', 'Open in maps', 'मैप पर देखें'],
  farMe: ['Aap apne patch {0} se {1} door hain. Aapke incharge ko notification gaya hai.', 'You are {1} from your patch {0}. Your incharge has been notified.', 'आप अपने पैच {0} से {1} दूर हैं। आपके इंचार्ज को नोटिफ़िकेशन गया है।'], pingB: ['Abhi ki location bhejein', 'Send current location', 'अभी की लोकेशन भेजें'], pinged: ['Location bhej di gayi', 'Location sent', 'लोकेशन भेज दी गई'], outB: ['Kaam khatam', 'End work', 'काम ख़त्म'], outAt: ['Kaam khatam: {0}', 'Work ended: {0}', 'काम ख़त्म: {0}'], inAt: ['Shuru: {0}', 'Started: {0}', 'शुरू: {0}'],
  alH: ['Notification: patch se {0} km bahar', 'Notifications: more than {0} km from the patch', 'नोटिफ़िकेशन: पैच से {0} km बाहर'], alT: ['{0} apne patch {1} se {2} door hain', '{0} is {2} from their patch {1}', '{0} अपने पैच {1} से {2} दूर हैं'], alNo: ['Koi captain apne patch se bahar nahi hai.', 'No captain is away from their patch.', 'कोई कैप्टन अपने पैच से बाहर नहीं है।'],
  dSub: ['{0} ki attendance aur location namoona hai, asli nahi. Pichle din ka data office ki sheet se hai.', 'Attendance and locations for {0} are samples, not real. Earlier days come from the office sheet.', '{0} की उपस्थिति और लोकेशन सैंपल है, असली नहीं। पिछले दिनों का डेटा ऑफ़िस की शीट से है।'],
  dDone: ['Upasthit', 'Present', 'उपस्थित'], dMiss: ['Nahi lagayi', 'Not marked', 'नहीं लगाई'], dLoc: ['Location mili', 'Location received', 'लोकेशन मिली'], dFlag: ['Captain patch se bahar', 'Captains away from patch', 'कैप्टन पैच से बाहर'], dAway: ['Chutti ya anupasthit', 'Leave or absent', 'छुट्टी या अनुपस्थित'],
  notH: ['Kisne nahi lagayi', 'Who has not marked', 'किसने नहीं लगाई'], yesH: ['Kaun upasthit hai', 'Who is present', 'कौन उपस्थित है'], allDone: ['Sabne attendance laga di hai.', 'Everyone has marked.', 'सबने उपस्थिति लगा दी है।'], clH: ['Cluster ke hisaab se', 'By cluster', 'क्लस्टर के हिसाब से'], mapH: ['Kaun kahan hai', 'Who is where', 'कौन कहाँ है'], mapK: ['Naam dekhne ke liye gola dabayein. Hara: patch par staff. Kaala: field ya office me baaki team. Laal: captain patch se bahar. Khaali gola: abhi koi nahi.', 'Tap a circle for names. Green: staff at the patch. Dark: other team in the field or office. Red: captain away from the patch. Empty circle: no one yet.', 'नाम देखने के लिए गोला दबाएँ। हरा: पैच पर स्टाफ़। काला: फ़ील्ड या ऑफ़िस में बाकी टीम। लाल: कैप्टन पैच से बाहर। ख़ाली गोला: अभी कोई नहीं।'], bySomeone: ['Manager ne lagayi', 'Marked by a manager', 'मैनेजर ने लगाई'],
  kmR: ['Patch captain apne patch se kitne km bahar ho to notification jaye', 'Notify when a patch captain is this many km from their patch', 'पैच कैप्टन अपने पैच से कितने km बाहर हो तो नोटिफ़िकेशन जाए'], locR: ['Location milne par hi upasthit lage', 'Mark present only with location', 'लोकेशन मिलने पर ही उपस्थित लगे'], outR: ['“Kaam khatam” button dikhayein', 'Show the “End work” button', '“काम ख़त्म” बटन दिखाएँ'],
  'e-needloc': ['Location nahi mili, isliye attendance nahi lagi. Phone me location chalu karke dobara dabayein.', 'No location, so attendance was not marked. Turn on location and try again.', 'लोकेशन नहीं मिली, इसलिए उपस्थिति नहीं लगी। फ़ोन में लोकेशन चालू करके दोबारा दबाएँ।'], 'e-mine': ['Purane din ki attendance aapke manager lagayenge.', 'Your manager marks earlier days.', 'पुराने दिन की उपस्थिति आपके मैनेजर लगाएँगे।'],
  'e-noloc': ['Location nahi mili. Phone me location chalu karke dobara koshish karein.', 'No location. Turn on location and try again.', 'लोकेशन नहीं मिली। फ़ोन में लोकेशन चालू करके दोबारा कोशिश करें।'],
  dl1o: ['Field me', 'In the field', 'फ़ील्ड में'], dl2o: ['Office me', 'At the office', 'ऑफ़िस में'], locO: ['Field ya office', 'Field or office', 'फ़ील्ड या ऑफ़िस'], who2: ['Kaun kahan se attendance laga sakta hai', 'Where each person can mark from', 'कौन कहाँ से उपस्थिति लगा सकता है'], who2a: ['Patch captain: apne patch se. {0} km se zyada door hone par notification jayega.', 'Patch captains: from their patch. More than {0} km away sends a notification.', 'पैच कैप्टन: अपने पैच से। {0} km से ज़्यादा दूर होने पर नोटिफ़िकेशन जाएगा।'], who2b: ['Baaki sab (incharge, office, driver, drone team, manager): kisi bhi field ya office se. Office ya field chunkar patch ya jagah batayenge. Doori ka koi niyam nahi.', 'Everyone else (incharges, office, drivers, drone team, managers): from any field or office. They choose office or field and name the patch or place. No distance rule.', 'बाकी सब (इंचार्ज, ऑफ़िस, ड्राइवर, ड्रोन टीम, मैनेजर): किसी भी फ़ील्ड या ऑफ़िस से। ऑफ़िस या फ़ील्ड चुनकर पैच या जगह बताएँगे। दूरी का कोई नियम नहीं।'],
  wh: ['Aap abhi kahan hain?', 'Where are you now?', 'आप अभी कहाँ हैं?'], whF: ['Field me kis jagah hain?', 'Where in the field?', 'फ़ील्ड में किस जगह हैं?'], whP: ['Patch chunein', 'Choose a patch', 'पैच चुनें'], whA: ['Aur patch', 'Other patches', 'और पैच'], whO: ['Patch ke alawa koi jagah (gaon ya jagah ka naam)', 'Somewhere else (village or place name)', 'पैच के अलावा कोई जगह (गाँव या जगह का नाम)'], whN: ['Aage badhein', 'Continue', 'आगे बढ़ें'], back: ['Wapas', 'Back', 'वापस'], pOff: ['Office', 'Office', 'ऑफ़िस'], pPat: ['Field, {0} patch', 'Field, patch {0}', 'फ़ील्ड, {0} पैच'], pOth: ['Field, {0}', 'Field, {0}', 'फ़ील्ड, {0}'], locOn: ['Location chalu hai', 'Location is on', 'लोकेशन चालू है'],
  'e-place': ['Kripya bataiye aap kis patch ya jagah par hain.', 'Please say which patch or place you are at.', 'कृपया बताइए आप किस पैच या जगह पर हैं।'],
  ltT: ['{0} late', '{0} late', '{0} लेट'], ltH: ['Notification: {0} ke baad attendance', 'Notifications: attendance after {0}', 'नोटिफ़िकेशन: {0} के बाद उपस्थिति'], ltA: ['{0} ne {1} late attendance lagayi', '{0} marked attendance {1} late', '{0} ने {1} लेट उपस्थिति लगाई'], ltM: ['{0} logon ne {1} tak attendance nahi lagayi', '{0} people had not marked by {1}', '{0} लोगों ने {1} तक उपस्थिति नहीं लगाई'], ltNo: ['Koi late nahi hai.', 'No one is late.', 'कोई लेट नहीं है।'], ltAll: ['Sab dekhein', 'See all', 'सब देखें'],
  ltBy: ['{0} tak lagayein', 'Mark by {0}', '{0} तक लगाएँ'], ltOver: ['{0} ka samay nikal gaya hai. Ab attendance late likhi jayegi.', 'It is past {0}. Attendance will now be marked late.', '{0} का समय निकल गया है। अब उपस्थिति लेट लिखी जाएगी।'], ltMe: ['Aaj aapki attendance {0} late lagi. Aapke manager ko notification gaya hai.', 'You marked {0} late today. Your manager has been notified.', 'आज आपकी उपस्थिति {0} लेट लगी। आपके मैनेजर को नोटिफ़िकेशन गया है।'], dLate: ['Late', 'Late', 'लेट'], ltR: ['Attendance kitne baje tak lagni chahiye (iske baad late)', 'Attendance must be marked by (late after this)', 'उपस्थिति कितने बजे तक लगनी चाहिए (इसके बाद लेट)'],
  ck: ['Samay', 'Time', 'समय'], ck0: ['Abhi ka samay', 'Current time', 'अभी का समय'], hr: ['ghante', 'h', 'घंटे'], mn: ['min', 'min', 'मिनट'],
  login: ['Login karein', 'Log in', 'लॉगिन करें'], mob: ['Mobile number', 'Mobile number', 'मोबाइल नंबर'], pin: ['PIN (6 ank)', 'PIN (6 digits)', 'पिन (6 अंक)'], logout: ['Logout', 'Log out', 'लॉगआउट'], busy: ['Kripya pratiksha karein…', 'Please wait…', 'कृपया प्रतीक्षा करें…'],
  nT: ['Phone par turant notification paayein', 'Get notifications on your phone', 'फ़ोन पर तुरंत नोटिफ़िकेशन पाएँ'], nB: ['Attendance ka reminder aur zaroori soochna turant milegi, app band ho tab bhi.', 'You will get attendance reminders and alerts at once, even when the app is closed.', 'उपस्थिति का रिमाइंडर और ज़रूरी सूचना तुरंत मिलेगी, ऐप बंद हो तब भी।'], nOn: ['Notification chalu karein', 'Turn on notifications', 'नोटिफ़िकेशन चालू करें'], nIos: ['iPhone me pehle Share button dabakar “Add to Home Screen” karein, phir wahan se app kholein.', 'On iPhone, first tap Share, then “Add to Home Screen”, and open the app from there.', 'iPhone में पहले Share बटन दबाकर “Add to Home Screen” करें, फिर वहाँ से ऐप खोलें।'], nNo: ['Is phone me notification band hai. Browser ki site settings me jaakar “Allow” karein.', 'Notifications are blocked on this phone. Choose “Allow” in the browser’s site settings.', 'इस फ़ोन में नोटिफ़िकेशन बंद है। ब्राउज़र की साइट सेटिंग में जाकर “Allow” करें।'], nBad: ['Is browser me notification uplabdh nahi hai. Kripya Chrome me kholein.', 'This browser does not support notifications. Please use Chrome.', 'इस ब्राउज़र में नोटिफ़िकेशन उपलब्ध नहीं है। कृपया Chrome में खोलें।'], nOk: ['Notification chalu hai', 'Notifications are on', 'नोटिफ़िकेशन चालू है'], nTest: ['Test bhejein', 'Send a test', 'टेस्ट भेजें'], nOff: ['Band karein', 'Turn off', 'बंद करें'], nSent: ['Test bheja gaya, kuch second me aayega', 'Test sent, it should arrive in a few seconds', 'टेस्ट भेजा गया, कुछ सेकंड में आएगा'], nFail: ['Notification chalu nahi ho paya. Kripya dobara koshish karein.', 'Could not turn on notifications. Please try again.', 'नोटिफ़िकेशन चालू नहीं हो पाया। कृपया दोबारा कोशिश करें।'],
  'e-wrong': ['Mobile number ya PIN galat hai.', 'The mobile number or PIN is wrong.', 'मोबाइल नंबर या पिन ग़लत है।'], 'e-locked': ['Kai baar galat jaankari di gayi. Kripya 30 minute baad koshish karein.', 'Too many incorrect attempts. Please try again in 30 minutes.', 'कई बार ग़लत जानकारी दी गई। कृपया 30 मिनट बाद कोशिश करें।'], 'e-login': ['Kripya dobara login karein.', 'Please log in again.', 'कृपया दोबारा लॉगिन करें।'], 'e-net': ['Internet connection nahi hai. Kripya dobara koshish karein.', 'No internet connection. Please try again.', 'इंटरनेट कनेक्शन नहीं है। कृपया दोबारा कोशिश करें।'], 'e-server': ['Server me samasya hai. Kripya thodi der baad koshish karein.', 'There is a server problem. Please try again shortly.', 'सर्वर में समस्या है। कृपया थोड़ी देर बाद कोशिश करें।'], 'e-busy': ['Server abhi vyast hai. Kripya dobara koshish karein.', 'The server is busy. Please try again.', 'सर्वर अभी व्यस्त है। कृपया दोबारा कोशिश करें।'],
  gps: ['Location li ja rahi hai…', 'Getting your location…', 'लोकेशन ली जा रही है…'], gpsB: ['Location ki anumati band hai. Phone ki settings me Chrome ko Location ki “Allow” anumati dein, phir dobara dabayein.', 'Location permission is off. Allow Location for Chrome in phone settings, then try again.', 'लोकेशन की अनुमति बंद है। फ़ोन की सेटिंग में Chrome को Location की “Allow” अनुमति दें, फिर दोबारा दबाएँ।'], qed: ['Internet nahi hai. Attendance phone me save hai, internet aate hi apne aap jayegi.', 'No internet. Saved on this phone and will be sent automatically.', 'इंटरनेट नहीं है। उपस्थिति फ़ोन में सेव है, इंटरनेट आते ही अपने आप जाएगी।'], qT: ['Bhejna baaki', 'Waiting to send', 'भेजना बाकी'], gotT: ['bina internet lagayi, {0} par mili', 'marked offline, received {0}', 'बिना इंटरनेट लगाई, {0} पर मिली'], chkN: ['App khulne par bhi aapki location jaanchi jati hai.', 'Your location is also checked when you open the app.', 'ऐप खुलने पर भी आपकी लोकेशन जाँची जाती है।'],
  pay: ['Salary', 'Salary', 'सैलरी'], payH: ['Salary ke liye attendance', 'Attendance for salary', 'सैलरी के लिए उपस्थिति'], xl: ['Excel download karein', 'Download Excel', 'Excel डाउनलोड करें'], xlOk: ['Excel file download ho gayi', 'Excel file downloaded', 'Excel फ़ाइल डाउनलोड हो गई'],
  yD: ['Mahine ke din', 'Days in month', 'महीने के दिन'], yP: ['Upasthit', 'Present', 'उपस्थित'], yL: ['Chutti (vetan sahit)', 'Paid leave', 'छुट्टी (वेतन सहित)'], yU: ['Bina vetan chutti', 'Unpaid leave', 'बिना वेतन छुट्टी'], yN: ['Bina aavedan anupasthit', 'Absent without leave', 'बिना आवेदन अनुपस्थित'], yM: ['Nahi lagayi', 'Not marked', 'नहीं लगाई'], yB: ['Baaki chutti', 'Leave balance', 'शेष छुट्टी'], yY: ['Vetan ke din', 'Payable days', 'वेतन के दिन'], yW: ['Kaam ke din', 'Working days', 'काम के दिन'],
  yRun: ['Mahina chal raha hai. Yeh {0} tak ka hisaab hai.', 'The month is still running. This is up to {0}.', 'महीना चल रहा है। यह {0} तक का हिसाब है।'], yNot: ['Yeh mahina abhi final nahi hua hai. Operations Manager jaanch kar final karein, uske baad salary banayein.', 'This month is not final yet. The Operations Manager should check and finalise it before salaries are processed.', 'यह महीना अभी फ़ाइनल नहीं हुआ है। ऑपरेशन्स मैनेजर जाँच कर फ़ाइनल करें, उसके बाद सैलरी बनाएँ।'], yFin: ['Final ho gaya: {0}, {1}. Ab is mahine ki attendance nahi badlegi.', 'Final: {0}, {1}. Attendance for this month is locked.', 'फ़ाइनल हो गया: {0}, {1}। अब इस महीने की उपस्थिति नहीं बदलेगी।'],
  yDo: ['Mahina final karein', 'Finalise month', 'महीना फ़ाइनल करें'], yUn: ['Phir se kholein', 'Reopen', 'फिर से खोलें'], ySure: ['Pakka? {0} din ab bhi “Nahi lagayi” hain', 'Sure? {0} days are still not marked', 'पक्का? {0} दिन अब भी “नहीं लगाई” हैं'],
  yRule: ['Vetan ke din = mahine ke din − bina vetan chutti − bina aavedan anupasthit − nahi lagayi. Ravivar aur avkash vetan ke din me hain. Baaki chutti khatam hone ke baad ki chutti bina vetan hai. Late par vetan nahi katta.', 'Payable days = days in month − unpaid leave − absent without leave − not marked. Sundays and holidays are paid. Leave beyond the balance is unpaid. Late marking does not reduce pay.', 'वेतन के दिन = महीने के दिन − बिना वेतन छुट्टी − बिना आवेदन अनुपस्थित − नहीं लगाई। रविवार और अवकाश वेतन के दिन में हैं। शेष छुट्टी ख़त्म होने के बाद की छुट्टी बिना वेतन है। लेट पर वेतन नहीं कटता।'],
  perD: ['Din-din ki jaankari', 'Day by day', 'दिन-दिन की जानकारी'], perH: ['Ginti dabane par naam aur naam dabane par poori jaankari khulegi.', 'Tap a number for the names, and a name for full details.', 'गिनती दबाने पर नाम और नाम दबाने पर पूरी जानकारी खुलेगी।'], yHow: ['Naam dabane par din-din ka hisaab khulega.', 'Tap a name for the day-by-day record.', 'नाम दबाने पर दिन-दिन का हिसाब खुलेगा।'], yIn: ['Shuru', 'Start', 'शुरू'], yOut: ['Kaam khatam', 'End', 'काम ख़त्म'], yPl: ['Jagah', 'Place', 'जगह'], ySt: ['Attendance', 'Attendance', 'उपस्थिति'], yK: { paid: ['vetan sahit', 'paid', 'वेतन सहित'], part: ['aadha bina vetan', 'half unpaid', 'आधा बिना वेतन'], unpaid: ['bina vetan', 'unpaid', 'बिना वेतन'], none: ['bina aavedan', 'no leave request', 'बिना आवेदन'] },
  'e-final': ['Yeh mahina final ho chuka hai, badlav nahi ho sakta.', 'This month is final and cannot be changed.', 'यह महीना फ़ाइनल हो चुका है, बदलाव नहीं हो सकता।'], 'e-early': ['Mahina poora hone ke baad hi final hoga.', 'You can finalise only after the month ends.', 'महीना पूरा होने के बाद ही फ़ाइनल होगा।'],
  outOk: ['Kaam khatam darj ho gaya', 'End of work saved', 'काम ख़त्म दर्ज हो गया'],
  ezT: ['Aaj', 'Today', 'आज'], ezM: ['Mera mahina', 'My month', 'मेरा महीना'], ezTap: ['Kaam par pahunchkar yeh button dabayein', 'Press this button when you reach work', 'काम पर पहुँचकर यह बटन दबाएँ'], ezOut: ['Din ka kaam poora hone par dabayein', 'Press when your day’s work is done', 'दिन का काम पूरा होने पर दबाएँ'], ezEnd: ['Aaj ka kaam poora', 'Done for today', 'आज का काम पूरा'], ezLv: ['Aaj chutti par', 'On leave today', 'आज छुट्टी पर'], ezAsk: ['Chutti chahiye', 'Need leave', 'छुट्टी चाहिए'], ezWk: ['Is hafte', 'This week', 'इस हफ़्ते'],
  howH: ['Attendance app kaise chalega', 'How the attendance app works', 'उपस्थिति ऐप कैसे चलेगा'],
  who: ['Kaun kiski attendance dekhega aur sudhaarega', 'Who sees and corrects whose attendance', 'कौन किसकी उपस्थिति देखेगा और सुधारेगा'], whoA: ['Staff', 'Staff', 'स्टाफ़'], whoB: ['Kiski', 'Whose', 'किसकी'], soon: ['Live app me judega', 'Comes with the live app', 'लाइव ऐप में जुड़ेगा']
};
const STEPS = [
  [['Staff ek button dabayega', 'Staff press one button', 'स्टाफ़ एक बटन दबाएगा'], ['Subah app kholkar “Upasthit” ya “Aadha din”. Samay aur location saath me save hoti hai, WhatsApp par alag se bhejni nahi padti.', 'Open the app and press “Present” or “Half day”. Time and location are saved together, with nothing to send on WhatsApp.', 'सुबह ऐप खोलकर “उपस्थित” या “आधा दिन”। समय और लोकेशन साथ में सेव होती है, WhatsApp पर अलग से भेजनी नहीं पड़ती।']],
  [['Chutti app se juda', 'Linked to the leave app', 'छुट्टी ऐप से जुड़ा'], ['Chutti approve hote hi us din anupasthit apne aap lag jata hai. Location ke saath attendance lagane par hi upasthit lagta hai.', 'When leave is approved, that day is marked absent automatically. Present is marked only with location.', 'छुट्टी स्वीकृत होते ही उस दिन अनुपस्थित अपने आप लग जाता है। लोकेशन के साथ उपस्थिति लगाने पर ही उपस्थित लगता है।']],
  [['Incharge apni team dekhega', 'The incharge checks the team', 'इंचार्ज अपनी टीम देखेगा'], ['Kaun aaya, kiski baaki hai, sab ek jagah. Jiske paas phone nahi, uski attendance incharge laga sakta hai.', 'Who came and who has not marked, in one place. The incharge can mark for anyone without a phone.', 'कौन आया, किसकी बाकी है, सब एक जगह। जिसके पास फ़ोन नहीं, उसकी उपस्थिति इंचार्ज लगा सकता है।']],
  [['Patch se 2 km bahar par notification', 'Alert beyond 2 km', 'पैच से 2 km बाहर पर नोटिफ़िकेशन'], ['Patch captain apne patch se 2 km se zyada door ho to incharge aur Operations Manager ko notification. Yeh jaanch attendance lagate, app khulne aur kaam khatam karte samay hogi.', 'If a patch captain is over 2 km from their patch, the incharge and Operations Manager are notified. This is checked when marking, when the app is open and when ending work.', 'पैच कैप्टन अपने पैच से 2 km से ज़्यादा दूर हो तो इंचार्ज और ऑपरेशन्स मैनेजर को नोटिफ़िकेशन। यह जाँच उपस्थिति लगाते, ऐप खुलने और काम ख़त्म करते समय होगी।']],
  [['9:30 AM tak attendance', 'Attendance by 9:30 AM', 'सुबह 9:30 तक उपस्थिति'], ['9:15 par baaki staff ko reminder. 9:30 ke baad lagane par “late” likha jayega aur manager ko notification jayega. Jisne tab tak nahi lagayi, unki list bhi jayegi.', 'A reminder at 9:15 to staff who have not marked. After 9:30 it is saved as late and the manager is notified, along with a list of who has not marked.', '9:15 पर बाकी स्टाफ़ को रिमाइंडर। 9:30 के बाद लगाने पर “लेट” लिखा जाएगा और मैनेजर को नोटिफ़िकेशन जाएगा। जिसने तब तक नहीं लगाई, उनकी सूची भी जाएगी।']],
  [['Operations Manager ka dashboard', 'Operations Manager dashboard', 'ऑपरेशन्स मैनेजर का डैशबोर्ड'], ['Kisne attendance aur location lagayi, kisne nahi, aur kaun kis patch par hai.', 'Who has marked attendance and location, who has not, and who is at which patch.', 'किसने उपस्थिति और लोकेशन लगाई, किसने नहीं, और कौन किस पैच पर है।']],
  [['Galti sudhaari ja sakti hai', 'Mistakes can be corrected', 'ग़लती सुधारी जा सकती है'], ['Manager kaaran likhkar badal sakta hai. Pehle kya tha aur kisne badla, dono dikhte hain.', 'A manager can change an entry with a reason. The earlier value and who changed it stay visible.', 'मैनेजर कारण लिखकर बदल सकता है। पहले क्या था और किसने बदला, दोनों दिखते हैं।']],
  [['Mahine ka register taiyar', 'The monthly register is ready', 'महीने का रजिस्टर तैयार'], ['Office ki sheet jaisa hi register: 1, 0.5, 0 aur kul din. Ek button se Excel me copy.', 'The same layout as the office sheet: 1, 0.5, 0 and totals. One button copies it to Excel.', 'ऑफ़िस की शीट जैसा ही रजिस्टर: 1, 0.5, 0 और कुल दिन। एक बटन से Excel में कॉपी।']]
];
const SOON = [['Chutti app ki asli approved chutti yahan aayegi. Preview me chutti namoona hai.', 'Real approved leave from the leave app. Leave in this preview is a sample.', 'छुट्टी ऐप की असली स्वीकृत छुट्टी यहाँ आएगी। प्रीव्यू में छुट्टी सैंपल है।'], ['Chutti app wala hi mobile number aur PIN chalega.', 'The same mobile number and PIN as the leave app.', 'छुट्टी ऐप वाला ही मोबाइल नंबर और पिन चलेगा।'], ['Attendance baaki ho to phone par reminder aayega.', 'A phone reminder if attendance is not marked.', 'उपस्थिति बाकी हो तो फ़ोन पर रिमाइंडर आएगा।']];
const WHO = [[['Patch captain, driver, drone team, sahyogi', 'Patch captains, drivers, drone team, assistants', 'पैच कैप्टन, ड्राइवर, ड्रोन टीम, सहयोगी'], ['Sirf apni', 'Only their own', 'सिर्फ़ अपनी']], [['Cluster incharge', 'Cluster incharge', 'क्लस्टर इंचार्ज'], ['Apne cluster ki team; captain ki sudhaar sakte hain', 'Their cluster team; can correct captains', 'अपने क्लस्टर की टीम; कैप्टन की सुधार सकते हैं']], [['Core team: JPC, Program Coordinator, APC, PM, OM', 'Core team: JPC, Program Coordinator, APC, PM, OM', 'कोर टीम: JPC, प्रोग्राम कोऑर्डिनेटर, APC, PM, OM'], ['Sab kuch dikhega', 'See everything', 'सब कुछ दिखेगा']], [['Dharmendra ji', 'Dharmendra', 'धर्मेंद्र जी'], ['Captain, incharge, driver aur drone team ki sudhaar sakte hain', 'Can correct captains, incharges, drivers and drone team', 'कैप्टन, इंचार्ज, ड्राइवर और ड्रोन टीम की सुधार सकते हैं']], [['Rajni Kant ji, Rajesh ji', 'Rajni Kant, Rajesh', 'रजनीकांत जी, राजेश जी'], ['Sabki sudhaar sakte hain (apni chhodkar), mahina final karte hain', 'Can correct everyone except themselves, and finalise the month', 'सबकी सुधार सकते हैं (अपनी छोड़कर), महीना फ़ाइनल करते हैं']], [['Accounts team', 'Accounts team', 'अकाउंट्स टीम'], ['Sab dikhega, badal kuch nahi sakte', 'See everything, change nothing', 'सब दिखेगा, बदल कुछ नहीं सकते']]];
const ROLE = { 'Cluster incharge': ['Cluster incharge', 'Cluster incharge', 'क्लस्टर इंचार्ज'], 'Patch captain': ['Patch captain', 'Patch captain', 'पैच कैप्टन'], Accounts: ['Accounts', 'Accounts', 'अकाउंट्स'], Driver: ['Driver', 'Driver', 'ड्राइवर'], 'Drone aur camera': ['Drone aur camera', 'Drone and camera', 'ड्रोन और कैमरा'], 'MEL JPC sahyogi': ['MEL JPC sahyogi', 'MEL JPC assistant', 'MEL JPC सहयोगी'], 'Convergence JPC sahyogi': ['Convergence JPC sahyogi', 'Convergence JPC assistant', 'Convergence JPC सहयोगी'], 'AgroForestry JPC sahyogi': ['AgroForestry JPC sahyogi', 'AgroForestry JPC assistant', 'AgroForestry JPC सहयोगी'], 'Operations Manager': ['Operations Manager', 'Operations Manager', 'ऑपरेशन्स मैनेजर'], 'Program Manager': ['Program Manager', 'Program Manager', 'प्रोग्राम मैनेजर'], 'Livelihood Program Coordinator': ['Livelihood Program Coordinator', 'Livelihood Program Coordinator', 'लाइवलीहुड प्रोग्राम कोऑर्डिनेटर'], Veterinary: ['Veterinary', 'Veterinary', 'पशु चिकित्सा'] };
const CL = { Gudma: 'गुदमा', Garhi: 'गढ़ी', Parsamau: 'परसामऊ', Kareli: 'करेली', Khajra: 'खजरा', Mukki: 'मुक्की', Dhanvaar: 'धनवार' };
const EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], HI = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
const DAYS = [['Ravi', 'Som', 'Mangal', 'Budh', 'Guru', 'Shukra', 'Shani'], ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि']];
const ICON = { pay: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.500"/><path d="M6.500 12h.1M17.500 12h.1"/>', dash: '<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>', home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', team: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 11l2 2 4-4"/>', reg: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 5v15M14 10v10M4 15h16"/>', how: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500v.1"/>', rules: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>' };

/* ---------- data: sheet (sirf padhna) + is browser me lagayi hui attendance ---------- */
let S = { people: LIVE ? [] : PEOPLE, marks: {}, leaves: [], offs: {}, places: LIVE ? [] : PLACES, patchOf: {}, final: {}, settings: JSON.parse(JSON.stringify(C.DEFAULTS)) }, own = [], ownL = [], demoL = [], base = {}, demo = {}, dday = today(), sh = { st: 'load' }, me, timer;
if (!LIVE) for (const k in CAP_PATCH) S.patchOf[k] = CAP_PATCH[k].split(' ');
let ui = { as: LIVE ? '' : 'rajesh-markam', who: '', sure: '', per: '', dst: '', lang: 0, tab: 'home', day: today(), month: today().slice(0, 7), cl: '', q: '', st: '', open: '', note: '', set: null, ph: false, pick: null, spot: '', clk: '' };
const save = () => { if (LIVE) return keepL(); try { localStorage.setItem(KEY, JSON.stringify({ ownL, own: own.filter(o => o.d >= C.add(today(), -70)), settings: S.settings, as: ui.as, lang: ui.lang, ph: ui.ph })); } catch {} };
function rebuild() {
  if (LIVE) return;      // office ki entry ke upar is browser ki entry
  S.marks = {}; for (const k in base) S.marks[k] = { ...base[k] };
  for (const k in demo) if (!S.marks[k]?.[dday]) (S.marks[k] ||= {})[dday] = demo[k];
  S.leaves = [...demoL, ...ownL];
  own.forEach(o => { (S.marks[o.who] ||= {})[o.d] = o.m; });
  if (ui.clk) for (const k in S.marks) { /* chune hue samay ke baad ki entry abhi nahi hui */
    const m = S.marks[k][today()], n = now(); if (!m || !m.at) continue;
    if (m.at > n) delete S.marks[k][today()];
    else S.marks[k][today()] = { ...m, mid: m.mid?.filter(x => x.at <= n), out: m.out?.at <= n ? m.out : undefined };
  }
}
/* Namoona: ek din ki subah, sirf dikhane ke liye. Location = apne (ya kisi) patch ka beech, ya usse 3 km door */
const mid = n => { const g = S.places.find(p => p[0] === n)[1]; return { lng: g.reduce((a, p) => a + p[0], 0) / g.length, lat: g.reduce((a, p) => a + p[1], 0) / g.length, acc: 12 }; };
const far = l => { for (const [x, y] of [[3, 0], [0, 3], [-3, 0], [0, -3], [2.5, 2.5]]) { const q = { lat: l.lat + y / 110.6, lng: l.lng + x / 103.1, acc: 15 }; if (C.near(S.places, q).m > 500) return q; } return { ...l, lat: l.lat + .03 }; };
const home = (p, i = 0) => S.patchOf[p.id]?.[0] || (p.cluster && S.patchOf[S.people.find(q => q.tier === 'cap' && q.cluster === p.cluster)?.id]?.[0]) || S.places[i * 7 % S.places.length][0];
const OFFICE = { lat: 22.262, lng: 80.637, acc: 15 }; /* namoona jagah, asli office ki location nahi */
function makeDemo() {
  demo = {}; demoL = []; dday = today(); while (C.isOff(S, dday)) dday = C.add(dday, -1);
  S.people.forEach((p, i) => {
    if (p.id === 'rajesh-markam') return;
    const x = i * 11 % 23; if ([1, 3, 5, 9, 14].includes(x)) return;
    const h = 8 + i * 5 % 2, n = i * 17 % 60, at = `${dday}T${pad(h)}:${pad(h === 9 && n > 30 && i % 3 ? n - 30 : n)}`, c = !p.cluster && i % 3 ? OFFICE : mid(home(p, i));
    if (x === 0) { demoL.push({ who: p.id, from: dday, to: dday }); return; }
    demo[p.id] = { v: x === 12 ? .5 : 1, by: p.id, at, note: '', log: [], loc: x === 7 && p.tier === 'cap' ? far(c) : c, place: p.tier === 'cap' ? null : c === OFFICE ? { k: 'office' } : { k: 'patch', name: home(p, i) } };
    if (x === 18 && p.tier === 'cap') demo[p.id].mid = [{ at: `${dday}T13:20`, loc: far(c) }];
    if (x % 2) demo[p.id].out = { at: `${dday}T17:${pad(i * 7 % 60)}`, loc: c };
  });
}
/* sheet na khule to: naqli, saaf likha hua */
function sample() {
  const b = {}, t0 = today();
  S.people.forEach((p, i) => { b[p.id] = {}; for (let n = 1; n < 60; n++) { const d = C.add(t0, -n); if (C.dow(d)) { const x = (i * 7 + n * 13) % 29; b[p.id][d] = { v: x === 3 ? 0 : x === 9 ? .5 : 1, src: 'sheet' }; } } });
  return b;
}
const yk = k => T.yK[k] ? L(T.yK[k]) : '';
const L = v => Array.isArray(v) ? v[ui.lang] : v;
const t = (k, ...a) => { let s = L(T[k]); a.forEach((v, i) => s = s.replace(`{${i}}`, () => v)); return s; };
const ACC = { id: 'acc', name: 'Accounts team', role: 'Accounts', tier: 'acc', cluster: '' }; let meL = null; /* Accounts wale attendance staff nahi hain */
const P = id => C.find(S.people, id) || (LIVE ? (meL?.id === id ? meL : null) : id === 'acc' ? ACC : null), nm = id => esc(P(id)?.name || (id ? id.split('-').map(x => x[0]?.toUpperCase() + x.slice(1)).join(' ') : ''));
const mon = m => (ui.lang === 2 ? HI : EN)[m];
const dt = (d, w) => `${w ? DAYS[ui.lang][C.dow(d)] + ', ' : ''}${+d.slice(8)} ${ui.lang === 2 ? mon(d.slice(5, 7) - 1) : mon(d.slice(5, 7) - 1).slice(0, 3)}`;
const role = p => esc(L(ROLE[p.role] || p.role)) + (p.cluster ? ' · ' + (ui.lang === 2 ? CL[p.cluster] : p.cluster) : '');
const clock = at => { const h = +at.slice(11, 13), m = at.slice(14, 16); return `${h % 12 || 12}:${m} ${h < 12 ? 'AM' : 'PM'}`; };
const hm = h => clock('0000-00-00T' + h), dur = n => [n >= 60 ? `${Math.floor(n / 60)} ${t('hr')}` : '', n % 60 ? `${n % 60} ${t('mn')}` : ''].filter(Boolean).join(' ');
const lateTag = (who, d) => { const n = C.lateBy(S, who, d), m = C.markOf(S, who, d); return (m?.q ? ` · <span class="warn">${t('qT')}</span>` : m?.got ? ` · <span class="warn">${t('gotT', clock(m.got))}</span>` : '') + (n ? ` · <span class="err">${t('ltT', dur(n))}</span>` : ''); };
const lateBox = (l, max, full) => `<div class="list">${l.miss.length ? `<div class="item"><div><b class="err">${t('ltM', l.miss.length, hm(S.settings.late))}</b>${full ? '' : `<br><span class="mut">${l.miss.slice(0, max).map(nm).join(', ')}${l.miss.length > max ? ` +${l.miss.length - max}` : ''}</span>`}</div></div>` : ''}${l.late.slice(0, max).map(x => `<div class="item"><div><b class="err">${t('ltA', nm(x.who), dur(x.min))}</b></div><div class="act mut">${clock(x.at)}</div></div>`).join('')}</div>`;
const lateNote = l => l.miss.length + l.late.length ? `<section class="note bad" style="display:block"><h3>${t('ltH', hm(S.settings.late))}</h3>${lateBox(l, 3)}${l.late.length > 3 && C.full(me) ? `<button type="button" data-go="dash" style="margin-top:10px">${t('ltAll')}</button>` : ''}</section>` : '';
/* Apni attendance ka samay: baaki ho to "9:30 tak", late ho to saaf */
const lateMe = () => { const d = today(), n = C.lateBy(S, me.id, d); return n ? `<div class="note bad"><b>${t('ltMe', dur(n))}</b></div>` : ''; };
const lateAsk = () => { const d = today(), T9 = hm(S.settings.late); return C.isOff(S, d) || C.leaveOf(S, me.id, d) ? '' : C.overdue(S, d, now()) ? `<span class="err">${t('ltOver', T9)}</span>` : `<b>${t('ltBy', T9)}</b>`; };
const word = c => t(c === 1 ? 'p' : c === .5 ? 'h' : c === 0 ? 'a' : c || 'miss');
const cls = c => c === 1 ? 'c1' : c === .5 ? 'c5' : c === 0 || c === 'leave' ? 'c0' : c === 'off' ? 'coff' : '';
const sym = c => c === 1 ? '1' : c === .5 ? '½' : c === 0 || c === 'leave' ? '0' : c === 'miss' ? '•' : '';
const tag = c => `<span class="tag ${cls(c) || 'off-t'}">${word(c)}</span>`;
const src = (m, who) => !m ? '' : m.src === 'sheet' ? t('bySh') : [m.at.slice(0, 10) === ui.day || !m.at ? clock(m.at) : `${dt(m.at.slice(0, 10))}, ${clock(m.at)}`, m.by !== who ? t('byO', nm(m.by)) : '', m.log?.length ? t('was', word(m.log[m.log.length - 1].v)) : '', esc(m.note)].filter(Boolean).join(' · ');
const dist = m => m < 1000 ? `${m} m` : `${(m / 1000).toFixed(1)} km`;
const NEAR = 1000; /* itne meter me ho to patch ka naam, warna baaki team ke liye 'field ya office' */
const place = (l, p) => { const n = C.near(S.places, l); if (!n || n.m === Infinity || (p.tier !== 'cap' && n.m > NEAR)) return t('locO'); return n.m ? t('locNear', n.name, dist(n.m)) : t('locAt', n.name); };
const gmap = l => `<a href="https://www.google.com/maps?q=${l.lat.toFixed(6)},${l.lng.toFixed(6)}" target="_blank" rel="noopener">${t('map')}</a>`;
const said = (x, p) => !x.place ? place(x.loc, p) : x.place.k === 'office' ? t('pOff') : t(x.place.k === 'patch' ? 'pPat' : 'pOth', esc(x.place.name));
/* Ek line: location kahan ki hai. Captain door ho to uske apne patch se doori */
function locLine(p, m) {
  const st = C.locState(S, p, m); if (!st) return '';
  if (st === 'none') return `<span class="warn">${t('locNo')}</span>`;
  const pts = C.points(m), bad = pts.filter(x => C.isFar(S, p, x.loc)).pop(), x = bad || pts[pts.length - 1], a = bad && C.away(S, p, x.loc);
  return `<span class="${bad ? 'err' : ''}">${bad ? t('locNear', a.name, dist(a.m)) : said(x, p)}${bad ? ` (${clock(x.at)})` : ''}</span> · ${gmap(x.loc)}`;
}
const alertList = a => `<div class="list">${a.map(x => `<div class="item"><div><b class="err">${t('alT', nm(x.who), x.patch, dist(x.m))}</b></div><div class="act mut">${clock(x.at)}</div><div class="mut">${gmap(x.loc)}</div></div>`).join('')}</div>`;
const seen = () => S.people.filter(p => p.id !== me.id && C.canSee(me, p));
const filt = a => { const q = ui.q.trim().toLowerCase(); return a.filter(p => (!ui.cl || (ui.cl === '-' ? !p.cluster : p.cluster === ui.cl)) && p.name.toLowerCase().includes(q)); };
const filters = extra => `<div class="fil"><input id="q" type="search" placeholder="${t('find')}" aria-label="${t('find')}" value="${esc(ui.q)}">${C.full(me) ? `<select id="cl" aria-label="Cluster"><option value="">${t('all')}</option>${Object.keys(CL).map(c => `<option value="${c}"${ui.cl === c ? ' selected' : ''}>${ui.lang === 2 ? CL[c] : c}</option>`).join('')}<option value="-"${ui.cl === '-' ? ' selected' : ''}>${t('office')}</option></select>` : ''}${extra || ''}</div>`;
const nav = (k, label, fwd) => `<div class="mon"><button type="button" data-${k}="-1" aria-label="${t('prev')}">‹</button><h2>${label}</h2><button type="button" data-${k}="1" aria-label="${t('next')}"${fwd ? '' : ' disabled'}>›</button></div>`;

function toast(msg) { clearTimeout(timer); const b = $('toast'); b.textContent = msg; b.hidden = false; timer = setTimeout(() => b.hidden = true, 3500); }
function put(who, d, v, note, loc, place) {
  if (LIVE) return sendL('a:mark', { who, d, v, note, loc, place }, t('saved'));
  try { const m = C.mark(S, me, { who, d, v, note, loc, place }, today(), now()); keep(who, d, m, t('saved')); }
  catch (e) { if (!e.code) throw e; if (ui.pick) { ui.pick = null; draw(); } toast(t('e-' + e.code, e.data)); if (e.code === 'note') $('note')?.focus(); }
}
function keep(who, d, m, msg) { own = own.filter(o => o.who !== who || o.d !== d); own.push({ who, d, m }); ui.open = ui.note = ''; ui.pick = null; save(); draw(); toast(msg); }
/* Asli app me yahan phone ka GPS aayega; preview me chuni hui jagah */
const OTHER = { lat: 22.105, lng: 80.735, acc: 15 }; /* namoona jagah */
async function located(k) {
  if (LIVE) {
    const q = ui.pick, act = { mark: 'a:mark', out: 'a:out', ping: 'a:ping' }[q.do]; let loc = null;
    if (S.settings.loc && k !== '3') { ui.gps = 1; draw(); const r = await gps(); ui.gps = 0; loc = r.loc; if (!loc && q.do !== 'out') { ui.pick = null; draw(); return toast(t(r.deny ? 'gpsB' : 'e-needloc')); } }
    return sendL(act, { who: me.id, d: q.d, v: q.v, loc, place: q.place }, t(q.do === 'mark' ? 'saved' : q.do === 'out' ? 'outOk' : 'pinged'));
  }
  const d = ui.pick, w = d.place, c = w ? (w.k === 'office' ? OFFICE : w.k === 'patch' ? mid(w.name) : OTHER) : mid(home(me)), loc = k === '1' ? c : k === '2' ? far(c) : null;
  if (d.do === 'mark') return put(me.id, d.d, d.v, '', loc, w);
  try { const m = d.do === 'out' ? C.checkout(S, me, d.d, loc, now()) : C.ping(S, me, d.d, loc, now(), w); keep(me.id, d.d, m, t(d.do === 'out' ? 'outOk' : 'pinged')); }
  catch (e) { if (!e.code) throw e; ui.pick = null; draw(); toast(t('e-' + e.code)); }
}
/* Upasthit dabane ke baad ke kadam. Captain: seedha location. Baaki team: office ya field, phir patch ya jagah, phir location */
let clOf = {}; S.people.forEach(p => (S.patchOf[p.id] || []).forEach(n => clOf[n] ||= p.cluster));
function picker(box) {
  if (ui.gps) return `<div class="${box}"><p><b>${t('gps')}</b></p></div>`;
  const q = ui.pick, btn = (at, s) => `<button type="button" class="alt" ${at}>${s}</button>`, wrap = (h, b) => `<div class="${box}"><p><b>${h}</b></p>${b}</div>`, back = btn('data-wh="back"', t('back'));
  if (me.tier === 'cap' || q.do === 'out' || q.place) return `<div class="${box}">${q.place ? `<p><b>${said(q, me)}</b></p>` : ''}<p>${t('demoLoc')}</p><div class="btns">${(me.tier === 'cap' ? [1, 2, 3] : [1, 3]).map(k => btn(`data-loc="${k}"`, me.tier !== 'cap' && k === 1 ? t('locOn') : t('dl' + k))).join('')}${q.place ? back : ''}</div></div>`;
  if (!q.field) return wrap(t('wh'), `<div class="btns">${btn('data-wh="field"', t('dl1o'))}${btn('data-wh="office"', t('dl2o'))}${back}</div>`);
  const names = S.places.map(p => p[0]).sort((x, y) => x.localeCompare(y, 'en', { numeric: true })), mineP = me.cluster ? names.filter(n => clOf[n] === me.cluster) : [], cn = c => ui.lang === 2 ? CL[c] : c;
  const opts = l => l.map(n => `<option>${n}</option>`).join('');
  return wrap(t('whF'), `${mineP.length ? `<div class="chips">${mineP.map(n => btn(`data-patch="${n}"`, n)).join('')}</div>` : ''}<select id="whp" aria-label="${t('whP')}"><option value="">${t('whP')}</option>${Object.keys(CL).map(c => `<optgroup label="${cn(c)}">${opts(names.filter(n => clOf[n] === c))}</optgroup>`).join('')}<optgroup label="${t('whA')}">${opts(names.filter(n => !clOf[n]))}</optgroup></select>
    <label>${t('whO')}<input id="who" maxlength="60" autocomplete="off"></label><div class="btns">${btn('data-wh="other"', t('whN'))}${back}</div>`);
}

const step = () => { const q = ui.pick; if (LIVE && q && (me.tier === 'cap' || q.do === 'out' || q.place)) located('1'); else draw(); };

/* ---------- phone par aasaan version: ek screen, ek bada button ---------- */
const small = matchMedia('(max-width:820px)'), easy = () => !!ui.ph || small.matches;
const EI = { tap: '<path d="M9 11.500V5a1.700 1.700 0 013.400 0v5l4.800 1c1 .2 1.700 1.100 1.600 2.100l-.6 4.400A3 3 0 0115.200 20h-3.500a3 3 0 01-2.300-1.100L5.500 14c-1-1.300.7-2.900 2-1.900z"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', bye: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>', off: '<path d="M6 12h12"/>' };
const ei = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${EI[k]}</svg>`;
function ezHome(als, mineFar, wait, lt) {
  const d = today(), m = C.markOf(S, me.id, d), off = C.isOff(S, d), lv = !m && !off && C.leaveOf(S, me.id, d), can = C.canSelf(S, me, d, d), cur = C.month(S, me.id, d.slice(0, 7), d), mond = C.add(d, -((C.dow(d) + 6) % 7));
  const work = m?.v && can && S.settings.out && !m.out;
  let main;
  if (ui.pick) main = picker('ezpick');
  else if (!m) main = `${lv ? `<p class="ezst c0">${ei('off')}${t('ezLv')}</p><p>${t('came')}</p>` : `<p class="ezsay">${t(off ? 'askOff' : 'ezTap')}<br>${lateAsk()}</p>`}<button type="button" class="ezbtn${lv || off ? ' lite' : ''}" data-self="${d}" data-v="1">${ei('tap')}${t('p')}</button><div class="ezmore">${S.settings.half ? `<button type="button" data-self="${d}" data-v=".5">${t('h')}</button>` : ''}${lv || off ? '' : `<a href="${LEAVE_URL}" target="_blank" rel="noopener">${t('ezAsk')}</a>`}</div>`;
  else main = `<p class="ezst ${cls(m.v)}">${ei(m.v ? 'ok' : 'off')}${m.out ? t('ezEnd') : word(m.v)}</p><p class="ezwhen">${m.src === 'sheet' ? t('bySh') : t('inAt', clock(m.at)) + lateTag(me.id, d) + (m.out ? `<br>${t('outAt', clock(m.out.at))}` : '') + (m.by !== me.id ? `<br>${t('byO', nm(m.by))}` : '')}${C.points(m).length ? `<br>${locLine(me, m)}` : ''}</p>${work ? `<p class="ezsay">${t('ezOut')}</p><button type="button" class="ezbtn end" data-act="out">${ei('bye')}${t('outB')}</button>` : ''}`;
  return `<div class="ez"><div><h2>${t('hi', esc(me.name.split(' ')[0]))}</h2><p class="mut">${dt(d, 1)}</p></div>
    ${mineFar ? `<div class="note bad"><b>${t('farMe', mineFar.patch, dist(mineFar.m))}</b></div>` : ''}
    ${lateMe()}
    <div class="ezmain">${main}</div>
    ${wait ? `<button type="button" class="ezwait" data-wait><span>${t('tmN', wait)}</span><b>${t('see')}</b></button>` : ''}
    ${als.length ? `<section class="note bad" style="display:block"><h3>${t('alH', S.settings.km)}</h3>${alertList(als.slice(0, 3))}</section>` : ''}
    ${lateNote(lt)}
    <section><h3>${t('ezWk')}</h3><div class="ezwk">${[0, 1, 2, 3, 4, 5].map(i => { const x = C.add(mond, i), c = C.cell(S, me.id, x, d); return `<div class="${x === d ? 'now' : ''}"><small>${DAYS[ui.lang][C.dow(x)]}</small><i class="${cls(c)}" aria-label="${c ? word(c) : ''}">${c === 'off' ? '–' : c === .5 ? '½' : c === 1 ? ei('ok') : c === 0 || c === 'leave' ? '0' : ''}</i></div>`; }).join('')}</div></section>
    <div class="ezsum"><div><b>${cur.present}</b>${t('p')}</div><div><b>${cur.away}</b>${t('aS')}</div><div><b>${cur.miss}</b>${t('miss')}</div></div>
    ${LIVE ? (me.tier === 'cap' && m?.v && !m.out ? `<p class="mut">${t('chkN')}</p>` : '') + pushCard() : m || off ? '' : `<button type="button" id="tryl">${t(lv ? 'tryX' : 'tryL')}</button>`}</div>`;
}
const ezMonth = () => { const o = C.month(S, me.id, ui.month, today()); return `<div class="ez">${nav('mon', `${mon(ui.month.slice(5) - 1)} ${ui.month.slice(0, 4)}`, ui.month < today().slice(0, 7))}<div class="ezsum"><div><b>${o.present}</b>${t('p')}</div><div><b>${o.away}</b>${t('aS')}</div><div><b>${o.miss}</b>${t('miss')}</div></div>${cal(o)}${o.late ? `<p>${t('dLate')}: <b>${o.late}</b></p>` : ''}<p class="mut">${t('key')}</p></div>`; };

/* Naam dabane par: us vyakti ka chuna hua din, poora mahina aur har din ka samay, jagah, map */
const nmB = id => id === me.id && me.tier === 'acc' ? nm(id) : `<button type="button" class="per" data-per="${id}">${nm(id)}</button>`;
function dayInfo(p, d) {
  const m = C.markOf(S, p.id, d), c = C.cell(S, p.id, d, today()), a = [];
  if (m && m.src === 'sheet') a.push(t('bySh'));
  else if (m) { a.push(t('inAt', clock(m.at)) + lateTag(p.id, d)); if (m.out) a.push(t('outAt', clock(m.out.at))); if (C.points(m).length) a.push(locLine(p, m)); if (m.by && m.by !== p.id) a.push(t('byO', nm(m.by))); if (m.log?.length) a.push(t('was', word(m.log[m.log.length - 1].v))); if (m.note) a.push(esc(m.note)); }
  else if (c === 'leave') a.push(t('fromL'));
  if (m?.v && C.leaveOf(S, p.id, d)) a.push(`<span class="warn">${t('hadL')}</span>`);
  return `<div class="item"><div><b>${dt(d, 1)}</b></div><div class="act">${tag(c)}</div><div class="mut">${a.join(' · ')}</div></div>`;
}
function person(p) {
  const o = C.month(S, p.id, ui.month, today()), pt = S.patchOf[p.id], n = (v, k, c) => `<div class="${v && c ? c : ''}"><span class="big">${v}</span>${t(k)}</div>`;
  return `<div class="head"><div><h2>${nm(p.id)}</h2><p class="mut">${role(p)}${pt ? ` · ${pt.join(', ')}` : ''}</p></div><button type="button" data-per="">${t('back')}</button></div>
  ${ui.tab === 'reg' ? '' : `<div class="list">${dayInfo(p, ui.day)}</div>`}
  <div class="head">${nav('mon', `${mon(ui.month.slice(5) - 1)} ${ui.month.slice(0, 4)}`, ui.month < today().slice(0, 7))}</div>
  <div class="stats flat">${n(o.present, 'p')}${n(o.away, 'dAway')}${n(o.miss, 'miss', 'c5')}${n(o.late, 'dLate', 'c5')}</div>${cal(o)}<p class="mut">${t('key')}</p>
  <section><h2>${t('perD')}</h2><div class="list">${o.days.filter(x => x.d <= today() && x.c !== 'off').reverse().map(x => dayInfo(p, x.d)).join('')}</div></section>`;
}

/* ---------- screens ---------- */
const cal = o => `<div class="mcal">${DAYS[ui.lang].map(d => `<span>${d}</span>`).join('')}${'<div></div>'.repeat(C.dow(o.days[0].d))}${o.days.map(x => `<div class="${cls(x.c)}${x.d === today() ? ' today' : ''}">${+x.d.slice(8)}${typeof x.c === 'number' || x.c === 'miss' ? `<small aria-label="${word(x.c)}">${sym(x.c)}</small>` : ''}</div>`).join('')}</div>`;
const scr = {
  home() {
    const d = today(), m = C.markOf(S, me.id, d), off = C.isOff(S, d), o = C.month(S, me.id, ui.month, d), cur = C.month(S, me.id, d.slice(0, 7), d), can = C.canSelf(S, me, d, d), half = S.settings.half;
    const lv = !m && C.leaveOf(S, me.id, d), old = Array.from({ length: C.back(S) }, (_, i) => C.add(d, -i - 1)).filter(x => C.cell(S, me.id, x, d) === 'miss');
    const wait = seen().filter(p => C.canFix(me, p) && C.cell(S, p.id, d, d) === 'miss').length;
    const all = C.alerts(S, me, dday), als = all.filter(x => x.who !== me.id), mineFar = all.find(x => x.who === me.id), lt = C.lates(S, me, dday, now());
    if (easy()) return ezHome(als, mineFar, wait, lt);
    const c = 2 * Math.PI * 44, r = cur.sofar ? Math.min(1, cur.present / cur.sofar) : 0;
    return `<div class="hero"><div><h2>${t('hi', esc(me.name.split(' ')[0]))}</h2><p class="mut">${dt(d, 1)} · ${role(me)}</p></div>
    <div class="rings"><div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="44" stroke-dasharray="${r * c} ${c}"${r ? '' : ' style="stroke:none"'}/></svg><span class="big">${cur.present}</span><small>${t('ring', cur.sofar)}</small></div><dl><div><dt>${t('p')}</dt><dd>${cur.present}</dd></div><div><dt>${t('aS')}</dt><dd>${cur.away}</dd></div><div><dt>${t('miss')}</dt><dd>${cur.miss}</dd></div></dl></div>
    <div>${ui.pick ? picker('pick') : m ? `<div class="done"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/>${m.v ? '<path d="M7.500 12.500l3 3 6-6.500"/>' : '<path d="M8 12h8"/>'}</svg><div>${t(m.v === 1 ? 'doneP' : m.v ? 'doneH' : 'doneA')}<small>${m.src === 'sheet' ? t('bySh') : t('inAt', clock(m.at)) + lateTag(me.id, d) + (m.by !== me.id ? ' · ' + t('byO', nm(m.by)) : '') + (m.out ? ' · ' + t('outAt', clock(m.out.at)) : '')}</small><small>${locLine(me, m)}</small></div></div>${can && m.v ? `<div class="btns" style="margin-top:14px">${S.settings.out && !m.out ? `<button type="button" class="go" data-act="out">${t('outB')}</button>` : ''}${S.settings.loc && !m.out ? `<button type="button" class="alt" data-act="ping">${t('pingB')}</button>` : ''}${half ? `<button type="button" class="alt" data-self="${d}" data-v="${m.v === 1 ? .5 : 1}">${t(m.v === 1 ? 'toH' : 'toP')}</button>` : ''}</div>` : ''}`
      : `${lv && !off ? `<div class="done" style="margin-bottom:14px"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/></svg><div>${t('doneL')}<small>${t('fromL')}</small></div></div>` : ''}<p style="margin-bottom:12px">${t(off ? 'askOff' : lv ? 'came' : 'ask')}<br>${lateAsk()}${S.settings.loc ? `<br><span class="mut">${t('locNeed')}</span>` : ''}</p><div class="btns"><button type="button" class="go" data-self="${d}" data-v="1">${t('p')}</button>${half ? `<button type="button" class="alt" data-self="${d}" data-v=".5">${t('h')}</button>` : ''}</div>${off || lv ? '' : `<p class="mut" style="margin-top:12px">${t('onLeave')} <a href="${LEAVE_URL}" target="_blank" rel="noopener">${t('leaveL')}</a></p>`}`}</div></div>
    ${LIVE ? pushCard() : m || off ? '' : `<p><button type="button" id="tryl">${t(lv ? 'tryX' : 'tryL')}</button></p>`}
    ${mineFar ? `<div class="note bad"><b>${t('farMe', mineFar.patch, dist(mineFar.m))}</b></div>` : ''}
    ${als.length ? `<section class="note bad" style="display:block"><h3>${t('alH', S.settings.km)}</h3>${alertList(als.slice(0, 4))}</section>` : ''}
    ${lateMe()}${lateNote(lt)}
    ${wait ? `<div class="head tag wait" style="padding:10px 16px;white-space:normal;font-size:16px;display:flex"><span>${t('tmN', wait)}</span><button type="button" data-wait>${t('see')}</button></div>` : ''}
    ${old.length ? `<section><h2>${t('oldT')}</h2><div class="list">${old.map(x => `<div class="item"><b>${dt(x, 1)}</b><div class="btns act" style="margin:0"><button type="button" class="go" data-self="${x}" data-v="1">${t('p')}</button>${half ? `<button type="button" data-self="${x}" data-v=".5">${t('h')}</button>` : ''}</div></div>`).join('')}</div></section>` : ''}
    <section><div class="head"><h2>${t('myM')}</h2>${nav('mon', `${mon(ui.month.slice(5) - 1)} ${ui.month.slice(0, 4)}`, ui.month < d.slice(0, 7))}</div>${cal(o)}<p>${t('p')}: <b>${o.present}</b> · ${t('away')}: <b>${o.away}</b> · ${t('miss')}: <b>${o.miss}</b>${o.extra ? ` · ${t('extra')}: <b>${o.extra}</b>` : ''}${o.late ? ` · ${t('dLate')}: <b>${o.late}</b>` : ''}</p><p class="mut">${t('key')}</p></section>`;
  },
  dash() {
    const d = ui.day, a = seen().concat(me.tier === 'acc' ? [] : me).map(p => { const m = C.markOf(S, p.id, d), c = C.cell(S, p.id, d, today()); return { p, m, c, st: C.locState(S, p, m) }; });
    const yes = a.filter(x => x.m && x.m.v), aw = a.filter(x => x.c === 0 || x.c === 'leave'), no = a.filter(x => x.c === 'miss'), al = C.alerts(S, me, d), flag = a.filter(x => x.st === 'far').length, live = yes.some(x => x.m.src !== 'sheet'), lt = C.lates(S, me, d, now()), ln = a.filter(x => C.lateBy(S, x.p.id, d)).length;
    const by = {}; a.forEach(x => (by[x.p.cluster || '-'] ||= []).push(x));
    const cn = k => k === '-' ? t('office') : ui.lang === 2 ? CL[k] : k, rank = { far: 0, none: 1, '': 3, ok: 2 };
    const head = `<div class="head">${nav('dayn', dt(d, 1), d < today())}</div>${!LIVE && d === dday ? `<p class="note on">${t('dSub', dt(dday))}</p>` : ''}`;
    if (C.isOff(S, d) && !yes.length) return head + `<p class="empty">${t('off')}</p>`;
    const G = { yes: ['dDone', yes, `${yes.length}<small>/${a.length}</small>`], no: ['dMiss', no, no.length, no.length ? 'c5' : ''], ...(live ? { late: ['dLate', a.filter(x => C.lateBy(S, x.p.id, d)), ln, ln ? 'c5' : ''] } : {}), aw: ['dAway', aw, aw.length], ...(live ? { loc: ['dLoc', a.filter(x => x.m?.loc), a.filter(x => x.m?.loc).length], far: ['dFlag', a.filter(x => x.st === 'far'), flag, flag ? 'c0' : ''] } : {}) }, g = G[ui.dst];
    const line = ({ p, m, c, st }) => `<div class="item"><div><b>${nmB(p.id)}</b> <span class="mut">${role(p)}</span></div><div class="act">${tag(c)}</div><div class="mut">${!m ? (c === 'leave' ? t('fromL') : '') : m.src === 'sheet' ? t('bySh') : t('inAt', clock(m.at)) + lateTag(p.id, d) + (m.out ? ' · ' + t('outAt', clock(m.out.at)) : '')}${st ? ' · ' + locLine(p, m) : ''}</div></div>`;
    return `${head}<div class="stats dst">${Object.keys(G).map(k => `<button type="button" data-dst="${k}" aria-pressed="${ui.dst === k}" class="${G[k][3] || ''}"><span class="big">${G[k][2]}</span>${t(G[k][0])}</button>`).join('')}</div><p class="mut">${t('perH')}</p>
    ${g ? `<section id="dstl"><h2>${t(g[0])} <span class="mut">${g[1].length}</span></h2>${g[1].length ? `<div class="list">${g[1].map(line).join('')}</div>` : `<p class="empty">${t('nobody')}</p>`}</section>` : ''}
    ${live ? `<section><h2>${t('alH', S.settings.km)}</h2>${al.length ? alertList(al) : `<p class="empty">${t('alNo')}</p>`}</section><section><h2>${t('ltH', hm(S.settings.late))}</h2>${lt.late.length + lt.miss.length ? lateBox(lt, 60, 1) : `<p class="empty">${t('ltNo')}</p>`}</section>` : ''}
    <div class="duo"><section><h2>${t('notH')} <span class="mut">${no.length}</span></h2>${no.length ? Object.keys({ ...CL, '-': 1 }).filter(k => no.some(x => (x.p.cluster || '-') === k)).map(k => `<div class="who"><h3>${cn(k)}</h3><p>${no.filter(x => (x.p.cluster || '-') === k).map(x => nmB(x.p.id)).join(', ')}</p></div>`).join('') : `<p class="empty">${t('allDone')}</p>`}</section>
    <section><h2>${t('clH')}</h2>${Object.keys({ ...CL, '-': 1 }).filter(k => by[k]).map(k => { const n = by[k].filter(x => x.m && x.m.v).length, z = by[k].length; return `<div class="bar"><span>${cn(k)}</span><div><i style="width:${n / z * 100}%"></i></div><b>${n}/${z}</b></div>`; }).join('')}</section></div>
    ${live ? `<section><h2>${t('mapH')}</h2>${mapSvg(yes)}<p id="spot" role="status">${spotText(yes)}</p><p class="mut">${t('mapK')}</p></section>` : ''}
    ${aw.length ? `<section><h2>${t('dAway')} <span class="mut">${aw.length}</span></h2><div class="list">${aw.map(({ p, m, c }) => `<div class="item"><div><b>${nmB(p.id)}</b> <span class="mut">${role(p)}</span></div><div class="act">${tag(c)}</div><div class="mut">${m ? src(m, p.id) : t('fromL')}</div></div>`).join('')}</div></section>` : ''}
    <section><h2>${t('yesH')} <span class="mut">${yes.length}</span></h2><div class="list">${yes.sort((x, y) => rank[x.st] - rank[y.st]).map(({ p, m, c, st }) => `<div class="item"><div><b>${nmB(p.id)}</b> <span class="mut">${role(p)}</span></div><div class="act">${tag(c)}</div><div class="mut">${m.src === 'sheet' ? t('bySh') : t('inAt', clock(m.at)) + lateTag(p.id, d) + (m.out ? ' · ' + t('outAt', clock(m.out.at)) : '')}${st ? ' · ' + locLine(p, m) : m.src === 'sheet' || !m.by || m.by === p.id ? '' : ' · ' + t('byO', nm(m.by))}${C.leaveOf(S, p.id, d) ? ` · <span class="warn">${t('hadL')}</span>` : ''}</div></div>`).join('')}</div></section>`;
  },
  team() {
    return `<div class="head">${nav('dayn', dt(ui.day, 1), ui.day < today())}</div>${filters()}<div class="stats" id="stats"></div><p class="mut">${t('perH')}</p><div class="list" id="rows"></div>`;
  },
  reg() {
    if (easy() && !C.full(me)) return ezMonth();
    return `<div class="head">${nav('mon', `${mon(ui.month.slice(5) - 1)} ${ui.month.slice(0, 4)}`, ui.month < today().slice(0, 7))}</div>${filters(`<button type="button" id="copy">${t('copy')}</button><button type="button" class="go" id="xlr">${t('xl')}</button>`)}<div class="grid" id="grid" tabindex="0" role="region" aria-label="${t('reg')}"></div><p class="mut">${t('key')}</p>`;
  },
  pay() {
    const ym = ui.month, run = ym === today().slice(0, 7), r = payRows(ym), fin = S.final[ym];
    const head = `<div class="head"><h2>${t('payH')}</h2>${nav('mon', `${mon(ym.slice(5) - 1)} ${ym.slice(0, 4)}`, ym < today().slice(0, 7))}</div>`;
    if (!r) return head + `<p class="empty">${t('busy')}</p>`;
    if (ui.who && r.some(x => x.who === ui.who)) return payOne(r.find(x => x.who === ui.who), ym);
    const sum = k => r.reduce((n, x) => n + x[k], 0), miss = sum('miss');
    const ban = run ? `<p class="note on">${t('yRun', dt(today()))}</p>` : fin ? `<div class="note"><div><b>${t('yFin', nm(fin.by), dt(fin.at.slice(0, 10)))}</b></div>${C.canClose(me) ? `<button type="button" id="yun">${t('yUn')}</button>` : ''}</div>` : `<div class="note wait"><div>${t('yNot')}</div>${C.canClose(me) ? `<button type="button" class="${ui.sure ? 'no' : 'go'}" id="ydo">${ui.sure ? t('ySure', miss) : t('yDo')}</button>` : ''}</div>`;
    return `${head}${ban}<div class="stats flat"><div><span class="big">${r.length}</span>${t('whoA')}</div><div><span class="big">${sum('paid')}</span>${t('yL')}</div><div class="${sum('unpaid') + sum('none') ? 'c0' : ''}"><span class="big">${sum('unpaid') + sum('none')}</span>${t('yU')}</div><div class="${miss ? 'c5' : ''}"><span class="big">${miss}</span>${t('yM')}</div><div><span class="big">${sum('late')}</span>${t('dLate')}</div></div>
    ${filters(`<button type="button" class="go" id="xlp">${t('xl')}</button>`)}<p class="mut">${t('yHow')}</p><div class="grid pay" id="payg" tabindex="0" role="region" aria-label="${t('payH')}"></div><p class="mut">${t('yRule')}</p>`;
  },
  how() {
    return `<h2>${t('howH')}</h2><ol class="steps">${STEPS.map(s => `<li><h3>${L(s[0])}</h3><p>${L(s[1])}</p></li>`).join('')}</ol>
    <section><h2>${t('who2')}</h2><p>${t('who2a', S.settings.km)}</p><p>${t('who2b')}</p></section>
    <section><h2>${t('who')}</h2><table><thead><tr><th>${t('whoA')}</th><th style="text-align:start">${t('whoB')}</th></tr></thead><tbody>${WHO.map(w => `<tr><td><b>${L(w[0])}</b></td><td style="text-align:start">${L(w[1])}</td></tr>`).join('')}</tbody></table></section>
    <section><h2>${t('soon')}</h2><ul style="margin:0;padding-inline-start:20px;display:grid;gap:8px">${SOON.map(x => `<li>${L(x)}</li>`).join('')}</ul></section>`;
  },
  rules() {
    const s = ui.set ||= JSON.parse(JSON.stringify(S.settings)), f = (k, type, l) => `<label>${t(l)}<input type="${type}" ${type === 'number' ? 'inputmode="numeric" min="0" max="62"' : ''} id="s-${k}" data-s="${k}" value="${esc(s[k])}"></label>`, chk = (k, l) => `<label class="chk"><input type="checkbox" id="s-${k}" data-s="${k}"${s[k] ? ' checked' : ''}>${t(l)}</label>`;
    return `<div><h2>${t('rulesH')}</h2>${LIVE ? '' : `<p class="mut">${t('rulesP')}</p>`}</div><form class="set" id="set" novalidate style="display:grid"><section>${f('backDays', 'number', 'bd')}${f('fixDays', 'number', 'fd')}${f('km', 'number', 'kmR')}${f('late', 'time', 'ltR')}${f('remind', 'time', 'rm')}${chk('loc', 'locR')}${chk('out', 'outR')}${chk('half', 'halfR')}${chk('sundayOff', 'sunR')}</section>
    <section><h3>${t('r4')}</h3>${s.holidays.map((h, i) => `<div class="hol"><input type="date" id="hd-${i}" data-hd="${i}" aria-label="${t('date')}" value="${esc(h.d)}"><input id="hn-${i}" data-hn="${i}" aria-label="${t('name')}" placeholder="${t('name')}" maxlength="60" value="${esc(L(h.n))}"><button type="button" data-hx="${i}">${t('del')}</button></div>`).join('')}<div><button type="button" id="addh">${t('addH')}</button></div></section><div><button class="go">${t('save')}</button></div></form>`;
  }
};
/* Naksha: har patch ek gola, usme kitne log. Laal: patch se bahar */
const spots = yes => { const at = {}, red = [], oth = {}; yes.forEach(x => { const q = C.points(x.m).pop(); if (!q) return; if (C.isFar(S, x.p, q.loc)) red.push({ x, l: q.loc }); else { const n = q.place?.k === 'patch' ? { name: q.place.name, m: 0 } : q.place ? { m: Infinity } : C.near(S.places, q.loc); if (x.p.tier !== 'cap' && n.m > NEAR) { const g = oth[`${q.loc.lat.toFixed(2)},${q.loc.lng.toFixed(2)}`] ||= { l: q.loc, who: [] }; g.who.push(x.p.id); } else (at[n.name] ||= []).push(x.p.id); } }); return { at, red, oth: Object.values(oth) }; };
function mapSvg(yes) {
  const { at, red, oth } = spots(yes), W = 1000, x0 = 80.45, x1 = 80.93, y0 = 22.02, y1 = 22.41, X = v => (v - x0) / (x1 - x0) * W, k = W / (x1 - x0) / Math.cos(22.2 * Math.PI / 180), H = (y1 - y0) * k, Y = v => (y1 - v) * k;
  const pts = S.places.map(p => { const c = mid(p[0]); return { n: p[0], x: X(c.lng), y: Y(c.lat), who: at[p[0]] || [] }; }).map(p => ({ ...p, r: p.who.length ? 15 : 7 }));
  for (let i = 0; i < 80; i++) pts.forEach((p, a) => pts.forEach((q, b) => { if (b <= a) return; const dx = q.x - p.x || .1, dy = q.y - p.y || .1, m = Math.hypot(dx, dy), need = p.r + q.r + 12; if (m < need) { const s = (need - m) / 2 / m; p.x -= dx * s; p.y -= dy * s; q.x += dx * s; q.y += dy * s; } }));
  return `<div class="map"><svg viewBox="0 0 ${W} ${H.toFixed(0)}" role="group" aria-label="${t('mapH')}">${pts.map(p => `<g data-spot="${p.n}" tabindex="0" role="button" aria-label="${p.n}: ${p.who.length}" class="${p.who.length ? 'on' : ''}${ui.spot === p.n ? ' sel' : ''}"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r}"/>${p.who.length ? `<text x="${p.x.toFixed(1)}" y="${(p.y + 6).toFixed(1)}" class="n">${p.who.length}</text>` : ''}<text x="${p.x.toFixed(1)}" y="${(p.y - p.r - 3).toFixed(1)}">${p.n}</text></g>`).join('')}${oth.map((o, i) => { const px = X(o.l.lng), py = Y(o.l.lat); return `<g data-spot="+${i}" tabindex="0" role="button" class="oth${ui.spot === '+' + i ? ' sel' : ''}" aria-label="${t('locO')}: ${o.who.length}"><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="15"/><text x="${px.toFixed(1)}" y="${(py + 6).toFixed(1)}" class="n">${o.who.length}</text></g>`; }).join('')}${red.map(({ x, l }) => { const px = X(l.lng), py = Y(l.lat), tx = Math.max(120, Math.min(W - 120, px)); return `<g class="red"><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="10"/><text x="${tx.toFixed(1)}" y="${(py + 32).toFixed(1)}">${nm(x.p.id)}</text></g>`; }).join('')}</svg></div>`;
}
const spotText = yes => { const s = spots(yes), o = ui.spot[0] === '+' && s.oth[+ui.spot.slice(1)], w = o ? o.who : ui.spot && s.at[ui.spot]; return !ui.spot ? '' : `<b>${o ? t('locO') : esc(ui.spot)}</b>: ${w ? w.map(nm).join(', ') : t('miss')}`; };
const grp = c => c === 1 ? 'p' : c === .5 ? 'h' : c === 0 || c === 'leave' ? 'a' : 'miss';
function fillTeam() {
  if (!$('rows')) return;
  const d = ui.day, a = filt(seen()).map(p => ({ p, c: C.cell(S, p.id, d, today()), m: C.markOf(S, p.id, d) })), off = C.isOff(S, d), n = { p: 0, h: 0, a: 0, miss: 0 };
  a.forEach(x => { if (x.c !== 'off') n[grp(x.c)]++; });
  $('stats').innerHTML = ['p', 'h', 'a', 'miss'].map(k => `<button type="button" data-st="${k}" aria-pressed="${ui.st === k}"><span class="big">${n[k]}</span>${t(k)}</button>`).join('');
  const rank = c => c === 'miss' ? 0 : c === 0 || c === 'leave' ? 1 : c === .5 ? 2 : c === 1 ? 3 : 4, list = a.filter(x => !ui.st || (x.c !== 'off' && grp(x.c) === ui.st)).sort((x, y) => rank(x.c) - rank(y.c));
  $('rows').innerHTML = (off ? `<p class="empty">${t('off')}</p>` : '') + (list.map(({ p, c, m }) => {
    const can = C.canFix(me, p) && C.diff(d, today()) <= S.settings.fixDays, op = ui.open === p.id && can;
    return `<div class="item"><div><b>${nmB(p.id)}</b> <span class="mut">${role(p)}</span></div><div class="act" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:flex-end">${tag(c)}${can && !op ? `<button type="button" data-open="${p.id}">${t(m ? 'fix' : 'fill')}</button>` : ''}</div><div class="mut">${m ? src(m, p.id) + lateTag(p.id, d) : c === 'leave' ? t('fromL') : ''}${m?.v && C.leaveOf(S, p.id, d) ? ` · <span class="warn">${t('hadL')}</span>` : ''}${C.locState(S, p, m) ? ' · ' + locLine(p, m) : ''}</div>${op ? `<div class="edit">${m ? `<label>${t('noteL')}<input id="note" maxlength="200" value="${esc(ui.note)}"></label>` : ''}<div class="btns">${[1, ...(S.settings.half ? [.5] : []), 0].map(v => `<button type="button" data-put="${p.id}" data-v="${v}" aria-pressed="${c === v}">${word(v)}</button>`).join('')}<button type="button" data-open="">${t('close')}</button></div></div>` : ''}</div>`;
  }).join('') || `<p class="empty">${t('nobody')}</p>`);
}
const PAYC = [['yD', 'days'], ['yP', 'present'], ['yL', 'paid'], ['yU', 'unpaid'], ['yN', 'none'], ['yM', 'miss'], ['dLate', 'late'], ['yB', 'left']];
/* Live me hisaab server karta hai (asli chutti ke record se), preview me yahin */
function payRows(ym) {
  if (LIVE) { const x = payD[ym]; if (!x) { getPay(ym); return null; } return x; }
  return S.people.map(p => { let left = TOTAL[p.id] || TOTAL.all; for (let y = +ym.slice(0, 4) - (+ym.slice(5) < 4 ? 1 : 0), m = 4; `${y}-${pad(m)}` < ym; m === 12 ? (m = 1, y++) : m++) left -= C.month(S, p.id, `${y}-${pad(m)}`, today()).away; return C.pay(S, p.id, ym, today(), Math.max(0, left)); });
}
const payShow = ym => { const r = payRows(ym) || [], ok = new Set(filt(S.people).map(p => p.id)); return r.filter(x => ok.has(x.who)); };
function fillPay() {
  if (!$('payg')) return; const r = payShow(ui.month);
  $('payg').innerHTML = r.length ? `<table><thead><tr><th>${t('name')}</th><th class="t yy">${t('yY')}</th>${PAYC.map(c => `<th>${t(c[0])}</th>`).join('')}</tr></thead><tbody>${r.map(x => `<tr><td><button type="button" data-who="${x.who}">${nm(x.who)}</button><small>${role(P(x.who) || {})}</small></td><td class="t yy">${x.payable}</td>${PAYC.map(([k, f]) => `<td class="${x[f] && (f === 'unpaid' || f === 'none') ? 'c0' : x[f] && f === 'miss' ? 'c5' : ''}">${x[f] || (f === 'left' || f === 'days' || f === 'present' ? x[f] : '–')}</td>`).join('')}</tr>`).join('')}</tbody></table>` : `<p class="empty">${t('nobody')}</p>`;
}
const dayTxt = x => x.c === 'off' ? t('off') : x.c === 'miss' ? t('yM') : x.c === 1 ? t('p') : (x.c === .5 ? t('h') : t('aS')) + (x.k ? `, ${yk(x.k)}` : '');
const placeTxt = (p, m) => { const q = C.points(m)[0]; return q ? said(q, p).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'") : ''; };
function payOne(x, ym) {
  const p = P(x.who);
  return `<div class="head"><div><h2>${nm(x.who)}</h2><p class="mut">${role(p)} · ${mon(ym.slice(5) - 1)} ${ym.slice(0, 4)}</p></div><button type="button" data-who="">${t('back')}</button></div>
  <div class="stats flat"><div><span class="big">${x.payable}</span>${t('yY')}</div>${PAYC.map(([k, f]) => `<div class="${x[f] && (f === 'unpaid' || f === 'none') ? 'c0' : x[f] && f === 'miss' ? 'c5' : ''}"><span class="big">${x[f]}</span>${t(k)}</div>`).join('')}</div>
  <div class="list">${x.list.map(y => { const m = C.markOf(S, x.who, y.d), b = y.k && y.k !== 'paid'; return `<div class="item"><div><b>${dt(y.d, 1)}</b></div><div class="act"><span class="tag ${b ? (y.k === 'miss' ? 'c5' : 'c0') : y.c === 'off' ? 'coff' : y.c === 1 ? 'c1' : 'c5'}">${dayTxt(y)}</span></div><div class="mut">${m ? (m.src === 'sheet' ? t('bySh') : `${t('inAt', clock(m.at))}${lateTag(x.who, y.d)}${m.out ? ' · ' + t('outAt', clock(m.out.at)) : ''}${C.points(m).length ? ' · ' + locLine(p, m) : ''}`) : ''}</div></div>`; }).join('')}</div>`;
}
/* Excel: sheet 1 salary, 2 din-wise (1 / 0.5 / 0), 3 har din ka samay aur jagah */
function xlsx(only) {
  const ym = ui.month, ppl = only ? regPeople() : payShow(ym).map(r => P(r.who)).filter(Boolean), nms = p => p.name, rl = p => L(ROLE[p.role] || p.role), days = C.month(S, ppl[0]?.id, ym, today()).days.filter(x => x.d <= today()), out = [];
  if (!ppl.length) return toast(t('nobody'));
  if (!only) { const r = Object.fromEntries(payShow(ym).map(x => [x.who, x])); out.push({ name: 'Salary', w: [26, 24, 12, 12], rows: [[t('name'), t('whoA'), 'Cluster', t('yY'), ...PAYC.map(c => t(c[0])), t('yW'), t('extra')], ...ppl.map(p => { const x = r[p.id]; return [nms(p), rl(p), p.cluster, x.payable, ...PAYC.map(c => x[c[1]]), x.working, x.extra]; })] }); }
  out.push({ name: 'Din-wise', w: [26, 24, ...days.map(() => 5)], rows: [[t('name'), t('whoA'), ...days.map(x => +x.d.slice(8)), t('tP'), t('tA'), t('tM'), t('dLate')], ...ppl.map(p => { const o = C.month(S, p.id, ym, today()); return [nms(p), rl(p), ...o.days.filter(x => x.d <= today()).map(x => typeof x.c === 'number' ? x.c : x.c === 'leave' ? 0 : ''), o.present, o.away, o.miss, o.late]; })] });
  out.push({ name: 'Samay aur jagah', w: [26, 13, 22, 11, 13, 11, 30, 44], rows: [[t('name'), t('date'), t('ySt'), t('yIn'), t('yOut'), t('dLate') + ' (min)', t('yPl'), 'Map'], ...ppl.flatMap(p => days.map(x => ({ x, m: C.markOf(S, p.id, x.d) })).filter(q => q.m).map(({ x, m }) => [nms(p), x.d, word(m.v), m.at && m.src !== 'sheet' ? clock(m.at) : '', m.out ? clock(m.out.at) : '', C.lateBy(S, p.id, x.d) || '', placeTxt(p, m), m.loc ? `https://www.google.com/maps?q=${m.loc.lat.toFixed(6)},${m.loc.lng.toFixed(6)}` : '']))] });
  const u = URL.createObjectURL(XLSX_.make(out)), el = document.createElement('a'); el.href = u; el.download = `${only ? 'Attendance' : 'Salary-attendance'}-${ym}.xlsx`; document.body.append(el); el.click(); el.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000); toast(t('xlOk'));
}
const regPeople = () => filt([...(me.tier === 'acc' ? [] : [me]), ...seen()].sort((a, b) => S.people.indexOf(a) - S.people.indexOf(b)));
function fillReg() {
  if (!$('grid')) return;
  const rows = regPeople().map(p => ({ p, o: C.month(S, p.id, ui.month, today()) }));
  if (!rows.length) { $('grid').innerHTML = `<p class="empty">${t('nobody')}</p>`; return; }
  $('grid').innerHTML = `<table><thead><tr><th>${t('name')}</th><th class="t">${t('tP')}</th><th class="t">${t('tA')}</th><th class="t">${t('tM')}</th><th class="t">${t('tE')}</th><th class="t">${t('dLate')}</th>${rows[0].o.days.map(x => `<th class="${C.isOff(S, x.d) ? 'coff' : ''}">${+x.d.slice(8)}</th>`).join('')}</tr></thead><tbody>${rows.map(({ p, o }) => `<tr><td>${nmB(p.id)}<small>${role(p)}</small></td><td class="t">${o.present}</td><td class="t">${o.away}</td><td class="t">${o.miss}</td><td class="t">${o.extra || ''}</td><td class="t">${o.late || ''}</td>${o.days.map(x => `<td class="${cls(x.c)}">${sym(x.c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function copyText() {      // office ki sheet wale hi column; "Absent Days" = kaam ke din − upasthit, wahi formula
  const rows = regPeople().map(p => ({ p, o: C.month(S, p.id, ui.month, today()) }));
  return [['Sr. No.', 'Name', ...(rows[0]?.o.days || []).map(x => +x.d.slice(8)), 'Total present days', 'Working days', 'Absent Days', 'Extra Working days'], ...rows.map(({ p, o }, i) => [i + 1, p.name, ...o.days.map(x => typeof x.c === 'number' ? x.c : x.c === 'leave' ? 0 : ''), o.present, o.working, o.working - o.present, o.extra || ''])].map(r => r.join('\t')).join('\n');
}
const tabs = () => me.tier === 'acc' ? ['pay', 'dash', 'reg'] : ['home', ...(C.full(me) ? ['dash'] : []), ...(seen().length ? ['team'] : []), ...(C.full(me) ? ['pay'] : []), 'reg', ...(C.isAdmin(me) ? ['rules'] : [])];
function draw(top) {
  $('demo').hidden = LIVE; $('out').hidden = !LIVE || !meL; $('out').textContent = t('logout');
  if (LIVE && !meL) { document.documentElement.lang = ui.lang === 1 ? 'en' : 'hi'; $('title').textContent = t('title'); $('nav').hidden = true; document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === ui.lang)); $('main').innerHTML = token ? `<p class="empty">${t('busy')}</p>` : `<form class="form login" id="login"><h2>${t('login')}</h2><label>${t('mob')}<input id="lm" type="tel" inputmode="numeric" autocomplete="username" maxlength="15" required></label><label>${t('pin')}<input id="lp" type="password" inputmode="numeric" autocomplete="current-password" maxlength="6" required></label><button class="go" id="lb">${t('login')}</button></form>`; return; }
  $('nav').hidden = false; me = P(ui.as) || S.people[0]; ui.as = me.id;
  if (!tabs().includes(ui.tab) && ui.tab !== 'how') ui.tab = tabs()[0];
  document.documentElement.lang = ui.lang === 1 ? 'en' : 'hi'; document.body.classList.toggle('phone', !!ui.ph);
  $('pcph').innerHTML = ['pc', 'ph'].map(k => `<button type="button" data-ph="${k}" aria-pressed="${(k === 'ph') === !!ui.ph}">${t('v' + k)}</button>`).join('');
  $('title').textContent = t('title'); $('sync').textContent = t('shAgain'); $('sync').disabled = sh.st === 'load'; $('demo-l').textContent = t('as'); $('reset').textContent = t('reset'); $('how').textContent = t('how'); $('clk-l').textContent = t('ck');
  $('clk').innerHTML = ['', '09:10', '09:45'].map(k => `<option value="${k}"${k === ui.clk ? ' selected' : ''}>${k ? hm(k) : t('ck0')}</option>`).join('');
  $('demo-t').textContent = sh.st === 'load' ? t('shLoad') : sh.st === 'bad' ? t('shBad', t(sh.why)) : t('shOk', dt(sh.last), dt(dday)) + (sh.miss.length ? ' ' + t('shMiss', sh.miss.slice(0, 3).map(id => P(id).name).join(', ') + (sh.miss.length > 3 ? ` +${sh.miss.length - 3}` : '')) : '');
  $('as').innerHTML = [...S.people, ...(LIVE ? [] : [ACC])].map(p => `<option value="${p.id}"${p.id === ui.as ? ' selected' : ''}>${esc(p.name)} (${role(p)})</option>`).join('');
  document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === ui.lang));
  $('nav').innerHTML = tabs().map(k => `<button type="button" data-go="${k}"${k === ui.tab ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>${t(easy() ? (k === 'home' ? 'ezT' : k === 'reg' && !C.full(me) ? 'ezM' : k) : k)}</button>`).join('');
  document.body.classList.toggle('easy', easy());
  if (LIVE) { const ym = ['dash', 'team'].includes(ui.tab) && !ui.per ? ui.day.slice(0, 7) : ui.month; if (!have[ym]) { $('main').innerHTML = `<p class="empty">${t('busy')}</p>`; getMonth(ym); return; } }
  if (!LIVE && sh.st === 'load' && !sh.ever && ui.tab !== 'how') { $('main').innerHTML = `<p class="empty">${t('shLoad')}</p>`; return; }
  const pp = ui.per && ['team', 'dash', 'reg'].includes(ui.tab) && P(ui.per); $('main').innerHTML = pp && (pp.id === me.id || C.canSee(me, pp)) ? person(pp) : scr[ui.tab](); fillTeam(); fillReg(); fillPay();
  if (top) { scrollTo(0, 0); $('scr').scrollTop = 0; }
}
function go(k) { ui.who = ui.sure = ui.per = ui.dst = ''; if (LIVE && k === 'pay') payD = {}; ui.pick = null; ui.spot = ''; $('toast').hidden = true; ui.tab = k; ui.open = ui.note = ''; ui.set = null; draw(1); }
async function load() {
  const ever = sh.ever; sh = { st: 'load', ever }; draw();
  try { const r = await SH.load(S.people, today()); base = r.marks; S.offs = r.offs; sh = { st: 'ok', last: r.last || today(), miss: r.miss, ever: 1 }; }
  catch (e) {
    const c = e?.code; if (!c) console.error(e);
    sh = { st: 'bad', ever: 1, why: ['needs_reauth', 'server_not_connected', 'selection_required'].includes(c) ? 'sh-auth' : ['blocked_by_policy', 'approval_required', 'consent_required', 'not_granted'].includes(c) ? 'sh-allow' : c === 'none' ? 'sh-none' : 'sh-err' };
    base = sample(); S.offs = {};
  }
  makeDemo(); if (ui.day === today()) ui.day = dday; rebuild(); draw();
}
function finalize(path) {
  const ym = ui.month; ui.sure = '';
  if (LIVE) { document.body.classList.add('busy'); return callL(path, { ym }).then(r => { document.body.classList.remove('busy'); if (r.error) toast(t(T['e-' + r.error] ? 'e-' + r.error : 'e-server')); else { S.final = r.final; payD = {}; } draw(); }); }
  if (path === 'a:open') delete S.final[ym]; else S.final[ym] = { by: me.id, at: now() }; draw();
}

/* ---------- live: server, phone ki location, bina internet ki kataar ---------- */
let token = null, vapid = '', push = '', have = {}, payD = {}, queue = [], lastR = 0, flushing = false; const wantM = {};
const LS = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, put: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
let lastState = null;
function keepL() { LS.put('eff-att', { token, lang: ui.lang, state: lastState }); }
async function callL(path, data) {
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 45000); let r;
  try { r = await (await fetch(API, { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ...data, path, token }) })).json(); } catch { r = { error: 'net' }; } clearTimeout(tm);
  if (r.error === 'login' && token) { token = meL = lastState = null; have = {}; keepL(); draw(); }
  return r;
}
function takeL(st) {
  meL = st.me; ui.as = st.me.id; S.people = st.people; S.settings = st.settings; S.offs = st.offs; S.final = st.final; S.places = st.places; S.patchOf = st.patchOf; clOf = st.clOf; vapid = st.vapid || vapid;
  const from = [...st.yms].sort()[0] + '-01'; S.leaves = [...S.leaves.filter(l => l.to < from), ...st.leaves];
  for (const id in st.marks) { const o = S.marks[id] ||= {}; for (const d in o) if (st.yms.includes(d.slice(0, 7))) delete o[d]; Object.assign(o, st.marks[id]); }
  st.yms.forEach(m => have[m] = 1); if (st.yms.includes(today().slice(0, 7))) lastState = st;
  queue.forEach(local);
}
/* kataar wali entry isi phone par turant dikhe */
function local(x) { try { const u = P(meL.id), b = x.data; if (x.path === 'a:mark') { const m = C.mark(S, u, { who: u.id, d: b.d, v: b.v, loc: b.loc, place: b.place }, b.d, b.at); m.q = 1; } else if (x.path === 'a:out') C.checkout(S, u, b.d, b.loc, b.at).q = 1; else C.ping(S, u, b.d, b.loc, b.at, b.place); } catch (e) { if (!e.code) throw e; } }
let sending = false;
async function sendL(path, data, msg) {
  if (sending) return; const self = path !== 'a:mark' || data.who === me.id, at = now();
  if (path === 'a:mark') { const S2 = { ...S, marks: { [data.who]: { ...S.marks[data.who] } } }; try { C.mark(S2, me, data, today(), at); } catch (e) { if (!e.code) throw e; ui.pick = null; draw(); toast(t('e-' + e.code, e.data)); if (e.code === 'note') { ui.open = data.who; fillTeam(); $('note')?.focus(); } return; } }
  sending = true; document.body.classList.add('busy'); const r = queue.length && self ? { error: 'net' } : await callL(path, data); sending = false; document.body.classList.remove('busy');
  ui.pick = null; if (!meL) return;
  if (r.error && self && ['net', 'busy', 'server'].includes(r.error)) { const x = { path, data: { ...data, at } }; queue.push(x); LS.put('eff-att-q-' + me.id, queue); local(x); draw(); toast(t('qed')); return flush(); }
  if (r.error) { draw(); return toast(t(T['e-' + r.error] ? 'e-' + r.error : 'e-server', r.data)); }
  (S.marks[r.who] ||= {})[r.d] = r.m; if (lastState && r.d.slice(0, 7) === today().slice(0, 7)) { (lastState.marks[r.who] ||= {})[r.d] = r.m; keepL(); }
  ui.open = ui.note = ''; draw(); toast(msg);
}
async function flush() {
  if (flushing || !queue.length || !token) return; flushing = true;
  while (queue.length) { const x = queue[0], r = await callL(x.path, x.data); if (!meL || ['net', 'busy', 'server'].includes(r.error)) break; queue.shift(); LS.put('eff-att-q-' + meL.id, queue); if (r.error) toast(t(T['e-' + r.error] ? 'e-' + r.error : 'e-server', r.data)); else { (S.marks[r.who] ||= {})[r.d] = r.m; queue.forEach(local); } if (!ui.pick) draw(); }
  flushing = false;
}
function gps() {
  const get = o => new Promise(ok => navigator.geolocation.getCurrentPosition(p => ok({ loc: { lat: p.coords.latitude, lng: p.coords.longitude, acc: Math.round(p.coords.accuracy) } }), e => ok({ deny: e.code === 1 }), o));
  if (!navigator.geolocation) return Promise.resolve({}); return get({ enableHighAccuracy: true, timeout: 20000, maximumAge: 30000 }).then(r => r.loc || r.deny ? r : get({ enableHighAccuracy: false, timeout: 12000, maximumAge: 120000 }));
}
async function getMonth(ym) { if (wantM[ym]) return; wantM[ym] = 1; const r = await callL('a:state', { yms: [ym] }); wantM[ym] = 0; if (!meL) return; if (r.error) { $('main').innerHTML = `<p class="empty">${t(T['e-' + r.error] ? 'e-' + r.error : 'e-server')}</p>`; return; } takeL(r); draw(); }
async function getPay(ym) { if (wantM['p' + ym]) return; wantM['p' + ym] = 1; const r = await callL('a:pay', { ym }); wantM['p' + ym] = 0; if (!meL) return; if (r.error) { if (ui.tab === 'pay') $('main').innerHTML = `<p class="empty">${t(T['e-' + r.error] ? 'e-' + r.error : 'e-server')}</p>`; return; } payD[ym] = r.rows; if (ui.tab === 'pay') draw(); }
const nowYms = () => { const d = today(); return [...new Set([d.slice(0, 7), C.add(d, -6).slice(0, 7)])]; };
async function refresh() {
  if (!token || sending || ui.pick || Date.now() - lastR < 20000) return; lastR = Date.now(); await flush();
  const r = await callL('a:state', { yms: nowYms() }); if (r.error || sending || ui.pick) return;
  if (r.token) token = r.token; const was = JSON.stringify([lastState?.marks, lastState?.leaves, lastState?.settings]), first = !meL; takeL(r); keepL();
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || ui.tab === 'rules' || ui.open; if (first || (!typing && was !== JSON.stringify([r.marks, r.leaves, r.settings]))) draw();
}
/* Captain app khole to patch se doori ki jaanch, 30 minute me ek baar, sirf jab location ki anumati pehle se ho */
async function autoPing() {
  const p = P(meL?.id), d = today(), m = p && C.markOf(S, p.id, d); if (!m || p.tier !== 'cap' || !m.v || m.out || m.src === 'sheet' || m.by !== p.id || queue.length || sending || ui.pick) return;
  const l = C.points(m).pop(); if (l && Date.now() - new Date(l.at + ':00') < 18e5) return;
  try { if ((await navigator.permissions.query({ name: 'geolocation' })).state !== 'granted') return; } catch { return; }
  const g = await gps(); if (!g.loc) return; const r = await callL('a:ping', { d, loc: g.loc }); if (!r.error) { S.marks[p.id][d] = r.m; if (!ui.pick) draw(); }
}
async function loginL() {
  $('lb').disabled = true; $('lb').textContent = t('busy'); const r = await callL('a:login', { mobile: $('lm').value, pin: $('lp').value });
  if (r.error) { $('lb').disabled = false; $('lb').textContent = t('login'); return toast(t(T['e-' + r.error] ? 'e-' + r.error : 'e-server')); }
  token = r.token; queue = LS.get('eff-att-q-' + r.me.id) || []; S.marks = {}; S.leaves = []; have = {}; takeL(r); keepL(); push = await pushState().catch(() => 'bad'); if (push === 'on') push = 'ask'; ui.tab = ''; draw(1); flush();
}
function outL() { token = meL = lastState = null; S.marks = {}; S.leaves = []; have = {}; payD = {}; queue = []; ui.tab = 'home'; LS.put('eff-att', { out: 1, lang: ui.lang }); draw(1); }
const kv = (k, v) => new Promise((ok, no) => { const o = indexedDB.open('eff-att', 1); o.onupgradeneeded = () => o.result.createObjectStore('kv'); o.onerror = no; o.onsuccess = () => { const x = o.result.transaction('kv', 'readwrite'), q = v === undefined ? x.objectStore('kv').get(k) : x.objectStore('kv').put(v, k); x.oncomplete = () => { o.result.close(); ok(q.result); }; x.onerror = no; }; });
async function pushState() {
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), alone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return ios && !alone ? 'ios' : 'bad';
  if (Notification.permission === 'denied') return 'no';
  const reg = await navigator.serviceWorker.getRegistration('./'), sub = await reg?.pushManager.getSubscription(); return sub && Notification.permission === 'granted' ? 'on' : 'ask';
}
const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function pushSend(sub) { await kv('token', token); await kv('lang', ui.lang); await kv('api', API); return callL('a:sub', { endpoint: sub.endpoint }); }
async function pushOn() {
  try {
    if (await Notification.requestPermission() !== 'granted') { push = await pushState(); return draw(); }
    await navigator.serviceWorker.register('sw.js', { scope: './' }); const reg = await navigator.serviceWorker.ready; await kv('since', Date.now());
    const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(vapid) });
    if ((await pushSend(sub)).error) throw 0; push = 'on'; draw(); toast(t('nOk')); callL('a:test', {});
  } catch (e) { console.error(e); push = await pushState(); draw(); toast(t('nFail')); }
}
async function pushOff() { try { const reg = await navigator.serviceWorker.getRegistration('./'), sub = await reg?.pushManager.getSubscription(); if (sub) { await callL('a:unsub', { endpoint: sub.endpoint }); await sub.unsubscribe(); } await kv('token', ''); } catch (e) { console.error(e); } push = 'ask'; }
const pushCard = () => !LIVE || !push ? '' : push === 'on' ? `<div class="note on"><b>${t('nOk')}</b><div class="btns"><button type="button" id="ntest">${t('nTest')}</button><button type="button" id="noff">${t('nOff')}</button></div></div>` : `<div class="note"><div><b>${t('nT')}</b><p>${t({ ask: 'nB', ios: 'nIos', no: 'nNo', bad: 'nBad' }[push])}</p></div>${push === 'ask' ? `<button type="button" class="go" id="non">${t('nOn')}</button>` : ''}</div>`;
async function liveStart() {
  navigator.serviceWorker?.register('sw.js', { scope: './' }).catch(() => {});
  const o = LS.get('eff-att'), other = LS.get('eff-chutti'); ui.lang = [0, 1, 2].includes(o?.lang) ? o.lang : [0, 1, 2].includes(other?.lang) ? other.lang : 0;
  token = o?.token || (o?.out ? null : other?.token) || null; /* chutti app me login ho to yahan dobara nahi maangna */
  if (o?.token && o.state && o.state.today === today()) { queue = LS.get('eff-att-q-' + o.state.me.id) || []; takeL(o.state); }
  const h = location.hash.slice(1); if (['team', 'dash', 'pay'].includes(h)) ui.tab = h; small.addEventListener('change', () => draw()); draw();
  await refresh(); if (meL && !queue.length) queue = LS.get('eff-att-q-' + meL.id) || []; queue.forEach(local); flush();
  push = await pushState().catch(() => 'bad'); if (meL && !ui.pick) draw();
  if (push === 'on' && token) { const reg = await navigator.serviceWorker.getRegistration('./'); pushSend(await reg.pushManager.getSubscription()); }
  autoPing();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh().then(autoPing); }); addEventListener('online', flush); setInterval(() => { if (!document.hidden) refresh(); }, 120000);
  navigator.serviceWorker?.addEventListener('message', e => { if (e.data?.tab && meL && !ui.pick) { ui.day = today(); go(e.data.tab); } lastR = 0; refresh(); });
}

/* ---------- clicks ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.l) { ui.lang = +d.l; save(); draw(); }
  else if (d.go) { if (d.go === 'team' || d.go === 'dash') ui.day = dday; ui.st = ''; ui.month = d.go === 'pay' ? C.add(today().slice(0, 7) + '-01', -1).slice(0, 7) : today().slice(0, 7); go(d.go); }
  else if ('wait' in d) { ui.day = today(); ui.cl = ui.q = ''; ui.st = 'miss'; go('team'); }
  else if (b.id === 'how') go('how');
  else if (b.id === 'tryl') { const n = l => !(l.who === me.id && l.from <= today() && l.to >= today()), had = C.leaveOf(S, me.id, today()); ownL = ownL.filter(n); demoL = demoL.filter(n); if (!had) ownL.push({ who: me.id, from: today(), to: today() }); rebuild(); save(); draw(); }
  else if (d.self) { const old = C.markOf(S, me.id, d.self); if (S.settings.loc && !old && d.self === today()) { ui.pick = { do: 'mark', d: d.self, v: +d.v }; step(); } else put(me.id, d.self, +d.v); }
  else if (d.act) { ui.pick = { do: d.act, d: today() }; if (S.settings.loc) step(); else located('3'); }
  else if (d.loc) located(d.loc);
  else if (d.patch) { ui.pick.place = { k: 'patch', name: d.patch }; step(); }
  else if (d.wh) {
    const q = ui.pick, w = $('who')?.value.trim();
    if (d.wh === 'field') q.field = 1;
    else if (d.wh === 'office') q.place = { k: 'office' };
    else if (d.wh === 'other') { if (!w) { toast(t('e-place')); $('who').focus(); return; } q.place = { k: 'other', name: w }; }
    else if (q.place) delete q.place;
    else if (q.field) delete q.field;
    else ui.pick = null;
    step();
  }
  else if ('per' in d) { if (d.per) { ui.y = [scrollY, $('scr').scrollTop]; ui.pm = ui.month; if (ui.tab !== 'reg') ui.month = ui.day.slice(0, 7); } else ui.month = ui.pm || ui.month; ui.per = d.per; ui.open = ''; draw(1); if (!d.per && ui.y) { scrollTo(0, ui.y[0]); $('scr').scrollTop = ui.y[1]; } }
  else if (d.dst) { ui.dst = ui.dst === d.dst ? '' : d.dst; const y = [scrollY, $('scr').scrollTop]; draw(); scrollTo(0, y[0]); $('scr').scrollTop = y[1]; if (ui.dst) $('dstl').scrollIntoView({ block: 'nearest' }); }
  else if ('who' in d) { ui.who = d.who; draw(1); }
  else if (b.id === 'xlp') xlsx(); else if (b.id === 'xlr') xlsx(1);
  else if (b.id === 'ydo') { if (!ui.sure) { ui.sure = '1'; draw(); } else finalize('a:final'); }
  else if (b.id === 'yun') finalize('a:open');
  else if (b.id === 'out') { b.disabled = true; pushOff().then(() => { b.disabled = false; outL(); }); }
  else if (b.id === 'non') { b.disabled = true; pushOn(); }
  else if (b.id === 'noff') { b.disabled = true; pushOff().then(() => draw()); }
  else if (b.id === 'ntest') callL('a:test', {}).then(r => toast(t(r.error ? 'nFail' : 'nSent')));
  else if (d.put) put(d.put, ui.day, +d.v, $('note')?.value);
  else if ('open' in d) { ui.open = d.open; ui.note = ''; fillTeam(); $('note')?.focus(); }
  else if (d.st) { ui.st = ui.st === d.st ? '' : d.st; ui.open = ''; fillTeam(); }
  else if (d.dayn) { ui.day = C.add(ui.day, +d.dayn); ui.open = ''; draw(); }
  else if (d.mon) { let [y, m] = ui.month.split('-').map(Number); m += +d.mon; if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; } ui.month = `${y}-${pad(m)}`; ui.sure = ui.who = ''; draw(); }
  else if (d.hx) { ui.set.holidays.splice(+d.hx, 1); draw(); }
  else if (b.id === 'addh') { ui.set.holidays.push({ d: '', n: '' }); draw(); $('hd-' + (ui.set.holidays.length - 1)).focus(); }
  else if (d.ph) { ui.ph = d.ph === 'ph'; save(); draw(1); }
  else if (b.id === 'sync') load();
  else if (b.id === 'reset') { own = []; ownL = []; S.settings = JSON.parse(JSON.stringify(C.DEFAULTS)); rebuild(); save(); go('home'); }
  else if (b.id === 'copy') navigator.clipboard.writeText(copyText()).then(() => toast(t('copied')), () => toast(t('nocopy')));
});
const spot = e => { const g = e.target.closest?.('[data-spot]'); if (g && (e.type === 'click' || e.key === 'Enter')) { ui.spot = g.dataset.spot; const y = $('scr').scrollTop, w = scrollY; draw(); $('scr').scrollTop = y; scrollTo(0, w); } };
document.addEventListener('click', spot); document.addEventListener('keydown', spot);
document.addEventListener('input', e => {
  const x = e.target, d = x.dataset;
  if (x.id === 'q') { ui.q = x.value; ui.open = ''; fillTeam(); fillReg(); fillPay(); }
  else if (x.id === 'note') ui.note = x.value;
  else if (d.s) ui.set[d.s] = x.type === 'checkbox' ? x.checked : x.value;
  else if (d.hd) ui.set.holidays[d.hd].d = x.value;
  else if (d.hn) ui.set.holidays[d.hn].n = x.value;
});
document.addEventListener('change', e => {
  if (e.target.id === 'as') { ui.as = e.target.value; ui.cl = ui.q = ui.st = ''; save(); go('home'); }
  if (e.target.id === 'clk') { ui.clk = e.target.value; ui.pick = null; rebuild(); draw(); }
  if (e.target.id === 'whp' && e.target.value) { ui.pick.place = { k: 'patch', name: e.target.value }; step(); }
  if (e.target.id === 'cl') { ui.cl = e.target.value; ui.open = ''; fillTeam(); fillReg(); fillPay(); }
});
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'login') return loginL(); if (e.target.id !== 'set') return; if (LIVE) return callL('a:settings', { set: ui.set }).then(r => { if (r.error) return toast(t(T['e-' + r.error] ? 'e-' + r.error : 'e-server')); S.settings = r.settings; ui.set = null; draw(1); toast(t('rsaved')); }); try { C.saveSettings(S, me, ui.set); ui.set = null; save(); draw(1); toast(t('rsaved')); } catch (x) { if (!x.code) throw x; toast(t('e-' + x.code)); } });

function start(was) {
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) { own = o.own || []; ownL = o.ownL || []; if (o.settings && !o.settings.late) delete o.settings.remind; S.settings = { ...S.settings, ...o.settings }; ui.lang = o.lang || 0; ui.ph = !!o.ph; if (P(o.as)) ui.as = o.as; } } catch {}
  if (was?.ui) ui = { ...ui, ...was.ui };
  if (location.hash === '#mobile') { ui.ph = true; ui.as = 'babita-tandiya'; ui.tab = 'home'; }
  small.addEventListener('change', () => draw());
  load();
}
if (LIVE) { liveStart(); } else {
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ ui }));
if (hot?.ready) hot.ready(start); else start(hot?.data);
}
}
