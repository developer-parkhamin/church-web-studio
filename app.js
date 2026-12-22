// 본인 카카오톡 채널 URL을 생성 후 아래 주소만 교체하면 전체 버튼이 자동 반영됩니다.
const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_graceweb/chat";

const DEMOS = {
  classic: {
    styleName: "따뜻한 클래식형",
    url: "https://somang-church.kr",
    denom: "대한예수교장로회(통합)",
    headline: "하나님의 사랑이 머무는 따뜻한 공동체",
    verse: '"너희는 세상의 빛이라" (마태복음 5:14)',
    heroImage: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80",
    tag: "추천 · 전통/중형교회",
    title: "따뜻하고 안정감 있는 아이보리 & 딥네이비",
    desc: "어르신 성도님도 스마트폰에서 편안하게 읽으실 수 있도록 넉넉한 글자 크기와 명확한 대비로 설계했습니다. 담임목사 인사말, 예배시간표, 최신 주일설교, 주보, 오시는 길이 한눈에 정돈됩니다.",
    highlights: [
      "교단 표기 및 교회 표어 중심의 신뢰감 있는 첫 화면",
      "유튜브 설교 영상 클릭 즉시 재생 (사이트 이탈 없음)",
      "네이버 지도·카카오맵·전화걸기 원터치 버튼",
    ],
  },
  modern: {
    styleName: "모던 에디토리얼형",
    url: "https://thegrace.kr",
    denom: "대한예수교장로회(합동)",
    headline: "일상 속에서 복음을 살아내는 교회",
    verse: '"그런즉 누구든지 그리스도 안에 있으면 새로운 피조물이라" (고후 5:17)',
    heroImage: "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1200&q=80",
    tag: "추천 · 도심/개척교회",
    title: "여백과 타이포가 돋보이는 모던 에디토리얼",
    desc: "복잡한 배너를 덜어내고 교회의 비전과 최신 주일설교에 시선이 모이도록 설계한 현대적 스타일입니다. 2040 젊은 가정과 도심 개척교회에 높은 만족도를 드립니다.",
    highlights: [
      "잡지처럼 정돈된 여백 중심의 세련된 그리드",
      "새가족 온라인 방문 예약 & 예배 안내 강조",
      "유튜브·인스타그램 채널 허브 통합 구성",
    ],
  },
  youth: {
    styleName: "비전·다음세대형",
    url: "https://newwave-vision.kr",
    denom: "기독교대한감리회",
    headline: "다음세대를 깨우고 세상을 축복하는 공동체",
    verse: '"일어나라 빛을 발하라" (이사야 60:1)',
    heroImage: "https://images.unsplash.com/photo-1519491050282-cf00c82424b4?auto=format&fit=crop&w=1200&q=80",
    tag: "추천 · 청년·다음세대 활발한 교회",
    title: "생동감 있는 사역 중심 비전 레이아웃",
    desc: "주일학교·중고등부·청년부 등 부서별 사역과 수련회·찬양집회 소식을 생생하게 전달하는 역동적인 구성입니다.",
    highlights: [
      "부서별 전용 카드 및 사역 사진 갤러리",
      "찬양·설교 유튜브 재생목록 자동 연동",
      "행사·소그룹 신청 링크 강조 배너",
    ],
  },
};

const tabButtons = document.querySelectorAll(".tab-pill");
const styleSelect = document.getElementById("styleSelect");
const planSelect = document.getElementById("planSelect");
const denominationSelect = document.getElementById("denomination");
const customDenomRow = document.getElementById("customDenomRow");
const customDenominationInput = document.getElementById("customDenomination");
const addonChecks = document.querySelectorAll(".addon-check");
const featureChecks = document.querySelectorAll(".feature-check");
const estimatedPriceEl = document.getElementById("estimatedPrice");
const estimateBreakdownEl = document.getElementById("estimateBreakdown");
const orderForm = document.getElementById("orderForm");
const orderResult = document.getElementById("orderResult");
const orderSummaryText = document.getElementById("orderSummaryText");
const copySummaryBtn = document.getElementById("copySummaryBtn");
const kakaoChannelBtn = document.getElementById("kakaoChannelBtn");
const floatingKakao = document.getElementById("floatingKakao");

if (kakaoChannelBtn) kakaoChannelBtn.href = KAKAO_CHANNEL_URL;
if (floatingKakao) floatingKakao.href = KAKAO_CHANNEL_URL;

let currentDemoKey = "classic";

function renderDemo(key) {
  const data = DEMOS[key];
  if (!data) return;
  currentDemoKey = key;

  document.getElementById("demoUrl").textContent = data.url;
  document.getElementById("demoDenom").textContent = data.denom;
  document.getElementById("demoHeadline").textContent = data.headline;
  document.getElementById("demoVerse").textContent = data.verse;
  document.getElementById("demoHeroImg").style.backgroundImage = `url("${data.heroImage}")`;
  document.getElementById("demoTag").textContent = data.tag;
  document.getElementById("demoTitle").textContent = data.title;
  document.getElementById("demoDesc").textContent = data.desc;
  document.getElementById("demoHighlights").innerHTML = data.highlights
    .map((item) => `<li>${item}</li>`)
    .join("");

  tabButtons.forEach((btn) => {
    const active = btn.dataset.demo === key;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => renderDemo(btn.dataset.demo));
});

document.getElementById("demoSelectBtn").addEventListener("click", () => {
  styleSelect.value = DEMOS[currentDemoKey].styleName;
});

denominationSelect.addEventListener("change", () => {
  const isCustom = denominationSelect.value === "기타(직접입력)";
  customDenomRow.classList.toggle("hidden", !isCustom);
  customDenominationInput.required = isCustom;
});

function updateEstimate() {
  const selectedOpt = planSelect.options[planSelect.selectedIndex];
  let oneTime = Number(selectedOpt.dataset.price || 59);
  let monthly = 0;
  const parts = [`${selectedOpt.textContent.split(" (")[0]} (${oneTime}만 원)`];

  addonChecks.forEach((chk) => {
    if (!chk.checked) return;
    const price = Number(chk.dataset.price || 0);
    if (chk.dataset.monthly === "true") {
      monthly += price;
      parts.push(`${chk.value} (월 ${price}만 원)`);
    } else {
      oneTime += price;
      parts.push(`${chk.value} (+${price}만 원)`);
    }
  });

  estimatedPriceEl.textContent =
    monthly > 0 ? `${oneTime}만 원 + 월 ${monthly}만 원` : `${oneTime}만 원`;
  estimateBreakdownEl.textContent = parts.join(" · ");
}

planSelect.addEventListener("change", updateEstimate);
addonChecks.forEach((chk) => chk.addEventListener("change", updateEstimate));

document.querySelectorAll(".select-plan").forEach((btn) => {
  btn.addEventListener("click", () => {
    planSelect.value = btn.dataset.plan;
    updateEstimate();
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
  });
});

function buildSummary() {
  const churchName = document.getElementById("churchName").value.trim();
  const denom =
    denominationSelect.value === "기타(직접입력)"
      ? customDenominationInput.value.trim() || "기타"
      : denominationSelect.value;
  const churchSize = document.getElementById("churchSize").value;
  const churchRegion = document.getElementById("churchRegion").value.trim() || "(미입력)";
  const contactName = document.getElementById("contactName").value.trim();
  const contactPhone = document.getElementById("contactPhone").value.trim();
  const planText = planSelect.options[planSelect.selectedIndex].textContent;
  const styleText = styleSelect.value;
  const features = [...featureChecks].filter((c) => c.checked).map((c) => c.value);
  const addons = [...addonChecks].filter((c) => c.checked).map((c) => c.value);
  const links = document.getElementById("links").value.trim() || "(없음)";

  return [
    "[은혜웹 스튜디오 · 교회 홈페이지 무료 시안/견적 신청]",
    `• 교회명: ${churchName} (${denom})`,
    `• 규모/지역: ${churchSize} / ${churchRegion}`,
    `• 담당자: ${contactName} (${contactPhone})`,
    `• 패키지/스타일: ${planText} / ${styleText}`,
    `• 필요 기능: ${features.length ? features.join(", ") : "기본 구성"}`,
    `• 추가 옵션: ${addons.length ? addons.join(", ") : "없음"}`,
    `• 예상 견적: ${estimatedPriceEl.textContent}`,
    `• 링크/요청사항: ${links}`,
  ].join("\n");
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

orderForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const summary = buildSummary();
  orderSummaryText.textContent = summary;
  orderResult.classList.remove("hidden");

  const copied = await copyText(summary);
  copySummaryBtn.textContent = copied ? "복사 완료! (카톡 채널에 붙여넣기)" : "다시 복사하기";
});

copySummaryBtn.addEventListener("click", async () => {
  const copied = await copyText(orderSummaryText.textContent);
  copySummaryBtn.textContent = copied ? "복사 완료!" : "복사 실패 - 직접 선택해 주세요";
});

updateEstimate();
