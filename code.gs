function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('CERT.DEV v3.0 - 자격증별 맞춤형 AI 합격 도우미')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
