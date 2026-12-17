/**
 * Приём анкет сайта «Кадр в тарелке» -> Google Таблица.
 * Установка: откройте таблицу -> Расширения -> Apps Script, ЗАМЕНИТЕ весь код на этот, сохраните.
 * Затем Развернуть -> Управление развёртываниями -> карандаш -> Версия: «Новая версия» -> Развернуть
 * (выполнять от моего имени; доступ: все). Адрес /exec вписать в assets/js/config.js.
 * Скрипт должен быть создан из самой таблицы (Расширения -> Apps Script), иначе листы не найдутся.
 *
 * Каждая форма пишется на свой лист (booking, feedback, partners, certificate, fix).
 * Колонки создаются автоматически: новые поля формы добавляются справа.
 */
var FIRST = ['ts', 'form', 'order'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents);
    var name = String(data.form || 'other').replace(/[^a-zA-Z0-9_]/g, '') || 'other';
    var ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
    var sh = ss.getSheetByName(name) || ss.insertSheet(name);
    data.ts = new Date(data.ts || Date.now());
    var lastCol = sh.getLastColumn();
    var head = lastCol ? sh.getRange(1, 1, 1, lastCol).getValues()[0].map(String) : [];
    if (!head.length) head = FIRST.slice();
    Object.keys(data).forEach(function (k) { if (head.indexOf(k) < 0) head.push(k); });
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
    var row = head.map(function (c) { var v = data[c]; return v === undefined || v === null ? '' : v; });
    sh.appendRow(row);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return ContentService.createTextOutput('kadr_v_tarelke form endpoint'); }
