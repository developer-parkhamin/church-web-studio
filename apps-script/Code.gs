/**
 * 소망나눔교회 Google Apps Script 보안 백엔드 (Production v2)
 *
 * [보안 아키텍처 — 프론트엔드에 비밀번호/시크릿 0% 노출]
 * 1) 관리자 비밀번호는 코드나 HTML에 절대 적지 않고,
 *    Google Apps Script [프로젝트 설정 > 스크립트 속성]에 SHA-256 해시로만 저장합니다.
 *    - 최초 1회: 편집기에서 initAdminPassword() 실행(또는 스크립트 속성 ADMIN_PASS_HASH 설정)
 * 2) 브루트포스 방어: 5회 연속 로그인 실패 시 15분 자동 잠금 (CacheService)
 * 3) 세션 토큰: 256비트 랜덤 토큰 발급, 30분 후 자동 만료 (로그아웃 시 즉시 파기)
 * 4) 권한 분리:
 *    - doGet(): 공개 정보 시트(PUBLIC_SHEET_ID)만 읽기 전용 반환 (민감정보 절대 노출 불가)
 *    - doPost(action="offering" | "newcomer"): 비공개 재정 시트에 쓰기(appendRow)만 허용
 *    - doPost(action="admin_*"): 서버에서 유효한 세션 토큰 검증 통과 시에만 실행
 */

const PUBLIC_SHEET_ID = "1qwhVWI-D2v75bPrCsPGgGO1yvlwbz2AzXMuujwpW6o8";
const PRIVATE_SHEET_ID = "1l1ZrlXfJn6OsreQ8YPs4_TIkES1ZfTsLUCR5KHMZnvo";
const SESSION_TTL_SEC = 1800; // 30분
const MAX_LOGIN_FAILS = 5;
const LOCKOUT_SEC = 900; // 15분

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function sha256Hex(str) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, str, Utilities.Charset.UTF_8);
  return bytes.map((b) => ("0" + ((b < 0 ? b + 256 : b)).toString(16)).slice(-2)).join("");
}

function generateToken() {
  return sha256Hex(Utilities.getUuid() + ":" + Date.now() + ":" + Math.random());
}

/**
 * [최초 1회 실행용] Apps Script 편집기 상단 함수 선택에서 setAdminCredentials 실행
 * 실행 후 아래 비밀번호 문자열은 지우고 저장하세요.
 */
function setAdminCredentials() {
  const props = PropertiesService.getScriptProperties();
  const salt = Utilities.getUuid();
  // 배포 전 반드시 강력한 비밀번호(10자 이상 영문+숫자+특수문자)로 변경 후 실행하세요!
  const initialAdminPass = "Somang2026!@#";
  const initialFinancePin = "774920"; // 재정 내역 열람용 2차 PIN (선택)

  props.setProperties({
    ADMIN_SALT: salt,
    ADMIN_PASS_HASH: sha256Hex(salt + ":" + initialAdminPass),
    FINANCE_PIN_HASH: sha256Hex(salt + ":" + initialFinancePin)
  });
  Logger.log("관리자 보안 해시 저장 완료! 이제 코드에서 초기 비밀번호 문구를 삭제하고 저장하세요.");
}

function verifySession(token) {
  if (!token || typeof token !== "string") return false;
  const cache = CacheService.getScriptCache();
  return cache.get("sess_" + token) === "VALID";
}

function readPublicCmsData() {
  const ss = SpreadsheetApp.openById(PUBLIC_SHEET_ID);

  const basicRows = ss.getSheetByName("기본정보").getDataRange().getValues().slice(1);
  const kv = {};
  basicRows.forEach((r) => {
    if (r[0]) kv[String(r[0]).trim()] = String(r[1] ?? "");
  });

  const basic = {
    churchName: kv.churchName || "소망나눔교회",
    denomination: kv.denomination || "기독교대한감리회",
    motto: kv.motto || "",
    heroTitle: kv.heroTitle || "",
    heroDesc: kv.heroDesc || "",
    logoUrl: kv.logoUrl || "",
    phone: kv.phone || "",
    officeHours: kv.officeHours || "",
    address: kv.address || "",
    addressDetail: kv.addressDetail || "",
    parking: kv.parking || "",
    elevator: kv.elevator || ""
  };

  const pastor = {
    name: kv.pastorName || "",
    bio: kv.pastorBio || "",
    quote: kv.pastorQuote || "",
    greeting: kv.pastorGreeting || "",
    photoUrl: kv.pastorPhotoUrl || ""
  };

  const worship = ss.getSheetByName("예배시간").getDataRange().getValues().slice(1)
    .filter((r) => r[0])
    .map((r) => ({ name: String(r[0]), time: String(r[1] || ""), place: String(r[2] || "") }));

  const accounts = ss.getSheetByName("헌금계좌").getDataRange().getValues().slice(1)
    .filter((r) => r[0])
    .map((r) => ({
      category: String(r[0]),
      bankKey: String(r[1] || "kb").trim().toLowerCase(),
      label: String(r[2] || ""),
      number: String(r[3] || ""),
      holder: String(r[4] || "")
    }));

  const sermons = ss.getSheetByName("설교영상").getDataRange().getValues().slice(1)
    .filter((r) => r[0])
    .map((r) => ({
      title: String(r[0]),
      verse: String(r[1] || ""),
      date: String(r[2] || ""),
      youtubeId: String(r[3] || ""),
      thumb: String(r[4] || "")
    }));

  const news = ss.getSheetByName("게시판소식").getDataRange().getValues().slice(1)
    .filter((r) => r[2])
    .map((r, idx) => ({
      id: "gs_" + (idx + 1),
      type: String(r[0] || "교회소식").trim(),
      date: String(r[1] || ""),
      title: String(r[2] || ""),
      summary: String(r[3] || ""),
      detail: String(r[4] || r[3] || ""),
      author: String(r[5] || "행정실")
    }));

  return { ok: true, basic, pastor, worship, accounts, sermons, news };
}

function writePublicCmsData(payload) {
  const ss = SpreadsheetApp.openById(PUBLIC_SHEET_ID);
  const b = payload.basic || {};
  const p = payload.pastor || {};

  // 1. 기본정보
  const basicSheet = ss.getSheetByName("기본정보");
  const basicRows = [
    ["항목키", "설정값", "설명"],
    ["churchName", b.churchName || "", "교회명"],
    ["denomination", b.denomination || "", "소속 교단"],
    ["motto", b.motto || "", "연도 표어"],
    ["heroTitle", b.heroTitle || "", "메인 제목"],
    ["heroDesc", b.heroDesc || "", "메인 설명"],
    ["logoUrl", b.logoUrl || "", "로고 이미지 URL"],
    ["phone", b.phone || "", "대표 전화번호"],
    ["officeHours", b.officeHours || "", "행정실 운영시간"],
    ["address", b.address || "", "도로명 주소"],
    ["addressDetail", b.addressDetail || "", "상세 주소"],
    ["parking", b.parking || "", "주차 안내"],
    ["elevator", b.elevator || "", "승강기/편의 안내"],
    ["pastorName", p.name || "", "담임목사 성함"],
    ["pastorBio", p.bio || "", "담임목사 약력"],
    ["pastorQuote", p.quote || "", "대표 한 줄 말씀"],
    ["pastorGreeting", p.greeting || "", "담임목사 인사말"],
    ["pastorPhotoUrl", p.photoUrl || "", "담임목사 인물사진 URL"]
  ];
  basicSheet.clearContents();
  basicSheet.getRange(1, 1, basicRows.length, 3).setValues(basicRows);

  // 2. 예배시간
  const wSheet = ss.getSheetByName("예배시간");
  const wRows = [["예배명", "시간", "장소"]].concat(
    (payload.worship || []).map((w) => [w.name || "", w.time || "", w.place || ""])
  );
  wSheet.clearContents();
  wSheet.getRange(1, 1, wRows.length, 3).setValues(wRows);

  // 3. 헌금계좌
  const aSheet = ss.getSheetByName("헌금계좌");
  const aRows = [["헌금항목", "은행코드", "용도표기", "계좌번호", "예금주"]].concat(
    (payload.accounts || []).map((a) => [a.category || "", a.bankKey || "kb", a.label || "", a.number || "", a.holder || ""])
  );
  aSheet.clearContents();
  aSheet.getRange(1, 1, aRows.length, 5).setValues(aRows);

  // 4. 설교영상
  const sSheet = ss.getSheetByName("설교영상");
  const sRows = [["설교제목", "성경본문", "날짜", "유튜브ID", "썸네일URL"]].concat(
    (payload.sermons || []).map((s) => [s.title || "", s.verse || "", s.date || "", s.youtubeId || "", s.thumb || ""])
  );
  sSheet.clearContents();
  sSheet.getRange(1, 1, sRows.length, 5).setValues(sRows);

  // 5. 게시판소식
  const nSheet = ss.getSheetByName("게시판소식");
  const nRows = [["구분", "날짜", "제목", "요약", "상세내용", "작성부서"]].concat(
    (payload.news || []).map((n) => [n.type || "교회소식", n.date || "", n.title || "", n.summary || "", n.detail || "", n.author || "행정실"])
  );
  nSheet.clearContents();
  nSheet.getRange(1, 1, nRows.length, 6).setValues(nRows);

  return { ok: true, updatedAt: Utilities.formatDate(new Date(), "Asia/Seoul", "yyyy-MM-dd HH:mm:ss") };
}

function doGet() {
  try {
    return jsonOut(readPublicCmsData());
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const action = body.action || body.kind || "";
    const now = Utilities.formatDate(new Date(), "Asia/Seoul", "yyyy-MM-dd HH:mm:ss");

    // 1. 공개 폼 제출: 온라인 헌금 (쓰기 전용 → 비공개 시트)
    if (action === "offering") {
      const ss = SpreadsheetApp.openById(PRIVATE_SHEET_ID);
      ss.getSheetByName("헌금_기부금영수증").appendRow([
        now,
        String(body.category || "").slice(0, 30),
        String(body.name || "").slice(0, 40),
        String(body.phone || "").slice(0, 30),
        String(body.amount || "").slice(0, 30),
        body.needReceipt ? "신청" : "미신청",
        String(body.birth || "").slice(0, 12),
        String(body.address || "").slice(0, 150),
        String(body.prayer || "").slice(0, 500)
      ]);
      return jsonOut({ ok: true, saved: "offering" });
    }

    // 2. 공개 폼 제출: 새가족 방문 예약 (쓰기 전용 → 비공개 시트)
    if (action === "newcomer") {
      const ss = SpreadsheetApp.openById(PRIVATE_SHEET_ID);
      ss.getSheetByName("새가족_방문신청").appendRow([
        now,
        String(body.name || "").slice(0, 40),
        String(body.phone || "").slice(0, 30),
        String(body.visitDate || "") + " / " + String(body.worshipType || "") + " / " + String(body.note || "").slice(0, 400),
        "미확인"
      ]);
      return jsonOut({ ok: true, saved: "newcomer" });
    }

    // 3. 관리자 로그인 (서버측 SHA-256 검증 + 5회 실패 시 15분 잠금)
    if (action === "admin_login") {
      const cache = CacheService.getScriptCache();
      const lockUntil = cache.get("admin_locked");
      if (lockUntil) {
        return jsonOut({ ok: false, error: "로그인 시도 횟수를 초과했습니다. 15분 후 다시 시도해 주세요." });
      }

      const props = PropertiesService.getScriptProperties();
      const salt = props.getProperty("ADMIN_SALT");
      const expectedHash = props.getProperty("ADMIN_PASS_HASH");
      if (!salt || !expectedHash) {
        return jsonOut({ ok: false, error: "관리자 비밀번호가 아직 초기화되지 않았습니다. Apps Script에서 setAdminCredentials를 1회 실행해 주세요." });
      }

      const candidate = sha256Hex(salt + ":" + String(body.password || ""));
      if (candidate !== expectedHash) {
        const fails = Number(cache.get("admin_fails") || 0) + 1;
        cache.put("admin_fails", String(fails), LOCKOUT_SEC);
        if (fails >= MAX_LOGIN_FAILS) {
          cache.put("admin_locked", "1", LOCKOUT_SEC);
          return jsonOut({ ok: false, error: "비밀번호 5회 오류로 15분간 잠금되었습니다." });
        }
        return jsonOut({ ok: false, error: `비밀번호가 올바르지 않습니다. (${fails}/${MAX_LOGIN_FAILS})` });
      }

      cache.remove("admin_fails");
      const token = generateToken();
      cache.put("sess_" + token, "VALID", SESSION_TTL_SEC);
      return jsonOut({ ok: true, token: token, expiresInSec: SESSION_TTL_SEC });
    }

    // 4. 관리자 로그아웃 (세션 즉시 파기)
    if (action === "admin_logout") {
      if (body.token) CacheService.getScriptCache().remove("sess_" + body.token);
      return jsonOut({ ok: true });
    }

    // 5. 관리자 공개 CMS 저장 (유효한 세션 토큰 필수)
    if (action === "admin_save_cms") {
      if (!verifySession(body.token)) {
        return jsonOut({ ok: false, error: "인증이 만료되었습니다. 다시 로그인해 주세요." });
      }
      return jsonOut(writePublicCmsData(body.data || {}));
    }

    // 6. 재정·새가족 비공개 내역 열람 (세션 토큰 + 2차 재정 PIN 이중 검증 필수!)
    if (action === "admin_read_finance") {
      if (!verifySession(body.token)) {
        return jsonOut({ ok: false, error: "관리자 인증이 만료되었습니다." });
      }
      const props = PropertiesService.getScriptProperties();
      const salt = props.getProperty("ADMIN_SALT") || "";
      const expectedPin = props.getProperty("FINANCE_PIN_HASH") || "";
      if (!expectedPin || sha256Hex(salt + ":" + String(body.financePin || "")) !== expectedPin) {
        return jsonOut({ ok: false, error: "재정 2차 보안 PIN이 올바르지 않습니다." });
      }
      const ss = SpreadsheetApp.openById(PRIVATE_SHEET_ID);
      const offerings = ss.getSheetByName("헌금_기부금영수증").getDataRange().getValues();
      const newcomers = ss.getSheetByName("새가족_방문신청").getDataRange().getValues();
      return jsonOut({ ok: true, offerings: offerings, newcomers: newcomers });
    }

    return jsonOut({ ok: false, error: "허용되지 않은 요청입니다." });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}
