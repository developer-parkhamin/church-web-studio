// 본인 카카오톡 채널 URL을 생성 후 아래 주소만 교체하면 전체 버튼이 자동 반영됩니다.
// 예: "https://pf.kakao.com/_xAbCdE/chat"
const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_graceweb/chat";

const DEMOS = {
  classic: {
    themeClass: "theme-classic",
    styleName: "따뜻한 클래식형",
    tag: "추천 · 전통/중형교회",
    title: "따뜻하고 안정감 있는 아이보리 & 골드 톤",
    desc: "담임목사님 인사말, 예배 시간표, 주보 다운로드, 오시는 길이 한눈에 정돈되어 어르신 성도님도 편하게 볼 수 있는 큰 글씨 중심 디자인입니다.",
    highlights: [
      "큰 가독성 타이포그래피 & 편안한 명도 대비",
      "예배 시간표 + 네이버/카카오 지도 원클릭 길찾기",
      "최신 설교 영상 & 온라인 주보 바로가기",
    ],
    church: "소망나눔교회",
    verse: '"너희는 세상의 빛이라" (마 5:14)',
    headline: "하나님의 사랑이 머무는 따뜻한 공동체",
  },
  modern: {
    themeClass: "theme-modern",
    styleName: "모던 미니멀형",
    tag: "추천 · 도심/개척교회",
    title: "깔끔하고 세련된 매거진 감성 미니멀 톤",
    desc: "불필요한 장식을 덜어내고 교회의 비전과 최신 설교 영상에 집중하는 현대적인 레이아웃으로, 2040 새가족에게 높은 신뢰감을 줍니다.",
    highlights: [
      "유튜브 설교 영상 중심의 깔끔한 히어로 섹션",
      "여백이 살아있는 현대적인 그리드 구성",
      "새가족 온라인 방문 예약 폼 최적화",
    ],
    church: "더그레이스교회",
    verse: '"오직 은혜로, 새롭게" (고후 5:17)',
    headline: "일상 속에서 복음을 살아내는 교회",
  },
  youth: {
    themeClass: "theme-youth",
    styleName: "청년·비전형",
    tag: "추천 · 청년부/다음세대 중심 교회",
    title: "생동감 있는 블루·틸 그라데이션 비전 톤",
    desc: "소그룹·수련회·찬양집회 일정과 사역 사진을 생생하게 보여주는 역동적인 스타일로, 다음세대와 청년 사역이 활발한 교회에 잘 어울립니다.",
    highlights: [
      "부서별(청년부·중고등부·주일학교) 카드 구성",
      "인스타그램·유튜브 채널 통합 링크 허브",
      "행사·수련회 신청 링크 강조 배너",
    ],
    church: "새물결비전교회",
    verse: '"일어나라 빛을 발하라" (사 60:1)',
    headline: "다음세대를 깨우고 세상을 축복하는 공동체",
  },
};

const demoStage = document.getElementById("demoStage");
const tabButtons = document.querySelectorAll(".tab-btn");
const styleSelect = document.getElementById("styleSelect");
const planSelect = document.getElementById("planSelect");
const addonChecks = document.querySelectorAll(".addon-check");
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

  demoStage.className = `demo-stage ${data.themeClass}`;
  document.getElementById("demoTag").textContent = data.tag;
  document.getElementById("demoTitle").textContent = data.title;
  document.getElementById("demoDesc").textContent = data.desc;
  document.getElementById("previewChurch").textContent = data.church;
  document.getElementById("previewVerse").textContent = data.verse;
  document.getElementById("previewHeadline").textContent = data.headline;

  const listEl = document.getElementById("demoHighlights");
  listEl.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");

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
  const contactName = document.getElementById("contactName").value.trim();
  const contactPhone = document.getElementById("contactPhone").value.trim();
  const planText = planSelect.options[planSelect.selectedIndex].textContent;
  const styleText = styleSelect.value;
  const notes = document.getElementById("notes").value.trim() || "(없음)";
  const selectedAddons = [...addonChecks]
    .filter((c) => c.checked)
    .map((c) => c.value);

  return [
    "[은혜웹 스튜디오 · 교회 홈페이지 무료 시안/견적 신청]",
    `- 교회명: ${churchName}`,
    `- 담당자: ${contactName}`,
    `- 연락처: ${contactPhone}`,
    `- 선택 패키지: ${planText}`,
    `- 선호 스타일: ${styleText}`,
    `- 추가 옵션: ${selectedAddons.length ? selectedAddons.join(", ") : "없음"}`,
    `- 예상 견적: ${estimatedPriceEl.textContent}`,
    `- 요청사항/링크: ${notes}`,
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
