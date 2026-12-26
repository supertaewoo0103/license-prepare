/**
 * CERT.DEV v4.0 - 자격증별 맞춤형 기출형 연습 앱 · Google Apps Script 웹 앱 진입점
 *
 * ── [HTML 파일 이름 대소문자 안내] ─────────────────────────────────────────────
 * 이 저장소의 HTML 파일 이름은 소문자 `index.html` 입니다.
 * Google Apps Script 편집기에서 HTML 파일을 새로 만들면 기본 이름이 대문자
 * `Index` (Index.html) 이고, Apps Script는 파일 이름의 대소문자를 구분합니다.
 *
 *  - Apps Script에서 이름을 그대로 `Index` 로 두고 올렸다면
 *      → HtmlService.createHtmlOutputFromFile('Index')      (아래 기본값, 그대로 사용)
 *  - Apps Script에서도 파일 이름을 `index` (index.html) 로 맞춰 올렸다면
 *      → HtmlService.createHtmlOutputFromFile('index')      (대문자를 소문자로 수정)
 *  - `Index` 와 `index` 두 파일이 동시에 있으면 다른 파일이 열릴 수 있으니
 *    실제로 사용하는 HTML 파일 하나만 남겨 두세요.
 * ─────────────────────────────────────────────────────────────────────────────
 */
function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('CERT.DEV v4.0 - 자격증별 맞춤형 기출형 연습 앱')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0');

  // 참고: iframe 임베드(다른 사이트에 삽입)가 꼭 필요한 경우에만 아래 주석을 해제하세요.
  // 기본값(DEFAULT)은 같은 origin의 Apps Script 페이지에서만 표시되어 더 안전합니다.
  // .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
