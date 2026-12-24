/* Renders the whole site from js/config.js (admin.html edits it). */
(function () {
  let C = window.PORTFOLIO_CONFIG;
  try {
    const saved = localStorage.getItem('portfolioConfigOverride');
    if (saved) C = JSON.parse(saved);
  } catch (e) { /* use file config */ }
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

  document.title = C.site.title;
  document.documentElement.style.setProperty('--blue', C.site.accent);
  document.documentElement.style.setProperty('--violet', C.site.accent2);
  document.documentElement.style.setProperty('--bg', C.site.background);

  const full = C.person.firstName + ' ' + C.person.lastName;
  $('brandMark').textContent = C.person.initials;
  $('footMark').textContent = C.person.initials;
  $('brandName').textContent = full;
  $('footName').textContent = full;
  $('footCopy').textContent = full;
  $('footRole').textContent = C.person.role;
  $('heroAvailability').textContent = '● ' + C.person.availability;
  $('heroFirst').textContent = C.person.firstName;
  $('heroLast').textContent = C.person.lastName;
  $('heroRole').textContent = C.person.role;
  $('heroTagline').textContent = C.person.tagline;
  $('heroMeta').textContent = '📍 ' + C.person.location + '  ·  ✉ ' + C.person.email;
  $('heroPhoto').src = C.person.photo;
  $('heroPhoto').alt = 'Portrait of ' + full;
  $('heroBadge').textContent = C.person.availability;
  $('year').textContent = new Date().getFullYear();

  const items = [...C.marquee, ...C.marquee];
  $('marqueeTrack').innerHTML = items.map((t) => `<span>${esc(t)}</span><span class="dot">✦</span>`).join('');

  $('stats').innerHTML = C.stats.map((s) => `
    <div class="stat-card"><p class="stat-number" data-count="${esc(s.value)}" data-suffix="${esc(s.suffix)}">0</p><p class="stat-label">${esc(s.label)}</p></div>`).join('');

  $('videosHeading').textContent = C.videosHeading;
  $('videosSub').textContent = C.videosSub;
  $('driveFolderLink').href = C.driveFolder;
  $('ctaDrive').href = C.driveFolder;

  $('videoGrid').innerHTML = C.videos.map((v, i) => {
    const thumb = v.driveId ? `https://drive.google.com/thumbnail?id=${encodeURIComponent(v.driveId)}&sz=w1000` : '';
    return `<article class="video-card" data-index="${i}" tabindex="0" role="button" aria-label="Play ${esc(v.title)}">
      <div class="video-thumb">${thumb ? `<img src="${thumb}" alt="${esc(v.title)} thumbnail" loading="lazy" onerror="this.remove()">` : ''}
        <span class="play-btn">▶</span><span class="video-cat">${esc(v.category)}</span></div>
      <div class="video-meta"><h3>${esc(v.title)}</h3><p>${esc(v.note)}</p></div></article>`;
  }).join('');

  const modal = $('videoModal');
  function openVideo(i) {
    const v = C.videos[i];
    $('modalTitle').textContent = v.title;
    $('modalNote').textContent = v.note;
    $('modalFrame').innerHTML = v.driveId
      ? `<iframe src="https://drive.google.com/file/d/${encodeURIComponent(v.driveId)}/preview" allow="autoplay; fullscreen" allowfullscreen title="${esc(v.title)}"></iframe>`
      : `<div class="modal-fallback"><p>This edit lives in the Drive folder.</p><a class="btn btn-primary" href="${esc(C.driveFolder)}" target="_blank" rel="noopener">Watch on Google Drive ↗</a></div>`;
    modal.hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeVideo() { modal.hidden = true; $('modalFrame').innerHTML = ''; document.body.style.overflow = ''; }
  document.querySelectorAll('.video-card').forEach((card) => {
    card.addEventListener('click', () => openVideo(+card.dataset.index));
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openVideo(+card.dataset.index); } });
  });
  $('modalClose').addEventListener('click', closeVideo);
  const sr = $('showreelBtn'); if (sr) sr.addEventListener('click', () => openVideo(0));
  modal.addEventListener('click', (e) => { if (e.target === modal) closeVideo(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeVideo(); });

  $('servicesHeading').textContent = C.servicesHeading;
  $('servicesSub').textContent = C.servicesSub;
  $('servicesGrid').innerHTML = C.services.map((s) => `
    <article class="service-card"><span class="service-icon">${esc(s.icon)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join('');

  $('skillsRow').innerHTML = C.skills.map((s) => `<span class="skill">${esc(s)}</span>`).join('');

  $('aboutHeading').textContent = C.person.aboutHeading;
  $('aboutText').textContent = C.person.about;
  $('aboutText2').textContent = C.person.about2;

  $('processHeading').textContent = C.processHeading;
  $('processGrid').innerHTML = C.process.map((p) => `
    <article class="process-card"><span class="process-step">${esc(p.step)}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></article>`).join('');

  $('packagesHeading').textContent = C.packagesHeading;
  $('packagesSub').textContent = C.packagesSub;
  $('packagesGrid').innerHTML = C.packages.map((pk) => `
    <article class="service-card package-card"><p class="work-stack">${esc(pk.price)}</p><h3>${esc(pk.name)}</h3>
    <ul class="package-features">${pk.features.split('|').map((f) => `<li>${esc(f.trim())}</li>`).join('')}</ul>
    <a class="btn btn-outline" href="#book">Book this package</a></article>`).join('');
  $('faqHeading').textContent = C.faqHeading;
  $('faqList').innerHTML = C.faqs.map((f) => `
    <details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
  $('contactEmail').textContent = C.person.email;
  $('contactEmail').href = 'mailto:' + C.person.email;
  $('contactLocation').textContent = C.person.location;
  $('contactAvailability').textContent = C.person.availability;
  $('contactSocials').innerHTML = C.socials.map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join('');
  $('bookForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const subject = encodeURIComponent('Video editing booking — ' + d.get('type'));
    const body = encodeURIComponent(
      'Name: ' + d.get('name') + '\nProject type: ' + d.get('type') +
      '\nDeadline: ' + (d.get('deadline') || '-') +
      '\nFootage link: ' + (d.get('footage') || '-') +
      '\n\nAbout the project:\n' + (d.get('details') || '-'));
    location.href = 'mailto:' + C.person.email + '?subject=' + subject + '&body=' + body;
  });

  $('ctaHeading').textContent = C.ctaHeading;
  $('ctaText').textContent = C.ctaText;
  $('ctaEmail').href = 'mailto:' + C.person.email;
  $('ctaEmail').textContent = '✉ ' + C.person.email;
  $('socialsRow').innerHTML = C.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('');

  /* nav, progress, reveal, counters */
  const nav = $('mainNav'), toggle = $('navToggle');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('is-open')));
  addEventListener('scroll', () => {
    const h = document.documentElement;
    $('scrollProgress').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  }, { passive: true });

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-visible'); io.unobserve(e.target);
    e.target.querySelectorAll('.stat-number').forEach((el) => {
      const target = parseFloat(el.dataset.count), suffix = el.dataset.suffix || '';
      if (reduced || isNaN(target)) { el.textContent = el.dataset.count + suffix; return; }
      const t0 = performance.now();
      (function tick(t) {
        const p = Math.min((t - t0) / 1400, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }), { threshold: 0.12 });
  document.querySelectorAll('[data-animate]').forEach((el) => io.observe(el));
})();
