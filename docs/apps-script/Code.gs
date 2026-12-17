/**
 * Приём анкет сайта «Кадр в тарелке» -> Google Таблица, и выдача отзывов на сайт.
 * Установка: Расширения -> Apps Script, заменить весь код на этот, сохранить, затем
 * Развернуть -> Управление развёртываниями -> карандаш -> «Новая версия» -> Развернуть.
 *
 * Листы создаются сами:
 *   Отзывы, Вопросы, Частные мероприятия, Анкеты на фильмы,
 *   Предложения организаций, Заявки на работу, Сертификаты, Исправление контактов.
 *
 * ОТЗЫВЫ. Колонка «Показывать на сайте»: пусто = решает гость (галочка «разрешаю опубликовать»),
 *   «да» = показать в любом случае, «нет» = скрыть. Удалить отзыв с сайта: поставить «нет» или удалить строку.
 * ВОПРОСЫ. Вопрос появляется на сайте рядом с отзывами, только когда заполнена колонка «Ответ».
 *   Скрыть: колонка «Показывать на сайте» = «нет». Контакты и имена вопросов на сайт не передаются.
 */
var SHEET_ID = '';   /* если скрипт создан НЕ из таблицы, вставьте сюда ID таблицы (между /d/ и /edit) */

var SHEETS = {
  reviews:     { title: 'Отзывы',                  cols: ['ts', 'name', 'rating', 'message', 'publish', 'contact', 'show'] },
  questions:   { title: 'Вопросы',                 cols: ['ts', 'name', 'contact', 'message', 'answer', 'show'] },
  events:      { title: 'Частные мероприятия',     cols: ['ts', 'name', 'contact', 'p_date', 'p_from', 'p_to', 'p_guests', 'p_hall', 'p_decor', 'p_cake', 'message', 'status'] },
  booking:     { title: 'Анкеты на фильмы',        cols: ['ts', 'order', 'film', 'date', 'time', 'hall', 'table', 'guests', 'adults', 'children', 'children_birth', 'alone', 'total', 'fio', 'phone', 'email', 'birth', 'parent_fio', 'parent_phone', 'adjust_text', 'remind', 'status'] },
  partner:     { title: 'Предложения организаций', cols: ['ts', 'name', 'phone', 'position', 'message', 'status'] },
  job:         { title: 'Заявки на работу',        cols: ['ts', 'name', 'phone', 'position', 'message', 'status'] },
  certificate: { title: 'Сертификаты',             cols: ['ts', 'pack', 'from_name', 'to_name', 'phone', 'email', 'message', 'status'] },
  fix:         { title: 'Исправление контактов',   cols: ['ts', 'order', 'name', 'email', 'phone', 'status'] },
  other:       { title: 'Прочее',                  cols: ['ts', 'json'] }
};
var LABEL = {
  ts: 'Дата', name: 'Имя', contact: 'Контакт', message: 'Сообщение', rating: 'Оценка', publish: 'Гость разрешил публикацию',
  show: 'Показывать на сайте', answer: 'Ответ', status: 'Статус', order: 'Номер заказа', film: 'Фильм', date: 'Дата сеанса',
  time: 'Время', hall: 'Зал', table: 'Стол', guests: 'Гостей', adults: 'Взрослых', children: 'Детей', children_birth: 'Даты рождения детей',
  alone: 'Дети без взрослого', total: 'Сумма', fio: 'ФИО', phone: 'Телефон', email: 'Почта', birth: 'Дата рождения',
  parent_fio: 'Родитель', parent_phone: 'Телефон родителя', adjust_text: 'Корректировки блюд', remind: 'Напоминание',
  position: 'Должность / организация', p_date: 'Дата праздника', p_from: 'С', p_to: 'До', p_guests: 'Человек', p_hall: 'Зал',
  p_decor: 'Пожелания по украшению', p_cake: 'Торт / десерты', pack: 'Пакет', from_name: 'От кого', to_name: 'Кому',
  consent: 'Согласие', json: 'Данные'
};
var SKIP = { form: 1, page: 1, site: 1, kind: 1, website: 1 };

function route_(d) {
  var f = String(d.form || '');
  if (f === 'feedback') {
    var k = String(d.kind || '');
    return k === 'отзыв' ? 'reviews' : (k === 'частное мероприятие' ? 'events' : 'questions');
  }
  return SHEETS[f] ? f : 'other';
}
function ss_() { return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet(); }
function label_(k) { return LABEL[k] || k; }
function key_(l) { for (var k in LABEL) if (LABEL[k] === l) return k; return l; }

function sheet_(key) {
  var conf = SHEETS[key], ss = ss_(), sh = ss.getSheetByName(conf.title);
  if (!sh) {
    sh = ss.insertSheet(conf.title);
    sh.getRange(1, 1, 1, conf.cols.length).setValues([conf.cols.map(label_)]).setFontWeight('bold');
    sh.setFrozenRows(1);
    if (conf.cols.indexOf('show') >= 0) {
      var c = conf.cols.indexOf('show') + 1;
      sh.getRange(2, c, 1000, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['да', 'нет'], true).setAllowInvalid(true).build());
    }
  }
  return sh;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents), key = route_(data), sh = sheet_(key);
    data.ts = new Date(data.ts || Date.now());
    var lastCol = sh.getLastColumn();
    var head = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
    Object.keys(data).forEach(function (k) {
      if (SKIP[k] || head.indexOf(label_(k)) >= 0) return;
      head.push(label_(k));
    });
    if (key === 'other') data = { ts: data.ts, json: JSON.stringify(data) };
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
    sh.appendRow(head.map(function (l) { var v = data[key_(l)]; return v === undefined || v === null ? '' : v; }));
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

/* публичные данные для сайта: ?action=reviews */
function rows_(key) {
  var sh = ss_().getSheetByName(SHEETS[key].title);
  if (!sh || sh.getLastRow() < 2) return [];
  var v = sh.getDataRange().getValues(), head = v[0].map(function (l) { return key_(String(l)); });
  return v.slice(1).map(function (r) { var o = {}; head.forEach(function (k, i) { o[k] = r[i]; }); return o; });
}
function day_(d) { return d instanceof Date ? Utilities.formatDate(d, 'Europe/Moscow', 'yyyy-MM-dd') : String(d || '').slice(0, 10); }
function yes_(v) { return String(v).trim().toLowerCase() === 'да'; }
function no_(v) { return String(v).trim().toLowerCase() === 'нет'; }

function doGet(e) {
  if (e && e.parameter && e.parameter.action === 'reviews') {
    var reviews = rows_('reviews').filter(function (r) {
      return String(r.message).trim() && !no_(r.show) && (yes_(r.show) || yes_(r.publish));
    }).map(function (r) { return { name: String(r.name || 'Гость'), rating: Number(r.rating) || 0, message: String(r.message), date: day_(r.ts) }; });
    var qa = rows_('questions').filter(function (r) {
      return String(r.answer).trim() && String(r.message).trim() && !no_(r.show);
    }).map(function (r) { return { q: String(r.message), a: String(r.answer), date: day_(r.ts) }; });
    return ContentService.createTextOutput(JSON.stringify({ reviews: reviews.reverse().slice(0, 50), qa: qa.reverse().slice(0, 50) })).setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput('kadr_v_tarelke form endpoint');
}
