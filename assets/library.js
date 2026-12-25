// 쓰앵님 어디가 자료실: 분류 고르기, 이름으로 찾기, 마감까지 남은 날 표시.
// 이 파일이 안 불러와져도 자료 목록과 받기 버튼은 그대로 보인다.
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('#list .item'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var q = document.getElementById('q');
  var empty = document.getElementById('empty');
  var count = document.getElementById('count');
  var cat = 'all';

  var ready = items.filter(function (el) { return !el.classList.contains('soon'); });
  if (count) count.textContent = ready.length + '개';

  // 분류 단추에 자료 수를 붙인다(준비 중인 것은 세지 않는다).
  chips.forEach(function (chip) {
    var c = chip.getAttribute('data-cat');
    var n = ready.filter(function (el) { return c === 'all' || el.getAttribute('data-cat') === c; }).length;
    if (n) {
      var s = document.createElement('span');
      s.className = 'n';
      s.textContent = n;
      chip.appendChild(s);
    }
    chip.addEventListener('click', function () {
      cat = c;
      chips.forEach(function (x) {
        var on = x === chip;
        x.classList.toggle('on', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      apply();
    });
  });

  // 자료가 8개를 넘으면 찾기 칸을 보여 준다.
  if (q && ready.length >= 8) {
    q.hidden = false;
    q.addEventListener('input', apply);
  }

  // 올린 지 14일이 안 된 자료에 '새 자료' 표시.
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  ready.forEach(function (el) {
    var d = parseDay(el.getAttribute('data-date'));
    if (d && (today - d) / 86400000 <= 14) {
      var tags = el.querySelector('.tags');
      if (tags) {
        var s = document.createElement('span');
        s.className = 'tag new';
        s.textContent = '새 자료';
        tags.insertBefore(s, tags.firstChild);
      }
    }
  });

  // 마감까지 남은 날.
  Array.prototype.slice.call(document.querySelectorAll('.dday')).forEach(function (el) {
    var start = parseDay(el.getAttribute('data-start'));
    var end = parseDay(el.getAttribute('data-end'));
    var label = el.getAttribute('data-label') || '';
    if (!start || !end) return;
    var toStart = Math.round((start - today) / 86400000);
    var toEnd = Math.round((end - today) / 86400000);
    if (toStart > 0) el.textContent = label + ' 시작 D-' + toStart;
    else if (toEnd >= 0) el.textContent = label + ' 기간이에요';
    else el.textContent = '';
    if (!el.textContent) el.hidden = true;
  });

  function apply() {
    var word = q && !q.hidden ? q.value.trim().toLowerCase() : '';
    var shown = 0;
    items.forEach(function (el) {
      var okCat = cat === 'all' || el.getAttribute('data-cat') === cat;
      var okWord = !word || el.textContent.toLowerCase().indexOf(word) !== -1;
      el.hidden = !(okCat && okWord);
      if (!el.hidden) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
  }

  function parseDay(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
})();
