(()=>{'use strict';
const $=i=>document.getElementById(i),R=document.documentElement;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const IC={grip:'M5 8h14M5 12h14M5 16h14',food:'M7 3v7a2 2 0 0 1-4 0V3M5 12v9M5 3v5M17 3c-3 1-4 5-4 9h4zM17 3v18',cup:'M5 8h12v7a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5V5M12 2.5V5',cart:'M2 4h3l2.5 11h10L20 7H6M9 20h.01M16 20h.01',bus:'M5 4h14v13H5zM5 11h14M8 17v3M16 17v3M8 14h.01M16 14h.01',bag:'M5 8h14l1 13H4zM9 11V6a3 3 0 0 1 6 0v5',home:'M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6',bolt:'M13 2 5 14h6l-1 8 8-12h-6z',phone:'M7 2h10v20H7zM11 18.5h2',heart:'M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5C21 14.5 12 20 12 20z',play:'M3 5h18v14H3zM10 9v6l5-3z',book:'M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',plane:'M21 3 3 10l7 4 4 7zM10 14l5-5',gift:'M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C7 9 7 3 9.5 4S12 9 12 9s0-4 2.500-5S17 9 12 9',paw:'M12 12c-3 0-5 3-5 5.500S9 20 12 20s5 0 5-2.500-2-5.500-5-5.500zM5 11h.01M9 6h.01M15 6h.01M19 11h.01',shirt:'M8 3 3 7l2 4 2-1v11h10V10l2 1 2-4-5-4c-1 3-7 3-8 0z',dots:'M5 12h.01M12 12h.01M19 12h.01',brief:'M3 8h18v12H3zM9 8V4h6v4M3 13h18',star:'M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.300L12 17l-5.600 3.200 1.200-6.300L3 9.600l6.300-.8z',up:'M3 17l6-6 4 4 8-9M15 6h6v6',back:'M4 9h11a5 5 0 0 1 0 10h-4M8 5 4 9l4 4',bank:'M3 9l9-6 9 6zM5 9v9M10 9v9M14 9v9M19 9v9M3 21h18',card:'M2 5h20v14H2zM2 10h20M6 15h4',swap:'M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4',list:'M5 4h14v17H5zM9 9h6M9 13h6M9 17h3',cal:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',pie:'M12 3a9 9 0 1 0 9 9h-9zM16 3.500A9 9 0 0 1 20.500 8H16z',plus:'M12 5v14M5 12h14',find:'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500 21 21',gear:'M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM10.300 3h3.400l.5 2.600 2 1.200 2.500-.9 1.700 3-2 1.700v2.800l2 1.700-1.700 3-2.500-.9-2 1.200-.5 2.600h-3.400l-.5-2.600-2-1.200-2.500.9-1.700-3 2-1.700v-2.800l-2-1.700 1.700-3 2.500.9 2-1.200z',l:'M15 5l-7 7 7 7',r:'M9 5l7 7-7 7',bin:'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14',bs:'M9 5h12v14H9l-6-7zM12.500 9.500l5 5M17.500 9.500l-5 5',cam:'M3 8h4l2-3h6l2 3h4v12H3zM12 10.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z',claim:'M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 12h7M12 9l-3 3 3 3',ppl:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 4.5a3.5 3.5 0 0 1 0 6M18 14.5c2.2.8 3.5 2.7 3.5 5.5',loop:'M4 11a7 7 0 0 1 12-4l3 3M19 5v5h-5M20 13a7 7 0 0 1-12 4l-3-3M5 19v-5h5',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',noeye:'M4 4l16 16M10 5.300C16.500 4 22 12 22 12s-1 1.900-3 3.700M6.500 7C3.700 9 2 12 2 12s4 7 10 7c1.600 0 3-.5 4.300-1.100',ok:'M5 13l4 4L19 7'};
IC.pen='M4 20h4L19.5 8.500l-4-4L4 16zM13.500 6.500l4 4';
const ico=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]||IC.dots}"/></svg>`;
const PICKS=['food','cup','cart','bus','bag','home','bolt','phone','heart','play','book','plane','gift','paw','shirt','brief','star','up','back','bank','card','dots'];
const mk=(k,s)=>Object.fromEntries(s.split('|').map((r,o)=>{const[id,i,p]=r.split(',');return[id,{i,p:+p,k,o}]}));
const CATS={...mk('e','food,food,0|drink,cup,3|groc,cart,2|bus,bus,1|shop,bag,0|home,home,4|util,bolt,3|tel,phone,5|med,heart,0|fun,play,1|edu,book,2|trip,plane,5|wear,shirt,4|gift,gift,3|pet,paw,4|oth,dots,5'),...mk('i','pay,brief,1|side,star,3|inv,up,2|gin,gift,0|ref,back,5|oin,dots,4'),...mk('y','ybank,bank,1|ywal,phone,2|ycash,bag,3|yinv,up,2|ycard,card,4|yloan,home,5'),...mk('p','pday,bag,0|psav,star,2|pfd,bank,1|pemg,heart,0|pbil,bolt,3|pinv,up,2|pret,home,4|ptrip,plane,5'),...mk('w','wco,brief,1|wins,heart,2|wfri,star,3')};
for(const k of['ybank','ywal','ycash','yinv'])CATS[k].g='a';for(const k of['ycard','yloan'])CATS[k].g='d';
for(const[k,m]of Object.entries({pday:'low',psav:'goal',pfd:'fd',pemg:'emg',pbil:'bill',pinv:'cost',pret:'goal',ptrip:'goal'}))CATS[k].m=m;
const ACC0={cash:{bk:'cash',k:'a',b:0,o:0}};
const DEBTS=['card','spl','ptptn','loan'];
const CURS=['MYR','SGD','CNY','HKD','TWD','KRW','THB','IDR','USD','EUR','GBP','JPY','AUD','NZD','CAD','CHF','INR','PHP','VND'];

/* ---------- preferences for this phone ---------- */
let P={mode:'auto',theme:0,fs:1,ff:0,bo:0,ws:1};
try{Object.assign(P,JSON.parse(localStorage.getItem('prefs')))}catch{}
P.lang??=t.guess(navigator.language);
const ls=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v))}catch{}};
const dark=matchMedia('(prefers-color-scheme:dark)');
/* Font styles 1-4: one typeface per script, so each style works in all five languages. app.css puts them in order. */
const W2=':wght@400;700',W3=':wght@400;600;700',WV=':wght@400..700',FACES=[,
 {en:'IBM Plex Sans'+W3,'zh-Hant':'Noto Sans TC'+WV,'zh-Hans':'Noto Sans SC'+WV,ko:'IBM Plex Sans KR'+W3,th:'IBM Plex Sans Thai'+W3},
 {en:'Noto Serif'+WV,'zh-Hant':'Noto Serif TC'+WV,'zh-Hans':'Noto Serif SC'+WV,ko:'Noto Serif KR'+WV,th:'Noto Serif Thai'+WV},
 {en:'Alegreya Sans'+W2,'zh-Hant':'LXGW WenKai TC','zh-Hans':'LXGW WenKai TC',ko:'Gowun Batang'+W2,th:'Sarabun'+W3},
 {en:'EB Garamond'+WV,'zh-Hant':'Cactus Classical Serif','zh-Hans':'Cactus Classical Serif',ko:'Hahmlet'+WV,th:'Trirong'+W3}];
let ft;const gotF=new Set;
/* the current language first; the other scripts follow, for notes written in another language */
function fonts(i,all){const f=FACES[i];if(!f)return;const n=[...new Set(all?Object.values(f):[f.en,f[t.lang]])].filter(x=>!gotF.has(x));if(!n.length)return;
 const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+n.map(x=>'family='+x.replace(/ /g,'+')).join('&')+'&display=swap';
 n.forEach(x=>gotF.add(x));l.onerror=()=>{n.forEach(x=>gotF.delete(x));l.remove()};document.head.append(l)}
function look(){
 t.set(P.lang);R.lang=t.lang;R.dataset.theme=P.theme;R.dataset.mode=P.mode==='auto'?(dark.matches?'dark':'light'):P.mode;R.dataset.font=P.ff;R.dataset.bold=P.bo;R.dataset.size=P.fs;
 R.style.fontSize=[15,17,18.5,20.5,22.5][P.fs]+'px';
 fonts(P.ff);clearTimeout(ft);ft=setTimeout(()=>fonts(P.ff,true),1500);
 document.querySelector('meta[name=theme-color]').content=getComputedStyle(R).getPropertyValue('--bg').trim();
 for(const e of document.querySelectorAll('[data-i]'))e.textContent=t(e.dataset.i);
 for(const e of document.querySelectorAll('[data-l]'))e.setAttribute('aria-label',t(e.dataset.l));
 for(const e of document.querySelectorAll('[data-p]'))e.placeholder=t(e.dataset.p);
 $('rp').innerHTML=[['','once'],['w','weekly'],['m','monthly'],['y','yearly']].map(([v,k])=>`<option value="${v}">${t(k)}</option>`).join('');
 $('keys').innerHTML=['7','8','9','del','4','5','6','+','1','2','3','−','.','0','again','save'].map(k=>k==='save'?`<button class="s" data-a="save">${t('save')}</button>`:k==='again'?`<button class="n" data-a="again">${t('saveMore')}</button>`:`<button data-a="key" data-v="${k}" ${k==='del'?`aria-label="${t('delete')}"`:''}>${k==='del'?ico('bs'):k}</button>`).join('');
}
const pref=(k,v)=>{P[k]=v;ls('prefs',P);look();render()};
dark.addEventListener('change',()=>{look();render()});

/* ---------- dates and money (whole hundredths) ---------- */
const p2=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const day=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const today=()=>iso(new Date()),nowH=()=>{const d=new Date();return p2(d.getHours())+':'+p2(d.getMinutes())};
const addD=(s,n)=>{const d=day(s);d.setDate(d.getDate()+n);return iso(d)};
const dim=m=>{const[y,x]=m.split('-').map(Number);return new Date(y,x,0).getDate()};
const addM=(s,n)=>{const d=day(s.slice(0,7));d.setMonth(d.getMonth()+n);const m=iso(d).slice(0,7);return m+'-'+p2(Math.min(+(s.slice(8)||1),dim(m)))};
const fd=(s,o)=>day(s).toLocaleDateString(t.loc,o),mName=m=>fd(m,{month:'long',year:'numeric'});
const DM={day:'numeric',month:'short'},DMY={...DM,year:'numeric'};
const isD=s=>/^\d{4}-\d\d-\d\d$/.test(s||''),validD=s=>isD(s)&&iso(day(s))===s;
let nf,nfc;const cur=()=>CURS.includes(DB.set.cur?.v)?DB.set.cur.v:'MYR';
const money=(c,sign)=>{if(nfc!==cur()){nfc=cur();nf=new Intl.NumberFormat('en',{style:'currency',currency:nfc,currencyDisplay:'narrowSymbol'})}return(c<0?'−':sign&&c>0?'+':'')+nf.format(Math.abs(c)/100)};
const sym=()=>{money(0);return nf.formatToParts(0).find(p=>p.type==='currency').value};
const hid=c=>P.hide?sym()+' ••••':money(c);
const short=c=>{const v=c/100;return v>=1e6?+(v/1e6).toFixed(1)+'m':v>=1e4?Math.round(v/1e3)+'k':v>=1e3?+(v/1e3).toFixed(1)+'k':String(Math.round(v))};
const toC=s=>Math.round(parseFloat(String(s).replace(/,/g,'').replace('−','-'))*100)||0,dec=c=>(c/100).toFixed(2).replace(/\.00$/,'');
const isNum=s=>/^[-−]?[\d,]*\.?\d*$/.test(s.trim());

/* ---------- records ---------- */
const {idb,blank,mergeInto,makeSync}=Store;
let DB=blank(),META={},GR={},BK={},E=[],AC={},CT={},RU={};
let st='',stAt=null,noStore=false;
const live=o=>Object.fromEntries(Object.entries(o).filter(([,v])=>v&&!v.x));
function build(){
 E=Object.entries(DB.e).filter(([,v])=>v&&!v.x&&Number.isFinite(v.a)&&validD(v.d)&&'eix'.includes(v.t)).map(([id,v])=>({...v,id})).sort((a,b)=>(b.d+(b.h||'')).localeCompare(a.d+(a.h||''))||(b.at||0)-(a.at||0));
 AC=live({...ACC0,...DB.ac});CT={...CATS};for(const k in DB.cat){const v=DB.cat[k];if(v.x)delete CT[k];else CT[k]={...CATS[k],...v}}RU=live(DB.ru);
 /* combined bills: each expense keeps its own amount and account; the bill (set.bill_…) holds the people and what they paid */
 GR={};for(const k in DB.set){const v=DB.set[k]?.v;if(k.startsWith('bill_')&&v)GR[k]={id:k,g:1,t:'e',v,es:[]}}
 for(const e of E)if(e.cl?.g){if(e.t==='e'&&GR[e.cl.g])GR[e.cl.g].es.push(e);else{const{g,...c}=e.cl;e.cl=c}}
 for(const k in GR){const b=GR[k];if(!b.es.length){delete GR[k];continue}const pp=b.v.pp||[];Object.assign(b,{n:b.v.n||b.es.map(e=>e.n||ename(e)).slice(0,3).join(' + '),d:b.es[0].d,h:b.es[0].h,f:b.es[0].f,a:b.es.reduce((q,e)=>q+e.a,0),cl:{k:'o',a:b.es.reduce((q,e)=>q+(e.cl.a||0),0),pp,ps:b.v.ps||[],w:pp.map(p=>p.n).join(', ')}})}
 backs();
 for(const k in AC){const g=CT[AC[k].ty]?.g;if(g&&g!==AC[k].k)AC[k]={...AC[k],k:g}}
}
/* BK: how much of each expense has come back. A combined bill's repayments are spread over its records by what is owed on each, to the cent. */
function backs(){BK={};for(const e of E)if(e.cl&&!e.cl.g)BK[e.id]=Math.min(e.a,paid(e.cl));
 for(const k in GR){const{cl,es}=GR[k],got=Math.min(cl.a,paid(cl));let c=0,q=0;if(cl.a)for(const e of es){c+=e.cl.a||0;const n=Math.round(got*c/cl.a);BK[e.id]=n-q;q=n}}}
const stamp=(c,id,v)=>{DB[c][id]={...v,u:Math.max(Date.now(),(DB[c][id]?.u||0)+1)}};
async function keep(){try{await idb.set('kv','db',DB)}catch{if(!noStore){noStore=true;toast(t('noStore'))}}}
function put(...ops){for(const[c,id,v]of ops)stamp(c,id,v);build();render();keep();later()}
const bare=e=>{const{id,...v}=e;return v};
const cname=(id,c=CT[id])=>c?.n||(t.has('c_'+id)?t('c_'+id):t('c_oth'));
const bname=k=>t.has('b_'+k)?t('b_'+k):BANKS[k]?.[0]||t('b_other');
const aname=id=>{if(!id)return t('noAcc');const a=AC[id]||DB.ac[id];return a?a.n||bname(a.bk):t('gone')};
const cat=e=>e.t==='x'?{i:'swap',p:5}:CT[e.c]||CATS.oth,ename=e=>e.t==='x'?t('transfer'):cname(e.c);
/* spent: the full amount paid, less what has actually come back so far */
const sp=e=>e.t==='e'?e.a-(BK[e.id]||0):0;
const val=(e,k)=>k==='e'?sp(e):e.t===k?e.a:0,sum=(l,k)=>l.reduce((s,e)=>s+val(e,k),0);
const within=(a,b)=>E.filter(e=>e.d>=a&&e.d<=b),inM=m=>E.filter(e=>e.d.startsWith(m));
const accs=()=>Object.entries(AC).filter(([,v])=>!v.hid).sort((a,b)=>(a[1].o??99)-(b[1].o??99));
/* an account's type; older accounts have none saved, so it follows from the bank */
const WAL=['tng','grab','boost','spay','bigpay','setel'],INV=['epf','asnb','haji'];
const typeOf=a=>CT[a.ty]?a.ty:a.k==='d'?(a.bk==='card'?'ycard':'yloan'):a.bk==='cash'?'ycash':WAL.includes(a.bk)?'ywal':INV.includes(a.bk)?'yinv':'ybank';
/* the order you dragged things into, saved with your records; anything newer goes last */
const rank=(k,[id])=>{const l=DB.set['ord_'+k]?.v,i=Array.isArray(l)?l.indexOf(id):0;return i<0?1e4:i};
const cats=k=>Object.entries(CT).filter(([,v])=>v.k===k&&!v.hid).sort((a,b)=>rank(k,a)-rank(k,b)||(a[1].o??99)-(b[1].o??99));
/* what others paid back so far; older records had one full repayment (dn, to) */
const pays=c=>{const l=c?.ps||(c?.dn?[{a:c.a,to:c.to,d:c.dn}]:[]);return c?.w&&!c.pp?l.map(p=>({w:c.w,...p})):l},paid=c=>pays(c).reduce((s,p)=>s+p.a,0),owes=e=>e.cl?Math.max(0,e.cl.a-paid(e.cl)):0;
/* who owes a share of it; older records had one name. A person's share may be left open (a is null). */
const ppl=c=>c?.pp||(c?.w?[{n:c.w,a:null}]:[]);
const pLeft=(c,p,l=pays(c))=>p.a==null?null:Math.max(0,p.a-l.filter(x=>x.w===p.n).reduce((s,x)=>s+x.a,0));
/* a claim (company, insurance) or money other people owe; older records have no kind, so the name decides */
const CO=['wco','wins'],isCo=n=>CO.some(k=>cname(k)===n||(DICT['c_'+k]||[]).includes(n));
const kind=c=>{if(c.g)return'o';if(c.k)return c.k;const n=ppl(c);return n.length?n.every(p=>isCo(p.n))?'c':'o':c.ps?'o':'c'};
const bill=id=>GR[id]||E.find(e=>e.id===id&&e.cl);
const bills=k=>[...E.filter(e=>e.cl&&!e.cl.g),...Object.values(GR)].filter(b=>kind(b.cl)===k).sort((a,b)=>(b.d+(b.h||'')).localeCompare(a.d+(a.h||'')));
/* claims use their own wording where it differs */
const tc=(n,k,v)=>t(k==='c'&&t.has(n+'C')?n+'C':n,v);
function balances(){const b={},add=(k,v)=>{if(k)b[k]=(b[k]||0)+v};for(const k in AC)b[k]=AC[k].b||0;
 for(const e of E){if(e.t==='i')add(e.f,e.a);else{add(e.f,-e.a);if(e.t==='x')add(e.to,e.a)}for(const p of pays(e.cl))add(p.to,p.a)}for(const k in GR)for(const p of GR[k].cl.ps)add(p.to,p.a);return b}
const totals=()=>{const b=balances(),v=accs().map(([k])=>b[k]||0);return{b,as:v.reduce((x,y)=>x+Math.max(0,y),0),de:v.reduce((x,y)=>x+Math.max(0,-y),0)}};
const bud=()=>DB.set.bud?.v||{};
/* what was left of the month's budget after each expense */
function runLeft(m){const B=bud().all,o={};if(!B)return o;let s=0;for(const e of inM(m).reverse())if(e.t==='e'){s+=sp(e);o[e.id]=B-s}return o}
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

/* ---------- photos ---------- */
const urls={};
async function getPhoto(id){if(urls[id])return urls[id];let b=await idb.get('photo',id).catch(()=>null);if(!b&&cfg()){b=await SY.photo(id).catch(()=>null);if(b)idb.set('photo',id,b).catch(()=>{})}return b?urls[id]=URL.createObjectURL(b):null}
async function keepPhoto(id,b){urls[id]=URL.createObjectURL(b);try{await idb.set('photo',id,b);await idb.set('pend',id,1)}catch{toast(t('noStore'))}later()}

/* ---------- sync ---------- */
let CF=null;try{CF=JSON.parse(localStorage.getItem('gh'))}catch{}
const cfg=()=>CF;
const SY=makeSync({cfg,db:()=>DB,meta:()=>META,saveMeta:m=>idb.set('kv','meta',m),onMerged:async()=>{build();render();await keep()},ingest,photos:{pending:()=>idb.keys('pend'),get:id=>idb.get('photo',id),sent:id=>idb.del('pend',id)},lists:()=>pickLists()});
let lt=null;const later=()=>{if(CF){clearTimeout(lt);lt=setTimeout(sync,2000)}};
const why=e=>e.status===401?t('sync401'):e.status===403||e.status===404?t('sync404'):e.status?t('syncBad')+' ('+e.status+')':t('syncOffline');
async function sync(){
 if(!CF)return;clearTimeout(lt);st='busy';state();
 try{const n=await SY.sync();st='ok';stAt=nowH();if(n)toast(t('shotSaved',{n}))}catch(e){st=why(e)}
 state();
}
const stText=()=>!CF?t('syncOff'):st==='busy'?t('syncing'):st==='ok'?t('syncOk',{h:stAt}):st||t('syncing');
const state=()=>{for(const e of document.querySelectorAll('.stt'))e.textContent=stText()};
/* a screenshot's text arrives from the Shortcut; its file name is the time it was taken */
async function ingest(id,text){
 const k='s'+id.replace(/\W/g,'');if(DB.e[k]||DB.inb[k])return false;
 const m=/^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)/.exec(id),sd=m&&validD(`${m[1]}-${m[2]}-${m[3]}`)?{d:`${m[1]}-${m[2]}-${m[3]}`,h:m[4]+':'+m[5]}:{d:today(),h:nowH()};
 const r=parseShot(text,sd);
 if(!r.a){stamp('inb',k,{tx:text.slice(0,1500),...sd});return true}
 if(r.w===undefined&&r.sure&&E.some(e=>e.auto&&e.a===r.a&&e.d===r.d&&e.h===r.h))return false;
 const v=fill(r);stamp('e',k,{...v,at:Date.now(),...(r.w===undefined||r.miss?{s:1}:{}),auto:1});build();return true;
}
/* words typed in the Shortcut's box may name an account or a category, in any of the five languages */
const says=(w,n)=>n&&n.length>1&&(/^[\x00-\x7f]+$/.test(n)?(' '+w.toLowerCase().replace(/[,;]/g,' ')+' ').includes(' '+n.toLowerCase()+' '):w.toLowerCase().includes(n.toLowerCase()));
/* choices tapped in the Shortcut arrive marked: 🏦 account, 🔖 expense category, 💰 income category */
const same=(a,b)=>String(a||'').trim().toLowerCase()===String(b||'').trim().toLowerCase();
function tapped(r){
 const o={};if(r.pc){const g=r.pi?'i':'e',k=cats(g).find(([k])=>[CT[k].n,...(DICT['c_'+k]||[])].some(n=>same(n,r.pc)))?.[0];if(k){o.c=k;o.t=g}else r.miss=1}
 if(r.pa){const k=accs().find(([k])=>same(aname(k),r.pa)||(!AC[k].n&&(DICT['b_'+AC[k].bk]||[]).some(n=>same(n,r.pa))))?.[0];if(k)o.f=k;else r.miss=1}return o}
const often=(l,f)=>{const n={};for(const e of E)n[e[f]]=(n[e[f]]||0)+1;return l.map(x=>x[0]).sort((a,b)=>(n[b]||0)-(n[a]||0))};
/* what the Shortcut fetches; the key changes when a name does, and weekly so the most used stay first */
const pickLists=()=>{const ac=often(accs(),'f'),data={accounts:(ac.length?ac:['']).map(k=>'🏦 '+aname(k)),categories:[...often(cats('e'),'c').map(k=>'🔖 '+cname(k)),...often(cats('i'),'c').map(k=>'💰 '+cname(k))]};return{data,key:Store.hash([...data.accounts,...data.categories].sort().join('\n'))+addD(today(),-((day(today()).getDay()+6)%7))}};
function fill(r){
 if(r.pa||r.pc){const o=tapped(r),{pa,pc,...q}=r;return{...fill({...q,...(o.f?{banks:[]}:{}),...(o.t?{t:o.t}:{})}),...o}}
 if(r.w){const all=k=>[CT[k].n,...(DICT['c_'+k]||[])],hit=(l,names)=>{let o=null,z=0;for(const[k]of l)for(const n of names(k))if(says(r.w,n)&&n.length>z){o=[k,n];z=n.length}return o};
  const c=hit(cats(r.t),all),a=hit(accs(),k=>[aname(k)]);let n=' '+r.w+' ';for(const x of[c,a])if(x)n=n.replace(new RegExp(x[1].replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'),'');for(const b of r.banks.slice(0,1))if(r.wb&&!a)n=n.replace(BANKS[b][4],'');n=n.replace(/\s+/g,' ').trim();
  const f=fill({...r,w:'',n:n||r.n,banks:a?[]:r.banks});return{...f,f:a?a[0]:f.f,c:c?c[0]:r.wc||f.c}}
 let f=null;for(const b of r.banks){f=accs().find(([,a])=>a.bk===b)?.[0];if(f)break}
 if(!f&&r.banks[0]){f=nid();const b=r.banks[0];stamp('ac',f,{bk:b,k:DEBTS.includes(b)?'d':'a',b:0,o:Date.now()});build()}
 const past=r.n&&E.find(e=>e.n===r.n&&e.t===r.t&&!e.s);
 return{t:r.t,a:r.a,c:past?past.c:r.c,f:f||defAcc()||null,to:null,n:r.n,d:r.d,h:r.h};
}
/* new entries start on the account chosen in Settings; until one is chosen, on Touch 'n Go */
const tngAcc=()=>(accs().find(([,a])=>a.bk==='tng')||accs().find(([k])=>/touch\s*.?\s*n\s*.?\s*go|\btng\b/i.test(aname(k))))?.[0];
const accPick=()=>P.acc==='last'?'last':AC[P.acc]&&!AC[P.acc].hid?P.acc:tngAcc()||'last';
const defAcc=()=>accPick()!=='last'?accPick():AC[P.last]&&!AC[P.last].hid?P.last:accs()[0]?.[0];

/* repeats: ids come from rule + date, so two devices never double them */
const step=(d,f,dd)=>{if(f==='w')return addD(d,7);const m=addM(d.slice(0,7)+'-01',f==='y'?12:1).slice(0,7);return m+'-'+p2(Math.min(dd,dim(m)))};
function due(){const ops=[],T=today();for(const[id,r]of Object.entries(RU)){let d=r.next,n=0;if(!validD(d)||!r.v)continue;while(d<=T&&n++<400){const k='r'+id+d.replace(/-/g,'');if(!DB.e[k])ops.push(['e',k,{...r.v,d,at:Date.now(),r:id}]);d=step(d,r.f,r.dd)}if(n)ops.push(['ru',id,{...r,next:d}])}if(ops.length)put(...ops)}

/* ---------- view pieces ---------- */
let S={tab:'ledger',d:today(),per:'m',kind:'e',hit:null};
const M=()=>S.d.slice(0,7);
const TABS=[['ledger','list'],['assets','bank'],['calendar','cal'],['stats','pie']];
const isPic=x=>typeof x==='string'&&/^data:image\/jpeg;base64,[\w+/=]+$/.test(x);
/* the last emoji in what was typed, or nothing; families, flags and skin tones count as one */
const emo=s=>{s=String(s||'').slice(-60);const l=self.Intl?.Segmenter?[...new Intl.Segmenter().segment(s)].map(x=>x.segment):[s];return l.filter(x=>/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(x)).pop()||''};
/* what goes inside an icon: your photo, your emoji, or a drawn one */
const face=c=>isPic(c.im)?`<img src="${c.im}" alt="">`:c.em&&emo(c.em)?`<span class="em">${esc(emo(c.em))}</span>`:ico(c.i);
const chip=c=>`<span class="ic p${(c.p|0)%12}">${face(c)}</span>`;
const logo=k=>LOGOS[k]?`<img class="web" src="https://is1-ssl.mzstatic.com/image/thumb/${LOGOS[k]}/180x180bb.jpg" alt="" decoding="sync">`:'';
document.addEventListener('error',e=>{if(e.target.classList?.contains('web'))e.target.remove()},true);
const badge=a=>{const b=BANKS[a.bk]||BANKS.other,x=b[1],o=CT[a.cb];if(a.ic&&/^data:image\/jpeg;base64,[\w+/=]+$/.test(a.ic))return`<span class="bk"><img src="${a.ic}" alt=""></span>`;if(o)return`<span class="bk own p${(o.p|0)%12}">${face(o)}</span>`;
 return`<span class="bk l${x.length}" style="background:${b[2]};color:${b[3]}">${x||ico(a.bk==='card'?'card':a.bk==='loan'?'home':'bank')}${logo(a.bk)}</span>`};
function item(e,o={}){
 const L=o.left?.[e.id],sub=[o.date?fd(e.d,DMY):'',e.t==='x'?aname(e.f)+' → '+aname(e.to):aname(e.f),e.h||'',e.n?ename(e):''].filter(Boolean).join(' · ');
 const B=e.cl&&(GR[e.cl.g]||e),cl=B?`<em>${esc((B.g?t('gIn',{n:B.n})+' · ':'')+tc(owes(B)?'claiming':'claimed',kind(B.cl),{v:money(owes(B)||B.cl.a)})+(B.cl.w?', '+B.cl.w:''))}</em>`:'';
 return`<button class="it" data-a="edit" data-v="${esc(e.id)}">${chip(cat(e))}<span class="t"><span>${esc(e.n||ename(e))}${e.s?`<span class="tag">${t('shot')}</span>`:''}${e.p?' '+ico('cam','go2'):''}</span><span>${esc(sub)}</span>${cl}${L===undefined?'':`<em class="${L<0?'bad':''}">${t(L<0?'bOver':'bLeft',{v:money(Math.abs(L))})}</em>`}</span><span class="a ${e.t==='i'?'in':''}">${e.t==='x'?money(e.a):e.t==='i'?money(e.a,1):BK[e.id]&&!o.full?(sp(e)?money(-sp(e),1):money(0))+`<del>${money(e.a)}</del>`:money(-e.a,1)}</span></button>`}
/* swA/swD: what Edit and Delete do for this row */
const swB=(c,a,k,i,id)=>`<button class="${c}" data-a="${a}" data-v="${esc(id)}" tabindex="-1">${ico(i)}${t(k)}</button>`;
const swRow=(html,id,swA,swD)=>{const del=swB('rm',swD,'delete','bin',id);return`<div class="sw"><div class="tr"><div class="sl">${swB('edit',swA,'edit','pen',id)}${del}</div>${html}<div class="sr">${del}</div></div></div>`};
const swipe=(e,o)=>swRow(item(e,o),e.id,'edit','rm');
const days=(l,o)=>{const g={};for(const e of l)(g[e.d]??=[]).push(e);return Object.entries(g).map(([d,x])=>{const a=sum(x,'e'),i=sum(x,'i');return`<div class="day"><span><b>${d===today()?t('today'):fd(d,{weekday:'long'})}</b> ${fd(d,DM)}</span><span>${[i?t('in')+' '+money(i):'',a?t('out')+' '+money(a):''].filter(Boolean).join('  ')}</span></div><div class="list">${x.map(e=>swipe(e,o)).join('')}</div>`}).join('')};
/* one thing you paid first: who owes, how much is back, how much is still to come */
const cs=e=>{const k=kind(e.cl),op=e.g?'billForm':'edit',g=paid(e.cl),o=owes(e),wt=o?ppl(e.cl).map(p=>[p.n,pLeft(e.cl,p)]).filter(x=>x[1]):[];return swRow(`<div class="it owe" style="padding-right:10px"><button class="t" style="text-align:left" data-a="${op}" data-v="${esc(e.id)}"><span>${esc(e.n||ename(e))}${e.cl.w?' · '+esc(e.cl.w):''}</span><span>${e.g?esc(t('gN',{n:e.es.length})):esc(fd(e.d,DM))} · ${o?g?tc('psOf',k,{v:hid(g),t:hid(e.cl.a)}):(e.d>=today()?t('today'):t('over30',{n:Math.round((day(today())-day(e.d))/864e5)})):tc('psAll',k)+' → '+esc([...new Set(pays(e.cl).map(p=>aname(p.to)))].join(', '))}</span>${wt.length?`<em>${esc(t('ppWait',{l:wt.map(x=>x[0]+' '+hid(x[1])).join(', ')}))}</em>`:''}${g&&o&&!P.hide?`<i class="pg"><i style="width:${g/e.cl.a*100}%"></i></i>`:''}</button><span class="a">${hid(o||e.cl.a)}</span><button class="pill" data-a="got" data-v="${esc(e.id)}">${t(o?'psAdd':'edit')}</button></div>`,e.id,op,'delClaim')};
/* the two lists: others owe me, and claims */
const owSec=(k,l,o={})=>`<section><div class="row"><h2>${tc('claims',k)}</h2>${o.add?`<button class="link" data-a="newClaim" data-v="${k}">${t('addClaim')}</button>`:`<b style="padding-right:16px">${hid(l.reduce((s,e)=>s+owes(e),0))}</b>`}</div><div class="list" style="margin-bottom:10px">${o.add&&l.some(owes)?`<div class="it"><span class="t"><b>${t('psLeft')}</b></span><b class="a">${hid(l.reduce((s,e)=>s+owes(e),0))}</b></div>`:''}${l.slice(0,o.max||1e3).map(cs).join('')||`<p class="note" style="padding:14px 16px">${tc('noClaims',k)}</p>`}${l.length>(o.max||1e3)?`<button class="it" data-a="tab" data-v="assets"><span class="t"><span>${t('psMore',{n:l.length})}</span></span>${ico('r','go2')}</button>`:''}${k==='o'?`<button class="it cmb" data-a="gPick">${ico('plus')}<span class="t"><span>${t('gCombine')}</span></span></button>`:''}</div>${o.add?`<p class="note" style="padding:0 16px">${tc('claimsHint',k)}</p>`:''}</section>`;
const seg=(a,c,o)=>`<div class="seg">${o.map(([v,n])=>`<button data-a="${a}" data-v="${v}" aria-pressed="${String(v)===String(c)}">${n}</button>`).join('')}</div>`;
/* the exact amount, without the currency sign, sized to fit its day */
const ex=(c,p='')=>{money(0);const v=p+nf.formatToParts(c/100).filter(x=>/integer|decimal|fraction/.test(x.type)).map(x=>x.value).join('');return`<small ${p?'class="in" ':''}style="--n:${v.length}">${v}</small>`};
/* money that really moved, per day: the full amount paid out, and income plus repayments on the day they came in.
   Transfers stay between the user's own accounts, so they count as neither. */
function flow(a,b){const g={},on=d=>d>=a&&d<=b?g[d]??={o:0,i:0,r:[]}:null,back=(e,l)=>{for(const p of l){const x=on(p.d);if(x){x.i+=p.a;x.r.push({e,p})}}};
 for(const e of E){const x=on(e.d);if(x&&e.t==='e')x.o+=e.a;if(x&&e.t==='i')x.i+=e.a;back(e,pays(e.cl))}
 for(const k in GR)back(GR[k],pays(GR[k].cl));return g}
const flowSum=(g,k)=>Object.values(g).reduce((s,x)=>s+x[k],0);
const backRow=({e,p})=>`<button class="it" data-a="${e.g?'billForm':'edit'}" data-v="${esc(e.id)}">${chip({i:'back',p:2})}<span class="t"><span>${tc('psIn',kind(e.cl))}</span><span>${esc([p.w||e.cl.w||(e.g?e.n:e.n||ename(e)),AC[p.to]?aname(p.to):'',p.h||''].filter(Boolean).join(' · '))}</span></span><span class="a in">${money(p.a,1)}</span></button>`;
/* the Calendar shows both directions of flow(); the small one in Stats shows the kind chosen there, counted as in the Ledger */
function grid(m,by,cls=''){
 const off=(day(m).getDay()-P.ws+7)%7,one=cls&&S.kind,lo=one?'spent':'hOut',li=one?'received':'hIn';
 if(cls){const g={};for(const e of by){const x=g[e.d]??={o:0,i:0};x.o+=sp(e);x.i+=e.t==='i'?e.a:0}by=g}
 const hv=x=>one==='i'?x.i:x.o,mx=Math.max(1,...Object.values(by).map(hv));
 let h=[...Array(7)].map((_,i)=>`<span>${new Date(2024,0,7+i+P.ws).toLocaleDateString(t.loc,{weekday:t.lang==='en'?'short':'narrow'})}</span>`).join('');
 for(let i=1;i<=dim(m);i++){const d=m+'-'+p2(i),x=by[d]||{o:0,i:0};h+=`<button data-a="${cls?'dayGo':'day'}" data-v="${d}" aria-pressed="${!cls&&d===S.d}" aria-label="${esc(fd(d,DM)+', '+t(lo)+' '+money(x.o)+', '+t(li)+' '+money(x.i))}" style="${i===1?`grid-column:${off+1};`:''}--h:${hv(x)>0?Math.round(8+hv(x)/mx*34):0}%"><span class="${d===today()?'now':''}">${i}</span>${(x.o>0&&one!=='i'?ex(x.o):'')+(x.i>0&&one!=='e'?ex(x.i,'+'):'')||'<small>&nbsp;</small>'}</button>`}
 return`<div class="cal ${cls}">${h}</div>`}
/* ---------- period for Stats ---------- */
const wk=d=>addD(d,-((day(d).getDay()-P.ws+7)%7));
function period(d=S.d,per=S.per){if(per==='w'){const a=wk(d),b=addD(a,6);return{a,b,l:fd(a,DM)+' – '+fd(b,DM)}}if(per==='y')return{a:d.slice(0,4)+'-01-01',b:d.slice(0,4)+'-12-31',l:fd(d,{year:'numeric'})};const m=d.slice(0,7);return{a:m+'-01',b:m+'-'+p2(dim(m)),l:mName(m)}}
const shift=(d,n,per)=>per==='w'?addD(d,7*n):addM(d,per==='y'?12*n:n);
function pie(rows,tot){
 let a=0;const pt=(r,x)=>[60+r*Math.sin(x),60-r*Math.cos(x)].map(v=>v.toFixed(2)).join(' ');
 const arc=rows.map(([k,n,v,c])=>{const s=a,f=v/tot,e=a+=f*2*Math.PI,g=e-s>Math.PI?1:0;if(f<=0)return'';
  const d=f>.9999?`M60 2A58 58 0 1 1 60 118A58 58 0 1 1 60 2ZM60 24A36 36 0 1 0 60 96A36 36 0 1 0 60 24Z`:`M${pt(58,s)}A58 58 0 ${g} 1 ${pt(58,e)}L${pt(36,e)}A36 36 0 ${g} 0 ${pt(36,s)}Z`;
  return`<path d="${d}" fill="var(--q${c})" data-a="drill" data-v="${esc(k)}"><title>${esc(n)} ${money(v)}</title></path>`}).join('');
 return`<div class="pie"><svg viewBox="0 0 120 120" role="img" aria-label="${t('byCat')}">${arc}<text x="60" y="64" font-size="13">${short(tot)}</text></svg><div class="lg">${rows.map(([k,n,v,c])=>`<button data-a="drill" data-v="${esc(k)}"><i style="background:var(--q${c})"></i><span>${esc(n)}</span><b>${Math.round(v/tot*100)}%</b></button>`).join('')}</div></div>`}

const V={
 ledger(){
  const m=M(),l=inM(m),s=sum(l,'e'),B=bud().all||0,now=m===today().slice(0,7);let h='';
  const chk=E.filter(e=>e.s),fail=Object.entries(live(DB.inb));
  if(chk.length)h+=`<div class="tip">${ico('phone')}<span><b>${t('checkShots',{n:chk.length})}</b></span><button class="pill" data-a="allOk">${t('looksRight')}</button></div>`;
  for(const[k,v]of fail.slice(0,3))h+=`<div class="tip">${ico('phone')}<button style="flex:1;text-align:left" data-a="fixShot" data-v="${esc(k)}"><b>${t('shotFail')}</b><span class="note">${esc(fd(v.d,DM)+' '+v.h)} · ${t('shotFailP')}</span></button><button class="x" data-a="dropShot" data-v="${esc(k)}" aria-label="${t('delete')}">${ico('bin')}</button></div>`;
  if(now)h+=alerts(balances());
  if(accs().length<2)h+=`<button class="tip" data-a="tab" data-v="assets">${ico('bank')}<span><b>${t('addBanks')}</b><span class="note">${t('addBanksP')}</span></span>${ico('r','go2')}</button>`;
  if(B){const L=B-s,dl=dim(m)-new Date().getDate()+1;h+=`<section class="box"><div class="row"><h2>${t(L<0?'over':'left',{v:money(Math.abs(L))})}</h2><button class="link" data-a="budget">${t('edit')}</button></div><div class="track ${L<0?'over':''}"><i style="width:${Math.max(0,Math.min(100,s/B*100))}%"></i></div><p class="note">${t('bUsed',{p:Math.round(s/B*100),v:money(B)})}${now&&L>0?'<br>'+t('perDay',{v:money(Math.floor(L/dl))}):''}</p>`;
   h+=Object.entries(bud().c||{}).filter(([k,v])=>v>0&&CT[k]).map(([k,v])=>{const x=sum(l.filter(e=>e.c===k),'e');return`<div style="margin-top:10px"><div class="row"><span>${esc(cname(k))}</span><span class="note">${t(x>v?'over':'left',{v:money(Math.abs(v-x))})}</span></div><div class="track ${x>v?'over':''}"><i style="width:${Math.max(0,Math.min(100,x/v*100))}%"></i></div></div>`}).join('')+'</section>'}
  else h+=`<section class="box" style="padding-block:6px"><div class="row"><p>${t('noBudget')}</p><button class="link" data-a="budget">${t('setBudget')}</button></div></section>`;
  if(now)for(const k of['o','c']){const w=bills(k).filter(owes);if(w.length)h+=owSec(k,w,{max:3})}
  return h+(l.length?days(l,{left:runLeft(m)}):`<div class="empty"><h2>${t('emptyT',{m:mName(m)})}</h2><p>${t('emptyP')}</p><button class="go" data-a="new">${t('add')}</button></div>`)},
 assets(){
  const{b}=totals(),row=([k,v])=>{const x=b[k]||0,o=info(k,x);return`<button class="it" data-a="hist" data-v="${esc(k)}">${badge(v)}<span class="t"><span>${esc(aname(k))}</span></span><span class="a" ${x<0?'style="color:var(--red)"':''}>${hid(v.k==='d'?-x:x)}</span>${ico('r','go2')}<span class="dt"><span>${esc([CT[v.pu]?cname(v.pu):'',cname(typeOf(v))].filter(Boolean).join(' · '))}</span>${o.s.length?`<em class="${o.bad?'bad':''}">${esc(o.s.join(' · '))}</em>`:''}${o.p>=0&&!P.hide?`<i class="pg"><i style="width:${Math.min(100,o.p)}%"></i></i>`:''}</span></button>`};
  const sr=a=>swRow(row(a),a[0],'acct','delAcc');
  const as=accs().filter(a=>a[1].k!=='d'),de=accs().filter(a=>a[1].k==='d');const both=['o','c'].map(k=>{const l=bills(k);return owSec(k,[...l.filter(owes),...l.filter(e=>!owes(e)).slice(0,5)],{add:1})}).join('');
  const pt={};for(const[k,v]of as)if(CT[v.pu])pt[v.pu]=(pt[v.pu]||0)+(b[k]||0);const pl=Object.entries(pt).sort((x,y)=>y[1]-x[1]),pm=Math.max(1,...pl.map(x=>x[1]));
  const pur=pl.length?`<section class="box" style="padding-top:14px"><h2>${t('byPurpose')}</h2>${pl.map(([k,v])=>`<div class="rk"><span>${chip(CT[k])}<span class="g"><span><span>${esc(cname(k))}</span><b>${hid(v)}</b></span>${P.hide?'':`<span class="track"><i style="width:${Math.max(0,v/pm*100)}%"></i></span>`}</span></span></div>`).join('')}</section>`:'';
  return alerts(b,'mat')+`<section><div class="row"><h2>${t('assets')}</h2><button class="link" data-a="newAcc" data-v="a">${t('addAccount')}</button></div><div class="list" style="margin-bottom:10px">${as.map(sr).join('')||`<p class="note" style="padding:14px 16px">${t('noAccs')}</p>`}</div><p class="note" style="padding:0 16px">${t('accHint')}</p></section>${pur}
  ${both}
  <section><div class="row"><h2>${t('debts')}</h2><button class="link" data-a="newAcc" data-v="d">${t('addAccount')}</button></div><div class="list">${de.map(sr).join('')||`<p class="note" style="padding:14px 16px">${sym()} 0.00</p>`}</div></section>`},
 calendar(){const m=M(),g=flow(m+'-01',m+'-'+p2(dim(m))),x=g[S.d]||{o:0,i:0,r:[]},o={left:runLeft(m),full:1},
  rows=[...E.filter(e=>e.d===S.d).map(e=>[e.h,e.at,swipe(e,o)]),...x.r.map(q=>[q.p.h,q.p.at,backRow(q)])].sort((a,b)=>(b[0]||'').localeCompare(a[0]||'')||(b[1]||0)-(a[1]||0));
  return grid(m,g)+`<div class="day"><span><b>${S.d===today()?t('today'):fd(S.d,{weekday:'long'})}</b> ${fd(S.d,DM)}</span><span>${[x.i?t('in')+' '+money(x.i):'',x.o?t('out')+' '+money(x.o):''].filter(Boolean).join('  ')}</span></div>`+(rows.length?`<div class="list">${rows.map(q=>q[2]).join('')}</div>`:`<p class="note" style="padding:0 16px">${t('nothingDay')}</p>`)+`<button class="link" style="padding:0 16px" data-a="newOn">${t('addDay')}</button>`},
 stats(){
  const r=period(),k=S.kind,l=within(r.a,r.b),tot=sum(l,k),pr=period(shift(S.d,-1,S.per)),pv=sum(within(pr.a,pr.b),k),y=S.per==='y';
  let h=`<section style="margin-bottom:14px">${seg('per',S.per,[['w',t('week')],['m',t('month')],['y',t('year')]])}<div style="height:10px"></div>${seg('kind',k,[['e',t('expenses')],['i',t('income')]])}</section>`;
  if(!l.some(e=>e.t!=='x'))return h+`<div class="empty"><h2>${t('noStats')}</h2><p></p><button class="go" data-a="new">${t('add')}</button></div>`;
  const T=today(),end=T<r.b&&T>=r.a?T:r.b,nd=Math.round((day(end)-day(r.a))/864e5)+1,X=l.filter(e=>val(e,k)>0),big=[...X].sort((a,b)=>val(b,k)-val(a,k)),df=pv?Math.round((tot-pv)/pv*100):null;
  h+=`<div class="kpi"><div><span>${t(k==='e'?'spent':'received')}</span><b>${money(tot)}</b><span>${df===null?'&nbsp;':t('vsPrev',{p:(df>0?'+':df<0?'−':'')+Math.abs(df)})}</span></div><div><span>${t('dailyAvg')}</span><b>${money(Math.round(tot/nd))}</b><span>${t('found',{n:X.length})}</span></div></div>`;
  const g={},ga={};for(const e of X){const c=CT[e.c]?e.c:'?';g[c]=(g[c]||0)+val(e,k);ga[e.f||'']=(ga[e.f||'']||0)+val(e,k)}
  const rk=Object.entries(g).sort((a,b)=>b[1]-a[1]);let rows=rk.map(([c,v],i)=>[c,c==='?'?t('gone'):cname(c),v,i]);if(rows.length>6)rows=[...rows.slice(0,5),['*',t('others'),rows.slice(5).reduce((s,x)=>s+x[2],0),5]];
  if(tot>0)h+=`<section class="box" style="padding-top:14px"><h2>${t('byCat')}</h2>${pie(rows,tot)}${rk.map(([c,v])=>{const o=CT[c]||CATS.oth;return`<button class="rk ${k==='i'?'inc':''}" data-a="drill" data-v="${esc(c)}"><span>${chip(o)}<span class="g"><span><span>${esc(c==='?'?t('gone'):cname(c))}</span><b>${money(v)}</b></span><span class="track"><i style="width:${v/rk[0][1]*100}%"></i></span></span></span></button>`}).join('')}</section>`;
  const pts=y?[...Array(12)].map((_,i)=>S.d.slice(0,4)+'-'+p2(i+1)):[...Array(S.per==='w'?7:dim(M()))].map((_,i)=>addD(r.a,i));
  const dat=pts.map(p=>{const x=l.filter(e=>e.d.startsWith(p));return[p,sum(x,'e'),sum(x,'i')]}),ci=k==='e'?1:2,mx=Math.max(1,...dat.map(d=>y?Math.max(d[1],d[2]):d[ci]));
  const lab=p=>fd(p,y?{month:'long'}:{weekday:'short',...DM}),bar=(v,c)=>`<i class="${c}" style="height:${v>0?Math.max(1.5,v/mx*100):0}%"></i>`,txt=d=>y?`${t('spent')} ${money(d[1])}, ${t('received')} ${money(d[2])}`:money(d[ci]),hit=dat.find(d=>d[0]===S.hit);
  h+=`<section class="box" style="padding-top:14px"><h2>${t('trend')}</h2><p class="note" aria-live="polite">${hit?esc(lab(hit[0]))+': '+txt(hit):t('tapBar')}</p>${y?`<div class="key"><span><i></i>${t('expenses')}</span><span><i class="b"></i>${t('income')}</span></div>`:''}<div class="ch">${dat.map(d=>`<button data-a="hit" data-v="${d[0]}" aria-pressed="${d[0]===S.hit}" aria-label="${esc(lab(d[0])+': '+txt(d))}">${y?bar(d[1],'')+bar(d[2],'b'):bar(d[ci],k==='i'?'b':'')}</button>`).join('')}</div><div class="ax" aria-hidden="true">${pts.map((p,i)=>`<span>${y?i+1:S.per==='w'?fd(p,{weekday:'narrow'}):i%5?'':i+1}</span>`).join('')}</div></section>`;
  if(S.per==='m')h+=`<section class="box" style="padding-top:14px"><h2>${t('daily')}</h2>${grid(M(),l,'sm')}</section>`;
  const ar=Object.entries(ga).sort((a,b)=>b[1]-a[1]);
  h+=`<section class="box" style="padding-top:14px"><h2>${t('byAcc')}</h2>${ar.map(([a,v])=>`<div class="rk ${k==='i'?'inc':''}"><span>${badge(AC[a]||{bk:'other'})}<span class="g"><span><span>${esc(aname(a))}</span><b>${money(v)}</b></span><span class="track"><i style="width:${v/ar[0][1]*100}%"></i></span></span></span></div>`).join('')}</section>`;
  return h+`<h2 style="padding:0 16px 8px">${t('top')}</h2><div class="list">${big.slice(0,5).map(e=>item(e,{date:1})).join('')}</div>`}
};
let tabAt=0;
function head(){
 const T=S.tab,r=T==='stats'?period():period(S.d,'m'),l=within(r.a,r.b),o=sum(l,'e'),i=sum(l,'i');let a='spent',f=money(o),two=[['received',money(i)],['balance',money(i-o)]];
 if(T==='assets'){const x=totals();a='netWorth';f=hid(x.as-x.de);two=[['totalAssets',hid(x.as)],['debts',hid(x.de)]]}
 else if(T==='calendar'){const g=flow(r.a,r.b),x=flowSum(g,'o'),y=flowSum(g,'i');a='hOut';f=money(x);two=[['hIn',money(y)],['balance',money(y-x)]]}
 else if(T==='stats'&&S.kind==='i'){a='received';f=money(i);two=[['spent',money(o)],['balance',money(i-o)]]}
 const go=(v,k,n)=>`<button data-a="mv" data-v="${v}" aria-label="${t(k)}">${ico(n)}</button>`;
 $('top').innerHTML=`<div class="bar">${T==='assets'?'<span></span><span></span>':`<div class="cap">${go(-1,'prev','l')}${go(1,'next','r')}</div><button class="m" data-a="month">${esc(r.l)}</button>`}<div class="cap"><button data-a="find" aria-label="${t('search')}">${ico('find')}</button><button data-a="set" aria-label="${t('settings')}">${ico('gear')}</button></div></div>`;
 $('big').innerHTML=`<small>${esc(fd(today(),{weekday:'long',day:'numeric',month:'long'}))}</small>${t(T)}`;
 $('fig').innerHTML=`<small>${t(a)}</small><b class="n" style="--n:${Math.max(12,f.length)}">${f}</b><div class="two">${two.map(([n,v])=>`<span>${t(n)}<b>${v}</b></span>`).join('')}</div>${T==='assets'?`<button class="eye" data-a="hide" aria-label="${t(P.hide?'show':'hide')}">${ico(P.hide?'noeye':'eye')}</button>`:''}`;
 const at=TABS.findIndex(([k])=>k===T),was=tabAt;tabAt=at;$('nav').innerHTML=`<div class="tabs"><i class="lens${was===at?'':' go2'}" style="--a:${was};--b:${at}"></i>${TABS.map(([k,n])=>`<button data-a="tab" data-v="${k}" ${k===T?'aria-current="page"':''}>${ico(n)}${t(k)}</button>`).join('')}</div><button class="add" data-a="new" aria-label="${t('add')}">${ico('plus')}</button>`;
}
function render(){
 const f=document.activeElement,key=f?.dataset?.a&&$('view').contains(f)?[f.dataset.a,f.dataset.v]:null;
 head();$('view').innerHTML=V[S.tab]();
 if(key)[...$('view').querySelectorAll('[data-a]')].find(b=>b.dataset.a===key[0]&&b.dataset.v===key[1])?.focus({preventScroll:true});
 if($('find').open)results();if($('set').open)settings();if($('sub').open&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName||''))drawSub();if($('entry').open)left();
}

/* ---------- entry sheet ---------- */
let D=null;
const calc=s=>{let n=0;for(const m of s.matchAll(/([+−]?)(\d*\.?\d*)/g))if(m[2]&&m[2]!=='.')n+=(m[1]==='−'?-1:1)*Math.round(parseFloat(m[2])*100);return n};
function openEntry(d){
 const f=defAcc();D={id:null,t:'e',x:'',c:'food',f,to:accs().find(a=>a[0]!==f)?.[0],n:'',d:null,h:null,rp:'',cl:null,p:null,pb:null,...d};
 if(D.t!=='x'&&!CT[D.c])D.c=cats(D.t)[0]?.[0];
 $('nt').value=D.n||'';$('dt').value=(D.d||today())+'T'+(D.h||nowH());$('rp').value='';$('bR').hidden=!!D.id;drawEntry();if(!$('entry').open)$('entry').showModal();$('cats').scrollTo(0,0);if(D.id)$('cats').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'});
}
const acOpts=s=>(AC[s]?'':`<option value="" selected>${esc(aname(s))}</option>`)+Object.entries(AC).filter(([k,v])=>!v.hid||k===s).sort((a,b)=>(a[1].o??99)-(b[1].o??99)).map(([k])=>`<option value="${esc(k)}" ${k===s?'selected':''}>${esc(aname(k))}</option>`).join('');
function drawEntry(){
 $('types').innerHTML=[['e','expense'],['i','income'],['x','transfer']].map(([v,n])=>`<button data-a="type" data-v="${v}" aria-pressed="${v===D.t}">${t(n)}</button>`).join('');
 $('eDel').hidden=!D.id;$('eT').textContent=t(D.id?'editEntry':'newEntry');
 const x=D.t==='x',cs=cats(D.t);if(!x&&CT[D.c]?.hid)cs.push([D.c,CT[D.c]]);
 $('cats').innerHTML=x?`<div class="list"><label class="f"><span>${t('from')}</span><select id="tf">${acOpts(D.f)}</select></label><label class="f"><span>${t('to')}</span><select id="tt">${acOpts(D.to)}</select></label></div>`:cs.map(([k,c])=>`<button data-a="pick" data-v="${esc(k)}" aria-pressed="${k===D.c}">${chip(c)}${esc(cname(k))}</button>`).join('')+`<button data-a="cat"><span class="ic" style="background:var(--fill);color:var(--ink)">${ico('plus')}</span>${t('new')}</button>`;
 $('ac').innerHTML=acOpts(D.f);$('ac').hidden=x;$('owe').hidden=D.t!=='e';marks();amount();topN();
}
function owe(){const c=D.cl,k=c&&kind(c),x=Math.max(0,calc(D.x)),b=c&&GR[c.g],a=c?c.a??x:0,g=paid(c&&{...c,a});$('owe').innerHTML=[['o','ppl'],['c','claim']].map(([q,i])=>{const on=k===q;return`<button data-a="claimForm" data-v="${q}" class="${on?'on':''}" aria-label="${tc('claim',q)}">${ico(i)}<span>${on&&b?esc(b.n):tc('claim',q)}</span>${on?`<b>${g&&a<=g?'✓':money(a-g)}</b>`:''}</button>`}).join('')}
/* options under the note box while it is in use: the three notes used most for this kind of entry, or the ones matching what you type.
   The latest spelling wins, and so does the more recent note in a tie. */
let NT=[],ntNew=false;
function topN(){const g={};for(const e of E){const n=e.t===D.t&&e.n?.trim();if(n)(g[n.toLowerCase()]??={n,c:0}).c++}NT=Object.values(g).sort((a,b)=>b.c-a.c).map(x=>x.n);topOn()}
function topOn(){const v=$('nt').value.trim().toLowerCase(),l=NT.filter(n=>n.toLowerCase()!==v&&(!ntNew||n.toLowerCase().includes(v))).slice(0,3);$('ofn').hidden=!l.length;$('ofn').innerHTML=l.map(n=>`<button type="button" data-a="useN" data-v="${esc(n)}">${esc(n)}</button>`).join('')}
function useN(v){const n=$('nt');n.value=v;ntNew=false;n.blur();topOn()}
/* the sheet makes room as soon as the box is tapped, before the keyboard is up, so iPhone has nothing to push aside */
let ntT=null;
$('nt').addEventListener('focus',()=>{clearTimeout(ntT);ntNew=false;topOn();$('entry').classList.add('noting')});
$('nt').addEventListener('blur',()=>{ntT=setTimeout(()=>$('entry').classList.remove('noting'),150)});
$('nt').addEventListener('input',()=>{ntNew=true;topOn()});
/* keeps the keyboard, and so the layout, still while one is tapped */
$('ofn').addEventListener('mousedown',e=>e.preventDefault());
function marks(){
 owe();$('bR').firstElementChild.innerHTML=ico('loop');$('bR').classList.toggle('on',!!$('rp').value);
 $('bP').innerHTML=ico('cam');$('bP').classList.toggle('on',!!(D.p||D.pb));const d=D;if(D.pb)$('bP').innerHTML=`<img src="${D.pu}" alt="">`;else if(D.p)getPhoto(D.p).then(u=>{if(u&&D===d&&!D.pb)$('bP').innerHTML=`<img src="${u}" alt="">`});
}
function amount(){const s=/\d[+−]/.test(D.x);$('amt').innerHTML=(s?`<small>${esc(D.x)}</small>`:'')+`<span>${s||!D.x?money(calc(D.x)):esc(sym()+(/[A-Z]$/.test(sym())?' ':'')+D.x)}</span>`;left();owe()}
function left(){
 const B=bud().all,a=Math.max(0,calc(D.x)),m=$('dt').value.slice(0,7)||today().slice(0,7);let s='',bad=false;
 if(B&&D.t==='e'){const c=!D.cl?0:D.cl.g?Math.min(a,BK[D.id]||0):Math.min(a,paid({...D.cl,a:D.cl.a??a})),L=B-sum(inM(m).filter(e=>e.id!==D.id),'e')-(a-c);bad=L<0;s=t(bad?'bAfterOver':'bAfter',{v:money(Math.abs(L))})}
 $('left').textContent=s;$('left').classList.toggle('bad',bad);
}
function key(k){
 if(k==='del')D.x=D.x.slice(0,-1);else if(k==='+'||k==='−'){if(!D.x)return;D.x=D.x.replace(/[+−.]$/,'')+k}
 else{const n=D.x.split(/[+−]/).pop();if(k==='.'&&n.includes('.')||/\.\d\d$/.test(n)||k!=='.'&&!n.includes('.')&&n.length>8)return;if(n==='0'&&k!=='.')D.x=D.x.slice(0,-1);D.x+=k==='.'&&!n?'0.':k}
 amount();
}
function saveEntry(again){
 const a=calc(D.x);if(a<=0)return toast(t('needAmt'));if(D.t==='x'&&(!D.to||!D.f||D.f===D.to))return toast(t('needTwo'));
 const old=D.id?DB.e[D.id]:null,d=D.d||today(),h=D.h||(D.d?$('dt').value.slice(11,16):nowH())||'12:00';
 const v={t:D.t,a,c:D.t==='x'?null:D.c,f:D.f||null,to:D.t==='x'?D.to:null,n:$('nt').value.trim(),d,h,at:old?.at||Date.now()},id=D.id||nid(),ops=[];
 if(D.t==='e'&&D.cl){const c=D.cl.a??a;if(c>a)return toast(tc('claimBig',kind(D.cl)));if(paid({...D.cl,a:c})>c)return toast(t('psBig'));if((D.cl.pp||[]).reduce((q,p)=>q+(p.a||0),0)>c)return toast(t('ppOver'));v.cl={...D.cl,a:c,w:D.cl.w||'',fl:D.cl.a==null||undefined};if(!v.cl.fl)delete v.cl.fl}
 if(old?.r)v.r=old.r;if(old?.auto)v.auto=1;
 if(D.pb){v.p=nid();keepPhoto(v.p,D.pb)}else if(D.p)v.p=D.p;
 const f=$('rp').value;if(f&&!D.id){const r=nid(),dd=+d.slice(8);v.r=r;ops.push(['ru',r,{f,dd,next:step(d,f,dd),v:{t:v.t,a,c:v.c,f:v.f,to:v.to,n:v.n,h}}])}
 ops.push(['e',id,v]);if(D.inb)ops.push(['inb',D.inb,{x:1}]);
 P.last=D.f;ls('prefs',P);const again0={t:D.t,c:D.c,f:D.f,to:D.to,d:D.d,h:D.h};if(!again)$('entry').close();
 if(!D.id&&!again)S.d=d;put(...ops);if(f)due();
 const B=bud().all,L=B?B-sum(inM(d.slice(0,7)),'e'):0;
 toast(t('saved',{n:ename(v),v:money(a)})+(B&&v.t==='e'?' · '+t(L<0?'bOver':'bLeft',{v:money(Math.abs(L))}):''));if(again)openEntry(again0);
}
function rm(id){const o=DB.e[id];if(!o||o.x)return;put(['e',id,{x:1,d:o.d}]);toast(t('deleted'),()=>put(['e',id,o]))}
/* BX: the most that can be owed here; FK: claim or others */
let PS=[],psId=null,BX=()=>0,FK='o';
const psList=()=>PS.map((p,i)=>`<div class="f"><span>${p.w?`<b>${esc(p.w)}</b>`:''}<small>${esc(fd(p.d,DM)+' · '+aname(p.to))}</small></span><b>${hid(p.a)}</b><button type="button" class="x" data-a="psRm" data-v="${i}" aria-label="${t('delete')}">${ico('bin')}</button></div>`).join('');
const psSum=()=>PS.reduce((s,p)=>s+p.a,0);
/* the part both forms share: what came back already, and one more payment */
const pwOpts=(c,l,now)=>{const n=ppl(c).filter(p=>p.n);return`<option value="">${t('ppNone')}</option>`+n.map(p=>{const x=pLeft(c,p,l);return`<option value="${esc(p.n)}" ${p.n===now?'selected':''}>${esc(p.n)}${x==null?'':' · '+(x?esc(hid(x)):'✓')}</option>`}).join('')};
/* the next person who has not paid everything */
const pNext=(c,l)=>{const n=ppl(c).filter(p=>p.n);return n.find(p=>pLeft(c,p,l)>0)||n.find(p=>p.a==null)||null};
const psHtml=(f,v,c)=>`<div class="list" id="psL" ${PS.length?'':'hidden'}>${psList()}</div>`+grp(`<label class="f" id="pwF" ${ppl(c).length&&!(FK==='c'&&ppl(c).length<2)?'':'hidden'}><span>${t('ppPaid')}</span><select name="pw">${pwOpts(c,PS,v?pNext(c,PS)?.n:'')}</select></label>`+fld('pa',tc('psNow',FK),v?dec(v):'','inputmode="decimal" placeholder="0.00"')+`<label class="f"><span>${tc('gotTo',FK)}</span><select name="pt">${acOpts(AC[f]&&!AC[f].hid?f:defAcc())}</select></label>`+fld('pd',t('matDate'),today(),'type="date"'));
/* adds the new payment to the list; false when something is wrong */
function psRead(d,max){const s=d.get('pa').trim();if(!isNum(s)||/[-−]/.test(s))return toast(t('needNum')),false;const a=toC(s||'0'),dt=validD(d.get('pd'))?d.get('pd'):today(),l=[...PS];
 if(a>0){const wf=$('frmB').elements.pw;if(!wf.value&&!$('pwF').hidden){if(wf.options.length>2)return toast(t('ppNone')),false;wf.selectedIndex=1}if(!AC[d.get('pt')])return toast(t('rtPick')),false;l.push({a,...($('frmB').elements.pw.value?{w:$('frmB').elements.pw.value}:{}),to:d.get('pt'),d:dt,h:dt===today()?nowH():'12:00',at:Date.now()})}
 if(max&&l.reduce((s,p)=>s+p.a,0)>max)return toast(t('psBig')),false;return l}
/* one person: name and share. data-o keeps the name they were saved under, so earlier payments follow a rename */
const ppRow=(p={},o='')=>`<div class="f pp" data-o="${esc(o)}"><input name="pn" value="${esc(p.n||'')}" maxlength="30" autocomplete="off" placeholder="${t('ppName')}" aria-label="${t('ppName')}"><input name="px" value="${p.a!=null?dec(p.a):''}" inputmode="decimal" autocomplete="off" placeholder="${t('ppShare')}" aria-label="${t('ppShare')}"><button type="button" class="x" data-a="ppRm" aria-label="${t('remove')}">${ico('bin')}</button></div>`;
const ppRows=()=>[...document.querySelectorAll('#ppL .pp')].map(e=>({n:e.querySelector('[name=pn]').value.trim(),s:e.querySelector('[name=px]').value.trim(),o:e.dataset.o,e}));
/* keeps the "who paid" choice and the total in step with the people above */
function ppSync(){const l=ppRows(),c={pp:l.filter(p=>p.n).map(p=>({n:p.n,a:p.s&&isNum(p.s)?toC(p.s):null}))},w=$('frmB').elements.pw,now=w.value;w.innerHTML=pwOpts(c,PS,now);$('pwF').hidden=!c.pp.length||FK==='c'&&l.length<2;if(FK==='c'&&l.length===1&&c.pp.length)w.selectedIndex=1;$('ppE').hidden=l.length<2;
 const sh=c.pp.reduce((s,p)=>s+(p.a||0),0),x=BX();$('f-a').placeholder=sh?dec(sh):x>0?dec(x):t('fullAmt')}
function ppAdd(n=''){const l=ppRows();if(FK==='c'&&l.length===1&&n){l[0].e.querySelector('[name=pn]').value=n;return ppSync()}const e=n&&l.find(p=>!p.n&&!p.s);if(n&&l.some(p=>p.n===n))return;if(e)e.e.querySelector('[name=pn]').value=n;else $('ppL').insertAdjacentHTML('beforeend',ppRow({n}));ppSync();if(!n)$('ppL').lastElementChild.querySelector('input').focus()}
/* shares the total out to the cent; the first few people take any odd cents */
function ppEq(){const l=ppRows(),s=$('f-a').value.trim(),v=s&&isNum(s)?toC(s):BX();if(v<=0)return toast(t('needAmt'));const q=Math.floor(v/l.length),m=v-q*l.length;l.forEach((p,i)=>{p.e.querySelector('[name=px]').value=dec(q+(i<m?1:0))});$('f-a').value=dec(v);ppSync()}
/* people, shares and repayments: the same for one expense and for a combined bill */
function oweHtml(c,f,a){
 const l=ppl(c),one=FK==='c'&&l.length<2,known=[...new Set([...(FK==='o'?[...Object.values(GR),...E].flatMap(e=>(e.cl?.pp||[]).map(p=>p.n)).filter(n=>!isCo(n)).slice(0,40):[]),...cats('w').filter(([k])=>FK==='o'?!CO.includes(k):k!=='wfri').map(([k])=>cname(k))])].slice(0,9);
 return grp(fld('a',tc('claimAmt',FK),a,'inputmode="decimal"'))+`<h2 class="sh">${tc('claimWho',FK)}</h2><div class="list ${one?'one':''}" id="ppL">${(l.length?l:[{}]).map(p=>ppRow(one?{n:p.n}:p,p.n||'')).join('')}</div><div class="whos">${FK==='o'?`<button type="button" class="pill on" data-a="ppAdd">${t('ppAdd')}</button>`:''}<button type="button" class="pill on" id="ppE" data-a="ppEq">${t('ppEq')}</button>${known.map(n=>`<button type="button" class="pill" data-a="who" data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div><h2 class="sh">${tc('psGot',FK)}</h2>${psHtml(f,0,c)}<p class="note">${tc('claimsHint',FK)}${FK==='o'?' '+t('ppHint'):''}</p>`}
/* reads them back; nothing when something is wrong (a message says what) */
function oweRead(d){
  const s=d.get('a').trim(),x=BX(),rows=ppRows().filter(p=>p.n||p.s);if(!isNum(s))return toast(t('needNum'));
  for(const p of rows){if(!p.n)return toast(t('ppNeed'));if(!isNum(p.s)||/[-−]/.test(p.s))return toast(t('needNum'))}
  if(new Set(rows.map(p=>p.n)).size<rows.length)return toast(t('ppDup'));
  const pp=rows.map(p=>({n:p.n,a:p.s?toC(p.s):null})),sh=pp.reduce((q,p)=>q+(p.a||0),0),a=s?toC(s):sh&&pp.every(p=>p.a!=null)?sh:null,top=a??x;
  if(a!==null&&a<=0)return toast(t('needAmt'));if(top>0&&sh>top)return toast(t('ppOver'));if(x>0&&a>x)return toast(tc('claimBig',FK));
  ppSync();const ps=psRead(d,top);if(!ps)return;return{a,w:pp.map(p=>p.n).join(', '),...(pp.length?{pp}:{}),...(ps.length?{ps:ps.map(p=>{const q=p.w&&rows.find(o=>o.o&&o.o===p.w);return q?{...p,w:q.n}:p})}:{})}}
function claimForm(k){
 const c=D.cl,b=c&&GR[c.g];BX=()=>Math.max(0,calc(D.x));
 /* already part of a combined bill: only this expense's amount is set here */
 if(b)return form(b.n,grp(fld('a',t('gPart'),c.a!=null&&!c.fl?dec(c.a):'',`inputmode="decimal" placeholder="${BX()?dec(BX()):t('fullAmt')}"`))+`<p class="note">${t('gPartHint')}</p>`,d=>{const s=d.get('a').trim(),a=s?toC(s):null;if(!isNum(s))return toast(t('needNum'));if(a!==null&&a<=0)return toast(t('needAmt'));if(BX()&&a>BX())return toast(t('claimBig'));const{fl,...q}=c;D.cl={...q,a};marks();left();return true},()=>{D.cl={a:c.fl?null:c.a,w:'',k:'o'};marks();left()},t('gOut'));
 FK=k==='c'?'c':'o';PS=pays(c).map(p=>({...p}));
 form(tc('claim',FK),oweHtml(c,D.f,c&&c.a!=null&&!c.fl?dec(c.a):''),d=>{const v=oweRead(d);if(!v)return;D.cl={...v,k:FK};marks();left();return true},c?()=>{D.cl=null;marks();left()}:null,tc('notClaim',FK));
 $('ppL').oninput=ppSync;ppSync()}

/* ---------- combined bills ---------- */
let GB=null;
const gE=x=>E.find(e=>e.id===x.id),gMax=()=>GB.es.reduce((q,x)=>q+(gE(x)?.a||0),0);
function gDraw(){$('gbL').innerHTML=GB.es.map(x=>{const e=gE(x);return e?`<div class="it">${chip(cat(e))}<span class="t"><span>${esc(e.n||ename(e))}</span><span>${esc(fd(e.d,DM)+' · '+aname(e.f))}</span></span><span class="a">${hid(e.a)}</span><button type="button" class="x" data-a="gbRm" data-v="${esc(e.id)}" aria-label="${t('gOut')}">${ico('bin')}</button></div>`:''}).join('')+`<button type="button" class="it cmb" data-a="gPick">${ico('plus')}<span class="t"><span>${t('gAdd')}</span></span></button>`}
/* id: an existing combined bill, or none for a new one; ids: records to put in it */
function billForm(id,ids){
 const b=GR[id];if(id&&!b)return;FK='o';GB={id:b?id:'bill_'+nid(),es:(b?b.es:[]).map(e=>({id:e.id,a:e.cl.a})),gone:[],abs:[]};BX=gMax;PS=b?b.cl.ps.map(p=>({...p})):[];
 form(t(b?'gEdit':'gCombine'),grp(fld('gn',t('gName'),b?.v.n||'',`maxlength="40" placeholder="${t('gNameP')}"`))+`<h2 class="sh">${t('gRecs')}</h2><div class="list" id="gbL"></div>`+oweHtml(b?.cl,b?.cl.ps.at(-1)?.to,b?dec(b.cl.a):''),d=>{
  if(!GB.es.length)return toast(t('gNeed'));const v=oweRead(d);if(!v)return;const am=gSplit(v.a??gMax()),ops=[];
  GB.es.forEach((x,i)=>ops.push(['e',x.id,{...DB.e[x.id],cl:{a:am[i],w:'',k:'o',g:GB.id,...(am[i]===gE(x).a?{fl:true}:{})}}]));
  for(const x of GB.gone)if(DB.e[x.id])ops.push(['e',x.id,{...DB.e[x.id],cl:{a:x.a,w:'',k:'o',...(x.a===gE(x)?.a?{fl:true}:{})}}]);
  for(const k of GB.abs)ops.push(['set',k,{v:null}]);ops.push(['set',GB.id,{v:{n:d.get('gn').trim(),pp:v.pp||[],ps:v.ps||[]}}]);
  const old=was(ops);put(...ops);const B=GR[GB.id],l=owes(B);toast(l?t('claiming',{v:money(l)}):t('claimed',{v:money(B.cl.a)}),()=>put(...old));return true},b?()=>delClaim(id):null,t('gDel'));
 gDraw();$('ppL').oninput=ppSync;if(ids)gMerge(ids);ppSync()}
const was=ops=>ops.map(([c,i])=>[c,i,DB[c][i]||(c==='set'?{v:null}:{x:1})]);
/* how much of each expense is owed. Untouched when the total is the same; otherwise shared out by size, to the cent */
function gSplit(T){const now=GB.es.map(x=>x.a),all=gMax();if(now.reduce((a,b)=>a+b,0)===T)return now;const mx=GB.es.map(x=>gE(x).a),o=mx.map(a=>Math.floor(T*a/all));let m=T-o.reduce((a,b)=>a+b,0);for(let i=0;m>0;i=(i+1)%o.length)if(o[i]<mx[i]){o[i]++;m--}return o}
/* adds expenses or whole bills; their people and repayments come along */
function gMerge(ids){
 const f=$('f-a'),t0=f.value.trim()&&isNum(f.value)?toC(f.value):GB.es.reduce((q,x)=>q+x.a,0);let add=0;
 for(const id of ids){const b=GR[id],e=b||E.find(x=>x.id===id);if(!e)continue;const c=e.cl;
  for(const x of b?b.es:[e]){const a=x.cl?x.cl.a:x.a;GB.es.push({id:x.id,a});GB.gone=GB.gone.filter(g=>g.id!==x.id);add+=a}
  if(b)GB.abs.push(id);if(!c)continue;PS.push(...pays(c).map(p=>({...p})));
  for(const p of ppl(c)){const q=ppRows().find(r=>r.n===p.n);if(q){if(q.s&&p.a!=null)q.e.querySelector('[name=px]').value=dec(toC(q.s)+p.a);else q.e.querySelector('[name=px]').value=''}else{const z=ppRows().find(r=>!r.n&&!r.s);if(z)z.e.remove();$('ppL').insertAdjacentHTML('beforeend',ppRow(p,p.n))}}}
 f.value=dec(t0+add);gDraw();$('psL').innerHTML=psList();$('psL').hidden=!PS.length;ppSync()}
function gbRm(id){const x=GB.es.find(x=>x.id===id),e=x&&gE(x);if(!x)return;GB.es=GB.es.filter(y=>y!==x);if(e?.cl)GB.gone.push(x);const f=$('f-a');if(f.value.trim()&&isNum(f.value)){const v=Math.min(toC(f.value)-x.a,gMax());f.value=v>0?dec(v):''}gDraw();ppSync()}
/* choosing what to combine */
let PK=null;
function gPick(){
 const inF=$('frm').open;PK={s:new Set,inF};const has=new Set(inF?GB.es.map(x=>x.id):[]);
 const row=(id,ic,n,sub,a)=>`<button class="it pk" data-a="gTick" data-v="${esc(id)}" aria-pressed="${PK.s.has(id)}"><i class="ck">${ico('ok')}</i>${ic}<span class="t"><span>${esc(n)}</span><span>${esc(sub)}</span></span><span class="a">${hid(a)}</span></button>`;
 openSub(t('gPick'),()=>{const B=bills('o').filter(b=>owes(b)&&!has.has(b.id)&&!(inF&&(b.id===GB.id||GB.abs.includes(b.id)))),X=E.filter(e=>e.t==='e'&&!e.cl&&!has.has(e.id)).slice(0,200);
  return`<p class="note" style="padding:0 16px 10px">${t('gPickHint')}</p><input class="fi" id="pkQ" type="search" placeholder="${t('search')}" aria-label="${t('search')}" autocomplete="off">${B.length?`<h2 class="sh">${t('claims')}</h2><div class="list">${B.map(b=>row(b.id,chip({i:'ppl',p:2}),b.n||ename(b),b.g?t('gN',{n:b.es.length}):[fd(b.d,DM),aname(b.f),b.cl.w].filter(Boolean).join(' · '),b.cl.a)).join('')}</div>`:''}<h2 class="sh">${t('expenses')}</h2><div class="list">${X.map(e=>row(e.id,chip(cat(e)),e.n||ename(e),fd(e.d,DM)+' · '+aname(e.f),e.a)).join('')||`<p class="note" style="padding:14px 16px">${t('hNone')}</p>`}</div><button class="wide p" id="pkGo" data-a="pkGo">${t('gGo',{n:PK.s.size})}</button>`});
 $('subB').oninput=()=>{const q=$('pkQ').value.trim().toLowerCase();for(const e of $('subB').querySelectorAll('.pk'))e.hidden=!!q&&!e.innerText.toLowerCase().includes(q)&&!PK.s.has(e.dataset.v)};pkBtn()}
const pkBtn=()=>{const b=$('pkGo');b.textContent=t('gGo',{n:PK.s.size});b.disabled=PK.s.size<(PK.inF?1:2)};
function gTick(id,b){PK.s.has(id)?PK.s.delete(id):PK.s.add(id);b.setAttribute('aria-pressed',PK.s.has(id));pkBtn()}
function pkGo(){const l=[...PK.s];$('sub').close();if(PK.inF)return gMerge(l);const g=l.find(x=>GR[x]);billForm(g,l.filter(x=>x!==g))}
function got(id){
 const e=bill(id);if(!e)return;const k=FK=kind(e.cl);PS=[...pays(e.cl)];psId=id;const o=owes(e);
 form(tc('psT',k),grp(`<div class="f"><span>${tc('claimAmt',k)}</span><b>${hid(e.cl.a)}</b></div><div class="f"><span>${tc('psLeft',k)}</span><b id="psO">${hid(o)}</b></div>`)+`<div class="list" id="ppS"></div>`+psHtml(pays(e.cl).at(-1)?.to||e.f,o,e.cl),d=>{
  const ps=psRead(d,e.cl.a);if(!ps)return;const{dn,to,ps:_,...c}=e.cl;const op=e.g?['set',id,{v:{...e.v,ps}}]:['e',id,{...DB.e[id],cl:{...c,k,...(ps.length?{ps}:{})}}],old=was([op]);put(op);const l=Math.max(0,e.cl.a-ps.reduce((s,p)=>s+p.a,0));toast(l?tc('claiming',k,{v:money(l)}):tc('claimed',k,{v:money(e.cl.a)}),()=>put(...old));return true});ppStat(e);
 const w=$('frmB').elements.pw,fill=()=>{const p=ppl(e.cl).find(p=>p.n===w.value),rest=Math.max(0,e.cl.a-psSum()),x=p&&pLeft(e.cl,p,PS),v=x!=null?Math.min(x,rest):p&&ppl(e.cl).length>1?0:rest;$('f-pa').value=v?dec(v):''};w.onchange=fill;fill()}
/* each person's share, what they paid and what is left */
function ppStat(e){const l=ppl(e.cl),b=$('ppS');b.hidden=!l.length;b.innerHTML=l.map(p=>{const g=PS.filter(x=>x.w===p.n).reduce((s,x)=>s+x.a,0),x=pLeft(e.cl,p,PS);return`<div class="f"><span>${esc(p.n)}${p.a!=null?`<small>${esc(t('psOf',{v:hid(g),t:hid(p.a)}))}</small>`:''}</span><b class="${x===0?'in':''}">${x==null?hid(g):x?hid(x):t('ppDone')}</b></div>`}).join('')}
function psRm(i){PS.splice(+i,1);$('psL').innerHTML=psList();$('psL').hidden=!PS.length;if($('psO')){const e=bill(psId);if(e){$('psO').textContent=hid(Math.max(0,e.cl.a-psSum()));ppStat(e);const w=$('frmB').elements.pw;w.innerHTML=pwOpts(e.cl,PS,w.value);w.onchange()}}else if($('ppL'))ppSync()}

/* ---------- account history: everything in and out, with the balance after each ---------- */
function moves(k){
 const l=[],a=AC[k],add=(v,e,o)=>l.push({v,d:e.d,h:e.h||'12:00',at:e.at||0,...o});
 for(const e of E){if(e.f===k)add(e.t==='i'?e.a:-e.a,e,{e});if(e.t==='x'&&e.to===k)add(e.a,e,{e});for(const p of pays(e.cl))if(p.to===k)add(p.a,p,{e,p})}
 for(const g in GR)for(const p of GR[g].cl.ps)if(p.to===k)add(p.a,p,{e:GR[g],p});
 let b=a.b||0;for(const j of a.adj||[]){b-=j.a;add(j.a,j,{j})}
 l.sort((x,y)=>(x.d+x.h).localeCompare(y.d+y.h)||x.at-y.at);const b0=b;for(const m of l)m.b=b+=m.v;return{l:l.reverse(),b0,b}}
/* the account's own page: balance, details, and a button each for the history and for editing */
function hist(k){openSub(aname(k),()=>{
 const a=AC[k];if(!a)return'';const b=balances()[k]||0,s=a.k==='d'?-1:1,o=info(k,b);
 return`<div class="hb">${badge(a)}<span>${t(s<0?'owedNow':'balNow')}</span><b>${hid(b*s||0)}</b></div>${o.s.length?`<p class="note" style="padding:0 16px 14px">${esc(o.s.join(' · '))}</p>`:''}<div class="list">${nav('histGo',t('hist'),'','',esc(k))}${nav('acct',t('editAccount'),'','',esc(k))}</div>`})}
/* one month at a time; months without any movement are skipped */
let HM='';
function histGo(k){HM='';openSub(t('hist'),()=>{
 const a=AC[k];if(!a)return'';const{l}=moves(k),s=a.k==='d'?-1:1,ms=[...new Set(l.map(m=>m.d.slice(0,7)))];
 if(!ms.length)return`<p class="note" style="padding:6px 16px 14px">${t('hNone')}</p>`;
 if(!ms.includes(HM))HM=ms.find(m=>m<=(HM||today().slice(0,7)))||ms.at(-1);
 const x=ms.indexOf(HM),L=l.filter(m=>m.d.startsWith(HM)),up=L.reduce((q,m)=>q+Math.max(0,m.v),0),dn=L.reduce((q,m)=>q+Math.max(0,-m.v),0),first=L.at(-1),go=(m,n,i)=>`<button class="x" data-a="histM" data-v="${m||''}" ${m?'':'disabled'} aria-label="${t(n)}">${ico(i)}</button>`;
 return`<div class="hm">${go(ms[x+1],'prev','l')}<b>${esc(mName(HM))}</b>${go(ms[x-1],'next','r')}</div><div class="kpi"><div><span>${t('hIn')}</span><b class="in">${hid(up)}</b></div><div><span>${t('hOut')}</span><b>${hid(dn)}</b></div></div><div class="list">${L.map(m=>{
  const e=m.e,n=m.j?t('hAdj'):m.p?tc('psIn',kind(e.cl)):e.t==='x'?(e.f===k?'→ '+aname(e.to):'← '+aname(e.f)):e.n||ename(e),sub=[fd(m.d,DM),m.p?m.p.w||e.cl.w||e.n||ename(e):e?.t==='x'?t('transfer'):''].filter(Boolean).join(' · '),tag=m.j?'div':'button';
  return`<${tag} class="it" ${m.j?'':`data-a="${e.g?'billForm':'edit'}" data-v="${esc(e.id)}"`}>${m.j?`<span class="ic" style="background:var(--fill);color:var(--ink)">${ico('pen')}</span>`:chip(m.p?{i:'back',p:2}:cat(e))}<span class="t"><span>${esc(n)}</span><span>${esc(sub)}</span></span><span class="a ${m.v>0?'in':''}">${P.hide?hid(m.v):money(m.v,1)}<small>${t(s<0?'hOwed':'hBal',{v:hid(m.b*s||0)})}</small></span></${tag}>`}).join('')}<div class="it"><span class="t"><span class="mu">${t('hStart')}</span></span><span class="a mu">${hid((first.b-first.v)*s||0)}</span></div></div>`});subUp=()=>hist(k)}

/* ---------- photo and crop ---------- */
let onPick=null,CR=null;
async function photo(){
 const d=D;onPick=b=>{D.pb=b;D.pu=URL.createObjectURL(b);marks();photo()};
 const has=D.pb||D.p,u=D.pb?D.pu:D.p?await getPhoto(D.p):null;if(D!==d)return;
 $('photoB').innerHTML=(u?`<img src="${u}" alt="${t('photo')}">`:has?`<p class="note">${t('noPhoto')}</p>`:'')+`<button class="wide b" data-a="pickF" data-v="fCam">${t('takePhoto')}</button><button class="wide b" data-a="pickF" data-v="fGal">${t('choosePhoto')}</button>`+(u?`<button class="wide b" data-a="recrop">${t('cropAgain')}</button>`:'')+(has?`<button class="wide" data-a="noPh">${t('remove')}</button>`:'');
 if(!$('photo').open)$('photo').showModal();
}
async function openCrop(src,sq,cb){
 const im=new Image;im.src=typeof src==='string'?src:URL.createObjectURL(src);try{await im.decode()}catch{return toast(t('badPhoto'))}
 const k=Math.min(1,1800/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
 CR={c,sq,cb};$('whole').hidden=!!sq;if(!$('crop').open)$('crop').showModal();stage();
}
function stage(){
 const{c,sq}=CR,W=$('stage').parentElement.clientWidth-32,H=innerHeight*.5,k=Math.min(W/c.width,H/c.height),w=c.width*k,h=c.height*k;
 Object.assign(CR,{k,w,h});$('stage').style.width=w+'px';$('stage').style.height=h+'px';const m=Math.min(w,h);
 CR.r=sq?{x:(w-m)/2,y:(h-m)/2,w:m,h:m}:{x:w*.06,y:h*.06,w:w*.88,h:h*.88};
 $('stage').replaceChildren(c);const e=document.createElement('div');e.id='rect';e.innerHTML='<i data-c="0"></i><i data-c="1"></i><i data-c="2"></i><i data-c="3"></i>';$('stage').append(e);rect();
}
const rect=()=>{const{r}=CR,s=$('rect').style;s.left=r.x+'px';s.top=r.y+'px';s.width=r.w+'px';s.height=r.h+'px'};
{let g=null;const S0=$('stage'),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 S0.addEventListener('pointerdown',e=>{const c=e.target.dataset?.c;if(c===undefined&&e.target.id!=='rect')return;e.preventDefault();S0.setPointerCapture(e.pointerId);g={c,x:e.clientX,y:e.clientY,r:{...CR.r}}});
 S0.addEventListener('pointermove',e=>{if(!g)return;const dx=e.clientX-g.x,dy=e.clientY-g.y,o=g.r,{w,h,sq}=CR,min=Math.min(40,w,h);let r={...o};
  if(g.c===undefined){r.x=cl(o.x+dx,0,w-o.w);r.y=cl(o.y+dy,0,h-o.h)}
  else{const L=g.c%2==0,T=g.c<2,R0=o.x+o.w,B0=o.y+o.h;
   if(sq){const lim=Math.min(L?R0:w-o.x,T?B0:h-o.y),s=cl(o.w+(L?-dx:dx),min,lim);r={w:s,h:s,x:L?R0-s:o.x,y:T?B0-s:o.y}}
   else{if(L){r.x=cl(o.x+dx,0,R0-min);r.w=R0-r.x}else r.w=cl(o.w+dx,min,w-o.x);if(T){r.y=cl(o.y+dy,0,B0-min);r.h=B0-r.y}else r.h=cl(o.h+dy,min,h-o.y)}}
  CR.r=r;rect()});
 for(const n of['pointerup','pointercancel'])S0.addEventListener(n,()=>g=null)}
function cropOk(all){
 const{c,r,k,sq,cb}=CR,q=all===true?{x:0,y:0,w:c.width,h:c.height}:{x:r.x/k,y:r.y/k,w:r.w/k,h:r.h/k},m=sq?Math.min(1,144/q.w):Math.min(1,1280/Math.max(q.w,q.h)),o=document.createElement('canvas');
 o.width=Math.max(1,Math.round(q.w*m));o.height=Math.max(1,Math.round(q.h*m));const g=o.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,o.width,o.height);g.drawImage(c,q.x,q.y,q.w,q.h,0,0,o.width,o.height);$('crop').close();
 if(sq)cb(o.toDataURL('image/jpeg',.85));else o.toBlob(b=>b?cb(b):toast(t('badPhoto')),'image/jpeg',.82);
}
function rot(){const{c}=CR,o=document.createElement('canvas');o.width=c.height;o.height=c.width;const x=o.getContext('2d');x.translate(o.width,0);x.rotate(Math.PI/2);x.drawImage(c,0,0);CR.c=o;stage()}
for(const i of['fCam','fGal'])$(i).addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(f)openCrop(f,onPick?.sq,onPick)});

/* ---------- search ---------- */
let F={};
function openFind(f={}){F=f;$('q').value='';results();$('find').showModal();if(!f.c)$('q').focus()}
function results(){
 const q=$('q').value.trim().toLowerCase();let l=E;if(F.c)l=l.filter(e=>val(e,F.k)>0&&e.d>=F.a&&e.d<=F.b&&(CT[e.c]?e.c:'?')===F.c);
 if(q)l=l.filter(e=>[e.n,ename(e),aname(e.f),e.to?aname(e.to):'',(e.a/100).toFixed(2),e.d,mName(e.d),e.cl?.w,GR[e.cl?.g]?.n,GR[e.cl?.g]?.cl.w].join(' ').toLowerCase().includes(q));
 const o=sum(l,'e'),i=sum(l,'i');$('found').innerHTML=!q&&!F.c?`<p style="padding:0 16px" class="note">${t('found',{n:E.length})}</p>`:`<p style="margin:4px 16px 10px">${F.c?`<b>${esc(cname(F.c))}</b> · `:''}${t('found',{n:l.length})}${o?' · '+t('spent')+' '+money(o):''}${i?' · '+t('received')+' '+money(i):''}</p>${l.length?`<div class="list">${l.slice(0,200).map(e=>item(e,{date:1})).join('')}</div>`:''}`;
}

/* ---------- small forms ---------- */
let onForm=null,onDel=null;
function form(title,html,save,del,dt){$('frmT').textContent=title;onForm=save;onDel=del;$('frmB').onchange=null;LK=null;$('frmB').innerHTML=html+(del?`<button type="button" class="wide" data-a="frmDel">${dt||t('delete')}</button>`:'');if(!$('frm').open)$('frm').showModal();$('frmB').scrollTop=0}
const fld=(n,l,v,x='')=>`<label class="f"><span>${l}</span><input id="f-${n}" name="${n}" value="${esc(v)}" autocomplete="off" ${x}></label>`,grp=h=>`<div class="list">${h}</div>`;
/* ---------- what an account's purpose keeps: maturity, goals, bills and so on (saved as `pi` on the account) ---------- */
const PF={fd:['fs','fm','fr','fi','rt'],goal:['g','gd'],emg:['g','gd'],low:['lo'],bill:['bm','dd'],cost:['pc'],debt:['lm','dm','dd']},DATES=['fs','fm','gd'],PLAIN=['fr','dd'];
const modeOf=(ty,pu)=>CT[ty]?.g==='d'?'debt':CT[pu]?.m||'';
const gapD=(a,b)=>Math.round((day(b)-day(a))/864e5);
/* what the deposit earns: the bank's own figure if entered, else simple interest on the balance. Older records kept the total (fa). */
const gain=(p,b)=>p.fi!=null?p.fi:p.fa?Math.max(0,p.fa-b):p.fr&&b>0&&validD(p.fs)&&validD(p.fm)?Math.round(b*p.fr/100*gapD(p.fs,p.fm)/365):0;
const rtOk=(p,k)=>p.rt&&p.rt!==k&&AC[p.rt]&&!AC[p.rt].hid?p.rt:'';
const dueOn=dd=>{const T=today(),m=T.slice(0,7),a=m+'-'+p2(Math.min(dd,dim(m)));if(a>=T)return a;const n=addM(m+'-01',1).slice(0,7);return n+'-'+p2(Math.min(dd,dim(n)))};
const avgSpend=()=>{const v=[1,2,3].map(i=>sum(inM(addM(today().slice(0,7)+'-01',-i).slice(0,7)),'e')).filter(x=>x>0);return v.length?v.reduce((a,b)=>a+b)/v.length:0};
/* one line for the account row (s), a bar (p), a warning (bad) and a reminder for the top of the page (al) */
function info(k,b){
 const a=AC[k],p=a.pi||{},m=modeOf(typeOf(a),a.pu),T=today(),o={s:[]},D=d=>fd(d,DMY);
 if(m==='fd'&&validD(p.fm)){const g=gain(p,b),n=gapD(T,p.fm);if(n>0)o.s.push(t('i_fd',{d:D(p.fm),n}));else{o.s.push(t('i_mat',{d:D(p.fm)}));o.bad=1;o.mat=1}if(g)o.s.push(t('i_get',{v:hid(g)}));if(rtOk(p,k))o.s.push(t('i_ret',{a:aname(p.rt)}));if(n<=7)o.al=1;if(n>0&&validD(p.fs))o.p=gapD(p.fs,T)/gapD(p.fs,p.fm)*100}
 if((m==='goal'||m==='emg')&&p.g){const L=p.g-b;o.p=b/p.g*100;if(L<=0)o.s.push(t('i_done'));else{o.s.push(t('i_goal',{p:P.hide?'••':Math.max(0,Math.floor(o.p)),v:hid(p.g)}));if(validD(p.gd)&&p.gd>T)o.s.push(t('i_need',{v:hid(Math.ceil(L/Math.max(1,Math.ceil(gapD(T,p.gd)/30.44)))),d:D(p.gd)}))}}
 if(m==='emg'){const v=avgSpend();if(v&&b>0)o.s.push(t('i_mon',{n:P.hide?'••':(b/v).toFixed(1)}))}
 if(m==='low'&&p.lo&&b<p.lo){o.s.push(t('i_low',{v:hid(p.lo)}));o.bad=o.al=1}
 if(m==='bill'&&p.bm){const d=p.dd&&dueOn(p.dd),sh=p.bm-b;if(d)o.s.push(t('i_due',{d:fd(d,DM)}));o.s.push(sh>0?t('i_short',{v:hid(sh)}):t('i_enough',{v:hid(p.bm)}));if(sh>0){o.bad=1;if(!d||gapD(T,d)<=7)o.al=1}}
 if(m==='cost'&&p.pc){const x=b-p.pc;o.s.push(t(x<0?'i_down':'i_up',{v:hid(Math.abs(x)),p:P.hide?'••':(Math.abs(x)/p.pc*100).toFixed(1)}));o.bad=x<0}
 if(m==='debt'){const w=-b;if(p.dd&&w>0){const d=dueOn(p.dd),since=addM(d,-1),paid=E.some(e=>e.t==='x'&&e.to===k&&e.d>since);if(!paid){o.s.push(t('i_due',{d:fd(d,DM)}));if(gapD(T,d)<=5)o.al=1}if(p.dm)o.s.push(t('i_pay',{v:hid(Math.min(p.dm,w))}))}if(p.lm)o.s.push(t('i_lim',{v:hid(p.lm-w)}))}
 return o}
const alerts=(b,f='al')=>accs().map(([k,v])=>{const o=info(k,b[k]||0);return o[f]?`<div class="tip">${badge(v)}<button style="flex:1;text-align:left" data-a="acct" data-v="${esc(k)}"><b>${esc(aname(k))}</b><span class="note">${esc(o.s.join(' · '))}</span></button>${o.mat?`<button class="pill" data-a="askFd" data-v="${esc(k)}">${t('matBtn')}</button>`:''}</div>`:''}).join('');
const rtSel=(k,now,none)=>`<select name="rt"><option value="">${none}</option>${accs().filter(x=>x[0]!==k&&x[1].k!=='d').map(([i])=>`<option value="${esc(i)}" ${i===now?'selected':''}>${esc(aname(i))}</option>`).join('')}</select>`;
function pfHtml(m,p,self){const f=PF[m];if(!f)return'';
 return grp(f.map(n=>n==='rt'?`<label class="f"><span>${t('f_rt')}</span>${rtSel(self,rtOk(p,self),t('rtLater'))}</label>`:fld(n,t('f_'+n),p[n]==null||p[n]===''?'':DATES.includes(n)||PLAIN.includes(n)?p[n]:dec(p[n]),DATES.includes(n)?'type="date"':n==='dd'?'inputmode="numeric" maxlength="2"':'inputmode="decimal" placeholder="0.00"')).join(''))+`<p class="note" id="pfN">${t(m==='fd'?'h_fd':'h_opt')}</p>`}
/* reads the detail boxes; a string back means what is wrong */
function pfRead(m,d){const p={};for(const n of PF[m]||[]){const s=String(d.get(n)||'').trim();if(!s)continue;if(n==='rt'){p.rt=s;continue}
  if(DATES.includes(n)){if(validD(s))p[n]=s;continue}if(!isNum(s)||/[-−]/.test(s))return'needNum';
  if(n==='dd'){if(!(+s>=1&&+s<=31&&+s%1===0))return'badDay';p[n]=+s}else if(n==='fr')p[n]=parseFloat(s.replace(/,/g,''))||0;else p[n]=toC(s)}
 return p.fs&&p.fm&&p.fm<=p.fs?'badDates':p}
/* on the maturity date: did the money arrive? Yes moves the deposit and its interest to the return account. */
let askK=null,ready=false;
const fdNo=()=>{try{return JSON.parse(localStorage.getItem('fdno'))||{}}catch{return{}}};
function askFd(k){const a=AC[k],p=a?.pi||{};if(!a||!validD(p.fm))return;const b=balances()[k]||0,g=gain(p,b),rt=rtOk(p,k);askK=k;
 $('askB').innerHTML=`<div class="askh">${badge(a)}<h2>${t('askT')}</h2><p>${esc(t('askP',{a:aname(k),d:fd(p.fm,DMY)}))}</p></div>`+grp(`<div class="f"><span>${t('askDep')}</span><b>${hid(b)}</b></div>`+fld('ai',t('askInt'),g?dec(g):'','inputmode="decimal" placeholder="0.00"')+`<div class="f"><span>${t('askTot')}</span><b id="askS">${hid(b+g)}</b></div><label class="f"><span>${t('f_rt')}</span>${rtSel(k,rt,t('rtPick'))}</label>`)+`<button class="wide go" data-a="askYes">${t('askYes')}</button><button class="wide b" data-a="askNo">${t('askNo')}</button><button class="link" data-a="askRen">${t('askRen')}</button>`;
 $('f-ai').oninput=e=>{$('askS').textContent=hid(b+(isNum(e.target.value)?Math.max(0,toC(e.target.value)):0))};if(!$('ask').open)$('ask').showModal();document.activeElement?.blur()}
function askYes(){const k=askK,a=AC[k],p=a?.pi||{},s=$('f-ai').value.trim(),to=$('askB').querySelector('[name=rt]').value,b=balances()[k]||0,g=toC(s||'0');
 if(!a||!validD(p.fm))return $('ask').close();if(!isNum(s)||g<0)return toast(t('needNum'));if(!to||!AC[to])return toast(t('rtNeed'));if(b+g<=0)return toast(t('needAmt'));
 const{fa,fi,fm,fs,...keepP}=p,{u,...was}=a,id='m'+k+fm.replace(/-/g,''),e={d:fm<=today()?fm:today(),h:'12:00',at:Date.now()},ops=[];
 if(g>0)ops.push(['e',id,{t:'i',a:g,c:'inv',f:k,to:null,n:t('matInt'),...e}]);ops.push(['e',id+'x',{t:'x',a:b+g,c:null,f:k,to,n:'',...e}],['ac',k,{...was,pi:{...keepP,rt:to}}]);
 $('ask').close();put(...ops);toast(t('fdDone',{v:money(b+g),a:aname(to)}),()=>put(['e',id,{x:1}],['e',id+'x',{x:1}],['ac',k,was]))}
/* asks once a day per deposit, never on top of something you are doing */
function askDue(){if(!ready||document.hidden||mv||document.querySelector('dialog[open]'))return;const T=today(),no=fdNo(),b=balances();
 const x=accs().find(([k,a])=>modeOf(typeOf(a),a.pu)==='fd'&&validD(a.pi?.fm)&&a.pi.fm<=T&&(b[k]||0)>0&&no[k]!==T);if(x)askFd(x[0])}
function mature(k){
 const a=AC[k];if(!a)return;const p=a.pi||{},b=balances()[k]||0,dt=validD(p.fm)?p.fm:today(),nx=!p.fs?'':p.fs.slice(8)===dt.slice(8)?addM(dt,(+dt.slice(0,4)-+p.fs.slice(0,4))*12+ +dt.slice(5,7)-+p.fs.slice(5,7)):addD(dt,gapD(p.fs,dt));
 form(t('matT'),grp(fld('ma',t('matAmt'),dec(Math.max(b,b+gain(p,b))),'inputmode="decimal"')+fld('md',t('matDate'),dt,'type="date"')+`<label class="f"><span>${t('matThen')}</span><select name="to"><option value="">${t('matRenew')}</option>${accs().filter(x=>x[0]!==k&&x[1].k!=='d').map(([i])=>`<option value="${esc(i)}">${esc(t('matMove',{a:aname(i)}))}</option>`).join('')}</select></label>`+fld('mn',t('matNext'),nx,'type="date"'))+`<p class="note">${t('matHint')}</p>`,d=>{
  const s=d.get('ma').trim(),v=toC(s),to=d.get('to'),on=validD(d.get('md'))?d.get('md'):dt,nm=d.get('mn'),id='m'+k+dt.replace(/-/g,''),{fa,fi,fm,fs,...keepP}=p;if(!isNum(s)||v<=0)return toast(t('needAmt'));if(v<b)return toast(t('matLow'));if(!to&&nm&&nm<=dt)return toast(t('badDates'));
  const ops=[],e={d:on,h:'12:00',at:Date.now()};if(v>b)ops.push(['e',id,{t:'i',a:v-b,c:'inv',f:k,to:null,n:t('matInt'),...e}]);if(to)ops.push(['e',id+'x',{t:'x',a:v,c:null,f:k,to,n:'',...e}]);
  ops.push(['ac',k,{...a,pi:to?keepP:{...keepP,fs:dt,...(validD(nm)?{fm:nm}:{})}}]);put(...ops);toast(t('saved',{n:aname(k),v:money(v)}));return true});
 $('frmB').onchange=e=>{if(e.target.name==='to')$('f-mn').closest('.f').hidden=!!e.target.value}}
function banks(k){const ids=k==='d'?['card','spl','loan','ptptn','maybank','cimb','pbb','rhb','hlb','other']:Object.keys(BANKS).filter(b=>!DEBTS.includes(b));openSub(t('chooseBank'),()=>`<div class="banks">${ids.map(b=>`<button data-a="bank" data-v="${b}" data-k="${k}">${badge({bk:b})}${esc(bname(b))}</button>`).join('')}${cats('b').map(([i,c])=>`<button data-a="bank" data-v="other" data-k="${k}" data-c="${esc(i)}">${badge({cb:i})}${esc(cname(i))}</button>`).join('')}<button data-a="cat" data-k="b"><span class="bk own" style="background:var(--fill);color:var(--ink)">${ico('plus')}</span>${t('newOpt')}</button></div>`)}
/* any account can go, even the last. One with entries is only hidden, so those entries keep its name. */
function delAcc(id){const{u,...o}=AC[id]||{};if(!o.bk)return;const n=aname(id),used=E.some(e=>e.f===id||e.to===id||pays(e.cl).some(p=>p.to===id))||Object.values(GR).some(b=>b.cl.ps.some(p=>p.to===id))||Object.values(RU).some(r=>r.v?.f===id||r.v?.to===id);
 put(['ac',id,used?{...o,hid:true}:{x:1}]);toast(t(used?'accClosed':'accDel',{n}),()=>put(['ac',id,o]))}
function delClaim(id){const b=bill(id);if(!b)return;const k=kind(b.cl),ops=(b.g?b.es:[b]).map(e=>{const{cl,...v}=DB.e[e.id];return['e',e.id,v]});if(b.g)ops.push(['set',id,{v:null}]);const old=was(ops);put(...ops);toast(tc('clDel',k),()=>put(...old))}
function acctForm(id,bk,k,cb){
 const v=AC[id]||{bk,k,b:0,...(cb?{cb,n:cname(cb)}:{})},bal=id?balances()[id]:0,ty0=typeOf(v),debt=(CT[ty0]?.g||v.k)==='d';let ic=v.ic||'';
 const had={...(v.pi||{})};if(had.fa){if(had.fi==null)had.fi=Math.max(0,had.fa-bal);delete had.fa}
 const draw=()=>`<div style="display:flex;justify-content:center;gap:14px;align-items:center;margin:4px 0 16px" id="acIc">${badge({bk:v.bk,cb:v.cb,ic})}<button type="button" class="link" data-a="ownIc">${t('ownIcon')}</button>${ic?`<button type="button" class="link" data-a="stdIc">${t('bankIcon')}</button>`:''}</div>`;
 const opt=(k,on)=>`<option value="${esc(k)}" ${on?'selected':''}>${esc(cname(k))}</option>`,list=(q,now,f=()=>1)=>Object.entries(CT).filter(([k,c])=>c.k===q&&(!c.hid||k===now)&&f(c)).sort((a,b)=>(a[1].o??99)-(b[1].o??99)).map(([k])=>opt(k,k===now)).join('');
 form(t(id?'editAccount':'newAccount'),draw()+grp(fld('n',t('name'),v.n||bname(v.bk),'maxlength="30"')
  +`<label class="f"><span>${t('kind')}</span><select name="ty"><optgroup label="${t('assets')}">${list('y',ty0,c=>c.g!=='d')}</optgroup><optgroup label="${t('debts')}">${list('y',ty0,c=>c.g==='d')}</optgroup></select></label>`
  +`<label class="f"><span>${t('purpose')}</span><select name="pu"><option value="">${t('noPurpose')}</option>${list('p',v.pu)}</select></label>`
  +fld('b',t(debt?'owedNow':'balNow'),id?dec(debt?-bal:bal):'','inputmode="decimal" placeholder="0.00"'))+`<div id="pf">${pfHtml(modeOf(ty0,v.pu),had,id)}</div><p class="note">${t('accHint')} ${t('addInSet')}</p>`,d=>{
  const n=d.get('n').trim(),s=d.get('b').trim();if(!n)return toast(t('needName'));if(!isNum(s))return toast(t('needNum'));const ty=d.get('ty'),pu=d.get('pu'),kd=CT[ty]?.g||'a',pm=modeOf(ty,pu),pi=pfRead(pm,d);if(typeof pi==='string')return toast(t(pi));const w=kd==='d'?-toC(s):toC(s),now=id?balances()[id]:0;
  put(['ac',id||nid(),{bk:v.bk,k:kd,ty,...(pu?{pu}:{}),...(Object.keys(pi).length?{pi}:{}),...(v.cb?{cb:v.cb}:{}),b:(v.b||0)+w-now,...(()=>{const j=[...(v.adj||[])];if(id&&w!==now)j.push({a:w-now,d:today(),h:nowH(),at:Date.now()});return j.length?{adj:j}:{}})(),o:v.o??Date.now(),...(n!==bname(v.bk)?{n}:{}),...(ic?{ic}:{})}]);if(!id&&$('sub').open)$('sub').close();return true},
  id?()=>{if($('sub').open)$('sub').close();delAcc(id)}:null);
 /* the details follow the type and purpose; what was typed stays if you switch back */
 const est=()=>{const F=new FormData($('frmB')),m=modeOf(F.get('ty'),F.get('pu')),p=pfRead(m,F),e=$('pfN');if(m!=='fd'||!e||typeof p==='string')return;const q=gain({...p,fi:null},toC(F.get('b')||''));$('f-fi').placeholder=q?dec(q):'0.00'};
 $('frmB').onchange=e=>{const n=e.target.name,F=new FormData($('frmB'));if(n==='ty')$('f-b').previousElementSibling.textContent=t(CT[e.target.value]?.g==='d'?'owedNow':'balNow');
  if(n==='ty'||n==='pu')$('pf').innerHTML=pfHtml(modeOf(F.get('ty'),F.get('pu')),had,id);else{const m=modeOf(F.get('ty'),F.get('pu')),p=pfRead(m,F);if(typeof p!=='string'){for(const x of PF[m]||[])delete had[x];Object.assign(had,p)}}est()};est();
 icon.set=x=>{ic=x;$('acIc').outerHTML=draw()};
}
const icon={set:null};
/* icon and colour for a category: your own photo or emoji wins over the drawn icons until you pick one of those */
let LK=null;
const lookTop=()=>`<div id="lkT">${chip(LK)}<button type="button" class="link" data-a="lkPic">${t('icPhoto')}</button>${LK.im||LK.em?`<button type="button" class="link" data-a="lkStd">${t('bankIcon')}</button>`:''}</div>`;
const looks=v=>{LK={i:v.i,p:v.p|0,im:isPic(v.im)?v.im:'',em:emo(v.em)};return lookTop()+grp(`<label class="f"><span>${t('icEmoji')}</span><input id="lkE" value="${esc(LK.em)}" placeholder="😀" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`)+`<p class="note">${t('icEmojiP')}</p><fieldset><legend>${t('icon')}</legend><div class="pick">${PICKS.map(k=>`<label><input type="radio" name="i" value="${k}" aria-label="${k}" ${k===v.i&&!LK.im&&!LK.em?'checked':''}><span>${ico(k)}</span></label>`).join('')}</div></fieldset><fieldset><legend>${t('colour')}</legend><div class="pick">${[...Array(12).keys()].map(k=>`<label><input type="radio" name="p" value="${k}" aria-label="${k+1}" ${k===v.p?'checked':''}><span class="p${k}"></span></label>`).join('')}</div></fieldset>`};
function lkSet(o){Object.assign(LK,o);$('lkT').outerHTML=lookTop();$('lkE').value=LK.em;const own=LK.im||LK.em;for(const x of $('frmB').querySelectorAll('[name=i]'))x.checked=!own&&x.value===LK.i}
const lkWire=()=>{$('frmB').onchange=e=>{const x=e.target;if(x.name==='i')lkSet({i:x.value,im:'',em:''});if(x.name==='p')lkSet({p:+x.value})};
 $('lkE').oninput=e=>{if(e.isComposing)return;const x=e.target,m=emo(x.value);lkSet(m?{em:m,im:''}:{em:''})}};
function catForm(id,k){const v=CT[id]||{i:'star',p:3,k:k||'e'};const plain=!'ei'.includes(v.k),top=v.k==='w'?'':looks(v),mine=top&&LK;form(t(id?(plain?'editOpt':'editCat'):plain?'newOpt':'newCat'),grp(fld('n',t('name'),id?cname(id):'','maxlength="24"')+(v.k==='y'?`<label class="f"><span>${t('countsAs')}</span><select name="g"><option value="a">${t('asset')}</option><option value="d" ${v.g==='d'?'selected':''}>${t('debt')}</option></select></label>`:v.k==='p'?`<label class="f"><span>${t('details')}</span><select name="m">${['','fd','goal','emg','low','bill','cost'].map(m=>`<option value="${m}" ${m===(v.m||'')?'selected':''}>${t('m_'+(m||'none'))}</option>`).join('')}</select></label>`:''))+top,d=>{const n=d.get('n').trim();if(!n)return toast(t('needName'));const c=id||nid(),r={i:mine?mine.i:v.i,p:mine?mine.p:v.p,k:v.k,...(mine?.im?{im:mine.im}:mine?.em?{em:mine.em}:{}),...(v.k==='y'?{g:d.get('g')}:v.k==='p'?{m:d.get('m')}:{}),o:v.o??Object.keys(CT).length};if(!(t.has('c_'+c)&&n===t('c_'+c)))r.n=n;put(['cat',c,r]);if($('entry').open&&!plain){D.c=c;drawEntry()}if($('sub').open)drawSub();return true},id&&(plain&&v.k!=='y'||cats(v.k).length>1)?()=>{const o={...v};put(['cat',id,{...o,hid:true}]);if($('sub').open)drawSub();toast(t('gone'),()=>put(['cat',id,o]))}:null,t('remove'));if(mine){LK=mine;lkWire()}}
function budForm(){const b=bud(),c=cats('e'),nl=`inputmode="decimal" placeholder="${t('noLimit')}"`;form(t('budget'),grp(fld('all',t('wholeMonth'),b.all?dec(b.all):'',nl))+`<p class="note">${t('catLimits')}</p>`+grp(c.map(([k])=>fld('c_'+k,esc(cname(k)),b.c?.[k]?dec(b.c[k]):'',nl)).join('')),d=>{for(const[,v]of d)if(!isNum(v)||/[-−]/.test(v))return toast(t('needNum'));put(['set','bud',{v:{all:toC(d.get('all')),c:Object.fromEntries(c.map(([k])=>[k,toC(d.get('c_'+k))]).filter(x=>x[1]))}}]);return true})}

/* ---------- settings ---------- */
/* subUp: where Back goes from a page inside a page */
let subF=null,subUp=null;function openSub(title,f){subUp=null;$('subB').oninput=null;$('subT').textContent=title;subF=f;drawSub();if(!$('sub').open)$('sub').showModal();$('subB').scrollTop=0}
const drawSub=()=>{if(subF&&!mv?.on){$('subB').innerHTML=subF();state()}};
const THEMES=[['#A8412B','#1F4C78','#2C6E5E'],['#0B3C91','#C4261C','#E39B00'],['#006B52','#B8261C','#EDA91A'],['#A80F3F','#15327F','#007A6A'],['#4F1C8A','#E39B00','#006F8C']];
const sel=(id,l,o,v)=>`<label class="f"><span>${l}</span><select id="${id}">${o.map(([a,b])=>`<option value="${esc(a)}" ${String(a)===String(v??'')?'selected':''}>${esc(b)}</option>`).join('')}</select></label>`;
const nav=(a,l,v='',c='',dv='')=>`<button class="it" data-a="${a}" data-v="${dv}"><span class="t"><span>${l}</span></span><span class="v ${c}">${v}</span>${ico('r','go2')}</button>`;
let verT='';
function settings(){[1,2,3,4].forEach(i=>fonts(i));
 const f=document.activeElement?.id,y=$('setb').scrollTop,dn=new Intl.DisplayNames(t.loc,{type:'currency'});
 $('setb').innerHTML=`<h2>${t('look')}</h2>${grp(sel('sLang',t('language'),LANGS,P.lang))}
 <div class="list"><p class="lab">${t('theme')}</p><div class="tl">${THEMES.map((c,i)=>`<button data-a="theme" data-v="${i}" aria-pressed="${i==P.theme}"><span class="sw5">${c.map(x=>`<i style="background:${x}"></i>`).join('')}</span>${t('th'+i)}</button>`).join('')}</div></div>
 <div class="list"><p class="lab">${t('mode')}</p><div style="padding:8px 14px 14px">${seg('mode',P.mode,[['auto',t('auto')],['light',t('light')],['dark',t('dark')]])}</div></div>
 <div class="list"><p class="lab">${t('fontSize')}: ${t('fs'+P.fs)}</p><div class="szs">${[14,17,20,24,28].map((s,i)=>`<button data-a="fs" data-v="${i}" aria-pressed="${i==P.fs}" aria-label="${t('fs'+i)}" style="font-size:${s}px">A</button>`).join('')}</div></div>
 <div class="list"><p class="lab">${t('fontStyle')}</p><div class="tl ffs">${[0,1,2,3,4].map(i=>`<button data-a="ff" data-v="${i}" aria-pressed="${P.ff==i}" style="font-family:var(--f${i})"><b>${{'zh-Hant':'敦煌','zh-Hans':'敦煌',ko:'가나',th:'กข'}[t.lang]||'Ag'}</b><small>123</small><span>${t('ff'+i)}</span></button>`).join('')}</div></div>
 <div class="list"><p class="lab">${t('bold')}</p><div style="padding:8px 14px 14px">${seg('bo',P.bo,[[0,t('bo0')],[1,t('bo1')]])}</div></div>
 <h2>${t('recording')}</h2>${grp(sel('sCur',t('currency'),CURS.map(c=>[c,c+' '+dn.of(c)]),cur())+sel('sAcc',t('defAcc'),[['last',t('lastUsed')],...accs().map(([k])=>[k,aname(k)])],accPick())+sel('sWs',t('weekStart'),[1,0,6].map(d=>[d,new Date(2024,0,7+d).toLocaleDateString(t.loc,{weekday:'long'})]),P.ws))}<p class="note">${t('curHint')}</p>
 ${grp(nav('budget',t('budget'),bud().all?money(bud().all):'')+nav('subRep',t('repeats'),Object.keys(RU).length||''))}
 <h2>${t('lists')}</h2>${grp(LISTS.map(([k,n])=>nav('lst',t(n),cats(k).length||'','',k)).join(''))}<p class="note">${t('listsP')}</p>
 <h2>${t('sync')}</h2>${grp(nav('subSync',t('syncGit'),esc(stText()),'stt')+nav('subShot',t('shortcut')))}
 <h2>${t('data')}</h2><div class="list">${nav('csvOut',t('csvOut'))+nav('docIn',t('csvIn'))+nav('bakOut',t('bakOut'))+nav('docIn',t('bakIn'))}</div><p class="note">${t('bakNote')}</p>
 ${grp(nav('subInst',t('install'))+nav('upd',t('update'),verT))}<button class="wide" data-a="subErase">${t('erase')}</button>`;
 $('setb').scrollTop=y;if(f)$(f)?.focus();
}
const LISTS=[['e','eCats'],['i','iCats'],['y','yList'],['p','pList'],['w','wList'],['b','bList']];
const catList=k=>()=>{const l=cats(k);return(l.length?`<div class="list ord" data-k="${k}">${l.map(([i,c])=>`<button class="it" data-a="cat" data-v="${esc(i)}">${k==='b'?badge({cb:i}):chip(c)}<span class="t"><span>${esc(cname(i))}</span>${k==='y'?`<span>${t(c.g==='d'?'debt':'asset')}</span>`:k==='p'?`<span>${t('m_'+(c.m||'none'))}</span>`:''}</span><span class="grip">${ico('grip')}</span></button>`).join('')}</div>${l.length>1?`<p class="note">${t('ei'.includes(k)?'ordP':'ordQ')}</p>`:''}`:`<p class="note" style="margin-top:0">${t('bEmpty')}</p>`)+`<button class="wide b" data-a="cat" data-k="${k}">${t('ei'.includes(k)?'newCat':'newOpt')}</button>`};
const repList=()=>`<div class="list">${Object.entries(RU).map(([i,r])=>`<div class="it">${chip(cat(r.v||{}))}<span class="t"><span>${esc(r.v?.n||ename(r.v||{}))} ${money(r.v?.a||0)}</span><span>${t({w:'weekly',m:'monthly',y:'yearly'}[r.f]||'once')}, ${esc(t('nextOn',{d:validD(r.next)?fd(r.next,DMY):''}))}</span></span><button class="del" data-a="stop" data-v="${esc(i)}">${t('stop')}</button></div>`).join('')||`<p class="note" style="padding:14px 16px">${t('noRepeats')}</p>`}</div>`;
const cp=s=>`<div class="cp"><code>${esc(s)}</code><button data-a="copy" data-c="${esc(s)}">${t('copy')}</button></div>`;
const syncPage=()=>CF?`<div class="list"><div class="it"><span class="t"><span>${esc(CF.o+'/'+CF.r)}</span><span class="stt"></span></span></div></div><button class="wide b" data-a="syncNow">${t('syncNow')}</button><button class="wide" data-a="disc">${t('disconnect')}</button>`
 :`<p class="note" style="margin-top:0">${t('syncP')}</p><ol class="steps"><li>${t('sy1')}</li><li>${t('sy2')}<br><a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">${t('openGit')}</a></li><li>${t('sy3')}</li><li>${t('sy4')}</li></ol>
 ${grp(fld('go',t('ghUser'),location.hostname.endsWith('.github.io')?location.hostname.split('.')[0]:'','autocapitalize="off" spellcheck="false"')+fld('gr',t('ghRepo'),'ledger-data','autocapitalize="off" spellcheck="false"')+fld('gt',t('ghToken'),'','type="password" placeholder="github_pat_…"'))}<p class="note">${t('ghKeep')}</p><p class="note" id="ghE" role="alert" style="color:var(--red)"></p><button class="wide p" data-a="conn">${t('connect')}</button>`;
/* Back Tap tutorial: each step shows how the finished action looks in the Shortcuts app */
const tk=x=>`<i class="tk">${x}</i>`,mock=(ic,c,h,rows=[])=>`<div class="mk"><div>${`<span class="mi" style="background:${c}">${ico(ic)}</span>`}<span>${h}</span></div>${rows.map(([a,b])=>`<p><span>${a}</span><span>${b}</span></p>`).join('')}</div>`;
const ACTS=[['cam','#6B7280','Take Screenshot'],['list','#C98A1B',`Extract text from ${tk('Screenshot')}`],['dots','#6B7280',`Encode ${tk('Extracted Text')} with base64`],['cal','#C0392B',`Format ${tk('Current Date')}`],['swap','#2E8B57','Get contents of URL'],['phone','#C0392B',`Show notification ${tk('Contents of URL')}`]];
const act=(i,...rows)=>mock(...ACTS[i],rows);
const PAT='(RM|MYR)\\s?[0-9,]+\\.[0-9]{2}';
const NEW=[['list','#C98A1B',`Match ${tk('pattern')} in ${tk('Extracted Text')}`],['list','#6B7280',`Get ${tk('First Item')} from ${tk('Matches')}`],['phone','#2F7FB5',`Ask for ${tk('Text')} with ${tk('Record this expense?')}`],['list','#C98A1B','Text'],['dots','#6B7280',`Encode ${tk('Text')} with base64`],['book','#C98A1B',`Get ${tk('Value')} for ${tk('message')} in ${tk('Contents of URL')}`],['phone','#C0392B',`Show notification ${tk('Provided Input')} ${tk('Dictionary Value')}`]];
const nw=(i,...rows)=>mock(...NEW[i],rows);
const gv=(k,v)=>mock('book','#C98A1B',`Get ${tk('Value')} for ${tk(k)} in ${tk(v)}`),dec64=()=>mock('dots','#6B7280',`${tk('Decode')} ${tk('Dictionary Value')} with base64`),pk=(...rows)=>mock('list','#6B7280',`Choose from ${tk('Dictionary Value')}`,rows);
const shotPage=()=>{
 const li=(...x)=>`<li>${x.join('')}</li>`,last=E.filter(e=>e.auto).sort((a,b)=>(b.at||0)-(a.at||0))[0],ok=!!CF,p=k=>`<span class="sm">${t(k)}</span>`;
 const url=ok?`https://api.github.com/repos/${CF.o}/${CF.r}/contents/inbox/`:'';
 return`<p class="note" style="margin-top:0">${t('scP')}</p>
 <h2>${t('tuHow')}</h2><div class="list"><p style="padding:14px 16px;line-height:1.45">${t('tuHowP')}</p></div>
 <h2>${t('tuPre')}</h2><div class="list"><div class="it"><span class="dot ok">✓</span><span class="t"><span>${t('tuPre1')}</span></span></div><div class="it"><span class="dot ${ok?'ok':''}">${ok?'✓':'!'}</span><span class="t"><span style="white-space:normal">${t(ok?'tuPre2':'scNeed')}</span></span></div></div>
 ${ok?'':`<button class="wide p" data-a="subSync" style="margin:-8px 0 20px">${t('syncGit')}</button>`}
 <h2>${t('tuP1')}</h2><ol class="steps">${li(t('sc1'),`<a class="pill lk" href="shortcuts://create-shortcut">${t('tuOpen')}</a>`)}${li(t('sc2'),act(0))}${li(t('sc3'),act(1))}${li(t('sc4'),act(2,['Line Breaks',tk('None')]))}${li(t('sc5'),cp('yyyyMMddHHmmss'),act(3,['Date Format',tk('Custom')],['Format String','yyyyMMddHHmmss']))}
 ${li(t('sc6'),ok?cp(url+'DATE.txt'):'',p('sc6b'),act(4,['URL',`…/inbox/${tk('Formatted Date')}.txt`]))}
 ${li(t('sc7'),cp('Authorization'),ok?`<div class="cp"><code>Bearer github_pat_••••</code><button data-a="copyT">${t('copy')}</button></div>`:'',p('sc7b'),act(4,['Method',tk('PUT')],['Authorization','Bearer github_pat_…']))}
 ${li(t('sc8'),act(4,['Request Body',tk('JSON')],['message','shot'],['content',tk('Base64 Encoded')]))}${li(t('sc9'),act(5))}</ol>
 <p class="note" style="margin-top:0">${t('tuCheck')}</p><div class="list" style="padding:10px">${ACTS.map((_,i)=>act(i)).join('')}</div>
 <h2>${t('tuP2')}</h2><ol class="steps">${li(t('tuB1'))}${li(t('tuB2'))}</ol>
 <h2>${t('tuP3')}</h2><ol class="steps">${['tuT1','tuT2','tuT3','tuT4','tuT5'].map(k=>li(t(k))).join('')}</ol>
 <h2>${t('tuP4')}</h2><p class="note" style="margin-top:0">${t('cf0')}</p><p class="note" style="margin-top:0">${t('tuNm')}</p><ol class="steps">${li(t('cf1'))}${li(t('cf2'),cp(PAT),nw(0))}${li(t('cf3'),nw(1))}${li(t('cf4'),cp(t('cfAsk')),nw(2,['Default Answer',tk('Item from List')]))}${li(t('cf5'),nw(3,['1','EDIT'],['2',tk('Provided Input')],['3','END'],['4',tk('Extracted Text')]))}${li(t('cf6'),nw(4))}${li(t('cf7'),nw(5))}${li(t('cf8'),nw(6,['Title','Expense sent']))}</ol>
 <p class="note" style="margin-top:0">${t('cfOrder')}</p><div class="list" style="padding:10px">${act(0)+act(1)+[0,1,2,3,4].map(i=>nw(i)).join('')+act(3)+act(4)+nw(5)+nw(6)}</div>
 <h2>${t('tuP5')}</h2><p class="note" style="margin-top:0">${t('ch0')}</p>${ok?`<div class="list"><div class="it"><span class="dot ${META.lists?'ok':''}">${META.lists?'✓':'!'}</span><span class="t"><span style="white-space:normal">${t(META.lists?'chOn':'chOff')}</span></span></div></div>`:''}<p class="note" style="margin-top:0">${t('chOld')}</p>
 <ol class="steps">${li(t('ch1'),ok?cp(`https://api.github.com/repos/${CF.o}/${CF.r}/contents/lists.json`):'',act(4,['URL','…/contents/lists.json'],['Method',tk('GET')]))}${li(t('ch2'),cp('Authorization'),ok?`<div class="cp"><code>Bearer github_pat_••••</code><button data-a="copyT">${t('copy')}</button></div>`:'',p('sc7b'),act(4,['Authorization','Bearer github_pat_…']))}${li(t('ch3'),cp('content'),gv('content','Contents of URL'))}${li(t('ch4'),dec64())}
 ${li(t('ch5'),cp('accounts'),cp(t('chAcc')),gv('accounts','Base64 Encoded'),pk(['Prompt',esc(t('chAcc'))]))}${li(t('ch6'),cp('categories'),cp(t('chCat')),gv('categories','Base64 Encoded'),pk(['Prompt',esc(t('chCat'))]))}${li(t('ch7'),nw(3,['1','EDIT'],['2',tk('Provided Input')],['3',tk('Chosen Item')],['4',tk('Chosen Item')],['5','END'],['6',tk('Extracted Text')]))}${li(t('ch8'),nw(4))}</ol><p class="note" style="margin-top:0">${t('chUp')}</p>
 <p class="note" style="margin-top:0">${t('chOrder')}</p><div class="list" style="padding:10px">${act(0)+act(1)+nw(0)+nw(1)+nw(2)+act(4,['URL','…/lists.json'])+gv('content','Contents of URL')+dec64()+gv('accounts','Base64 Encoded')+pk()+gv('categories','Base64 Encoded')+pk()+nw(3,['1','EDIT …'])+nw(4)+act(3)+act(4,['URL','…/inbox/…'])+nw(5)+nw(6)}</div>
 <h2>${t('cfUse')}</h2><div class="list wr"><div class="it"><span class="t"><b>RM 12.50</b><span>${t('cfU1')}</span></span></div><div class="it"><span class="t"><b>RM 12.50 lunch</b><span>${t('cfU2')}</span></span></div><div class="it"><span class="t"><b>RM 40 transport maybank</b><span>${t('cfU3')}</span></span></div></div><p class="note">${t('cfUse2')}</p>
 ${ok?`<div class="list"><div class="it"><span class="t"><span>${t('tuLast')}</span><span>${last?esc(fd(last.d,DMY)+' · '+(last.n||ename(last))+' · '+money(last.a)):t('tuNone')}</span></span></div><div class="it"><span class="t"><span class="stt"></span></span></div></div><button class="wide p" data-a="chkNow" style="margin:-8px 0 20px">${t('tuNow')}</button>`:''}
 <h2>${t('tuTips')}</h2><div class="list" style="padding:12px 16px;line-height:1.45">${['tuTip1','tuTip2','tuTip3'].map(k=>`<p style="margin:0 0 8px">${t(k)}</p>`).join('')}</div>
 <h2>${t('tuFix')}</h2><div class="list qa">${[1,2,3,4,5,6,7,8,9].map(i=>`<details><summary>${t('tuQ'+i)}</summary><p>${t('tuA'+i)}</p></details>`).join('')}</div>
 <h2>${t('tryShot')}</h2><textarea class="fi" id="shotT" placeholder="${t('tryShotP')}" aria-label="${t('tryShotP')}"></textarea><button class="wide b" data-a="readT">${t('readIt')}</button>`};
async function conn(){
 const v=i=>$('f-'+i).value.trim(),c={o:v('go'),r:v('gr'),t:v('gt')};if(!c.o||!c.r||!c.t)return;const say=s=>{if($('ghE'))$('ghE').textContent=s};say(t('syncing'));CF=c;
 try{const x=await SY.check();if(!x.priv)throw{m:t('syncPub')};if(x.push===false)throw{m:t('syncRO')};ls('gh',c);META={};document.activeElement?.blur();drawSub();await sync();render()}catch(e){CF=null;say(e.m||why(e))}
}

/* ---------- import and export ---------- */
async function give(name,text,type){const f=new File([text],name,{type});try{if(/iP(hone|ad|od)/.test(navigator.userAgent)&&navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
const TY={e:'Expense',i:'Income',x:'Transfer'},enC=id=>CT[id]?.n||DICT['c_'+id]?.[0]||'Other',enA=id=>{const a=AC[id]||DB.ac[id];return a?a.n||BANKS[a.bk]?.[0]||'Other':''};
function csvOut(){const c=s=>{s=String(s??'');if(/^[=+\-@\t]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'};give(`ledger-${today()}.csv`,'\ufeff'+['Date,Time,Type,Category,Amount,Account,To account,Note,Claim,Claim from,Claim received,Claim payments,Claim shares,Claim type,Bill,Bill name',...E.map(e=>{const B=GR[e.cl?.g],q=B?B.es[0]===e?B.cl:null:e.cl;return[e.d,e.h||'',TY[e.t],c(e.t==='x'?'Transfer':enC(e.c)),(e.a/100).toFixed(2),c(enA(e.f)),c(e.to?enA(e.to):''),c(e.n),e.cl?(e.cl.a/100).toFixed(2):'',c(B?'':e.cl?.w),e.cl&&!B&&!owes(e)?pays(e.cl).map(p=>p.d).sort().pop()||'':'',c(pays(q).map(p=>[p.d,(p.a/100).toFixed(2),enA(p.to).replace(/[;<]/g,' ')].join(' ')+(p.w?' < '+p.w.replace(/;/g,' '):'')).join('; ')),c((q?.pp||[]).map(p=>p.n.replace(/[;=]/g,' ')+(p.a!=null?' = '+(p.a/100).toFixed(2):'')).join('; ')),e.cl?kind(e.cl)==='c'?'Claim':'Owed':'',e.cl?.g||'',c(B?.v.n)].join(',')})].join('\r\n'),'text/csv')}
function parseCSV(s){const o=[];let r=[],f='',q=false;s=s.replace(/^\ufeff/,'');for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='"'){if(s[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){r.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&s[i+1]==='\n')i++;r.push(f);o.push(r);r=[];f=''}else f+=c}if(f||r.length){r.push(f);o.push(r)}return o.filter(r=>r.some(Boolean))}
function csvIn(s){
 const[h,...rows]=parseCSV(s),ix=n=>h.findIndex(x=>x.trim().toLowerCase()===n),g=(r,n)=>{const i=ix(n);return i<0?'':(r[i]||'').trim().replace(/^'(?=[=+\-@])/,'')};if(ix('date')<0||ix('amount')<0)throw 0;
 const ops=[],na={},gb={},acc=n=>{if(!n)return defAcc();const x=n.toLowerCase(),k=Object.keys(AC).find(k=>[enA(k),aname(k)].some(y=>y.toLowerCase()===x));if(k)return k;if(na[x])return na[x];const id=nid();const b=Object.keys(BANKS).find(b=>BANKS[b][0].toLowerCase()===x||BANKS[b][4]?.test(n))||(x==='bank'?'other':'other');ops.push(['ac',id,{bk:b,k:DEBTS.includes(b)?'d':'a',b:0,o:Date.now()+ops.length,n}]);return na[x]=id};
 let n=0;rows.forEach((r,i)=>{const d=g(r,'date'),a=Math.abs(toC(g(r,'amount')));if(!validD(d)||!a)return;const T=g(r,'type').toLowerCase(),ty=T.startsWith('inc')?'i':T.startsWith('tra')?'x':'e',cn=g(r,'category').toLowerCase(),c=ty==='x'?null:Object.keys(CT).find(k=>CT[k].k===ty&&[CT[k].n,...(DICT['c_'+k]||[])].some(y=>y?.toLowerCase()===cn))||(ty==='i'?'oin':'oth'),ca=toC(g(r,'claim'));
  const v={t:ty,a,c,f:acc(g(r,'account')),to:ty==='x'?acc(g(r,'to account')):null,n:g(r,'note').slice(0,120),d,h:/^\d\d:\d\d$/.test(g(r,'time'))?g(r,'time'):'12:00',at:i};if(ca&&ty==='e'){v.cl={a:Math.min(a,ca),w:g(r,'claim from')};const pp=g(r,'claim shares').split(';').map(x=>x.trim()).filter(Boolean).map(x=>{const m=/^(.*?) = ([\d.]+)$/.exec(x);return m?{n:m[1].slice(0,30),a:toC(m[2])}:{n:x.slice(0,30),a:null}});if(pp.length)v.cl.pp=pp;const ct=g(r,'claim type').toLowerCase();if(ct)v.cl.k=ct==='claim'?'c':'o';const ps=g(r,'claim payments').split(';').map(x=>/^\s*(\d{4}-\d\d-\d\d) ([\d.]+) (.+?)(?: < (.+?))?\s*$/.exec(x)).filter(m=>m&&validD(m[1])&&toC(m[2])>0).map(m=>({a:toC(m[2]),to:acc(m[3]),d:m[1],h:'12:00',at:i,...(m[4]?{w:m[4]}:{})}));if(ps.length&&(g(r,'bill')||ps.reduce((s,p)=>s+p.a,0)<=v.cl.a))v.cl.ps=ps;else if(validD(g(r,'claim received'))){v.cl.dn=g(r,'claim received');v.cl.to=v.f}}
  const bi=g(r,'bill');if(v.cl&&/^bill_\w+$/.test(bi)){const B=gb[bi]??={n:g(r,'bill name').slice(0,40),pp:[],ps:[]};B.pp.push(...v.cl.pp||[]);B.ps.push(...v.cl.ps||[]);v.cl={a:v.cl.a,w:'',k:'o',g:bi}}
  const id='c'+Store.hash(r.join('|')+rows.slice(0,i).filter(q=>q.join('|')===r.join('|')).length);if(!DB.e[id]||DB.e[id].x){ops.push(['e',id,v]);n++}});
 for(const k in gb)if(!DB.set[k]?.v)ops.push(['set',k,{v:gb[k]}]);if(ops.length)put(...ops);toast(t('imported',{n}));
}
$('fDoc').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const s=await f.text();if(/^\s*\{/.test(s)){const o=JSON.parse(s);if(o.app!=='dunhuang-ledger')throw 0;const n=mergeInto(DB,o.db);if(o.prefs&&typeof o.prefs==='object'){for(const k of['theme','fs','ff'])if([0,1,2,3,4].includes(+o.prefs[k]))P[k]=+o.prefs[k];ls('prefs',P);look()}build();render();keep();later();toast(t('imported',{n}))}else csvIn(s)}catch{toast(t('badFile'))}});

/* ---------- updates: GitHub gives every deploy a new tag ---------- */
let ver=null;const busy=()=>!!document.querySelector('dialog[open]');
async function tag(){const r=await Promise.all(['app.js','app.css','./'].map(f=>fetch(f,{method:'HEAD',cache:'no-store'})));if(r.some(x=>!x.ok))throw 0;const m=r[0].headers.get('last-modified');if(m)verT=new Date(m).toLocaleString(t.loc,{...DM,hour:'2-digit',minute:'2-digit'});return r.map(x=>(x.headers.get('etag')||'').replace('W/','')).join()}
async function upd(say){try{const v=await tag();ver=ver||localStorage.getItem('ver');if(ver&&v!==ver){if(say===true||!busy()){toast(t('updating'));
  /* replace the browser's saved copies first, or the reload could show the old version again */
  await Promise.all(['./','index.html','app.css','i18n.js','parse.js','store.js','app.js'].map(f=>fetch(f,{cache:'reload'})));localStorage.setItem('ver',v);location.reload()}return}ver=v;localStorage.setItem('ver',v);if(say===true){toast(t('updated'));settings()}}catch{if(say===true)toast(t('syncOffline'))}}

let tt;function toast(m,undo){const e=$('toast'),o=[...document.querySelectorAll('dialog[open]')];clearTimeout(tt);(top0(o)||document.body).append(e);e.textContent=m;if(undo){const b=document.createElement('button');b.textContent=t('undo');b.onclick=()=>{e.hidden=true;undo()};e.append(b)}e.hidden=false;tt=setTimeout(()=>e.hidden=true,undo?7000:3200)}
const stack=[];const top0=o=>stack.filter(d=>o.includes(d)).pop();
/* keep open panels inside the space above the phone keyboard */
const vv=window.visualViewport;function fit(){const gone=Math.max(innerHeight,R.clientHeight)-vv.height,kb=gone>120&&vv.scale<1.05;R.classList.toggle('kb',kb);
 if(kb){R.style.setProperty('--vh',vv.height+'px');R.style.setProperty('--kb',Math.max(0,gone-vv.offsetTop)+'px');R.style.setProperty('--ot',Math.max(0,vv.offsetTop)+'px')}else{R.style.removeProperty('--ot');R.style.removeProperty('--vh');R.style.removeProperty('--kb')}}
if(vv){vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit)}
let vw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==vw){vw=innerWidth;if($('crop').open)stage()}});
for(const d of document.querySelectorAll('dialog')){const s=d.showModal.bind(d);d.showModal=()=>{s();stack.push(d)};d.addEventListener('close',()=>{const i=stack.lastIndexOf(d);if(i>=0)stack.splice(i,1);if(d.contains($('toast')))(top0([...document.querySelectorAll('dialog[open]')])||document.body).append($('toast'))})}

/* ---------- actions ---------- */
let py;const years=()=>{$('monY').textContent=fd(py+'-01',{year:'numeric'});$('monG').innerHTML=[...Array(12)].map((_,i)=>{const m=py+'-'+p2(i+1);return`<button data-a="setM" data-v="${m}" aria-pressed="${m===M()}">${fd(m,{month:'short'})}</button>`}).join('')};
const clip=async s=>{try{await navigator.clipboard.writeText(s);toast(t('copied'))}catch{toast(t('syncBad'))}};
const toMonth=m=>m===today().slice(0,7)?today():m+'-01';
const A={
 tab(v){S.tab=v;S.hit=null;render();scrollTo(0,0)},new(){openEntry()},newOn(){openEntry(S.d===today()?{}:{d:S.d})},newClaim(v){openEntry({cl:{a:null,w:'',k:v==='c'?'c':'o'}})},
 mv(v){S.hit=null;S.d=S.tab==='stats'?shift(S.d,+v,S.per):toMonth(addM(S.d,+v).slice(0,7));render()},month(){py=+S.d.slice(0,4);years();$('mon').showModal()},yr(v){py+=+v;years()},setM(v){S.d=toMonth(v);S.hit=null;$('mon').close();render()},
 day(v){S.d=v;render()},dayGo(v){S.d=v;S.tab='calendar';render();scrollTo(0,0)},per(v){S.per=v;S.hit=null;render()},kind(v){S.kind=v;S.hit=null;render()},hit(v){S.hit=S.hit===v?null:v;render()},
 drill(v){if(v==='*')return;const r=period();openFind({c:v,k:S.kind,a:r.a,b:r.b})},find(){openFind()},set(){settings();$('set').showModal()},hide(){pref('hide',!P.hide)},
 edit(v){const e=E.find(x=>x.id===v);if(e)openEntry({...e,to:e.to||undefined,x:dec(e.a),h:e.h||'12:00',cl:e.cl?{...e.cl,a:e.cl.fl?null:e.cl.a}:null})},
 allOk(){put(...E.filter(e=>e.s).map(e=>{const{s,...v}=bare(e);return['e',e.id,v]}))},fixShot(k){const v=DB.inb[k];openEntry({d:v.d,h:v.h,inb:k});toast(v.tx.replace(/\s+/g,' ').slice(0,140))},dropShot(k){const o=DB.inb[k];put(['inb',k,{x:1}]);toast(t('deleted'),()=>put(['inb',k,o]))},
 type(v){D.t=v;if(v!=='x'&&CT[D.c]?.k!==v)D.c=cats(v)[0]?.[0];drawEntry()},pick(v){D.c=v;for(const b of $('cats').querySelectorAll('[data-a=pick]'))b.setAttribute('aria-pressed',b.dataset.v===v)},
 hist,histGo,histM(v){if(v){HM=v;drawSub();$('subB').scrollTop=0}},psRm,askFd,askYes,askNo(){$('ask').close()},askRen(){const k=askK;$('ask').close();mature(k)},delAcc,delClaim,key,save(){saveEntry()},again(){saveEntry(true)},delEntry(){$('entry').close();rm(D.id)},rm,useN,claimForm,billForm(v){billForm(v)},gPick,gTick,pkGo,gbRm,got,photo,
 pickF(v){$(v).click()},noPh(){D.p=D.pb=null;marks();$('photo').close()},async recrop(){const u=D.pb?D.pu:await getPhoto(D.p);if(u)openCrop(u,false,onPick)},cropOk(){cropOk()},whole(){cropOk(true)},rot,
 acct(v){acctForm(v)},newAcc:banks,bank(v,b){acctForm(null,v,b.dataset.k,b.dataset.c)},ownIc(){onPick=x=>icon.set(x);onPick.sq=true;$('fGal').click()},stdIc(){icon.set('')},lkPic(){onPick=x=>LK&&lkSet({im:x,em:''});onPick.sq=true;$('fGal').click()},lkStd(){lkSet({im:'',em:''})},
 cat(v,b){catForm(v,b.dataset.k||D?.t)},budget:budForm,frmDel(){$('frm').close();onDel()},stop(v){const r=RU[v];put(['ru',v,{x:1}]);toast(t('gone'),()=>put(['ru',v,r]))},
 theme(v){pref('theme',+v)},mode(v){pref('mode',v)},fs(v){pref('fs',+v)},ff(v){pref('ff',+v)},bo(v){pref('bo',+v)},
 lst(v){openSub(t(LISTS.find(x=>x[0]===v)[1]),catList(v))},who(v){ppAdd(v)},ppAdd(){ppAdd()},ppEq,ppRm(v,b){b.closest('.pp').remove();if(!$('ppL').children.length)$('ppL').innerHTML=ppRow();ppSync()},subRep(){openSub(t('repeats'),repList)},subSync(){openSub(t('syncGit'),syncPage)},subShot(){openSub(t('shortcut'),shotPage)},subInst(){openSub(t('install'),()=>`<div class="list"><p style="padding:14px 16px;line-height:1.5">${t('installP')}</p></div>`)},
 subErase(){openSub(t('erase'),()=>`<div class="list"><p style="padding:14px 16px;line-height:1.5">${t('eraseP')}</p></div><button class="wide" data-a="erase">${t('erase')}</button>`)},
 async erase(){CF=null;clearTimeout(lt);ls('gh',null);for(const s of['kv','photo','pend'])await idb.clear(s).catch(()=>{});location.reload()},
 conn,syncNow:sync,async chkNow(){await sync();const y=$('subB').scrollTop;drawSub();$('subB').scrollTop=y},disc(){CF=null;ls('gh',null);st='';drawSub();render()},copy(v,b){clip(b.dataset.c)},copyT(){clip('Bearer '+CF.t)},
 readT(){const r=parseShot($('shotT').value,{d:today(),h:nowH()});if(!r.a)return toast(t('shotFail'));const v=fill(r);keep();$('sub').close();$('set').close();openEntry({...v,to:undefined,x:dec(v.a)})},
 csvOut,docIn(){$('fDoc').click()},bakOut(){give(`ledger-backup-${today()}.json`,JSON.stringify({app:'dunhuang-ledger',v:1,db:DB,prefs:P}),'application/json')},upd(){upd(true)},
 close(v,b){const d=b.closest('dialog');if(d.id==='sub'&&subUp)return subUp();d.close()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)return void A[b.dataset.a](b.dataset.v,b);if(e.target.tagName==='DIALOG'&&!/entry|frm|crop/.test(e.target.id))e.target.close()});
$('frmB').addEventListener('submit',e=>{e.preventDefault();if(onForm(new FormData(e.target))===true)$('frm').close()});
$('q').addEventListener('input',results);
/* swipe a row right for Edit and Delete, or left for Delete; one row stays open at a time */
let sw=null,swOpen=null,swEat=false;
const swSet=(r,x)=>{const T=r.firstElementChild;T.style.transform=x?`translateX(${x}px)`:'';r.dataset.x=x;if(x)swOpen=r;else if(swOpen===r)swOpen=null};
addEventListener('pointerdown',e=>{swEat=false;const r=e.target.closest?.('.sw');if(swOpen&&swOpen!==r){if(swOpen.isConnected)swSet(swOpen,0);swOpen=null;swEat=!!r}if(!r||!e.isPrimary||e.button)return;sw={r,x:e.clientX,y:e.clientY,b:+r.dataset.x||0,l:r.querySelector('.sl').offsetWidth,w:r.querySelector('.sr').offsetWidth}});
addEventListener('pointermove',e=>{if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;
 if(!sw.on){if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){sw=null;return}if(Math.abs(dx)<8)return;sw.on=1;sw.r.classList.add('drag');try{sw.r.setPointerCapture(e.pointerId)}catch{}}
 let x=sw.b+dx;if(x>sw.l)x=sw.l+(x-sw.l)/4;if(x<-sw.w)x=-sw.w+(x+sw.w)/4;sw.n=x;sw.r.firstElementChild.style.transform=`translateX(${x}px)`});
const swEnd=e=>{if(!sw)return;const{r,on,n,b,l,w}=sw;sw=null;if(!on)return;r.classList.remove('drag');swEat=e.type==='pointerup';if(e.type!=='pointerup')return swSet(r,b);swSet(r,b?(b>0?n>l*.7?l:0:n<-w*.7?-w:0):n>l*.3?l:n<-w*.3?-w:0)};
addEventListener('pointerup',swEnd);addEventListener('pointercancel',swEnd);
/* Hold an icon or a row, then drag it to a new place. Only transforms move while dragging; the real order changes on release. */
let mv=null,mvEat=false,mvT;
const mvDrop=()=>{clearTimeout(mvT);mv=null};
function mvStart(){const g=mv;if(!g||!g.el.isConnected)return mvDrop();g.on=true;
 const q=g.box.getBoundingClientRect();g.sx=g.sc.scrollLeft;g.sy=g.sc.scrollTop;
 g.els=[...g.box.querySelectorAll(g.sel)];g.at=g.els.map(e=>{const b=e.getBoundingClientRect();return{x:b.left-q.left,y:b.top-q.top,w:b.width,h:b.height}});
 g.i=g.to=g.els.indexOf(g.el);g.box.classList.add('moving');g.el.classList.add('held');mvEat=true;requestAnimationFrame(mvRoll);mvMove()}
/* where every item sits when the held one is at place n */
function mvPlace(g,n){const o=g.els.map((_,i)=>i);o.splice(n,0,o.splice(g.i,1)[0]);const p=[];let y=g.at[0].y;o.forEach((i,j)=>{p[i]=g.list?{x:g.at[i].x,y}:g.at[j];y+=g.at[i].h});return p}
function mvMove(){const g=mv;if(!g?.on)return;const a=g.at[g.i],dx=g.list?0:g.px-g.x+g.sc.scrollLeft-g.sx;let dy=g.py-g.y+g.sc.scrollTop-g.sy;
 if(g.list){const z=g.at[g.at.length-1];dy=Math.max(g.at[0].y-a.y,Math.min(z.y+z.h-a.h-a.y,dy))}
 g.el.style.transform=`translate(${dx}px,${dy}px) scale(${g.list?1.02:1.14})`;
 let n=g.to,m=1/0;g.at.forEach((b,i)=>{const d=Math.hypot(g.list?0:b.x+b.w/2-a.x-a.w/2-dx,b.y+b.h/2-a.y-a.h/2-dy);if(d<m-.5){m=d;n=i}});
 if(n===g.to)return;g.to=n;mvPlace(g,n).forEach((p,i)=>{if(i!==g.i)g.els[i].style.transform=`translate(${p.x-g.at[i].x}px,${p.y-g.at[i].y}px)`})}
/* near an edge, the list scrolls along */
function mvRoll(){const g=mv;if(!g?.on||g.end)return;const b=g.sc.getBoundingClientRect(),v=(p,a,z)=>p<a+36?-Math.min(9,(a+36-p)/4):p>z-36?Math.min(9,(p-z+36)/4):0,x=g.sc.scrollLeft,y=g.sc.scrollTop;
 g.sc.scrollTop+=v(g.py,b.top,Math.min(b.bottom,innerHeight));if(!g.list)g.sc.scrollLeft+=v(g.px,b.left,b.right);if(x!==g.sc.scrollLeft||y!==g.sc.scrollTop)mvMove();requestAnimationFrame(mvRoll)}
function mvEnd(ok){clearTimeout(mvT);const g=mv;if(!g||g.end)return;if(!g.on)return mv=null;g.end=true;if(!ok){g.to=g.i;for(const e of g.els)e.style.transform=''}
 const p=mvPlace(g,g.to)[g.i],a=g.at[g.i];g.el.classList.add('drop');g.el.style.transform=`translate(${p.x-a.x}px,${p.y-a.y}px)`;
 setTimeout(()=>{const o=[...g.els];o.splice(g.to,0,o.splice(g.i,1)[0]);const same=g.to===g.i;g.box.classList.add('still');
  if(!same&&g.box.isConnected){const z=g.els[g.els.length-1].nextSibling;for(const e of o)g.box.insertBefore(e,z)}
  for(const e of o){e.style.transform='';e.classList.remove('held','drop')}g.box.classList.remove('moving');void g.box.offsetWidth;g.box.classList.remove('still');mv=null;
  if(!same)put(['set','ord_'+g.k,{v:o.map(e=>e.dataset.v)}])},190)}
addEventListener('pointerdown',e=>{mvEat=false;if(mv){if(!mv.end)mvEnd(false);return}if(!e.isPrimary||e.button)return;
 const el=e.target.closest?.('#cats>[data-a=pick],.ord>.it');if(!el)return;const list=el.classList.contains('it'),box=el.parentElement;
 mv={el,box,list,sc:list?$('subB'):box,sel:list?':scope>.it':':scope>[data-a=pick]',k:list?box.dataset.k:D.t,x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY};
 if(e.target.closest('.grip'))mvStart();else mvT=setTimeout(mvStart,380)});
addEventListener('pointermove',e=>{if(!mv||!e.isPrimary||mv.end)return;mv.px=e.clientX;mv.py=e.clientY;if(mv.on)mvMove();else if(Math.hypot(mv.px-mv.x,mv.py-mv.y)>9)mvDrop()});
addEventListener('pointerup',()=>mvEnd(true));addEventListener('pointercancel',()=>mvEnd(false));
for(const i of['cats','subB']){$(i).addEventListener('touchmove',e=>{if(mv?.on&&e.cancelable)e.preventDefault()},{passive:false});$(i).addEventListener('contextmenu',e=>{if(mv||mvEat)e.preventDefault()})}
addEventListener('click',e=>{if(mvEat){mvEat=false;if(e.target.closest?.('#cats,.ord')){e.stopImmediatePropagation();e.preventDefault()}}},true);
/* the tap that ends a swipe, or closes an open row, must not also open the entry */
addEventListener('click',e=>{const r=e.target.closest?.('.sw');if(swEat){swEat=false;e.stopPropagation();e.preventDefault();return}if(r&&+r.dataset.x){const btn=e.target.closest('.sl,.sr');swSet(r,0);if(!btn){e.stopPropagation();e.preventDefault()}}},true);
addEventListener('keydown',e=>{if(e.key==='Tab')R.classList.add('tabkey')},true);addEventListener('pointerdown',()=>R.classList.remove('tabkey'),true);
for(const i of['q','nt'])$(i).addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)e.target.blur()});
document.addEventListener('change',e=>{const i=e.target.id,v=e.target.value;
 if(i==='dt'){D.d=v?v.slice(0,10):null;D.h=v?v.slice(11,16):null;left()}if(i==='ac'||i==='tf')D.f=v;if(i==='tt')D.to=v;if(i==='rp')marks();
 if(i==='sLang')pref('lang',v);if(i==='sCur')put(['set','cur',{v}]);if(i==='sAcc')pref('acc',v);if(i==='sWs')pref('ws',+v)});
$('entry').addEventListener('keydown',e=>{if(/INPUT|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey)return;const k={Backspace:'del','-':'−',',':'.'}[e.key]||e.key;if(/^(\d|\.|\+|−|del)$/.test(k)){e.preventDefault();key(k)}});
for(const h of document.querySelectorAll('.hd')){const d=h.closest('dialog');let y0=null,dy=0;
 h.addEventListener('pointerdown',e=>{if(e.target.tagName==='INPUT')return;y0=e.clientY;dy=0;d.classList.remove('settle')});
 h.addEventListener('pointermove',e=>{if(y0===null)return;dy=Math.max(0,e.clientY-y0);if(dy>6){if(!h.hasPointerCapture(e.pointerId))h.setPointerCapture(e.pointerId);d.style.transform=`translateY(${dy}px)`}});
 const end=e=>{if(y0===null)return;y0=null;d.classList.add('settle');d.style.transform='';if(e.type==='pointerup'&&dy>90)d.close()};h.addEventListener('pointerup',end);h.addEventListener('pointercancel',end)}
for(const b of document.querySelectorAll('.x'))b.innerHTML=ico(b.dataset.a==='delEntry'?'bin':b.dataset.v<0?'l':'r');

/* ---------- keep up with the phone: date, light or dark, new version, screenshots ---------- */
let seen=today();
function tick(){if(P.mode==='auto'&&(dark.matches?'dark':'light')!==R.dataset.mode){look();render()}const n=today();if(n!==seen){if(S.d===seen)S.d=n;else if(M()===seen.slice(0,7)&&S.d>seen)S.d=n;seen=n;due();render();if($('entry').open&&!D.d&&!D.id)$('dt').value=n+'T'+nowH()}}
$('ask').addEventListener('close',()=>{if(askK)ls('fdno',{...fdNo(),[askK]:today()})});
function wake(){if(document.hidden)return;look();tick();render();sync();upd()}
document.addEventListener('visibilitychange',wake);addEventListener('pageshow',e=>{if(e.persisted)wake()});addEventListener('online',()=>sync());
setInterval(()=>{tick();askDue()},5000);setInterval(()=>{if(!document.hidden)sync()},30000);setInterval(()=>{if(!document.hidden)upd()},120000);

(async()=>{
 look();
 try{DB={...blank(),...await idb.get('kv','db')};META=await idb.get('kv','meta')||{}}catch{noStore=true;setTimeout(()=>toast(t('noStore')),500)}
 build();render();if(CF)await sync();due();ready=true;askDue();upd();navigator.storage?.persist?.().catch(()=>{});
 if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
})();
