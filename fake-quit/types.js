// 가짜 퇴사 — 유형 표 원본(페이지·유형 페이지·미리보기 그림·시험이 모두 이 파일을 읽는다).
// ⚠ 퍼진 링크가 읽는 값: 유형 키(k), COMPANIES·NICKS의 순서. 키는 바꾸지 말고, 목록은 끝에만 더한다.
// 사유는 네 묶음(g). 사유 키는 링크에 실리지 않아 순서를 바꿔도 되지만, 키 이름은 유형과 시험이 쓴다.
// 근거: plan "사유 넓히기 회의"(직장인 스트레스·퇴사 사유 조사, 사람 > 일 > 돈·대우).
const GROUPS = [
  { k:'people', t:'사람 때문에' },
  { k:'work',   t:'일 때문에' },
  { k:'money',  t:'돈·대우 때문에' },
  { k:'me',     t:'나를 위해' },
];
const REASONS = [
  { k:'boss',    g:'people', t:'상사',        line:'"잠깐만"이 두 시간이 됨' },
  { k:'peer',    g:'people', t:'동료',        line:'동료 사이 눈치가 일보다 어려움' },
  { k:'client',  g:'people', t:'고객·거래처', line:'"네, 고객님"이 입에 붙어 버림' },
  { k:'after',   g:'people', t:'퇴근 뒤 연락', line:'퇴근 뒤에도 알림이 출근함' },
  { k:'overtime',g:'work',   t:'야근',        line:'퇴근 시간이 전설로만 전해짐' },
  { k:'meeting', g:'work',   t:'회의',        line:'회의를 위한 회의가 열림' },
  { k:'report',  g:'work',   t:'보고서 수정', line:'보고서가 최종_진짜최종이 됨' },
  { k:'load',    g:'work',   t:'일 몰림',     line:'"이것도 좀"이 끝없이 쌓임' },
  { k:'pay',     g:'money',  t:'월급',        line:'월급이 통장을 스쳐 지나감' },
  { k:'review',  g:'money',  t:'평가·승진',   line:'한 만큼 평가받지 못함' },
  { k:'env',     g:'money',  t:'근무환경',    line:'사무실이 나를 지치게 함' },
  { k:'monday',  g:'me',     t:'월요일',      line:'월요일이 너무 자주 찾아옴' },
  { k:'commute', g:'me',     t:'출퇴근',      line:'출근길에 하루치 체력을 다 씀' },
  { k:'growth',  g:'me',     t:'성장 멈춤',   line:'일 년째 같은 자리에 서 있음' },
  { k:'meaning', g:'me',     t:'의미 없음',   line:'이 일을 왜 하는지 잊어버림' },
  { k:'rest',    g:'me',     t:'그냥 쉬고 싶음', line:'그냥, 좀 쉬고 싶음' },
];
// 유형 20종: 조합 4(우선) + 이유 16. 고른 순서와 무관하게 같은 조합은 같은 유형.
// 풀이는 세 줄: scene(내 얘기 같은 장면) · read(위로) · tip(오늘의 처방). 원칙은 plan "유형 풀이".
const COMBOS = [
  { need:['boss','meeting'],   k:'approval', name:'결재 라인 탈출형',
    scene:'세 번 고친 보고서가 처음 버전으로 돌아온 날이 있었죠.',
    read:'그건 실력 문제가 아니라 결재 칸이 많아서예요.',
    tip:'오늘의 결재권자는 당신. 저녁 메뉴부터 단독 결재.' },
  { need:['overtime','pay'],   k:'ratio',    name:'가성비 재계산형',
    scene:'퇴근길에 몰래 시급을 계산해 본 적, 있죠.',
    read:'계산이 틀린 게 아니에요. 당신 시간이 그만큼 귀한 거예요.',
    tip:'오늘 남은 시간은 무급이 아니라 전부 내 거.' },
  { need:['monday','commute'], k:'morning',  name:'아침 귀환 거부형',
    scene:'지하철 문이 열리는 순간, 반대쪽 열차를 타고 싶었던 아침.',
    read:'아침이 힘든 건 의지 탓이 아니에요. 아침은 원래 좀 그래요.',
    tip:'내일 아침은 좋아하는 노래 한 곡으로 문을 열기.' },
  { need:['meaning','rest'],   k:'reboot',   name:'인생 재부팅형',
    scene:'모니터를 보다가 \'내가 여기서 뭐 하지\' 싶었던 오후.',
    read:'고장 난 게 아니라 업데이트할 때가 된 거예요.',
    tip:'오늘은 휴대폰처럼, 잠깐 꺼 두기.' },
];
const SINGLE = {
  boss:    { k:'wait',    name:'"잠깐만" 생존자형',
    scene:'"잠깐 얘기 좀 할까?"에 심장이 먼저 대답한 적 있죠.',
    read:'그 많은 "잠깐만"을 견딘 인내심이면 어디서든 통해요.',
    tip:'오늘 저녁엔 누구의 "잠깐만"도 받지 않기.' },
  meeting: { k:'meeting', name:'회의 생존자형',
    scene:'회의 끝에 "그럼 다음 회의에서 다시 보죠"를 들은 날.',
    read:'한마디 없이 자리를 지킨 것도 일이에요. 꽤 힘든 일.',
    tip:'오늘은 안건 없음. 쉬기로 만장일치 의결.' },
  overtime:{ k:'night',   name:'야근 장인형',
    scene:'사무실 불을 끄고 나오는 게 익숙한 사람.',
    read:'책임감 큰 사람일수록 늦게 나와요. 당신 탓이 아니에요.',
    tip:'오늘만큼은 정시 퇴근한 셈 치기.' },
  pay:     { k:'payday',  name:'통장 스침형',
    scene:'월급 알림 바로 뒤에 카드값 알림이 따라왔죠.',
    read:'월급은 잠깐 들렀다 간 거예요. 당신이 헤픈 게 아니에요.',
    tip:'들른 김에 나한테 커피 한 잔은 사 주기.' },
  monday:  { k:'monday',  name:'월요일 알레르기형',
    scene:'일요일 밤 9시, 몸이 먼저 월요일을 알아차려요.',
    read:'당신이 약한 게 아니라 달력이 좀 가혹한 거예요.',
    tip:'이번 일요일 밤엔 좋아하는 것 하나 미리 예약해 두기.' },
  commute: { k:'commute', name:'출근길 순례자형',
    scene:'회사에 닿았을 때 이미 하루치 체력을 다 쓴 느낌.',
    read:'그 길을 매일 다닌 것만으로 이미 큰일을 한 거예요.',
    tip:'내일 출근길엔 좋아하는 이야기 하나 듣기.' },
  meaning: { k:'meaning', name:'의미 탐색형',
    scene:'밤새 만든 자료가 아무도 안 읽고 사라졌던 날.',
    read:'의미를 묻는 건 지쳐서가 아니라 아직 진심이라서예요.',
    tip:'오늘 한 일 중 "이건 좋았다" 하나만 적어 두기.' },
  rest:    { k:'rest',    name:'그냥 쉼표형',
    scene:'큰일은 없는데, 그냥 다 내려놓고 싶은 날.',
    read:'이유 없이 쉬고 싶은 마음도 충분한 이유예요.',
    tip:'오늘은 쉼표 하나. 마침표는 아직 아니에요.' },
  // 2026-12-13 더한 유형(키는 더하기만 한다)
  peer:    { k:'peer',     name:'눈치 만렙형',
    scene:'점심 메뉴보다 단톡방 눈치가 더 어려웠던 날.',
    read:'사람 사이 피로는 일보다 무거워요. 버틴 것만도 대단해요.',
    tip:'오늘 저녁 대화는 나랑 편한 사람하고만.' },
  client:  { k:'client',   name:'을의 미소형',
    scene:'"네, 고객님"을 백 번쯤 말한 날.',
    read:'웃으며 견딘 건 약해서가 아니라 프로라서예요.',
    tip:'오늘은 내가 고객. 좋아하는 가게에서 대접받기.' },
  after:   { k:'offhours', name:'퇴근 후 알림 공포형',
    scene:'퇴근길에 울린 단톡 알림에 마음이 먼저 출근했죠.',
    read:'쉬는 시간까지 내준 건 당신이 성실해서예요.',
    tip:'오늘 밤은 알림 끄기. 내일 일은 내일의 나에게.' },
  report:  { k:'redline',  name:'빨간 펜 생존형',
    scene:'"최종_진짜최종_수정3" 파일을 만든 날.',
    read:'고칠수록 늘어난 건 보고서가 아니라 당신 인내심이에요.',
    tip:'오늘 내 하루는 수정 없이 그대로 통과.' },
  load:    { k:'pileup',   name:'일 폭탄 처리반형',
    scene:'"이것도 좀 부탁해"가 세 번 겹친 오후.',
    read:'일이 몰리는 건 믿을 만한 사람이라서예요. 다 할 필요는 없어요.',
    tip:'내일 할 일 하나는 과감히 모레로.' },
  review:  { k:'evaluate', name:'평가표 밖의 사람형',
    scene:'한 일보다 평가가 작게 나온 날, 있었죠.',
    read:'평가표 한 칸이 당신 전부를 담지는 못해요.',
    tip:'오늘 잘한 일 하나, 내가 직접 A 주기.' },
  env:     { k:'workplace',name:'사무실 탈출 희망형',
    scene:'에어컨, 의자, 소음이 조금씩 나를 괴롭힌 날.',
    read:'몸이 힘든 자리에서 버틴 것도 큰일이에요.',
    tip:'오늘은 집에서 제일 편한 자리 차지하기.' },
  growth:  { k:'growth',   name:'레벨 업 대기형',
    scene:'일 년 전과 똑같은 일을 하고 있다고 느낀 날.',
    read:'답답한 건 더 자라고 싶은 마음이 있다는 뜻이에요.',
    tip:'오늘 궁금했던 것 하나만 찾아보기.' },
};
// 하나짜리 유형을 고르는 순서: 사람 → 일 → 돈·대우 → 나. 옛 사유끼리의 순서는 그대로.
const ORDER = ['boss','client','peer','after','meeting','report','overtime','load','pay','review','env','monday','commute','growth','meaning','rest'];
function typeOf(sel){
  for (const c of COMBOS) if (c.need.every(n => sel.includes(n))) return c;
  for (const k of ORDER) if (sel.includes(k)) return SINGLE[k];
  return SINGLE.rest;
}
const ALL_TYPES = [...COMBOS, ...Object.values(SINGLE)];
const COMPANIES = ['주식회사 월요병','(주)잠깐만상사','무한회의 주식회사','커피수혈 컴퍼니','내일할게요 산업','(주)퇴근은언제','야근공화국 주식회사','통장스침 금융'];
const NICKS = ['익명의 대리','3년 차 사원','막내','팀의 기둥','월급쟁이 1호'];
const DAYS = [
  { k:'sleep', t:'늦잠', s:'10시까지 이불 속' },
  { k:'cafe',  t:'평일 낮 카페', s:'사람 없는 창가 자리' },
  { k:'sea',   t:'바다 보러', s:'아무 버스나 타고' },
  { k:'none',  t:'아무것도 안 하기', s:'진짜 아무것도' },
];
// 위기 낱말: 하나라도 들어 있으면 카드 대신 상담 안내를 먼저 보여 준다(잘못 걸려도 "괜찮아요"로 넘어간다).
// "힘들어 죽겠다"처럼 흔한 말은 넣지 않는다. 목록은 계속 다듬는다(plan "다음 확인").
const CARE_WORDS = ['죽고 싶','죽고싶','자살','사라지고 싶','살기 싫','살고 싶지 않','끝내고 싶','유서','뛰어내리'];

const LINK_VERSION = 1;
const FQ = { GROUPS, REASONS, COMBOS, SINGLE, ORDER, typeOf, ALL_TYPES, COMPANIES, NICKS, DAYS, CARE_WORDS, LINK_VERSION };
if (typeof module !== 'undefined') module.exports = FQ; else globalThis.FQ = FQ;
