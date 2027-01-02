/* key | English | 繁體中文 | 简体中文 | 한국어 | ไทย */
(g=>{
const LANGS=[['en','English','en-GB'],['zh-Hant','繁體中文','zh-TW'],['zh-Hans','简体中文','zh-CN'],['ko','한국어','ko-KR'],['th','ไทย','th-TH-u-ca-gregory']];
const RAW=`
ledger|Ledger|帳本|账本|가계부|รายการ
assets|Assets|資產|资产|자산|สินทรัพย์
calendar|Calendar|日曆|日历|달력|ปฏิทิน
stats|Stats|統計|统计|통계|สถิติ
settings|Settings|設定|设置|설정|ตั้งค่า
search|Search|搜尋|搜索|검색|ค้นหา
add|Add an entry|新增記錄|添加记录|기록 추가|เพิ่มรายการ
cancel|Cancel|取消|取消|취소|ยกเลิก
done|Done|完成|完成|완료|เสร็จ
save|Save|儲存|保存|저장|บันทึก
saveMore|Save, add more|儲存並繼續|保存并继续|저장 후 계속|บันทึกแล้วเพิ่ม
delete|Delete|刪除|删除|삭제|ลบ
undo|Undo|復原|撤销|실행 취소|เลิกทำ
remove|Remove|移除|移除|제거|นำออก
edit|Edit|編輯|编辑|편집|แก้ไข
prev|Previous|上一個|上一个|이전|ก่อนหน้า
next|Next|下一個|下一个|다음|ถัดไป
back|Back|返回|返回|뒤로|กลับ
newEntry|New entry|新記錄|新记录|새 기록|รายการใหม่
editEntry|Edit entry|編輯記錄|编辑记录|기록 편집|แก้ไขรายการ
expense|Expense|支出|支出|지출|รายจ่าย
income|Income|收入|收入|수입|รายรับ
transfer|Transfer|轉帳|转账|이체|โอน
expenses|Expenses|支出|支出|지출|รายจ่าย
from|From|從|从|보내는 계좌|จาก
to|To|到|到|받는 계좌|ไปยัง
note|Add a note|新增備註|添加备注|메모 추가|เพิ่มโน้ต
account|Account|帳戶|账户|계좌|บัญชี
dateTime|Date and time|日期和時間|日期和时间|날짜와 시간|วันและเวลา
repeat|Repeat|重複|重复|반복|ทำซ้ำ
once|Once|單次|单次|한 번|ครั้งเดียว
weekly|Weekly|每週|每周|매주|ทุกสัปดาห์
monthly|Monthly|每月|每月|매월|ทุกเดือน
yearly|Yearly|每年|每年|매년|ทุกปี
new|New|新增|添加|추가|เพิ่ม
photo|Photo|照片|照片|사진|รูปภาพ
takePhoto|Take photo|拍照|拍照|사진 찍기|ถ่ายรูป
choosePhoto|Choose from gallery|從相簿選擇|从相册选择|앨범에서 선택|เลือกจากคลังภาพ
crop|Crop photo|裁剪照片|裁剪照片|사진 자르기|ครอบตัดรูป
cropAgain|Crop|裁剪|裁剪|자르기|ครอบตัด
rotate|Rotate|旋轉|旋转|회전|หมุน
useAll|Whole photo|整張照片|整张照片|전체 사진|ทั้งรูป
badPhoto|This photo could not be opened|無法開啟這張照片|无法打开这张照片|사진을 열 수 없습니다|เปิดรูปนี้ไม่ได้
noPhoto|The photo is not on this phone. Turn on sync to load it.|這部手機沒有這張照片，請開啟同步載入。|这部手机没有这张照片，请开启同步加载。|이 휴대폰에 사진이 없습니다. 동기화를 켜서 불러오세요.|ไม่มีรูปในเครื่องนี้ เปิดการซิงค์เพื่อโหลด
spent|Spent|支出|支出|지출|ใช้ไป
received|Received|收入|收入|수입|ได้รับ
balance|Balance|結餘|结余|잔액|คงเหลือ
today|Today|今天|今天|오늘|วันนี้
out|Out|支|支|지출|ออก
in|In|收|收|수입|เข้า
budget|Monthly budget|每月預算|每月预算|월 예산|งบประจำเดือน
setBudget|Set a budget|設定預算|设置预算|예산 설정|ตั้งงบ
noBudget|No monthly budget yet|尚未設定每月預算|尚未设置每月预算|월 예산이 없습니다|ยังไม่มีงบประจำเดือน
left|{v} left|剩餘 {v}|剩余 {v}|{v} 남음|เหลือ {v}
over|{v} over budget|超支 {v}|超支 {v}|{v} 초과|เกินงบ {v}
bLeft|Budget left {v}|預算剩 {v}|预算剩 {v}|남은 예산 {v}|งบเหลือ {v}
bOver|Over budget {v}|超支 {v}|超支 {v}|예산 초과 {v}|เกินงบ {v}
bAfter|{v} of budget left after this|記下後預算剩 {v}|记下后预算剩 {v}|기록 후 예산 {v} 남음|หลังรายการนี้งบเหลือ {v}
bAfterOver|{v} over budget after this|記下後超支 {v}|记下后超支 {v}|기록 후 예산 {v} 초과|หลังรายการนี้เกินงบ {v}
bUsed|{p}% of {v} used|已用 {v} 的 {p}%|已用 {v} 的 {p}%|{v} 중 {p}% 사용|ใช้ไป {p}% จาก {v}
perDay|{v} a day until month end|到月底每天可用 {v}|到月底每天可用 {v}|월말까지 하루 {v}|วันละ {v} ถึงสิ้นเดือน
wholeMonth|Whole month|整個月|整个月|한 달 전체|ทั้งเดือน
noLimit|No limit|不限|不限|제한 없음|ไม่จำกัด
catLimits|Limits for single categories are optional.|可選填各分類的上限。|可选填各分类的上限。|분류별 한도는 선택 사항입니다.|จะตั้งวงเงินแต่ละหมวดหรือไม่ก็ได้
emptyT|Nothing recorded in {m}|{m}沒有記錄|{m}没有记录|{m}에 기록이 없습니다|ไม่มีรายการใน{m}
emptyP|Tap the plus button to record what you spend.|點加號按鈕記下你的支出。|点加号按钮记下你的支出。|더하기 버튼을 눌러 지출을 기록하세요.|แตะปุ่มบวกเพื่อบันทึกรายจ่าย
addBanks|Add your banks and wallets|加入你的銀行和電子錢包|添加你的银行和电子钱包|은행과 지갑 추가|เพิ่มธนาคารและวอลเล็ต
addBanksP|Then every expense updates the right balance.|之後每筆支出都會更新對應餘額。|之后每笔支出都会更新对应余额。|지출할 때마다 해당 잔액이 바뀝니다.|แล้วทุกรายจ่ายจะปรับยอดบัญชีให้เอง
checkShots|{n} from screenshots to check|{n} 筆截圖記錄待核對|{n} 笔截图记录待核对|스크린샷 기록 {n}건 확인 필요|มี {n} รายการจากภาพหน้าจอที่ต้องตรวจ
shotFail|Screenshot without an amount|截圖中找不到金額|截图中找不到金额|금액이 없는 스크린샷|ภาพหน้าจอที่ไม่พบจำนวนเงิน
shotFailP|Tap to enter it yourself|點按自行輸入|点按自行输入|눌러서 직접 입력|แตะเพื่อกรอกเอง
shot|Screenshot|截圖|截图|스크린샷|ภาพหน้าจอ
looksRight|All correct|全部正確|全部正确|모두 맞음|ถูกต้องทั้งหมด
shotSaved|{n} recorded from screenshots|已從截圖記錄 {n} 筆|已从截图记录 {n} 笔|스크린샷에서 {n}건 기록됨|บันทึกจากภาพหน้าจอ {n} รายการ
netWorth|Net worth|淨資產|净资产|순자산|มูลค่าสุทธิ
totalAssets|Total assets|總資產|总资产|총자산|สินทรัพย์รวม
debts|Debts|負債|负债|부채|หนี้สิน
hide|Hide amounts|隱藏金額|隐藏金额|금액 숨기기|ซ่อนจำนวนเงิน
show|Show amounts|顯示金額|显示金额|금액 보기|แสดงจำนวนเงิน
addAccount|Add account|新增帳戶|添加账户|계좌 추가|เพิ่มบัญชี
newAccount|New account|新帳戶|新账户|새 계좌|บัญชีใหม่
editAccount|Edit account|編輯帳戶|编辑账户|계좌 편집|แก้ไขบัญชี
chooseBank|Choose a bank or wallet|選擇銀行或錢包|选择银行或钱包|은행 또는 지갑 선택|เลือกธนาคารหรือวอลเล็ต
name|Name|名稱|名称|이름|ชื่อ
kind|Type|類型|类型|유형|ประเภท
asset|Asset|資產|资产|자산|สินทรัพย์
debt|Debt|負債|负债|부채|หนี้
balNow|Balance now|目前餘額|当前余额|현재 잔액|ยอดปัจจุบัน
owedNow|Amount owed now|目前欠款|当前欠款|현재 갚을 금액|ยอดค้างชำระ
ownIcon|Use my own icon|使用自己的圖示|使用自己的图标|내 아이콘 사용|ใช้ไอคอนของฉัน
bankIcon|Use the standard icon|使用預設圖示|使用默认图标|기본 아이콘 사용|ใช้ไอคอนมาตรฐาน
claims|Others owe me|別人欠我|别人欠我|돌려받을 돈|คนอื่นค้างฉัน
claimsHint|The full amount counts as spent until people pay you back. Each repayment lowers it and is added to the account you choose.|還款前，全額都算入支出。每次收到還款，支出會相應減少，款項會加入你選的帳戶。|还款前，全额都算入支出。每次收到还款，支出会相应减少，款项会加入你选的账户。|돌려받기 전까지는 전액이 지출로 계산됩니다. 돈을 받을 때마다 지출이 줄고, 선택한 계좌에 더해집니다.|ยอดเต็มนับเป็นรายจ่ายจนกว่าจะได้รับเงินคืน ทุกครั้งที่ได้คืน รายจ่ายจะลดลง และเงินจะเข้าบัญชีที่คุณเลือก
addClaim|Add|新增|添加|추가|เพิ่ม
claim|Others owe me|別人欠我|别人欠我|돌려받을 돈|คนอื่นค้างฉัน
claimAmt|Total owed to me|應還總額|应还总额|돌려받을 총액|ยอดที่ต้องคืนทั้งหมด
claimWho|Who owes me|誰要還我|谁要还我|돌려줄 사람|ใครต้องคืน
claimWhoP|Company, insurance, friend|公司、保險、朋友|公司、保险、朋友|회사, 보험, 친구|บริษัท ประกัน เพื่อน
fullAmt|Full amount|全額|全额|전액|เต็มจำนวน
notClaim|Nobody owes me for this|這筆不用還|这笔不用还|돌려받을 돈 없음|รายการนี้ไม่มีใครต้องคืน
gotIt|Received|已收到|已收到|받음|ได้รับแล้ว
gotTo|Paid back into|還款存入帳戶|还款存入账户|입금 계좌|คืนเข้าบัญชี
notGot|Mark as still waiting|改為待收|改为待收|대기로 되돌리기|เปลี่ยนเป็นยังไม่ได้รับ
claimed|Paid back in full: {v}|已全部還清 {v}|已全部还清 {v}|전액 돌려받음 {v}|ได้คืนครบ {v}
claiming|Still owed {v}|尚欠 {v}|还欠 {v}|받을 금액 {v}|ยังค้างคืน {v}
noClaims|Nobody owes you. When you add an expense, tap Others owe me.|沒有人欠你。新增支出時，點按「別人欠我」。|没有人欠你。添加支出时，点按“别人欠我”。|돌려받을 돈이 없습니다. 지출을 추가할 때 ‘돌려받을 돈’을 누르세요.|ไม่มีใครค้างคุณ ตอนเพิ่มรายจ่าย ให้แตะ “คนอื่นค้างฉัน”
over30|{n} days|{n} 天|{n} 天|{n}일|{n} วัน
psGot|Already paid back|已還給我|已还给我|돌려받은 돈|ได้คืนแล้ว
psNow|Amount paid back|還款金額|还款金额|돌려받은 금액|จำนวนที่ได้คืน
psLeft|Still owed|尚欠|还欠|남은 금액|ยังค้างอยู่
psOf|{v} of {t} back|已還 {v}／{t}|已还 {v}／{t}|{t} 중 {v} 받음|ได้คืน {v} จาก {t}
psOwe|owed {t}|應還 {t}|应还 {t}|받을 돈 {t}|ต้องคืน {t}
psSet|Set amount|設定金額|设置金额|금액 설정|ตั้งจำนวน
psAdd|Record|記錄還款|记录还款|기록|บันทึก
psT|Record repayment|記錄還款|记录还款|돌려받은 돈 기록|บันทึกเงินคืน
psIn|Paid back to you|收到還款|收到还款|돌려받음|ได้รับเงินคืน
psAll|All paid back|已全部還清|已全部还清|전액 받음|ได้คืนครบแล้ว
psMore|See all {n}|查看全部 {n} 筆|查看全部 {n} 笔|{n}건 모두 보기|ดูทั้งหมด {n} รายการ
psBig|This is more than they owe you|還款總額超過應還金額|还款总额超过应还金额|돌려받을 금액보다 많습니다|มากกว่าจำนวนที่ต้องคืน
ppName|Name|姓名|姓名|이름|ชื่อ
ppShare|Share|應還|应还|몫|ส่วนที่ต้องคืน
ppAdd|Add person|新增一人|添加一人|사람 추가|เพิ่มคน
ppEq|Split equally|平均分攤|平均分摊|똑같이 나누기|หารเท่ากัน
ppPaid|Who paid|誰還的|谁还的|돌려준 사람|ใครคืน
ppNone|Choose who paid|選擇誰還的|选择谁还的|돌려준 사람 선택|เลือกคนที่คืน
ppDone|Cleared|已還清|已还清|완료|ครบแล้ว
ppWait|Waiting for {l}|待還：{l}|待还：{l}|남은 사람: {l}|รอ: {l}
ppNeed|Enter a name for each person|請填寫每個人的姓名|请填写每个人的姓名|모든 사람의 이름을 입력하세요|ใส่ชื่อของทุกคน
ppDup|Two people have the same name|有兩個人的姓名相同|有两个人的姓名相同|같은 이름이 두 개 있습니다|มีชื่อซ้ำกัน
ppOver|The shares add up to more than the total owed|各人應還的合計超過總額|各人应还的合计超过总额|각자의 몫을 더한 금액이 총액보다 많습니다|ยอดรวมของแต่ละคนมากกว่ายอดที่ต้องคืนทั้งหมด
ppHint|You can leave a share empty if you are not sure yet.|還不確定時，可先不填各人應還的金額。|还不确定时，可先不填各人应还的金额。|아직 모르면 각자의 몫은 비워 두어도 됩니다.|ถ้ายังไม่แน่ใจ เว้นส่วนของแต่ละคนไว้ก่อนได้
claimsC|Claims|報銷|报销|비용 청구|รายการเบิก
claimC|Claim|報銷|报销|비용 청구|เบิกคืน
claimsHintC|Money your company or insurance will pay back. The full amount counts as spent until the claim is received.|公司或保險會付還的錢。收到報銷前，全額都算入支出。|公司或保险会付还的钱。收到报销前，全额都算入支出。|회사나 보험에서 돌려받을 돈입니다. 청구액을 받기 전까지는 전액이 지출로 계산됩니다.|เงินที่บริษัทหรือประกันจะจ่ายคืน ยอดเต็มนับเป็นรายจ่ายจนกว่าจะได้รับเงินเบิก
claimAmtC|Amount to claim|報銷金額|报销金额|청구 금액|จำนวนที่เบิก
claimWhoC|Claim from|向誰報銷|向谁报销|청구 대상|เบิกจาก
notClaimC|Not a claim|不報銷|不报销|청구 안 함|ไม่เบิก
claimedC|Claim received: {v}|已收到報銷 {v}|已收到报销 {v}|청구액 받음 {v}|ได้รับเงินเบิกแล้ว {v}
claimingC|Waiting for claim {v}|待報銷 {v}|待报销 {v}|청구 대기 {v}|รอเบิกคืน {v}
noClaimsC|No claims waiting. When you add an expense, tap Claim.|沒有待報銷的項目。新增支出時，點按「報銷」。|没有待报销的项目。添加支出时，点按“报销”。|대기 중인 청구가 없습니다. 지출을 추가할 때 ‘비용 청구’를 누르세요.|ไม่มีรายการรอเบิก ตอนเพิ่มรายจ่าย ให้แตะ “เบิกคืน”
psGotC|Already received|已收到|已收到|받은 금액|ได้รับแล้ว
psNowC|Amount received|收到金額|收到金额|받은 금액|จำนวนที่ได้รับ
psLeftC|Still to receive|待收金額|待收金额|받을 금액|ยังไม่ได้รับ
psOfC|{v} of {t} received|已收 {v}／{t}|已收 {v}／{t}|{t} 중 {v} 받음|ได้รับ {v} จาก {t}
psTC|Claim received|收到報銷|收到报销|청구액 기록|บันทึกเงินเบิก
psInC|Claim received|收到報銷|收到报销|청구액 받음|ได้รับเงินเบิก
psAllC|Received|已收到|已收到|받음|ได้รับแล้ว
gotToC|Received into|存入帳戶|存入账户|입금 계좌|รับเข้าบัญชี
claimBigC|The claim cannot be more than the expense|報銷金額不能超過支出|报销金额不能超过支出|청구 금액은 지출보다 클 수 없습니다|จำนวนที่เบิกต้องไม่เกินรายจ่าย
clDelC|Claim removed. The full amount now counts as spending.|已移除報銷，全額計入支出。|已移除报销，全额计入支出。|청구를 삭제했습니다. 이제 전액이 지출로 계산됩니다.|ลบการเบิกแล้ว ยอดเต็มจะนับเป็นรายจ่าย
gCombine|Combine records|合併記錄|合并记录|기록 합치기|รวมรายการ
gEdit|Combined bill|合併帳單|合并账单|합친 계산서|บิลรวม
gName|Name|名稱|名称|이름|ชื่อ
gNameP|Trip, dinner|旅行、聚餐|旅行、聚餐|여행, 저녁 식사|ทริป มื้อเย็น
gRecs|Records in this bill|包含的記錄|包含的记录|포함된 기록|รายการในบิลนี้
gAdd|Add records|加入記錄|加入记录|기록 추가|เพิ่มรายการ
gN|{n} records|{n} 筆記錄|{n} 笔记录|기록 {n}건|{n} รายการ
gIn|In {n}|屬於「{n}」|属于“{n}”|‘{n}’에 포함|อยู่ใน {n}
gPick|Choose records|選擇記錄|选择记录|기록 선택|เลือกรายการ
gPickHint|Choose the payments to put in one bill. They can come from different accounts.|選擇要放進同一張帳單的付款，可來自不同帳戶。|选择要放进同一张账单的付款，可来自不同账户。|한 계산서로 합칠 결제를 선택하세요. 서로 다른 계좌도 됩니다.|เลือกรายการที่จะรวมเป็นบิลเดียว มาจากคนละบัญชีได้
gGo|Continue ({n})|繼續（{n}）|继续（{n}）|계속 ({n})|ต่อไป ({n})
gNeed|Add at least one record|請至少加入一筆記錄|请至少加入一笔记录|기록을 하나 이상 추가하세요|เพิ่มอย่างน้อยหนึ่งรายการ
gOut|Take out of this bill|從此帳單移出|从此账单移出|이 계산서에서 빼기|นำออกจากบิลนี้
gDel|Remove this bill|移除此帳單|移除此账单|이 계산서 삭제|ลบบิลนี้
gPart|Owed from this expense|此筆支出應還金額|此笔支出应还金额|이 지출에서 돌려받을 금액|ยอดที่ต้องคืนจากรายการนี้
gPartHint|This expense is part of a combined bill. People and repayments are in the bill, under Others owe me.|此筆支出屬於合併帳單。人員和還款記錄在「別人欠我」的帳單內。|此笔支出属于合并账单。人员和还款记录在“别人欠我”的账单内。|이 지출은 합친 계산서에 포함되어 있습니다. 사람과 입금 기록은 ‘돌려받을 돈’의 계산서에 있습니다.|รายการนี้อยู่ในบิลรวม รายชื่อและการคืนเงินอยู่ในบิลใต้ “คนอื่นค้างฉัน”
hBal|Balance {v}|餘額 {v}|余额 {v}|잔액 {v}|คงเหลือ {v}
hOwed|Owed {v}|欠款 {v}|欠款 {v}|갚을 돈 {v}|ค้างชำระ {v}
hAdj|Balance corrected|更正餘額|更正余额|잔액 수정|แก้ไขยอดคงเหลือ
hStart|Starting balance|初始餘額|初始余额|시작 잔액|ยอดเริ่มต้น
hNone|No transactions in this account yet.|此帳戶還沒有交易。|此账户还没有交易。|이 계좌에는 아직 거래가 없습니다.|ยังไม่มีรายการในบัญชีนี้
hist|Transaction history|交易記錄|交易记录|거래 내역|ประวัติรายการ
hIn|Money in|流入|流入|들어온 돈|เงินเข้า
hOut|Money out|流出|流出|나간 돈|เงินออก
week|Week|週|周|주|สัปดาห์
month|Month|月|月|월|เดือน
year|Year|年|年|년|ปี
dailyAvg|Daily average|日均|日均|하루 평균|เฉลี่ยต่อวัน
biggest|Largest|最大一筆|最大一笔|최대 금액|สูงสุด
entries|Entries|筆數|笔数|건수|จำนวนรายการ
vsPrev|{p}% vs previous|較上期 {p}%|较上期 {p}%|이전 대비 {p}%|{p}% เทียบช่วงก่อน
byCat|By category|按分類|按分类|분류별|ตามหมวดหมู่
byAcc|By account|按帳戶|按账户|계좌별|ตามบัญชี
trend|Trend|趨勢|趋势|추이|แนวโน้ม
daily|Daily expenses|每日支出|每日支出|일별 지출|รายจ่ายรายวัน
top|Largest entries|金額最高的記錄|金额最高的记录|큰 금액 순|รายการสูงสุด
others|Others|其他|其他|기타|อื่นๆ
noStats|No figures for this period|這段期間沒有數據|这段期间没有数据|이 기간의 데이터가 없습니다|ไม่มีข้อมูลในช่วงนี้
tapBar|Tap a bar for its amount|點按長條查看金額|点按柱形查看金额|막대를 눌러 금액 보기|แตะแท่งเพื่อดูจำนวน
nothingDay|Nothing recorded this day|當天沒有記錄|当天没有记录|이 날의 기록이 없습니다|ไม่มีรายการในวันที่เลือก
addDay|Add to this day|在這天新增|在这天添加|이 날에 추가|เพิ่มในวันที่เลือก
searchP|Note, category, account, amount|備註、分類、帳戶、金額|备注、分类、账户、金额|메모, 분류, 계좌, 금액|โน้ต หมวด บัญชี จำนวน
found|{n} entries|{n} 筆記錄|{n} 笔记录|{n}건|{n} รายการ
look|Appearance|外觀|外观|화면 표시|การแสดงผล
language|Language|語言|语言|언어|ภาษา
theme|Theme|主題|主题|테마|ธีม
mode|Light or dark|淺色或深色|浅色或深色|화면 모드|สว่างหรือมืด
auto|Follow phone|跟隨手機|跟随手机|기기 설정|ตามโทรศัพท์
light|Light|淺色|浅色|라이트|สว่าง
dark|Dark|深色|深色|다크|มืด
fontSize|Text size|字體大小|字体大小|글자 크기|ขนาดตัวอักษร
fontStyle|Font style|字體樣式|字体样式|글꼴|แบบอักษร
fs0|Small|小|小|작게|เล็ก
fs1|Standard|標準|标准|표준|มาตรฐาน
fs2|Large|大|大|크게|ใหญ่
fs3|Larger|更大|更大|더 크게|ใหญ่ขึ้น
fs4|Largest|最大|最大|가장 크게|ใหญ่สุด
ff0|iPhone|iPhone|iPhone|iPhone|iPhone
ff1|Business|商務黑體|商务黑体|비즈니스|ธุรกิจ
ff2|Newspaper|報刊宋體|报刊宋体|신문 명조|หนังสือพิมพ์
ff3|Literary|文楷|文楷|문예 바탕|ทางการ
ff4|Classic|古典宋體|古典宋体|클래식|คลาสสิก
bold|Text weight|文字粗細|文字粗细|글자 굵기|ความหนาตัวอักษร
bo0|Regular|標準|标准|보통|ปกติ
bo1|Bold|粗體|粗体|굵게|ตัวหนา
th0|Red Earth|赭壁|赭壁|붉은 흙벽|ผนังดินแดง
th1|Flying Apsaras|飛天|飞天|비천|นางฟ้าเหิน
th2|Nine-Coloured Deer|九色鹿|九色鹿|구색록|กวางเก้าสี
th3|Lotus Caisson|蓮花藻井|莲花藻井|연꽃 천장|เพดานดอกบัว
th4|Crescent Spring|月牙泉|月牙泉|월아천|ทะเลสาบจันทร์เสี้ยว
recording|Recording|記帳|记账|기록|การบันทึก
currency|Currency|貨幣|货币|통화|สกุลเงิน
curHint|Changes the symbol only. Amounts are not converted.|只更改符號，不會換算金額。|只更改符号，不会换算金额。|기호만 바뀌며 금액은 환산되지 않습니다.|เปลี่ยนเฉพาะสัญลักษณ์ ไม่แปลงจำนวนเงิน
defAcc|Default account|預設帳戶|默认账户|기본 계좌|บัญชีเริ่มต้น
lastUsed|Last used|上次使用|上次使用|마지막 사용|ใช้ล่าสุด
weekStart|Week starts on|每週開始於|每周开始于|한 주의 시작|วันเริ่มสัปดาห์
eCats|Expense categories|支出分類|支出分类|지출 분류|หมวดรายจ่าย
iCats|Income categories|收入分類|收入分类|수입 분류|หมวดรายรับ
newCat|New category|新分類|新分类|새 분류|หมวดใหม่
editCat|Edit category|編輯分類|编辑分类|분류 편집|แก้ไขหมวด
icon|Icon|圖示|图标|아이콘|ไอคอน
colour|Colour|顏色|颜色|색상|สี
repeats|Repeating entries|重複記錄|重复记录|반복 기록|รายการซ้ำ
noRepeats|None yet. Choose Repeat when adding an entry.|尚無。新增記錄時可選擇重複。|暂无。添加记录时可选择重复。|없음. 기록을 추가할 때 반복을 선택하세요.|ยังไม่มี เลือกทำซ้ำได้ตอนเพิ่มรายการ
stop|Stop|停止|停止|중지|หยุด
nextOn|next {d}|下次 {d}|下次 {d}|다음 {d}|ครั้งถัดไป {d}
sync|Sync and screenshots|同步與截圖|同步与截图|동기화 및 스크린샷|ซิงค์และภาพหน้าจอ
syncGit|Private sync with GitHub|GitHub 私人同步|GitHub 私人同步|GitHub 비공개 동기화|ซิงค์ส่วนตัวกับ GitHub
syncOff|Off|關閉|关闭|꺼짐|ปิด
syncOk|Synced {h}|已同步 {h}|已同步 {h}|{h} 동기화됨|ซิงค์แล้ว {h}
syncing|Syncing…|同步中…|同步中…|동기화 중…|กำลังซิงค์…
syncBad|Sync problem|同步出錯|同步出错|동기화 문제|ซิงค์มีปัญหา
syncOffline|Offline. Saved on this phone.|離線，已儲存在手機。|离线，已保存在手机。|오프라인. 휴대폰에 저장됨.|ออฟไลน์ บันทึกในเครื่องแล้ว
sync401|GitHub did not accept the token. It may have expired.|GitHub 不接受此權杖，可能已過期。|GitHub 不接受此令牌，可能已过期。|GitHub가 토큰을 거부했습니다. 만료되었을 수 있습니다.|GitHub ไม่ยอมรับโทเค็น อาจหมดอายุแล้ว
sync404|Repository not found, or the token cannot open it.|找不到儲存庫，或權杖無權存取。|找不到仓库，或令牌无权访问。|저장소를 찾을 수 없거나 토큰 권한이 없습니다.|ไม่พบคลัง หรือโทเค็นไม่มีสิทธิ์
syncPub|This repository is public, so anyone could read your records. Make it private first.|此儲存庫是公開的，任何人都能看到你的記錄，請先改為私人。|此仓库是公开的，任何人都能看到你的记录，请先改为私有。|공개 저장소라 누구나 기록을 볼 수 있습니다. 먼저 비공개로 바꾸세요.|คลังนี้เป็นสาธารณะ ใครก็อ่านได้ โปรดเปลี่ยนเป็นส่วนตัวก่อน
syncRO|The token can read but not write. Give it Contents: Read and write.|權杖只能讀取。請給予 Contents: Read and write 權限。|令牌只能读取。请给予 Contents: Read and write 权限。|토큰이 읽기 전용입니다. Contents: Read and write 권한을 주세요.|โทเค็นอ่านได้อย่างเดียว ให้สิทธิ์ Contents: Read and write
syncP|Backs up your records, moves them between devices and receives screenshots. Records go only to your own private repository.|備份記錄、在裝置間同步，並接收截圖。記錄只會存入你自己的私人儲存庫。|备份记录、在设备间同步，并接收截图。记录只会存入你自己的私有仓库。|기록을 백업하고 기기 간에 옮기며 스크린샷을 받습니다. 기록은 내 비공개 저장소에만 저장됩니다.|สำรองข้อมูล ย้ายระหว่างเครื่อง และรับภาพหน้าจอ ข้อมูลไปที่คลังส่วนตัวของคุณเท่านั้น
sy1|On github.com, create a new repository named ledger-data and choose Private.|在 github.com 建立名為 ledger-data 的儲存庫，選擇 Private。|在 github.com 新建名为 ledger-data 的仓库，选择 Private。|github.com에서 ledger-data 저장소를 만들고 Private을 선택하세요.|ที่ github.com สร้างคลังชื่อ ledger-data และเลือก Private
sy2|Create a fine-grained token. Under Repository access choose Only select repositories, then ledger-data.|建立 fine-grained token。Repository access 選 Only select repositories，再選 ledger-data。|创建 fine-grained token。Repository access 选 Only select repositories，再选 ledger-data。|fine-grained token을 만드세요. Repository access에서 Only select repositories, ledger-data를 선택합니다.|สร้าง fine-grained token ที่ Repository access เลือก Only select repositories แล้วเลือก ledger-data
sy3|Under Permissions add Contents and set it to Read and write. Generate and copy the token.|在 Permissions 加入 Contents，設為 Read and write，然後產生並複製權杖。|在 Permissions 添加 Contents，设为 Read and write，然后生成并复制令牌。|Permissions에 Contents를 추가해 Read and write로 설정하고 토큰을 생성해 복사하세요.|ที่ Permissions เพิ่ม Contents ตั้งเป็น Read and write แล้วสร้างและคัดลอกโทเค็น
sy4|Fill in the three boxes here, on your phone.|在手機上填寫下面三欄。|在手机上填写下面三项。|휴대폰에서 아래 세 칸을 채우세요.|กรอกสามช่องด้านล่างบนโทรศัพท์
openGit|Open GitHub token page|開啟 GitHub 權杖頁面|打开 GitHub 令牌页面|GitHub 토큰 페이지 열기|เปิดหน้าโทเค็น GitHub
ghUser|GitHub username|GitHub 使用者名稱|GitHub 用户名|GitHub 사용자 이름|ชื่อผู้ใช้ GitHub
ghRepo|Repository|儲存庫|仓库|저장소|คลัง
ghToken|Token|權杖|令牌|토큰|โทเค็น
ghKeep|The token stays on this phone. It is never sent anywhere except GitHub.|權杖只留在這部手機，只會傳送給 GitHub。|令牌只留在这部手机，只会发送给 GitHub。|토큰은 이 휴대폰에만 저장되며 GitHub에만 전송됩니다.|โทเค็นอยู่ในเครื่องนี้ และส่งให้ GitHub เท่านั้น
connect|Connect|連接|连接|연결|เชื่อมต่อ
syncNow|Sync now|立即同步|立即同步|지금 동기화|ซิงค์เดี๋ยวนี้
disconnect|Disconnect|中斷連接|断开连接|연결 해제|ยกเลิกการเชื่อมต่อ
shortcut|Back Tap screenshots|背面輕點截圖|轻点背面截图|뒷면 탭 스크린샷|ภาพหน้าจอจากการแตะด้านหลัง
scP|Double tap the back of your iPhone on a payment screen. The amount, account, date and time are recorded by themselves.|在付款畫面輕點 iPhone 背面兩下，金額、帳戶、日期和時間就會自動記錄。|在付款界面轻点 iPhone 背面两下，金额、账户、日期和时间就会自动记录。|결제 화면에서 iPhone 뒷면을 두 번 탭하면 금액, 계좌, 날짜와 시간이 자동으로 기록됩니다.|แตะด้านหลัง iPhone สองครั้งบนหน้าชำระเงิน จำนวนเงิน บัญชี วันและเวลาจะถูกบันทึกเอง
scNeed|Turn on private sync first. The Shortcut delivers screenshots through it.|請先開啟私人同步，捷徑會透過它傳送截圖內容。|请先开启私人同步，快捷指令会通过它传送截图内容。|먼저 비공개 동기화를 켜세요. 단축어가 이를 통해 스크린샷 내용을 전달합니다.|เปิดการซิงค์ส่วนตัวก่อน คำสั่งลัดจะส่งข้อมูลผ่านทางนี้
copy|Copy|複製|复制|복사|คัดลอก
copied|Copied|已複製|已复制|복사됨|คัดลอกแล้ว
tryShot|Try the reader|試試辨識|试试识别|인식 테스트|ลองอ่านข้อความ
tryShotP|Paste the text of a payment screen|貼上付款畫面的文字|粘贴付款界面的文字|결제 화면의 텍스트 붙여넣기|วางข้อความจากหน้าชำระเงิน
readIt|Read and fill in|辨識並填入|识别并填入|읽고 채우기|อ่านและกรอก
data|Your data|你的資料|你的数据|내 데이터|ข้อมูลของคุณ
csvOut|Export as CSV|匯出 CSV|导出 CSV|CSV 내보내기|ส่งออก CSV
csvIn|Import CSV|匯入 CSV|导入 CSV|CSV 가져오기|นำเข้า CSV
bakOut|Save a backup|儲存備份|保存备份|백업 저장|บันทึกข้อมูลสำรอง
bakIn|Restore a backup|還原備份|恢复备份|백업 복원|กู้คืนข้อมูลสำรอง
imported|{n} entries imported|已匯入 {n} 筆|已导入 {n} 笔|{n}건 가져옴|นำเข้า {n} รายการ
badFile|This file could not be read|無法讀取此檔案|无法读取此文件|파일을 읽을 수 없습니다|อ่านไฟล์นี้ไม่ได้
bakNote|Backups hold every record but not photos.|備份包含所有記錄，不含照片。|备份包含所有记录，不含照片。|백업에는 모든 기록이 포함되지만 사진은 제외됩니다.|ข้อมูลสำรองมีทุกรายการ แต่ไม่รวมรูปภาพ
erase|Erase data on this phone|清除這部手機的資料|清除这部手机的数据|이 휴대폰의 데이터 지우기|ลบข้อมูลในเครื่องนี้
eraseP|This removes all records and photos from this phone and disconnects sync. Records already in your GitHub repository stay there. This cannot be undone.|這會移除手機上所有記錄和照片，並中斷同步。已存入 GitHub 的記錄會保留。此操作無法復原。|这会移除手机上所有记录和照片，并断开同步。已存入 GitHub 的记录会保留。此操作无法撤销。|이 휴대폰의 모든 기록과 사진을 지우고 동기화를 해제합니다. GitHub에 저장된 기록은 남습니다. 되돌릴 수 없습니다.|จะลบรายการและรูปทั้งหมดในเครื่องนี้และยกเลิกการซิงค์ ข้อมูลใน GitHub ยังอยู่ ย้อนกลับไม่ได้
about|About|關於|关于|정보|เกี่ยวกับ
update|Check for updates|檢查更新|检查更新|업데이트 확인|ตรวจหาอัปเดต
updated|You have the latest version|已是最新版本|已是最新版本|최신 버전입니다|เป็นเวอร์ชันล่าสุดแล้ว
updating|Updating…|更新中…|更新中…|업데이트 중…|กำลังอัปเดต…
install|Add to Home Screen|加入主畫面|添加到主屏幕|홈 화면에 추가|เพิ่มไปยังหน้าจอโฮม
installP|In Safari tap Share, then Add to Home Screen. Open the app from that icon.|在 Safari 點「分享」，再點「加入主畫面」，之後從該圖示開啟。|在 Safari 点“分享”，再点“添加到主屏幕”，之后从该图标打开。|Safari에서 공유를 누르고 홈 화면에 추가를 선택한 뒤 그 아이콘으로 여세요.|ใน Safari แตะแชร์ แล้วเลือกเพิ่มไปยังหน้าจอโฮม จากนั้นเปิดจากไอคอนนั้น
saved|{n} {v} saved|已儲存 {n} {v}|已保存 {n} {v}|{n} {v} 저장됨|บันทึก {n} {v} แล้ว
deleted|Entry deleted|已刪除記錄|已删除记录|기록을 삭제했습니다|ลบรายการแล้ว
needAmt|Enter an amount above zero|請輸入大於零的金額|请输入大于零的金额|0보다 큰 금액을 입력하세요|ใส่จำนวนที่มากกว่าศูนย์
needTwo|Choose two different accounts|請選擇兩個不同的帳戶|请选择两个不同的账户|서로 다른 계좌를 선택하세요|เลือกบัญชีที่ต่างกันสองบัญชี
needName|Enter a name|請輸入名稱|请输入名称|이름을 입력하세요|ใส่ชื่อ
needNum|Enter a plain number, such as 250.00|請輸入數字，例如 250.00|请输入数字，例如 250.00|250.00처럼 숫자로 입력하세요|ใส่ตัวเลข เช่น 250.00
claimBig|Others cannot owe more than the expense|應還金額不能超過支出|应还金额不能超过支出|돌려받을 금액은 지출보다 클 수 없습니다|จำนวนที่ต้องคืนต้องไม่เกินรายจ่าย
noStore|This browser is blocking storage, so nothing can be kept.|瀏覽器封鎖了儲存功能，無法保留資料。|浏览器屏蔽了存储功能，无法保留数据。|브라우저가 저장을 차단해 데이터를 보관할 수 없습니다.|เบราว์เซอร์ปิดกั้นที่เก็บข้อมูล จึงบันทึกไม่ได้
gone|Removed|已移除|已移除|삭제됨|ถูกลบแล้ว
c_food|Food|餐飲|餐饮|식비|อาหาร
c_drink|Drinks|飲料|饮料|음료|เครื่องดื่ม
c_groc|Groceries|生鮮雜貨|生鲜杂货|장보기|ของชำ
c_bus|Transport|交通|交通|교통|เดินทาง
c_shop|Shopping|購物|购物|쇼핑|ช้อปปิ้ง
c_home|Housing|住房|住房|주거|ที่อยู่อาศัย
c_util|Utilities|水電|水电|공과금|ค่าน้ำค่าไฟ
c_tel|Phone|電話網路|话费网费|통신|โทรศัพท์
c_med|Health|醫療|医疗|의료|สุขภาพ
c_fun|Entertainment|娛樂|娱乐|여가|บันเทิง
c_edu|Education|學習|学习|교육|การศึกษา
c_trip|Travel|旅行|旅行|여행|ท่องเที่ยว
c_wear|Clothing|服飾|服饰|의류|เสื้อผ้า
c_gift|Gifts|送禮|送礼|선물|ของขวัญ
c_pet|Pets|寵物|宠物|반려동물|สัตว์เลี้ยง
c_oth|Other|其他|其他|기타|อื่นๆ
c_pay|Salary|薪水|工资|급여|เงินเดือน
c_side|Side work|兼職|兼职|부업|งานเสริม
c_inv|Investment returns|投資收益|投资收益|투자 수익|ผลตอบแทน
c_gin|Gifts|禮金|礼金|선물|ของขวัญ
c_ref|Refunds|退款|退款|환불|เงินคืน
c_oin|Other|其他|其他|기타|อื่นๆ
lists|Your lists|我的清單|我的清单|내 목록|ตัวเลือกของฉัน
listsP|Add, rename or remove the options you choose from.|新增、改名或移除可選的項目。|添加、改名或移除可选的项目。|선택 항목을 추가하거나 이름을 바꾸고 제거할 수 있습니다.|เพิ่ม เปลี่ยนชื่อ หรือนำตัวเลือกออก
yList|Account types|帳戶類型|账户类型|계좌 유형|ประเภทบัญชี
pList|Account purposes|帳戶用途|账户用途|계좌 용도|วัตถุประสงค์บัญชี
wList|Who pays me back|還款對象|还款对象|돈을 돌려줄 사람|ผู้ที่คืนเงิน
bList|My own banks and wallets|自訂銀行與錢包|自定义银行与钱包|직접 추가한 은행과 지갑|ธนาคารและวอลเล็ตของฉัน
bEmpty|Add a bank or wallet that is not in the list.|加入清單上沒有的銀行或錢包。|添加列表中没有的银行或钱包。|목록에 없는 은행이나 지갑을 추가하세요.|เพิ่มธนาคารหรือวอลเล็ตที่ไม่มีในรายการ
newOpt|Add new option|新增選項|添加选项|새 항목 추가|เพิ่มตัวเลือก
editOpt|Edit option|編輯選項|编辑选项|항목 편집|แก้ไขตัวเลือก
countsAs|Counts as|歸類為|归类为|구분|นับเป็น
purpose|Purpose|用途|用途|용도|วัตถุประสงค์
noPurpose|Not set|未設定|未设置|설정 안 함|ไม่ได้ตั้ง
byPurpose|By purpose|按用途|按用途|용도별|ตามวัตถุประสงค์
addInSet|Add your own types and purposes in Settings, under Your lists.|可在「設定」的「我的清單」新增類型和用途。|可在“设置”的“我的清单”添加类型和用途。|설정의 내 목록에서 유형과 용도를 추가할 수 있습니다.|เพิ่มประเภทและวัตถุประสงค์ได้ที่ ตั้งค่า > ตัวเลือกของฉัน
c_ybank|Bank account|銀行帳戶|银行账户|은행 계좌|บัญชีธนาคาร
c_ywal|E-wallet|電子錢包|电子钱包|전자지갑|อีวอลเล็ต
c_ycash|Cash|現金|现金|현금|เงินสด
c_yinv|Investment|投資|投资|투자|การลงทุน
c_ycard|Credit card|信用卡|信用卡|신용카드|บัตรเครดิต
c_yloan|Loan|貸款|贷款|대출|เงินกู้
c_pday|Daily spending|日常開銷|日常开销|생활비|ใช้จ่ายประจำวัน
c_psav|Savings|儲蓄|储蓄|저축|เงินออม
c_pfd|Fixed deposit|定期存款|定期存款|정기예금|เงินฝากประจำ
c_pemg|Emergency fund|應急基金|应急基金|비상금|เงินสำรองฉุกเฉิน
c_pbil|Bills|帳單|账单|공과금|จ่ายบิล
c_pinv|Investment|投資|投资|투자|การลงทุน
c_pret|Retirement|退休|退休|노후|เกษียณ
c_ptrip|Travel|旅行|旅行|여행|ท่องเที่ยว
c_wco|Company|公司|公司|회사|บริษัท
c_wins|Insurance|保險|保险|보험|ประกัน
c_wfri|Friend|朋友|朋友|친구|เพื่อน
tuHow|How it works|運作方式|工作原理|작동 방식|วิธีทำงาน
tuHowP|You double tap. Your iPhone takes a screenshot, reads the words on it, and sends only the words to your private repository. This app turns them into an entry. The picture itself is not sent.|輕點兩下後，iPhone 會截圖並讀出文字，只把文字傳到你的私人儲存庫，再由本 App 變成一筆記錄。圖片本身不會傳送。|轻点两下后，iPhone 会截屏并读出文字，只把文字发送到你的私有仓库，再由本 App 变成一笔记录。图片本身不会发送。|두 번 탭하면 iPhone이 화면을 찍어 글자를 읽고, 글자만 내 비공개 저장소로 보냅니다. 앱이 이를 기록으로 바꿉니다. 사진은 보내지 않습니다.|เมื่อแตะสองครั้ง iPhone จะถ่ายหน้าจอ อ่านข้อความ แล้วส่งเฉพาะข้อความไปที่คลังส่วนตัวของคุณ แอปนี้จะเปลี่ยนเป็นรายการ โดยไม่ส่งรูปภาพ
tuPre|Before you start|開始之前|开始之前|시작하기 전에|ก่อนเริ่ม
tuPre1|iPhone 8 or newer|iPhone 8 或更新機型|iPhone 8 或更新机型|iPhone 8 이상|iPhone 8 ขึ้นไป
tuPre2|Private sync with GitHub is on|已開啟 GitHub 私人同步|已开启 GitHub 私人同步|GitHub 비공개 동기화 켜짐|เปิดการซิงค์ส่วนตัวกับ GitHub แล้ว
tuP1|Part 1: Build the shortcut|第 1 部分：建立捷徑|第 1 部分：创建快捷指令|1부: 단축어 만들기|ส่วนที่ 1: สร้างคำสั่งลัด
tuP2|Part 2: Connect it to Back Tap|第 2 部分：設定背面輕點|第 2 部分：设置轻点背面|2부: 뒷면 탭에 연결|ส่วนที่ 2: ตั้งค่าแตะด้านหลัง
tuP3|Part 3: Test it|第 3 部分：測試|第 3 部分：测试|3부: 테스트|ส่วนที่ 3: ทดสอบ
tuOpen|Open Shortcuts|開啟捷徑 App|打开快捷指令 App|단축어 앱 열기|เปิดแอปคำสั่งลัด
sc1|Open the Shortcuts app and tap + at the top right. Tap the name at the top, choose Rename, and type Record expense.|開啟「捷徑」App，點右上角的 +。點上方名稱，選「重新命名」，輸入「記帳」。|打开“快捷指令”App，点右上角的 +。点顶部名称，选“重新命名”，输入“记账”。|단축어 앱을 열고 오른쪽 위 +를 누르세요. 위쪽 이름을 눌러 이름 변경을 고르고 지출 기록이라고 입력하세요.|เปิดแอปคำสั่งลัด แตะ + มุมขวาบน แตะชื่อด้านบน เลือกเปลี่ยนชื่อ แล้วพิมพ์ว่า บันทึกรายจ่าย
sc2|Tap the search box for actions, type Take Screenshot, and tap the result to add it. You will add every action below the same way.|點動作搜尋欄，輸入「截圖」(Take Screenshot)，點結果加入。以下動作都用同樣方法加入。|点操作搜索框，输入“截屏”(Take Screenshot)，点结果添加。以下操作都用同样方法添加。|동작 검색창에 스크린샷 찍기(Take Screenshot)를 입력하고 결과를 눌러 추가하세요. 아래 동작도 모두 같은 방법으로 추가합니다.|แตะช่องค้นหาการทำงาน พิมพ์ถ่ายภาพหน้าจอ (Take Screenshot) แล้วแตะผลลัพธ์เพื่อเพิ่ม การทำงานถัดไปเพิ่มแบบเดียวกัน
sc3|Add Extract Text from Image. The blue word should be Screenshot. If not, tap it and choose Screenshot.|加入「從影像擷取文字」(Extract Text from Image)。藍色字應為「截圖」，若不是，點它並選「截圖」。|添加“从图像中提取文本”(Extract Text from Image)。蓝色字应为“截屏”，若不是，点它并选“截屏”。|이미지에서 텍스트 추출(Extract Text from Image)을 추가하세요. 파란 글자가 스크린샷이어야 합니다. 아니면 눌러서 스크린샷을 고르세요.|เพิ่มดึงข้อความจากภาพ (Extract Text from Image) คำสีน้ำเงินต้องเป็นภาพหน้าจอ ถ้าไม่ใช่ให้แตะแล้วเลือก
sc4|Add Base64 Encode. The blue word should be Extracted Text. Tap the arrow and set Line Breaks to None.|加入「Base64 編碼」(Base64 Encode)。藍色字應為「影像中的文字」。點箭頭，把 Line Breaks 設為「無」。|添加“Base64 编码”(Base64 Encode)。蓝色字应为“图像中的文本”。点箭头，把 Line Breaks 设为“无”。|Base64 인코딩(Base64 Encode)을 추가하세요. 파란 글자는 이미지의 텍스트여야 합니다. 화살표를 눌러 Line Breaks를 없음으로 하세요.|เพิ่มเข้ารหัส Base64 (Base64 Encode) คำสีน้ำเงินต้องเป็นข้อความจากภาพ แตะลูกศรแล้วตั้ง Line Breaks เป็นไม่มี
sc5|Add Format Date. Tap the date and choose Current Date. Tap the arrow, set Date Format to Custom, clear the format box and paste this:|加入「格式化日期」(Format Date)。點日期，選「目前日期」。點箭頭，格式選「自訂」，清空後貼上：|添加“格式化日期”(Format Date)。点日期，选“当前日期”。点箭头，格式选“自定”，清空后粘贴：|날짜 포맷(Format Date)을 추가하세요. 날짜를 눌러 현재 날짜를 고르고, 화살표에서 날짜 포맷을 사용자 설정으로 바꾼 뒤 비우고 붙여넣으세요:|เพิ่มจัดรูปแบบวันที่ (Format Date) แตะวันที่ เลือกวันที่ปัจจุบัน แตะลูกศร ตั้งรูปแบบเป็นกำหนดเอง ลบของเดิมแล้ววาง:
sc6|Add Get Contents of URL. Tap the URL box and paste this address:|加入「取得 URL 內容」(Get Contents of URL)。點 URL 欄位，貼上此網址：|添加“获取 URL 内容”(Get Contents of URL)。点 URL 输入框，粘贴此网址：|URL의 콘텐츠 가져오기(Get Contents of URL)를 추가하세요. URL 칸을 눌러 이 주소를 붙여넣으세요:|เพิ่มรับเนื้อหาของ URL (Get Contents of URL) แตะช่อง URL แล้ววางที่อยู่นี้:
sc6b|Now delete only the word DATE in that address, and choose Formatted Date from the bar above the keyboard. Keep /inbox/ before it and .txt after it.|接著只刪除網址中的 DATE，再從鍵盤上方選「格式化日期」。前面的 /inbox/ 和後面的 .txt 要保留。|接着只删除网址中的 DATE，再从键盘上方选“格式化日期”。前面的 /inbox/ 和后面的 .txt 要保留。|주소에서 DATE만 지우고 키보드 위에서 포맷된 날짜를 고르세요. 앞의 /inbox/와 뒤의 .txt는 그대로 두세요.|ลบเฉพาะคำว่า DATE ในที่อยู่ แล้วเลือกวันที่ที่จัดรูปแบบจากแถบเหนือแป้นพิมพ์ คง /inbox/ ไว้ข้างหน้าและ .txt ไว้ข้างหลัง
sc7|Tap the arrow on the same action. Set Method to PUT. Under Headers, tap Add new header and fill in both boxes:|點同一動作的箭頭，Method 設為 PUT。在 Headers 新增一項，填入兩個欄位：|点同一操作的箭头，Method 设为 PUT。在 Headers 添加一项，填写两个输入框：|같은 동작의 화살표를 누르고 Method를 PUT으로 하세요. Headers에서 새 헤더를 추가하고 두 칸을 채우세요:|แตะลูกศรของการทำงานเดิม ตั้ง Method เป็น PUT ที่ Headers เพิ่มเฮดเดอร์ใหม่แล้วกรอกสองช่อง:
sc7b|The second line holds your token. Do not share a picture of this step.|第二行含有你的權杖，請勿分享此步驟的截圖。|第二行含有你的令牌，请勿分享此步骤的截图。|둘째 줄에는 토큰이 들어 있습니다. 이 단계의 화면을 공유하지 마세요.|บรรทัดที่สองมีโทเค็นของคุณ อย่าแชร์ภาพขั้นตอนนี้
sc8|Still in that action, set Request Body to JSON. Tap Add new field, choose Text, and do this twice:|仍在同一動作，Request Body 選 JSON。點「新增欄位」，選「文字」，共做兩次：|仍在同一操作，Request Body 选 JSON。点“添加新字段”，选“文本”，共做两次：|같은 동작에서 Request Body를 JSON으로 하세요. 새 필드 추가에서 텍스트를 고르고 두 번 반복하세요:|ในการทำงานเดิม ตั้ง Request Body เป็น JSON แตะเพิ่มช่องใหม่ เลือกข้อความ ทำสองครั้ง:
sc9|Add Show Notification. For now, clear its text and choose Contents of URL, so the test shows you the answer from GitHub. Then tap Done.|加入「顯示通知」(Show Notification)。先清空文字並選「URL 內容」，測試時就能看到 GitHub 的回覆。最後點「完成」。|添加“显示通知”(Show Notification)。先清空文字并选“URL 内容”，测试时就能看到 GitHub 的回复。最后点“完成”。|알림 보기(Show Notification)를 추가하세요. 우선 문구를 지우고 URL의 콘텐츠를 고르면 테스트 때 GitHub의 응답이 보입니다. 완료를 누르세요.|เพิ่มแสดงการแจ้งเตือน (Show Notification) ตอนนี้ให้ลบข้อความแล้วเลือกเนื้อหาของ URL เพื่อเห็นคำตอบจาก GitHub ตอนทดสอบ แล้วแตะเสร็จ
tuCheck|Your shortcut should now have these 6 actions, in this order:|捷徑現在應有這 6 個動作，順序如下：|快捷指令现在应有这 6 个操作，顺序如下：|단축어에 이 6개 동작이 순서대로 있어야 합니다:|คำสั่งลัดควรมี 6 การทำงานตามลำดับนี้:
tuB1|Open the iPhone Settings app. Go to Accessibility, then Touch, then Back Tap at the bottom.|開啟 iPhone「設定」，進入「輔助使用」>「觸控」>最下方的「背面輕點」。|打开 iPhone“设置”，进入“辅助功能”>“触控”>最下方的“轻点背面”。|iPhone 설정 앱에서 손쉬운 사용, 터치, 맨 아래 뒷면 탭으로 가세요.|เปิดแอปตั้งค่าของ iPhone ไปที่การช่วยการเข้าถึง > สัมผัส > แตะด้านหลัง ที่ด้านล่าง
tuB2|Tap Double Tap, scroll down to Shortcuts, and choose Record expense.|點「點兩下」，捲到「捷徑」，選「記帳」。|点“轻点两下”，滚到“快捷指令”，选“记账”。|이중 탭을 누르고 아래 단축어에서 지출 기록을 고르세요.|แตะ แตะสองครั้ง เลื่อนลงไปที่คำสั่งลัด แล้วเลือก บันทึกรายจ่าย
tuT1|Open an old payment receipt in your bank or wallet app. It should show the amount and the date.|在銀行或錢包 App 開啟一張舊收據，畫面要有金額和日期。|在银行或钱包 App 打开一张旧收据，页面上要有金额和日期。|은행이나 지갑 앱에서 예전 결제 내역을 여세요. 금액과 날짜가 보여야 합니다.|เปิดใบเสร็จเก่าในแอปธนาคารหรือวอลเล็ต ต้องเห็นจำนวนเงินและวันที่
tuT2|Tap the back of the iPhone twice, firmly. The first time, iPhone asks for permission. Choose Always Allow or Allow each time.|用力輕點手機背面兩下。首次會要求權限，每次都選「永遠允許」或「允許」。|用力轻点手机背面两下。首次会请求权限，每次都选“始终允许”或“允许”。|뒷면을 두 번 확실하게 탭하세요. 처음에는 권한을 묻습니다. 항상 허용 또는 허용을 고르세요.|แตะด้านหลังเครื่องสองครั้งให้แน่น ครั้งแรกจะขออนุญาต เลือกอนุญาตเสมอหรืออนุญาตทุกครั้ง
tuT3|If the notification contains the word content, it worked. If it says anything else, see Problems below.|通知中出現 content 就是成功了。若是其他文字，請看下方「疑難排解」。|通知中出现 content 就是成功了。若是其他文字，请看下方“疑难解答”。|알림에 content라는 단어가 있으면 성공입니다. 다른 내용이면 아래 문제 해결을 보세요.|ถ้าการแจ้งเตือนมีคำว่า content แสดงว่าสำเร็จ ถ้าเป็นอย่างอื่น ดูการแก้ปัญหาด้านล่าง
tuT4|Come back here and tap Check now. The new entry appears in Ledger, on the date of the payment.|回到這裡點「立即檢查」。新記錄會出現在帳本中付款當天。|回到这里点“立即检查”。新记录会出现在账本中付款当天。|여기로 돌아와 지금 확인을 누르세요. 결제한 날짜의 가계부에 새 기록이 나타납니다.|กลับมาที่นี่แล้วแตะตรวจตอนนี้ รายการใหม่จะอยู่ในหน้ารายการตามวันที่ชำระ
tuNow|Check now|立即檢查|立即检查|지금 확인|ตรวจตอนนี้
tuLast|Last screenshot recorded|上次截圖記錄|上次截图记录|마지막 스크린샷 기록|ภาพหน้าจอล่าสุดที่บันทึก
tuNone|None yet|尚無|暂无|아직 없음|ยังไม่มี
tuTips|Everyday use|日常使用|日常使用|평소 사용법|การใช้ประจำวัน
tuTip1|Double tap when the payment success page is showing, so the amount, account and date are all on screen.|在付款成功畫面輕點兩下，讓金額、帳戶和日期都顯示在畫面上。|在付款成功页面轻点两下，让金额、账户和日期都显示在屏幕上。|결제 완료 화면에서 두 번 탭하세요. 금액, 계좌, 날짜가 모두 보여야 합니다.|แตะสองครั้งตอนหน้าชำระเงินสำเร็จ ให้เห็นจำนวนเงิน บัญชี และวันที่ครบ
tuTip2|New entries carry a Screenshot tag. Check them, then tap All correct. Tap an entry to change anything.|新記錄會標示「截圖」。核對後點「全部正確」，點記錄可修改。|新记录会标示“截图”。核对后点“全部正确”，点记录可修改。|새 기록에는 스크린샷 표시가 붙습니다. 확인한 뒤 모두 맞음을 누르세요. 기록을 눌러 고칠 수 있습니다.|รายการใหม่มีป้ายภาพหน้าจอ ตรวจแล้วแตะถูกต้องทั้งหมด แตะรายการเพื่อแก้ไข
tuTip3|Entries arrive within about 30 seconds while this app is open, or the next time you open it.|App 開啟時約 30 秒內出現，否則下次開啟時出現。|App 打开时约 30 秒内出现，否则下次打开时出现。|앱이 열려 있으면 약 30초 안에, 아니면 다음에 열 때 나타납니다.|รายการจะขึ้นภายในราว 30 วินาทีเมื่อเปิดแอปอยู่ หรือเมื่อเปิดครั้งถัดไป
tuFix|Problems|疑難排解|疑难解答|문제 해결|การแก้ปัญหา
tuQ1|Nothing happens when I tap|輕點後沒有反應|轻点后没有反应|탭해도 반응이 없어요|แตะแล้วไม่มีอะไรเกิดขึ้น
tuA1|Open Shortcuts and tap Record expense once. If that works, check Part 2 again, tap harder, or take off a thick case.|開啟捷徑 App，直接點一次「記帳」。若可以，請重看第 2 部分、輕點用力一些，或取下厚手機殼。|打开快捷指令 App，直接点一次“记账”。若可以，请重看第 2 部分、轻点用力一些，或取下厚手机壳。|단축어 앱에서 지출 기록을 한 번 눌러 보세요. 된다면 2부를 다시 확인하고, 더 세게 탭하거나 두꺼운 케이스를 벗기세요.|เปิดแอปคำสั่งลัดแล้วแตะ บันทึกรายจ่าย หนึ่งครั้ง ถ้าได้ ให้ตรวจส่วนที่ 2 แตะแรงขึ้น หรือถอดเคสหนา
tuQ2|It says Bad credentials|顯示 Bad credentials|显示 Bad credentials|Bad credentials라고 나와요|ขึ้นว่า Bad credentials
tuA2|The token is wrong or has expired. Copy the line in step 7 again. It must start with Bearer and a space. If it expired, make a new token and connect sync again first.|權杖錯誤或已過期。請重新複製第 7 步那一行，開頭須是 Bearer 加一個空格。若已過期，先建立新權杖並重新連接同步。|令牌错误或已过期。请重新复制第 7 步那一行，开头须是 Bearer 加一个空格。若已过期，先创建新令牌并重新连接同步。|토큰이 틀렸거나 만료되었습니다. 7단계의 줄을 다시 복사하세요. Bearer와 공백으로 시작해야 합니다. 만료되었으면 새 토큰을 만들어 동기화를 다시 연결하세요.|โทเค็นผิดหรือหมดอายุ คัดลอกบรรทัดในขั้นที่ 7 ใหม่ ต้องขึ้นต้นด้วย Bearer และเว้นวรรค ถ้าหมดอายุ ให้สร้างโทเค็นใหม่และเชื่อมต่อซิงค์อีกครั้งก่อน
tuQ3|It says Not Found|顯示 Not Found|显示 Not Found|Not Found라고 나와요|ขึ้นว่า Not Found
tuA3|Paste the address in step 6 again. Also check that the token may open this repository, with Contents set to Read and write.|請重新貼上第 6 步的網址，並確認權杖可存取此儲存庫，且 Contents 為 Read and write。|请重新粘贴第 6 步的网址，并确认令牌可访问此仓库，且 Contents 为 Read and write。|6단계의 주소를 다시 붙여넣으세요. 토큰이 이 저장소를 열 수 있고 Contents가 Read and write인지도 확인하세요.|วางที่อยู่ในขั้นที่ 6 ใหม่ และตรวจว่าโทเค็นเปิดคลังนี้ได้ โดย Contents เป็น Read and write
tuQ4|It mentions sha or Base64|提到 sha 或 Base64|提到 sha 或 Base64|sha나 Base64가 나와요|มีคำว่า sha หรือ Base64
tuA4|For sha, DATE was not replaced by the Formatted Date variable in step 6. For Base64, the content field in step 8 is not the Base64 Encoded variable.|出現 sha：第 6 步的 DATE 沒有換成「格式化日期」變數。出現 Base64：第 8 步的 content 不是「Base64 編碼」變數。|出现 sha：第 6 步的 DATE 没有换成“格式化日期”变量。出现 Base64：第 8 步的 content 不是“Base64 编码”变量。|sha는 6단계의 DATE를 포맷된 날짜 변수로 바꾸지 않은 경우입니다. Base64는 8단계의 content가 Base64 인코딩 변수가 아닌 경우입니다.|ถ้าเป็น sha แปลว่า DATE ในขั้นที่ 6 ยังไม่ได้แทนด้วยตัวแปรวันที่ ถ้าเป็น Base64 แปลว่า content ในขั้นที่ 8 ไม่ใช่ตัวแปร Base64
tuQ5|It worked, but I see no entry|成功了，但看不到記錄|成功了，但看不到记录|성공했는데 기록이 없어요|สำเร็จแต่ไม่เห็นรายการ
tuA5|Tap Check now above. Then look in the month of the payment, because an old receipt is filed under its own date.|點上方的「立即檢查」，再到付款當月查看，舊收據會記在原本的日期。|点上方的“立即检查”，再到付款当月查看，旧收据会记在原本的日期。|위의 지금 확인을 누르고 결제한 달을 보세요. 예전 내역은 원래 날짜에 기록됩니다.|แตะตรวจตอนนี้ด้านบน แล้วดูในเดือนที่ชำระ เพราะใบเสร็จเก่าจะอยู่ตามวันที่จริง
tuQ6|The amount or account is wrong|金額或帳戶不對|金额或账户不对|금액이나 계좌가 틀려요|จำนวนเงินหรือบัญชีผิด
tuA6|Tap the entry to correct it. The app finds an account by the bank name on screen, so add each bank in Assets first.|點記錄即可更正。App 依畫面上的銀行名稱配對帳戶，請先在「資產」加入各銀行。|点记录即可更正。App 按屏幕上的银行名称匹配账户，请先在“资产”添加各银行。|기록을 눌러 고치세요. 화면의 은행 이름으로 계좌를 찾으므로 자산에 은행을 먼저 추가하세요.|แตะรายการเพื่อแก้ไข แอปหาบัญชีจากชื่อธนาคารบนหน้าจอ จึงควรเพิ่มธนาคารในสินทรัพย์ก่อน
tuQ7|The screenshot is blank|截圖是空白的|截图是空白的|스크린샷이 비어 있어요|ภาพหน้าจอว่างเปล่า
tuA7|Some bank apps hide their screen from screenshots. Use the receipt page or a payment notification, or enter it by hand.|有些銀行 App 會阻擋截圖。可改用收據頁或付款通知，或手動輸入。|有些银行 App 会阻止截屏。可改用收据页或付款通知，或手动输入。|일부 은행 앱은 화면 캡처를 막습니다. 영수증 화면이나 결제 알림을 쓰거나 직접 입력하세요.|บางแอปธนาคารไม่ให้จับภาพ ใช้หน้าใบเสร็จหรือการแจ้งเตือน หรือกรอกเอง
details|Details to record|要記錄的資料|要记录的信息|기록할 항목|ข้อมูลที่จะบันทึก
m_none|Nothing extra|無|无|없음|ไม่มี
m_fd|Fixed deposit: maturity, interest, return account|定存：到期日、利息和收款帳戶|定存：到期日、利息和收款账户|정기예금: 만기일, 이자, 입금 계좌|เงินฝากประจำ: วันครบกำหนด ดอกเบี้ย และบัญชีรับเงิน
m_goal|Goal: target and date|目標：金額和日期|目标：金额和日期|목표: 금액과 날짜|เป้าหมาย: จำนวนและวันที่
m_emg|Emergency: target and months covered|應急：目標和可支撐月數|应急：目标和可支撑月数|비상금: 목표와 버틸 수 있는 개월|ฉุกเฉิน: เป้าหมายและจำนวนเดือนที่พอใช้
m_low|Low balance reminder|餘額過低提醒|余额过低提醒|잔액 부족 알림|เตือนยอดเงินต่ำ
m_bill|Bills: amount and due day|帳單：金額和繳費日|账单：金额和缴费日|공과금: 금액과 납부일|บิล: จำนวนและวันครบกำหนด
m_cost|Investment: profit and loss|投資：盈虧|投资：盈亏|투자: 손익|การลงทุน: กำไรขาดทุน
f_fs|Start date|存入日期|存入日期|시작일|วันที่เริ่มฝาก
f_fm|Maturity date|到期日|到期日|만기일|วันครบกำหนด
f_fr|Interest rate, % a year|年利率 %|年利率 %|연 이자율 %|ดอกเบี้ย % ต่อปี
f_fi|Interest at maturity|到期利息|到期利息|만기 이자|ดอกเบี้ยเมื่อครบกำหนด
f_rt|Return account|收款帳戶|收款账户|입금 계좌|บัญชีรับเงิน
rtLater|Choose later|稍後選擇|稍后选择|나중에 선택|เลือกภายหลัง
rtPick|Choose an account|選擇帳戶|选择账户|계좌 선택|เลือกบัญชี
rtNeed|Choose the account that received the money|請選擇收款帳戶|请选择收款账户|돈을 받은 계좌를 선택하세요|เลือกบัญชีที่ได้รับเงิน
i_ret|returns to {a}|轉入 {a}|转入 {a}|{a} 입금|เข้าบัญชี {a}
askT|Did you receive the money?|收到款項了嗎？|收到款项了吗？|돈을 받으셨나요?|ได้รับเงินแล้วหรือยัง?
askP|{a} matured on {d}.|{a} 已於 {d} 到期。|{a} 已于 {d} 到期。|{a} 만기일: {d}|{a} ครบกำหนดเมื่อ {d}
askDep|Deposit|本金|本金|원금|เงินต้น
askInt|Interest|利息|利息|이자|ดอกเบี้ย
askTot|Total|合計|合计|합계|รวม
askYes|Yes, received|已收到|已收到|네, 받았습니다|ได้รับแล้ว
askNo|Not yet|還沒有|还没有|아직이요|ยังไม่ได้รับ
askRen|Renew the deposit or change details|續存或更改資料|续存或更改信息|재예치 또는 내용 변경|ฝากต่อหรือแก้ไขรายละเอียด
fdDone|{v} added to {a}|{v} 已加入 {a}|{v} 已加入 {a}|{a}에 {v} 입금됨|เพิ่ม {v} เข้า {a} แล้ว
f_g|Target amount|目標金額|目标金额|목표 금액|จำนวนเป้าหมาย
f_gd|Target date|目標日期|目标日期|목표일|วันที่เป้าหมาย
f_lo|Remind me when below|低於此金額時提醒|低于此金额时提醒|이 금액보다 적으면 알림|เตือนเมื่อต่ำกว่า
f_bm|Monthly bill amount|每月帳單金額|每月账单金额|매월 낼 금액|บิลต่อเดือน
f_dd|Due day (1 to 31)|每月繳費日（1 至 31）|每月缴费日（1 至 31）|납부일 (1~31)|วันครบกำหนด (1 ถึง 31)
f_pc|Amount invested|投入本金|投入本金|투자 원금|เงินที่ลงทุนไป
f_lm|Credit limit|信用額度|信用额度|한도|วงเงิน
f_dm|Monthly payment|每月還款|每月还款|월 납부액|ยอดผ่อนต่อเดือน
h_fd|Leave the interest empty and it is worked out from the balance, rate and dates. If you fill it in, your number is used. On the maturity date the app asks if the money arrived, then adds the deposit and interest to the return account.|利息留空時，會按餘額、利率和日期計算；填寫後以你的數字為準。到期當天 App 會詢問是否已收到款項，確認後把本金和利息加入收款帳戶。|利息留空时，会按余额、利率和日期计算；填写后以你的数字为准。到期当天 App 会询问是否已收到款项，确认后把本金和利息加入收款账户。|이자를 비워 두면 잔액, 이자율, 날짜로 계산합니다. 입력하면 그 금액을 씁니다. 만기일에 돈을 받았는지 묻고, 확인하면 원금과 이자를 입금 계좌에 더합니다.|เว้นดอกเบี้ยไว้จะคำนวณจากยอดเงิน อัตราดอกเบี้ย และวันที่ ถ้ากรอกจะใช้ตัวเลขของคุณ เมื่อครบกำหนด แอปจะถามว่าได้รับเงินหรือยัง แล้วเพิ่มเงินต้นและดอกเบี้ยเข้าบัญชีรับเงิน
h_opt|All of these are optional.|以上皆可不填。|以上均可不填。|모두 선택 사항입니다.|ไม่จำเป็นต้องกรอก
i_fd|Matures {d}, in {n} days|{d} 到期，還有 {n} 天|{d} 到期，还有 {n} 天|{d} 만기, {n}일 남음|ครบกำหนด {d} อีก {n} วัน
i_get|interest {v}|利息 {v}|利息 {v}|이자 {v}|ดอกเบี้ย {v}
i_mat|Matured on {d}|已於 {d} 到期|已于 {d} 到期|{d} 만기됨|ครบกำหนดแล้ว {d}
i_goal|{p}% of {v}|{v} 的 {p}%|{v} 的 {p}%|{v} 중 {p}%|{p}% ของ {v}
i_need|save {v} a month until {d}|到 {d} 前每月存 {v}|到 {d} 前每月存 {v}|{d}까지 매월 {v} 저축|ออมเดือนละ {v} ถึง {d}
i_done|Goal reached|已達成目標|已达成目标|목표 달성|ถึงเป้าหมายแล้ว
i_mon|covers {n} months of spending|可支撐 {n} 個月開銷|可支撑 {n} 个月开销|생활비 {n}개월분|พอใช้ {n} เดือน
i_low|Below your {v} limit|低於你設定的 {v}|低于你设定的 {v}|설정한 {v}보다 적음|ต่ำกว่า {v} ที่ตั้งไว้
i_due|Due {d}|{d} 到期|{d} 到期|{d} 납부|ครบกำหนด {d}
i_enough|enough for {v}|足夠支付 {v}|足够支付 {v}|{v} 납부 가능|พอจ่าย {v}
i_short|short {v}|還差 {v}|还差 {v}|{v} 부족|ขาด {v}
i_up|Up {v} ({p}%)|獲利 {v}（{p}%）|盈利 {v}（{p}%）|수익 {v} ({p}%)|กำไร {v} ({p}%)
i_down|Down {v} ({p}%)|虧損 {v}（{p}%）|亏损 {v}（{p}%）|손실 {v} ({p}%)|ขาดทุน {v} ({p}%)
i_pay|pay {v}|應還 {v}|应还 {v}|납부액 {v}|จ่าย {v}
i_lim|{v} of the limit left|額度剩 {v}|额度剩 {v}|한도 {v} 남음|วงเงินเหลือ {v}
matBtn|Record it|記錄|记录|기록하기|บันทึก
matT|Deposit matured|定存到期|定存到期|예금 만기|เงินฝากครบกำหนด
matAmt|Amount received|收到金額|收到金额|받은 금액|ยอดที่ได้รับ
matDate|Date received|收到日期|收到日期|받은 날짜|วันที่ได้รับ
matThen|What to do next|接下來|接下来|다음|ขั้นต่อไป
matRenew|Renew in this account|在此帳戶續存|在此账户续存|이 계좌에서 재예치|ฝากต่อในบัญชีนี้
matMove|Move to {a}|轉到 {a}|转到 {a}|{a}(으)로 이체|ย้ายไป {a}
matNext|Next maturity date|下次到期日|下次到期日|다음 만기일|วันครบกำหนดครั้งถัดไป
matHint|The interest is added as income. If you renew, the next term starts from this maturity date.|利息會記為收入。續存時，新一期從這次到期日開始。|利息会记为收入。续存时，新一期从这次到期日开始。|이자는 수입으로 기록됩니다. 재예치하면 이번 만기일부터 새 기간이 시작됩니다.|ดอกเบี้ยจะบันทึกเป็นรายรับ ถ้าฝากต่อ รอบใหม่เริ่มจากวันครบกำหนดนี้
matInt|Deposit interest|定存利息|定存利息|예금 이자|ดอกเบี้ยเงินฝาก
matLow|This is less than the balance. Correct the account balance first.|金額低於餘額，請先更正帳戶餘額。|金额低于余额，请先更正账户余额。|잔액보다 적습니다. 먼저 계좌 잔액을 고치세요.|น้อยกว่ายอดคงเหลือ โปรดแก้ยอดบัญชีก่อน
badDates|The maturity date must be after the start date|到期日必須晚於存入日期|到期日必须晚于存入日期|만기일은 시작일보다 뒤여야 합니다|วันครบกำหนดต้องหลังวันเริ่มฝาก
badDay|Enter a day from 1 to 31|請輸入 1 至 31|请输入 1 至 31|1에서 31 사이로 입력하세요|ใส่วันที่ 1 ถึง 31
tuP4|Part 4: Check and edit before saving|第 4 部分：儲存前核對和修改|第 4 部分：保存前核对和修改|4부: 저장 전에 확인하고 고치기|ส่วนที่ 4: ตรวจและแก้ไขก่อนบันทึก
cf0|After this part, a box titled Record this expense? opens when you double tap, with the amount already in it. You can change it and add words. The long code message is gone.|完成後，輕點兩下會出現「記錄這筆支出？」的方框，金額已填好，可修改並加上文字。那段很長的程式碼訊息也會消失。|完成后，轻点两下会出现“记录这笔支出？”的方框，金额已填好，可修改并加上文字。那段很长的代码消息也会消失。|이 단계를 마치면 두 번 탭할 때 이 지출을 기록할까요? 창이 열리고 금액이 채워져 있습니다. 고치고 메모를 더할 수 있습니다. 긴 코드 메시지는 사라집니다.|หลังทำส่วนนี้ เมื่อแตะสองครั้งจะมีกล่อง บันทึกรายจ่ายนี้? พร้อมจำนวนเงิน แก้ไขและเพิ่มข้อความได้ ข้อความโค้ดยาวๆ จะหายไป
cfAsk|Record this expense?|記錄這筆支出？|记录这笔支出？|이 지출을 기록할까요?|บันทึกรายจ่ายนี้?
cf1|In Shortcuts, tap the three dots on Record expense to edit it. New actions land at the bottom, so hold each one and drag it to the place given here.|在「捷徑」點「記帳」上的三個點進入編輯。新動作會加在最下方，請按住並拖到下面指定的位置。|在“快捷指令”点“记账”上的三个点进入编辑。新操作会加在最下方，请按住并拖到下面指定的位置。|단축어에서 지출 기록의 점 세 개를 눌러 편집하세요. 새 동작은 맨 아래에 추가되므로 길게 눌러 아래에 적힌 위치로 끌어 옮기세요.|ในแอปคำสั่งลัด แตะจุดสามจุดบน บันทึกรายจ่าย เพื่อแก้ไข การทำงานใหม่จะอยู่ล่างสุด ให้กดค้างแล้วลากไปตำแหน่งที่บอก
cf2|Add Match Text and drag it right under Extract Text. Paste this as the pattern. The other blue word should be Extracted Text.|加入「符合文字」(Match Text)，拖到「擷取文字」正下方。貼上此模式，另一個藍色字應為「影像中的文字」。|添加“匹配文本”(Match Text)，拖到“提取文本”正下方。粘贴此模式，另一个蓝色字应为“图像中的文本”。|텍스트 일치(Match Text)를 추가해 텍스트 추출 바로 아래로 옮기세요. 이 패턴을 붙여넣으세요. 다른 파란 글자는 이미지의 텍스트여야 합니다.|เพิ่มจับคู่ข้อความ (Match Text) ลากไปใต้ดึงข้อความ วางรูปแบบนี้ คำสีน้ำเงินอีกคำต้องเป็นข้อความจากภาพ
cf3|Add Get Item from List and drag it under Match Text. It should say First Item from Matches.|加入「從列表取得項目」(Get Item from List)，拖到上一個動作下方，應顯示「第一個項目」和「符合項目」。|添加“从列表中获取项目”(Get Item from List)，拖到上一个操作下方，应显示“第一个项目”和“匹配”。|목록에서 항목 가져오기(Get Item from List)를 추가해 그 아래로 옮기세요. 첫 번째 항목과 일치 항목이 보여야 합니다.|เพิ่มรับรายการจากลิสต์ (Get Item from List) ลากไปด้านล่าง ต้องเป็นรายการแรกจากรายการที่ตรงกัน
cf4|Add Ask for Input and drag it under that. Keep the type as Text and paste this heading as the prompt. Tap the arrow, tap Default Answer, and choose Item from List.|加入「要求輸入」(Ask for Input)，拖到其下方。類型保持「文字」，貼上此標題作提示。點箭頭，點 Default Answer，選「列表中的項目」。|添加“要求输入”(Ask for Input)，拖到其下方。类型保持“文本”，粘贴此标题作提示。点箭头，点 Default Answer，选“列表中的项目”。|입력 요청(Ask for Input)을 추가해 그 아래로 옮기세요. 유형은 텍스트로 두고 이 제목을 붙여넣으세요. 화살표를 눌러 Default Answer에 목록의 항목을 고르세요.|เพิ่มขออินพุต (Ask for Input) ลากไปด้านล่าง คงชนิดเป็นข้อความ วางหัวข้อนี้เป็นพรอมต์ แตะลูกศร แตะ Default Answer แล้วเลือกรายการจากลิสต์
cf5|Add Text and drag it under that. Type the four lines below. Lines 2 and 4 are variables: tap the line and choose them from the bar above the keyboard.|加入「文字」(Text)，拖到其下方，輸入以下四行。第 2 和第 4 行是變數，從鍵盤上方選取。|添加“文本”(Text)，拖到其下方，输入以下四行。第 2 和第 4 行是变量，从键盘上方选取。|텍스트(Text)를 추가해 그 아래로 옮기고 아래 네 줄을 입력하세요. 2번째와 4번째 줄은 변수이며 키보드 위에서 고릅니다.|เพิ่มข้อความ (Text) ลากไปด้านล่าง พิมพ์สี่บรรทัดนี้ บรรทัดที่ 2 และ 4 เป็นตัวแปร เลือกจากแถบเหนือแป้นพิมพ์
cf6|In the Base64 Encode action you already have, tap Extracted Text, clear it, and choose the new Text instead.|在原有的「Base64 編碼」動作中，點「影像中的文字」，清除後改選新的「文字」。|在原有的“Base64 编码”操作中，点“图像中的文本”，清除后改选新的“文本”。|기존 Base64 인코딩 동작에서 이미지의 텍스트를 지우고 새 텍스트를 고르세요.|ในการทำงาน Base64 เดิม แตะข้อความจากภาพ ล้างออก แล้วเลือกข้อความใหม่แทน
cf7|Add Get Dictionary Value and drag it under Get Contents of URL. Type message as the key. It stays empty when all is well and holds the reason when something fails.|加入「取得辭典值」(Get Dictionary Value)，拖到「取得 URL 內容」下方，鍵值輸入 message。成功時為空白，失敗時會顯示原因。|添加“获取词典值”(Get Dictionary Value)，拖到“获取 URL 内容”下方，键输入 message。成功时为空白，失败时会显示原因。|사전 값 가져오기(Get Dictionary Value)를 추가해 URL의 콘텐츠 가져오기 아래로 옮기고 키에 message를 입력하세요. 성공하면 비어 있고 실패하면 이유가 들어갑니다.|เพิ่มรับค่าพจนานุกรม (Get Dictionary Value) ลากไปใต้รับเนื้อหาของ URL พิมพ์ message เป็นคีย์ จะว่างเมื่อสำเร็จ และบอกสาเหตุเมื่อผิดพลาด
cf8|In Show Notification, delete Contents of URL. Choose Provided Input, add a space, then choose Dictionary Value. Tap the arrow and type Expense sent as the title. Tap Done.|在「顯示通知」刪除「URL 內容」，改選「要求輸入」，加一個空格，再選「辭典值」。點箭頭，標題輸入「已傳送支出」，點「完成」。|在“显示通知”删除“URL 内容”，改选“要求输入”，加一个空格，再选“词典值”。点箭头，标题输入“已发送支出”，点“完成”。|알림 보기에서 URL의 콘텐츠를 지우고 입력 요청, 공백, 사전 값을 차례로 고르세요. 화살표를 눌러 제목에 지출 전송됨을 입력하고 완료를 누르세요.|ในแสดงการแจ้งเตือน ลบเนื้อหาของ URL เลือกขออินพุต เว้นวรรค แล้วเลือกค่าพจนานุกรม แตะลูกศร พิมพ์ชื่อเรื่องว่า ส่งรายจ่ายแล้ว แล้วแตะเสร็จ
cfOrder|The finished shortcut has these 11 actions, in this order:|完成後的捷徑有這 11 個動作，順序如下：|完成后的快捷指令有这 11 个操作，顺序如下：|완성된 단축어에는 이 11개 동작이 순서대로 있습니다:|คำสั่งลัดที่เสร็จแล้วมี 11 การทำงานตามลำดับนี้:
cfUse|What you can type in the box|方框內可以輸入什麼|方框内可以输入什么|창에 입력할 수 있는 내용|พิมพ์อะไรในกล่องได้บ้าง
cfU1|Saves it as it is|直接儲存|直接保存|그대로 저장|บันทึกตามเดิม
cfU2|Adds a note, and picks Food from the word|加上備註，並由文字判斷為餐飲|加上备注，并由文字判断为餐饮|메모를 더하고 단어로 식비를 고름|เพิ่มโน้ต และเลือกหมวดอาหารจากคำ
cfU3|Uses your Maybank account and the Transport category|使用你的 Maybank 帳戶和交通分類|使用你的 Maybank 账户和交通分类|Maybank 계좌와 교통 분류를 사용|ใช้บัญชี Maybank และหมวดเดินทาง
cfUse2|You can type the name of any of your own accounts or categories. Tap Done to save, or Cancel to record nothing. Entries you confirm here do not need checking again in the app.|可輸入你自己的任何帳戶或分類名稱。點「完成」儲存，點「取消」則不記錄。在此確認過的記錄不需再到 App 核對。|可输入你自己的任何账户或分类名称。点“完成”保存，点“取消”则不记录。在此确认过的记录不需再到 App 核对。|내 계좌나 분류 이름을 입력할 수 있습니다. 완료를 누르면 저장되고 취소하면 기록하지 않습니다. 여기서 확인한 기록은 앱에서 다시 확인할 필요가 없습니다.|พิมพ์ชื่อบัญชีหรือหมวดของคุณได้ แตะเสร็จเพื่อบันทึก หรือยกเลิกเพื่อไม่บันทึก รายการที่ยืนยันแล้วไม่ต้องตรวจในแอปอีก
tuQ8|The box opens without an amount|方框內沒有金額|方框内没有金额|창에 금액이 없어요|กล่องไม่มีจำนวนเงิน
tuA8|The screen shows no amount written like RM 12.50. Type the amount yourself. If it is always empty, copy the pattern in Part 4 again.|畫面上沒有像 RM 12.50 的金額，請自行輸入。若每次都空白，請重新複製第 4 部分的模式。|屏幕上没有像 RM 12.50 的金额，请自行输入。若每次都空白，请重新复制第 4 部分的模式。|화면에 RM 12.50 같은 금액이 없습니다. 직접 입력하세요. 항상 비어 있으면 4부의 패턴을 다시 복사하세요.|หน้าจอไม่มีจำนวนแบบ RM 12.50 ให้พิมพ์เอง ถ้าว่างทุกครั้ง ให้คัดลอกรูปแบบในส่วนที่ 4 ใหม่
tuT5|All good? Go on to Part 4 to get a proper confirmation box instead of this message.|成功後，請繼續第 4 部分，把這段訊息換成確認方框。|成功后，请继续第 4 部分，把这段消息换成确认方框。|잘 되면 4부로 가서 이 메시지 대신 확인 창이 뜨게 하세요.|ถ้าสำเร็จ ไปต่อส่วนที่ 4 เพื่อใช้กล่องยืนยันแทนข้อความนี้
tuNm|Some iPhones use other names for the same blue words: Extracted Text or Text from Image, and Provided Input or Ask for Input.|部分 iPhone 對同一個藍色變數有不同名稱：Extracted Text 或 Text from Image，Provided Input 或 Ask for Input。|部分 iPhone 对同一个蓝色变量有不同名称：Extracted Text 或 Text from Image，Provided Input 或 Ask for Input。|iPhone에 따라 같은 파란 변수의 이름이 다릅니다: Extracted Text 또는 Text from Image, Provided Input 또는 Ask for Input.|iPhone บางเครื่องใช้ชื่อต่างกันสำหรับตัวแปรเดียวกัน: Extracted Text หรือ Text from Image และ Provided Input หรือ Ask for Input
tuP5|Part 5: Tap the account and category|第 5 部分：點選帳戶和分類|第 5 部分：点选账户和分类|5부: 계좌와 분류를 눌러서 고르기|ส่วนที่ 5: แตะเลือกบัญชีและหมวด
chAcc|Which account?|從哪個帳戶付款？|从哪个账户付款？|어느 계좌인가요?|บัญชีไหน?
chCat|Which category?|哪個分類？|哪个分类？|어떤 분류인가요?|หมวดไหน?
ch0|After this part there is nothing to type. Tap Done on the amount, tap the account the money leaves, then tap the category. The lists come from this app, so new accounts and categories appear by themselves.|完成後不必打字：金額點「完成」，點選付款帳戶，再點選分類。清單來自本 App，新增的帳戶和分類會自動出現。|完成后不必打字：金额点“完成”，点选付款账户，再点选分类。清单来自本 App，新增的账户和分类会自动出现。|이 단계를 마치면 입력할 것이 없습니다. 금액에서 완료를 누르고, 돈이 나간 계좌와 분류를 차례로 누르세요. 목록은 이 앱에서 가져오므로 새 계좌와 분류가 저절로 나타납니다.|หลังทำส่วนนี้ไม่ต้องพิมพ์ แตะเสร็จที่จำนวนเงิน แตะบัญชีที่จ่าย แล้วแตะหมวด ลิสต์มาจากแอปนี้ บัญชีและหมวดใหม่จะขึ้นเอง
chOn|Your lists are saved and ready to fetch|清單已儲存，可供讀取|清单已保存，可供读取|목록이 저장되어 가져올 수 있습니다|บันทึกลิสต์แล้ว พร้อมให้ดึง
chOff|Your lists are not saved yet. Tap Check now in Part 3 first.|清單尚未儲存，請先在第 3 部分點「立即檢查」。|清单尚未保存，请先在第 3 部分点“立即检查”。|목록이 아직 저장되지 않았습니다. 먼저 3부에서 지금 확인을 누르세요.|ยังไม่ได้บันทึกลิสต์ แตะตรวจตอนนี้ในส่วนที่ 3 ก่อน
chOld|Already pasted your lists into the shortcut? Delete those two Text actions and both Split Text actions first. Keep the two Choose from List actions and use them in steps 5 and 6.|如果已把清單貼到捷徑，請先刪除那兩個 Text 和兩個 Split Text，保留兩個 Choose from List，在第 5 和第 6 步使用。|如果已把清单粘贴到快捷指令，请先删除那两个 Text 和两个 Split Text，保留两个 Choose from List，在第 5 和第 6 步使用。|이미 목록을 단축어에 붙여넣었다면 그 Text 두 개와 Split Text 두 개를 먼저 지우세요. Choose from List 두 개는 남겨 5단계와 6단계에서 쓰세요.|ถ้าเคยวางลิสต์ในคำสั่งลัดแล้ว ให้ลบ Text สองอันนั้นและ Split Text ทั้งสองก่อน เก็บ Choose from List สองอันไว้ใช้ในขั้นที่ 5 และ 6
ch1|Open the shortcut again. Add Get Contents of URL and drag it right under Ask for Input. Paste this address. This one only reads, so leave Method as GET.|再次開啟捷徑。加入「取得 URL 內容」(Get Contents of URL)，拖到「要求輸入」正下方，貼上此網址。這個動作只讀取，Method 保持 GET。|再次打开快捷指令。添加“获取 URL 内容”(Get Contents of URL)，拖到“要求输入”正下方，粘贴此网址。这个操作只读取，Method 保持 GET。|단축어를 다시 여세요. URL의 콘텐츠 가져오기(Get Contents of URL)를 추가해 입력 요청 바로 아래로 옮기고 이 주소를 붙여넣으세요. 읽기만 하므로 Method는 GET으로 두세요.|เปิดคำสั่งลัดอีกครั้ง เพิ่มรับเนื้อหาของ URL (Get Contents of URL) ลากไปใต้ขออินพุต วางที่อยู่นี้ อันนี้อ่านอย่างเดียว ให้ Method เป็น GET
ch2|Tap the arrow on it. Under Headers, add one header and fill in both boxes, the same as in Part 1.|點該動作的箭頭，在 Headers 新增一項，填入兩個欄位，與第 1 部分相同。|点该操作的箭头，在 Headers 添加一项，填写两个输入框，与第 1 部分相同。|그 동작의 화살표를 누르고 Headers에 헤더 하나를 추가해 1부와 똑같이 두 칸을 채우세요.|แตะลูกศรของการทำงานนั้น ที่ Headers เพิ่มหนึ่งรายการแล้วกรอกสองช่อง เหมือนส่วนที่ 1
ch3|Add Get Dictionary Value and drag it under that. Type content as the key.|加入「取得辭典值」(Get Dictionary Value)，拖到其下方，鍵值輸入 content。|添加“获取词典值”(Get Dictionary Value)，拖到其下方，键输入 content。|사전 값 가져오기(Get Dictionary Value)를 추가해 그 아래로 옮기고 키에 content를 입력하세요.|เพิ่มรับค่าพจนานุกรม (Get Dictionary Value) ลากไปด้านล่าง พิมพ์ content เป็นคีย์
ch4|Add Base64 Encode and drag it under that. Tap the word Encode and change it to Decode. The other blue word should be Dictionary Value.|加入「Base64 編碼」(Base64 Encode)，拖到其下方。點 Encode，改為 Decode。另一個藍色字應為 Dictionary Value。|添加“Base64 编码”(Base64 Encode)，拖到其下方。点 Encode，改为 Decode。另一个蓝色字应为 Dictionary Value。|Base64 인코딩(Base64 Encode)을 추가해 그 아래로 옮기세요. Encode를 눌러 Decode로 바꾸세요. 다른 파란 글자는 Dictionary Value여야 합니다.|เพิ่ม Base64 Encode ลากไปด้านล่าง แตะคำว่า Encode เปลี่ยนเป็น Decode คำสีน้ำเงินอีกคำต้องเป็น Dictionary Value
ch5|Add another Get Dictionary Value under that, with the key accounts. Then add Choose from List under it. Tap its arrow and paste this as the Prompt.|在其下方再加一個 Get Dictionary Value，鍵值為 accounts。然後在下方加入 Choose from List，點箭頭，把以下文字貼到 Prompt。|在其下方再加一个 Get Dictionary Value，键为 accounts。然后在下方添加 Choose from List，点箭头，把以下文字粘贴到 Prompt。|그 아래에 Get Dictionary Value를 하나 더 추가하고 키에 accounts를 입력하세요. 그 아래에 Choose from List를 추가하고 화살표를 눌러 Prompt에 붙여넣으세요.|เพิ่ม Get Dictionary Value อีกอันด้านล่าง ใช้คีย์ accounts แล้วเพิ่ม Choose from List ต่อท้าย แตะลูกศรแล้ววางใน Prompt
ch6|Do the same for categories, right below: Get Dictionary Value with the key categories, then Choose from List. In this Get Dictionary Value, tap the last blue word, tap Select Variable, and choose the bubble under the Decode action.|在正下方為分類重複一次：Get Dictionary Value，鍵值為 categories，再加 Choose from List。在這個 Get Dictionary Value 中，點最後的藍色字，點 Select Variable，選 Decode 動作下方的氣泡。|在正下方为分类重复一次：Get Dictionary Value，键为 categories，再加 Choose from List。在这个 Get Dictionary Value 中，点最后的蓝色字，点 Select Variable，选 Decode 操作下方的气泡。|바로 아래에 분류용으로 반복하세요: 키가 categories인 Get Dictionary Value, 그다음 Choose from List. 이 Get Dictionary Value에서 마지막 파란 글자를 누르고 Select Variable을 눌러 Decode 동작 아래의 말풍선을 고르세요.|ทำแบบเดียวกันสำหรับหมวด ต่อด้านล่าง: Get Dictionary Value ใช้คีย์ categories แล้ว Choose from List ใน Get Dictionary Value นี้ แตะคำสีน้ำเงินสุดท้าย แตะ Select Variable แล้วเลือกฟองใต้ Decode
ch7|Find the Text that starts with EDIT. Tap at the end of line 2 and tap return, so there is an empty line above END. Tap Select Variable, then the bubble under the first list. Tap return and do it again for the second list.|找到以 EDIT 開頭的「文字」。點第 2 行末尾並按換行，在 END 上方留一空行。點 Select Variable，再點第一個列表下的氣泡。按換行，對第二個列表重複一次。|找到以 EDIT 开头的“文本”。点第 2 行末尾并按换行，在 END 上方留一空行。点 Select Variable，再点第一个列表下的气泡。按换行，对第二个列表重复一次。|EDIT로 시작하는 텍스트를 찾으세요. 2번째 줄 끝에서 줄바꿈을 눌러 END 위에 빈 줄을 만드세요. Select Variable을 누르고 첫 번째 목록 아래의 말풍선을 누르세요. 줄바꿈 후 두 번째 목록도 똑같이 하세요.|หาข้อความที่ขึ้นต้นด้วย EDIT แตะท้ายบรรทัดที่ 2 แล้วขึ้นบรรทัดใหม่ให้มีบรรทัดว่างเหนือ END แตะ Select Variable แล้วแตะฟองใต้ลิสต์แรก ขึ้นบรรทัดใหม่แล้วทำซ้ำกับลิสต์ที่สอง
ch8|Check the older Base64 Encode, near the end. It must still say Encode and use the Text that starts with EDIT. Then tap Done and try it.|檢查靠近結尾、原有的 Base64 Encode，必須仍為 Encode，並使用以 EDIT 開頭的「文字」。然後點「完成」並試用。|检查靠近结尾、原有的 Base64 Encode，必须仍为 Encode，并使用以 EDIT 开头的“文本”。然后点“完成”并试用。|끝부분에 있는 기존 Base64 Encode를 확인하세요. 여전히 Encode이고 EDIT로 시작하는 텍스트를 써야 합니다. 완료를 누르고 시험해 보세요.|ตรวจ Base64 Encode อันเดิมใกล้ท้าย ต้องยังเป็น Encode และใช้ข้อความที่ขึ้นต้นด้วย EDIT แล้วแตะเสร็จและลองใช้
chUp|New accounts and categories reach the lists a few seconds after you add them, while this app is open and online. Allow up to a minute. Your most used ones come first.|新增的帳戶和分類會在 App 開啟並連線時，幾秒後更新到清單，最長約一分鐘。常用的排在前面。|新增的账户和分类会在 App 打开并联网时，几秒后更新到清单，最长约一分钟。常用的排在前面。|새 계좌와 분류는 앱이 열려 있고 온라인이면 몇 초 뒤 목록에 반영됩니다. 최대 1분쯤 걸릴 수 있습니다. 자주 쓰는 항목이 먼저 나옵니다.|บัญชีและหมวดใหม่จะเข้าลิสต์ภายในไม่กี่วินาทีเมื่อแอปเปิดและออนไลน์อยู่ อาจนานถึงหนึ่งนาที ตัวที่ใช้บ่อยอยู่ก่อน
chOrder|The finished shortcut has these 18 actions, in this order:|完成後的捷徑有這 18 個動作，順序如下：|完成后的快捷指令有这 18 个操作，顺序如下：|완성된 단축어에는 이 18개 동작이 순서대로 있습니다:|คำสั่งลัดที่เสร็จแล้วมี 18 การทำงานตามลำดับนี้:
tuQ9|A list is empty or does not open|清單是空的或沒有出現|清单是空的或没有出现|목록이 비어 있거나 열리지 않아요|ลิสต์ว่างหรือไม่เปิด
tuA9|Check in Part 5 that your lists are saved. Then check that the header in step 2 is filled in, step 4 says Decode, and the keys are exactly content, accounts and categories in small letters.|在第 5 部分確認清單已儲存，再檢查第 2 步的 Header 已填好、第 4 步為 Decode，鍵值為小寫的 content、accounts、categories。|在第 5 部分确认清单已保存，再检查第 2 步的 Header 已填好、第 4 步为 Decode，键为小写的 content、accounts、categories。|5부에서 목록이 저장되었는지 확인하세요. 2단계의 헤더가 채워져 있고, 4단계가 Decode이며, 키가 소문자로 content, accounts, categories인지 확인하세요.|ตรวจในส่วนที่ 5 ว่าบันทึกลิสต์แล้ว จากนั้นดูว่าเฮดเดอร์ในขั้นที่ 2 กรอกแล้ว ขั้นที่ 4 เป็น Decode และคีย์เป็นตัวเล็ก content, accounts, categories
accDel|{n} deleted|已刪除 {n}|已删除 {n}|{n} 삭제됨|ลบ {n} แล้ว
accClosed|{n} deleted. Its past entries stay in the Ledger.|已刪除 {n}，過往記錄仍保留在帳本。|已删除 {n}，过往记录仍保留在账本。|{n} 삭제됨. 지난 기록은 가계부에 남습니다.|ลบ {n} แล้ว รายการเดิมยังอยู่ในหน้ารายการ
noAcc|No account|無帳戶|无账户|계좌 없음|ไม่มีบัญชี
noAccs|No accounts yet. Tap Add account to start.|還沒有帳戶，點「新增帳戶」開始。|还没有账户，点“添加账户”开始。|아직 계좌가 없습니다. 계좌 추가를 누르세요.|ยังไม่มีบัญชี แตะเพิ่มบัญชีเพื่อเริ่ม
clDel|Removed from Others owe me. The full amount now counts as spending.|已從「別人欠我」移除，全額計入支出。|已从“别人欠我”移除，全额计入支出。|‘돌려받을 돈’에서 삭제했습니다. 이제 전액이 지출로 계산됩니다.|ลบออกจาก “คนอื่นค้างฉัน” แล้ว ยอดเต็มจะนับเป็นรายจ่าย
accHint|Balances change by themselves as you record. Tap an account to see its history, or swipe it right to edit or delete.|記帳後餘額會自動更新。點按帳戶可查看明細，向右滑可編輯或刪除。|记账后余额会自动更新。点按账户可查看明细，向右滑可编辑或删除。|기록하면 잔액이 자동으로 바뀝니다. 계좌를 누르면 내역이 보이고, 오른쪽으로 밀면 편집하거나 삭제할 수 있습니다.|ยอดเงินเปลี่ยนเองเมื่อคุณบันทึก แตะบัญชีเพื่อดูประวัติ หรือปัดไปทางขวาเพื่อแก้ไขหรือลบ
ordP|Hold a row and drag it up or down. New entry shows the same order, and you can also hold and move the icons there.|按住一列可上下拖動排序。「新記錄」會顯示相同順序，在那裡也能按住圖示移動。|按住一行可上下拖动排序。“新记录”会显示相同顺序，在那里也能按住图标移动。|행을 길게 누른 채 위아래로 끌어 순서를 바꾸세요. 새 기록에도 같은 순서로 나타나며, 거기서도 아이콘을 길게 눌러 옮길 수 있습니다.|แตะแถวค้างไว้แล้วลากขึ้นหรือลงเพื่อเรียงลำดับ หน้ารายการใหม่จะเรียงเหมือนกัน และแตะไอคอนค้างไว้เพื่อย้ายที่นั่นได้ด้วย
ordQ|Hold a row and drag it up or down to change the order.|按住一列可上下拖動，改變順序。|按住一行可上下拖动，改变顺序。|행을 길게 누른 채 위아래로 끌어 순서를 바꾸세요.|แตะแถวค้างไว้แล้วลากขึ้นหรือลงเพื่อเปลี่ยนลำดับ
icPhoto|Use my photo|使用我的照片|使用我的照片|내 사진 사용|ใช้รูปของฉัน
icEmoji|Emoji|表情符號|表情符号|이모티콘|อีโมจิ
icEmojiP|Tap the box, switch your keyboard to emoji and choose one. Or use a photo, or an icon below.|點此欄，切換到表情符號鍵盤並選一個。也可使用照片或下方圖示。|点此栏，切换到表情符号键盘并选一个。也可使用照片或下方图标。|칸을 누르고 키보드를 이모티콘으로 바꿔 하나를 고르세요. 사진이나 아래 아이콘도 쓸 수 있습니다.|แตะช่องนี้ เปลี่ยนแป้นพิมพ์เป็นอีโมจิแล้วเลือกหนึ่งตัว หรือใช้รูปภาพ หรือไอคอนด้านล่าง
b_cash|Cash|現金|现金|현금|เงินสด
b_card|Credit card|信用卡|信用卡|신용카드|บัตรเครดิต
b_loan|Loan|貸款|贷款|대출|เงินกู้
b_other|Other|其他|其他|기타|อื่นๆ`;
const D={};for(const l of RAW.trim().split('\n')){const[k,...v]=l.split('|');D[k]=v}
/* former category names, still understood in old CSV files, tapped lists and typed notes */
for(const[k,...v]of [['c_fun','Fun'],['c_inv','Returns'],['c_edu','Learning','การเรียน'],['c_groc','雜貨','买菜'],['c_home','ที่อยู่'],['c_util','น้ำไฟ'],['c_pemg','เงินฉุกเฉิน']])D[k].push(...v);
let L=0;
const t=(k,v)=>{let s=D[k]?.[L]??D[k]?.[0]??k;if(v)for(const i in v)s=s.replace('{'+i+'}',()=>v[i]);return v?.n===1&&!L?s.replace('entries','entry'):s};
t.has=k=>k in D;t.set=c=>{L=Math.max(0,LANGS.findIndex(x=>x[0]===c));t.lang=LANGS[L][0];t.loc=LANGS[L][2]};t.set('en');
t.guess=l=>{l=String(l||'').toLowerCase();return/^zh.*(hant|tw|hk|mo)/.test(l)?'zh-Hant':/^zh/.test(l)?'zh-Hans':/^ko/.test(l)?'ko':/^th/.test(l)?'th':'en'};
Object.assign(g,{LANGS,t,DICT:D});
})(globalThis);
