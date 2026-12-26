/* Malaysian banks and wallets, and the reader that turns screenshot text into an entry. */
(g=>{
// id: [name, badge text, badge colour, text colour, words that identify it on screen]
const BANKS={
cash:['Cash','RM','#2A8A6B','#fff'],
maybank:['Maybank','M','#FFC83D','#1a1a1a',/maybank|\bmae\b|m2u/i],
cimb:['CIMB','CIMB','#C8102E','#fff',/cimb|octo\b/i],
pbb:['Public Bank','PB','#D0202E','#fff',/public\s*bank|\bpbe?\b|mypb/i],
rhb:['RHB Bank','RHB','#0067B1','#fff',/\brhb\b/i],
hlb:['Hong Leong Bank','HLB','#003B71','#fff',/hong\s*leong|\bhlb\b/i],
ambank:['AmBank','Am','#E4002B','#FFE14D',/am\s?bank|amonline/i],
uob:['UOB','UOB','#0B2E6F','#fff',/\buob\b/i],
ocbc:['OCBC','OCBC','#E1251B','#fff',/\bocbc\b/i],
hsbc:['HSBC','HSBC','#DB0011','#fff',/\bhsbc\b/i],
scb:['Standard Chartered','SC','#0473EA','#fff',/standard\s*chartered/i],
bimb:['Bank Islam','BI','#B5123B','#fff',/bank\s*islam|\bbimb\b/i],
rakyat:['Bank Rakyat','BR','#0054A6','#F9A01B',/bank\s*rakyat/i],
bmmb:['Bank Muamalat','BM','#5B2D82','#fff',/muamalat/i],
affin:['Affin Bank','AF','#0069B4','#fff',/\baffin/i],
alliance:['Alliance Bank','AB','#003DA5','#fff',/alliance\s*bank|allianceonline/i],
bsn:['BSN','BSN','#00A19C','#fff',/\bbsn\b|simpanan\s*nasional/i],
agro:['Agrobank','AG','#1E7B3A','#fff',/agro\s?bank/i],
mbsb:['MBSB Bank','MB','#D71920','#fff',/\bmbsb\b/i],
gx:['GXBank','GX','#5B2BE0','#fff',/gx\s?bank/i],
aeon:['AEON Bank','AE','#B60081','#fff',/aeon\s*bank/i],
boostb:['Boost Bank','BB','#E11F26','#fff',/boost\s*bank/i],
ryt:['Ryt Bank','RYT','#1B1BE3','#fff',/\bryt\b/i],
tng:["Touch 'n Go eWallet",'TNG','#005ABB','#FFE14D',/touch\s*.{0,2}n.{0,2}\s*go|\btng\b|go\+/i],
grab:['GrabPay','Grab','#00B14F','#fff',/grab\s?pay/i],
boost:['Boost','bst','#EE2E24','#fff',/\bboost\b(?!\s*bank)/i],
spay:['ShopeePay','SP','#EE4D2D','#fff',/(shopee\s?|\bs)pay(?!\s?later)/i],
spl:['SPayLater','SPL','#EE4D2D','#fff',/(shopee\s?|\bs\s?)pay\s?later/i],
bigpay:['BigPay','BIG','#1C9AD6','#fff',/big\s?pay/i],
setel:['Setel','ST','#00A19C','#fff',/\bsetel\b/i],
card:['Credit card','','#6B4638','#fff',/credit\s*card|\bvisa\b|mastercard/i],
epf:['KWSP / EPF','EPF','#203A7C','#fff'],asnb:['ASNB','ASNB','#C41230','#fff'],haji:['Tabung Haji','TH','#0F7A4A','#fff'],
ptptn:['PTPTN','PT','#0C4DA2','#fff'],loan:['Loan','','#4C7F88','#fff'],other:['Other','','#71564A','#fff']};

// Each bank's own iPhone app icon, loaded from Apple's App Store servers. No logo is stored here; the badge above shows if one cannot load.
const LOGOS={
maybank:'Purple211/v4/6e/33/43/6e3343d6-daaf-5249-6126-020a42915a86/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png',
cimb:'Purple211/v4/4c/bc/70/4cbc709c-ed69-9312-a9a1-585a754781f3/AppIcon-0-0-1x_U007ephone-0-11-0-85-220.png',
pbb:'Purple211/v4/03/ad/09/03ad09c6-b07b-1cd3-7c76-c422c8906397/AppIcon-0-1x_U007emarketing-0-11-0-85-220-0.png',
rhb:'Purple211/v4/ac/ba/34/acba34dc-1957-8948-b6c8-97b9360059c3/ProdIcon-0-0-1x_U007ephone-0-1-85-220.png',
hlb:'Purple211/v4/4c/76/75/4c7675cb-4ca7-74cc-a256-f5d113849109/AppIcon-0-0-1x_U007emarketing-0-11-0-sRGB-85-220.png',
ambank:'Purple221/v4/5a/03/2e/5a032e41-0d1e-1975-a702-67812b3bae3a/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png',
uob:'Purple221/v4/59/a0/e3/59a0e380-7269-f023-202b-c37055e2f9d7/AppIcon-0-0-1x_U007emarketing-0-4-0-85-220.png',
ocbc:'Purple221/v4/48/da/4c/48da4c48-9b95-e174-8b83-de5820ac2fa4/AppIconMY-0-0-1x_U007emarketing-0-11-0-sRGB-85-220.png',
hsbc:'Purple211/v4/ff/0b/e4/ff0be4b9-0864-c4a2-3db1-f67dbb6b0b1e/IconMY-0-0-1x_U007epad-0-1-0-85-220.png',
scb:'Purple221/v4/e9/d7/b1/e9d7b132-79a1-48ab-6526-73aa87e3c723/AppIcon-0-0-1x_U007emarketing-0-2-0-85-220.png',
bimb:'Purple221/v4/fb/49/13/fb4913b5-7fc1-933a-8c66-80017f939f34/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png',
rakyat:'Purple221/v4/11/2c/81/112c81f1-4f0a-a581-5e03-3a5e2d218396/AppIcon-0-0-1x_U007emarketing-0-10-0-0-0-85-220.png',
bmmb:'Purple211/v4/08/87/b9/0887b989-b2cb-c39a-f9ad-5063fe91edbe/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png',
affin:'Purple221/v4/49/02/da/4902da3c-2253-1a1d-ee66-c3c83bd265e4/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png',
alliance:'Purple211/v4/78/83/66/78836695-d44a-d4d9-b06e-d28a120add36/AppIcon-0-0-1x_U007emarketing-0-11-0-P3-0-0-85-220.png',
bsn:'Purple211/v4/56/4e/af/564eaf24-f368-8c79-cdf3-66c1acf56397/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png',
agro:'Purple211/v4/81/29/b3/8129b360-5a57-96d9-1176-0ebae644f178/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png',
mbsb:'Purple211/v4/26/76/16/2676162d-d1e9-f5b3-b1bb-0dffc482836b/AppIcon-0-0-1x_U007epad-0-9-0-0-85-220.png',
gx:'Purple221/v4/b7/34/40/b7344044-c9f8-782c-d518-f7bdec0e7a7f/AppIcon-0-0-1x_U007ephone-0-1-85-220.png',
aeon:'Purple221/v4/64/dd/ed/64dded3b-0811-d16b-05be-4ae292611bef/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png',
boostb:'Purple211/v4/6b/cf/1b/6bcf1be9-fae8-f147-02f9-1ab73fffd1af/AppIcon-End-Year-0-0-1x_U007ephone-0-1-0-85-220.png',
ryt:'Purple211/v4/1d/63/26/1d6326d0-544c-a8cd-8d11-9af2f958767e/ios-app-icon-0-0-1x_U007ephone-0-0-0-1-0-0-85-220.png',
tng:'Purple221/v4/d9/f4/2c/d9f42c26-452e-4ead-6fdf-0d47b030cd98/AppIcon-0-0-1x_U007ephone-0-6-0-85-220.png',
grab:'Purple211/v4/f7/10/09/f710097a-fc29-6e9e-c264-0db19fd3ffc5/GrabIcon-0-0-1x_U007emarketing-0-6-0-85-220.png',
boost:'Purple221/v4/56/03/c8/5603c850-0994-70ea-0ff9-290c1ed62148/AppIcon-0-0-1x_U007ephone-0-1-0-sRGB-85-220.png',
spay:'Purple211/v4/89/43/ac/8943ac14-e2ae-1e3e-3d71-4fe7066321d8/AppIcon-1x_U007ephone-0-1-0-85-220-0.png',
bigpay:'Purple221/v4/cd/25/74/cd25746c-a733-4bf1-66ad-a6ca3cef8c8c/AppIcon-0-0-1x_U007ephone-0-1-85-220.png',
spl:'Purple211/v4/78/15/4b/78154b29-fbf6-3592-f47e-4df4c60fc19e/AppIcon-0-0-1x_U007emarketing-0-6-0-0-85-220.png',
setel:'Purple211/v4/45/b6/eb/45b6eb1c-7c2a-44d5-4d31-b2add4ebab92/SetelAppIcon-xmas-0-0-1x_U007ephone-0-1-0-sRGB-85-220.png',
epf:'Purple221/v4/fd/42/bd/fd42bdd5-d726-1a43-25fa-a8952fc70eb6/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png',
asnb:'Purple211/v4/40/a9/f6/40a9f6bb-7184-606b-0e19-16fd2ec59a5f/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png',
haji:'Purple211/v4/bb/b9/7d/bbb97de4-2134-5a25-f1cf-ab0b79a1a865/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png',
ptptn:'Purple211/v4/a9/6b/25/a96b25a6-614b-c57f-abb4-3d2c7ac96740/AppIcon-0-0-1x_U007epad-0-1-85-220.png'};

const MON={jan:1,feb:2,mar:3,mac:3,apr:4,may:5,mei:5,jun:6,jul:7,aug:8,ogo:8,ogos:8,sep:9,oct:10,okt:10,nov:11,dec:12,dis:12};
const MN='(jan|feb|mac|mar|apr|may|mei|jun|jul|aug|ogos|ogo|sep|oct|okt|nov|dec|dis)[a-z]*\\.?';
const p2=n=>String(n).padStart(2,'0');
const GOOD=/amount|total|paid|payment|jumlah|bayar|transfer|spent|you sent|金[额額]|合[计計]|[总總][计計]|付款|支付/i;
const BAD=/balance|\bbaki\b|available|\bfees?\b|charge|cash\s?back|points?\b|reward|\bsaved?\b|discount|limit|tax\b|sst\b|rounding|余[额額]|餘額|手[续續][费費]/i;
const FROM=/\bfrom\b|pay(ment)?\s*(method|with|using|via)|paid\s*(with|from|using|via)|source|debit|\bdari(pada)?\b|付款方式|支付方式|付款[账帳][户戶]/i;
const TO=/^to\b|\bto\s*:|recipient|beneficiary|receiv(er|ing)|kepada|penerima|收款/i;
const MER=/^(?:merchant(?: name)?|paid to|pay(?:ment)? to|recipient(?:'s)?(?: name)?|beneficiary(?: name)?|transfer(?:red)? to|receiver(?: name)?|store|to|kepada|penerima|nama penerima|商家|商[户戶]|收款(?:方|人))(?![a-z])\s*[:：]?\s*(.*)$/i;
const CAT=[['bus',/\bride\b|grab(?!\s?(food|pay|mart))|petronas|shell\b|petron|caltex|\bbhp\b|parking|parkir|toll|plus\b|rapid|\blrt\b|\bmrt\b|\bktm\b|airasia ride|setel|rfid/i],
['food',/grab\s?food|foodpanda|shopee\s?food|restoran|restaurant|kopitiam|mamak|nasi|mee\b|kfc|mcdonald|burger|pizza|sushi|kitchen|bakery|canteen|cafe/i],
['drink',/starbucks|zus|tealive|coffee|kopi\b|chagee|bask bear|gigi|luckin|bubble|juice/i],
['groc',/lotus|tesco|aeon(?!\s*bank)|jaya grocer|village grocer|mydin|econsave|99\s*speed|speedmart|family\s?mart|7.?eleven|kk\s?(super)?mart|grocer|nsk\b|grab\s?mart/i],
['shop',/shopee|lazada|uniqlo|\bikea\b|mr\.?\s?diy|\bdiy\b|zalora|taobao|temu|decathlon|popular/i],
['util',/tenaga|\btnb\b|air selangor|syabas|indah water|electric|water bill/i],
['tel',/maxis|celcom|digi\b|u\s?mobile|unifi|\btm\b|\btime\b dotcom|hotlink|yes 4g|reload/i],
['med',/clinic|klinik|pharmacy|farmasi|hospital|guardian|watsons|dental/i],
['fun',/netflix|spotify|youtube|\bgsc\b|\btgv\b|cinema|steam|playstation|disney/i],
['trip',/airasia|malaysia airlines|agoda|booking\.com|hotel|airbnb|trip\.com|batik air/i]];

function amounts(L){
 const out=[];
 L.forEach((s,i)=>{
  const re=/([-−–+]?)\s*(RM|MYR)?\s*([-−–]?)\s*(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d{2}))?/gi;let m;
  while(m=re.exec(s)){
   if(!m[5]&&!m[2])continue;
   const at=m.index+m[0].search(/\d/),b=s[at-1]||'',a=s.slice(re.lastIndex);
   if(/[\d.,:/]/.test(b)||/^[\d%]|^[.,/:]\d|^\s*[ap]\.?m\b/i.test(a))continue;
   const v=Math.round(parseFloat(m[4].replace(/,/g,'')+'.'+(m[5]||'00'))*100);if(!v||v>1e10)continue;
   const pv=L[i-1]||'',own=/\d\.\d{2}/.test(pv);let q=0;
   const cur=m[2]||(/^\s*(RM|MYR)\s*$/i.test(pv));if(cur)q+=4;
   if(/[-−–]/.test(m[1]+m[3]))q+=2;
   if(GOOD.test(s))q+=5;else if(GOOD.test(pv)&&!own)q+=4;
   if(/\btotal\b|jumlah|合[计計]|[总總][计計]/i.test(s+(own?'':' '+pv))&&!/sub/i.test(s+pv))q+=2;
   if(BAD.test(s))q-=9;else if(BAD.test(pv)&&!own)q-=8;
   out.push({v,q,i,plus:m[1]==='+'});
  }});
 return out.sort((a,b)=>b.q-a.q||a.i-b.i);
}
function when(L,stamp){
 const ok=(y,m,d)=>{y=+y;if(y<100)y+=2000;m=+m;d=+d;if(!(m>=1&&m<=12&&d>=1&&d<=new Date(y,m,0).getDate()))return;const s=y+'-'+p2(m)+'-'+p2(d);return s<=stamp.d&&y>2015?s:undefined};
 const forms=[[/(20\d\d)[-/.年]\s?(\d{1,2})[-/.月]\s?(\d{1,2})日?/,m=>ok(m[1],m[2],m[3])],[/\b(\d{1,2})[-/.](\d{1,2})[-/.](20\d\d|\d\d)\b/,m=>ok(m[3],m[2],m[1])],
  [new RegExp('\\b(\\d{1,2})(?:st|nd|rd|th)?[\\s-]*'+MN+'[\\s,-]*(20\\d\\d|\\d\\d(?![:.\\d]))?','i'),m=>ok(m[3]||stamp.d.slice(0,4),MON[m[2].toLowerCase()],m[1])],
  [new RegExp('\\b'+MN+'\\s*(\\d{1,2})(?:st|nd|rd|th)?(?:[\\s,]+(20\\d\\d))?','i'),m=>ok(m[3]||stamp.d.slice(0,4),MON[m[1].toLowerCase()],m[2])]];
 const time=s=>{for(const m of s.matchAll(/(?<![\d.,])([01]?\d|2[0-3])([:.])([0-5]\d)(?:[:.]([0-5]\d))?(?!\d)\s*([ap])?\.?(m)?/gi)){if(m[2]==='.'&&!m[6])continue;let h=+m[1];if(m[5]&&m[6]){if(h>12)continue;h=h%12+(/p/i.test(m[5])?12:0)}return p2(h)+':'+m[3]}};
 for(let i=0;i<L.length;i++)for(const[re,f]of forms){const m=L[i].match(re);if(!m)continue;const d=f(m);if(!d)continue;
  const h=time(L[i].replace(m[0],' '))||time(L[i+1]||'')||(i>1?time(L[i-1]):undefined);return{d,h:h||(d===stamp.d?stamp.h:'12:00'),sure:!!h}}
 for(const s of L){const m=s.match(/\d{1,2}[:.]\d\d(?:[:.]\d\d)?\s*[ap]\.?m/i);if(m){const h=time(m[0]);if(h&&h<=stamp.h)return{d:stamp.d,h,sure:true}}}
 return{d:stamp.d,h:stamp.h,sure:false};
}
// Everyday words people type in the Shortcut's box; too loose to use on a whole screenshot.
const SAY=[['food',/lunch|dinner|breakfast|brunch|supper|\bmakan\b|\bmeal\b|[早午晚][餐饭飯]|吃[饭飯]|점심|저녁|아침|ข้าว/i],['drink',/\btea\b|\bteh\b|奶茶|咖啡|커피|กาแฟ/i],['bus',/petrol|\bfuel\b|\btaxi\b|加油|停[车車]|주유|น้ำมัน/i]];
// The Shortcut sends "EDIT, what you confirmed, END, screenshot text". What you typed wins over what was read.
function parseShot(raw,stamp){
 const m=/^\s*EDIT\b[ :]*([\s\S]*?)\n\s*END\b([\s\S]*)$/.exec(String(raw||'').replace(/\r\n?/g,'\n'));if(!m)return readShot(raw,stamp);
 const pick={},ed=m[1].replace(/(🏦|🔖|💰)\s*([^\n🏦🔖💰]*)/gu,(_,k,v)=>{v=v.trim();if(k==='🏦')pick.pa=v;else{pick.pc=v;pick.pi=k==='💰'}return' '});
 const s=ed.replace(/\s+/g,' ').trim(),r=Object.assign(readShot(m[2],stamp),pick),N='(\\d{1,3}(?:,\\d{3})+|\\d+)(\\.\\d{1,2})?(?![\\d.,]*\\d)';
 const a=new RegExp('(?:\\bRM|\\bMYR|\\$)\\s?'+N,'i').exec(s)||/(?<![\w.,])(\d{1,3}(?:,\d{3})+|\d+)(\.\d{1,2})(?!\d)/.exec(s)||new RegExp('(?<![\\w.,])'+N+'(?![\\w:])').exec(s);
 if(a)r.a=Math.round(parseFloat(a[1].replace(/,/g,'')+(a[2]||''))*100);
 r.w=(a?s.replace(a[0],' '):s).replace(/\b(RM|MYR)\b/gi,' ').replace(/\s+/g,' ').trim().slice(0,60);
 const b=Object.keys(BANKS).find(k=>BANKS[k][4]?.test(r.w));if(b){r.banks=[b];r.wb=1}
 if(r.t==='e')r.wc=(SAY.find(x=>x[1].test(r.w))||CAT.find(x=>x[1].test(r.w))||[])[0];
 return r;
}
function readShot(raw,stamp){
 const L=String(raw||'').replace(/\r/g,'\n').split('\n').map(s=>s.replace(/\s+/g,' ').trim()).filter(Boolean),all=L.join('\n');
 const am=amounts(L),best=am[0]&&am[0].q>-3?am[0]:null,w=when(L,stamp);
 const bk={};L.forEach((s,i)=>{for(const k in BANKS){const r=BANKS[k][4];if(!r||!r.test(s))continue;const pv=L[i-1]||'',p2v=L[i-2]||'';let q=2-i/100;
  if(FROM.test(s)||FROM.test(pv))q+=6;else if(TO.test(s)||TO.test(pv)||TO.test(p2v))q-=4;if(k==='card')q-=1;bk[k]=Math.max(bk[k]??-9,q)}});
 let n='';for(let i=0;i<L.length&&!n;i++){const m=L[i].match(MER);if(!m)continue;const v=(m[1]||L[i+1]||'').trim();if(v&&!/^(RM|MYR)?\s*[\d.,\s*x-]+$/i.test(v)&&!/^(account|acc|a\/c)\b/i.test(v))n=v}
 const inc=/\b(received|credited|refund(ed)?|cash[- ]?in|money in|diterima)\b|收到|退款|入[账帳]/i.test(all)&&!/\b(paid|transfer(red)? to|sent to|you sent|spent|purchase)\b|付款|支付/i.test(all)||!!best?.plus;
 const c=(CAT.find(x=>x[1].test(n))||CAT.find(x=>x[1].test(all.replace(/touch.{0,3}n.{0,3}go/ig,'')))||[])[0]||'oth';
 return{a:best?best.v:0,t:inc?'i':'e',d:w.d,h:w.h,sure:w.sure,banks:Object.entries(bk).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),n:n.slice(0,60),c:inc?(/refund|退款/i.test(all)?'ref':'oin'):c};
}
Object.assign(g,{BANKS,LOGOS,parseShot});
})(globalThis);
