// 쓰앵님 어디가 자료실 — 30초 미니 도구: 〈나의 공부 동물 유형 테스트〉
// 8문항 → 4축(계획/리듬/혼공/스타일) → 8동물 유형 + 맞춤 공부법,
// 결과 카드 · 공유/링크 복사/이미지 저장(Canvas 1080×1350) · ?src= 유입 추적(GoatCounter 이벤트).
// 이 파일이 안 불러와져도 자료 목록·PDF 받기·기존 GoatCounter 추적은 그대로 동작한다.
(function () {
  'use strict';

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function todayFile() { var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function load(key, fallback) { try { var s = localStorage.getItem(key); if (s) { var v = JSON.parse(s); if (v && typeof v === 'object') return v; } } catch (e) {} return fallback; }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  /* ---------- 1. 유입 경로(?src= / utm_source) & GoatCounter 이벤트 ---------- */
  // count.js 는 async 로 늦게 로드된다. 준비되면 보내고, 6초 안에 없으면 조용히 포기한다.
  function sendEvent(path, title) {
    var tries = 0;
    (function attempt() {
      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        try { window.goatcounter.count({ path: path, title: title || path, event: true }); } catch (e) {}
        return;
      }
      if (++tries < 20) setTimeout(attempt, 300);
    })();
  }

  var SRC_KEY = 'ssaem_src_v1';
  var SRC_ALIAS = { instagram: 'insta', ig: 'insta', naver: 'blog', naverblog: 'blog', blognaver: 'blog', youtube: 'yt', ytb: 'yt' };
  var src = '';
  try {
    var qs = new URLSearchParams(location.search);
    var raw = (qs.get('src') || qs.get('utm_source') || '').trim().toLowerCase();
    if (raw) {
      src = SRC_ALIAS[raw] || raw.replace(/[^a-z0-9_-]/g, '').slice(0, 20);
      if (src) {
        try { localStorage.setItem(SRC_KEY, src); } catch (e) {}
        var flag = 'ssaem_src_sent_' + src;
        var once = false;
        try { once = sessionStorage.getItem(flag) === '1'; if (!once) sessionStorage.setItem(flag, '1'); } catch (e) {}
        if (!once) sendEvent('src/' + src, '유입: ' + src);
      }
    }
    if (!src) { try { src = localStorage.getItem(SRC_KEY) || 'direct'; } catch (e) { src = 'direct'; } }
  } catch (e) { src = 'direct'; }

  window.SSAEM = { src: src || 'direct', track: sendEvent };

  /* ---------- 2. 맨 위 마감 임박 배너 ---------- */
  // 2027학년도 4년제 정시 원서 접수: 2027-01-04(월) ~ 2027-01-07(목) → 클릭 시 PDF 자료실 정시 체크리스트(#now)로 스크롤.
  // 접수 기간이 지나면 공부 동물 유형 테스트(#study-quiz)로 안내한다.
  var bar = $('#alertBar'), msg = $('#alertMsg'), goEl = $('#alertGo');
  if (bar && msg && goEl) {
    var d0 = new Date(); d0.setHours(0, 0, 0, 0);
    var dStart = new Date(2027, 0, 4), dEnd = new Date(2027, 0, 7);
    var toStart = Math.round((dStart - d0) / 86400000);
    var toEnd = Math.round((dEnd - d0) / 86400000);
    if (toStart > 0) {
      msg.innerHTML = '정시 원서 접수 <b>1/4(월)~1/7(목)</b> · <b>D-' + toStart + '</b>';
      goEl.textContent = '체크 →';
      bar.setAttribute('href', '#now');
    } else if (toEnd >= 0) {
      msg.innerHTML = '정시 원서 접수 <b>기간이에요</b> · 대학별 마감 확인';
      goEl.textContent = '체크 →';
      bar.setAttribute('href', '#now');
    } else {
      msg.innerHTML = '겨울방학 준비 시즌 · <b>30초 공부 동물 심리테스트</b>';
      goEl.textContent = '테스트 →';
      bar.setAttribute('href', '#study-quiz');
    }
    bar.setAttribute('aria-label', msg.textContent + ' — 이동');
  }

  /* ---------- 3. 토스트 · 복사 도우미 ---------- */
  var toastEl = document.createElement('div');
  toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite');
  document.body.appendChild(toastEl);
  var toastTimer;
  function toast(text) {
    toastEl.textContent = text; toastEl.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2600);
  }
  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy'); document.body.removeChild(ta); return ok;
    } catch (e) { return false; }
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  var SITE = 'https://studytalktalk2.github.io/';
  var QUIZ_URL = SITE + '?src=share#study-quiz';

  /* ---------- 4. 동물 일러스트(오리지널 SVG 200×200) ---------- */
  var ART = {
    owl: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#EDE9FF"/><path d="M54 66 Q56 34 80 46 Q72 58 68 72 Z" fill="#5D4FC7"/><path d="M146 66 Q144 34 120 46 Q128 58 132 72 Z" fill="#5D4FC7"/><ellipse cx="100" cy="112" rx="60" ry="64" fill="#7C6CE0"/><ellipse cx="100" cy="142" rx="34" ry="28" fill="#A99BF2"/><circle cx="76" cy="98" r="25" fill="#F5F2FF"/><circle cx="124" cy="98" r="25" fill="#F5F2FF"/><circle cx="76" cy="98" r="15" fill="#FFE45C"/><circle cx="124" cy="98" r="15" fill="#FFE45C"/><circle cx="76" cy="98" r="8" fill="#2B2545"/><circle cx="124" cy="98" r="8" fill="#2B2545"/><circle cx="72" cy="94" r="3" fill="#fff"/><circle cx="120" cy="94" r="3" fill="#fff"/><path d="M91 112 L109 112 L100 126 Z" fill="#FFA63D"/><ellipse cx="84" cy="176" rx="14" ry="7" fill="#5D4FC7"/><ellipse cx="116" cy="176" rx="14" ry="7" fill="#5D4FC7"/></svg>',
    squirrel: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#FFF1E2"/><path d="M148 170 Q198 150 184 92 Q172 46 140 60 Q158 92 142 128 Q136 144 122 152 Z" fill="#D9722B"/><ellipse cx="68" cy="64" rx="16" ry="20" fill="#E8833A"/><ellipse cx="132" cy="64" rx="16" ry="20" fill="#E8833A"/><ellipse cx="68" cy="66" rx="8" ry="11" fill="#FFC9A3"/><ellipse cx="132" cy="66" rx="8" ry="11" fill="#FFC9A3"/><circle cx="100" cy="108" r="56" fill="#E8833A"/><ellipse cx="100" cy="134" rx="30" ry="24" fill="#FFE7CE"/><circle cx="76" cy="102" r="9" fill="#3A2413"/><circle cx="124" cy="102" r="9" fill="#3A2413"/><circle cx="73" cy="99" r="3" fill="#fff"/><circle cx="121" cy="99" r="3" fill="#fff"/><circle cx="62" cy="122" r="8" fill="#FF9E80" opacity=".55"/><circle cx="138" cy="122" r="8" fill="#FF9E80" opacity=".55"/><ellipse cx="100" cy="124" rx="7" ry="5" fill="#3A2413"/><path d="M100 129 v6 M100 135 q-7 6 -13 1 M100 135 q7 6 13 1" fill="none" stroke="#3A2413" stroke-width="3" stroke-linecap="round"/><rect x="93" y="140" width="14" height="11" rx="4" fill="#fff" stroke="#3A2413" stroke-width="2.5"/><path d="M100 140 v11" stroke="#3A2413" stroke-width="2"/></svg>',
    cheetah: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#FFF6D9"/><ellipse cx="64" cy="58" rx="20" ry="22" fill="#F4B63F"/><ellipse cx="136" cy="58" rx="20" ry="22" fill="#F4B63F"/><ellipse cx="64" cy="60" rx="10" ry="12" fill="#FFDF9E"/><ellipse cx="136" cy="60" rx="10" ry="12" fill="#FFDF9E"/><ellipse cx="100" cy="110" rx="58" ry="54" fill="#F4B63F"/><ellipse cx="100" cy="138" rx="28" ry="21" fill="#FFF3D6"/><circle cx="76" cy="102" r="9" fill="#2B241E"/><circle cx="124" cy="102" r="9" fill="#2B241E"/><circle cx="73" cy="99" r="3" fill="#fff"/><circle cx="121" cy="99" r="3" fill="#fff"/><path d="M88 112 q-5 9 -8 16 M112 112 q5 9 8 16" fill="none" stroke="#2B241E" stroke-width="4" stroke-linecap="round"/><ellipse cx="100" cy="130" rx="8" ry="5.5" fill="#2B241E"/><path d="M100 136 v5 M100 141 q-6 5 -11 1 M100 141 q6 5 11 1" fill="none" stroke="#2B241E" stroke-width="3" stroke-linecap="round"/><g fill="#2B241E"><circle cx="86" cy="76" r="4"/><circle cx="100" cy="70" r="4"/><circle cx="114" cy="76" r="4"/><circle cx="58" cy="100" r="4"/><circle cx="142" cy="100" r="4"/><circle cx="56" cy="122" r="4"/><circle cx="144" cy="122" r="4"/><circle cx="100" cy="86" r="3.5"/></g></svg>',
    turtle: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#E3F6EC"/><ellipse cx="100" cy="132" rx="72" ry="56" fill="#2E8B65"/><g fill="none" stroke="#57C793" stroke-width="4" opacity=".9"><path d="M38 128 Q100 108 162 128"/><path d="M50 154 Q100 132 150 154"/><path d="M64 108 Q100 118 136 108"/><path d="M70 178 Q100 160 130 178"/></g><ellipse cx="52" cy="176" rx="14" ry="8" fill="#58C48A"/><ellipse cx="148" cy="176" rx="14" ry="8" fill="#58C48A"/><ellipse cx="100" cy="80" rx="46" ry="40" fill="#58C48A"/><ellipse cx="100" cy="96" rx="26" ry="20" fill="#A8E6C5"/><circle cx="82" cy="76" r="9" fill="#1F3A2B"/><circle cx="118" cy="76" r="9" fill="#1F3A2B"/><circle cx="79" cy="73" r="3" fill="#fff"/><circle cx="115" cy="73" r="3" fill="#fff"/><circle cx="68" cy="94" r="7" fill="#FF9E80" opacity=".5"/><circle cx="132" cy="94" r="7" fill="#FF9E80" opacity=".5"/><path d="M90 92 q10 10 20 0" fill="none" stroke="#1F3A2B" stroke-width="3.5" stroke-linecap="round"/></svg>',
    fox: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#FFE9DF"/><path d="M46 84 L56 24 L98 58 Z" fill="#F27141"/><path d="M154 84 L144 24 L102 58 Z" fill="#F27141"/><path d="M60 70 L64 44 L84 60 Z" fill="#FFC2A6"/><path d="M140 70 L136 44 L116 60 Z" fill="#FFC2A6"/><path d="M44 100 Q44 54 100 54 Q156 54 156 100 Q156 148 100 180 Q44 148 44 100 Z" fill="#F27141"/><ellipse cx="66" cy="128" rx="24" ry="20" fill="#FFF3E6"/><ellipse cx="134" cy="128" rx="24" ry="20" fill="#FFF3E6"/><ellipse cx="100" cy="140" rx="34" ry="26" fill="#FFF3E6"/><circle cx="76" cy="104" r="9" fill="#3B2A22"/><circle cx="124" cy="104" r="9" fill="#3B2A22"/><circle cx="73" cy="101" r="3" fill="#fff"/><circle cx="121" cy="101" r="3" fill="#fff"/><ellipse cx="100" cy="130" rx="9" ry="6.5" fill="#3B2A22"/><path d="M100 137 v6 M100 143 q-7 5 -12 0 M100 143 q7 5 12 0" fill="none" stroke="#3B2A22" stroke-width="3" stroke-linecap="round"/></svg>',
    dolphin: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#E1F3FC"/><path d="M100 46 Q112 18 132 34 Q120 46 114 58 Z" fill="#2B8CC4"/><path d="M36 112 Q38 58 100 50 Q164 44 170 96 Q173 124 150 148 Q110 182 64 168 Q36 154 36 112 Z" fill="#3FA9E0"/><path d="M150 148 Q110 182 64 168 Q40 156 36 124 Q76 148 118 138 Q140 132 150 148 Z" fill="#EAF7FE"/><circle cx="80" cy="98" r="10" fill="#173A55"/><circle cx="120" cy="98" r="10" fill="#173A55"/><circle cx="77" cy="94" r="3.5" fill="#fff"/><circle cx="117" cy="94" r="3.5" fill="#fff"/><ellipse cx="100" cy="138" rx="30" ry="13" fill="#7FCBF0"/><path d="M82 132 q18 12 36 0" fill="none" stroke="#173A55" stroke-width="3.5" stroke-linecap="round"/><circle cx="46" cy="52" r="7" fill="#9FD9F5"/><circle cx="164" cy="56" r="5" fill="#9FD9F5"/><circle cx="30" cy="84" r="4" fill="#9FD9F5"/></svg>',
    cat: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#FFEAF1"/><path d="M48 88 L56 28 L98 58 Z" fill="#F08BB1"/><path d="M152 88 L144 28 L102 58 Z" fill="#F08BB1"/><path d="M62 72 L67 46 L84 60 Z" fill="#FFC9DC"/><path d="M138 72 L133 46 L116 60 Z" fill="#FFC9DC"/><path d="M44 96 Q44 56 100 56 Q156 56 156 96 Q156 152 100 168 Q44 152 44 96 Z" fill="#F08BB1"/><ellipse cx="100" cy="138" rx="28" ry="20" fill="#FFF6F9"/><circle cx="76" cy="102" r="9" fill="#3A2330"/><circle cx="124" cy="102" r="9" fill="#3A2330"/><circle cx="73" cy="99" r="3" fill="#fff"/><circle cx="121" cy="99" r="3" fill="#fff"/><path d="M93 126 L107 126 L100 134 Z" fill="#D9537F"/><path d="M100 134 q-7 7 -13 2 M100 134 q7 7 13 2" fill="none" stroke="#3A2330" stroke-width="3" stroke-linecap="round"/><g fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".95"><path d="M60 124 L28 118 M60 134 L30 140 M140 124 L172 118 M140 134 L170 140"/></g></svg>',
    bear: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#F6EADF"/><circle cx="58" cy="56" r="24" fill="#A9754F"/><circle cx="142" cy="56" r="24" fill="#A9754F"/><circle cx="58" cy="56" r="13" fill="#D9A987"/><circle cx="142" cy="56" r="13" fill="#D9A987"/><circle cx="100" cy="110" r="58" fill="#A9754F"/><ellipse cx="100" cy="136" rx="32" ry="25" fill="#F2D3B5"/><circle cx="76" cy="96" r="8.5" fill="#3A2316"/><circle cx="124" cy="96" r="8.5" fill="#3A2316"/><circle cx="73" cy="93" r="3" fill="#fff"/><circle cx="121" cy="93" r="3" fill="#fff"/><circle cx="62" cy="118" r="9" fill="#C58F6B" opacity=".6"/><circle cx="138" cy="118" r="9" fill="#C58F6B" opacity=".6"/><ellipse cx="100" cy="128" rx="11" ry="8" fill="#4A2E1C"/><path d="M100 136 v6 M100 142 q-8 6 -14 1 M100 142 q8 6 14 1" fill="none" stroke="#4A2E1C" stroke-width="3.2" stroke-linecap="round"/></svg>'
  };

  /* ---------- 5. 데이터: 4축 · 8동물 · 8문항 · 유형 매핑 ---------- */
  // 축: 왼쪽(0)=+성향 / 오른쪽=반대 성향
  var AXES = [
    { left: '계획', right: '유연', kicker: '계획 성향' },
    { left: '밤 집중', right: '낮 집중', kicker: '공부 리듬' },
    { left: '혼공', right: '함께', kicker: '공부 방식' },
    { left: '핵심 스퍼트', right: '정석 쌓기', kicker: '공부 스타일' }
  ];

  var ANIMALS = {
    owl: {
      name: '부엉이', emoji: '🦉', color: '#6C63C9', soft: '#EDE9FF',
      nick: '새벽 집중 야행성 천재',
      one: '낮엔 영혼 없다가 밤 10시에 각성! 계획표보다 \'지금 이 문제\'에 꽂혀 끝까지 파고드는 야행성 몰입형.',
      tips: [
        '밤엔 최고 난도 문제(수학·과학)를 몰아 풀고, 낮엔 오답 정리·암기로 나눠요.',
        '시험 2주 전부터는 잠자는 시간을 30분씩 앞당겨 오전형 뇌로 바꿔요.',
        '자기 전 10분은 \'내일 첫 문제\'만 메모하고, 폰은 침대 밖에 둬요.'
      ],
      trap: '밤샘이 주 2회를 넘으면 다음 날 오전 수업이 통째로 날아가요.',
      mate: ['squirrel', '계획표로 밤 공부 리듬을 잡아줘요'],
      rival: ['turtle', '정석·낮·계획, 완전 반대!']
    },
    squirrel: {
      name: '다람쥐', emoji: '🐿️', color: '#E8833A', soft: '#FFF1E2',
      nick: '노트·정리 만렙 계획왕',
      one: '시험 2주 전이면 계획표부터 완성! 핵심만 콕 집어 정리 노트로 남기는 노트·정리 만렙.',
      tips: [
        '계획은 \'할 수 있는 양의 70%\'로 짜서 체크박스를 다 채워요.',
        '정리 노트는 \'틀린 문제+한 줄 이유\'만 A4 한 장으로 끝내요.',
        '낮 집중이 강점! 오전엔 수학·과학, 오후엔 암기·단어를 배치해요.'
      ],
      trap: '계획표를 예쁘게 꾸미느라 정작 공부 시작이 늦어져요.',
      mate: ['turtle', '꾸준함으로 페이스를 받쳐줘요'],
      rival: ['cat', '계획 없이 내 템포, 완전 반대!']
    },
    cheetah: {
      name: '치타', emoji: '🐆', color: '#D99A1F', soft: '#FFF6D9',
      nick: '시험 D-3 각성 벼락치기 장인',
      one: '평소엔 늘어지다 시험 3일 전, 낮부터 각성! 짧은 시간에 폭발하는 벼락치기 장인.',
      tips: [
        'D-3부터는 기출·빈출만 골라 반복하고, 나머지는 과감히 버려요.',
        '읽기만 하지 말고 \'외운 것 확인 → 바로 문제 풀기\' 순서로 가요.',
        '시험 후 3일 안에 다음 시험 \'D-14 미리 한 판\'으로 예방해요.'
      ],
      trap: 'D-3에 각성해도 범위가 너무 넓으면 아침까지 못 끝나요.',
      mate: ['squirrel', '벼락치기를 계획으로 바꿔줘요'],
      rival: ['bear', '장기전·정석, 완전 반대!']
    },
    turtle: {
      name: '거북이', emoji: '🐢', color: '#2E9E6E', soft: '#E3F6EC',
      nick: '꾸준함 끝판왕 정석러',
      one: '1쪽부터 차근차근, 매일 같은 양을 묵묵히! 느려도 끝까지 완주하는 정석러.',
      tips: [
        '매일 \'최소 성공 기준\'을 정해요. 예: 수학 3문제, 단어 20개.',
        '챕터 끝마다 대표 문제 3개로 이해했는지 꼭 확인해요.',
        '속도보다 같은 교재 3번 반복이 목표! 두 번째부터 빨라져요.'
      ],
      trap: '앞만 보다 시험 1주 전 남은 범위를 보고 패닉해요. 주 1회 진도 체크!',
      mate: ['fox', '기출 요령으로 속도를 붙여줘요'],
      rival: ['owl', '밤샘·몰입, 완전 반대!']
    },
    fox: {
      name: '여우', emoji: '🦊', color: '#E05A2B', soft: '#FFE9DF',
      nick: '기출·출제 의도 꿰뚫는 전략가',
      one: '조용한 밤, 교재를 다 풀기 전에 \'선생님이 뭘 낼지\'부터 뒤지는 기출 전략가.',
      tips: [
        '새 단원은 기출 3문제를 먼저 보고 \'뭘 배울지\' 확인하고 시작해요.',
        '오답엔 \'왜 틀렸나\'를 출제 의도와 연결해 한 줄로 적어요.',
        '요령이 통했는지 서술형·모의고사로 꼭 검증해요.'
      ],
      trap: '요령만 챘다가 서술형에서 발목 잡혀요. 기본 개념도 한 번은 정독!',
      mate: ['turtle', '꾸준함으로 뒤를 받쳐줘요'],
      rival: ['dolphin', '함께 토론하며 차근차근, 반대!']
    },
    dolphin: {
      name: '돌고래', emoji: '🐬', color: '#2C92D0', soft: '#E1F3FC',
      nick: '질문·토론으로 뚫는 소통형',
      one: '모르면 바로 묻고, 설명하다 보면 더 잘 알게 된다? 질문·토론으로 뚫는 소통형.',
      tips: [
        '10분만 고민하고 질문! \'어디까지 생각했는지\' 말하며 물어봐요.',
        '친구에게 배운 걸 1분 설명해 보기. 막히는 곳이 약점이에요.',
        '스터디 끝엔 꼭 \'혼자 집중 30분\'을 넣어 머리에 남겨요.'
      ],
      trap: '같이 공부하다 잡담으로 흘러가요. 타이머 25분 집중 → 5분 대화!',
      mate: ['cat', '혼자 집중하는 시간을 줘요'],
      rival: ['fox', '혼자 조용히 스퍼트, 완전 반대!']
    },
    cat: {
      name: '고양이', emoji: '🐱', color: '#DB6C98', soft: '#FFEAF1',
      nick: '내 템포 지키는 혼공 장인',
      one: '남들 눈치 안 보고 내 페이스대로! 혼자만의 공간에서 진짜 실력을 내는 혼공 장인.',
      tips: [
        '기분을 기다리지 말고 \'시작 루틴\'을 만들어요. 타이머 25분부터!',
        '혼공하며 넘긴 개념은 오답 해설·인강으로 꼭 메워요.',
        '주 1회 시간을 재서 시험처럼 푸는 \'혼자 모의고사\'로 점검해요.'
      ],
      trap: '내 템포가 너무 느긋해져 범위가 남아요. 주말에 밀린 진도 체크!',
      mate: ['dolphin', '궁금한 걸 같이 풀어줘요'],
      rival: ['squirrel', '촘촘한 계획표, 완전 반대!']
    },
    bear: {
      name: '곰', emoji: '🐻', color: '#9A6A45', soft: '#F6EADF',
      nick: '엉덩이 무거운 장기전 파이터',
      one: '한 번 앉으면 밤이 늦어도 엉덩이가 안 떨어져요. 정석으로 쌓아 후반에 강한 장기전 파이터.',
      tips: [
        '긴 공부는 \'50분 집중 + 10분 휴식\'으로 쪼개 이어 가요.',
        '\'오늘의 마지막 문제\'를 정해 두고 그 문제에서 끊어요.',
        '장기전일수록 복습 주기! 오답 노트를 매주 다시 풀어요.'
      ],
      trap: '한 번 페이스가 꺾이면 멈춰요. \'최소 10분\'만 해도 루틴은 유지!',
      mate: ['fox', '핵심만 짚어 빈틈을 채워줘요'],
      rival: ['cheetah', 'D-3 벼락치기, 완전 반대!']
    }
  };
  var ORDER = ['owl', 'squirrel', 'cheetah', 'turtle', 'fox', 'dolphin', 'cat', 'bear'];

  // 문항: axis(0~3) · w(1차 질문=2, 2차 질문=1) · opts [글, 값(1=왼쪽 성향, 0=오른쪽 성향)]
  var QUESTIONS = [
    { axis: 0, w: 2, q: '시험 2주 전, 내 책상 위는?', opts: [['날짜 칸을 채운 계획표가 벌써 붙어 있다', 1], ['일단 교재를 펴 놓고 그때그때 정한다', 0]] },
    { axis: 0, w: 1, q: '계획이 틀어진 날, 나는?', opts: [['오늘은 이렇구나 하고 다음 날 다시 시작한다', 0], ['남은 시간에 맞춰 계획표를 바로 고쳐 쓴다', 1]] },
    { axis: 1, w: 2, q: '머리가 가장 잘 돌아가는 때는?', opts: [['해가 떠 있는 낮 시간', 0], ['밤 10시 넘어 주변이 조용해질 때', 1]] },
    { axis: 1, w: 1, q: '주말 아침 9시의 나는?', opts: [['이제 겨우 잠들려는 중이다', 1], ['이미 일어나서 뭐라도 하고 있다', 0]] },
    { axis: 2, w: 2, q: '모르는 문제가 생기면?', opts: [['혼자 끙끙대다가 끝내 풀어낸다', 1], ['친구나 선생님께 바로 물어본다', 0]] },
    { axis: 2, w: 1, q: '공부가 제일 잘 되는 자리는?', opts: [['같이 공부하는 사람들이 있는 독서실·스터디카페', 0], ['아무도 없는 내 방, 혼자만의 집중 모드', 1]] },
    { axis: 3, w: 2, q: '시험 범위가 100쪽이라면?', opts: [['1쪽부터 차근차근 다 훑는다', 0], ['기출·중요 부분부터 골라 먼저 파고든다', 1]] },
    { axis: 3, w: 1, q: '새 단원을 시작할 때?', opts: [['출제 포인트·핵심 공식부터 보고 문제로 바로 간다', 1], ['개념 설명을 끝까지 읽고 예제부터 차례로 푼다', 0]] }
  ];

  // 4축 성향(1=왼쪽 성향) → 8동물. 16조합을 8동물에 2조합씩(각 1/16·합 1/8=12.5%) 나눠 갖도록 설계.
  function animalOf(b) {
    var P = b[0], R = b[1], S = b[2], T = b[3];
    if (P) { // 계획 성향
      if (T) return R ? 'fox' : 'squirrel';
      return R ? 'bear' : 'turtle';
    }
    // 유연 성향
    if (T) return R ? 'owl' : 'cheetah';
    return S ? 'cat' : 'dolphin';
  }
  var PCT = [15, 35, 65, 85]; // 축 점수 0~3 → 왼쪽 성향 %

  /* ---------- 6. 퀴즈 상태 · 화면 ---------- */
  var QKEY = 'ssaem_quiz_v1';
  var saved = load(QKEY, null);
  if (!saved || !ANIMALS[saved.id] || !saved.s || saved.s.length !== 4) saved = null;

  var answers = [null, null, null, null, null, null, null, null];
  var cur = 0;
  var busy = false;
  var lastResult = null;

  var startEl = $('#quiz-start'), playEl = $('#quiz-play'), resultEl = $('#quiz-result');
  if (!startEl || !playEl || !resultEl) return;

  // 시작 화면: 동물 미리보기 8칸
  var zoo = $('#quiz-zoo');
  if (zoo) {
    zoo.innerHTML = ORDER.map(function (id) {
      return '<span>' + ART[id] + '<b>' + esc(ANIMALS[id].name) + '</b></span>';
    }).join('');
  }

  var lastEl = $('#quiz-last'), lastNameEl = $('#quiz-last-name');
  function refreshLast() {
    if (!lastEl) return;
    if (saved) { lastEl.hidden = false; if (lastNameEl) lastNameEl.textContent = ANIMALS[saved.id].name + '형'; }
    else lastEl.hidden = true;
  }

  function showView(name) {
    startEl.hidden = name !== 'start';
    playEl.hidden = name !== 'play';
    resultEl.hidden = name !== 'result';
  }

  function startQuiz() {
    answers = [null, null, null, null, null, null, null, null];
    cur = 0; busy = false;
    showView('play');
    renderQuestion();
    sendEvent('quiz/start', '공부 동물 유형 테스트 시작');
  }

  var stepEl = $('#quiz-step'), barEl = $('#quiz-bar'), progEl = $('#quiz-progress');
  var kickerEl = $('#quiz-kicker'), qEl = $('#quiz-q'), optsEl = $('#quiz-opts'), prevEl = $('#quiz-prev');

  function renderQuestion() {
    var q = QUESTIONS[cur];
    if (stepEl) stepEl.textContent = (cur + 1) + ' / ' + QUESTIONS.length;
    if (barEl) barEl.style.width = Math.round((cur + 1) / QUESTIONS.length * 100) + '%';
    if (progEl) progEl.setAttribute('aria-valuenow', String(cur + 1));
    if (kickerEl) kickerEl.textContent = AXES[q.axis].kicker + ' 질문';
    if (qEl) qEl.textContent = q.q;
    if (prevEl) prevEl.disabled = cur === 0;
    var html = '';
    q.opts.forEach(function (o, i) {
      var on = answers[cur] === o[1];
      html += '<button type="button" class="q-opt' + (on ? ' on' : '') + '" data-v="' + o[1] + '"><span class="k">' + (i === 0 ? 'A' : 'B') + '</span><span>' + esc(o[0]) + '</span></button>';
    });
    if (optsEl) optsEl.innerHTML = html;
    // 부드러운 전환
    playEl.classList.remove('enter');
    void playEl.offsetWidth;
    playEl.classList.add('enter');
  }

  if (optsEl) {
    optsEl.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('.q-opt') : null;
      if (!btn || busy) return;
      var v = parseInt(btn.getAttribute('data-v'), 10);
      answers[cur] = v;
      $$('.q-opt', optsEl).forEach(function (b) { b.classList.toggle('on', b === btn); });
      busy = true;
      setTimeout(function () {
        busy = false;
        if (cur < QUESTIONS.length - 1) { cur++; renderQuestion(); }
        else finishQuiz();
      }, 230);
    });
  }
  if (prevEl) {
    prevEl.addEventListener('click', function () {
      if (busy || cur === 0) return;
      cur--; renderQuestion();
    });
  }

  function computeResult(ans) {
    var s = [0, 0, 0, 0];
    for (var i = 0; i < QUESTIONS.length; i++) {
      if (ans[i] === 1) s[QUESTIONS[i].axis] += QUESTIONS[i].w;
    }
    var bits = s.map(function (x) { return x >= 2 ? 1 : 0; });
    return { id: animalOf(bits), s: s, d: todayFile() };
  }

  function finishQuiz() {
    var res = computeResult(answers);
    res.d = todayFile();
    saved = res; lastResult = res;
    save(QKEY, res);
    refreshLast();
    renderResult(res);
    showView('result');
    sendEvent('quiz/result-' + res.id, '공부 동물 유형 결과: ' + ANIMALS[res.id].name + '형');
    try { resultEl.scrollIntoView({ block: 'nearest' }); } catch (e) {}
  }

  function renderResult(res) {
    var a = ANIMALS[res.id];
    var card = $('#animal-card');
    if (card) { card.style.setProperty('--animal-color', a.color); card.style.setProperty('--animal-soft', a.soft); }
    var dateEl = $('#ac-date');
    if (dateEl) dateEl.textContent = (res.d || todayFile()).replace(/-/g, '.') + ' 기준';
    var artEl = $('#ac-art'); if (artEl) artEl.innerHTML = ART[res.id];
    var set = function (id, txt) { var el = $('#' + id); if (el) el.textContent = txt; };
    set('ac-type', a.name + '형');
    set('ac-nick', a.nick);
    set('ac-one', a.one);

    var axesEl = $('#ac-axes');
    if (axesEl) {
      axesEl.innerHTML = AXES.map(function (ax, i) {
        var plus = PCT[res.s[i]], minus = 100 - plus;
        var plusWin = plus >= 50;
        return '<div class="ax">' +
          '<div class="ax-top">' +
          '<span class="' + (plusWin ? 'win' : '') + '">' + esc(ax.left) + ' ' + plus + '%</span>' +
          '<span class="' + (!plusWin ? 'win' : '') + '">' + esc(ax.right) + ' ' + minus + '%</span>' +
          '</div>' +
          '<div class="ax-bar"><i style="width:' + plus + '%"></i></div>' +
          '</div>';
      }).join('');
    }
    var tipsEl = $('#ac-tips');
    if (tipsEl) tipsEl.innerHTML = a.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    var trapEl = $('#ac-trap');
    if (trapEl) trapEl.innerHTML = '<b>⚠ 주의할 함정</b>' + esc(a.trap);
    var mate = ANIMALS[a.mate[0]], rival = ANIMALS[a.rival[0]];
    set('ac-mate', mate.emoji + ' ' + mate.name + '형');
    set('ac-mate-why', a.mate[1]);
    set('ac-rival', rival.emoji + ' ' + rival.name + '형');
    set('ac-rival-why', a.rival[1]);
  }

  /* ---------- 7. 공유 · 링크 복사 ---------- */
  function shareText(id) {
    return '나는 ' + ANIMALS[id].name + '형 나옴ㅋㅋ 너도 30초 만에 해 봐! 👉 ' + QUIZ_URL;
  }
  function doShare() {
    if (!lastResult) return;
    var text = shareText(lastResult.id);
    sendEvent('quiz/share', '공부 동물 유형 공유');
    if (navigator.share) {
      navigator.share({ title: '30초 심리테스트 · 내 공부 스타일은 무슨 동물 유형일까?', text: text }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(text).then(function (ok) { toast(ok ? '공유 문구를 복사했어요! 카톡에 붙여넣어 보내세요' : '공유 문구를 복사하지 못했어요'); });
      });
    } else {
      copyText(text).then(function (ok) { toast(ok ? '공유 문구를 복사했어요! 카톡에 붙여넣어 보내세요' : '공유 문구를 복사하지 못했어요'); });
    }
  }
  function doCopyLink() {
    sendEvent('quiz/copy', '공부 동물 유형 링크 복사');
    copyText(QUIZ_URL).then(function (ok) { toast(ok ? '링크를 복사했어요' : '복사가 안 돼요: ' + QUIZ_URL); });
  }

  /* ---------- 8. 결과 카드 이미지(Canvas 1080×1350 PNG) ---------- */
  var C = { bg: '#FBF6EC', navy: '#1E2A4A', yellow: '#FFE45C', ink: '#3B4563', muted: '#6B7184', line: '#E8E0CF', line2: '#D9D0BC', paper: '#FFFFFF', trapBg: '#FBE3DD', trapInk: '#A3341F', soft: '#F2ECDD', barBg: '#E9E1CF' };
  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath(); ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function wrapLines(ctx, text, maxW) {
    var lines = [], line = '';
    String(text || '').split(/\s+/).forEach(function (w) {
      if (!w) return;
      var test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width <= maxW) { line = test; return; }
      if (line) lines.push(line);
      if (ctx.measureText(w).width <= maxW) { line = w; return; }
      var curc = '';
      w.split('').forEach(function (ch) { if (curc && ctx.measureText(curc + ch).width > maxW) { lines.push(curc); curc = ch; } else curc += ch; });
      line = curc;
    });
    if (line) lines.push(line);
    return lines;
  }
  function loadSvgImage(svg) {
    return new Promise(function (resolve) {
      var done = false;
      function fin(v) { if (!done) { done = true; resolve(v); } }
      try {
        var img = new Image();
        img.onload = function () { fin(img); };
        img.onerror = function () { fin(null); };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        setTimeout(function () { fin(null); }, 1800);
      } catch (e) { fin(null); }
    });
  }

  function drawQuizCard(canvas, res, img) {
    var W = 1080, H = 1350;
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');
    var a = ANIMALS[res.id];
    var pad = 96, maxW = W - pad * 2;
    var fy = H - 132;
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = a.color; ctx.fillRect(0, 0, W, 26);
    ctx.strokeStyle = C.navy; ctx.lineWidth = 8;
    rr(ctx, 40, 44, W - 80, H - 88, 40); ctx.stroke();

    // 배지 + 날짜
    var y = 88;
    ctx.font = '700 30px NK, sans-serif';
    var badge = '30초 심리테스트 · 공부 동물 유형';
    var bw = ctx.measureText(badge).width + 56;
    rr(ctx, pad, y, bw, 58, 29); ctx.fillStyle = C.yellow; ctx.fill();
    ctx.fillStyle = C.navy; ctx.textBaseline = 'middle'; ctx.fillText(badge, pad + 28, y + 31);
    ctx.font = '700 27px NK, sans-serif'; ctx.fillStyle = C.muted; ctx.textAlign = 'right';
    ctx.fillText(String(res.d || todayFile()).replace(/-/g, '.') + ' 기준', W - pad, y + 31);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    y += 58;

    // 히어로: 일러스트 + 유형명 + 별명
    var artSize = 204;
    if (img) { try { ctx.drawImage(img, 76, y + 10, artSize, artSize); } catch (e) {} }
    var hx = 76 + artSize + 26;
    ctx.fillStyle = C.navy; ctx.font = '900 82px NK, sans-serif';
    ctx.fillText(a.name + '형', hx, y + 100);
    ctx.fillStyle = a.color; ctx.font = '900 36px NK, sans-serif';
    ctx.fillText(a.nick, hx, y + 158);
    y += artSize + 16;

    // 한 줄 팩폭
    ctx.font = '700 30px NK, sans-serif'; ctx.fillStyle = C.ink;
    var ol = wrapLines(ctx, a.one, maxW);
    ol.forEach(function (t) { ctx.fillText(t, pad, y + 30); y += 40; });
    y += 12;

    // 4축 게이지
    var rowH = 46, gap = 12;
    for (var i = 0; i < 4; i++) {
      var plus = PCT[res.s[i]], minus = 100 - plus, ax = AXES[i], winL = plus >= 50;
      ctx.textBaseline = 'middle';
      ctx.font = (winL ? '900 28px' : '700 24px') + ' NK, sans-serif';
      ctx.fillStyle = winL ? a.color : C.muted;
      ctx.fillText(ax.left + ' ' + plus + '%', pad, y + 16);
      ctx.font = (winL ? '700 24px' : '900 28px') + ' NK, sans-serif';
      ctx.fillStyle = winL ? C.muted : a.color;
      ctx.textAlign = 'right'; ctx.fillText(ax.right + ' ' + minus + '%', W - pad, y + 16); ctx.textAlign = 'left';
      rr(ctx, pad, y + 32, maxW, 16, 8); ctx.fillStyle = C.barBg; ctx.fill();
      rr(ctx, pad, y + 32, Math.max(16, maxW * plus / 100), 16, 8); ctx.fillStyle = a.color; ctx.fill();
      ctx.textBaseline = 'alphabetic';
      y += rowH + gap;
    }
    y += 8;

    // 공부법 TIP 3 박스
    ctx.font = '700 25px NK, sans-serif';
    var tipLines = a.tips.map(function (t) { return wrapLines(ctx, t, maxW - 116); });
    var tipsBody = 0;
    tipLines.forEach(function (ls) { tipsBody += ls.length * 33 + 8; });
    var tipsH = 50 + tipsBody + 12;
    rr(ctx, pad, y, maxW, tipsH, 24); ctx.fillStyle = C.paper; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = C.line; ctx.stroke();
    ctx.font = '900 31px NK, sans-serif'; ctx.fillStyle = C.navy;
    ctx.fillText('나와 찰떡 공부법', pad + 30, y + 42);
    var hw = ctx.measureText('나와 찰떡 공부법').width;
    ctx.font = '900 23px NK, sans-serif';
    var tw = ctx.measureText('TIP 3').width + 32;
    rr(ctx, pad + 30 + hw + 12, y + 14, tw, 35, 17); ctx.fillStyle = C.yellow; ctx.fill();
    ctx.fillStyle = C.navy; ctx.textBaseline = 'middle'; ctx.fillText('TIP 3', pad + 30 + hw + 28, y + 32); ctx.textBaseline = 'alphabetic';
    var ty = y + 50 + 28;
    tipLines.forEach(function (ls, idx) {
      ctx.beginPath(); ctx.arc(pad + 44, ty - 9, 15, 0, Math.PI * 2); ctx.fillStyle = a.color; ctx.fill();
      ctx.font = '900 21px NK, sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(idx + 1), pad + 44, ty - 8); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.font = '700 25px NK, sans-serif'; ctx.fillStyle = C.ink;
      ls.forEach(function (t) { ctx.fillText(t, pad + 74, ty); ty += 33; });
      ty += 8;
    });
    y += tipsH + 14;

    // 주의할 함정
    ctx.font = '700 25px NK, sans-serif';
    var tl = wrapLines(ctx, a.trap, maxW - 56);
    var trH = 40 + tl.length * 32 + 8;
    rr(ctx, pad, y, maxW, trH, 20); ctx.fillStyle = C.trapBg; ctx.fill();
    ctx.font = '900 23px NK, sans-serif'; ctx.fillStyle = C.trapInk;
    ctx.fillText('⚠ 주의할 함정', pad + 28, y + 32);
    ctx.font = '700 25px NK, sans-serif';
    var tyy = y + 32 + 32;
    tl.forEach(function (t) { ctx.fillText(t, pad + 28, tyy); tyy += 32; });
    y += trH + 12;

    // 메이트 / 반대 유형
    var boxW = (maxW - 16) / 2, boxH = 76;
    var mate = ANIMALS[a.mate[0]], rival = ANIMALS[a.rival[0]];
    function duo(x, label, an, isRival) {
      rr(ctx, x, y, boxW, boxH, 18); ctx.fillStyle = isRival ? C.trapBg : C.soft; ctx.fill();
      ctx.font = '700 21px NK, sans-serif'; ctx.fillStyle = isRival ? C.trapInk : C.muted;
      ctx.fillText(label, x + 20, y + 28);
      ctx.font = '900 29px NK, sans-serif'; ctx.fillStyle = C.navy;
      ctx.fillText(an.name + '형', x + 20, y + 63);
    }
    duo(pad, '찰떡 공부 메이트', mate, false);
    duo(pad + boxW + 16, '반대 유형 · 케미 폭발', rival, true);
    y += boxH;

    // 바닥 워터마크
    ctx.strokeStyle = C.line2; ctx.lineWidth = 3;
    ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.moveTo(pad, fy); ctx.lineTo(W - pad, fy); ctx.stroke(); ctx.setLineDash([]);
    ctx.font = '900 31px NK, sans-serif'; ctx.fillStyle = C.navy; ctx.textAlign = 'left';
    ctx.fillText('쓰앵님 어디가 자료실', pad, fy + 48);
    ctx.font = '700 25px NK, sans-serif'; ctx.fillStyle = C.muted; ctx.textAlign = 'right';
    ctx.fillText('studytalktalk2.github.io', W - pad, fy + 48);
    ctx.textAlign = 'left';
    return y;
  }

  function saveImage() {
    if (!lastResult) return;
    var res = lastResult, a = ANIMALS[res.id];
    var canvas = document.createElement('canvas');
    var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    var imgsP = loadSvgImage(ART[res.id]);
    Promise.all([
      fontsReady.then(function () {
        if (!document.fonts || !document.fonts.load) return null;
        return Promise.all([
          document.fonts.load('900 82px NK', '쓰앵님 어디가'),
          document.fonts.load('700 30px NK', '쓰앵님 어디가'),
          document.fonts.load('400 30px NK', '쓰앵님 어디가')
        ]).catch(function () { return null; });
      }),
      imgsP
    ]).then(function (arr) {
      drawQuizCard(canvas, res, arr[1]);
      return new Promise(function (resolve) { canvas.toBlob(function (b) { resolve(b); }, 'image/png'); });
    }).then(function (blob) {
      if (!blob) { toast('이미지를 만들지 못했어요. 화면을 캡처해 주세요'); return; }
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url; link.download = '쓰앵님어디가_공부동물_' + a.name + '_' + todayFile() + '.png';
      document.body.appendChild(link); link.click(); document.body.removeChild(link);
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      sendEvent('quiz/image', '공부 동물 유형 결과 이미지 저장: ' + a.name);
      toast('결과 카드를 이미지로 저장했어요');
    }).catch(function () {
      toast('이미지를 만들지 못했어요. 화면을 캡처해 주세요');
    });
  }

  /* ---------- 9. 버튼 연결 · 시작 ---------- */
  var beginBtn = $('#quiz-begin');
  if (beginBtn) beginBtn.addEventListener('click', startQuiz);
  var lastViewBtn = $('#quiz-last-view');
  if (lastViewBtn) {
    lastViewBtn.addEventListener('click', function () {
      if (!saved) return;
      lastResult = saved;
      renderResult(saved);
      showView('result');
    });
  }
  $$('#quiz-actions .abtn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var act = btn.getAttribute('data-act');
      if (act === 'share') doShare();
      else if (act === 'copy') doCopyLink();
      else if (act === 'image') saveImage();
      else if (act === 'reset') { startQuiz(); try { $('#quiz').scrollIntoView({ block: 'start' }); } catch (e) {} }
    });
  });

  refreshLast();
  showView('start');
  if (saved) { lastResult = saved; }

  // 테스트에서 쓸 수 있게 최소 핸들 노출(동작에는 영향 없음)
  window.SSAEM_QUIZ = { computeResult: computeResult, animalOf: animalOf, drawQuizCard: drawQuizCard, ART: ART, ANIMALS: ANIMALS, QUESTIONS: QUESTIONS, AXES: AXES, PCT: PCT };
})();
