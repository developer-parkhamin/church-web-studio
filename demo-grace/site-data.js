// 소망나눔교회 공개 정보 설정 (민감한 재정/개인정보는 절대 이곳에 저장하지 않습니다)
const CHURCH_STORAGE_KEY = "somang_church_public_cms_v3";

// [실전 Google Apps Script 웹 앱 연동 URL]
// apps-script/Code.gs 를 배포한 뒤 발급된 https://script.google.com/macros/s/.../exec 주소를
// 아래에 붙여넣으면:
//   - GET  → 공개 구글 시트(기본정보/예배/계좌/설교/4개 게시판)에서 실시간 로드
//   - POST → 비공개 재정·영수증·새가족 구글 시트로 안전하게 전송 (외부 열람 불가)
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxEUq-12fvwVIBCQTsnkaiILZ7Imf-A11xafK9yOjx1BNyX5Drbrkd6EtrKYg5ucPso1g/exec";

const GOOGLE_SHEET_CSV = {
  newsUrl: "",
  worshipUrl: ""
};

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
      id: "n1",
      type: "교회소식",
      date: "2026.12.20",
      author: "행정실",
      title: "2026 성탄감사 온세대 연합예배 및 성찬식 안내",
      summary: "12월 25일(금) 오전 11시 본당 2층에서 온세대가 함께 성탄감사예배를 드립니다.",
      detail: "12월 25일(금) 오전 11시 본당 2층에서 온세대가 함께 성탄감사예배와 성찬식을 드립니다.\n\n• 일시: 2026년 12월 25일(금) 오전 11:00\n• 장소: 본당 2층 (유아실 영상 중계)\n• 나눔: 예배 후 1층 친교실에서 따뜻한 떡국 나눔이 준비되어 있습니다.\n\n주차 혼잡이 예상되오니 가급적 대중교통 또는 카풀을 이용해 주시기 바랍니다."
    },
    {
      id: "n2",
      type: "교회소식",
      date: "2026.12.15",
      author: "새가족부",
      title: "2027년 상반기 새가족 환영반(4주 과정) 모집",
      summary: "매주 주일 2부 예배 후 12시 20분, 새가족실(2층)에서 진행됩니다.",
      detail: "소망나눔교회에 새로 오신 성도님들을 위한 4주 새가족 환영반을 개강합니다.\n\n• 기간: 2027년 1월 첫째 주부터 4주간\n• 시간: 주일 2부 예배 후 오후 12:20 ~ 13:00\n• 장소: 2층 새가족실 (점심 다과 제공)\n• 문의: 행정실 02-123-4567"
    },
    {
      id: "n3",
      type: "교회소식",
      date: "2026.12.10",
      author: "예배부",
      title: "송구영신예배 및 신년 특별새벽기도회 일정 안내",
      summary: "12월 31일(목) 밤 11시 본당에서 송구영신예배를 드립니다.",
      detail: "한 해를 감사로 마무리하고 새해를 말씀으로 여는 송구영신예배를 드립니다.\n\n• 송구영신예배: 12월 31일(목) 오후 11:00 본당 2층\n• 신년 특별새벽기도회: 1월 4일(월) ~ 1월 8일(금) 오전 05:30\n• 올해의 말씀 뽑기 및 가정 축복 안수기도가 함께 진행됩니다."
    },
    {
      id: "w1",
      type: "결혼",
      date: "2026.12.26",
      author: "교우동정",
      title: "청년부 박다윗 형제 · 김은혜 자매 결혼 예식",
      summary: "12월 26일(토) 오후 1시 30분 소망나눔교회 본당 2층",
      detail: "주님 안에서 한 가정을 이루는 박다윗 형제(박요셉 장로·이마리아 권사 장남)와 김은혜 자매의 결혼 예식이 아래와 같이 거행됩니다.\n\n• 일시: 2026년 12월 26일(토) 오후 1시 30분\n• 장소: 소망나눔교회 본당 2층\n• 주례: 이요한 담임목사\n\n성도님들의 따뜻한 축하와 기도를 부탁드립니다."
    },
    {
      id: "w2",
      type: "결혼",
      date: "2026.12.19",
      author: "교우동정",
      title: "5속 최바울 집사 자녀 최한나 양 결혼 감사 인사",
      summary: "많은 성도님들의 축복 속에 은혜롭게 예식을 마쳤습니다.",
      detail: "지난 토요일 최한나 양의 결혼 예식에 참석해 주시고 기도해 주신 모든 교우분들께 진심으로 감사드립니다.\n주일 2부 예배 후 1층 친교실에서 감사 떡을 나눕니다."
    },
    {
      id: "o1",
      type: "부고",
      date: "2026.12.19",
      author: "장례위원회",
      title: "3속 정마리아 권사 모친 소천 (위로·발인예배 안내)",
      summary: "빈소: 서울삼성병원 장례식장 5호실 / 발인 12월 21일 오전 7시",
      detail: "3속 정마리아 권사님의 모친(고 김순자 권사, 향년 86세)께서 하나님의 부르심을 받으셨습니다.\n\n• 빈소: 서울삼성병원 장례식장 5호실\n• 위로예배: 12월 19일(토) 오후 7:00 (교회 출발 오후 6:20)\n• 입관예배: 12월 20일(일) 오후 2:00\n• 발인예배: 12월 21일(월) 오전 7:00\n\n유가족에게 하나님의 크신 위로가 함께하시길 기도해 주세요."
    },
    {
      id: "o2",
      type: "부고",
      date: "2026.12.08",
      author: "장례위원회",
      title: "7속 한베드로 집사 부친 소천 및 장례 감사 인사",
      summary: "위로해 주시고 함께 기도해 주신 모든 성도님께 감사드립니다.",
      detail: "부친 장례 기간 동안 함께 울며 기도해 주시고 빈소를 찾아 위로해 주신 담임목사님과 장례위원회, 모든 성도님께 깊은 감사를 드립니다."
    },
    {
      id: "m1",
      type: "선교소식",
      date: "2026.12.18",
      author: "선교부",
      title: "[해외선교] 필리핀 세부 희망교회 겨울 성경학교 및 의료봉사 보고",
      summary: "현지 어린이 140명과 함께 성경학교와 무료 진료를 은혜롭게 마쳤습니다.",
      detail: "소망나눔교회가 협력 후원하는 필리핀 세부 희망교회에서 5박 6일간 단기선교 및 의료봉사를 마치고 돌아왔습니다.\n\n• 참여: 청년부·의료선교팀 총 16명\n• 사역: 어린이 성경학교(140명), 내과·치과 무료 진료(210명), 학용품 전달\n\n기도와 선교헌금으로 동역해 주신 모든 성도님께 감사드립니다."
    },
    {
      id: "m2",
      type: "선교소식",
      date: "2026.12.14",
      author: "국내선교팀",
      title: "[국내선교] 강원도 농어촌 미자립교회 3곳 겨울 난방유 지원 완료",
      summary: "농어촌 목회자 가정과 어르신 성도님들께 따뜻한 난방유를 전달했습니다.",
      detail: "올겨울 유난히 추운 강원도 산간 지역 미자립교회 3곳에 난방유와 생필품을 전달하고 함께 기도회를 가졌습니다.\n지속적인 기도와 관심 부탁드립니다."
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

// 간단한 CSV 파서 (구글 스프레드시트 공개 CSV 연동용)
function parseSimpleCsv(csvText) {
  const rows = [];
  let row = [], cell = "", inQuotes = false;
  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i], next = csvText[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') { cell += '"'; i++; }
      else if (ch === '"') { inQuotes = false; }
      else { cell += ch; }
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ",") { row.push(cell.trim()); cell = ""; }
      else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && next === "\n") i++;
        row.push(cell.trim());
        if (row.some((c) => c)) rows.push(row);
        row = []; cell = "";
      } else { cell += ch; }
    }
  }
  if (cell || row.length) { row.push(cell.trim()); if (row.some((c) => c)) rows.push(row); }
  return rows;
}

async function hydrateFromGoogleSheets(data) {
  if (APPS_SCRIPT_URL) {
    try {
      const res = await fetch(APPS_SCRIPT_URL);
      if (res.ok) {
        const json = await res.json();
        if (json && json.ok) {
          if (json.basic) data.basic = { ...data.basic, ...json.basic };
          if (json.pastor) data.pastor = { ...data.pastor, ...json.pastor };
          if (Array.isArray(json.worship) && json.worship.length) data.worship = json.worship;
          if (Array.isArray(json.accounts) && json.accounts.length) data.accounts = json.accounts;
          if (Array.isArray(json.sermons) && json.sermons.length) data.sermons = json.sermons;
          if (Array.isArray(json.news) && json.news.length) data.news = json.news;
          return data;
        }
      }
    } catch {}
  }

  if (GOOGLE_SHEET_CSV.newsUrl) {
    try {
      const res = await fetch(GOOGLE_SHEET_CSV.newsUrl);
      if (res.ok) {
        const rows = parseSimpleCsv(await res.text());
        if (rows.length > 1) {
          data.news = rows.slice(1).map((r, idx) => ({
            id: "gs_" + idx,
            type: r[0] || "교회소식",
            date: r[1] || "",
            title: r[2] || "",
            summary: r[3] || "",
            detail: r[4] || r[3] || "",
            author: r[5] || "행정실"
          })).filter((item) => item.title);
        }
      }
    } catch {}
  }
  return data;
}

async function submitToPrivateSheet(payload) {
  if (!APPS_SCRIPT_URL) {
    return { ok: true, demo: true };
  }
  try {
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    return { ok: true, demo: false };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}
