const firebaseConfig = {
  apiKey: "AIzaSyBrtXBFmtWdUBf9e__ihXbuzEmesZZzV-o",
  authDomain: "project-9010060494549576974.firebaseapp.com",
  projectId: "project-9010060494549576974",
  storageBucket: "project-9010060494549576974.firebasestorage.app",
  messagingSenderId: "449222114949",
  appId: "1:449222114949:web:88827ceac03ac9270873ec"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// 레이아웃: 세로 연속 스크롤 단일(가로 슬라이드 모드 폐기)
const IS_V = true;

// ─── DEFAULT CONFIG ───────────────────────────────────
const DEFAULT = {
  header: {
    tag:    '',
    title:  '호성❤️유진, 결혼합니다!',
    ogDesc: '2027. 01. 17. (일) 12:20 PM 부산 아시아드시티웨딩홀',
    ogImage: '',
    footer: '2027. 01. 17. HOSEONG❤️YUJIN',
    photo:  '',   // 표지 사진은 GitHub images/1.jpg 로 자동 적용
  },
  headerStyle: {
    tag:   { fontSize: '', color: '', fontFamily: '', textAlign: 'center' },
    names: { fontSize: '', color: '', fontFamily: '', textAlign: 'center' },
    ko:    { fontSize: '', color: '', fontFamily: '', textAlign: 'center' },
    date:  { fontSize: '', color: '', fontFamily: '', textAlign: 'center' },
    venue: { fontSize: '', color: '', fontFamily: '', textAlign: 'center' },
  },
  groom: { name: '김호성', engName: 'HOSEONG', phone: '010-2178-6146' },
  bride: { name: '전유진', engName: 'YUJIN', phone: '010-9632-4779' },
  wedding: {
    date: '2027. 01. 17. SUN',
    dateISO: '2027-01-17',
    time: '12:20 PM',
    venue: '부산 아시아드시티웨딩홀',
    venueAddr: '부산광역시 연제구 월드컵대로 344 아시아드주경기장 1층',
    venueDetail: '고흐홀',
    mapEmbedUrl: '<!-- * 카카오맵 - 지도퍼가기 -->\n<!-- 1. 지도 노드 -->\n<div id="daumRoughmapContainer1782649166544" class="root_daum_roughmap root_daum_roughmap_landing"></div>\n\n<!--\n\t2. 설치 스크립트\n\t* 지도 퍼가기 서비스를 2개 이상 넣을 경우, 설치 스크립트는 하나만 삽입합니다.\n-->\n<script charset="UTF-8" class="daum_roughmap_loader_script" src="https://ssl.daumcdn.net/dmaps/map_js_init/roughmapLoader.js"></script>\n\n<!-- 3. 실행 스크립트 -->\n<script charset="UTF-8">\n\tnew daum.roughmap.Lander({\n\t\t"timestamp" : "1782649166544",\n\t\t"key" : "pwup2k42gdu",\n\t\t"mapWidth" : "640",\n\t\t"mapHeight" : "360"\n\t}).render();\n</script>',
    kakaoLink: 'https://place.map.kakao.com/14723705',
    naverLink: 'https://naver.me/xzx8NrVJ',
    tmapLink: 'https://tmap.life/0cdffb1c',
    closing: '',
    directions: {
      car: "내비게이션에 **'부산아시아드주경기장'** 입력\n제2주차장이 홀과 근접한 주차장입니다",
      subway: '3호선 **종합운동장역** 9번 출구에서 도보 10분\n(웨딩홀 측 셔틀버스 운행 예정)',
      bus: '**10, 210** (아시아드주경기장 하차)\n**54, 57, 83-1, 131** (사직실내수영장 하차)',
      outer: '**비행기** 김해경전철 공항역 > 대저역(3호선 환승) > 종합운동장역\n**KTX** 1호선 부산역 > 연산역(3호선 환승) > 종합운동장역\n**시외버스(노포)** 1호선 노포역 > 연산역(3호선 환승) > 종합운동장역\n**시외버스(사상)** 2호선 사상역 > 덕천역(3호선 환승) > 종합운동장역',
    },
  },
  greeting: {
    title: '호성❤️유진, 결혼합니다!',
    message: '11번의 해가 바뀌는 동안\n서로의 곁을 지켜온 두 사람이\n지금처럼 서로를 아끼고 사랑하며\n평생을 함께 걸어가려 합니다.\n그 시작의 자리에 함께 해주시면 감사하겠습니다.',
    groom: { fatherName: '', motherName: '추성애', relation: '의 아들', fatherPhone: '', motherPhone: '010-2025-6146' },
    bride: { fatherName: '전우근', motherName: '주명숙', relation: '의 딸', fatherPhone: '010-2690-6791', motherPhone: '010-2836-6791' },
  },
  gallery: { images: [] },
  film:    { images: [] },
  intro:   { photo: '' },
  schedule: {
    meal: '예식 후 식사를 함께 합니다.',
    parking: '주차 정보를 입력해주세요.',
    shuttle: '셔틀버스 정보를 입력해주세요.',
  },
  accounts: [
    { group: '신랑 측', who: '신랑',   name: '김호성', bank: '카카오뱅크', number: '3333105728955' },
    { group: '신부 측', who: '신부',   name: '전유진', bank: '카카오뱅크', number: '3333212521614' },
    { group: '신랑 측', who: '어머니', name: '추성애', bank: '부산은행',   number: '085120128784' },
    { group: '신부 측', who: '아버지', name: '전우근', bank: '경남은행',   number: '576210218537' },
    { group: '신부 측', who: '어머니', name: '주명숙', bank: '부산은행',   number: '1122154155308' },
  ],
  photos: {
    desc: '저희의 스냅 작가님이 되어주세요 📸\n\n[이런 순간들을 담아주세요!]\n1. 행복한 신랑 & 신부 사진\n2. 신랑 & 신부 행진\n3. 가족 & 친구들과 함께한 순간\n4. 여러분들의 사진\n\n가장 멋진 컷을 남겨주신 분께\n🎁 감사의 선물을 드리겠습니다! 🎁\n\n당일날, 아래 공유 버튼을 통해 올려주세요!\n많은 참여 부탁드려요! 💖',
  },
  rsvp: { enabled: true, deadline: '2026년 12월 31일' },
  flowers: {
    enabled: true,
    url: '',
    text: '화환은 정중히 사양합니다.\n마음만 감사히 받겠습니다.',
  },
  couple: {
    groom: { photo: '', intro: '', mbti: '' },
    bride: { photo: '', intro: '', mbti: '' },
  },
  parents: {
    groom: { father: { name: '', photo: '' }, mother: { name: '', photo: '' } },
    bride:  { father: { name: '', photo: '' }, mother: { name: '', photo: '' } },
  },
  lovestory: {
    items: [{ date: '', title: '첫 만남', desc: '' }],
  },
  sections: [
    { id: 'header',    enabled: true,  order: 0 },
    { id: 'intro',     enabled: true,  order: 0.5 },
    { id: 'greeting',  enabled: false, order: 1 },
    { id: 'gallery',   enabled: true,  order: 2 },
    { id: 'couple',    enabled: false, order: 3 },
    { id: 'lovestory', enabled: false, order: 4 },
    { id: 'parents',   enabled: false, order: 5 },
    { id: 'album',     enabled: true,  order: 5.5 },
    { id: 'dday',      enabled: true,  order: 5.7 },
    { id: 'location',  enabled: true,  order: 6 },
    { id: 'accounts',  enabled: true,  order: 9 },
    { id: 'rsvp',      enabled: true,  order: 10 },
    { id: 'flowers',   enabled: false, order: 11 },
    { id: 'guestbook', enabled: true,  order: 12 },
    { id: 'photos',    enabled: true,  order: 13 },
  ],
};

const SECTION_NAV = {
  header:    null,
  intro:     '인트로',
  greeting:  null,
  couple:    '신랑신부',
  parents:   '부모님',
  lovestory: '스토리',
  gallery:   '오늘의 주인공',
  album:     '갤러리',
  dday:      'D-DAY',
  location:  '오시는길',
  accounts:  '마음전달',
  rsvp:      '참석여부',
  flowers:   null,
  guestbook: '방명록',
  photos:    '찰나의 순간',
};

// 가로 버전: 합쳐지는 섹션의 nav 타깃을 대표 페이지로 돌린다
// (마음전달·참석여부·방명록 → 한 페이지(accounts), D-DAY는 마지막 단독 마무리)
const NAV_TARGET = { rsvp: 'accounts', guestbook: 'accounts', photos: 'accounts' };

const GALLERY_THUMBS = 9; // 3×3

// ─── RENDERERS ────────────────────────────────────────

function renderHeader(c) {
  // 표지는 사진(images/1.jpg)만 표시한다. (헤더 텍스트 위지윅 편집기 폐지)
  const photo = c.header?.photo;
  const hint = `<div class="h-next-hint" aria-hidden="true">&gt;</div>`;

  if (photo) {
    return `
<section id="sec-header" class="has-photo">
  <div class="header-photo" style="background-image:url('${esc(photo)}')"></div>
  ${hint}
</section>`;
  }

  return `
<section id="sec-header">
  ${hint}
</section>`;
}

// 필름 흐름(옛날 사진) — 좌→우 / 우→좌 방향 스트립
// 빈 껍데기만 그리고, 프레임은 렌더가 끝난 뒤 initFilmLater() 가 채운다.
// (필름 사진까지 기다리느라 메인·인트로가 늦게 뜨던 문제를 끊기 위해 분리)
function filmStrip(dir) {
  return `<div class="film-strip film-${dir}" aria-hidden="true"><div class="film-track"></div></div>`;
}

// 인트로: 메인 다음 화면(사진 + 필름 흐름)
function renderIntro(c) {
  const photo = c.intro?.photo || c.header?.photo || '';
  return `
<section id="sec-intro" class="fadein h-intro has-film">
  <div class="intro-photo"${photo ? ` style="background-image:url('${esc(photo)}')"` : ''}></div>
  ${filmStrip('ltr')}
</section>`;
}

function renderGreeting(c) {
  const g  = c.greeting;
  return `
<section id="sec-greeting" class="fadein h-greeting has-film">
  <div class="sec">
    <div class="sec-title">${esc(g.title || '결혼합니다')}</div>
    <div class="sec-divider"></div>
    <p class="greeting-message">${esc(g.message || '').replace(/\n/g,'<br>')}</p>
  </div>
  ${filmStrip('ltr')}
</section>`;
}

function renderCouple(c) {
  const g = c.couple?.groom || {};
  const b = c.couple?.bride || {};
  function card(role, name, d) {
    const photo = d.photo
      ? `<img class="couple-photo" src="${esc(d.photo)}" alt="${esc(name)}">`
      : `<div class="couple-photo-placeholder">사진 준비 중</div>`;
    return `
    <div class="couple-card fadein">
      ${photo}
      <div class="couple-info">
        <div class="couple-role">${role}</div>
        <div class="couple-name">${esc(name)}</div>
        ${d.mbti ? `<div class="couple-mbti">${esc(d.mbti)}</div>` : ''}
        ${d.intro ? `<div class="couple-intro">${esc(d.intro)}</div>` : ''}
      </div>
    </div>`;
  }
  return `
<section id="sec-couple">
  <div class="sec">
    <div class="sec-label">The Couple</div>
    <div class="sec-title">신랑 · 신부</div>
    <div class="sec-divider"></div>
    <div class="couple-grid">
      ${card('신 랑', c.groom.name, g)}
      ${card('신 부', c.bride.name, b)}
    </div>
  </div>
</section>`;
}

function renderParents(c) {
  const gp = c.parents?.groom || {};
  const bp = c.parents?.bride || {};
  function side(title, data) {
    return `
    <div>
      <div class="parents-side-title">${title}</div>
      <div class="parents-cards">
        ${['father','mother'].map(k => {
          const p = data[k] || {};
          const name = p.name || (k === 'father' ? '아버지' : '어머니');
          const photo = p.photo
            ? `<img class="parents-photo" src="${esc(p.photo)}" alt="${esc(name)}">`
            : `<div class="parents-photo" style="background:var(--bg3);border-radius:50%;"></div>`;
          return `<div class="parents-card">${photo}<div class="parents-role">${k==='father'?'부':'모'}</div><div class="parents-name">${esc(name)}</div></div>`;
        }).join('')}
      </div>
    </div>`;
  }
  return `
<section id="sec-parents">
  <div class="sec">
    <div class="sec-label">Family</div>
    <div class="sec-title">부모님</div>
    <div class="sec-divider"></div>
    <div class="parents-grid">
      ${side('신랑 측', gp)}
      ${side('신부 측', bp)}
    </div>
  </div>
</section>`;
}

function renderLovestory(c) {
  const items = c.lovestory?.items || [];
  return `
<section id="sec-lovestory">
  <div class="sec">
    <div class="sec-label">Our Story</div>
    <div class="sec-title">스토리</div>
    <div class="sec-divider"></div>
    <div class="timeline">
      ${items.map(it => `
      <div class="timeline-item fadein">
        <div class="timeline-dot"></div>
        ${it.date ? `<div class="timeline-date">${esc(it.date)}</div>` : ''}
        <div class="timeline-title">${esc(it.title || '')}</div>
        ${it.desc ? `<div class="timeline-desc">${esc(it.desc)}</div>` : ''}
      </div>`).join('')}
    </div>
  </div>
</section>`;
}

function renderGallery(c) {
  const g  = c.greeting || {};
  const gp = g.groom || {};
  const bp = g.bride || {};
  const w  = c.wedding || {};
  const couple = `
    <div class="stars-grid">
      <div class="greeting-family">
        <div class="greeting-family-role">신랑</div>
        <div class="greeting-person-name">${esc(c.groom.name)}</div>
      </div>
      <div class="greeting-family">
        <div class="greeting-family-role">신부</div>
        <div class="greeting-person-name">${esc(c.bride.name)}</div>
      </div>
    </div>`;
  const dateLine = [w.date, w.time].filter(Boolean).map(esc).join(' ');
  const venueLine = [w.venue, w.venueDetail].filter(Boolean).map(esc).join(' ');
  const info = (dateLine || venueLine) ? `
    <div class="today-info">
      ${dateLine ? `<div class="today-info-when">${dateLine}</div>` : ''}
      ${venueLine ? `<div class="today-info-where">${venueLine}</div>` : ''}
    </div>` : '';
  return `
<section id="sec-gallery" class="fadein">
  <div class="sec">
    <div class="sec-label">Today</div>
    <div class="sec-title">오늘의 주인공</div>
    <div class="sec-divider"></div>
    ${couple}
    ${info}
  </div>
</section>`;
}

function renderAlbum(c) {
  const images = c.gallery?.images || [];
  const shown = images.slice(0, GALLERY_THUMBS);
  const content = images.length
    // 첫 줄(3장)은 화면에 바로 보이므로 lazy 를 걸지 않는다 — 늦게 뜨는 느낌의 원인
    ? shown.map((url,i) => `<div class="gallery-cell" data-idx="${i}"><img src="${esc(url)}" alt="사진 ${i+1}" decoding="async"${i < 3 ? ' fetchpriority="high"' : ' loading="lazy"'}></div>`).join('')
    : `<div class="gallery-empty">사진을 준비 중입니다</div>`;
  const moreBtn = images.length > shown.length
    ? `<button class="gallery-more" id="galleryMore">+ 더보기</button>`
    : '';
  return `
<section id="sec-album" class="fadein">
  <div class="sec">
    <div class="sec-label">Gallery</div>
    <div class="sec-title">갤러리</div>
    <div class="sec-divider"></div>
    <div class="gallery-grid h-gallery-grid" id="galleryGrid">${content}</div>
    ${moreBtn}
  </div>
</section>`;
}

function renderCalendar(dateISO) {
  const m = /(\d{4})-(\d{1,2})-(\d{1,2})/.exec(dateISO || '2027-01-17');
  if (!m) return '';
  const year = +m[1], month = +m[2], day = +m[3];
  const firstDow = new Date(year, month - 1, 1).getDay();   // 0=일
  const total = new Date(year, month, 0).getDate();
  const wk = ['일','월','화','수','목','금','토'];
  let cells = '';
  for (let i = 0; i < firstDow; i++) cells += `<span class="cal-cell cal-empty"></span>`;
  for (let d = 1; d <= total; d++) {
    if (d === day) cells += `<span class="cal-cell cal-wed"><span class="cal-mark"><span class="cal-d">${d}</span></span></span>`;
    else cells += `<span class="cal-cell">${d}</span>`;
  }
  return `
      <div class="dday-cal">
        <div class="cal-title">${year}. ${String(month).padStart(2,'0')}</div>
        <div class="cal-grid cal-head">${wk.map(w => `<span class="cal-cell cal-wk">${w}</span>`).join('')}</div>
        <div class="cal-grid">${cells}</div>
      </div>`;
}

function renderDday(c) {
  const w = c.wedding;
  const closing = w.closing || '';
  return `
<section id="sec-dday" class="fadein h-finale">
  <div class="sec">
    <div class="sec-label">Save our Date</div>
    <div class="sec-title">D-DAY</div>
    <div class="sec-divider"></div>
    <div class="dday-wrapper">
      ${renderCalendar(w.dateISO)}
      <div class="dday-clock">
        <div class="dday-unit"><span class="dday-num" id="ddayD">··</span><span class="dday-unit-lbl">DAYS</span></div>
        <div class="dday-unit"><span class="dday-num" id="ddayH">··</span><span class="dday-unit-lbl">HOURS</span></div>
        <div class="dday-unit"><span class="dday-num" id="ddayM">··</span><span class="dday-unit-lbl">MIN</span></div>
        <div class="dday-unit"><span class="dday-num" id="ddayS">··</span><span class="dday-unit-lbl">SEC</span></div>
      </div>
      <div class="dday-wedding-date">${esc(w.date)}　${esc(w.time)}</div>
    </div>
    ${closing ? `<p class="dday-closing">${esc(closing).replace(/\n/g,'<br>')}</p>` : ''}
  </div>
</section>`;
}

function renderSchedule(c) {
  const s = c.schedule || {};
  const items = [
    { icon: '🍽', label: '식 사', text: s.meal },
    { icon: '🅿', label: '주 차', text: s.parking },
    { icon: '🚌', label: '셔 틀', text: s.shuttle },
  ].filter(it => it.text);
  return `
<section id="sec-schedule" class="fadein">
  <div class="sec">
    <div class="sec-label">Schedule</div>
    <div class="sec-title">예식 안내</div>
    <div class="sec-divider"></div>
    <div class="schedule-list">
      ${items.map(it => `
      <div class="schedule-item">
        <div class="schedule-body">
          <div class="schedule-label">${it.label}</div>
          <div class="schedule-text">${esc(it.text)}</div>
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>`;
}

// 교통안내 서식: **굵게**, {{색상|글자}} 지원 후 줄바꿈
function fmtRich(s) {
  let t = esc(s);
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, (_m, col, txt) => `<span style="color:${col.trim()}">${txt}</span>`);
  return t.replace(/\n/g, '<br>');
}

function renderLocation(c) {
  const w = c.wedding;
  const mapContent = `<div id="mapEmbedSlot">${w.mapEmbedUrl ? '' : '<div class="location-map-placeholder">지도 준비 중</div>'}</div>`;
  const dir = w.directions || {};
  const hasDetail = ['car','subway','bus','outer'].some(k => (dir[k] || '').trim());
  const navBtns = [
    w.kakaoLink && `<a href="${esc(w.kakaoLink)}" class="location-btn loc-kakao" target="_blank" rel="noopener">카카오맵</a>`,
    w.naverLink && `<a href="${esc(w.naverLink)}" class="location-btn loc-naver" target="_blank" rel="noopener">네이버지도</a>`,
    w.tmapLink  && `<a href="${esc(w.tmapLink)}"  class="location-btn loc-tmap"  target="_blank" rel="noopener">T맵</a>`,
    hasDetail   && `<button type="button" class="location-btn loc-detail" id="transportOpenBtn">상세 안내</button>`,
  ].filter(Boolean);
  return `
<section id="sec-location" class="fadein">
  <div class="sec">
    <div class="sec-label">Location</div>
    <div class="sec-title">오시는 길</div>
    <div class="sec-divider"></div>
    <div class="location-map">${mapContent}</div>
    <div class="location-info">
      <div class="location-venue">${esc(w.venue)}${w.venueDetail ? ' ' + esc(w.venueDetail) : ''}</div>
      <div class="location-addr">${esc(w.venueAddr)}</div>
    </div>
    ${navBtns.length ? `<div class="location-btns">${navBtns.join('')}</div>` : ''}
  </div>
</section>`;
}

const SVG_PHONE = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
const SVG_SMS = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
const SVG_ACCOUNT = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`;
const SVG_CHEV = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;

function renderAccounts(c) {
  const accounts = c.accounts || [];
  const g = c.greeting || {}; const gp = g.groom || {}; const bp = g.bride || {};
  const sides = [
    { key: '신랑', title: '신랑 측', people: [
      ['신랑', c.groom?.name, c.groom?.phone],
      ['신랑 아버지', gp.fatherName, gp.fatherPhone],
      ['신랑 어머니', gp.motherName, gp.motherPhone],
    ]},
    { key: '신부', title: '신부 측', people: [
      ['신부', c.bride?.name, c.bride?.phone],
      ['신부 아버지', bp.fatherName, bp.fatherPhone],
      ['신부 어머니', bp.motherName, bp.motherPhone],
    ]},
  ];

  const html = sides.map(sd => {
    // 이 쪽(신랑/신부) 계좌들
    const accts = accounts.filter(a => (a.group || '').includes(sd.key) || (a.who || '').includes(sd.key));
    const used = new Set();
    const fullWho = a => {
      const w = a.who || '';
      return w.startsWith(sd.key) ? w : `${sd.key} ${w}`.trim();
    };

    // 사람별로 계좌 + 전화/문자 한 줄에 합치기(이름 한 번만)
    const rows = sd.people.map(([role, name, phone]) => {
      const ai = accts.findIndex((a, i) => !used.has(i) && fullWho(a) === role);
      const acc = ai >= 0 ? (used.add(ai), accts[ai]) : null;
      const hasPhone = phone && String(phone).trim();
      if (!acc && !hasPhone) return '';
      const d = hasPhone ? String(phone).replace(/[^0-9]/g, '') : '';
      const displayName = name || acc?.name || '';
      return rowHtml(role, displayName, acc, d, hasPhone);
    }).join('');

    // 사람과 매칭 안 된 계좌(직접 추가한 예금주 등)는 별도 줄로
    const extra = accts.map((a, i) => used.has(i) ? '' :
      rowHtml(fullWho(a), a.name, a, '', false)).join('');

    const body = rows + extra;
    if (!body.trim()) return '';
    return `
  <div class="account-group" data-group="${esc(sd.title)}">
    <button type="button" class="account-group-head" aria-expanded="false">
      <span class="account-group-title">${esc(sd.title)}</span>
      <span class="account-chevron" aria-hidden="true">${SVG_CHEV}</span>
    </button>
    <div class="account-body">${body}</div>
  </div>`;
  }).join('');

  return `
<section id="sec-accounts" class="fadein">
  <div class="sec">
    <div class="sec-label">Gift</div>
    <div class="sec-title">마음 전달</div>
    <div class="sec-divider"></div>
    <div class="accounts-list">${html}</div>
  </div>
</section>`;
}

// 마음 전달 한 줄: 이름 + (은행 계좌번호 → 누르면 복사) + [전화][문자]
function rowHtml(role, name, acc, digits, hasPhone) {
  const label = name ? `${esc(role)} <b>${esc(name)}</b>` : esc(role);
  const acctText = acc ? `${esc(acc.bank || '')} ${esc(acc.number || '')}`.trim() : '';
  const acctCopy = acc ? (acc.number || '') : '';
  return `
      <div class="mt-row">
        <div class="mt-info">
          <span class="mt-name">${label}</span>
          ${acc && acctText ? `<button type="button" class="mt-acct mt-copy" data-copy="${esc(acctCopy)}" aria-label="${esc(role)} 계좌번호 복사"><span class="mt-acct-text">${acctText}</span></button>` : ''}
        </div>
        <span class="mt-actions">
          ${hasPhone ? `<a class="mt-btn" href="tel:${digits}" aria-label="${esc(role)} 전화">${SVG_PHONE}</a>
          <a class="mt-btn" href="sms:${digits}" aria-label="${esc(role)} 문자">${SVG_SMS}</a>` : ''}
        </span>
      </div>`;
}

function renderFlowers(c) {
  const f = c.flowers || {};
  return `
<section id="sec-flowers" class="fadein">
  <div class="sec">
    <div class="sec-label">Flowers</div>
    <div class="sec-title">화환 안내</div>
    <div class="sec-divider"></div>
    <p class="flowers-text">${esc(f.text || '').replace(/\n/g,'<br>')}</p>
    ${f.url ? `<div class="flowers-link"><a href="${esc(f.url)}" target="_blank" rel="noopener" class="flowers-btn">화환 보내기</a></div>` : ''}
  </div>
</section>`;
}

// 참석여부 & 방명록 (한 섹션, 버튼 반반 · 참석=모달, 방명록=아래 가로흐름)
function renderRsvpGuestbook(c, withRsvp, withGuestbook) {
  const deadline = c.rsvp?.deadline || '';
  const btns = `
    <div class="rsvp-gb-btns">
      ${withRsvp ? `<button class="rsvp-open-btn half" id="rsvpOpenBtn">참석 여부</button>` : ''}
      ${withGuestbook ? `<button class="gb-open-btn half" id="gbOpenBtn">방명록 남기기</button>` : ''}
    </div>`;
  const gbList = withGuestbook ? `
    <div class="gb-hwrap" id="gbWrap" style="display:none">
      <div class="gb-hlist" id="gbList"></div>
      <div style="text-align:center"><button class="gb-more gb-more-h" id="gbMore" style="display:none">더 보기</button></div>
    </div>` : '';
  return `
<section id="sec-rsvp" class="fadein">
  <div class="sec">
    <div class="sec-label">RSVP</div>
    <div class="sec-title">참석 여부 &amp; 방명록</div>
    <div class="sec-divider"></div>
    ${btns}
    ${gbList}
  </div>
</section>`;
}

// 찰나의 순간: 하객이 사진을 올려 신랑신부에게 모아주는 섹션(공개 전시 없음)
function renderPhotos(c) {
  const open = c.photos?.open === true;   // 당일 오픈 토글(어드민)
  const desc = (c.photos?.desc || '신랑과 신부와 함께한 순간을 남겨주세요.');
  // 비공개여도 안내 문구는 그대로 두고 버튼만 잠근다.
  // (예전엔 설명까지 통째로 감춰서 섹션이 비어 보였다)
  return `
<section id="sec-photos" class="fadein">
  <div class="sec">
    <div class="sec-label">Moment</div>
    <div class="sec-title">찰나의 순간</div>
    <div class="sec-divider"></div>
    <p class="ph-hint">${esc(desc).replace(/\n/g,'<br>')}</p>
    <button class="ph-open-btn" id="phOpenBtn"${open ? '' : ' disabled'}>${open ? '사진 올리기' : '결혼식 당일에 만나요!'}</button>
  </div>
</section>`;
}

const RENDERERS = {
  header:    renderHeader,
  intro:     renderIntro,
  // greeting(인사말)·flowers(화환) 섹션은 폐지 — 인트로 사진이 인사말을 대신함
  couple:    renderCouple,
  parents:   renderParents,
  lovestory: renderLovestory,
  gallery:   renderGallery,
  album:     renderAlbum,
  photos:    renderPhotos,
  dday:      renderDday,
  location:  renderLocation,
  accounts:  renderAccounts,
};

// ─── UTILITIES ────────────────────────────────────────
function esc(s) {
  return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function showToast(msg, ms = 2400) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove('show'), ms);
}
function deepMerge(target, source) {
  const out = Object.assign({}, target);
  for (const k of Object.keys(source)) {
    if (source[k] && typeof source[k] === 'object' && !Array.isArray(source[k])) {
      out[k] = deepMerge(target[k] || {}, source[k]);
    } else {
      out[k] = source[k];
    }
  }
  return out;
}

// ─── GITHUB 이미지 자동 로딩 ───────────────────────────
// images 폴더 번호 규칙:
//   0.jpg            → 준비중(로딩) 사진
//   1.jpg            → 메인(표지) 사진
//   2.jpg            → 인트로 사진
//   w1.jpg,w2.jpg…   → 갤러리 사진
//   001.jpg,002.jpg… → 필름 사진
// 사진은 사이트와 같은 곳(GitHub Pages)에서 받는다. 예전엔 raw.githubusercontent 를 썼는데,
// 도메인이 달라 접속마다 DNS+TLS 를 새로 맺어야 하고 캐시도 5분뿐이라 재방문에도 다시 받았다.
// 1순위가 막히면 jsDelivr → raw 순으로 자동 재시도한다(retryImg / ensureBg).
const IMG_DIRS = [
  'images/',
  'https://cdn.jsdelivr.net/gh/hoseong911/270117@main/images/',
  'https://raw.githubusercontent.com/hoseong911/270117/main/images/',
];

// 이미지 캐시버스터: 같은 파일명(0/1/2.jpg 등)으로 사진을 교체해도 브라우저·CDN 캐시에
// 막히지 않고 즉시 반영되도록 버전을 붙인다. 사진을 새로 교체·커밋할 때 이 값을 1 올린다.
// (style-h.css의 0.jpg, style-v.css의 3.jpg, index.html의 preload,
//  admin.html의 IMG_VER 도 같은 값으로 맞춰줄 것)
const IMG_VER = '7';
const ghImg = (name, tier = 0) => IMG_DIRS[tier] + name + '?v=' + IMG_VER;

// ─── 사진 폴백: 1순위가 깨지면 다음 경로로 자동 재시도 ───
// images/숫자.jpg, images/w숫자.jpg 형태(우리 사진)만 폴백 대상으로 잡는다.
// 하객이 올린 사진(Firebase Storage)까지 걸리면 엉뚱한 404를 3번 때리게 된다.
function imgNameOf(url) {
  const m = String(url || '').match(/(?:^|\/)images\/(w?\d+\.jpg)(?:\?|$)/i);
  return m ? m[1] : null;
}
function retryImg(el) {
  const name = el.dataset.imgName || imgNameOf(el.getAttribute('src'));
  const tier = (+(el.dataset.imgTier || 0)) + 1;
  if (!name || tier >= IMG_DIRS.length) return;   // 경로를 다 써버리면 포기
  el.dataset.imgName = name;
  el.dataset.imgTier = tier;
  el.src = ghImg(name, tier);
}
// img 의 error 는 버블링하지 않으므로 캡처 단계에서 받는다.
document.addEventListener('error', e => {
  if (e.target instanceof HTMLImageElement) retryImg(e.target);
}, true);

// 배경사진(메인·인트로·로딩화면)은 onerror 가 없어서 직접 순서대로 시도한다.
// 뜨는 경로를 찾으면 그걸로 갈아끼운다 → 한 경로가 죽어도 결국 사진은 뜬다.
function ensureBg(el, name) {
  if (!el) return;
  let tier = 0;
  (function tryNext() {
    if (tier >= IMG_DIRS.length) return;
    const url = ghImg(name, tier++);
    const im = new Image();
    im.onload  = () => { el.style.backgroundImage = `url('${url}')`; };
    im.onerror = tryNext;
    im.src = url;
  })();
}

// 존재 확인은 HEAD 로 한다. 예전엔 new Image() 로 확인했는데 그건 "확인"이 아니라
// 사진을 끝까지 내려받는 동작이라, 첫 화면이 뜨기 전에 사진 전체(약 100MB)를 받고 있었다.
function imgExists(name) {
  return fetch(ghImg(name), { method: 'HEAD' }).then(r => r.ok).catch(() => false);
}

// nameOf(i)로 파일명을 만들며 1번부터 순서대로 탐색. 한 묶음(10장)이 전부 없으면 종료.
// 갤러리(w1.jpg,w2.jpg…)는 번호에 0을 채우지 않고, 필름(001.jpg…)은 3자리로 채운다.
async function probeSeries(nameOf) {
  const out = [];
  const BATCH = 10;
  for (let start = 1; start <= 90; start += BATCH) {
    const idxs = [];
    for (let i = start; i < start + BATCH; i++) idxs.push(i);
    const res = await Promise.all(idxs.map(async i => {
      const name = nameOf(i);
      return { i, name, ok: await imgExists(name) };
    }));
    const found = res.filter(r => r.ok);
    found.forEach(r => out.push(r.name));
    if (found.length === 0) break;   // 빈 묶음이면 더 없다고 보고 종료
  }
  return out;
}

const SERIES_NAME_OF = {
  gallery: i => `w${i}.jpg`,
  film:    i => String(i).padStart(3, '0') + '.jpg',
};

// 탐색 결과를 저장해두고 다음 방문에는 기다리지 않고 바로 쓴다.
// (사진을 추가해도 탐색은 매번 돌기 때문에 다음 방문에 반영된다)
const seriesKey = key => `img_series_${IMG_VER}_${key}`;
async function seriesNames(key, ms) {
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(seriesKey(key)) || 'null'); } catch (e) {}
  const probe = probeSeries(SERIES_NAME_OF[key]).then(names => {
    if (names.length) { try { localStorage.setItem(seriesKey(key), JSON.stringify(names)); } catch (e) {} }
    return names;
  });
  if (Array.isArray(cached) && cached.length) return cached;   // 캐시가 있으면 기다리지 않는다
  return Promise.race([probe, new Promise(r => setTimeout(() => r([]), ms))]);
}

// 메인·인트로·갤러리만 먼저 확정한다(필름은 렌더 후 initFilmLater 가 채운다).
// 핵심 원칙: 확인이 늦거나 실패해도 경로는 "무조건" 넣는다. 사진이 통째로 사라지는 것보다
// 주소를 넣어두고 폴백 체인으로 다시 받게 하는 편이 낫다.
async function applyGithubImages(config) {
  config.header = { ...(config.header || {}), photo: ghImg('1.jpg') };
  config.intro  = { ...(config.intro  || {}), photo: ghImg('2.jpg') };
  try {
    const gallery = await seriesNames('gallery', 3000);
    if (gallery.length) config.gallery = { images: gallery.map(n => ghImg(n)) };
  } catch (e) {
    console.warn('사진 목록 확인 실패:', e);
  }
  // 탐색이 늦어도 최소 한 장은 걸어둔다(폴백 체인이 살려낸다)
  if (!config.gallery?.images?.length) config.gallery = { images: [ghImg('w1.jpg')] };
}

// 필름(001.jpg~)은 인트로·인사말 하단 스트립 장식이라 첫 화면에 필요 없다.
// 렌더를 막지 않고 끝난 뒤 조용히 채워 넣는다.
async function initFilmLater() {
  const strips = document.querySelectorAll('.film-strip');
  if (!strips.length) return;
  const names = await seriesNames('film', 8000);
  if (!names.length) {
    strips.forEach(s => s.remove());
    document.querySelectorAll('.has-film').forEach(s => s.classList.remove('has-film'));
    return;
  }
  const frames = names
    .map(n => `<div class="film-frame"><img src="${ghImg(n)}" alt="" loading="lazy" decoding="async"></div>`)
    .join('');
  strips.forEach(s => {
    const track = s.querySelector('.film-track');
    if (track) track.innerHTML = frames + frames;   // 무한 루프용 두 벌
  });
}

// ─── 세로(연속 스크롤) ─────────────────────────────────
function initVScroll() {
  const hasCover = document.body.classList.contains('has-cover');
  const header = document.querySelector('.h-page[data-page="header"]');
  if (hasCover && header) {
    new IntersectionObserver(([e]) => {
      document.body.classList.toggle('nav-opaque', !e.isIntersecting);
      document.body.classList.toggle('h-cover-active', e.isIntersecting);
    }, { threshold: 0.4 }).observe(header);
  }
  // 상단 메뉴 active 표시(현재 보이는 섹션)
  const navItems = () => document.querySelectorAll('.nav-item');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const pid = e.target.dataset.page;
      navItems().forEach(b => {
        const t = b.dataset.target;
        b.classList.toggle('active', t === pid || NAV_TARGET[t] === pid);
      });
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.h-page').forEach(p => obs.observe(p));
  initKeyScroll();
}

// 컴퓨터 키보드로 페이지 넘기기: 아래 방향키, PageDown, 스페이스는 다음 페이지, 위 방향키, PageUp 은 이전 페이지.
// 덱(#hDeck)이 스크롤을 맡고 있어서 브라우저 기본 방향키 스크롤은 덱에 닿지 않거나 스냅에 막힌다.
// 화면보다 긴 페이지는 한 번에 건너뛰지 않고 화면의 85% 씩 내려가며 끝까지 보여준 뒤 다음 페이지로 간다.
function initKeyScroll() {
  const deck = document.getElementById('hDeck');
  if (!deck) return;
  let lastTarget = null, lastAt = 0;
  deck.addEventListener('scrollend', () => { lastTarget = null; });
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const keys = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1, Home: 'home', End: 'end' };
    let dir = keys[e.key];
    if (!dir) return;
    if (e.key === ' ' && e.shiftKey) dir = -1;
    const t = e.target;
    if (t.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    if (document.querySelector('#galleryModal.show, .wedding-modal.show, #menuDrawer.open')) return;
    e.preventDefault();

    const H = deck.clientHeight, max = deck.scrollHeight - H;
    // 부드러운 스크롤이 끝나기 전에 또 누르면 지금 위치가 아니라 가던 목표에서 이어서 계산한다
    // (scrollend 가 오면 목표를 비운다. scrollend 가 없는 브라우저는 1.5초 뒤 지난 목표로 본다)
    const from = (lastTarget !== null && Date.now() - lastAt < 1500) ? lastTarget : deck.scrollTop;
    const deckTop = deck.getBoundingClientRect().top - deck.scrollTop;
    const tops = [...deck.querySelectorAll('.h-page')]
      .map(p => { const r = p.getBoundingClientRect(); return { top: r.top - deckTop, bottom: r.bottom - deckTop }; });
    let to;
    if (dir === 'home') to = 0;
    else if (dir === 'end') to = max;
    else if (dir > 0) {
      const cur = tops.find(p => p.top <= from + 2 && p.bottom > from + 2);
      if (cur && cur.bottom > from + H + 2) to = Math.min(from + H * .85, cur.bottom - H);   // 긴 페이지 안에서 더 내려가기
      else to = (tops.find(p => p.top > from + 2) || { top: max }).top;
    } else {
      const cur = tops.find(p => p.top < from - 2 && p.bottom >= from);
      if (cur && from - cur.top > H + 2) to = from - H * .85;                                   // 위로 한 화면 넘게 남은 긴 페이지는 조금씩 올라가기
      else to = cur ? cur.top : ([...tops].reverse().find(p => p.top < from - 2) || { top: 0 }).top;
    }
    to = Math.max(0, Math.min(max, Math.round(to)));
    lastTarget = to; lastAt = Date.now();
    deck.scrollTo({ top: to, behavior: 'smooth' });
  });
}

// ─── INIT FUNCTIONS ───────────────────────────────────
function initNav(sections) {
  const inner   = document.getElementById('navInner');
  const menuBtn = document.getElementById('menuBtn');
  const drawer  = document.getElementById('menuDrawer');

  inner.innerHTML = sections
    .filter(s => s.enabled && SECTION_NAV[s.id])
    .sort((a,b) => (a.id === 'dday' ? 999 : a.order) - (b.id === 'dday' ? 999 : b.order))
    .map(s => `<button class="nav-item" data-target="${NAV_TARGET[s.id] || s.id}">${SECTION_NAV[s.id]}</button>`)
    .join('');

  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('open');
    drawer.classList.toggle('open');
  });

  inner.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      const el = document.querySelector(`.h-page[data-page="${target}"]`) || document.getElementById('sec-' + target);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      menuBtn.classList.remove('open');
      drawer.classList.remove('open');
    });
  });
}

function initFadeIn() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fadein').forEach(el => obs.observe(el));
}

function initDday(c) {
  const dateISO = c.wedding?.dateISO || '2027-01-17';
  const timeStr = c.wedding?.time || '오후 2시';
  // '12:20 PM', '오후 12시 20분', '14:30', '오전 11시' 모두 읽는다(전에는 분을 버리고 PM 을 몰라서 12:20 이 12:00 이 됐다)
  const nums = timeStr.match(/\d+/g) || ['14'];
  let hour = parseInt(nums[0], 10);
  const minute = nums[1] ? parseInt(nums[1], 10) : 0;
  const pm = /오후|pm/i.test(timeStr), am = /오전|am/i.test(timeStr);
  if (pm && hour < 12) hour += 12;
  if (am && hour === 12) hour = 0;
  const target = new Date(`${dateISO}T${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')}:00+09:00`).getTime();
  function update() {
    const diff = target - Date.now();
    const dEl  = document.getElementById('ddayD');
    const hEl  = document.getElementById('ddayH');
    const mEl  = document.getElementById('ddayM');
    const sEl  = document.getElementById('ddayS');
    if (!dEl) return;
    if (diff <= 0) {
      dEl.textContent = '0';
      [hEl,mEl,sEl].forEach(e => e && (e.textContent='00'));
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    dEl.textContent = String(d);
    if (hEl) hEl.textContent = String(h).padStart(2,'0');
    if (mEl) mEl.textContent = String(m).padStart(2,'0');
    if (sEl) sEl.textContent = String(s).padStart(2,'0');
  }
  update();
  setInterval(update, 1000);
}

function initMapEmbed(config) {
  const slot = document.getElementById('mapEmbedSlot');
  if (!slot) return;
  const embed = (config.wedding?.mapEmbedUrl || '').trim();
  if (!embed) return;

  // 순수 URL → 바로 iframe 임베드
  if (/^https?:\/\//.test(embed)) {
    const iframe = document.createElement('iframe');
    iframe.src = embed;
    iframe.allowFullscreen = true;
    iframe.loading = 'lazy';
    iframe.style.cssText = 'width:100%;height:100%;border:none;display:block;';
    slot.innerHTML = '';
    slot.appendChild(iframe);
    return;
  }

  // 카카오맵 '지도 퍼가기' HTML → 로더를 본문(현재 도메인)에 직접 주입해 렌더.
  // (srcdoc/iframe 방식은 about:srcdoc 오리진이라 카카오 도메인 제한에 걸려 타일이 안 뜨는 문제가 있어 변경)
  const box = slot.closest('.location-map') || slot;
  const w = Math.max(200, Math.round(box.clientWidth || 400));
  const h = Math.max(160, Math.round(box.clientHeight || Math.round(w * 0.625)));

  const idMatch  = embed.match(/id="(daumRoughmapContainer\d+)"/);
  const tsMatch  = embed.match(/"timestamp"\s*:\s*"?(\d+)"?/);
  const keyMatch = embed.match(/"key"\s*:\s*"([^"]+)"/);

  // 파싱 실패 시(형식이 다르면) 예전 srcdoc 방식으로 폴백
  if (!idMatch || !tsMatch || !keyMatch) {
    const html = embed
      .replace(/"mapWidth"\s*:\s*"?\d+"?/,  `"mapWidth" : "${w}"`)
      .replace(/"mapHeight"\s*:\s*"?\d+"?/, `"mapHeight" : "${h}"`);
    const iframe = document.createElement('iframe');
    iframe.setAttribute('scrolling', 'no');
    iframe.setAttribute('title', '오시는 길 지도');
    iframe.style.cssText = 'width:100%;height:100%;border:none;display:block;';
    iframe.srcdoc =
      '<!DOCTYPE html><html><head><meta charset="utf-8">' +
      '<style>html,body{margin:0;padding:0;overflow:hidden;background:#e2e9f2}' +
      '.root_daum_roughmap,.root_daum_roughmap .wrap_map{width:100%!important}</style>' +
      '</head><body>' + html + '</body></html>';
    slot.innerHTML = '';
    slot.appendChild(iframe);
    return;
  }

  const cid = idMatch[1];
  slot.innerHTML = `<div id="${cid}" class="root_daum_roughmap root_daum_roughmap_landing" style="width:100%"></div>`;

  // 실제 렌더(그 시점의 박스 크기로 다시 측정 → 오프스크린/0크기 방지)
  const render = () => {
    const box2 = slot.closest('.location-map') || slot;
    const w2 = Math.max(200, Math.round(box2.clientWidth || w));
    const h2 = Math.max(160, Math.round(box2.clientHeight || Math.round(w2 * 0.625)));
    try {
      new daum.roughmap.Lander({
        timestamp: tsMatch[1],
        key: keyMatch[1],
        mapWidth: String(w2),
        mapHeight: String(h2),
      }).render();
    } catch (e) { console.warn('roughmap render 실패', e); }
  };

  const ensureThenRender = () => {
    if (window.daum?.roughmap?.Lander) { render(); return; }
    // 카카오 로더(roughmapLoader.js)는 실제 지도 엔진(roughmapLander.js)을
    // document.write 로 끌어오는데, 페이지 로드 후 동적 주입 시 document.write 가
    // 무력화돼 Lander 가 끝내 정의되지 않는다(→ 실서버에서도 지도 안 뜸).
    // document.write 를 가로채 그 안의 스크립트를 정상 방식(<script> append)으로 로드한다.
    if (!window.__roughmapLoaderInjected) {
      window.__roughmapLoaderInjected = true;
      const origWrite = document.write.bind(document);
      document.write = function (str) {
        const m = /src=["']([^"']*roughmapLander\.js[^"']*)["']/.exec(String(str));
        if (m) {
          const s = document.createElement('script');
          s.src = m[1]; s.charset = 'UTF-8';
          document.head.appendChild(s);
        } else {
          try { origWrite(str); } catch (e) { /* 로드 후 document.write 무시 */ }
        }
      };
      const script = document.createElement('script');
      script.className = 'daum_roughmap_loader_script';
      script.charset = 'UTF-8';
      // 카카오 공지(2026.11.25): 약도 스크립트 주소가 daumcdn 에서 kakaocdn 으로 바뀌었다. 2026.12.20 이후 옛 주소는 2027년부터 안 뜰 수 있다.
      // 새 주소가 안 열리면 예전 주소로 한 번 더 시도한다.
      const LOADERS = [
        'https://t1.kakaocdn.net/kakaomapweb/roughmap/loader/prod/roughmapLoader.js',
        'https://ssl.daumcdn.net/dmaps/map_js_init/roughmapLoader.js',
      ];
      let li = 0;
      script.onerror = () => { if (++li < LOADERS.length) { script.remove(); const s2 = script.cloneNode(); s2.onerror = script.onerror; s2.src = LOADERS[li]; document.head.appendChild(s2); } };
      script.src = LOADERS[0];
      document.head.appendChild(script);
    }
    const iv = setInterval(() => {
      if (window.daum?.roughmap?.Lander) { clearInterval(iv); render(); }
    }, 100);
    setTimeout(() => clearInterval(iv), 10000);
  };

  // 지도가 화면(근처)에 들어올 때 렌더 — 세로/가로 모두 오프스크린 렌더 실패 방지
  const mapBox = slot.closest('.location-map') || slot;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { io.disconnect(); ensureThenRender(); }
    }, { rootMargin: '300px' });
    io.observe(mapBox);
  } else {
    ensureThenRender();
  }
}

function initGallery(c) {
  const images = c.gallery?.images || [];
  if (!images.length) return;
  const n = images.length;
  let current = 0;
  const modal    = document.getElementById('galleryModal');
  const viewport = document.getElementById('galleryViewport');
  const track    = document.getElementById('galleryTrack');
  // 캐러셀: 슬라이드 세 장 [이전, 지금, 다음]을 가로로 붙여 두고 줄 전체를 민다.
  // 넘기고 나면 맨 끝 슬라이드를 반대쪽 끝으로 옮겨 붙이고 그 사진만 새로 넣는다(보이던 사진은 다시 불러오지 않음).
  let slides = [...track.children];
  const imgOf = s => s.firstElementChild;
  const wrap  = i => ((i % n) + n) % n;
  const EASE  = 'transform .5s cubic-bezier(.22,.61,.36,1)';
  const setPos = (dx, anim) => {
    track.style.transition = anim ? EASE : 'none';
    track.style.transform  = `translate3d(calc(-33.3333% + ${dx}px),0,0)`;
  };
  const setImg = (s, idx) => {
    const im = imgOf(s);
    im.src = images[idx];
    im.alt = `사진 ${idx + 1}`;
  };
  const fill = () => {
    setImg(slides[0], wrap(current - 1));
    setImg(slides[1], current);
    setImg(slides[2], wrap(current + 1));
  };
  if (n < 2) {   // 사진이 한 장이면 넘길 곳이 없으니 화살표를 숨긴다
    document.getElementById('modalPrev')?.style.setProperty('display', 'none');
    document.getElementById('modalNext')?.style.setProperty('display', 'none');
  }

  const open = idx => {
    current = wrap(idx);
    fill();
    setPos(0, false);
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');   // 뒤 덱 스크롤 고정
  };
  const close = () => {
    modal.classList.remove('show');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
    slides.forEach(s => imgOf(s).removeAttribute('src'));
  };

  // dir: +1 다음, -1 이전. 지금 위치(끌던 중이면 끌린 자리)에서 한 칸 끝까지 밀어 준다.
  let busy = false;
  const go = dir => {
    if (busy || n < 2) return;
    busy = true;
    setPos(-dir * viewport.clientWidth, true);
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      track.removeEventListener('transitionend', finish);
      current = wrap(current + dir);
      if (dir > 0) {
        const s = slides.shift(); slides.push(s); track.appendChild(s);
        setImg(s, wrap(current + 1));
      } else {
        const s = slides.pop(); slides.unshift(s); track.insertBefore(s, track.firstChild);
        setImg(s, wrap(current - 1));
      }
      setPos(0, false);
      busy = false;
    };
    track.addEventListener('transitionend', finish);
    setTimeout(finish, 600);   // transitionend 가 안 오는 브라우저 대비
  };
  document.getElementById('galleryGrid')?.addEventListener('click', e => {
    const cell = e.target.closest('.gallery-cell');
    if (cell) open(+cell.dataset.idx);
  });
  // 더보기: 바로 전체화면을 띄우지 않고, 숨겨뒀던 나머지 사진을 썸네일로 펼쳐 보여준다.
  document.getElementById('galleryMore')?.addEventListener('click', e => {
    const btn  = e.currentTarget;
    const grid = document.getElementById('galleryGrid');
    const rest = images.slice(GALLERY_THUMBS)
      .map((url, i) => {
        const idx = GALLERY_THUMBS + i;
        return `<div class="gallery-cell" data-idx="${idx}"><img src="${esc(url)}" alt="사진 ${idx + 1}" decoding="async" loading="lazy"></div>`;
      }).join('');
    grid.insertAdjacentHTML('beforeend', rest);
    btn.remove();
  });
  document.getElementById('modalClose')?.addEventListener('click', close);
  document.getElementById('modalPrev')?.addEventListener('click', () => go(-1));
  document.getElementById('modalNext')?.addEventListener('click', () => go(1));
  // 사진 바깥(검은 배경)을 누르면 닫는다. 끌기를 끝낸 직후에 따라오는 클릭은 무시한다.
  let moved = false, dragEndAt = 0;
  modal.addEventListener('click', e => {
    if (Date.now() - dragEndAt < 350) return;
    const t = e.target;
    if (t === modal || t === viewport || t.classList?.contains('gallery-slide')) close();
  });
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('show')) return;
    if (e.key === 'ArrowLeft')  go(-1);
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'Escape')     close();
  });

  // 좌우 드래그/스와이프 (마우스+터치 통합). 끄는 동안 지금 사진과 옆 사진이 붙은 채로 손가락을 따라오고,
  // 놓으면 40px 넘게 가로로 끌었을 때 그쪽으로 넘어가고 아니면 제자리로 돌아간다.
  let sx = 0, sy = 0, dragging = false;
  track.addEventListener('dragstart', e => e.preventDefault());   // 이미지 기본 끌기(고스트) 방지
  viewport.addEventListener('pointerdown', e => {
    if (busy) return;
    dragging = true; moved = false; sx = e.clientX; sy = e.clientY;
    setPos(0, false);
  });
  viewport.addEventListener('pointermove', e => {
    if (!dragging) return;
    if (e.pointerType === 'mouse' && !e.buttons) { dragging = false; return; }   // 버튼을 뗀 채 움직이는 마우스는 끌기가 아니다
    let dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 5) {
      moved = true;
      viewport.setPointerCapture?.(e.pointerId);   // 움직이기 시작한 뒤에만 붙잡아야 그냥 탭은 원래 대상에 간다
    }
    if (!moved) return;
    if (n < 2) dx *= .3;   // 한 장뿐이면 살짝만 끌리게
    setPos(dx, false);
  });
  const endDrag = e => {
    if (!dragging) return;
    dragging = false;
    if (!moved) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (n > 1 && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else setPos(0, true);   // 덜 끌었으면 제자리로
    dragEndAt = Date.now();
  };
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);
}

function initBgm() {
  const audio = document.getElementById('bgm');
  const btn = document.getElementById('bgmBtn');
  if (!audio || !btn) return;

  audio.loop = true;
  audio.volume = 0.6;   // 배경음악 소리 크기 60%
  const sync = () => btn.classList.toggle('playing', !audio.paused);
  ['play', 'pause', 'ended'].forEach(ev => audio.addEventListener(ev, sync));

  const tryPlay = () => { const p = audio.play(); if (p) p.catch(() => {}); };

  // 로드 직후 자동재생 시도(카톡 인앱 등 허용 환경에서 바로 재생)
  tryPlay();

  // 첫 사용자 제스처에서 재생 시작(버튼 탭은 버튼 핸들러가 처리)
  let started = false;
  const onGesture = (e) => {
    if (started) return;
    if (e && e.target && e.target.closest && e.target.closest('#bgmBtn')) return;
    started = true;
    tryPlay();
  };
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev =>
    window.addEventListener(ev, onGesture, { capture: true, passive: true })
  );

  // 버튼: 재생 / 일시정지
  btn.addEventListener('click', () => {
    started = true;
    if (audio.paused) tryPlay(); else audio.pause();
  });

  // 홈화면으로 나가거나 화면을 끄면(탭 숨김) 음악 정지, 돌아오면 재생 중이던 경우만 재개
  let wasPlaying = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { wasPlaying = !audio.paused; audio.pause(); }
    else if (wasPlaying) { tryPlay(); }
  });
  window.addEventListener('pagehide', () => audio.pause());
}

function initTransportDetail(config) {
  const modal   = document.getElementById('transportModal');
  const openBtn = document.getElementById('transportOpenBtn');
  const body    = document.getElementById('transportBody');
  if (!modal || !openBtn || !body) return;
  const dir = config.wedding?.directions || {};
  const cats = [
    { label: '자차 이용',   text: dir.car },
    { label: '지하철 이용', text: dir.subway },
    { label: '버스 이용',   text: dir.bus },
    { label: '타지에서 오시는 경우', text: dir.outer },
  ].filter(x => x.text && x.text.trim());
  body.innerHTML = cats.map(x => `
    <div class="transport-cat">
      <div class="transport-cat-title">${esc(x.label)}</div>
      <div class="location-detail-inner">${fmtRich(x.text)}</div>
    </div>`).join('');
  const open  = () => { modal.classList.add('show'); document.body.style.overflow = 'hidden'; document.body.classList.add('modal-open'); };
  const close = () => { modal.classList.remove('show'); document.body.style.overflow = ''; document.body.classList.remove('modal-open'); };
  openBtn.addEventListener('click', open);
  document.getElementById('transportModalClose')?.addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
}

function initAccounts() {
  // 신랑 측 / 신부 측 아코디언 토글(기본 접힘)
  document.querySelectorAll('.account-group-head').forEach(head => {
    head.addEventListener('click', () => {
      const grp = head.closest('.account-group');
      const open = grp.classList.toggle('open');
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  // 계좌번호 복사: 카카오톡 인앱 브라우저 등 clipboard API 가 없거나 막힌 곳은 예전 방식(execCommand)으로 한 번 더 시도
  const legacyCopy = text => {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
    document.body.appendChild(ta);
    ta.select(); ta.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  };
  const copyText = async text => {
    try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; } } catch (e) { /* 아래로 */ }
    return legacyCopy(text);
  };
  document.querySelectorAll('.mt-copy').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy || '';
      if (await copyText(text)) {
        btn.classList.add('copied');
        setTimeout(() => btn.classList.remove('copied'), 900);
        showToast('계좌번호가 복사되었습니다');
      } else {
        showToast(`복사가 안 돼요. 길게 눌러 복사해주세요: ${text}`, 4000);
      }
    });
  });
}

function initRsvp() {
  const modal    = document.getElementById('rsvpModal');
  const openBtn  = document.getElementById('rsvpOpenBtn');
  const closeBtn = document.getElementById('rsvpModalClose');
  const form     = document.getElementById('rsvpForm');
  if (!modal || !openBtn) return;

  let rsvpCount = 1;

  const getAttendance = () => document.querySelector('input[name="attendance"]:checked')?.value || '참석';

  const resetModal = () => {
    form.reset();
    rsvpCount = 1;
    document.getElementById('rsvpCountVal').textContent = '1';
    document.getElementById('rsvpCountField').style.display = '';
    document.getElementById('rsvpAttYes').classList.add('selected');
    document.getElementById('rsvpAttNo').classList.remove('selected');
    document.getElementById('rsvpSideGroom')?.classList.add('selected');
    document.getElementById('rsvpSideBride')?.classList.remove('selected');
    document.getElementById('rsvpSubmit').textContent = '참석 의사 전달하기';
  };

  const openModal  = () => { modal.classList.add('show'); document.body.style.overflow = 'hidden'; };
  const closeModal = () => { modal.classList.remove('show'); document.body.style.overflow = ''; resetModal(); };

  openBtn.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  document.querySelectorAll('.rsvp-radio-opt').forEach(label => {
    label.addEventListener('click', () => {
      const row = label.closest('.rsvp-radio-row');
      row.querySelectorAll('.rsvp-radio-opt').forEach(l => l.classList.remove('selected'));
      label.classList.add('selected');
      const input = label.querySelector('input');
      if (input.name === 'attendance') {
        const attending = input.value === '참석';
        document.getElementById('rsvpCountField').style.display = attending ? '' : 'none';
        document.getElementById('rsvpSubmit').textContent = attending ? '참석 의사 전달하기' : '불참 의사 전달하기';
      }
    });
  });

  document.getElementById('rsvpCountDn')?.addEventListener('click', () => {
    if (rsvpCount > 1) { rsvpCount--; document.getElementById('rsvpCountVal').textContent = rsvpCount; }
  });
  document.getElementById('rsvpCountUp')?.addEventListener('click', () => {
    if (rsvpCount < 20) { rsvpCount++; document.getElementById('rsvpCountVal').textContent = rsvpCount; }
  });

  form?.addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('rsvpName').value.trim();
    if (!name) { showToast('이름을 입력해주세요'); return; }
    const attendance = getAttendance();
    const side = document.querySelector('input[name="side"]:checked')?.value || '';
    const count = attendance === '참석' ? rsvpCount : 0;
    const btn = document.getElementById('rsvpSubmit');
    btn.disabled = true; btn.textContent = '전송 중...';
    try {
      await db.collection('rsvp').add({
        name, side, attendance, count,
        createdAt: new Date().toISOString(),
      });
      closeModal();
      showToast(`${name}님의 ${attendance} 의사가 전달되었습니다`);
    } catch(err) {
      showToast('전송에 실패했습니다. 잠시 후 다시 시도해주세요.');
      console.error(err);
    }
    btn.disabled = false; btn.textContent = attendance === '참석' ? '참석 의사 전달하기' : '불참 의사 전달하기';
  });
}

let gbLastDoc = null;
const GB_PER_PAGE = 10;
// 승인된 방명록이 이 개수 이상 모이기 전에는 흐르는 목록을 숨긴다(몇 개만 덩그러니 흐르면 허전해 보여서)
const GB_MIN_SHOW = 5;

// 방명록: 필름처럼 천천히 연속으로 흐르는 마퀴(끊김 없이 루프)
function maybeStartGbTicker() {
  const list = document.getElementById('gbList');
  if (!list || list._track) return;
  const items = [...list.querySelectorAll('.gb-line')];
  if (items.length < 1) return;
  // 방명록이 하나뿐이면 복제 없이 한 장만 좌우로 지나가게(딱 하나만)
  if (items.length < 2) {
    const single = document.createElement('div');
    single.className = 'gb-track gb-track-single';
    single.appendChild(items[0].cloneNode(true));
    list.innerHTML = '';
    list.appendChild(single);
    list._track = single;
    return;
  }
  const track = document.createElement('div');
  track.className = 'gb-track';
  const buildSet = () => items.forEach(it => {
    track.appendChild(it.cloneNode(true));
  });
  buildSet();   // 원본 한 벌
  buildSet();   // 이음새 없는 루프용 복제
  list.innerHTML = '';
  list.appendChild(track);
  list._track = track;
  requestAnimationFrame(() => {
    const oneSet = track.scrollWidth / 2;
    const speed = 30;   // px/초
    track.style.animationDuration = Math.max(14, oneSet / speed) + 's';
  });
}

async function loadGuestbook(append = false) {
  const list = document.getElementById('gbList');
  const more = document.getElementById('gbMore');
  if (!list) return;
  try {
    let q = db.collection('guestbook').where('status','==','approved').orderBy('createdAt','desc').limit(GB_PER_PAGE);
    if (append && gbLastDoc) q = q.startAfter(gbLastDoc);
    const snap = await q.get();
    if (!append) { list.innerHTML = ''; list._track = null; }
    if (more) more.style.display = 'none';   // 흐름 방식이라 더보기 미사용
    const wrap = document.getElementById('gbWrap');
    if (!append && snap.size < GB_MIN_SHOW) {
      if (wrap) wrap.style.display = 'none';
      return;
    }
    if (wrap) wrap.style.display = '';
    snap.docs.forEach(d => {
      const data = d.data();
      const el = document.createElement('span');
      el.className = 'gb-line';
      el.innerHTML = `<span class="gb-nm">${esc(data.name)}</span><span class="gb-tx">${esc(data.message)}</span>`;
      list.appendChild(el);
    });
    gbLastDoc = snap.docs[snap.docs.length - 1];
    setTimeout(maybeStartGbTicker, 300);
  } catch(err) { console.error('guestbook load error', err); }
}

function initGuestbook() {
  if (!document.getElementById('gbList')) return;
  loadGuestbook();
  document.getElementById('gbMore')?.addEventListener('click', () => loadGuestbook(true));

  const modal   = document.getElementById('gbModal');
  const openBtn = document.getElementById('gbOpenBtn');
  const closeBtn = document.getElementById('gbModalClose');

  if (modal && openBtn) {
    const openModal  = () => { modal.classList.add('show'); document.body.style.overflow = 'hidden'; };
    const closeModal = () => { modal.classList.remove('show'); document.body.style.overflow = ''; };
    openBtn.addEventListener('click', openModal);
    closeBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  }

  document.getElementById('gbSubmit')?.addEventListener('click', async () => {
    const name = document.getElementById('gbName').value.trim();
    const msg  = document.getElementById('gbMsg').value.trim();
    if (!name) { showToast('이름을 입력해주세요'); return; }
    if (!msg)  { showToast('메시지를 입력해주세요'); return; }
    const btn = document.getElementById('gbSubmit');
    btn.disabled = true; btn.textContent = '전송 중...';
    try {
      await db.collection('guestbook').add({
        name, message: msg,
        status: 'pending',
        createdAt: new Date().toISOString(),
      });
      document.getElementById('gbName').value = '';
      document.getElementById('gbMsg').value  = '';
      document.getElementById('gbModal')?.classList.remove('show');
      document.body.style.overflow = '';
      showToast('등록되었습니다. 검토 후 게시됩니다.');
    } catch(err) {
      showToast('등록에 실패했습니다');
      console.error(err);
    }
    btn.disabled = false; btn.textContent = '방명록 남기기';
  });
}

// ─── 찰나의 순간(하객 사진 업로드) ─────────────────────
// 공개 전시 없이 신랑신부에게 사진을 모아주는 기능 → 업로드만, 목록 노출 없음

const PH_MAX_SIDE = 3000;     // 긴 쪽 3000px: A4 인화까지 충분, 장당 대략 0.5~2MB
const PH_QUALITY  = 0.88;
const PH_MAX_PER_DEVICE = 10; // 한 사람(한 휴대폰)이 올릴 수 있는 최대 장수
const PH_RAW_LIMIT = 8 * 1024 * 1024;   // storage.rules 의 8MB 제한과 같게
const PH_COUNT_KEY = 'ph_uploaded_count';

// 업로드 전 캔버스로 리사이즈+JPEG 압축. 원본이 이미 작으면 크기는 그대로 두고 다시 저장만 한다.
function compressImage(file, maxSide = PH_MAX_SIDE, quality = PH_QUALITY) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { naturalWidth: width, naturalHeight: height } = img;
      if (!width || !height) { reject(new Error('image has no size')); return; }
      const scale = Math.min(1, maxSide / Math.max(width, height));
      width = Math.round(width * scale);
      height = Math.round(height * scale);
      const canvas = document.createElement('canvas');
      canvas.width = width; canvas.height = height;
      canvas.getContext('2d').drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        blob => blob ? resolve(blob) : reject(new Error('compress failed')),
        'image/jpeg', quality
      );
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image load failed')); };
    img.src = url;
  });
}

const isHeic = f => /hei[cf]/i.test(f.type || '') || /\.hei[cf]$/i.test(f.name || '');

// 갤럭시 '고효율 사진'(HEIC)은 대부분의 브라우저가 못 읽는다. 그때만 변환기를 받아서 JPEG 로 바꾼다.
let heicLib = null;
function loadHeic2any() {
  if (window.heic2any) return Promise.resolve(window.heic2any);
  if (!heicLib) heicLib = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js';
    s.onload = () => window.heic2any ? resolve(window.heic2any) : reject(new Error('heic2any missing'));
    s.onerror = () => { heicLib = null; reject(new Error('heic2any load failed')); };
    document.head.appendChild(s);
  });
  return heicLib;
}

// 올릴 파일 만들기: 1) 바로 줄이기 2) HEIC 면 JPEG 로 바꾼 뒤 줄이기 3) 그래도 안 되면 8MB 이하 원본 그대로
async function preparePhoto(file) {
  try {
    return { blob: await compressImage(file), type: 'image/jpeg', ext: 'jpg' };
  } catch (e) { /* 아래로 */ }
  if (isHeic(file)) {
    try {
      const heic2any = await loadHeic2any();
      let jpg = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.92 });
      if (Array.isArray(jpg)) jpg = jpg[0];
      try { return { blob: await compressImage(jpg), type: 'image/jpeg', ext: 'jpg' }; }
      catch (e) { return { blob: jpg, type: 'image/jpeg', ext: 'jpg' }; }
    } catch (e) { /* 아래로 */ }
  }
  if (file.size <= PH_RAW_LIMIT) {
    const ext = ((file.name || '').match(/\.([a-z0-9]{2,5})$/i)?.[1] || (isHeic(file) ? 'heic' : 'jpg')).toLowerCase();
    const type = file.type || (isHeic(file) ? 'image/heic' : 'image/jpeg');
    return { blob: file, type, ext };
  }
  throw new Error('사진을 읽을 수 없고 원본도 8MB 를 넘습니다');
}

// 파일 이름: 20270117-1432_홍길동_ab12cd.jpg (올린 사람 이름이 파일명에 들어간다)
function photoFileName(name, ext) {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  const stamp = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
  const safe = name.replace(/[\\/:*?"<>|#\[\]\u0000-\u001f]/g, '').replace(/\s+/g, '').slice(0, 20) || '이름없음';
  return `${stamp}_${safe}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
}

function initPhotos() {
  const openBtn  = document.getElementById('phOpenBtn');
  // 비공개(버튼 잠김)면 버튼만 남겨두고 업로드 동작은 아예 연결하지 않는다
  if (!openBtn || openBtn.disabled) return;
  const modal    = document.getElementById('phModal');
  const closeBtn = document.getElementById('phModalClose');
  const fileInput = document.getElementById('phFile');
  const pickBtn  = document.querySelector('label[for="phFile"]');
  const nameInput = document.getElementById('phName');
  const preview  = document.getElementById('phPreview');
  const submit   = document.getElementById('phSubmit');
  if (!modal || !openBtn) return;
  let files = [];
  let busy = false;

  // 이 휴대폰에서 이미 올린 장수(브라우저에 기억). 10장을 채우면 더 고를 수 없다.
  const usedCount = () => +(localStorage.getItem(PH_COUNT_KEY) || 0);
  const left = () => Math.max(0, PH_MAX_PER_DEVICE - usedCount());
  const refreshPick = () => {
    if (!pickBtn) return;
    const n = left();
    const done = n === 0;
    pickBtn.textContent = done ? `${PH_MAX_PER_DEVICE}장을 모두 올려주셨어요. 감사합니다!`
      : n === PH_MAX_PER_DEVICE ? `사진 선택 (최대 ${PH_MAX_PER_DEVICE}장)` : `사진 선택 (${n}장 더 올릴 수 있어요)`;
    pickBtn.classList.toggle('disabled', done);
    if (fileInput) fileInput.disabled = done;
    if (submit) submit.style.display = done ? 'none' : '';
  };
  const renderPreview = () => {
    if (!preview) return;
    preview.innerHTML = '';
    files.forEach(f => {
      const im = document.createElement('img');
      im.src = URL.createObjectURL(f);
      // HEIC 처럼 브라우저가 못 그리는 사진은 빈 칸 대신 안내 칸으로
      im.onerror = () => {
        const box = document.createElement('div');
        box.className = 'ph-preview-ph';
        box.textContent = '미리보기 없음';
        im.replaceWith(box);
      };
      preview.appendChild(im);
    });
  };

  const open  = () => { refreshPick(); modal.classList.add('show'); document.body.style.overflow = 'hidden'; };
  const close = () => {
    if (busy) return;   // 올리는 중에는 닫지 않는다(닫으면 중간에 끊긴다)
    modal.classList.remove('show'); document.body.style.overflow = '';
    files = []; if (preview) preview.innerHTML = ''; if (fileInput) fileInput.value = '';
  };
  openBtn.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });

  fileInput?.addEventListener('change', () => {
    const picked = [...fileInput.files];
    const n = left();
    files = picked.slice(0, n);
    if (picked.length > n) showToast(`최대 ${PH_MAX_PER_DEVICE}장까지 올릴 수 있어요. 앞의 ${n}장만 골랐어요`, 3200);
    renderPreview();
  });

  submit?.addEventListener('click', async () => {
    if (busy) return;
    if (!files.length) { showToast('사진을 선택해주세요'); return; }
    const name = (nameInput?.value || '').trim();
    if (!name) { showToast('선물 전달을 위해 이름을 꼭 남겨주세요'); nameInput?.focus(); return; }
    busy = true;
    submit.disabled = true;
    const storage = firebase.storage();
    const failed = [];
    let ok = 0;
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      const label = `올리는 중 ${i + 1}/${files.length}`;
      submit.textContent = label;
      try {
        const { blob, type, ext } = await preparePhoto(f);
        const fileName = photoFileName(name, ext);
        const path = `photos/${fileName}`;
        const ref  = storage.ref().child(path);
        const task = ref.put(blob, {
          contentType: type,
          contentDisposition: `inline; filename*=UTF-8''${encodeURIComponent(fileName)}`,
          customMetadata: { name },
        });
        task.on('state_changed', s => {
          if (s.totalBytes) submit.textContent = `${label} (${Math.round(s.bytesTransferred / s.totalBytes * 100)}%)`;
        });
        await task;
        const url = await ref.getDownloadURL();
        await db.collection('photos').add({
          name, url, path, fileName,
          size: blob.size,
          status: 'pending',
          createdAt: new Date().toISOString(),
        });
        ok++;
        localStorage.setItem(PH_COUNT_KEY, String(usedCount() + 1));
      } catch (err) {
        console.error(err);
        failed.push(f);
      }
    }
    busy = false;
    submit.disabled = false;
    submit.textContent = '올리기';
    if (!failed.length) {
      close();
      showToast(`${ok}장의 소중한 순간을 남겨주셔서 감사합니다.`, 3000);
    } else {
      // 올라간 사진은 빼고 실패한 사진만 남겨서, 다시 누르면 그것만 올라가게 한다(중복 방지)
      files = failed.slice(0, left());
      if (fileInput) fileInput.value = '';
      renderPreview();
      showToast(ok ? `${ok}장은 올라갔어요. ${failed.length}장은 실패해서 남겨뒀어요. 다시 올리기를 눌러주세요`
                   : '업로드에 실패했습니다. 잠시 후 다시 눌러주세요', 4200);
    }
    refreshPick();
  });
}

// ─── PAGE BUILDER ─────────────────────────────────────
function wrapPage(id, html) {
  const cls = id === 'header' ? 'h-page h-page--header' : 'h-page';
  return `<div class="${cls}" data-page="${id}"><div class="h-page-inner">${html}</div></div>`;
}

function buildPages(config, sections) {
  const enabled = sections.filter(s => s.enabled).sort((a,b) => a.order - b.order);
  const has = id => enabled.some(s => s.id === id);
  const accEnabled  = has('accounts');
  const rsvpEnabled = has('rsvp');
  const gbEnabled   = has('guestbook');
  const phEnabled   = has('photos');
  const out = [];

  // 마음전달(위) + 참석여부&방명록 + 하객 사진(아래) 한 페이지
  let comboDone = false;
  const emitCombo = () => {
    if (comboDone) return;
    comboDone = true;
    let html = '';
    if (accEnabled) html += renderAccounts(config);
    if (rsvpEnabled || gbEnabled) html += renderRsvpGuestbook(config, rsvpEnabled, gbEnabled);
    if (html) out.push(wrapPage('accounts', html));
  };

  for (const s of enabled) {
    if (s.id === 'accounts' || s.id === 'rsvp' || s.id === 'guestbook') { emitCombo(); continue; }
    const html = RENDERERS[s.id]?.(config);
    if (html) out.push(wrapPage(s.id, html));
  }
  emitCombo();   // 세 섹션 중 하나만 켜진 경우 등 안전 처리

  return out.join('');
}

// ─── MAIN ─────────────────────────────────────────────
async function init() {
  // 청첩장 내용(이름·날짜·장소·인사말·계좌 등)은 코드(DEFAULT)에 하드코딩한다.
  // Firestore는 손님이 올리는 RSVP·방명록·사진(찰나의 순간)에만 사용 → 설정 로드 실패로
  // 기본값이 뜨거나 어드민 저장으로 내용이 덮어써지는 사고를 원천 차단.
  const config = JSON.parse(JSON.stringify(DEFAULT));

  // 로딩화면(0.jpg)은 CSS로 이미 깔려 있지만, 그 경로가 막혔을 때를 대비해 바로 보강한다.
  ensureBg(document.getElementById('loadingScreen'), '0.jpg');

  // 찰나의 순간 '당일 오픈' 토글 — 이 작은 런타임 플래그만 Firestore에서 읽는다.
  // (실패/없음이면 닫힘 → "결혼식 당일에 만나요!" 표시)
  // 사진 확인과 '동시에' 돌린다. 예전엔 순서대로 기다려서 두 지연이 더해졌다.
  const photosOpenP = Promise.race([
    db.collection('wedding_config').doc('runtime').get()
      .then(snap => snap.exists && snap.data().photosOpen === true),
    new Promise(r => setTimeout(() => r(false), 3000)),
  ]).catch(() => false);

  // images 폴더의 사진(번호 규칙)을 적용
  await applyGithubImages(config);

  config.photos = config.photos || {};
  config.photos.open = await photosOpenP;

  const h = config.header || {};
  if (h.title) {
    document.title = h.title;
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', h.title);
  }
  if (h.ogDesc)  document.querySelector('meta[property="og:description"]')?.setAttribute('content', h.ogDesc);
  if (h.ogImage) document.querySelector('meta[property="og:image"]')?.setAttribute('content', h.ogImage);

  const sections = (config.sections || DEFAULT.sections).slice().sort((a,b) => a.order - b.order);

  // 인트로는 섹션 설정과 무관하게 항상 노출(메인 다음 페이지)
  if (!sections.some(s => s.id === 'intro')) {
    sections.push({ id: 'intro', enabled: true, order: 0.5 });
  }
  // 하객 사진 섹션(신규): 저장된 config 에 없으면 기본 활성으로 추가
  if (!sections.some(s => s.id === 'photos')) {
    sections.push({ id: 'photos', enabled: true, order: 13 });
  }
  // 갤러리(앨범) 섹션(신규): 오늘의 주인공에서 분리
  if (!sections.some(s => s.id === 'album')) {
    sections.push({ id: 'album', enabled: true, order: 5.5 });
  }

  if (config.header?.photo) document.body.classList.add('has-cover');

  const deck = document.getElementById('hDeck');
  deck.innerHTML = buildPages(config, sections);

  // 메인·인트로·로딩화면 배경은 경로가 막혀도 다음 경로로 다시 받아 끝내 띄운다.
  ensureBg(document.querySelector('.header-photo'), '1.jpg');
  ensureBg(document.querySelector('.intro-photo'),  '2.jpg');

  initFilmLater();   // 필름 사진은 렌더를 막지 않고 뒤따라 채운다

  initNav(sections);
  initVScroll();
  initFadeIn();
  initDday(config);
  initMapEmbed(config);
  initTransportDetail(config);
  initGallery(config);
  initAccounts();
  initRsvp();
  initGuestbook();
  initPhotos();

  initBgm();

  // 식장 안내장 QR 로 들어온 경우(주소 끝 ?photo): 첫 화면 연출을 건너뛰고
  // 찰나의 순간 페이지로 바로 가서, 열려 있으면 사진 올리기 창까지 띄운다.
  const fromQr = new URLSearchParams(location.search).has('photo') || location.hash === '#photo';
  const photoPage = document.querySelector('.h-page[data-page="photos"]') || document.getElementById('sec-photos');
  if (fromQr && photoPage) {
    document.getElementById('loadingScreen')?.remove();
    document.getElementById('whiteWash')?.remove();
    photoPage.scrollIntoView({ behavior: 'instant', block: 'start' });
    const btn = document.getElementById('phOpenBtn');
    if (btn && !btn.disabled) setTimeout(() => btn.click(), 300);
    return;
  }

  // 준비중(0.jpg) ~1초 노출 → 흰색으로 밝아짐 → 흰화면에서 1.5초 페이드인
  const loading = document.getElementById('loadingScreen');
  const wash = document.getElementById('whiteWash');
  setTimeout(() => {
    if (wash) wash.classList.add('white');        // 0.5초 동안 흰색으로
    setTimeout(() => {
      if (loading) loading.remove();
      if (wash) {
        wash.classList.add('reveal');             // 흰화면에서 1.5초 페이드인
        setTimeout(() => wash.remove(), 1700);
      }
    }, 500);
  }, 1000);
}

init().catch(console.error);
