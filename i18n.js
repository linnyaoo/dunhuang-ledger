/* key | English | 繁體中文 | 简体中文 | 한국어 | ไทย */
(g=>{
const LANGS=[['en','English','en-GB'],['zh-Hant','繁體中文','zh-TW'],['zh-Hans','简体中文','zh-CN'],['ko','한국어','ko-KR'],['th','ไทย','th-TH-u-ca-gregory']];
const RAW=`
ledger|Ledger|帳本|账本|가계부|บัญชี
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
newEntry|New entry|新增記錄|新增记录|새 기록|รายการใหม่
editEntry|Edit entry|編輯記錄|编辑记录|기록 편집|แก้ไขรายการ
expense|Expense|支出|支出|지출|รายจ่าย
income|Income|收入|收入|수입|รายรับ
transfer|Transfer|轉帳|转账|이체|โอน
expenses|Expenses|支出|支出|지출|รายจ่าย
from|From|從|从|보내는 계좌|จาก
to|To|到|到|받는 계좌|ไปยัง
note|Add a note|新增備註|添加备注|메모 추가|เพิ่มบันทึก
account|Account|帳戶|账户|계좌|บัญชี
dateTime|Date and time|日期和時間|日期和时间|날짜와 시간|วันและเวลา
repeat|Repeat|重複|重复|반복|ทำซ้ำ
once|Once|單次|单次|한 번|ครั้งเดียว
weekly|Weekly|每週|每周|매주|ทุกสัปดาห์
monthly|Monthly|每月|每月|매월|ทุกเดือน
yearly|Yearly|每年|每年|매년|ทุกปี
new|New|新增|新增|추가|เพิ่ม
photo|Photo|照片|照片|사진|รูปภาพ
takePhoto|Take photo|拍照|拍照|사진 찍기|ถ่ายรูป
choosePhoto|Choose from gallery|從相簿選擇|从相册选择|갤러리에서 선택|เลือกจากคลังภาพ
crop|Crop photo|裁剪照片|裁剪照片|사진 자르기|ครอบตัดรูป
cropAgain|Crop|裁剪|裁剪|자르기|ครอบตัด
rotate|Rotate|旋轉|旋转|회전|หมุน
useAll|Whole photo|整張照片|整张照片|전체 사진|ทั้งรูป
badPhoto|This photo could not be opened|無法開啟這張照片|无法打开这张照片|사진을 열 수 없습니다|เปิดรูปนี้ไม่ได้
noPhoto|The photo is not on this phone. Turn on sync to load it.|這部手機沒有這張照片，請開啟同步載入。|这部手机没有这张照片，请开启同步加载。|이 휴대폰에 사진이 없습니다. 동기화를 켜서 불러오세요.|ไม่มีรูปในเครื่องนี้ เปิดการซิงค์เพื่อโหลด
spent|Spent|已支出|已支出|지출|ใช้ไป
received|Received|已收入|已收入|수입|ได้รับ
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
closeAcc|Close account|關閉帳戶|关闭账户|계좌 닫기|ปิดบัญชี
accClosed|Account closed. Its past entries stay.|帳戶已關閉，過往記錄保留。|账户已关闭，过往记录保留。|계좌를 닫았습니다. 지난 기록은 유지됩니다.|ปิดบัญชีแล้ว รายการเดิมยังอยู่
accHint|Balances change by themselves as you record. Tap an account to correct it.|記帳後餘額會自動更新，點按帳戶可更正。|记账后余额会自动更新，点按账户可更正。|기록하면 잔액이 자동으로 바뀝니다. 눌러서 고칠 수 있습니다.|ยอดจะเปลี่ยนเองเมื่อบันทึก แตะบัญชีเพื่อแก้ไข
claims|Waiting for claim|待報銷|待报销|청구 대기|รอเบิกคืน
claimsHint|Money you paid that is coming back. It is not counted as spending, and joins your assets once received.|你先墊付、之後會收回的錢。不算入支出，收到後才計入資產。|你先垫付、之后会收回的钱。不算入支出，收到后才计入资产。|먼저 내고 돌려받을 돈입니다. 지출에 포함되지 않으며, 받으면 자산에 더해집니다.|เงินที่จ่ายไปก่อนและจะได้คืน ไม่นับเป็นรายจ่าย และจะรวมในสินทรัพย์เมื่อได้รับ
addClaim|Add claim|新增報銷|添加报销|청구 추가|เพิ่มรายการเบิก
claim|Claim|報銷|报销|청구|เบิกคืน
claimAmt|Amount to claim|報銷金額|报销金额|청구 금액|จำนวนที่เบิก
claimWho|Claim from|向誰報銷|向谁报销|청구 대상|เบิกจาก
claimWhoP|Company, insurance, friend|公司、保險、朋友|公司、保险、朋友|회사, 보험, 친구|บริษัท ประกัน เพื่อน
fullAmt|Full amount|全額|全额|전액|เต็มจำนวน
notClaim|Not a claim|不報銷|不报销|청구 안 함|ไม่เบิก
gotIt|Received|已收到|已收到|받음|ได้รับแล้ว
gotTo|Received into|收款帳戶|收款账户|입금 계좌|รับเข้าบัญชี
notGot|Mark as still waiting|改為待收|改为待收|대기로 되돌리기|เปลี่ยนเป็นยังไม่ได้รับ
claimed|Claimed back {v}|已報銷 {v}|已报销 {v}|{v} 돌려받음|ได้คืน {v}
claiming|Claiming {v}|報銷中 {v}|报销中 {v}|{v} 청구 중|กำลังเบิก {v}
noClaims|Nothing waiting. Mark an expense as a claim when you add it.|沒有待報銷。記帳時可標記為報銷。|没有待报销。记账时可标记为报销。|대기 중인 항목이 없습니다. 지출을 추가할 때 청구로 표시하세요.|ไม่มีรายการรอ ทำเครื่องหมายเบิกคืนได้ตอนเพิ่มรายจ่าย
over30|{n} days|{n} 天|{n} 天|{n}일|{n} วัน
week|Week|週|周|주|สัปดาห์
month|Month|月|月|월|เดือน
year|Year|年|年|연|ปี
dailyAvg|Daily average|日均|日均|하루 평균|เฉลี่ยต่อวัน
biggest|Biggest|最大一筆|最大一笔|최대 금액|สูงสุด
entries|Entries|筆數|笔数|건수|จำนวนรายการ
vsPrev|{p}% vs previous|較上期 {p}%|较上期 {p}%|이전 대비 {p}%|{p}% เทียบช่วงก่อน
byCat|By category|按分類|按分类|분류별|ตามหมวดหมู่
byAcc|By account|按帳戶|按账户|계좌별|ตามบัญชี
trend|Trend|趨勢|趋势|추이|แนวโน้ม
daily|Daily expenses|每日支出|每日支出|일별 지출|รายจ่ายรายวัน
top|Largest entries|最大金額|最大金额|큰 금액 순|รายการสูงสุด
others|Others|其他|其他|기타|อื่นๆ
noStats|No figures for this period|這段期間沒有數據|这段期间没有数据|이 기간의 데이터가 없습니다|ไม่มีข้อมูลในช่วงนี้
tapBar|Tap a bar for its amount|點按長條查看金額|点按柱形查看金额|막대를 눌러 금액 보기|แตะแท่งเพื่อดูจำนวน
nothingDay|Nothing recorded this day|當天沒有記錄|当天没有记录|이 날의 기록이 없습니다|ไม่มีรายการในวันนี้
addDay|Add to this day|在這天新增|在这天添加|이 날에 추가|เพิ่มในวันนี้
searchP|Note, category, account, amount|備註、分類、帳戶、金額|备注、分类、账户、金额|메모, 분류, 계좌, 금액|บันทึก หมวด บัญชี จำนวน
found|{n} entries|{n} 筆記錄|{n} 笔记录|{n}건|{n} รายการ
look|Appearance|外觀|外观|화면|การแสดงผล
language|Language|語言|语言|언어|ภาษา
theme|Theme|主題|主题|테마|ธีม
mode|Light or dark|淺色或深色|浅色或深色|밝게 또는 어둡게|สว่างหรือมืด
auto|Follow phone|跟隨手機|跟随手机|휴대폰 설정|ตามโทรศัพท์
light|Light|淺色|浅色|밝게|สว่าง
dark|Dark|深色|深色|어둡게|มืด
fontSize|Text size|字體大小|字体大小|글자 크기|ขนาดตัวอักษร
fontStyle|Font style|字體樣式|字体样式|글꼴|แบบอักษร
fs0|Small|小|小|작게|เล็ก
fs1|Standard|標準|标准|표준|มาตรฐาน
fs2|Large|大|大|크게|ใหญ่
fs3|Larger|較大|较大|더 크게|ใหญ่ขึ้น
fs4|Largest|最大|最大|가장 크게|ใหญ่สุด
ff0|iPhone|iPhone|iPhone|iPhone|iPhone
ff1|Rounded|圓體|圆体|둥근 글꼴|ตัวมน
ff2|Serif|宋體|宋体|명조|มีเชิง
ff3|Brush Kai|楷體|楷体|해서체|พู่กันจีน
ff4|Typewriter|等寬|等宽|고정폭|พิมพ์ดีด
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
sy4|Fill in the three boxes here, on your phone.|在手機上填寫下面三欄。|在手机上填写下面三栏。|휴대폰에서 아래 세 칸을 채우세요.|กรอกสามช่องด้านล่างบนโทรศัพท์
openGit|Open GitHub token page|開啟 GitHub 權杖頁面|打开 GitHub 令牌页面|GitHub 토큰 페이지 열기|เปิดหน้าโทเค็น GitHub
ghUser|GitHub username|GitHub 使用者名稱|GitHub 用户名|GitHub 사용자 이름|ชื่อผู้ใช้ GitHub
ghRepo|Repository|儲存庫|仓库|저장소|คลัง
ghToken|Token|權杖|令牌|토큰|โทเค็น
ghKeep|The token stays on this phone. It is never sent anywhere except GitHub.|權杖只留在這部手機，只會傳送給 GitHub。|令牌只留在这部手机，只会发送给 GitHub。|토큰은 이 휴대폰에만 저장되며 GitHub에만 전송됩니다.|โทเค็นอยู่ในเครื่องนี้ และส่งให้ GitHub เท่านั้น
connect|Connect|連接|连接|연결|เชื่อมต่อ
syncNow|Sync now|立即同步|立即同步|지금 동기화|ซิงค์เดี๋ยวนี้
disconnect|Disconnect|中斷連接|断开连接|연결 해제|ยกเลิกการเชื่อมต่อ
shortcut|Back Tap screenshots|輕點背面截圖|轻点背面截图|뒷면 탭 스크린샷|ภาพหน้าจอจากการแตะด้านหลัง
scP|Double tap the back of your iPhone on a payment screen. The amount, account, date and time are recorded by themselves.|在付款畫面輕點 iPhone 背面兩下，金額、帳戶、日期和時間就會自動記錄。|在付款界面轻点 iPhone 背面两下，金额、账户、日期和时间就会自动记录。|결제 화면에서 iPhone 뒷면을 두 번 탭하면 금액, 계좌, 날짜와 시간이 자동으로 기록됩니다.|แตะด้านหลัง iPhone สองครั้งบนหน้าชำระเงิน จำนวนเงิน บัญชี วันและเวลาจะถูกบันทึกเอง
scNeed|Turn on private sync first. The Shortcut delivers screenshots through it.|請先開啟私人同步，捷徑會透過它傳送截圖內容。|请先开启私人同步，快捷指令会通过它传送截图内容。|먼저 비공개 동기화를 켜세요. 단축어가 이를 통해 전달합니다.|เปิดการซิงค์ส่วนตัวก่อน คำสั่งลัดจะส่งข้อมูลผ่านทางนี้
sc1|Open the Shortcuts app, tap + and name the shortcut Record expense. Add the actions below in order.|開啟「捷徑」App，點 +，命名為「記帳」，依序加入以下動作。|打开“快捷指令”App，点 +，命名为“记账”，依次添加以下操作。|단축어 앱에서 +를 눌러 이름을 정하고 아래 동작을 순서대로 추가하세요.|เปิดแอปคำสั่งลัด แตะ + ตั้งชื่อ แล้วเพิ่มการทำงานตามลำดับ
sc2|Take Screenshot|截圖 (Take Screenshot)|截屏 (Take Screenshot)|스크린샷 찍기 (Take Screenshot)|ถ่ายภาพหน้าจอ (Take Screenshot)
sc3|Extract Text from Image, using Screenshot|從影像擷取文字 (Extract Text from Image)，選截圖|从图像中提取文本 (Extract Text from Image)，选截屏|이미지에서 텍스트 추출 (Extract Text from Image), 스크린샷 선택|ดึงข้อความจากภาพ (Extract Text from Image) ใช้ภาพหน้าจอ
sc4|Base64 Encode, using Text from Image. Set Line Breaks to None.|Base64 編碼 (Base64 Encode)，選擷取的文字，Line Breaks 設為「無」。|Base64 编码 (Base64 Encode)，选提取的文本，Line Breaks 设为“无”。|Base64 인코딩 (Base64 Encode), 추출한 텍스트 선택, 줄바꿈 없음.|เข้ารหัส Base64 (Base64 Encode) ใช้ข้อความจากภาพ ตั้ง Line Breaks เป็นไม่มี
sc5|Format Date, using Current Date. Set Date Format to Custom and paste this format.|格式化日期 (Format Date)，選目前日期，格式選「自訂」並貼上。|格式化日期 (Format Date)，选当前日期，格式选“自定”并粘贴。|날짜 포맷 (Format Date), 현재 날짜, 사용자 설정에 붙여넣기.|จัดรูปแบบวันที่ (Format Date) ใช้วันที่ปัจจุบัน เลือกกำหนดเองแล้ววาง
sc6|Get Contents of URL. Paste this address, then replace DATE with the Formatted Date variable.|取得 URL 內容 (Get Contents of URL)。貼上網址，把 DATE 換成「格式化日期」變數。|获取 URL 内容 (Get Contents of URL)。粘贴网址，把 DATE 换成“格式化日期”变量。|URL의 콘텐츠 가져오기 (Get Contents of URL). 주소를 붙여넣고 DATE를 포맷된 날짜 변수로 바꾸세요.|รับเนื้อหาของ URL (Get Contents of URL) วางที่อยู่ แล้วแทน DATE ด้วยตัวแปรวันที่
sc7|In the same action, open the arrow. Set Method to PUT and add a header named Authorization with this value.|在同一動作展開箭頭。Method 設為 PUT，新增名為 Authorization 的 Header，貼上此值。|在同一操作展开箭头。Method 设为 PUT，添加名为 Authorization 的 Header，粘贴此值。|같은 동작의 화살표를 열어 Method를 PUT으로 하고 Authorization 헤더에 이 값을 넣으세요.|ในการทำงานเดิม เปิดลูกศร ตั้ง Method เป็น PUT เพิ่มเฮดเดอร์ Authorization ด้วยค่านี้
sc8|Set Request Body to JSON. Add text field message with the word shot, and text field content with the Base64 Encoded variable.|Request Body 選 JSON。新增文字欄位 message，內容為 shot；再新增文字欄位 content，選「Base64 編碼」變數。|Request Body 选 JSON。添加文本字段 message，内容为 shot；再添加文本字段 content，选“Base64 编码”变量。|Request Body를 JSON으로. 텍스트 message에 shot, 텍스트 content에 Base64 인코딩 변수를 넣으세요.|ตั้ง Request Body เป็น JSON เพิ่มข้อความ message เป็น shot และข้อความ content เป็นตัวแปร Base64
sc9|Show Notification, with the text Expense recorded.|顯示通知 (Show Notification)，文字為「已記帳」。|显示通知 (Show Notification)，文字为“已记账”。|알림 보기 (Show Notification), 문구는 지출 기록됨.|แสดงการแจ้งเตือน (Show Notification) ข้อความว่า บันทึกแล้ว
sc10|On iPhone open Settings, Accessibility, Touch, Back Tap, Double Tap, and choose Record expense.|開啟 iPhone 設定、輔助使用、觸控、背面輕點、點兩下，選擇這個捷徑。|打开 iPhone 设置、辅助功能、触控、轻点背面、轻点两下，选择这个快捷指令。|iPhone 설정, 손쉬운 사용, 터치, 뒷면 탭, 이중 탭에서 이 단축어를 선택하세요.|เปิดการตั้งค่า iPhone, การช่วยการเข้าถึง, สัมผัส, แตะด้านหลัง, แตะสองครั้ง แล้วเลือกคำสั่งลัดนี้
scNote|The first run asks for permission. Choose Always Allow. Entries appear here within about 30 seconds while the app is open, or the next time you open it.|首次執行會要求權限，請選「永遠允許」。App 開啟時約 30 秒內出現，否則下次開啟時出現。|首次运行会请求权限，请选“始终允许”。App 打开时约 30 秒内出现，否则下次打开时出现。|처음 실행할 때 항상 허용을 선택하세요. 앱이 열려 있으면 약 30초 안에, 아니면 다음에 열 때 나타납니다.|ครั้งแรกจะขออนุญาต เลือกอนุญาตเสมอ รายการจะขึ้นภายในราว 30 วินาทีเมื่อเปิดแอปอยู่ หรือเมื่อเปิดครั้งถัดไป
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
erase|Erase this phone's copy|清除這部手機的資料|清除这部手机的数据|이 휴대폰의 데이터 지우기|ลบข้อมูลในเครื่องนี้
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
claimBig|The claim cannot be more than the expense|報銷金額不能超過支出|报销金额不能超过支出|청구 금액은 지출보다 클 수 없습니다|จำนวนที่เบิกต้องไม่เกินรายจ่าย
noStore|This browser is blocking storage, so nothing can be kept.|瀏覽器封鎖了儲存功能，無法保留資料。|浏览器屏蔽了存储功能，无法保留数据。|브라우저가 저장을 차단해 데이터를 보관할 수 없습니다.|เบราว์เซอร์ปิดกั้นที่เก็บข้อมูล จึงบันทึกไม่ได้
gone|Removed|已移除|已移除|삭제됨|ถูกลบแล้ว
c_food|Food|餐飲|餐饮|식비|อาหาร
c_drink|Drinks|飲料|饮料|음료|เครื่องดื่ม
c_groc|Groceries|雜貨|买菜|장보기|ของชำ
c_bus|Transport|交通|交通|교통|เดินทาง
c_shop|Shopping|購物|购物|쇼핑|ช้อปปิ้ง
c_home|Housing|住房|住房|주거|ที่อยู่
c_util|Utilities|水電|水电|공과금|น้ำไฟ
c_tel|Phone|電話網路|话费网费|통신|โทรศัพท์
c_med|Health|醫療|医疗|의료|สุขภาพ
c_fun|Fun|娛樂|娱乐|여가|บันเทิง
c_edu|Learning|學習|学习|교육|การเรียน
c_trip|Travel|旅行|旅行|여행|ท่องเที่ยว
c_wear|Clothing|服飾|服饰|의류|เสื้อผ้า
c_gift|Gifts|送禮|送礼|선물|ของขวัญ
c_pet|Pets|寵物|宠物|반려동물|สัตว์เลี้ยง
c_oth|Other|其他|其他|기타|อื่นๆ
c_pay|Salary|薪水|工资|급여|เงินเดือน
c_side|Side work|兼職|兼职|부업|งานเสริม
c_inv|Returns|投資收益|投资收益|투자 수익|ผลตอบแทน
c_gin|Gifts|禮金|礼金|선물|ของขวัญ
c_ref|Refunds|退款|退款|환불|เงินคืน
c_oin|Other|其他|其他|기타|อื่นๆ
b_cash|Cash|現金|现金|현금|เงินสด
b_card|Credit card|信用卡|信用卡|신용카드|บัตรเครดิต
b_loan|Loan|貸款|贷款|대출|เงินกู้
b_other|Other|其他|其他|기타|อื่นๆ`;
const D={};for(const l of RAW.trim().split('\n')){const[k,...v]=l.split('|');D[k]=v}
let L=0;
const t=(k,v)=>{let s=D[k]?.[L]??D[k]?.[0]??k;if(v)for(const i in v)s=s.replace('{'+i+'}',()=>v[i]);return v?.n===1&&!L?s.replace('entries','entry'):s};
t.has=k=>k in D;t.set=c=>{L=Math.max(0,LANGS.findIndex(x=>x[0]===c));t.lang=LANGS[L][0];t.loc=LANGS[L][2]};t.set('en');
t.guess=l=>{l=String(l||'').toLowerCase();return/^zh.*(hant|tw|hk|mo)/.test(l)?'zh-Hant':/^zh/.test(l)?'zh-Hans':/^ko/.test(l)?'ko':/^th/.test(l)?'th':'en'};
Object.assign(g,{LANGS,t,DICT:D});
})(globalThis);
