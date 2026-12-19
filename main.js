(() => {
  const W = window.WEDDING;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const photo = (src, alt = '') => (src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : '<div class="ph" aria-hidden="true"></div>');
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
  const monthEn = new Intl.DateTimeFormat('en-US', { ...KST, month: 'long' }).format(date).toUpperCase();

  /* ---------------- 그리기 ---------------- */
  const html = [];

  // 표지: 사진 + 큰 날짜 + 캐릭터
  html.push(`
  <section id="cover">
    <div class="cv-img">
      ${photo(W.cover.photo, '두 사람의 사진')}
      <p class="cv-script">We are getting married</p>
      <p class="cv-date" aria-label="${m}월 ${d}일">${[...mmdd].map((c) => `<span>${c}</span>`).join('')}</p>
    </div>
    <div class="cv-char">${W.cover.character ? `<img src="${esc(W.cover.character)}" alt="두 사람 캐릭터">` : '<span class="slot">우리 캐릭터<br>자리</span>'}</div>
    <div class="cv-info">
      <div data-reveal>
        <h1 class="cv-names">${esc(W.groom.name)}<i>&amp;</i>${esc(W.bride.name)}</h1>
        <p class="cv-phrase">${esc(W.cover.phrase)}</p>
      </div>
      <div class="cv-right" data-reveal style="--d:.15s">
        <div class="cv-rule"></div>
        <p class="cv-when">${y}. ${pad(m)}. ${pad(d)} ${dowEn.slice(0, 3)} ${timeEn}<br>${esc(W.venue.en)}</p>
      </div>
    </div>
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
  const person = (p, label) => `<div class="person" data-reveal>
      <p class="p-label">${label}</p>
      <p class="p-name">${esc(p.name)}</p>
      <p class="p-par">${esc(p.father)} · ${esc(p.mother)}<small>의 ${esc(p.relation)}</small></p>
    </div>`;
  html.push(`
  <section id="people" class="sec center">
    <p class="label" data-reveal>GROOM &amp; BRIDE</p>
    <div class="people">${person(W.groom, 'GROOM')}<span class="amp" aria-hidden="true">&amp;</span>${person(W.bride, 'BRIDE')}</div>
  </section>`);

  // 장면별 이야기: 밤의 숲
  html.push(`
  <section id="story" class="sec forest">
    <p class="label" data-reveal>OUR STORY</p>
    <h2 class="title" data-reveal>우리가 걸어온 계절</h2>
    ${W.chapters.map((c, i) => {
      const pics = c.photos.length ? c.photos : [''];
      return `<article class="chapter${i % 2 ? ' alt' : ''}">
        <div class="ch-head" data-reveal>
          <p class="ch-no">${pad(i + 1)}</p>
          <p class="ch-kicker">CHAPTER</p>
          <h3>${esc(c.title)}</h3>
        </div>
        <div class="ch-media" data-reveal style="--d:.1s">
          <div class="reel"><div class="reel-track">${pics.map((p, j) => photo(p, `${c.title} ${j + 1}`)).join('')}</div></div>
          ${pics.length > 1 ? `<div class="dots">${pics.map((_, j) => `<button type="button" class="${j ? '' : 'on'}" aria-label="${j + 1}번째 사진"></button>`).join('')}</div>` : ''}
          ${c.caption ? `<p class="cap">${esc(c.caption)}</p>` : ''}
        </div>
        <p class="txt" data-reveal style="--d:.2s">${c.text.map(esc).join('<br>')}</p>
      </article>`;
    }).join('')}
  </section>`);

  // 갤러리: 크게 넘겨보기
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
  <section id="date" class="sec">
    <p class="label" data-reveal>THE DAY</p>
    <h2 class="title" data-reveal>그날, 이곳에서</h2>
    <div class="ticket" data-reveal style="--d:.1s">
      <div class="tk-main">
        <div class="tk-head"><span>WEDDING TICKET</span><span>NO. ${pad(m)}${pad(d)}</span></div>
        <p class="tk-date">${mmdd}</p>
        <p class="tk-sub">${y} · ${esc(dowEn)} · ${timeEn}</p>
        <dl class="tk-dl">
          <dt>DATE</dt><dd>${y}년 ${m}월 ${d}일 ${esc(dowKo)} ${timeKo}</dd>
          <dt>PLACE</dt><dd>${esc(W.venue.name)}${W.venue.hall ? ` ${esc(W.venue.hall)}` : ''}</dd>
        </dl>
      </div>
      <div class="tk-cut" aria-hidden="true"></div>
      <div class="tk-cal">
        <p class="cal-title">${monthEn} ${y}</p>
        <div class="cal" aria-label="${y}년 ${m}월 달력">${cells.join('')}</div>
        <p class="dday" id="dday"></p>
        <div class="count" id="count" aria-hidden="true"></div>
      </div>
    </div>
  </section>`);

  // 오시는 길 + 안내
  const q = encodeURIComponent(W.venue.name);
  html.push(`
  <section id="location" class="sec cream">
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
        ${W.venue.notice ? `<p class="notice">${esc(W.venue.notice)}</p>` : ''}
        <div class="ways">${W.transport.map((t) => `<div class="way"><h4>${esc(t.title)}</h4><div>${t.lines.map(esc).join('<br>')}</div></div>`).join('')}</div>
      </div>
    </div>
  </section>
  <section id="guide" class="sec cream">
    <p class="label" data-reveal>GUIDE</p>
    <div class="acc" data-reveal style="--d:.1s">
      ${W.guide.map((g) => `<details><summary>${esc(g.title)}</summary><div class="body"><p>${g.body.map(esc).join('<br>')}</p></div></details>`).join('')}
    </div>
  </section>`);

  // 마음 전하실 곳
  const acctList = (list) =>
    list.map((a) => `<div class="acct"><div><p class="who">${esc(a.role)}<b>${esc(a.name)}</b></p><p class="no">${esc(a.bank)} ${esc(a.number)}</p></div>
      <button type="button" data-copy="${esc(`${a.bank} ${a.number}`)}" data-msg="계좌번호를 복사했어요">복사</button></div>`).join('');
  html.push(`
  <section id="account" class="sec cream" style="padding-top:20px;padding-bottom:150px">
    <p class="label" data-reveal>WITH LOVE</p>
    <h2 class="title" data-reveal>마음 전하실 곳</h2>
    <p class="love-msg" data-reveal style="--d:.1s">참석이 어려우신 분들을 위해 계좌번호를 남겨 둡니다.<br>너그러운 마음으로 양해 부탁드립니다.</p>
    <div class="acc" data-reveal style="--d:.2s">
      <details><summary>신랑 측</summary><div class="body">${acctList(W.accounts.groom)}</div></details>
      <details><summary>신부 측</summary><div class="body">${acctList(W.accounts.bride)}</div></details>
    </div>
  </section>`);

  html.push(`
  <footer id="footer" class="forest no-bottom">
    <p class="pen" data-reveal>와주셔서 고맙습니다</p>
    <p class="msg" data-reveal style="--d:.1s">함께해 주시는 모든 분께<br>진심으로 감사드립니다.</p>
    <div class="share" data-reveal style="--d:.2s">
      <button type="button" id="shareBtn">공유하기</button>
      <button type="button" data-copy="${esc(location.href.split('#')[0])}" data-msg="링크를 복사했어요">링크 복사</button>
    </div>
    <p class="copy">${esc(W.groom.en)} &amp; ${esc(W.bride.en)} · ${y}.${mmdd}</p>
  </footer>`);

  $('#app').innerHTML = html.join('');
  document.title = `${W.groom.name} ♥ ${W.bride.name} 결혼합니다`;

  /* ---------------- D-day / 카운트다운 ---------------- */
  const target = date.getTime();
  const now = new Date(new Date().toLocaleString('en-US', KST));
  const diff = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
  $('#dday').innerHTML = diff > 0 ? `${esc(W.groom.name)} ♥ ${esc(W.bride.name)}의 결혼식까지` : diff === 0 ? '오늘, 저희 결혼합니다' : `함께한 지 <b>${-diff}</b>일째`;
  const countEl = $('#count');
  const tick = () => {
    const ms = target - Date.now();
    if (ms <= 0) { countEl.hidden = true; return; }
    const s = Math.floor(ms / 1000);
    const parts = [[Math.floor(s / 86400), 'DAYS'], [Math.floor(s / 3600) % 24, 'HOURS'], [Math.floor(s / 60) % 60, 'MIN'], [s % 60, 'SEC']];
    countEl.innerHTML = parts.map(([v, l]) => `<div><b>${pad(v)}</b><small>${l}</small></div>`).join('');
  };
  tick();
  setInterval(tick, 1000);

  /* ---------------- 인트로 ---------------- */
  const introLines = $('#introLines');
  introLines.innerHTML = W.intro.map((l) => `<p>${esc(names(l))}</p>`).join('');
  $$('p', introLines).forEach((p, i) => setTimeout(() => p.classList.add('in'), reduce ? 0 : 900 + i * 1000));
  setTimeout(() => $('#openBtn').classList.add('in'), reduce ? 0 : 900 + W.intro.length * 1000);

  const audio = W.music ? new Audio(W.music) : null;
  const musicBtn = $('#musicBtn');
  if (audio) {
    audio.loop = true;
    musicBtn.hidden = false;
    musicBtn.addEventListener('click', () => (audio.paused ? audio.play().catch(() => {}) : audio.pause()));
    audio.addEventListener('play', () => { musicBtn.classList.add('on'); musicBtn.setAttribute('aria-label', '배경 음악 끄기'); });
    audio.addEventListener('pause', () => { musicBtn.classList.remove('on'); musicBtn.setAttribute('aria-label', '배경 음악 켜기'); });
  }
  $('#openBtn').addEventListener('click', () => {
    $('#intro').classList.add('gone');
    document.body.classList.remove('locked');
    window.scrollTo(0, 0);
    requestAnimationFrame(() => document.body.classList.add('opened'));
    if (audio) audio.play().catch(() => {});
  });

  /* ---------------- 스크롤 등장 ---------------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  $$('[data-reveal]').forEach((el) => (reduce ? el.classList.add('in') : io.observe(el)));

  /* ---------------- 장면 사진 넘기기 ---------------- */
  $$('.chapter').forEach((ch) => {
    const track = $('.reel-track', ch);
    const dots = $$('.dots button', ch);
    if (!dots.length) return;
    track.addEventListener('scroll', () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      dots.forEach((dot, j) => dot.classList.toggle('on', i === j));
    }, { passive: true });
    dots.forEach((dot, j) => dot.addEventListener('click', () => track.scrollTo({ left: j * track.clientWidth, behavior: 'smooth' })));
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
    if (b) toast((await copy(b.dataset.copy)) ? b.dataset.msg : '복사하지 못했어요');
  });
  $('#shareBtn').addEventListener('click', async () => {
    const data = { title: document.title, text: `${y}. ${pad(m)}. ${pad(d)} ${timeKo} · ${W.venue.name}`, url: location.href.split('#')[0] };
    if (navigator.share) { try { await navigator.share(data); return; } catch (err) { if (err.name === 'AbortError') return; } }
    toast((await copy(data.url)) ? '링크를 복사했어요' : '복사하지 못했어요');
  });

  /* ---------------- 크게 보기 ---------------- */
  const lb = $('#lightbox');
  const stage = $('.lb-stage', lb);
  let cur = 0;
  const show = (i) => {
    cur = (i + gallery.length) % gallery.length;
    stage.innerHTML = photo(gallery[cur], `갤러리 사진 ${cur + 1}`);
    $('.lb-count', lb).textContent = `${cur + 1} / ${gallery.length}`;
  };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  slides.forEach((b) => b.addEventListener('click', () => { show(+b.dataset.idx); lb.hidden = false; document.body.style.overflow = 'hidden'; }));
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
