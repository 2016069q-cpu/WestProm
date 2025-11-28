// Google Apps Script backend

function doPost(e){
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActive().getSheetByName("data");
  sheet.appendRow([
    new Date(),
    data.fullname,
    data.type,
    data.workers,
    Number(data.workers),
    false
  ]);
  return ContentService.createTextOutput("ok");
}

function doGet(e){
  if (e.parameter.mode === "read"){
    const sheet = SpreadsheetApp.getActive().getSheetByName("data");
    const rows = sheet.getDataRange().getValues().slice(1);
    const json = rows.map(r=>({
      date: r[0],
      fullname: r[1],
      type: r[2],
      workers: r[3],
      days: r[4],
      confirmed: r[5]
    }));
    return ContentService
      .createTextOutput(JSON.stringify(json))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
