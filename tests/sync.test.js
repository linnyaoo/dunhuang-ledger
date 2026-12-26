// two phones and a Shortcut sharing one fake GitHub repository
require('../parse.js');require('../store.js');const as=require('assert'),{blank,makeSync,hash}=Store;
const files={};let n=0,failPut=0;const sha=()=>'s'+(++n);
global.fetch=async(u,o)=>{const p=decodeURIComponent(u.split('/repos/o/r')[1]).replace('/contents/',''),R=(s,b)=>({ok:s<300,status:s,json:async()=>b,text:async()=>b,blob:async()=>b});
 if(o.method==='GET'){if(p==='lists.json')return files[p]?R(200,{sha:files[p].sha,content:Buffer.from(files[p].t).toString('base64')}):R(404);if(/\.\w+$/.test(p))return files[p]?R(200,files[p].t):R(404);const l=Object.keys(files).filter(k=>k.startsWith(p+'/'));return l.length?R(200,l.map(k=>({name:k.slice(p.length+1),sha:files[k].sha,type:'file'}))):R(404)}
 const b=JSON.parse(o.body);if(o.method==='DELETE'){if(!files[p])return R(404);delete files[p];return R(200,{})}
 if(failPut){failPut--;files['data/core.json']&&(files['data/core.json'].sha=sha());return R(409)}
 if(files[p]&&files[p].sha!==b.sha)return R(b.sha?409:422);files[p]={t:Buffer.from(b.content,'base64').toString(),sha:sha()};return R(200,{content:{sha:files[p].sha}})};
const phone=()=>{const P={db:blank(),m:{},l:null};P.s=makeSync({cfg:()=>({o:'o',r:'r',t:'x'}),db:()=>P.db,meta:()=>P.m,lists:()=>P.l,saveMeta:async()=>{},onMerged:async()=>{},photos:{pending:async()=>[],get:async()=>{},sent:async()=>{}},
 ingest:async(id,t)=>{const k='s'+id;if(P.db.e[k])return false;const r=parseShot(t,{d:'2026-12-26',h:'21:30'});P.db.e[k]={t:r.t,a:r.a,d:r.d,h:r.h,u:Date.now()};return true}});return P};
(async()=>{const A=phone(),B=phone();
A.db.e.a={a:100,d:'2026-12-01',n:'咖啡 ☕',u:1};await A.s.sync();await B.s.sync();as.equal(B.db.e.a.n,'咖啡 ☕');
B.db.e.b={a:200,d:'2027-01-01',u:2};A.db.e.a={x:1,d:'2026-12-01',u:3};await Promise.all([B.s.sync()]);await A.s.sync();await B.s.sync();as.equal(A.db.e.b.a,200);as.equal(B.db.e.a.x,1);
const before=n;await A.s.sync();await B.s.sync();as.equal(n,before,'idle sync writes nothing');
files['inbox/20261226211405.txt']={t:"Touch 'n Go\nRM 12.50\n26/12/2026 21:14",sha:sha()};as.equal(await A.s.sync(),1);as.equal(A.db.e.s20261226211405.a,1250);as.ok(!files['inbox/20261226211405.txt']);await B.s.sync();as.equal(B.db.e.s20261226211405.h,'21:14');
A.db.set.cur={v:'MYR',u:5};failPut=1;await A.s.sync();await B.s.sync();as.equal(B.db.set.cur.v,'MYR');
// move an entry across years
A.db.e.b={a:200,d:'2026-12-31',u:9};await A.s.sync();await B.s.sync();as.equal(B.db.e.b.d,'2026-12-31');as.equal(Object.keys(B.db.e).length,3);
// lists for the Shortcut: written once, again only on a change, from either phone
A.l={key:'1',data:{accounts:['🏦 Cash'],categories:['🔖 Food']}};await A.s.sync();as.deepEqual(JSON.parse(files['lists.json'].t).accounts,['🏦 Cash']);const m=n;await A.s.sync();as.equal(n,m,'unchanged lists are not sent again');
B.l={key:'2',data:{accounts:['🏦 Cash','🏦 CIMB'],categories:[]}};await B.s.sync();as.equal(JSON.parse(files['lists.json'].t).accounts[1],'🏦 CIMB');A.l=B.l;await A.s.sync();
console.log('sync: two devices, inbox, conflict retry and deletes all agree')})().catch(e=>{console.error(e);process.exit(1)});
