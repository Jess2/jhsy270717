(() => {
  const W = window.WEDDING;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const photo = (src, alt = '', label = '사진 자리') => (src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : `<div class="ph" data-label="${esc(label)}" aria-hidden="true"></div>`);
  const names = (s) => String(s).replace(/\{groom\}/g, W.groom.name).replace(/\{bride\}/g, W.bride.name);
  const pad = (n) => String(n).padStart(2, '0');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- 날짜 ---------------- */
  const date = new Date(W.date);
  const KST = { timeZone: 'Asia/Seoul' };
  const num = (opt) => +new Intl.DateTimeFormat('en-US', { ...KST, ...opt }).format(date).replace(/\D/g, '');
  const y = num({ year: 'numeric' });
  const m = num({ month: 'numeric' });
  const d = num({ day: 'numeric' });
  const hour = num({ hour: 'numeric', hourCycle: 'h23' }) % 24;
  const minute = date.getUTCMinutes();
  const dowEn = new Intl.DateTimeFormat('en-US', { ...KST, weekday: 'long' }).format(date);
  const dowKo = new Intl.DateTimeFormat('ko-KR', { ...KST, weekday: 'long' }).format(date);
  const timeEn = `${hour % 12 || 12}:${pad(minute)} ${hour < 12 ? 'AM' : 'PM'}`;
  const timeKo = `${hour < 12 ? '오전' : '오후'} ${hour % 12 || 12}시${minute ? ` ${minute}분` : ''}`;
  const mmdd = `${pad(m)}.${pad(d)}`;
  const dateDots = `${y}. ${pad(m)}. ${pad(d)}`;

  /* ---------------- 그리기 ---------------- */
  const html = [];

  // 표지: 전체 화면 사진
  html.push(`
  <section id="cover">
    <div class="cv-photo">${photo(W.cover.photo, '두 사람의 사진')}</div>
    <div class="cv-top cv-anim" style="--d:.6s"><span>WEDDING INVITATION</span><span>${y}</span></div>
    <div class="cv-bottom">
      <p class="cv-when cv-anim" style="--d:.9s">${dateDots} ${esc(dowEn.slice(0, 3))} · ${timeEn}</p>
      <h1 class="cv-names cv-anim" style="--d:1.1s">${esc(W.groom.name)}<i>and</i>${esc(W.bride.name)}</h1>
      <p class="cv-where cv-anim" style="--d:1.3s">${esc(W.venue.name)}${W.venue.hall ? ` ${esc(W.venue.hall)}` : ''}</p>
    </div>
    <button type="button" class="cv-cue cv-anim" style="--d:1.8s" aria-label="아래로 이동">SCROLL<i></i></button>
  </section>`);

  // 인사말: 밤의 숲, 떨어지는 잎
  const leaves = Array.from({ length: 9 }, (_, i) => `<i style="left:${8 + i * 10.5}%;--t:${11 + (i % 4) * 3}s;--dl:${(i * 1.7) % 9}s;transform:scale(${0.7 + (i % 3) * 0.25})"></i>`).join('');
  html.push(`
  <section id="greeting" class="sec center forest">
    <div class="leaves" aria-hidden="true">${leaves}</div>
    <div class="inner">
      <p class="label" data-reveal>INVITATION</p>
      <h2 class="title" data-reveal>소중한 분들을 초대합니다</h2>
      <div class="greet">${W.greeting.map((p, i) => `<p data-reveal style="--d:${0.1 + i * 0.12}s">${p.map(esc).join('<br>')}</p>`).join('')}</div>
    </div>
  </section>`);

  // 신랑 · 신부
  const person = (p, label, i) => `<div class="person" data-reveal style="--d:${0.1 + i * 0.15}s">
      <div class="p-photo">${photo(p.photo, p.name, label === 'GROOM' ? '신랑 사진' : '신부 사진')}</div>
      <p class="p-label">${label}</p>
      <p class="p-name">${esc(p.name)}</p>
      <p class="p-par">${esc(p.father)} · ${esc(p.mother)}<small>의 ${esc(p.relation)}</small></p>
    </div>`;
  html.push(`
  <section id="people" class="sec center">
    <p class="label" data-reveal>GROOM &amp; BRIDE</p>
    <h2 class="title" data-reveal>저희 두 사람을 소개합니다</h2>
    <div class="people">${person(W.groom, 'GROOM', 0)}<span class="amp" aria-hidden="true">&amp;</span>${person(W.bride, 'BRIDE', 1)}</div>
  </section>`);

  // 장면별 이야기: 장마다 여러 장의 사진
  const shots = (c) => (c.photos.length ? c.photos : ['']).map((p) => (typeof p === 'string' ? { src: p, cap: '' } : p));
  html.push(`
  <section id="story" class="sec forest">
    <p class="label" data-reveal>OUR STORY</p>
    <h2 class="title" data-reveal>우리가 걸어온 계절</h2>
    ${W.chapters.map((c, i) => {
      const list = shots(c);
      return `<article class="chapter${i % 2 ? ' alt' : ''}">
        <div class="ch-head">
          <p class="ch-no">${pad(i + 1)}</p>
          <p class="ch-kicker">CHAPTER</p>
          <h3>${esc(c.title)}</h3>
        </div>
        <div class="ch-media">
          <div class="reel"><div class="reel-track">${list.map((s, j) => `<figure>${photo(s.src, s.cap || `${c.title} ${j + 1}`, `사진 자리 ${j + 1} / ${list.length}`)}</figure>`).join('')}</div></div>
          <div class="reel-meta">
            <p class="reel-cap">${esc(list[0].cap)}</p>
            ${list.length > 1 ? `<div class="dots">${list.map((_, j) => `<button type="button" class="${j ? '' : 'on'}" aria-label="${j + 1}번째 사진"></button>`).join('')}</div>` : ''}
          </div>
        </div>
        <p class="txt">${c.text.map(esc).join('<br>')}</p>
      </article>`;
    }).join('')}
  </section>`);

  // 갤러리
  const gallery = W.gallery.length ? W.gallery : Array(8).fill('');
  html.push(`
  <section id="gallery">
    <p class="label" data-reveal>GALLERY</p>
    <h2 class="title" data-reveal>우리의 순간들</h2>
    <div class="gal" data-reveal style="--d:.1s">
      <div class="gal-track" id="galTrack">
        ${gallery.map((g, i) => `<button type="button" data-idx="${i}" aria-label="사진 ${i + 1} 크게 보기">${photo(g, `갤러리 사진 ${i + 1}`)}</button>`).join('')}
      </div>
      <div class="gal-bar">
        <p class="gal-count" id="galCount"><b>01</b> / ${pad(gallery.length)}</p>
        <div class="gal-prog"><i id="galProg"></i></div>
        <div class="gal-nav">
          <button type="button" id="galPrev" aria-label="이전 사진">&#8249;</button>
          <button type="button" id="galNext" aria-label="다음 사진">&#8250;</button>
        </div>
      </div>
    </div>
  </section>`);

  // 날짜: 티켓
  const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((w, i) => `<span class="dow${i ? '' : ' sun'}">${w}</span>`);
  for (let i = 0; i < first; i++) cells.push('<span></span>');
  for (let day = 1; day <= last; day++) {
    const cls = [(first + day - 1) % 7 === 0 ? 'sun' : '', day === d ? 'on' : ''].join(' ').trim();
    cells.push(`<span${cls ? ` class="${cls}"` : ''}>${day}</span>`);
  }
  html.push(`
  <section id="date" class="sec cream center">
    <p class="label" data-reveal>THE DAY</p>
    <h2 class="title" data-reveal>그날, 이곳에서</h2>
    <div class="ticket" data-reveal style="--d:.1s">
      <div class="tk-main">
        <div class="tk-head"><span>WEDDING TICKET</span><span>NO. ${String(y).slice(-2)}${pad(m)}${pad(d)}</span></div>
        <dl class="tk-rows">
          <div><dt>DATE</dt><dd><b>${dateDots}.</b><small>${esc(dowKo)}</small></dd></div>
          <div><dt>TIME</dt><dd><b>${hour < 12 ? '오전' : '오후'} ${hour % 12 || 12}:${pad(minute)}</b></dd></div>
          <div><dt>PLACE</dt><dd><b>${esc(W.venue.name)}</b>${W.venue.hall ? `<small>${esc(W.venue.hall)}</small>` : ''}</dd></div>
        </dl>
      </div>
      <div class="tk-cut" aria-hidden="true"></div>
      <div class="tk-cal">
        <p class="cal-title">${y}년 ${m}월</p>
        <div class="cal" aria-label="${y}년 ${m}월 달력">${cells.join('')}</div>
        <p class="dday" id="dday"></p>
        <div class="count" id="count" aria-hidden="true"></div>
      </div>
    </div>
  </section>`);

  // 오시는 길 + 안내
  const q = encodeURIComponent(W.venue.name);
  html.push(`
  <section id="location" class="sec">
    <p class="label" data-reveal>LOCATION</p>
    <h2 class="title" data-reveal>오시는 길</h2>
    <div class="loc-grid">
      <div data-reveal style="--d:.1s">
        <div class="map" aria-hidden="true">
          <svg viewBox="0 0 320 200">
            <rect width="320" height="200" fill="#fff"/>
            <path d="M0 128h320M100 0v200M238 0v200" stroke="#EFEEE9" stroke-width="14"/>
            <circle cx="60" cy="54" r="26" fill="#EDF1EA"/><circle cx="280" cy="170" r="20" fill="#EDF1EA"/>
            <circle cx="100" cy="128" r="8" fill="#4F6B47"/>
            <path d="M112 120h92" stroke="#4F6B47" stroke-width="1.2" stroke-dasharray="3 4"/>
            <path d="M216 86c-8 0-14 6-14 14 0 10 14 22 14 22s14-12 14-22c0-8-6-14-14-14z" fill="#1E2B20"/>
            <circle cx="216" cy="100" r="4.5" fill="#fff"/>
            <text x="216" y="74" text-anchor="middle" font-size="11" fill="#222220" font-family="Noto Sans KR, sans-serif">${esc(W.venue.name)}</text>
          </svg>
        </div>
        <div class="map-btns">
          <a href="https://map.naver.com/p/search/${q}" target="_blank" rel="noopener">네이버지도</a>
          <a href="https://map.kakao.com/link/search/${q}" target="_blank" rel="noopener">카카오맵</a>
          <a href="tmap://search?name=${q}">티맵</a>
        </div>
      </div>
      <div data-reveal style="--d:.2s">
        <p class="venue-name">${esc(W.venue.name)}</p>
        ${W.venue.hall ? `<p class="venue-hall">${esc(W.venue.hall)}</p>` : ''}
        <p class="addr"><span>${esc(W.venue.address)}</span><button type="button" class="chip" data-copy="${esc(W.venue.address)}" data-msg="주소를 복사했어요">주소 복사</button></p>
        ${W.venue.tel ? `<p class="tel">TEL <a href="tel:${esc(W.venue.tel.replace(/[^0-9+]/g, ''))}">${esc(W.venue.tel)}</a></p>` : ''}
        ${W.venue.notice ? `<p class="notice">${esc(W.venue.notice)}</p>` : ''}
        <div class="ways">${W.transport.map((t) => `<div class="way"><h4>${esc(t.title)}</h4><div>${t.lines.map(esc).join('<br>')}</div></div>`).join('')}</div>
      </div>
    </div>
  </section>`);

  // 마음 전하실 곳: 신랑 측 / 신부 측을 눌러 펼치기
  const copyIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M3 10.5V3.8C3 3.4 3.4 3 3.8 3h6.7"/></svg>';
  const rows = (list) => list.map((a) => `<div class="acct-row">
          <p class="who"><span class="role">${esc(a.role)}</span><span class="nm">${esc(a.name)}</span></p>
          <div class="acct-box">
            <span class="num"><span class="bank">${esc(a.bank)}</span>${esc(a.number)}</span>
            <button type="button" class="copy-btn" data-copy="${esc(`${a.bank} ${a.number}`)}" data-msg="계좌번호를 복사했어요">${copyIcon}<span>복사</span></button>
          </div>
          ${a.kakaopay ? `<a class="pay" href="${esc(a.kakaopay)}" target="_blank" rel="noopener">카카오페이로 보내기</a>` : ''}
        </div>`).join('');
  const group = (label, en, list) => `<details>
        <summary><b>${label}</b><small>${en}</small><i aria-hidden="true"></i></summary>
        <div class="acct-body">${rows(list)}</div>
      </details>`;
  // 예식 안내 + 마음 전하실 곳을 한 섹션에
  const guideRows = W.guide.map((g) => `<details>
        <summary><b>${esc(g.title)}</b><i aria-hidden="true"></i></summary>
        <div class="acct-body"><p class="guide-body">${g.body.map(esc).join('<br>')}</p></div>
      </details>`).join('');
  html.push(`
  <section id="info" class="sec cream">
    <p class="label" data-reveal>INFORMATION</p>
    <h2 class="title" data-reveal>안내 말씀</h2>
    <div class="info-group" data-reveal style="--d:.1s">
      <h3 class="sub-title">예식 안내</h3>
      <div class="acct">${guideRows}</div>
    </div>
    <div class="info-group" data-reveal style="--d:.15s">
      <h3 class="sub-title">마음 전하실 곳</h3>
      <p class="love-msg">참석이 어려우신 분들을 위해<br>계좌번호를 남겨 둡니다.<br>너그러운 마음으로 양해 부탁드립니다.</p>
      <div class="acct">
        ${group('신랑 측', 'GROOM', W.accounts.groom)}
        ${group('신부 측', 'BRIDE', W.accounts.bride)}
      </div>
    </div>
  </section>`);

  // 엔딩: 천천히 올라가는 크레딧
  const credits = W.credits.length ? W.credits : [
    { k: '두 사람', v: [`${W.groom.name} · ${W.bride.name}`] },
    { k: '키워 주신 분들', v: [`${W.groom.father} · ${W.groom.mother}`, `${W.bride.father} · ${W.bride.mother}`] },
    { k: '함께한 사람들', v: ['두 사람의 계절마다', '곁에 있어 준 모든 분들'] },
    ...(W.musicTitle ? [{ k: '음악', v: [W.musicTitle] }] : []),
    { k: '그리고', v: ['이 페이지를 열어 준', '바로 당신'] },
    { k: '다음 계절에서 만나요', v: [`${dateDots} ${timeKo}`, W.venue.name] },
  ];
  html.push(`
  <footer id="footer" class="forest no-bottom">
    <p class="ending" data-reveal>and our seasons go on</p>
    <p class="end-thanks" data-reveal style="--d:.15s">저희의 시작을 축복해 주셔서 감사합니다</p>
    <div class="credits" id="credits" data-reveal style="--d:.25s" role="button" tabindex="0" aria-label="엔딩 크레딧, 누르면 다시 재생">
      <div class="roll">${credits.map((c) => `<div class="cr"><p class="ck">${esc(c.k)}</p><p class="cv">${c.v.map(esc).join('<br>')}</p></div>`).join('')}</div>
    </div>
    <p class="sig">${esc(W.groom.name)}<i>&amp;</i>${esc(W.bride.name)}</p>
    <div class="share">
      <button type="button" id="shareBtn">공유하기</button>
      <button type="button" data-copy="${esc(location.href.split('#')[0])}" data-msg="링크를 복사했어요">링크 복사</button>
    </div>
    <p class="copy">MADE BY SOYEON, WITH JINHYOUNG</p>
  </footer>`);

  $('#app').innerHTML = html.join('');
  document.title = `${W.groom.name} ♥ ${W.bride.name} 결혼합니다`;

  /* ---------------- D-day / 카운트다운 ---------------- */
  const now = new Date(new Date().toLocaleString('en-US', KST));
  const diff = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
  $('#dday').innerHTML = diff > 0 ? `${esc(W.groom.nick)}와 ${esc(W.bride.nick)}의 결혼식까지` : diff === 0 ? '오늘, 저희 결혼합니다' : `함께한 지 <b>${-diff}</b>일째`;
  const countEl = $('#count');
  const tick = () => {
    const ms = date.getTime() - Date.now();
    if (ms <= 0) { countEl.hidden = true; return; }
    const s = Math.floor(ms / 1000);
    const parts = [[Math.floor(s / 86400), 'DAYS'], [Math.floor(s / 3600) % 24, 'HOURS'], [Math.floor(s / 60) % 60, 'MIN'], [s % 60, 'SEC']];
    if (!countEl.children.length) countEl.innerHTML = parts.map(([, l]) => `<div><b></b><small>${l}</small></div>`).join('');
    parts.forEach(([v], i) => {
      const el = countEl.children[i].firstChild;
      const t = pad(v);
      if (el.textContent !== t) el.textContent = t;
    });
  };
  tick();
  setInterval(tick, 1000);

  /* ---------------- 첫 화면: 일러스트 + 손글씨 ---------------- */
  const I = W.intro;
  $('#introArt').innerHTML = I.illustration ? `<img src="${esc(I.illustration)}" alt="두 사람의 일러스트">` : '<div class="ph" aria-hidden="true"></div>';
  const hand = $('#introHand');
  const STEP = 1.05;
  let handTime;
  if (I.handwriting) {
    // 같은 그림을 줄 수만큼 겹쳐 두고, 줄마다 왼쪽에서 오른쪽으로 차례로 드러낸다
    const n = Math.max(1, I.handwritingLines | 0);
    hand.innerHTML = `<div class="hand-img" role="img" aria-label="${esc(I.lines.map(names).join(' '))}">${Array.from({ length: n }, (_, i) =>
      `<img src="${esc(I.handwriting)}" alt="" style="--t:${(i * 100) / n}%;--b:${((n - i - 1) * 100) / n}%;--dl:${0.6 + i * STEP}s">`).join('')}</div>`;
    handTime = 0.6 + n * STEP;
  } else {
    hand.innerHTML = `<div class="hand-text">${I.lines.map((l, i) => `<p style="--dl:${0.6 + i * STEP}s">${esc(names(l))}</p>`).join('')}</div>`;
    handTime = 0.6 + I.lines.length * STEP;
  }
  requestAnimationFrame(() => requestAnimationFrame(() => hand.firstElementChild.classList.add('in')));
  setTimeout(() => $('#openBtn').classList.add('in'), reduce ? 0 : handTime * 1000 + 200);

  const audio = W.music ? new Audio(W.music) : null;
  const musicBtn = $('#musicBtn');
  if (audio) {
    audio.loop = true;
    musicBtn.addEventListener('click', () => (audio.paused ? audio.play().catch(() => {}) : audio.pause()));
    audio.addEventListener('play', () => { musicBtn.classList.add('on'); musicBtn.setAttribute('aria-label', '배경 음악 끄기'); });
    audio.addEventListener('pause', () => { musicBtn.classList.remove('on'); musicBtn.setAttribute('aria-label', '배경 음악 켜기'); });
  }
  $('#openBtn').addEventListener('click', () => {
    const intro = $('#intro');
    window.scrollTo(0, 0);
    intro.classList.add('opening'); // 손글씨와 버튼이 먼저 사라지고
    intro.classList.add('gone'); // 이어서 일러스트가 사진으로 녹아든다
    document.documentElement.classList.remove('locked');
    setTimeout(() => document.body.classList.add('opened'), reduce ? 0 : 500);
    if (audio) { musicBtn.hidden = false; audio.play().catch(() => {}); }
  });

  /* ---------------- 스크롤 등장 ---------------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  $$('[data-reveal]').forEach((el) => (reduce ? el.classList.add('in') : io.observe(el)));

  /* ---------------- 장면: 하나씩 스르륵 + 사진 자동 넘김 ---------------- */
  let pageScrolling = 0;
  addEventListener('scroll', () => { pageScrolling = Date.now(); }, { passive: true });
  $$('.chapter').forEach((ch, ci) => {
    const list = shots(W.chapters[ci]);
    const track = $('.reel-track', ch);
    const cap = $('.reel-cap', ch);
    const dots = $$('.dots button', ch);
    let at = 0;
    let timer = null;
    let visible = false;
    let auto = 0;
    const mark = (i) => {
      at = i;
      dots.forEach((dot, j) => dot.classList.toggle('on', i === j));
      cap.style.opacity = 0;
      setTimeout(() => { cap.textContent = list[i].cap || ''; cap.style.opacity = 1; }, 200);
    };
    const go = (i) => { auto = Date.now() + 800; track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }); mark(i); };
    const run = () => {
      clearTimeout(timer);
      if (!visible || reduce || list.length < 2) return;
      timer = setTimeout(() => {
        if (Date.now() - pageScrolling < 700) { run(); return; }
        go((at + 1) % list.length);
        run();
      }, 3600);
    };
    let idle;
    track.addEventListener('scroll', () => {
      if (Date.now() < auto) return;
      clearTimeout(timer);
      clearTimeout(idle);
      idle = setTimeout(() => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        if (i !== at) mark(i);
        run();
      }, 180);
    }, { passive: true });
    dots.forEach((dot, j) => dot.addEventListener('click', () => { go(j); run(); }));

    new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting && e.intersectionRatio > 0.25) ch.classList.add('in');
      visible = e.intersectionRatio > 0.4;
      run();
    }), { threshold: [0, 0.25, 0.4, 0.7] }).observe(ch);
    if (reduce) ch.classList.add('in');
  });

  /* ---------------- 갤러리 ---------------- */
  const galTrack = $('#galTrack');
  const slides = $$('button', galTrack);
  const galIndex = () => {
    const x = galTrack.scrollLeft;
    let best = 0;
    slides.forEach((s, i) => { if (Math.abs(s.offsetLeft - slides[0].offsetLeft - x) < Math.abs(slides[best].offsetLeft - slides[0].offsetLeft - x)) best = i; });
    return best;
  };
  const galUpdate = () => {
    const max = galTrack.scrollWidth - galTrack.clientWidth;
    const i = max > 0 && galTrack.scrollLeft >= max - 4 ? slides.length - 1 : galIndex();
    $('#galCount').innerHTML = `<b>${pad(i + 1)}</b> / ${pad(slides.length)}`;
    $('#galProg').style.width = `${max > 0 ? (galTrack.scrollLeft / max) * 100 : 100}%`;
  };
  const galGo = (dir) => {
    const i = Math.min(slides.length - 1, Math.max(0, galIndex() + dir));
    galTrack.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: 'smooth' });
  };
  galTrack.addEventListener('scroll', galUpdate, { passive: true });
  $('#galPrev').addEventListener('click', () => galGo(-1));
  $('#galNext').addEventListener('click', () => galGo(1));
  galUpdate();

  /* ---------------- 계좌 펼치기 ---------------- */
  $$('.acct details').forEach((d) => {
    const body = $('.acct-body', d);
    let anim;
    $('summary', d).addEventListener('click', (e) => {
      e.preventDefault();
      if (anim) anim.cancel();
      const opening = !d.open;
      if (reduce) { d.open = opening; return; }
      if (opening) d.open = true;
      const h = body.scrollHeight;
      anim = body.animate(
        opening ? [{ height: '0px', opacity: 0 }, { height: `${h}px`, opacity: 1 }] : [{ height: `${h}px`, opacity: 1 }, { height: '0px', opacity: 0 }],
        { duration: opening ? 480 : 360, easing: 'cubic-bezier(.3,.7,.2,1)' },
      );
      anim.onfinish = () => { anim = null; if (!opening) d.open = false; };
    });
  });

  /* ---------------- 안내 섹션: 접힌 상태 기준으로 세로 가운데 ----------------
     위 여백을 한 번 계산해 고정해 두면, 펼칠 때는 아래로만 늘어나 위쪽이 흔들리지 않는다. */
  const info = $('#info');
  let infoW = 0;
  const centerInfo = () => {
    if (info.querySelector('.acct details[open]') || innerWidth === infoW) return;
    infoW = innerWidth;
    const kids = [...info.children];
    const first = kids[0], last = kids[kids.length - 1];
    const h = last.offsetTop + last.offsetHeight - first.offsetTop;
    const vh = document.documentElement.clientHeight;
    const pb = parseFloat(getComputedStyle(info).paddingBottom);
    info.style.paddingTop = `${Math.max(pb, Math.round((vh - h) / 2))}px`;
  };
  centerInfo();
  document.fonts && document.fonts.ready.then(() => { infoW = 0; centerInfo(); });
  addEventListener('resize', centerInfo);

  /* ---------------- 엔딩 크레딧 ---------------- */
  const footer = $('#footer');
  const replay = () => { footer.classList.remove('rolling'); requestAnimationFrame(() => requestAnimationFrame(() => footer.classList.add('rolling'))); };
  // 크레딧이 화면 안쪽까지 충분히 올라왔을 때 시작하고,
  // 화면 밖으로 완전히 벗어나면 되감아 두었다가 다시 오면 처음부터 재생
  let rolled = false;
  new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting && !rolled) { rolled = true; replay(); }
  }), { threshold: 1, rootMargin: '0px 0px -18% 0px' }).observe($('#credits'));
  new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) { rolled = false; footer.classList.remove('rolling'); }
  }), { threshold: 0 }).observe($('#credits'));
  $('#credits').addEventListener('click', replay);
  $('#credits').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });

  /* ---------------- 누르는 곳마다 나뭇잎 ---------------- */
  const leafLayer = Object.assign(document.createElement('div'), { className: 'leaf-layer' });
  leafLayer.setAttribute('aria-hidden', 'true');
  document.body.append(leafLayer);
  const rand = (a, b) => a + Math.random() * (b - a);
  document.addEventListener('click', (e) => {
    if (reduce || !lb.hidden || !e.isTrusted) return;
    const dark = !!document.elementFromPoint(e.clientX, e.clientY)?.closest('.forest');
    // 바람에 실려 천천히 내려앉는 잎 몇 장
    const n = Math.round(rand(2, 4));
    for (let i = 0; i < n; i++) {
      const leaf = document.createElement('i');
      const size = rand(8, 13);
      leaf.style.cssText = `left:${e.clientX + rand(-24, 24)}px;top:${e.clientY + rand(-18, 6)}px;width:${size}px;height:${size}px;background:${dark ? (i % 2 ? '#B9CBA8' : '#93AC86') : (i % 2 ? '#5E7A55' : '#93AC86')}`;
      leafLayer.append(leaf);
      const drift = rand(-40, 40);
      const sway = rand(14, 26) * (Math.random() < 0.5 ? -1 : 1);
      const fall = rand(150, 230);
      const r0 = rand(0, 360);
      const kf = [];
      for (let k = 0; k <= 6; k++) {
        const t = k / 6;
        kf.push({
          transform: `translate(calc(-50% + ${drift * t + Math.sin(t * Math.PI * 2) * sway}px), calc(-50% + ${fall * t}px)) rotate(${r0 + Math.sin(t * Math.PI * 2) * 40 + t * 60}deg)`,
          opacity: k === 0 ? 0 : k === 1 ? 0.75 : k === 6 ? 0 : 0.75 - t * 0.25,
          offset: t,
        });
      }
      leaf.animate(kf, { duration: rand(4200, 5600), delay: i * 140, easing: 'cubic-bezier(.33,.1,.5,1)', fill: 'backwards' }).onfinish = () => leaf.remove();
    }
  });

  /* ---------------- 복사 / 공유 ---------------- */
  let toastTimer;
  const toast = (msg) => {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('on'), 1800);
  };
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: text });
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.append(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove(); return ok;
    }
  };
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const ok = await copy(b.dataset.copy);
    if (b.classList.contains('copy-btn') && ok) {
      const label = $('span', b);
      b.classList.add('done');
      label.textContent = '복사됨';
      setTimeout(() => { b.classList.remove('done'); label.textContent = '복사'; }, 1600);
    }
    toast(ok ? b.dataset.msg : '복사하지 못했어요');
  });
  $('#shareBtn').addEventListener('click', async () => {
    const data = { title: document.title, text: `${dateDots} ${timeKo} · ${W.venue.name}`, url: location.href.split('#')[0] };
    if (navigator.share) { try { await navigator.share(data); return; } catch (err) { if (err.name === 'AbortError') return; } }
    toast((await copy(data.url)) ? '링크를 복사했어요' : '복사하지 못했어요');
  });

  $('.cv-cue').addEventListener('click', () => {
    const next = $('#cover').nextElementSibling;
    if (next) slowScroll(next.getBoundingClientRect().top + scrollY, 1600);
  });
  function slowScroll(to, dur) {
    const from = scrollY, dist = to - from;
    if (reduce || !dist) return window.scrollTo(0, to);
    const root = document.documentElement, prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    let start = null, stop = false;
    const cancel = () => { stop = true; };
    const opts = { passive: true, once: true };
    ['wheel', 'touchstart', 'keydown'].forEach((t) => addEventListener(t, cancel, opts));
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now) => {
      if (start === null) start = now;
      const t = Math.min((now - start) / dur, 1);
      if (!stop) window.scrollTo(0, from + dist * ease(t));
      if (t < 1 && !stop) requestAnimationFrame(step);
      else {
        root.style.scrollBehavior = prev;
        ['wheel', 'touchstart', 'keydown'].forEach((t2) => removeEventListener(t2, cancel, opts));
      }
    };
    requestAnimationFrame(step);
  }

  /* ---------------- 크게 보기 ---------------- */
  const lb = $('#lightbox');
  const stage = $('.lb-stage', lb);
  let cur = 0;
  const show = (i) => {
    cur = (i + gallery.length) % gallery.length;
    stage.innerHTML = photo(gallery[cur], `갤러리 사진 ${cur + 1}`);
    $('.lb-count', lb).textContent = `${cur + 1} / ${gallery.length}`;
  };
  const close = () => { lb.hidden = true; document.documentElement.classList.remove('locked'); };
  slides.forEach((b) => b.addEventListener('click', () => { show(+b.dataset.idx); lb.hidden = false; document.documentElement.classList.add('locked'); }));
  $('.lb-close', lb).addEventListener('click', close);
  $('.prev', lb).addEventListener('click', () => show(cur - 1));
  $('.next', lb).addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target === stage) close(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  let sx = null;
  lb.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    sx = null;
  });
})();
