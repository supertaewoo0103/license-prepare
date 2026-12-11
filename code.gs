function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('CERT.DEV v2.1 - AI 자격증 합격 도우미')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
