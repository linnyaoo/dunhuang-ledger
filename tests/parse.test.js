require('../parse.js');const as=require('assert'),st={d:'2026-12-26',h:'21:30'};
const T=[
['tng',"9:14\nTouch 'n Go eWallet\nPayment Successful\nRM 12.50\nMerchant\nZUS COFFEE KLCC\nDate/Time\n26/12/2026 21:14:05\nPayment Method\neWallet Balance\nRM 88.10\nTransaction No.\n20261226123456789",{a:1250,d:'2026-12-26',h:'21:14',b:'tng',n:'ZUS COFFEE KLCC',c:'drink',t:'e'}],
['maybank transfer',"21:20\nTransfer Successful\nMAE by Maybank\nAmount\nRM1,250.00\n26 Dec 2026, 9:18 PM\nRecipient\nALI BIN ABU\nCIMB Bank\n7012345678\nReference ID\nM2U99812",{a:125000,d:'2026-12-26',h:'21:18',b:'maybank',n:'ALI BIN ABU',t:'e'}],
['duitnow to maybank from rhb',"DuitNow QR\nRHB\nFrom\nRHB Smart Account\nTo\nRESTORAN NASI KANDAR\nMaybank\nTotal\nMYR 23.90\nFee RM 0.50\n25-12-2026 01:05 PM",{a:2390,d:'2026-12-25',h:'13:05',b:'rhb',n:'RESTORAN NASI KANDAR',c:'food',t:'e'}],
['grab dots',"Your ride\nTotal\nRM 18.00\nPaid with GrabPay\nDec 24, 2026 9.05 am\nDiscount RM 3.00",{a:1800,d:'2026-12-24',h:'09:05',b:'grab',c:'bus',t:'e'}],
['receipt',"JAYA GROCER\nSUBTOTAL 44.10\nSST 1.20\nTOTAL 45.30\nCASH 50.00\nCHANGE 4.70\n2026-12-23 18:42",{a:4530,d:'2026-12-23',h:'18:42',c:'groc',t:'e'}],
['income',"Hong Leong Connect\nYou have received\nRM 300.00\nfrom TAN AH KOW\n26/12/2026 08:01",{a:30000,b:'hlb',t:'i',h:'08:01'}],
['chinese',"支付成功\nTouch 'n Go\n金额\nRM 8.80\n2026年12月26日 12:30\n商家\n茶餐室",{a:880,h:'12:30',b:'tng',n:'茶餐室',t:'e'}],
['status bar only',"20:55\nPaid\nRM 5\nBoost\nBalance RM 100.00",{a:500,d:'2026-12-26',h:'21:30',b:'boost'}],
['spaylater',"Payment Successful\nRM 45.90\nShopee\nPayment Method\nSPayLater\n26/12/2026 20:10",{a:4590,d:'2026-12-26',h:'20:10',b:'spl',t:'e'}],
['shopeepay',"Payment Successful\nRM 6.00\nShopeePay\n26/12/2026 20:15",{a:600,h:'20:15',b:'spay',t:'e'}],
['edited',"EDIT\nRM 15.90 lunch maybank\nEND\nTouch 'n Go eWallet\nRM 12.50\n26/12/2026 21:14",{a:1590,d:'2026-12-26',h:'21:14',b:'maybank',w:'lunch maybank',wc:'food'}],
['confirmed as is',"EDIT\nRM 12.50\nEND\nTouch 'n Go eWallet\nRM 12.50\nMerchant\nZUS COFFEE\n26/12/2026 21:14",{a:1250,b:'tng',w:'',n:'ZUS COFFEE',c:'drink'}],
['typed by hand',"EDIT\n1,240 rent\nEND\nHome",{a:124000,w:'rent'}],
['box left empty',"EDIT\n\nEND\nPaid RM 8.00",{a:800,w:''}],
['tapped choices',"EDIT\nRM 12.50\n🏦 Maybank Savings\n🔖 Food\nEND\nTouch 'n Go eWallet\nRM 12.50\nMerchant\nZUS COFFEE",{a:1250,pa:'Maybank Savings',pc:'Food',pi:false,w:'',n:'ZUS COFFEE'}],
['tapped on one line, other order',"EDIT\nRM 9.00 🔖 Food 2 🏦 Bank 99\nEND\nHome",{a:900,pa:'Bank 99',pc:'Food 2',w:''}],
['no amount',"Home\nWhatsApp\nCamera",{a:0}],
['old year date w/o year',"Paid RM 9.90\n3 Dec 10:20 AM\nPublic Bank",{a:990,d:'2026-12-03',h:'10:20',b:'pbb'}]];
let bad=0;for(const[n,x,w]of T){const r=parseShot(x,st);r.b=r.banks[0];for(const k in w)if(r[k]!==w[k]){bad++;console.log('FAIL',n,k,'got',r[k],'want',w[k])}}
console.log(bad?bad+' failures':T.length+' screenshot samples read correctly');process.exit(bad?1:0);
