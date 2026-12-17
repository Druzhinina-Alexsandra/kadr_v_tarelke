/**
 * Приём анкет сайта «Кадр в тарелке» -> Google Таблица.
 * Развёртывание: Расширения -> Apps Script, вставить код, Развернуть -> Веб-приложение
 * (выполнять от моего имени; доступ: все). Адрес /exec вписать в assets/js/config.js.
 */
var HEADERS = {
  booking:     ['ts','order','hall','film','date','time','table','seats','guests','adults','children','unit_price','total','fio','phone','email','birth','adjust','adjust_text','remind','botterms','c_pd','c_rules','c_ads','page','site'],
  certificate: ['ts','pack','from_name','to_name','phone','email','message','consent','page','site'],
  feedback:    ['ts','kind','rating','name','contact','message','publish','consent','page','site'],
  fix:         ['ts','order','name','email','phone','consent','page','site'],
  partners:    ['ts','kind','name','phone','position','about','company','offer','consent','page','site'],
  other:       ['ts','json']
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents);
    var form = HEADERS[data.form] ? data.form : 'other';
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(form) || ss.insertSheet(form);
    var cols = HEADERS[form];
    if (sh.getLastRow() === 0) sh.appendRow(cols);
    var row = form === 'other'
      ? [new Date(), JSON.stringify(data)]
      : cols.map(function (c) { return c === 'ts' ? new Date(data.ts || Date.now()) : (data[c] === undefined ? '' : data[c]); });
    sh.appendRow(row);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return ContentService.createTextOutput('kadr_v_tarelke form endpoint'); }
