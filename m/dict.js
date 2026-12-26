/* teen bhasha: Hinglish likhawat -> [English, Hindi] */
const DA={'Kal':['Yesterday','कल'],'Aaj':['Today','आज'],'Parson':['Day before','परसों'],
'Namaste':['Hello','नमस्ते'],'ji':['','जी'],'Report aayi':['Report received','रिपोर्ट आई'],'Nahi aayi':['Not received','नहीं आई'],'Pichhli reports':['Recent reports','पिछली रिपोर्ट'],'Dikkat:':['Issue:','समस्या:'],'Agla plan:':['Next plan:','अगली योजना:'],'Khule mudde':['Open issues','खुले मुद्दे'],
'Kaam':['Work','काम'],'Map par dekhein':['View on map','मैप पर देखें'],'3D view':['3D view','3D दृश्य'],'Sprinkler':['Sprinkler','स्प्रिंकलर'],'Pump (solar sahit)':['Pumps (incl. solar)','पंप (सोलर सहित)'],'Paani rakhne ki jagah':['Water storage','पानी भंडारण क्षमता'],'Patch ki jaankari':['Patch details','पैच की जानकारी'],'Gaon':['Village','गाँव'],'Shuruaat':['Start year','शुरुआत'],'Prakaar':['Type','प्रकार'],'Saal':['Year','साल'],
'Zameen ki taiyari aur suraksha':['Land preparation and protection','ज़मीन की तैयारी और सुरक्षा'],'Paani prabandhan':['Water management','जल प्रबंधन'],'Paudharopan':['Plantation','पौधारोपण'],'Anya':['Other','अन्य'],'Antraphsal kheti':['Intercropping','अंतरफसल खेती'],'Gaay pariyojana':['Cow project','गाय परियोजना'],'Tikaau kheti':['Sustainable agriculture','टिकाऊ खेती'],
'Shikra ke kaam':['Shikra tasks','Shikra के काम'],'Shuru nahi hua':['Not started','शुरू नहीं हुआ'],'Aam ki kismein':['Mango varieties','आम की किस्में'],'Sheet me kuch nahi bhara hai.':['Nothing is filled in the sheet.','शीट में कुछ नहीं भरा है।'],'Aur jaankari':['More details','और जानकारी'],'Sampatti (EFF)':['Assets (EFF)','संपत्ति (EFF)'],'Sampatti (sarkar)':['Assets (government)','संपत्ति (सरकार)'],'Phone karein:':['Call:','फ़ोन करें:'],'Baans mission (SBM)':['Bamboo mission (SBM)','बाँस मिशन (SBM)'],
'Maaf kiya gaya':['Written off','माफ़ किया गया'],'Purush':['Male','पुरुष'],'Mahila':['Female','महिला'],'Secondary':['Secondary','माध्यमिक'],'Higher secondary':['Higher secondary','उच्चतर माध्यमिक'],'Graduate':['Graduate','स्नातक'],'Post graduate':['Post graduate','स्नातकोत्तर'],'School ki umar nahi':['Not of school age','स्कूल की उम्र नहीं'],'Koi kaam nahi':['No work','कोई काम नहीं'],'Ghar ka kaam':['Household work','घर का काम'],'Naukri':['Job','नौकरी'],'Van upaj':['Forest produce','वन उपज'],
'Jinka rishta nahi dikh raha, unka sheet me nahi bhara hai.':['Where the relation is missing, it is not filled in the sheet.','जिनका रिश्ता नहीं दिख रहा, उनका शीट में नहीं भरा है।'],'Mahine ka kaam aur dikkat':['Month’s work and issues','महीने का काम और समस्याएँ'],'Har ₹100 kharch par aay aur sampatti':['Income and assets per ₹100 spent','हर ₹100 खर्च पर आय और संपत्ति'],'Kharch prati acre':['Expense per acre','खर्च प्रति एकड़'],'Aay prati parivar':['Income per household','आय प्रति परिवार'],'Donor-wise zameen':['Land by donor','डोनर अनुसार ज़मीन'],
'Ye ginti shuruaat se ab tak ki hai, isliye samay ka chunav yahan nahi hai.':['These numbers are since the start, so there is no period filter here.','ये आँकड़े शुरुआत से अब तक के हैं, इसलिए यहाँ समय का चुनाव नहीं है।'],'Kul kaam':['Total tasks','कुल काम'],'Deri wale':['Late','देरी वाले'],'Samay par':['On time','समय पर'],'Target poora':['Target met','लक्ष्य पूरा'],'Pichhla hafta':['Last week','पिछला सप्ताह'],'Is timahi':['This quarter','इस तिमाही'],'Is saal (April se March)':['This year (April to March)','इस साल (अप्रैल से मार्च)'],
'Shaam ki reports':['Evening reports','शाम की रिपोर्ट'],'Poori monthly report (Word, PDF)':['Full monthly report (Word, PDF)','पूरी मासिक रिपोर्ट (Word, PDF)'],'Donor ko bhejne wali poori report computer wale roop me khulegi.':['The full donor report opens in the computer version.','डोनर को भेजने वाली पूरी रिपोर्ट कंप्यूटर वाले रूप में खुलेगी।'],'Report me nahi aaya:':['Not mentioned in reports:','रिपोर्ट में नहीं आया:'],
'Jeevamrit':['Jeevamrit','जीवामृत'],'Sinchai':['Irrigation','सिंचाई'],'Vermi':['Vermicompost','वर्मी'],'Dawa':['Spray','दवा'],'Thala':['Basins','थाला'],'Geo tag':['Geo tag','जियो टैग'],'Pipe':['Pipe','पाइप'],'Pashu beema':['Livestock insurance','पशु बीमा'],'Nigrani':['Monitoring','निगरानी'],
'18 saal se kam':['Under 18','18 साल से कम'],'Palayan karte hain':['Migrate for work','पलायन करते हैं'],'Umar':['Age','उम्र'],'0 se 17 saal':['0 to 17 years','0 से 17 साल'],'18 se 35 saal':['18 to 35 years','18 से 35 साल'],'36 se 60 saal':['36 to 60 years','36 से 60 साल'],'60 se upar':['Above 60','60 से ऊपर'],'Nahi likha':['Not filled','नहीं लिखा'],
'Sheet jaisi hai waisi. Daayein-baayein sarka kar dekhein.':['Exactly as in the sheet. Swipe sideways to see more.','शीट जैसी है वैसी। दाएँ-बाएँ सरका कर देखें।'],'Kis kaam ke liye diya':['What it was given for','किस काम के लिए दिया'],'Main page':['Main page','मुख्य पेज'],'Computer wala poora app':['Full computer version','कंप्यूटर वाला पूरा ऐप'],
'WhatsApp ki report agli subah padhi jaati hai, isliye yahan aakhri padhe gaye din ki ginti hai.':['WhatsApp reports are read the next morning, so this shows the last day that was read.','WhatsApp की रिपोर्ट अगली सुबह पढ़ी जाती है, इसलिए यहाँ आखिरी पढ़े गए दिन की गिनती है।'],'In patch ki report nahi aayi':['No report from these patches','इन पैच की रिपोर्ट नहीं आई'],
'Boyi hui':['Sown','बोई हुई'],'RG sheet me is naam se hisaab nahi mila.':['No account under this name in the RG sheet.','RG शीट में इस नाम से हिसाब नहीं मिला।'],'In patch ki kharch ki entry nahi mili.':['No expense entries found for these patches.','इन पैच की खर्च की एंट्री नहीं मिली।'],'Patch sheet me is kisan ke paudhe nahi bhare hain.':['This farmer’s plants are not filled in the patch sheet.','पैच शीट में इस किसान के पौधे नहीं भरे हैं।'],'Is patch ki sheet me kisan-wise kharch ki entry nahi hai. Patch ka poora kharch Expenses me dekhein.':['This patch’s sheet has no farmer-wise expenses. See the full patch expense under Expenses.','इस पैच की शीट में किसान अनुसार खर्च की एंट्री नहीं है। पैच का पूरा खर्च Expenses में देखें।'],
'Kuan':['Well','कुआँ'],'Med':['Earthen bund','मेड़'],'Is patch ke RG me ye naam hain:':['Names in this patch’s RG:','इस पैच के RG में ये नाम हैं:'],'Donor nahi mila':['Donor not found','डोनर नहीं मिला'],'Koi report nahi':['No reports','कोई रिपोर्ट नहीं'],'Saal nahi likha':['Year not filled','साल नहीं लिखा'],'survey nahi bhara':['survey not filled','सर्वे नहीं भरा'],'Beema nahi':['Not insured','बीमा नहीं'],'Beema hai':['Insured','बीमा है'],'Pakka ya taiyar':['Confirmed or ready','पक्का या तैयार'],'Abhi tak nahi':['Not yet','अभी तक नहीं'],
'Gudma':['Gudma','गुदमा'],'Garhi':['Garhi','गढ़ी'],'Parsamau':['Parsamau','परसामऊ'],'Kareli':['Kareli','करेली'],'Khajra':['Khajra','खजरा'],'Mukki':['Mukki','मुक्की'],'Dhanvaar':['Dhanvaar','धनवार'],
'Naya data nahi aa paya, pichhla data dikh raha hai.':['Could not get new data. Showing the previous data.','नया डेटा नहीं आ पाया, पिछला डेटा दिख रहा है।'],'Data aa raha hai…':['Loading data…','डेटा आ रहा है…'],'Patch ki sheet padhi ja rahi hai…':['Reading the patch sheet…','पैच की शीट पढ़ी जा रही है…'],'RG ka hisaab aa raha hai…':['Loading RG accounts…','RG का हिसाब आ रहा है…'],'Report ki haalat aa rahi hai…':['Loading report status…','रिपोर्ट की स्थिति आ रही है…'],
'Patch me lage kul paudhe. Data: Patch and Donor tab.':['All plants planted in the patch. Data: Patch and Donor tab.','पैच में लगे कुल पौधे। डेटा: Patch and Donor टैब।'],'Sabse naye survey ka survival. Data: Summary Patch Sheet.':['Survival from the latest survey. Data: Summary Patch Sheet.','सबसे नए सर्वे का जीवित प्रतिशत। डेटा: Summary Patch Sheet।'],
'Pota / poti':['Grandchild','पोता / पोती'],'Bahu':['Daughter-in-law','बहू'],'Pita':['Father','पिता'],'Bhai':['Brother','भाई'],'Behen':['Sister','बहन'],
'Har srot ke neeche uski alag entry. Data: patch sheet ke Total Income aur Intercropping tab.':['Entries are listed under each source. Data: Total Income and Intercropping tabs of the patch sheet.','हर स्रोत के नीचे उसकी अलग एंट्री। डेटा: पैच शीट के Total Income और Intercropping टैब।'],'Kab kitne lage, aur sabse naye survey me kitne zinda. Data: patch sheet ka Plantations tab.':['How many were planted and when, and how many are alive in the latest survey. Data: Plantations tab of the patch sheet.','कब कितने लगे, और सबसे नए सर्वे में कितने जीवित। डेटा: पैच शीट का Plantations टैब।'],'Data: patch sheet ka Plantations tab.':['Data: Plantations tab of the patch sheet.','डेटा: पैच शीट का Plantations टैब।'],'Kaun si fasal, kitni upaj aur aay. Data: patch sheet ka Intercropping tab.':['Which crop, how much produce and income. Data: Intercropping tab of the patch sheet.','कौन सी फसल, कितनी उपज और आय। डेटा: पैच शीट का Intercropping टैब।'],'Data: patch sheet ka Livestock tab.':['Data: Livestock tab of the patch sheet.','डेटा: पैच शीट का Livestock टैब।'],
'Kis kaam ke liye kitna diya aur kitna wapas aaya. Data: RG sheet.':['What it was given for and how much came back. Data: RG sheet.','किस काम के लिए कितना दिया और कितना वापस आया। डेटा: RG शीट।'],'Tareekh aur raashi. Data: RG sheet ka receipt register.':['Date and amount. Data: receipt register of the RG sheet.','तारीख और राशि। डेटा: RG शीट का रसीद रजिस्टर।'],'Jaanch me':['Under review','जाँच में'],
'Jo dikkat abhi band nahi hui. Data: Issues tab.':['Issues that are not closed yet. Data: Issues tab.','जो समस्या अभी बंद नहीं हुई। डेटा: Issues टैब।'],'Jis din ki ginti upar hai, usi din ke.':['For the same day as the count above.','जिस दिन की गिनती ऊपर है, उसी दिन के।'],'Kitne patch ki report aayi, aur kiski nahi aayi.':['How many patches reported, and which did not.','कितने पैच की रिपोर्ट आई, और किसकी नहीं आई।'],'Chalu kaam':['Ongoing tasks','चालू काम'],'Shikra ke kaam jinki tareekh nikal gayi ya aage hai. Data: Shikra tasks tab.':['Shikra tasks that are overdue or coming up. Data: Shikra tasks tab.','Shikra के काम जिनकी तारीख निकल गई या आगे है। डेटा: Shikra tasks टैब।'],'WhatsApp se aayi shaam ki report. Data: Daily data tab.':['Evening reports from WhatsApp. Data: Daily data tab.','WhatsApp से आई शाम की रिपोर्ट। डेटा: Daily data टैब।'],'Data: Shikra tasks tab.':['Data: Shikra tasks tab.','डेटा: Shikra tasks टैब।'],
'Paani ke saadhan aur vermi bed. Data: Patch and Donor tab.':['Water sources and vermi beds. Data: Patch and Donor tab.','पानी के साधन और वर्मी बेड। डेटा: Patch and Donor टैब।'],'Shuruaat se ab tak. Data: Patch and Donor tab.':['Since the start. Data: Patch and Donor tab.','शुरुआत से अब तक। डेटा: Patch and Donor टैब।'],'Acre. Data: Patch and Donor tab.':['Acres. Data: Patch and Donor tab.','एकड़। डेटा: Patch and Donor टैब।'],'Acre. Ek patch kai donor ka ho sakta hai.':['Acres. One patch can have several donors.','एकड़। एक पैच कई डोनर का हो सकता है।'],'Kitne patch me ye kaam hua. WhatsApp ki reports se.':['How many patches did this work. From WhatsApp reports.','कितने पैच में यह काम हुआ। WhatsApp की रिपोर्ट से।'],'Kitne patch me ye dikkat aayi.':['How many patches had this issue.','कितने पैच में यह समस्या आई।'],'Data: Patch and Donor tab.':['Data: Patch and Donor tab.','डेटा: Patch and Donor टैब।'],'Har patch sheet ke Total Income tab se.':['From the Total Income tab of each patch sheet.','हर पैच शीट के Total Income टैब से।'],
'Kisan par dabayein, har entry khulegi. Data: patch sheet.':['Tap a farmer to see every entry. Data: patch sheet.','किसान पर दबाएँ, हर एंट्री खुलेगी। डेटा: पैच शीट।'],'Patch par dabayein.':['Tap a patch.','पैच पर दबाएँ।'],'Har entry alag. Data: patch sheet ka Expenses tab, roz subah taaza hota hai.':['Every entry separately. Data: Expenses tab of the patch sheet, refreshed every morning.','हर एंट्री अलग। डेटा: पैच शीट का Expenses टैब, रोज़ सुबह ताज़ा होता है।'],'Kisan par dabayein, har entry khulegi.':['Tap a farmer to see every entry.','किसान पर दबाएँ, हर एंट्री खुलेगी।'],'Data: Beneficiary details.':['Data: Beneficiary details.','डेटा: Beneficiary details।'],'Kisan par dabayein, unka poora hisaab khulega.':['Tap a farmer to see the full account.','किसान पर दबाएँ, उनका पूरा हिसाब खुलेगा।'],'Outreach team ki report. Data: Outreach tab.':['Outreach team’s report. Data: Outreach tab.','आउटरीच टीम की रिपोर्ट। डेटा: Outreach टैब।'],'Kaam ke hisaab se diya aur wapas. Data: RG sheet.':['Given and returned, by purpose. Data: RG sheet.','काम के हिसाब से दिया और वापस। डेटा: RG शीट।'],'Sabse zyada bakaya upar.':['Highest outstanding first.','सबसे ज़्यादा बकाया ऊपर।'],'Har kisan ko kitna diya, kitna wapas aaya. Data: RG sheet.':['How much each farmer got and returned. Data: RG sheet.','हर किसान को कितना दिया, कितना वापस आया। डेटा: RG शीट।'],'Saal ke hisaab se. Data: RG Fund Tracking.':['By year. Data: RG Fund Tracking.','साल के हिसाब से। डेटा: RG Fund Tracking।'],
'Data nahi aa paya':['Could not load data','डेटा नहीं आ पाया'],'Internet dekh kar dobara koshish karein.':['Check the internet and try again.','इंटरनेट देखकर दोबारा कोशिश करें।'],'Dobara koshish karein':['Try again','दोबारा कोशिश करें'],'Ye data abhi nahi aa paya.':['This data could not be loaded right now.','यह डेटा अभी नहीं आ पाया।'],'Is patch ke kisan sheet me nahi mile.':['This patch’s farmers were not found in the sheet.','इस पैच के किसान शीट में नहीं मिले।'],'Kaam nahi likha.':['No work written.','काम नहीं लिखा।'],'Is chunav me koi patch nahi hai. "Chunav badlein" se badlein.':['No patch matches these filters. Use "Change filters".','इस चुनाव में कोई पैच नहीं है। "चुनाव बदलें" से बदलें।'],'Is samay me koi update nahi.':['No updates in this period.','इस समय में कोई अपडेट नहीं।'],'Is naam ka koi kisan nahi mila.':['No farmer found with this name.','इस नाम का कोई किसान नहीं मिला।'],'Koi patch nahi mila':['No patch found','कोई पैच नहीं मिला'],'Aapke naam par abhi koi patch nahi juda hai. Rajesh ji se poochein.':['No patch is linked to your name yet. Please ask Rajesh.','आपके नाम पर अभी कोई पैच नहीं जुड़ा है। Rajesh जी से पूछें।'],'Ye hissa abhi nahi khul paya.':['This section could not be opened right now.','यह हिस्सा अभी नहीं खुल पाया।'],
'Patch, cluster ya gaon khojein':['Search patch, cluster or village','पैच, क्लस्टर या गाँव खोजें'],'Kisan khojein':['Search farmer','किसान खोजें'],'Kisan ka naam ya ID khojein':['Search farmer name or ID','किसान का नाम या ID खोजें'],'Patch':['Patch','पैच'],'Mera khata':['My account','मेरा खाता']};
const PA=[
[/^, (.+)$/,', {1}',', {1}'],[/^(Kal|Aaj|Parson)? ?\(?(\d+ \w{3})\)? ki report aa gayi\.$/,(m,a,b)=>`Report for ${tx(b)} is in.`,(m,a,b)=>`${a?tx(a)+' ('+tx(b)+')':tx(b)} की रिपोर्ट आ गई।`],
[/^(Kal|Aaj|Parson)? ?\(?(\d+ \w{3})\)? ki report nahi aayi\.$/,(m,a,b)=>`No report for ${tx(b)}.`,(m,a,b)=>`${a?tx(a)+' ('+tx(b)+')':tx(b)} की रिपोर्ट नहीं आई।`],
[/^Patch (.+): (Kal|Aaj|Parson)? ?\(?(\d+ \w{3})\)? ki report nahi aayi\.$/,(m,p,a,b)=>`Patch ${p}: no report for ${tx(b)}.`,(m,p,a,b)=>`पैच ${p}: ${a?tx(a)+' ('+tx(b)+')':tx(b)} की रिपोर्ट नहीं आई।`],
[/^(Kal|Aaj|Parson)? ?\(?(\d+ \w{3})\)? ki report: (\d+) me se (\d+) patch ki aayi$/,(m,a,b,n,y)=>`${tx(b)}: ${y} of ${n} patches reported`,(m,a,b,n,y)=>`${a?tx(a)+' ('+tx(b)+')':tx(b)} की रिपोर्ट: ${n} में से ${y} पैच की आई`],
[/^Hara ya peela nishaan: (?:(Kal|Aaj|Parson) )?\(?(\d+ \w{3})\)? ki report\.$/,(m,a,b)=>`Green or yellow mark: report for ${tx(b)}.`,(m,a,b)=>`हरा या पीला निशान: ${a?tx(a)+' ('+tx(b)+')':tx(b)} की रिपोर्ट।`],
[/^Deri wale kaam \((\d+)\)$/,'Late tasks ($1)','देरी वाले काम ($1)'],[/^(\d+ \w{3}(?: \d{4})?) tak$/,'by {1}','{1} तक'],[/^Aur dikhayein \((\d+)\)$/,'Show more ($1)','और दिखाएँ ($1)'],
[/^(\d+) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/,'$1 $2',(m,a,b)=>a+' '+MON[b]],[/^(\d+) (\w{3}), ([\d:]+)$/,'$1 $2, $3',(m,a,b,c)=>a+' '+MON[b]+', '+c],[/^Data ka samay: (\d+) (\w{3}), (.+)$/,'Data as of $1 $2, $3',(m,a,b,c)=>`डेटा का समय: ${a} ${MON[b]}, ${c}`],
[/^Patch ([A-Z]\w*(?:(?:, | \+ )\w+)+)$/,'Patches $1','पैच $1'],[/^([\d,]+) litre$/,'$1 litres','$1 लीटर'],[/^Sheet me likha kul jod (₹[\d,]+) hai\. Upar har entry ka asli jod hai\.$/,'The sheet’s own total says $1. The figure above is the sum of all entries.','शीट में लिखा कुल जोड़ $1 है। ऊपर हर एंट्री का असली जोड़ है।'],
[/^Lage ([\d,]+)$/,'Planted $1','लगे $1'],[/^mare ([\d,]+)$/,'dead $1','मरे $1'],[/^abhi ([\d,]+)$/,'now $1','अभी $1'],[/^Kist (\d+)$/,'Instalment $1','किस्त $1'],[/^Diya (₹[\d,]+)$/,'Given $1','दिया $1'],[/^[Ww]apas (₹[\d,]+)$/,'returned $1','वापस $1'],
[/^(\d+) saal$/,(m,a)=>a+(a=='1'?' year':' years'),'$1 साल'],[/^(\d+) report$/,(m,a)=>a+(a=='1'?' report':' reports'),'$1 रिपोर्ट'],[/^(₹[\d,]+) \/ parivar$/,'$1 / household','$1 / परिवार'],[/^(₹[\d.,]+) \/ kilo$/,'$1 / kg','$1 / किलो'],[/^(₹[\d.,]+) crore$/,'$1 crore','$1 करोड़'],
[/^(₹[\d,]+) ka alag byora sheet me nahi hai\.$/,'The sheet has no breakup for $1.','$1 का अलग ब्योरा शीट में नहीं है।'],[/^Alag entry ka jod (₹[\d,]+) hai, sheet ke jod se zyada\.$/,'The entries add up to $1, more than the sheet’s total.','अलग एंट्री का जोड़ $1 है, शीट के जोड़ से ज़्यादा।'],[/^([\d+-]+) acre$/,'$1 acres','$1 एकड़'],[/^Shuruaat (\d+)$/,'Started $1','शुरुआत $1']];

const DI0={
"Phone par Livelihood app aisa dikhega": [
"How the Livelihood app will look on a phone",
"फ़ोन पर Livelihood ऐप ऐसा दिखेगा"
],
"Neeche se chuniye ki kaun khol raha hai, phir phone me button dabakar dekhiye. Roz ke kaam neeche ke button me hain, baaki sab hisse \"Sab\" button me.": [
"Choose who is opening the app, then tap around inside the phone. Daily work is in the bottom buttons, everything else is under \"All\".",
"नीचे से चुनिए कि कौन खोल रहा है, फिर फ़ोन में बटन दबाकर देखिए। रोज़ के काम नीचे के बटन में हैं, बाकी सब हिस्से \"सब\" बटन में।"
],
"Patch captain": [
"Patch captain",
"पैच कैप्टन"
],
"Cluster incharge": [
"Cluster incharge",
"क्लस्टर इंचार्ज"
],
"JPC, APC, manager, COO": [
"JPC, APC, manager, COO",
"JPC, APC, मैनेजर, COO"
],
"Aap (Rajesh)": [
"You (Rajesh)",
"आप (Rajesh)"
],
"Apne patch ka sab kuch, NBL, Per-plant cost aur Outreach chhodkar": [
"Everything for their own patches, except NBL, Per-plant cost and Outreach",
"अपने पैच का सब कुछ, NBL, प्रति पौधा लागत और आउटरीच छोड़कर"
],
"Sabhi cluster, sabhi hisse": [
"All clusters, all sections",
"सभी क्लस्टर, सभी हिस्से"
],
"Manager wala sab, aur \"Kaun kab aaya\"": [
"Everything a manager sees, plus \"Login record\"",
"मैनेजर वाला सब, और \"कौन कब आया\""
],
"Yeh namoona hai: naam, ginti aur report naqli hain, kuch save nahi hota.": [
"This is a sample: names, numbers and reports are made up, and nothing is saved.",
"यह नमूना है: नाम, गिनती और रिपोर्ट नकली हैं, कुछ सेव नहीं होता।"
],
"Mere patch": [
"My patches",
"मेरे पैच"
],
"‹ Mere patch": [
"‹ My patches",
"‹ मेरे पैच"
],
"‹ Sabhi patch": [
"‹ All patches",
"‹ सभी पैच"
],
"‹ Wapas": [
"‹ Back",
"‹ वापस"
],
"‹ Sab hisse": [
"‹ All sections",
"‹ सब हिस्से"
],
"Baaki": [
"Pending",
"बाकी"
],
"Mere kaam": [
"My tasks",
"मेरे काम"
],
"Aam ke paudhon me thala banana": [
"Make basins around mango plants",
"आम के पौधों में थाला बनाना"
],
"Jeevamrit dalna": [
"Apply jeevamrit",
"जीवामृत डालना"
],
"Drip pipe ki jaanch": [
"Check drip pipes",
"ड्रिप पाइप की जाँच"
],
"Baans ki katai chhantai": [
"Bamboo pruning",
"बांस की कटाई-छँटाई"
],
"Talab ki lining": [
"Pond lining",
"तालाब की लाइनिंग"
],
"Fencing ki marammat": [
"Fence repair",
"फ़ेंसिंग की मरम्मत"
],
"Samay hai": [
"On time",
"समय है"
],
"Aaj": [
"Today",
"आज"
],
"Kal": [
"Yesterday",
"कल"
],
"Report": [
"Report",
"रिपोर्ट"
],
"Mera patch": [
"My patch",
"मेरा पैच"
],
"Map": [
"Map",
"मैप"
],
"Sab": [
"All",
"सब"
],
"Ginti": [
"Numbers",
"गिनती"
],
"Patch": [
"Patch",
"पैच"
],
"Mera khata": [
"My account",
"मेरा खाता"
],
"Mukhya button": [
"Main buttons",
"मुख्य बटन"
],
"Aaj ki report": [
"Today’s report",
"आज की रिपोर्ट"
],
"Theek hai": [
"Approve",
"ठीक है"
],
"Namoona photo": [
"Sample photo",
"नमूना फ़ोटो"
],
"Layer aur 3D": [
"Layers and 3D",
"लेयर और 3D"
],
"Hara: aaj ki report aa gayi. Peela: baaki. Patch par dabayein.": [
"Green: today’s report is in. Yellow: pending. Tap a patch.",
"हरा: आज की रिपोर्ट आ गई। पीला: बाकी। पैच पर दबाएँ।"
],
"Patch ka naksha": [
"Patch map",
"पैच का नक्शा"
],
"Sab hisse": [
"All sections",
"सब हिस्से"
],
"Dashboard": [
"Dashboard",
"डैशबोर्ड"
],
"Poora saar ek jagah": [
"Full summary in one place",
"पूरा सार एक जगह"
],
"Shikra tasks": [
"Shikra tasks",
"Shikra के काम"
],
"Kaam, target aur deri": [
"Tasks, targets and delays",
"काम, लक्ष्य और देरी"
],
"Monthly report": [
"Monthly report",
"मासिक रिपोर्ट"
],
"Donor ko bhejne wali report": [
"Report to send to the donor",
"डोनर को भेजने वाली रिपोर्ट"
],
"Patch-wise shaam ki report": [
"Evening reports by patch",
"पैच-वार शाम की रिपोर्ट"
],
"Income": [
"Income",
"आय"
],
"Bhasha badal gayi.": [
"Language changed.",
"भाषा बदल गई।"
],
"Kisano ki aay": [
"Farmers’ income",
"किसानों की आय"
],
"Expenses": [
"Expenses",
"खर्च"
],
"Patch ka kharch": [
"Spending on patches",
"पैच का खर्च"
],
"Beneficiaries": [
"Beneficiaries",
"लाभार्थी"
],
"Kisan parivar aur sadasya": [
"Farmer households and members",
"किसान परिवार और सदस्य"
],
"Patch sheet": [
"Patch sheet",
"पैच शीट"
],
"Patch ki Google Sheet ke tab": [
"Tabs of the patch’s Google Sheet",
"पैच की Google Sheet के टैब"
],
"Kisano ko diya aur wapas aaya": [
"Given to and returned by farmers",
"किसानों को दिया और वापस आया"
],
"Outreach": [
"Outreach",
"आउटरीच"
],
"Nayi zameen aur kisan": [
"New land and farmers",
"नई ज़मीन और किसान"
],
"NBL Planning": [
"NBL Planning",
"NBL योजना"
],
"Patch ki yojna aur break-even": [
"Patch plan and break-even",
"पैच की योजना और ब्रेक-ईवन"
],
"Per-plant cost": [
"Per-plant cost",
"प्रति पौधा लागत"
],
"Ek paudhe ka kharch": [
"Cost of one plant",
"एक पौधे का खर्च"
],
"Logout": [
"Log out",
"लॉग आउट"
],
"Band karein": [
"Close",
"बंद करें"
],
"Jaankari": [
"Information",
"जानकारी"
],
"Bhasha": [
"Language",
"भाषा"
],
"Bhasha badlein": [
"Change language",
"भाषा बदलें"
],
"Report aa gayi": [
"Report in",
"रिपोर्ट आ गई"
],
"Aa gayi": [
"In",
"आ गई"
],
"Acre": [
"Acres",
"एकड़"
],
"Kisan parivar": [
"Farmer households",
"किसान परिवार"
],
"Paudhe lage": [
"Plants planted",
"पौधे लगे"
],
"Zinda paudhe": [
"Plants alive",
"ज़िंदा पौधे"
],
"Paudhon ka mishran": [
"Plant mix",
"पौधों का मिश्रण"
],
"Aam": [
"Mango",
"आम"
],
"Baans": [
"Bamboo",
"बांस"
],
"Desi": [
"Native",
"देसी"
],
"Kisan-wise": [
"By farmer",
"किसान-वार"
],
"Paudhe": [
"Plants",
"पौधे"
],
"Aay": [
"Income",
"आय"
],
"Kharch": [
"Expense",
"खर्च"
],
"Poora wapas": [
"Fully returned",
"पूरा वापस"
],
"Saar": [
"Summary",
"सार"
],
"Parivar": [
"Household",
"परिवार"
],
"Zameen": [
"Land",
"ज़मीन"
],
"Zinda": [
"Alive",
"ज़िंदा"
],
"Ab tak ki aay": [
"Income so far",
"अब तक की आय"
],
"Kul kharch": [
"Total expense",
"कुल खर्च"
],
"RG baaki": [
"RG outstanding",
"RG बकाया"
],
"Plantation": [
"Plantation",
"पौधारोपण"
],
"Plantations": [
"Plantations",
"पौधारोपण"
],
"Antraphsal": [
"Intercrop",
"अंतरफसल"
],
"Intercropping": [
"Intercropping",
"अंतरफसल"
],
"Total Income": [
"Total Income",
"कुल आय"
],
"Kodo": [
"Kodo millet",
"कोदो"
],
"Arhar": [
"Pigeon pea",
"अरहर"
],
"Sarkari yojna": [
"Government schemes",
"सरकारी योजना"
],
"Pashupalan": [
"Livestock",
"पशुपालन"
],
"Material / assets": [
"Material / assets",
"सामग्री / संपत्ति"
],
"Consumables": [
"Consumables",
"खपत सामग्री"
],
"Operations": [
"Operations",
"संचालन"
],
"RG diya": [
"RG given",
"RG दिया"
],
"RG wapas": [
"RG returned",
"RG वापस"
],
"Bakaya": [
"Outstanding",
"बकाया राशि"
],
"EFF ID": [
"EFF ID",
"EFF ID"
],
"Sadasya": [
"Members",
"सदस्य"
],
"Mukhya pesha": [
"Main occupation",
"मुख्य पेशा"
],
"Kheti": [
"Farming",
"खेती"
],
"Map par kya dikhe": [
"What to show on the map",
"मैप पर क्या दिखे"
],
"Drone photo": [
"Drone photo",
"ड्रोन फ़ोटो"
],
"Har paudha": [
"Every plant",
"हर पौधा"
],
"Kisan ke plot": [
"Farmer plots",
"किसान के प्लॉट"
],
"Patch ki seema": [
"Patch boundary",
"पैच की सीमा"
],
"Talab": [
"Pond",
"तालाब"
],
"3D view kholein": [
"Open 3D view",
"3D व्यू खोलें"
],
"Patch kholein": [
"Open patch",
"पैच खोलें"
],
"Chunav badlein": [
"Change filters",
"चुनाव बदलें"
],
"Acre zameen": [
"Acres of land",
"एकड़ ज़मीन"
],
"Labharthi": [
"Beneficiaries",
"लाभार्थी"
],
"Kul paudhe": [
"Total plants",
"कुल पौधे"
],
"Aay aur kharch": [
"Income and expense",
"आय और खर्च"
],
"Bani sampatti": [
"Assets created",
"बनी संपत्ति"
],
"Har ₹100 kharch par aay + sampatti": [
"Income + assets per ₹100 spent",
"हर ₹100 खर्च पर आय + संपत्ति"
],
"Assets": [
"Assets",
"संपत्ति"
],
"Kuaan": [
"Well",
"कुआँ"
],
"Borewell": [
"Borewell",
"बोरवेल"
],
"Drip set": [
"Drip set",
"ड्रिप सेट"
],
"Solar pump": [
"Solar pump",
"सोलर पंप"
],
"Vermi bed": [
"Vermi bed",
"वर्मी बेड"
],
"Cluster-wise zameen": [
"Land by cluster",
"क्लस्टर-वार ज़मीन"
],
"Sabse bade patch": [
"Largest patches",
"सबसे बड़े पैच"
],
"Sabhi": [
"All",
"सभी"
],
"Chalu": [
"Running",
"चालू"
],
"Deri": [
"Late",
"देरी"
],
"Poora": [
"Done",
"पूरा"
],
"Is chunav me koi kaam nahi.": [
"No tasks for this choice.",
"इस चुनाव में कोई काम नहीं।"
],
"December 2026": [
"December 2026",
"दिसंबर 2026"
],
"Mahine ki jhalak": [
"Month at a glance",
"महीने की झलक"
],
"Patch se report": [
"Patches reporting",
"पैच से रिपोर्ट"
],
"Kisano se mulakat": [
"Farmer meetings",
"किसानों से मुलाकात"
],
"Alag kaam": [
"Different activities",
"अलग काम"
],
"Target poore": [
"Targets met",
"लक्ष्य पूरे"
],
"Dikkatein": [
"Challenges",
"दिक्कतें"
],
"Key indicators": [
"Key indicators",
"मुख्य सूचक"
],
"Thala banana": [
"Making basins",
"थाला बनाना"
],
"Jeevamrit": [
"Jeevamrit",
"जीवामृत"
],
"Sinchai": [
"Irrigation",
"सिंचाई"
],
"Mahine ke kaam": [
"Work this month",
"महीने के काम"
],
"Mitti aur khaad": [
"Soil and manure",
"मिट्टी और खाद"
],
"Thala, jeevamrit, ghaas safai": [
"Basins, jeevamrit, weeding",
"थाला, जीवामृत, घास सफ़ाई"
],
"Paani": [
"Water",
"पानी"
],
"Drip jaanch, talab ki safai": [
"Drip check, pond cleaning",
"ड्रिप जाँच, तालाब की सफ़ाई"
],
"Training": [
"Training",
"प्रशिक्षण"
],
"Kisano ke saath baithak": [
"Meeting with farmers",
"किसानों के साथ बैठक"
],
"Dikkat aur agla plan": [
"Challenges and next plan",
"दिक्कत और अगला प्लान"
],
"Drip pipe kai jagah kata": [
"Drip pipe cut in several places",
"ड्रिप पाइप कई जगह कटा"
],
"Agla kadam: pipe badalna": [
"Next step: replace the pipe",
"अगला कदम: पाइप बदलना"
],
"Photo": [
"Photos",
"फ़ोटो"
],
"Word": [
"Word",
"Word"
],
"PDF": [
"PDF",
"PDF"
],
"Report me nahi aaya: fencing, keet niyantran": [
"Not in the report: fencing, pest control",
"रिपोर्ट में नहीं आया: फ़ेंसिंग, कीट नियंत्रण"
],
"Manager feedback": [
"Manager feedback",
"मैनेजर फ़ीडबैक"
],
"Photo saaf nahi hai": [
"Photo is not clear",
"फ़ोटो साफ़ नहीं है"
],
"Patch ki photo dobara bhejein": [
"Send the patch photo again",
"पैच की फ़ोटो दोबारा भेजें"
],
"Khula": [
"Open",
"खुला"
],
"Kisano ki kul aay, shuruaat se ab tak": [
"Farmers’ total income since the start",
"किसानों की कुल आय, शुरुआत से अब तक"
],
"Kul kharch, shuruaat se ab tak": [
"Total expense since the start",
"कुल खर्च, शुरुआत से अब तक"
],
"Prati parivar": [
"Per household",
"प्रति परिवार"
],
"Prati acre": [
"Per acre",
"प्रति एकड़"
],
"Aay shuru hui": [
"Started earning",
"आय शुरू हुई"
],
"Aay + sampatti": [
"Income + assets",
"आय + संपत्ति"
],
"Aay ke srot": [
"Income sources",
"आय के स्रोत"
],
"Sarkari yojna ka byora": [
"Government scheme detail",
"सरकारी योजना का ब्योरा"
],
"MNREGA": [
"MNREGA",
"मनरेगा"
],
"Horticulture": [
"Horticulture",
"बागवानी"
],
"SBM": [
"SBM",
"SBM"
],
"Patch-wise aay": [
"Income by patch",
"पैच-वार आय"
],
"Kisan-wise aay": [
"Income by farmer",
"किसान-वार आय"
],
"Kisan-wise kharch": [
"Expense by farmer",
"किसान-वार खर्च"
],
"Kisan-wise RG": [
"RG by farmer",
"किसान-वार RG"
],
"Kisan-wise paudhe": [
"Plants by farmer",
"किसान-वार पौधे"
],
"Baseline ke mukable": [
"Compared with baseline",
"बेसलाइन के मुकाबले"
],
"Pehle": [
"Before",
"पहले"
],
"Ab": [
"Now",
"अब"
],
"Kharch ke prakar": [
"Types of expense",
"खर्च के प्रकार"
],
"Patch-wise kharch": [
"Expense by patch",
"पैच-वार खर्च"
],
"Saari entries": [
"All entries",
"सारी एंट्री"
],
"Drip pipe": [
"Drip pipe",
"ड्रिप पाइप"
],
"Vermi khaad": [
"Vermicompost",
"वर्मी खाद"
],
"Gaddhe ki mazdoori": [
"Pit digging labour",
"गड्ढे की मज़दूरी"
],
"Material": [
"Material",
"सामग्री"
],
"Shiksha": [
"Education",
"शिक्षा"
],
"Primary": [
"Primary",
"प्राथमिक"
],
"Middle": [
"Middle",
"माध्यमिक"
],
"Nirakshar": [
"Not literate",
"निरक्षर"
],
"10vi ya upar": [
"Class 10 or above",
"10वीं या ऊपर"
],
"Pesha": [
"Occupation",
"पेशा"
],
"Padhai": [
"Studying",
"पढ़ाई"
],
"Mazdoori": [
"Labour",
"मज़दूरी"
],
"Sabhi saal": [
"All years",
"सभी साल"
],
"Wapsi": [
"Recovery",
"वापसी"
],
"Patch-wise bakaya": [
"Outstanding by patch",
"पैच-वार बकाया राशि"
],
"Kaam ke hisaab se": [
"By activity",
"काम के हिसाब से"
],
"Drip": [
"Drip",
"ड्रिप"
],
"Pashu": [
"Livestock",
"पशु"
],
"Beej aur khaad": [
"Seeds and manure",
"बीज और खाद"
],
"Wapsi ki entries": [
"Repayment entries",
"वापसी की एंट्री"
],
"In patch ki report baaki hai": [
"Reports pending from these patches",
"इन पैच की रिपोर्ट बाकी है"
],
"Deri wale kaam": [
"Late tasks",
"देरी वाले काम"
],
"Wapas": [
"Sent back",
"वापस"
],
"Patch khojein": [
"Search patches",
"पैच खोजें"
],
"Patch, cluster ya captain khojein": [
"Search patch, cluster or captain",
"पैच, क्लस्टर या कैप्टन खोजें"
],
"Poora app kholein": [
"Open full app",
"पूरा ऐप खोलें"
],
"Is naam ka koi patch nahi mila.": [
"No patch found with this name.",
"इस नाम का कोई पैच नहीं मिला।"
],
"Cluster ke hisaab se": [
"By cluster",
"क्लस्टर के हिसाब से"
],
"Sabki aa gayi": [
"All in",
"सबकी आ गई"
],
"Mukhya ginti": [
"Key numbers",
"मुख्य गिनती"
],
"Shuruaat se ab tak ka saar. Data: Patch report sheet.": [
"Summary since the start. Data: Patch report sheet.",
"शुरुआत से अब तक का सार। डेटा: Patch report शीट।"
],
"Patch me bane paani ke dhaanche aur vermi bed. Data: Patch report sheet.": [
"Water structures and vermi beds built in the patches. Data: Patch report sheet.",
"पैच में बने पानी के ढाँचे और वर्मी बेड। डेटा: Patch report शीट।"
],
"Har cluster me kitna acre.": [
"Acres in each cluster.",
"हर क्लस्टर में कितने एकड़।"
],
"Acre ke hisaab se.": [
"By acres.",
"एकड़ के हिसाब से।"
],
"Kya dekhna hai": [
"What to show",
"क्या देखना है"
],
"Cluster": [
"Cluster",
"क्लस्टर"
],
"Sabhi cluster": [
"All clusters",
"सभी क्लस्टर"
],
"Sabhi patch": [
"All patches",
"सभी पैच"
],
"Donor": [
"Donor",
"डोनर"
],
"Sabhi donor": [
"All donors",
"सभी डोनर"
],
"Donor A": [
"Donor A",
"डोनर A"
],
"Donor B": [
"Donor B",
"डोनर B"
],
"Shuruaat ka saal": [
"Start year",
"शुरुआत का साल"
],
"Samay": [
"Period",
"समय"
],
"Is hafte": [
"This week",
"इस हफ़्ते"
],
"Is mahine": [
"This month",
"इस महीने"
],
"Pichhla mahina": [
"Last month",
"पिछला महीना"
],
"Is saal": [
"This year",
"इस साल"
],
"Preview me cluster aur patch badalne se ginti badlegi. Donor, saal aur samay asli app me chalenge.": [
"In this preview, changing cluster or patch changes the numbers. Donor, year and period will work in the real app.",
"प्रीव्यू में क्लस्टर और पैच बदलने से गिनती बदलेगी। डोनर, साल और समय असली ऐप में चलेंगे।"
],
"Upar ke 6 aankde.": [
"The 6 headline numbers.",
"ऊपर के 6 आँकड़े।"
],
"Shikra ke target aur kitna hua.": [
"Shikra targets and how much is done.",
"Shikra के लक्ष्य और कितना हुआ।"
],
"Shaam ki report se, vishay ke hisaab se.": [
"From evening reports, by theme.",
"शाम की रिपोर्ट से, विषय के हिसाब से।"
],
"Report me likhi dikkatein.": [
"Challenges written in the reports.",
"रिपोर्ट में लिखी दिक्कतें।"
],
"Donor ke photo folder se chuni hui.": [
"Chosen from the donor’s photo folder.",
"डोनर के फ़ोटो फ़ोल्डर से चुनी हुई।"
],
"Aaj ki report abhi nahi aayi.": [
"Today’s report has not come yet.",
"आज की रिपोर्ट अभी नहीं आई।"
],
"Manager ke diye mudde aur unka status.": [
"Issues raised by managers and their status.",
"मैनेजर के दिए मुद्दे और उनका स्टेटस।"
],
"Kisan ki list ke liye patch chunein:": [
"Choose a patch to see its farmers:",
"किसान की सूची के लिए पैच चुनें:"
],
"Aay kahan se aayi. Data: Patch report sheet.": [
"Where the income came from. Data: Patch report sheet.",
"आय कहाँ से आई। डेटा: Patch report शीट।"
],
"Yojna-wise.": [
"By scheme.",
"योजना-वार।"
],
"Har patch ki aay.": [
"Income of each patch.",
"हर पैच की आय।"
],
"Har kisan alag. Naam dabane par uska poora hisaab khulta hai.": [
"Each farmer separately. Tap a name to open their full account.",
"हर किसान अलग। नाम दबाने पर उसका पूरा हिसाब खुलता है।"
],
"Shuru se pehle ki saalana aay se tulna.": [
"Compared with yearly income before the project.",
"शुरू से पहले की सालाना आय से तुलना।"
],
"Material wo jo bachta hai, consumables khaad beej, operations mazdoori.": [
"Material is what lasts, consumables are manure and seeds, operations is labour.",
"सामग्री वह जो बचती है, खपत सामग्री खाद-बीज, संचालन मज़दूरी।"
],
"Har patch ka kharch aur prati acre.": [
"Each patch’s expense, and per acre.",
"हर पैच का खर्च और प्रति एकड़।"
],
"Har kharch alag line me.": [
"Every expense on its own line.",
"हर खर्च अलग लाइन में।"
],
"Sadasya ki padhai ka star.": [
"Education level of members.",
"सदस्यों की पढ़ाई का स्तर।"
],
"Sadasya ka mukhya pesha.": [
"Main occupation of members.",
"सदस्यों का मुख्य पेशा।"
],
"Gaon me sampark": [
"Villages contacted",
"गाँव में संपर्क"
],
"Zameen ki baat": [
"Land discussed",
"ज़मीन की बात"
],
"Update": [
"Updates",
"अपडेट"
],
"Naye kisan": [
"New farmers",
"नए किसान"
],
"Taaza update": [
"Latest updates",
"ताज़ा अपडेट"
],
"Naya gaon, pehli baithak": [
"New village, first meeting",
"नया गाँव, पहली बैठक"
],
"12 kisan aaye, 8 acre ki baat": [
"12 farmers came, 8 acres discussed",
"12 किसान आए, 8 एकड़ की बात"
],
"Zameen dekhi": [
"Land visited",
"ज़मीन देखी"
],
"3 kisan, 5 acre": [
"3 farmers, 5 acres",
"3 किसान, 5 एकड़"
],
"Outreach team ki report.": [
"Reports from the outreach team.",
"आउटरीच टीम की रिपोर्ट।"
],
"RG fund ka khata": [
"RG fund account",
"RG फ़ंड का खाता"
],
"Shuru ka balance": [
"Opening balance",
"शुरू का बैलेंस"
],
"Paisa aaya": [
"Money received",
"पैसा आया"
],
"Kisano ko diya": [
"Paid to farmers",
"किसानों को दिया"
],
"Balance": [
"Balance",
"बैलेंस"
],
"Jis patch ka sabse zyada baaki hai.": [
"Patches with the most still due come first.",
"जिस पैच का सबसे ज़्यादा बाकी है।"
],
"RG kis kaam ke liye diya.": [
"What the RG was given for.",
"RG किस काम के लिए दिया।"
],
"Tareekh, kisan aur raashi.": [
"Date, farmer and amount.",
"तारीख, किसान और राशि।"
],
"Saal-wise balance. Captain ko nahi dikhta.": [
"Balance by year. Captains cannot see this.",
"साल-वार बैलेंस। कैप्टन को नहीं दिखता।"
],
"Kisan ko diya, wapas aur bakaya.": [
"Given to the farmer, returned and outstanding.",
"किसान को दिया, वापस और बकाया राशि।"
],
"Patch sheet ke Plantations tab se.": [
"From the Plantations tab of the patch sheet.",
"पैच शीट के Plantations टैब से।"
],
"Patch sheet ke Intercropping tab se.": [
"From the Intercropping tab of the patch sheet.",
"पैच शीट के Intercropping टैब से।"
],
"Patch sheet ke Total Income tab se, shuruaat se ab tak.": [
"From the Total Income tab of the patch sheet, since the start.",
"पैच शीट के Total Income टैब से, शुरुआत से अब तक।"
],
"Patch sheet ke Beneficiary Expenses tab se.": [
"From the Beneficiary Expenses tab of the patch sheet.",
"पैच शीट के Beneficiary Expenses टैब से।"
],
"Beneficiary details se.": [
"From Beneficiary details.",
"Beneficiary details से।"
],
"Namoona patch, 4 kisan, 6 acre": [
"Sample patch, 4 farmers, 6 acres",
"नमूना पैच, 4 किसान, 6 एकड़"
],
"Break-even: 6 saal ke baad": [
"Break-even: after 6 years",
"ब्रेक-ईवन: 6 साल के बाद"
],
"Halaat badal kar dekhein": [
"Try different conditions",
"हालात बदलकर देखें"
],
"Aam halaat": [
"Normal conditions",
"सामान्य हालात"
],
"Baans ka bhaav aadha": [
"Bamboo price halved",
"बांस का भाव आधा"
],
"Fasal 2 saal der se": [
"Harvest 2 years late",
"फसल 2 साल देर से"
],
"Saal-wise hisaab": [
"Year-by-year account",
"साल-वार हिसाब"
],
"Step 1: Kisan": [
"Step 1: Farmer",
"चरण 1: किसान"
],
"Step 2: Patch": [
"Step 2: Patch",
"चरण 2: पैच"
],
"Kisan A": [
"Farmer A",
"किसान A"
],
"Kisan B": [
"Farmer B",
"किसान B"
],
"1.5 acre, aam + baans": [
"1.5 acres, mango + bamboo",
"1.5 एकड़, आम + बांस"
],
"2 acre, baans": [
"2 acres, bamboo",
"2 एकड़, बांस"
],
"Lock": [
"Locked",
"लॉक"
],
"EFF ka kharch": [
"EFF’s spending",
"EFF का खर्च"
],
"Kisan ki laagat": [
"Farmers’ own cost",
"किसान की लागत"
],
"Kisano ki kamai": [
"Farmers’ earnings",
"किसानों की कमाई"
],
"Kuch save nahi hota.": [
"Nothing is saved.",
"कुछ सेव नहीं होता।"
],
"Ab tak ki kamai minus ab tak ka kharch. Shunya se upar matlab break-even.": [
"Earnings so far minus spending so far. Above zero means break-even.",
"अब तक की कमाई में से अब तक का खर्च घटाकर। शून्य से ऊपर मतलब ब्रेक-ईवन।"
],
"Kisan ek scenario ke saath set aur lock hota hai.": [
"A farmer is set up with one scenario and locked.",
"किसान एक योजना के साथ सेट और लॉक होता है।"
],
"Lock kiye kisan patch me jode jaate hain.": [
"Locked farmers are added to a patch.",
"लॉक किए किसान पैच में जोड़े जाते हैं।"
],
"Result": [
"Result",
"नतीजा"
],
"Rates": [
"Rates",
"दरें"
],
"Hisaab lagayein": [
"Calculate",
"हिसाब लगाएँ"
],
"₹142 prati paudha": [
"₹142 per plant",
"₹142 प्रति पौधा"
],
"Aam, 1 acre, namoona rates par": [
"Mango, 1 acre, at sample rates",
"आम, 1 एकड़, नमूना दरों पर"
],
"Kharch kahan jaata hai": [
"Where the money goes",
"खर्च कहाँ जाता है"
],
"Ek paudhe ka kharch, hisse ke hisaab se.": [
"Cost of one plant, by part.",
"एक पौधे का खर्च, हिस्से के हिसाब से।"
],
"Paudha": [
"Plant",
"पौधा"
],
"Gaddha aur khaad": [
"Pit and manure",
"गड्ढा और खाद"
],
"Common rates": [
"Common rates",
"सामान्य दरें"
],
"Sab hisaab inhi rates par.": [
"All calculations use these rates.",
"सब हिसाब इन्हीं दरों पर।"
],
"Paudhe ka daam (₹)": [
"Price of a plant (₹)",
"पौधे का दाम (₹)"
],
"Mazdoori prati din (₹)": [
"Labour per day (₹)",
"मज़दूरी प्रति दिन (₹)"
],
"Khaad prati gaddha (₹)": [
"Manure per pit (₹)",
"खाद प्रति गड्ढा (₹)"
],
"Apna hisaab": [
"Your calculation",
"अपना हिसाब"
],
"Kitne paudhe": [
"How many plants",
"कितने पौधे"
],
"Paudhe likhein, kul kharch apne aap aayega.": [
"Enter plants and the total cost appears.",
"पौधे लिखें, कुल खर्च अपने आप आएगा।"
],
"Kaun kab aaya": [
"Login record",
"कौन कब आया"
],
"Asli app me PDF download hogi.": [
"In the real app this downloads a PDF.",
"असली ऐप में PDF डाउनलोड होगी।"
],
"Asli app me Word file download hogi.": [
"In the real app this downloads a Word file.",
"असली ऐप में Word फ़ाइल डाउनलोड होगी।"
],
"Asli app me yahan se computer wala poora app khulega.": [
"In the real app this opens the full computer version.",
"असली ऐप में यहाँ से कंप्यूटर वाला पूरा ऐप खुलेगा।"
],
"Asli app me yahan se logout hoga.": [
"In the real app this logs you out.",
"असली ऐप में यहाँ से लॉग आउट होगा।"
],
"Kisan": [
"Farmers",
"किसान"
],
"Mere kisan": [
"My farmers",
"मेरे किसान"
],
"Sabhi patch ki aaj ki report WhatsApp par aa gayi.": [
"Today’s reports for all patches have come on WhatsApp.",
"सभी पैच की आज की रिपोर्ट WhatsApp पर आ गई।"
],
"Apne cluster ka sab kuch, NBL, Per-plant cost aur Outreach chhodkar": [
"Everything for their own cluster, except NBL, Per-plant cost and Outreach",
"अपने क्लस्टर का सब कुछ, NBL, प्रति पौधा लागत और आउटरीच छोड़कर"
],
"Patch ka 3D namoona": [
"Sample 3D view of the patch",
"पैच का 3D नमूना"
],
"Narangi aam, hara baans, baingani desi, neela talab. Asli app me drone photo par yahi 3D khulega, jaise computer par khulta hai. Ungli se ghuma aur zoom kar sakte hain.": [
"Orange is mango, green is bamboo, purple is native, blue is the pond. The real app opens this 3D on the drone photo, as on the computer. Turn and zoom with your fingers.",
"नारंगी आम, हरा बांस, बैंगनी देसी, नीला तालाब। असली ऐप में ड्रोन फ़ोटो पर यही 3D खुलेगा, जैसे कंप्यूटर पर खुलता है। उँगली से घुमा और ज़ूम कर सकते हैं।"
],
"Chainlink fencing": [
"Chain-link fencing",
"चेनलिंक फ़ेंसिंग"
],
"Fencing": [
"Fencing",
"फ़ेंसिंग"
],
"Drip system ka saamaan": [
"Drip system material",
"ड्रिप सिस्टम का सामान"
],
"Fencing ke poles": [
"Fencing poles",
"फ़ेंसिंग के पोल"
],
"Talab aur lining": [
"Pond and lining",
"तालाब और लाइनिंग"
],
"Pashu shed": [
"Cattle shed",
"पशु शेड"
],
"Desi paudhe": [
"Native plants",
"देसी पौधे"
],
"Cattle proof gate": [
"Cattle-proof gate",
"कैटल प्रूफ़ गेट"
],
"Gobar khaad": [
"Cow-dung manure",
"गोबर खाद"
],
"Beej": [
"Seeds",
"बीज"
],
"Jeevamrit ka saamaan": [
"Jeevamrit ingredients",
"जीवामृत का सामान"
],
"Paudhe lagana": [
"Planting",
"पौधे लगाना"
],
"Ghaas safai": [
"Weeding",
"घास सफ़ाई"
],
"Dhulai aur bhaada": [
"Transport",
"ढुलाई और भाड़ा"
],
"MNREGA mazdoori": [
"MNREGA wages",
"मनरेगा मज़दूरी"
],
"Baans mission (SBM), pehli kist": [
"Bamboo mission (SBM), 1st instalment",
"बांस मिशन (SBM), पहली किस्त"
],
"Baans mission (SBM), doosri kist": [
"Bamboo mission (SBM), 2nd instalment",
"बांस मिशन (SBM), दूसरी किस्त"
],
"Horticulture, pehli kist": [
"Horticulture, 1st instalment",
"बागवानी, पहली किस्त"
],
"Haldi": [
"Turmeric",
"हल्दी"
],
"Bakri ki bikri": [
"Goat sales",
"बकरी की बिक्री"
],
"Doodh ki bikri": [
"Milk sales",
"दूध की बिक्री"
],
"Baans ki bikri": [
"Bamboo sales",
"बांस की बिक्री"
],
"Aam ki bikri": [
"Mango sales",
"आम की बिक्री"
],
"Aay kis kis se hui": [
"Where the income came from",
"आय किस-किस से हुई"
],
"Har srot ke neeche uski alag entry, matra ke saath. Data: Total Income aur Intercropping tab.": [
"Each source with its own entries and quantity. Data: Total Income and Intercropping tabs.",
"हर स्रोत के नीचे उसकी अलग एंट्री, मात्रा के साथ। डेटा: Total Income और Intercropping टैब।"
],
"Kharch kis kis me hua": [
"What the money was spent on",
"खर्च किस-किस में हुआ"
],
"Har cheez ka alag kharch. Kisan ka hissa uske acre ke hisaab se banta hai. Data: Beneficiary Expenses tab.": [
"Each item’s expense. A farmer’s share is worked out from their acres. Data: Beneficiary Expenses tab.",
"हर चीज़ का अलग खर्च। किसान का हिस्सा उसके एकड़ के हिसाब से बनता है। डेटा: Beneficiary Expenses टैब।"
],
"Sabse zyada kharch kis me": [
"Biggest expenses",
"सबसे ज़्यादा खर्च किस में"
],
"Sabse bade 5 kharch. Poori list Expenses me.": [
"The 5 biggest expenses. Full list under Expenses.",
"सबसे बड़े 5 खर्च। पूरी सूची \"खर्च\" में।"
],
"Sabse zyada aay kis se": [
"Biggest income sources",
"सबसे ज़्यादा आय किस से"
],
"Sabse badi 5 aay. Poori list Income me.": [
"The 5 biggest income sources. Full list under Income.",
"सबसे बड़ी 5 आय। पूरी सूची \"आय\" में।"
],
"Diye gaye RG ki entries": [
"RG given, entries",
"दिए गए RG की एंट्री"
],
"Kis kisan ko, kab aur kis kaam ke liye diya.": [
"Which farmer, when and for what.",
"किस किसान को, कब और किस काम के लिए दिया।"
],
"drip ke liye": [
"for drip",
"ड्रिप के लिए"
],
"beej ke liye": [
"for seeds",
"बीज के लिए"
],
"pashu ke liye": [
"for livestock",
"पशु के लिए"
],
"Motor aur bijli": [
"Motor and electricity",
"मोटर और बिजली"
],
"Baans aur aam ke paudhe": [
"Bamboo and mango plants",
"बांस और आम के पौधे"
],
"Paudhe ka daam": [
"Price of plant",
"पौधे का दाम"
],
"Amla (desi)": [
"Amla (native)",
"आँवला (देसी)"
],
"Jamun (desi)": [
"Jamun (native)",
"जामुन (देसी)"
],
"Kathal (desi)": [
"Jackfruit (native)",
"कटहल (देसी)"
],
"Har tarah ke paudhe: kitne lage, zinda aur mare. Data: Plantations tab.": [
"Every kind of plant: planted, alive and dead. Data: Plantations tab.",
"हर तरह के पौधे: कितने लगे, ज़िंदा और मरे। डेटा: Plantations टैब।"
],
"Fasal, upaj aur usse aay. Data: Intercropping tab.": [
"Crop, yield and income from it. Data: Intercropping tab.",
"फसल, उपज और उससे आय। डेटा: Intercropping टैब।"
],
"Shuruaat se ab tak": [
"Since the start",
"शुरुआत से अब तक"
],
"Kab aur kis liye diya": [
"When and for what it was given",
"कब और किस लिए दिया"
],
"Tareekh, kaam aur raashi.": [
"Date, purpose and amount.",
"तारीख, काम और राशि।"
],
"Kab kitna wapas aaya": [
"What was returned and when",
"कब कितना वापस आया"
],
"Tareekh aur raashi.": [
"Date and amount.",
"तारीख और राशि।"
],
"Pehli wapsi": [
"1st repayment",
"पहली वापसी"
],
"Doosri wapsi": [
"2nd repayment",
"दूसरी वापसी"
],
"Teesri wapsi": [
"3rd repayment",
"तीसरी वापसी"
],
"Ghar ke sadasya": [
"Family members",
"घर के सदस्य"
],
"Naam, rishta, umar, padhai aur kaam. Data: Beneficiary details.": [
"Name, relation, age, education and work. Data: Beneficiary details.",
"नाम, रिश्ता, उम्र, पढ़ाई और काम। डेटा: Beneficiary details।"
],
"Mukhiya": [
"Head of family",
"मुखिया"
],
"Jeevansathi": [
"Spouse",
"जीवनसाथी"
],
"Beta": [
"Son",
"बेटा"
],
"Beti": [
"Daughter",
"बेटी"
],
"Maa": [
"Mother",
"माँ"
]
};
const MON={Jan:'जन',Feb:'फ़र',Mar:'मार्च',Apr:'अप्रै',May:'मई',Jun:'जून',Jul:'जुला',Aug:'अग',Sep:'सित',Oct:'अक्टू',Nov:'नव',Dec:'दिस'},PT0=[
[/^(\d+) (\w{3}) (\d{4})$/,'$1 $2 $3',(m,a,b,c)=>a+' '+MON[b]+' '+c],
[/^(\d+ \w{3} \d{4}), (.+)$/,'{1}, {2}','{1}, {2}'],
[/^(\d+) saal, (.+), (.+)$/,'$1 years, {2}, {3}','$1 साल, {2}, {3}'],
[/^(\d+) din$/,'$1 days','$1 दिन'],[/^(\d+) litre$/,'$1 litres','$1 लीटर'],[/^(\d+) nag$/,'$1 poles','$1 नग'],[/^(\d+) kilo$/,'$1 kg','$1 किलो'],
[/^Lage ([\d,]+), zinda ([\d,]+), mare ([\d,]+)$/,'Planted $1, alive $2, dead $3','लगे $1, ज़िंदा $2, मरे $3'],
[/^(Material \/ assets|Consumables|Operations): (₹[\d,]+)$/,'{1}: $2','{1}: $2'],
[/^(\w+) ji$/,'$1','$1 जी'],
[/^(\w+) ji, (.+)$/,'$1, {2}','$1 जी, {2}'],
[/^Namaste (\w+) ji$/,'Hello $1','नमस्ते $1 जी'],
[/^Patch (.+) ki aaj ki report WhatsApp par abhi nahi aayi\.$/,'Today’s report for $1 has not come on WhatsApp yet.','पैच $1 की आज की रिपोर्ट WhatsApp पर अभी नहीं आई।'],
[/^3D view: (\w+)$/,'3D view: $1','3D व्यू: $1'],
[/^Aaj (\d+) me se (\d+) patch ki report aayi$/,'$2 of $1 patches have reported today','आज $1 में से $2 पैच की रिपोर्ट आई'],
[/^(.+), WhatsApp se aayi report$/,'{1}, reports from WhatsApp','{1}, WhatsApp से आई रिपोर्ट'],
[/^(\w+) cluster$/,'$1 cluster','$1 क्लस्टर'],
[/^Captain (\w+)\. Aaj ki report aa gayi\.$/,'Captain $1. Today’s report is in.','कैप्टन $1। आज की रिपोर्ट आ गई।'],
[/^Captain (\w+)\. Aaj ki report baaki hai\.$/,'Captain $1. Today’s report is pending.','कैप्टन $1। आज की रिपोर्ट बाकी है।'],
[/^Captain (\w+)$/,'Captain $1','कैप्टन $1'],
[/^(\d+) acre, (\d+) kisan parivar\. Aaj ki report (aa gayi|baaki hai)\.$/,(m,a,b,c)=>`${a} acres, ${b} farmer households. Today’s report is ${c=='aa gayi'?'in':'pending'}.`,(m,a,b,c)=>`${a} एकड़, ${b} किसान परिवार। आज की रिपोर्ट ${c=='aa gayi'?'आ गई':'बाकी है'}।`],
[/^(\d+) din deri$/,(m,a)=>`${a} days late`,'$1 दिन देरी'],
[/^(\w+), (\d+) Dec tak tha$/,'$1, was due $2 Dec','$1, $2 दिसंबर तक था'],
[/^(\w+), (\d+) Dec tak$/,'$1, due $2 Dec','$1, $2 दिसंबर तक'],
[/^(\w+), (\d+) Dec$/,'$1, $2 Dec','$1, $2 दिसंबर'],
[/^(\d+) Dec$/,'$1 Dec','$1 दिसंबर'],
[/^Thala banaya, jeevamrit dala, (\d+) kisan mile\.$/,'Made basins, applied jeevamrit, met $1 farmers.','थाला बनाया, जीवामृत डाला, $1 किसान मिले।'],
[/^(\d+) patch, chune donor aur samay ke hisaab se apne aap bani$/,'$1 patches, made automatically for the chosen donor and period','$1 पैच, चुने डोनर और समय के हिसाब से अपने आप बनी'],
[/^Patch (\w+)\. Doosra patch upar "Chunav badlein" se chunein\.$/,'Patch $1. Pick another patch with "Change filters" above.','पैच $1। दूसरा पैच ऊपर "चुनाव बदलें" से चुनें।'],
[/^Sheet ke (.+) tab ki rows, phone par card jaisi\.$/,'Rows of the sheet’s $1 tab, shown as cards on a phone.','शीट के $1 टैब की लाइनें, फ़ोन पर कार्ड जैसी।'],
[/^Patch (\w+), (\d+) \/ (\d+) hua$/,'Patch $1, $2 / $3 done','पैच $1, $2 / $3 हुआ'],
[/^Patch (\w+)$/,'Patch $1','पैच $1'],
[/^Baaki: (.+)$/,'Pending: $1','बाकी: $1'],
[/^Lage ([\d,]+), zinda ([\d,]+)$/,'Planted $1, alive $2','लगे $1, ज़िंदा $2'],
[/^(₹[\d,]+) baaki$/,'$1 due','$1 बाकी'],
[/^(₹[\d,]+) \/ acre$/,'$1 / acre','$1 / एकड़'],
[/^([\w-]+), patch (\w+), ([\d.]+) acre$/,'$1, patch $2, $3 acres','$1, पैच $2, $3 एकड़'],
[/^([\w-]+), ([\d.]+) acre$/,'$1, $2 acres','$1, $2 एकड़'],
[/^([\d.]+) acre, ([\d.]+) quintal$/,'$1 acres, $2 quintals','$1 एकड़, $2 क्विंटल'],
[/^([\d.]+) acre$/,(m,a)=>a+(+a==1?' acre':' acres'),'$1 एकड़'],
[/^([\d.]+) quintal$/,'$1 quintals','$1 क्विंटल'],
[/^(\d+) patch$/,'$1 patches','$1 पैच'],
[/^(₹[\d.,]+) lakh$/,'$1 lakh','$1 लाख'],
[/^([−+]₹[\d.]+) L$/,'$1 L','$1 लाख'],
[/^Break-even: saal (\d)$/,'Break-even: year $1','ब्रेक-ईवन: साल $1'],
[/^Saal (\d)$/,'Year $1','साल $1'],
[/^(Aaj|Kal) ([\d:]+) (am|pm)$/,'{1}, $2 $3',(m,a,b,c)=>`${a=='Aaj'?'आज':'कल'} ${c=='am'?'सुबह':'शाम'} ${b}`],
[/^(Aay|Kharch): (₹[\d,]+)$/,'{1}: $2','{1}: $2'],
[/^(.+): jaankari$/,'{1}: information','{1}: जानकारी'],
[/^(Material|Consumables|Operations), (\w+)$/,'{1}, $2','{1}, $2'],
[/^(.+), (Sabhi donor|Donor [AB]), (Sabhi saal|\d+), (.+)$/,'{1}, {2}, {3}, {4}','{1}, {2}, {3}, {4}']];
const DI=Object.assign({},DI0,DA),PT=PA.concat(PT0);
