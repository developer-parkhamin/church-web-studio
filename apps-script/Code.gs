/**
 * 소망나눔교회 Google Apps Script 보안 백엔드 (무료 · 월 0원)
 *
 * [보안 구조]
 * 1) doGet(): 공개 정보 시트(PUBLIC_SHEET_ID)만 읽기 전용 JSON으로 반환
 * 2) doPost(): 비공개 재정·영수증·새가족 시트(PRIVATE_SHEET_ID)에 쓰기(appendRow)만 허용 (외부 읽기 불가!)
 *
 * [배포 방법 - 1분 완료]
 * 1. 공개 시트(또는 script.google.com)에서 [확장 프로그램 > Apps Script] 열기
 * 2. 이 코드 전체를 붙여넣고 저장(Ctrl+S)
 * 3. 우측 상단 [배포 > 새 배포 > 유형: 웹 앱]
 *    - 다음 사용자 권한으로 실행: 나 (parkhamin1227@gmail.com)
 *    - 액세스 권한이 있는 사용자: 모든 사용자
 * 4. 발급된 웹 앱 URL(https://script.google.com/macros/s/.../exec)을
 *    demo-grace/site-data.js 의 APPS_SCRIPT_URL 에 붙여넣으면 끝!
 */

const PUBLIC_SHEET_ID = "1qwhVWI-D2v75bPrCsPGgGO1yvlwbz2AzXMuujwpW6o8";
const PRIVATE_SHEET_ID = "1l1ZrlXfJn6OsreQ8YPs4_TIkES1ZfTsLUCR5KHMZnvo";

function doGet() {
  try {
    const ss = SpreadsheetApp.openById(PUBLIC_SHEET_ID);

    // 1. 기본정보 + 담임목사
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

    // 2. 예배시간
    const worship = ss.getSheetByName("예배시간").getDataRange().getValues().slice(1)
      .filter((r) => r[0])
      .map((r) => ({ name: String(r[0]), time: String(r[1] || ""), place: String(r[2] || "") }));

    // 3. 헌금계좌
    const accounts = ss.getSheetByName("헌금계좌").getDataRange().getValues().slice(1)
      .filter((r) => r[0])
      .map((r) => ({
        category: String(r[0]),
        bankKey: String(r[1] || "kb").trim().toLowerCase(),
        label: String(r[2] || ""),
        number: String(r[3] || ""),
        holder: String(r[4] || "")
      }));

    // 4. 설교영상
    const sermons = ss.getSheetByName("설교영상").getDataRange().getValues().slice(1)
      .filter((r) => r[0])
      .map((r) => ({
        title: String(r[0]),
        verse: String(r[1] || ""),
        date: String(r[2] || ""),
        youtubeId: String(r[3] || ""),
        thumb: String(r[4] || "")
      }));

    // 5. 게시판소식 (교회소식 / 결혼 / 부고 / 선교소식)
    const news = ss.getSheetByName("게시판소식").getDataRange().getValues().slice(1)
      .filter((r) => r[2])
      .map((r, idx) => ({
        id: "gs_" + idx,
        type: String(r[0] || "교회소식").trim(),
        date: String(r[1] || ""),
        title: String(r[2] || ""),
        summary: String(r[3] || ""),
        detail: String(r[4] || r[3] || ""),
        author: String(r[5] || "행정실")
      }));

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, basic, pastor, worship, accounts, sermons, news }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    const ss = SpreadsheetApp.openById(PRIVATE_SHEET_ID);
    const now = Utilities.formatDate(new Date(), "Asia/Seoul", "yyyy-MM-dd HH:mm:ss");

    if (body.kind === "offering") {
      const sheet = ss.getSheetByName("헌금_기부금영수증");
      sheet.appendRow([
        now,
        body.category || "",
        body.name || "",
        body.phone || "",
        body.amount || "",
        body.needReceipt ? "신청" : "미신청",
        body.birth || "",
        body.address || "",
        body.prayer || ""
      ]);
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, saved: "offering" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (body.kind === "newcomer") {
      const sheet = ss.getSheetByName("새가족_방문신청");
      sheet.appendRow([
        now,
        body.name || "",
        body.phone || "",
        body.note || "",
        "미확인"
      ]);
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, saved: "newcomer" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: "unknown kind" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
