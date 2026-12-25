import base64,re
import os
O=os.path.dirname(os.path.abspath(__file__))+'/'
s=open(O+'livelihood-report.html').read()
b64=lambda f:'data:image/png;base64,'+base64.b64encode(open(O+f,'rb').read()).decode()
s=s.replace('src="logo-dark.png"','src="'+b64('logo-dark.png')+'"').replace('src="logo-white.png"','src="'+b64('logo-white.png')+'"')
s=re.sub(r'<meta name="claude:[^>]*>\n?','',s)
title=re.search(r'<title>.*?</title>',s).group(0); s=s.replace(title,'')
shim='''<script>
window.onerror=function(m,src,l,c,e){try{var v=document.getElementById('view');v&&v.insertAdjacentHTML('afterbegin','<pre style="color:#b3362b;white-space:pre-wrap">JS error: '+m+' @ line '+l+':'+c+'</pre>')}catch(x){}};
window.IS_GAS=true;
const API="https://script.google.com/macros/s/AKfycbw_VGrkTUQ1nfjJMBo3VA7gM-xwd39XF5Y4JMSmsB57KRkAmPzlAH5hTSBU8a0y69fu/exec";
const LS="lpr-cache-v1";let C={};try{C=JSON.parse(localStorage.getItem(LS)||"{}")||{}}catch(e){C={}}
const hadCache=!!(C.docs&&C.docs["meta/info"]);
const one=p=>fetch(API+"?api=1&path="+encodeURIComponent(p)).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json()});
const FRESH=fetch(API+"?api=1&path=bundle").then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json()}).then(b=>{const docs=(b&&b.docs)||{};const before=JSON.stringify(C.docs||{});C={t:Date.now(),docs:Object.assign({},C.docs||{},docs)};try{localStorage.setItem(LS,JSON.stringify(C))}catch(e){try{localStorage.removeItem(LS)}catch(x){}}
  if(hadCache&&JSON.stringify(C.docs)!==before){const go=()=>window.__lprReload?window.__lprReload():setTimeout(go,300);go()}return docs}).catch(e=>null);
const wrapD=d=>d?{exists:true,data:()=>d}:{exists:false};
const _db={doc:p=>({get:async()=>{
  if(hadCache&&C.docs&&p in C.docs)return wrapD(C.docs[p]);
  const docs=await FRESH; if(docs&&p in docs)return wrapD(docs[p]);
  const d=await one(p); if(d){C.docs=C.docs||{};C.docs[p]=d;try{localStorage.setItem(LS,JSON.stringify(C))}catch(e){}} return wrapD(d)}})};
const _dl={save:async({filename,data})=>{const b=data instanceof Blob?data:new Blob([data],{type:/\\.pdf$/.test(filename)?"application/pdf":"application/msword"});const u=URL.createObjectURL(b);const a=document.createElement("a");a.href=u;a.download=filename;a.target="_blank";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),8000)}};
window.claude={use:async n=>n==="db"?_db:n==="downloads"?_dl:null};
</script>
<style>#m-ai,#m-sum-wrap{display:none!important}</style>
'''
s=s.replace('<script>\n{',shim+'<script>\n{',1)
s=s.replace('यह पेज claude.ai में साइन-इन करके खोलें, तभी डेटा दिखेगा।','डेटा लोड नहीं हुआ। पेज दोबारा खोलें।')
s=s.replace('डेटा नहीं आया। claude.ai में साइन-इन करके फिर खोलें।','डेटा आने में देर हो रही है… थोड़ी देर बाद पेज दोबारा खोलें।')
s=s.replace('डेटाबेस से जुड़ नहीं पाया। साइन-इन देखें और पेज फिर खोलें।','डेटा आने में देर हो रही है…')
s=s.replace('},15000);','},90000);')
s=s.replace('"Sheet से अपडेट: "+t.toLocaleString','"Sheet से live · खोला: "+t.toLocaleString')

import base64 as _b
m=re.search(r'<script>\n\{(.*)\n\}\n</script>',s,re.S)
code='{'+m.group(1)+'\n}'
enc=_b.b64encode(code.encode('utf-8')).decode()
loader='<script>\n(function(){var b="'+enc+'";var u=Uint8Array.from(atob(b),function(c){return c.charCodeAt(0)});var src=new TextDecoder("utf-8").decode(u);(0,eval)(src);})();\n</script>'
s=s[:m.start()]+loader+s[m.end():]

head='<!DOCTYPE html>\n<html lang="hi"><head><link rel="icon" href="data:,"><meta name="theme-color" content="#7cc242"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n'+title+'\n<style>html{box-sizing:border-box}body{margin:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>\n</head><body>\n'
open(O+'index.html','w').write(head+s+'\n</body></html>\n')
print('gas ok')
