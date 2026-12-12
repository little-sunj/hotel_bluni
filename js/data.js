/* =========================================================
   HOTEL BLUNI — 사이트 데이터
   객실·다이닝·직원·층 정보는 전부 여기서 고치면 모든 페이지에 반영됩니다.
   ========================================================= */

window.BLUNI = {
  name: "호텔 블루니",
  nameEn: "HOTEL BLUNI",
  address: "서울특별시 강남구 역삼동 테헤란로 블루니길 7",
  phone: "02-0000-1300",
  email: "stay@hotelbluni.kr",
  checkIn: "15:00",
  checkOut: "11:00"
};

/* ---------- 객실 ----------
   plan: 도면 종류 (deluxe / premier / junior / suite)
   image: 객실 사진 경로 / planImage: 평면도 이미지 경로 (누르면 크게 보임). 둘 다 비워 두면 직접 그린 도면이 나옵니다. */
window.BLUNI_ROOMS = [
  {
    id: "deluxe",
    name: "디럭스",
    en: "Deluxe",
    floors: "4–11층",
    size: 32,
    bed: "킹 또는 트윈",
    view: "시티 뷰",
    max: 2,
    price: 280000,
    plan: "deluxe",
    image: "images/room-deluxe.jpg",
    planImage: "images/plan-deluxe.jpg",
    short: "출장 일정에 맞춘 넓은 데스크와 조용한 이면도로 쪽 창.",
    desc: "테헤란로에서 한 블록 물러난 덕분에 밤에도 차 소리가 멀리 들립니다. 창가 쪽 데스크는 노트북과 서류를 함께 펼쳐도 넉넉하고, 벨데스크에 미리 말씀해 주시면 다리미와 셔츠 행거를 객실에 준비해 둡니다."
  },
  {
    id: "premier",
    name: "프리미어",
    en: "Premier",
    floors: "12–17층",
    size: 38,
    bed: "킹",
    view: "테헤란로 뷰",
    max: 3,
    price: 360000,
    plan: "premier",
    image: "images/room-premier.jpg",
    planImage: "images/plan-premier.jpg",
    short: "창가 욕조에서 테헤란로 불빛을 내려다보는 고층 객실.",
    desc: "욕실을 창가로 옮겨 욕조에 몸을 담근 채 오피스 빌딩의 불이 하나씩 꺼지는 걸 볼 수 있습니다. 주말 호캉스 고객님들이 가장 먼저 찾으시는 객실입니다."
  },
  {
    id: "junior",
    name: "주니어 스위트",
    en: "Junior Suite",
    floors: "18층",
    size: 58,
    bed: "킹",
    view: "코너 파노라마 뷰",
    max: 3,
    price: 620000,
    plan: "junior",
    image: "images/room-junior.jpg",
    planImage: "images/plan-junior.jpg",
    short: "건물 모서리를 감싸는 두 면의 창과 분리된 거실.",
    desc: "침실과 거실이 미닫이문으로 나뉘어 있어 손님을 맞거나 늦게까지 일하기 좋습니다. 18층 투숙 고객님께는 20층 라운지 바 웰컴 드링크가 제공됩니다."
  },
  {
    id: "suite",
    name: "블루니 스위트",
    en: "Bluni Suite",
    floors: "19층",
    size: 112,
    bed: "킹 + 게스트룸 트윈",
    view: "선릉 방향 전망",
    max: 4,
    price: 1400000,
    plan: "suite",
    image: "images/room-suite.jpg",
    planImage: "images/plan-suite.jpg",
    short: "다이닝룸과 서재를 갖춘 호텔에서 가장 높은 객실.",
    desc: "전용 엘리베이터 홀에서 바로 이어지는 19층의 단 두 객실 중 하나입니다. 체크인은 객실에서 진행되며, 머무시는 동안 담당 컨시어지가 일정을 함께 챙깁니다. 조용히 머물고 싶은 고객님을 위해 투숙 정보는 담당자 외에 공유되지 않습니다."
  }
];

/* 모든 객실 공통 어메니티 */
window.BLUNI_AMENITIES = [
  { t: "턴다운 서비스", d: "저녁 7시 이후, 원하시는 시간에 맞춰 침구를 정리해 드립니다." },
  { t: "베개 메뉴", d: "메밀, 메모리폼, 구스 중에서 고르실 수 있습니다." },
  { t: "벨데스크 짐 보관", d: "체크인 전과 체크아웃 후에도 무료로 짐을 맡아 둡니다." },
  { t: "미니바", d: "생수와 차는 무료이며, 매일 오후 새로 채워 둡니다." }
];

/* ---------- 다이닝 ----------
   image: 레스토랑 사진 경로 (비워 두면 사진 없이 글만 나옵니다) */
window.BLUNI_DINING = [
  {
    id: "cobalt",
    image: "images/dining-cobalt.jpg",
    floor: "2",
    name: "더 코발트",
    en: "The Cobalt",
    kind: "뷔페 · 라이브 스테이션",
    short: "양식 뷔페와 일식·중식 라이브 스테이션",
    desc: "양식 뷔페에 일식과 중식 라이브 스테이션을 더한 호텔의 메인 다이닝입니다. 셰프가 눈앞에서 바로 쥐어 내는 스시와 웍에서 갓 볶아 낸 요리가 기다립니다. 창가 자리는 테헤란로 이면도로의 가로수를 내려다봅니다.",
    hours: [["조식", "07:00 – 10:00"], ["런치", "12:00 – 14:30"], ["디너", "17:30 – 21:30"], ["브레이크 타임", "10:00 – 12:00, 14:30 – 17:30"]],
    hoursShort: "07:00 – 21:30",
    /* 라이브 스테이션: 셰프가 손님 앞에서 바로 만들어 내는 코너 */
    stations: [
      ["일식 스테이션", "류이준 파트장이 눈앞에서 쥐어 내는 스시와 사시미, 바로 튀겨 내는 덴푸라"],
      ["중식 스테이션", "딤섬과 웍에서 볶아 내는 요리"]
    ],
    menuTitle: "뷔페 요금 (성인 1인)",
    menu: [
      { item: "조식 뷔페", price: "52,000", what: "에그 스테이션과 한식 죽 코너 포함" },
      { item: "런치 뷔페", price: "115,000", what: "일식·중식 라이브 스테이션 포함" },
      { item: "디너 뷔페", price: "145,000", what: "한우 카빙과 제철 해산물 추가" }
    ]
  },
  {
    id: "cheongyeon",
    image: "images/dining-cheongyeon.jpg",
    floor: "2",
    name: "청연",
    en: "Cheongyeon",
    kind: "한식",
    short: "반상과 한우 코스",
    desc: "외국인 비즈니스 손님과 상견례 자리를 가장 많이 맞는 곳입니다. 룸은 네 개, 가장 큰 방은 열 분까지 앉으실 수 있습니다.",
    hours: [["점심", "12:00 – 15:00"], ["저녁", "18:00 – 22:00"], ["휴무", "매주 월요일"]],
    hoursShort: "12:00 – 22:00",
    menu: [
      { item: "청연 반상", price: "68,000", what: "점심 한정, 계절 나물과 보리굴비" },
      { item: "한우 코스", price: "185,000", what: "숯불 등심과 들기름 메밀면" },
      { item: "전통주 페어링", price: "45,000", what: "코스에 맞춘 세 잔" }
    ]
  },
  {
    id: "lounge",
    image: "images/dining-lounge.jpg",
    floor: "1",
    name: "로비 라운지",
    en: "Lobby Lounge",
    kind: "카페 · 애프터눈 티",
    short: "로비 샹들리에 아래 카페",
    desc: "정문 회전문과 벨데스크가 한눈에 보이는 자리입니다. 체크인을 기다리시는 동안, 혹은 약속 상대를 기다리는 동안 머무르기 좋습니다.",
    hours: [["카페", "07:00 – 22:00"], ["애프터눈 티", "14:00 – 17:00"]],
    hoursShort: "07:00 – 22:00",
    menu: [
      { item: "블루니 애프터눈 티", price: "79,000", what: "2인, 3단 트레이와 블렌딩 티" },
      { item: "샹들리에 라테", price: "11,000", what: "꿀과 바닐라를 넣은 시그니처 라테" }
    ]
  },
  {
    id: "bluehour",
    image: "images/dining-bluehour.jpg",
    floor: "20",
    name: "블루 아워",
    en: "Blue Hour",
    kind: "바 · 전망 테라스",
    short: "20층 전망 바",
    desc: "해가 진 뒤 하늘이 짙은 파랑으로 남는 시간에 문을 엽니다. 테라스 자리는 날씨가 허락하는 날에만 열립니다.",
    hours: [["바", "18:00 – 01:00"], ["테라스", "18:00 – 23:00, 4월–10월"]],
    hoursShort: "18:00 – 01:00",
    menu: [
      { item: "블루 아워", price: "26,000", what: "버터플라이피와 유자, 진 베이스" },
      { item: "열세 번째 층", price: "26,000", what: "메뉴판에는 있지만 누가 처음 만들었는지는 바텐더도 모른다고 합니다" },
      { item: "논알코올 하이볼", price: "16,000", what: "보리차와 자몽" }
    ]
  }
];

/* ---------- 직원 ----------
   합작 멤버 캐릭터는 아래 목록에 추가하세요.
   feature: true 인 직원은 staff.html 상단에 크게 소개되고, 아래 직원 목록에서는 빠집니다. */
window.BLUNI_STAFF = [
  {
    name: "서이헌",
    feature: true,
    role: "총지배인",
    dept: "호텔 블루니",
    shift: "",
    photo: "images/staff-iheon.jpg",
    pos: "52% 30%",
    line: "고객님의 취향과 직원 한 사람 한 사람의 이름을 기억합니다. 일이 급할수록 목소리가 낮아집니다."
  },
  {
    name: "문정우",
    feature: true,
    role: "벨데스크 벨보이",
    dept: "객실부",
    shift: "이브닝",
    photo: "images/staff-jungwoo.jpg",
    line: "층마다 가장 빠른 길과, 단골 고객님이 좋아하는 창가 쪽을 알고 있습니다."
  },
  {
    name: "류이준",
    feature: true,
    role: "더 코발트 일식 파트장",
    dept: "식음부",
    shift: "이브닝",
    photo: "images/staff-ijun.jpg",
    pos: "50% 28%",
    line: "일식 스테이션에서 스시를 바로 쥐어 냅니다. 기준이 높아서, 스스로 납득하지 못한 한 점은 내지 않습니다."
  },
  { name: "연태은", role: "더 코발트 중식 파트장", dept: "식음부", shift: "", photo: "", line: "" },
  { name: "오정숙", role: "하우스키핑 반장", dept: "객실부", shift: "", photo: "", line: "" },
  { name: "한도윤", role: "벨데스크 막내 벨보이", dept: "객실부", shift: "", photo: "", line: "" },
  { name: "강태식", role: "보안요원", dept: "관리부서", shift: "나이트", photo: "", line: "" }
];

/* ---------- 층별 안내 (메인 엘리베이터 패널) ---------- */
window.BLUNI_FLOORS = [
  { id: "20", title: "루프톱",
    desc: "호텔에서 가장 높은 층입니다. 사우나와 온천, 수영장에서 하루를 풀고, 해 질 녘에는 전망 테라스와 바로 올라오세요.",
    list: [["사우나 · 온천", "06:00 – 22:00"], ["수영장", "06:00 – 22:00"], ["전망 테라스", "18:00 – 23:00"], ["블루 아워 바", "18:00 – 01:00"]],
    link: ["facilities.html#f20", "부대시설 보기"] },
  { id: "19", title: "블루니 스위트",
    desc: "단 두 객실만 있는 층입니다. 전용 엘리베이터 홀을 지나야 객실 복도로 들어갈 수 있습니다.",
    list: [["블루니 스위트", "112㎡ · 2실"]], link: ["rooms.html#suite", "객실 보기"] },
  { id: "18", title: "주니어 스위트",
    desc: "건물 모서리를 감싸는 창이 있는 스위트 층입니다.",
    list: [["주니어 스위트", "58㎡ · 6실"]], link: ["rooms.html#junior", "객실 보기"] },
  { range: [12, 17], title: "프리미어 객실층",
    desc: "창가 욕조가 있는 고층 객실이 층마다 열두 실씩 있습니다.",
    list: [["프리미어", "38㎡ · 층당 12실"]], link: ["rooms.html#premier", "객실 보기"] },
  { range: [4, 11], title: "디럭스 객실층",
    desc: "출장 고객님들이 가장 많이 머무시는 층입니다. 엘리베이터에서 내려 오른쪽이 01호부터 시작합니다.",
    list: [["디럭스", "32㎡ · 층당 12실"]], link: ["rooms.html#deluxe", "객실 보기"] },
  { id: "3", title: "연회장과 피트니스",
    desc: "웨딩과 기업 행사를 치르는 연회장, 소규모 회의실, 24시간 피트니스 센터가 있습니다.",
    list: [["그랜드 볼룸", "최대 220석"], ["회의실", "3실 · 8–24인"], ["피트니스 센터", "24시간"]],
    link: ["facilities.html#f3", "부대시설 보기"] },
  { id: "2", title: "레스토랑",
    desc: "일식·중식 라이브 스테이션이 있는 뷔페 레스토랑 더 코발트와 한식당 청연이 마주 보고 있습니다.",
    list: [["더 코발트", "뷔페 · 라이브 스테이션"], ["청연", "한식"]], link: ["dining.html", "다이닝 보기"] },
  { id: "1", title: "로비",
    desc: "회전문을 지나면 샹들리에 아래 프론트와 컨시어지, 벨데스크가 차례로 고객님을 맞습니다.",
    list: [["프론트 · 컨시어지", "24시간"], ["벨데스크", "24시간 · 짐 보관"], ["로비 라운지", "07:00 – 22:00"]],
    link: ["staff.html", "직원 소개 보기"] },
  { id: "B1", title: "직원 전용 구역", staff: true,
    desc: "고객님은 출입하실 수 없는 층입니다. 맡기신 짐은 이곳 수하물 보관실에서 안전하게 지키고 있습니다.",
    list: [["수하물 보관실", "벨데스크 관리"], ["직원 식당", ""], ["벨데스크 대기실", ""], ["린넨룸", ""]],
    note: "근무를 마친 직원들은 이 층에서 유니폼을 벗고 퇴근합니다." },
  { id: "B2", title: "주차장",
    desc: "투숙 고객님은 체크아웃 날까지 무료로 주차하실 수 있습니다. 정문에 차를 세우시면 발레 서비스를 도와드립니다.",
    list: [["투숙객 주차", "무료"], ["발레 서비스", "07:00 – 23:00"]], link: ["location.html#car", "오시는 길 보기"] }
];

/* ---------- 객실 도면 SVG ---------- */
window.BLUNI_PLAN = function (type) {
  const wrap = (inner) =>
    `<svg viewBox="0 0 240 180" role="img" aria-label="객실 도면" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const plans = {
    deluxe: `
      <rect class="wall" x="20" y="16" width="200" height="148"/>
      <line class="win" x1="20" y1="164" x2="220" y2="164"/>
      <rect class="soft" x="20" y="16" width="72" height="58"/><text x="34" y="50">욕실</text>
      <rect class="gold" x="132" y="36" width="70" height="78"/>
      <rect class="in" x="136" y="40" width="28" height="14"/><rect class="in" x="170" y="40" width="28" height="14"/>
      <text x="152" y="92">킹 베드</text>
      <rect class="in" x="30" y="130" width="70" height="20"/><text x="46" y="144">데스크</text>
      <rect class="in" x="150" y="134" width="40" height="22"/><text x="156" y="149">소파</text>`,
    premier: `
      <rect class="wall" x="20" y="16" width="200" height="148"/>
      <line class="win" x1="20" y1="164" x2="220" y2="164"/>
      <rect class="soft" x="20" y="106" width="88" height="58"/>
      <rect class="in" x="30" y="128" width="62" height="26" rx="12"/><text x="44" y="122">창가 욕조</text>
      <rect class="gold" x="132" y="26" width="72" height="80"/>
      <rect class="in" x="136" y="30" width="30" height="14"/><rect class="in" x="170" y="30" width="30" height="14"/>
      <text x="153" y="84">킹 베드</text>
      <rect class="in" x="30" y="26" width="60" height="40"/><text x="46" y="50">드레스룸</text>
      <rect class="in" x="140" y="132" width="56" height="20"/><text x="152" y="146">데스크</text>`,
    junior: `
      <path class="wall" d="M20 16 H220 V164 H20 Z"/>
      <line class="win" x1="20" y1="164" x2="220" y2="164"/><line class="win" x1="220" y1="16" x2="220" y2="164"/>
      <line class="in" x1="120" y1="16" x2="120" y2="120"/><line class="in" x1="120" y1="140" x2="120" y2="164" stroke-dasharray="3 3"/>
      <rect class="soft" x="20" y="16" width="64" height="52"/><text x="36" y="46">욕실</text>
      <rect class="in" x="32" y="110" width="66" height="28"/><text x="50" y="128">소파</text><text x="48" y="96">거실</text>
      <rect class="gold" x="140" y="34" width="66" height="76"/>
      <rect class="in" x="144" y="38" width="28" height="13"/><rect class="in" x="176" y="38" width="26" height="13"/>
      <text x="158" y="90">킹 베드</text><text x="150" y="146">침실</text>`,
    suite: `
      <rect class="wall" x="12" y="12" width="216" height="156"/>
      <line class="win" x1="12" y1="168" x2="228" y2="168"/><line class="win" x1="228" y1="12" x2="228" y2="168"/>
      <line class="in" x1="84" y1="12" x2="84" y2="168"/><line class="in" x1="156" y1="12" x2="156" y2="168"/>
      <rect class="soft" x="12" y="12" width="72" height="44"/><text x="24" y="38">게스트룸</text>
      <rect class="in" x="24" y="96" width="48" height="26"/><text x="36" y="112">서재</text>
      <rect class="in" x="98" y="40" width="44" height="60" rx="4"/><text x="104" y="74">다이닝</text>
      <rect class="in" x="96" y="124" width="48" height="24"/><text x="108" y="140">거실</text>
      <rect class="gold" x="168" y="30" width="50" height="66"/><text x="176" y="68">킹 베드</text>
      <rect class="soft" x="166" y="118" width="54" height="42"/><text x="180" y="143">욕실</text>`
  };
  return wrap(plans[type] || plans.deluxe);
};

window.BLUNI_WON = (n) => n.toLocaleString("ko-KR");
