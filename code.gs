function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('CERT.DEV v4.0 - 자격증별 맞춤형 기출형 연습 앱')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
