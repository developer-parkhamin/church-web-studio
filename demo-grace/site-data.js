// 소망나눔교회 공개 정보 설정 (민감한 재정/개인정보는 절대 이곳에 저장하지 않습니다)
const CHURCH_STORAGE_KEY = "somang_church_public_cms_v2";

// 국내 주요 은행 목록 (공식 CI 무단 도용 없이 브랜드 대표 컬러 + 텍스트 배지 사용)
const BANK_CATALOG = {
  kb:      { name: "KB국민은행", code: "KB",  bg: "#FFBC00", fg: "#4B3B2B" },
  shinhan: { name: "신한은행",   code: "신한", bg: "#0046FF", fg: "#FFFFFF" },
  woori:   { name: "우리은행",   code: "우리", bg: "#0067AC", fg: "#FFFFFF" },
  hana:    { name: "하나은행",   code: "하나", bg: "#008485", fg: "#FFFFFF" },
  nh:      { name: "NH농협은행", code: "NH",  bg: "#009944", fg: "#FFFFFF" },
  ibk:     { name: "IBK기업은행",code: "IBK", bg: "#0055A2", fg: "#FFFFFF" },
  kakao:   { name: "카카오뱅크", code: "카뱅", bg: "#FEE500", fg: "#191919" },
  toss:    { name: "토스뱅크",   code: "토스", bg: "#0064FF", fg: "#FFFFFF" }
};

const DEFAULT_CHURCH_DATA = {
  basic: {
    churchName: "소망나눔교회",
    denomination: "기독교대한감리회",
    motto: '2026년 표어 · "사랑으로 세상을 섬기는 교회"',
    heroTitle: "하나님의 은혜가 머무는\n따뜻하고 편안한 소망나눔교회",
    heroDesc: "어르신부터 다음세대까지 모든 세대가 말씀 안에서 함께 자라가는 감리교회입니다. 상단에서 글자 크기를 편하게 조절하실 수 있습니다.",
    logoUrl: "",
    phone: "02-123-4567",
    officeHours: "평일 09:00 ~ 18:00",
    address: "서울특별시 강남구 압구정로 152",
    addressDetail: "소망빌딩 2~4층 (본당 2층)",
    parking: "건물 지하 1~2층 무료주차 (50대 가능 · 주차권 안내데스크 배부)",
    elevator: "지하 주차장에서 본당 2층까지 엘리베이터 직통 연결 (휠체어 출입 가능)"
  },
  pastor: {
    name: "이요한 담임목사",
    bio: "감리교신학대학교 졸업 · 기독교대한감리회 서울연회",
    quote: '"주님 안에서 쉼을 얻고, 말씀으로 다시 일어서는 따뜻한 영적 고향이 되겠습니다."',
    greeting: "사랑하는 성도님, 그리고 처음 우리 교회를 찾아주신 귀한 이웃 여러분을 주님의 이름으로 환영합니다.\n\n지치고 분주한 일상 속에서 하나님의 따뜻한 위로와 참된 평안을 누리는 예배 공동체를 꿈꾸며 소망나눔교회는 매일 기도하고 있습니다. 어르신 성도님부터 다음세대 아이들까지 모두가 존중받고 사랑받는 건강한 교회가 되겠습니다.",
    photoUrl: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=85"
  },
  worship: [
    { name: "주일 1부 예배", time: "주일 오전 09:00", place: "본당 2층" },
    { name: "주일 2부 예배 (온세대)", time: "주일 오전 11:00", place: "본당 2층" },
    { name: "교회학교 · 중고등부", time: "주일 오전 11:00", place: "교육관 3층" },
    { name: "청년부 예배", time: "주일 오후 01:30", place: "비전홀 4층" },
    { name: "수요 말씀예배", time: "수요일 오후 07:30", place: "본당 2층" },
    { name: "금요 심야기도회", time: "금요일 오후 08:30", place: "본당 2층" },
    { name: "새벽 기도회", time: "월~금 오전 05:30", place: "기도실 1층" }
  ],
  accounts: [
    { category: "십일조",   bankKey: "kb",      label: "일반재정",     number: "123401-04-567890", holder: "기독교대한감리회 소망나눔교회" },
    { category: "주일헌금", bankKey: "kb",      label: "일반재정",     number: "123401-04-567890", holder: "기독교대한감리회 소망나눔교회" },
    { category: "감사헌금", bankKey: "kb",      label: "일반재정",     number: "123401-04-567890", holder: "기독교대한감리회 소망나눔교회" },
    { category: "선교헌금", bankKey: "shinhan", label: "선교특별계좌", number: "110-456-789012",   holder: "소망나눔교회 선교부" },
    { category: "건축헌금", bankKey: "woori",   label: "건축특별계좌", number: "1005-203-456789",  holder: "소망나눔교회 건축위원회" },
    { category: "구제헌금", bankKey: "nh",      label: "이웃사랑구제", number: "301-0123-4567-81", holder: "소망나눔교회 사회봉사부" }
  ],
  sermons: [
    {
      title: "광야에서도 길을 내시는 하나님",
      verse: "이사야 43:19",
      date: "2026.12.20 주일 2부",
      youtubeId: "LXb3EKWsInQ",
      thumb: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "감사가 일상을 바꿉니다",
      verse: "데살로니가전서 5:16-18",
      date: "2026.12.16 수요예배",
      youtubeId: "aqz-KE-bpKQ",
      thumb: "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "서로 사랑하라 하신 새 계명",
      verse: "요한복음 13:34-35",
      date: "2026.12.13 주일 2부",
      youtubeId: "M7lc1UVf-VE",
      thumb: "https://images.unsplash.com/photo-1519491050282-cf00c82424b4?auto=format&fit=crop&w=400&q=80"
    }
  ],
  news: [
    {
      type: "교회소식",
      date: "2026.12.20",
      title: "2026 성탄감사 온세대 연합예배 및 성찬식 안내",
      summary: "12월 25일(금) 오전 11시 본당 2층에서 온세대가 함께 성탄감사예배를 드립니다. 예배 후 1층 친교실에서 따뜻한 떡국 나눔이 있습니다."
    },
    {
      type: "결혼",
      date: "2026.12.26",
      title: "[축하] 청년부 박다윗 형제 · 김은혜 자매 결혼 예식",
      summary: "12월 26일(토) 오후 1시 30분 본당 2층에서 두 가정의 믿음의 출발을 축복하는 결혼예식이 있습니다. 성도님들의 많은 기도 부탁드립니다."
    },
    {
      type: "부고",
      date: "2026.12.19",
      title: "[부고] 3속 정마리아 권사님 모친 소천 (위로예배 안내)",
      summary: "정마리아 권사님의 모친께서 하나님의 부르심을 받으셨습니다. 빈소: 서울삼성병원 장례식장 5호실 / 입관예배 12월 20일 오후 2시 / 발인 12월 21일 오전 7시."
    },
    {
      type: "선교소식",
      date: "2026.12.18",
      title: "[해외선교] 필리핀 세부 희망교회 겨울 성경학교 및 의료봉사 보고",
      summary: "후원해 주신 기도와 선교헌금으로 현지 어린이 140명과 함께 겨울 성경학교와 무료 진료를 은혜롭게 마쳤습니다."
    },
    {
      type: "선교소식",
      date: "2026.12.14",
      title: "[국내선교] 강원도 농어촌 미자립교회 3곳 난방유 지원 완료",
      summary: "추운 겨울을 보내시는 농어촌 목회자 가정과 어르신 성도님들께 따뜻한 난방유를 전달했습니다."
    },
    {
      type: "교회소식",
      date: "2026.12.12",
      title: "2027년 상반기 새가족 환영반 모집 안내",
      summary: "매주 주일 2부 예배 후 12시 20분, 새가족실(2층)에서 4주 과정으로 진행됩니다."
    }
  ],
  gallery: [
    { title: "주일 온세대 예배", desc: "매주 주일 오전 9시 · 11시 본당", img: "https://images.unsplash.com/photo-1519491050282-cf00c82424b4?auto=format&fit=crop&w=900&q=80" },
    { title: "속회 및 성경공부", desc: "말씀과 삶을 나누는 소그룹 모임", img: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=900&q=80" },
    { title: "다음세대 교회학교", desc: "유치부 · 아동부 · 중고등부 예배", img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80" },
    { title: "지역사회 나눔과 선교", desc: "독거 어르신 반찬 나눔 · 국내외 선교", img: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=900&q=80" }
  ]
};

function loadChurchData() {
  try {
    const saved = localStorage.getItem(CHURCH_STORAGE_KEY);
    if (!saved) return structuredClone(DEFAULT_CHURCH_DATA);
    const parsed = JSON.parse(saved);
    return {
      basic: { ...DEFAULT_CHURCH_DATA.basic, ...(parsed.basic || {}) },
      pastor: { ...DEFAULT_CHURCH_DATA.pastor, ...(parsed.pastor || {}) },
      worship: Array.isArray(parsed.worship) ? parsed.worship : structuredClone(DEFAULT_CHURCH_DATA.worship),
      accounts: Array.isArray(parsed.accounts) ? parsed.accounts : structuredClone(DEFAULT_CHURCH_DATA.accounts),
      sermons: Array.isArray(parsed.sermons) ? parsed.sermons : structuredClone(DEFAULT_CHURCH_DATA.sermons),
      news: Array.isArray(parsed.news) ? parsed.news : structuredClone(DEFAULT_CHURCH_DATA.news),
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : structuredClone(DEFAULT_CHURCH_DATA.gallery)
    };
  } catch {
    return structuredClone(DEFAULT_CHURCH_DATA);
  }
}

function saveChurchData(data) {
  localStorage.setItem(CHURCH_STORAGE_KEY, JSON.stringify(data));
}

function extractYoutubeId(input) {
  const s = String(input || "").trim();
  if (!s) return "";
  const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : s;
}
