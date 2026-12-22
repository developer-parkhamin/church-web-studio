// 본인 카카오톡 채널 URL을 생성 후 아래 주소만 교체하면 전체 버튼이 자동 반영됩니다.
const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_graceweb/chat";

const STYLE_DATA = {
  classic: {
    toneClass: "",
    styleName: "단정한 클래식",
    church: "소망나눔교회",
    denom: "대한예수교장로회(통합)",
    verse: "마태복음 5:14",
    headline: "말씀과 삶이 이어지는 조용하고 단단한 공동체",
    sub: "주일 1부 09:00 · 2부 11:00 · 수요예배 19:30",
    tag: "추천 · 전통/중형교회",
    title: "종이 주보처럼 차분한 오프화이트와 먹색 톤",
    desc: "과한 애니메이션을 배제하고 예배 시간표, 최신 설교 영상, 온라인 헌금 계좌 복사, 주보 확인까지 성도들이 자주 쓰는 4가지 동선을 가장 앞에 배치합니다.",
    points: [
      "소속 교단 표기와 교회 표어를 상단에 정갈하게 배치",
      "온라인 헌금 계좌 복사 + 입금자명 자동 생성 + 기부금영수증 신청 포함",
      "네이버 지도·카카오맵·전화걸기 바로 연결",
    ],
  },
  modern: {
    toneClass: "tone-modern",
    styleName: "모던 미니멀",
    church: "더그레이스교회",
    denom: "대한예수교장로회(합동)",
    verse: "고린도후서 5:17",
    headline: "일상 속에서 복음을 살아내는 도심 공동체",
    sub: "주일예배 11:00 · 청년예배 14:00",
    tag: "추천 · 도심/개척교회",
    title: "여백과 대비가 뚜렷한 미니멀 다크·모노 톤",
    desc: "2040 젊은 가정과 도심 개척교회에 맞춰, 설교 영상과 새가족 방문 안내가 첫 화면에서 바로 보이도록 군더더기 없이 정돈한 구성입니다.",
    points: [
      "유튜브 설교 플레이어와 예배 시간표를 첫 화면에 집중 배치",
      "모바일에서 2번 터치로 새가족 등록 및 헌금 안내 확인",
      "인스타그램·유튜브 채널 링크 일체형 구성",
    ],
  },
  warm: {
    toneClass: "tone-warm",
    styleName: "따뜻한 공동체",
    church: "새물결교회",
    denom: "기독교대한감리회",
    verse: "이사야 60:1",
    headline: "다음세대와 가정이 함께 자라는 따뜻한 교회",
    sub: "주일 온세대예배 11:00 · 주일학교·청년부",
    tag: "추천 · 가정·다음세대 중심 교회",
    title: "부드러운 베이지와 따뜻한 브라운 계열",
    desc: "주일학교·중고등부·청년부 등 부서별 사역 일정과 교회 소식을 한눈에 정리해, 가족 단위 새가족이 교회를 쉽게 이해할 수 있게 구성합니다.",
    points: [
      "부서별 예배 시간과 교육관 위치 명확히 구분",
      "주보 및 행사 공지 아카이브 섹션",
      "주차·셔틀버스·유아실 안내 포함",
    ],
  },
};

const switchBtns = document.querySelectorAll(".switch-btn");
const previewVisual = document.getElementById("previewVisual");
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

["kakaoChannelBtn", "floatingKakao", "footerKakao"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = KAKAO_CHANNEL_URL;
});

let activeStyle = "classic";

function renderStyle(key) {
  const d = STYLE_DATA[key];
  if (!d) return;
  activeStyle = key;

  previewVisual.className = `preview-visual ${d.toneClass}`.trim();
  document.getElementById("pvChurch").textContent = d.church;
  document.getElementById("pvDenom").textContent = d.denom;
  document.getElementById("pvVerse").textContent = d.verse;
  document.getElementById("pvHeadline").textContent = d.headline;
  document.getElementById("pvSub").textContent = d.sub;
  document.getElementById("pvTag").textContent = d.tag;
  document.getElementById("pvTitle").textContent = d.title;
  document.getElementById("pvDesc").textContent = d.desc;
  document.getElementById("pvPoints").innerHTML = d.points.map((p) => `<li>${p}</li>`).join("");

  switchBtns.forEach((btn) => {
    const isAct = btn.dataset.demo === key;
    btn.classList.toggle("active", isAct);
    btn.setAttribute("aria-selected", String(isAct));
  });
}

switchBtns.forEach((btn) => btn.addEventListener("click", () => renderStyle(btn.dataset.demo)));

document.getElementById("applyStyleBtn").addEventListener("click", () => {
  styleSelect.value = STYLE_DATA[activeStyle].styleName;
});

denominationSelect.addEventListener("change", () => {
  const isCustom = denominationSelect.value === "기타(직접입력)";
  customDenomRow.classList.toggle("hidden", !isCustom);
  customDenominationInput.required = isCustom;
});

function updateEstimate() {
  const opt = planSelect.options[planSelect.selectedIndex];
  let oneTime = Number(opt.dataset.price || 59);
  let monthly = 0;
  const parts = [`${opt.textContent.split(" (")[0]} (${oneTime}만 원)`];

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
addonChecks.forEach((c) => c.addEventListener("change", updateEstimate));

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
  const size = document.getElementById("churchSize").value;
  const region = document.getElementById("churchRegion").value.trim() || "(미입력)";
  const contactName = document.getElementById("contactName").value.trim();
  const contactPhone = document.getElementById("contactPhone").value.trim();
  const planText = planSelect.options[planSelect.selectedIndex].textContent;
  const styleText = styleSelect.value;
  const features = [...featureChecks].filter((c) => c.checked).map((c) => c.value);
  const addons = [...addonChecks].filter((c) => c.checked).map((c) => c.value);
  const links = document.getElementById("links").value.trim() || "(없음)";

  return [
    "[온결 웹 스튜디오 · 교회 홈페이지 제작 문의]",
    `- 교회명: ${churchName} (${denom})`,
    `- 규모 / 지역: ${size} / ${region}`,
    `- 담당자: ${contactName} (${contactPhone})`,
    `- 패키지 / 분위기: ${planText} / ${styleText}`,
    `- 포함 기능: ${features.length ? features.join(", ") : "기본 구성"}`,
    `- 선택 옵션: ${addons.length ? addons.join(", ") : "없음"}`,
    `- 예상 비용: ${estimatedPriceEl.textContent}`,
    `- 링크 / 요청사항: ${links}`,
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
  copySummaryBtn.textContent = copied ? "복사 완료" : "다시 복사";
});

copySummaryBtn.addEventListener("click", async () => {
  const copied = await copyText(orderSummaryText.textContent);
  copySummaryBtn.textContent = copied ? "복사 완료" : "복사 실패";
});

updateEstimate();
