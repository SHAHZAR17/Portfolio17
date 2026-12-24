/* Settings editor — every field of js/config.js, editable. */
(function () {
  let C;
  try { C = JSON.parse(localStorage.getItem('portfolioConfigOverride')) || structuredClone(window.PORTFOLIO_CONFIG); }
  catch (e) { C = structuredClone(window.PORTFOLIO_CONFIG); }
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const editor = document.getElementById('editor');
  const status = document.getElementById('status');

  const text = (label, path, val, area) => `
    <div><label>${label}</label>${area
      ? `<textarea data-path="${path}">${esc(val)}</textarea>`
      : `<input type="text" data-path="${path}" value="${esc(val)}">`}</div>`;
  const color = (label, path, val) => `
    <div><label>${label}</label><input type="color" data-path="${path}" value="${esc(val)}"></div>`;

  function listSection(title, hint, key, fields, blank) {
    const items = C[key].map((item, i) => `
      <div class="item"><div class="item-head"><b>${esc(item.title || item.label || item.step || ('Item ' + (i + 1)))}</b>
      <span><button class="btn btn-sm" data-move="${key}:${i}:-1">↑</button>
      <button class="btn btn-sm" data-move="${key}:${i}:1">↓</button>
      <button class="btn btn-sm btn-danger" data-remove="${key}:${i}">Remove</button></span></div>
      <div class="row">${fields.map(([label, f, area]) => text(label, `${key}.${i}.${f}`, item[f], area)).join('')}</div></div>`).join('');
    return `<div class="card"><h2>${title}</h2><p class="hint">${hint}</p>${items}
      <button class="btn" data-add="${key}">＋ Add</button></div>`;
  }

  function render() {
    editor.innerHTML = `
    <div class="card"><h2>👤 Person &amp; hero</h2><p class="hint">Your name, role, photo and the first screen clients see.</p>
      <div class="row">${text('First name(s)', 'person.firstName', C.person.firstName)}${text('Last name', 'person.lastName', C.person.lastName)}</div>
      <div class="row">${text('Initials (logo)', 'person.initials', C.person.initials)}${text('Role', 'person.role', C.person.role)}</div>
      ${text('Tagline', 'person.tagline', C.person.tagline, true)}
      <div class="row">${text('Availability badge', 'person.availability', C.person.availability)}${text('Location', 'person.location', C.person.location)}</div>
      <div class="row">${text('Email', 'person.email', C.person.email)}${text('Photo path or URL', 'person.photo', C.person.photo)}</div>
      ${text('About heading', 'person.aboutHeading', C.person.aboutHeading)}
      ${text('About — paragraph 1', 'person.about', C.person.about, true)}
      ${text('About — paragraph 2', 'person.about2', C.person.about2, true)}
    </div>

    <div class="card"><h2>🎨 Site &amp; colours</h2><p class="hint">Browser title, search description and the colour theme.</p>
      ${text('Page title', 'site.title', C.site.title)}
      ${text('Search description', 'site.description', C.site.description, true)}
      <div class="row3">${color('Accent colour 1', 'site.accent', C.site.accent)}${color('Accent colour 2', 'site.accent2', C.site.accent2)}${color('Background', 'site.background', C.site.background)}</div>
      ${text('Scrolling marquee (comma separated)', '__marquee', C.marquee.join(', '))}
      ${text('Skills (comma separated)', '__skills', C.skills.join(', '))}
    </div>

    ${listSection('📊 Stats', 'The four numbers under the hero. Put your real numbers here.', 'stats',
      [['Value (number)', 'value'], ['Suffix (+, %, h…)', 'suffix'], ['Label', 'label']])}

    <div class="card"><h2>🎬 Video section</h2><p class="hint">Section heading and your Drive folder link.</p>
      <div class="row">${text('Heading', 'videosHeading', C.videosHeading)}${text('Sub-heading', 'videosSub', C.videosSub)}</div>
      ${text('Google Drive folder link', 'driveFolder', C.driveFolder)}
    </div>
    ${listSection('🎞 Videos', 'Each video plays inside the site from Google Drive. Paste the Drive file ID (see note at the bottom).', 'videos',
      [['Title', 'title'], ['Category', 'category'], ['Drive file ID', 'driveId'], ['Original filename', 'file'], ['Description', 'note', true]])}

    <div class="card"><h2>🧰 Services section</h2><p class="hint"></p>
      <div class="row">${text('Heading', 'servicesHeading', C.servicesHeading)}${text('Sub-heading', 'servicesSub', C.servicesSub)}</div></div>
    ${listSection('Services', 'What clients can hire you for.', 'services',
      [['Icon (emoji)', 'icon'], ['Title', 'title'], ['Description', 'text', true]])}

    <div class="card"><h2>🪜 Process</h2><p class="hint"></p>
      ${text('Heading', 'processHeading', C.processHeading)}</div>
    ${listSection('Process steps', 'How working with you goes, step by step.', 'process',
      [['Step number', 'step'], ['Title', 'title'], ['Description', 'text', true]])}

    <div class="card"><h2>📣 Closing call-to-action</h2><p class="hint">The final “hire me” block.</p>
      ${text('Heading', 'ctaHeading', C.ctaHeading)}
      ${text('Text', 'ctaText', C.ctaText, true)}
    </div>
    <div class="card"><h2>📦 Packages &amp; FAQ headings</h2><p class="hint"></p>
      <div class="row">${text('Packages heading', 'packagesHeading', C.packagesHeading)}${text('Packages sub-heading', 'packagesSub', C.packagesSub)}</div>
      ${text('FAQ heading', 'faqHeading', C.faqHeading)}</div>
    ${listSection('📦 Packages', 'Features separated by | character.', 'packages',
      [['Name', 'name'], ['Badge / price text', 'price'], ['Features (| separated)', 'features', true]])}
    ${listSection('❓ FAQs', 'Questions clients ask, answered.', 'faqs',
      [['Question', 'q'], ['Answer', 'a', true]])}
    ${listSection('🔗 Social links', 'Footer links — GitHub, LinkedIn, Upwork, email…', 'socials',
      [['Label', 'label'], ['URL', 'url']])}
    `;
    bind();
  }

  function setPath(path, value) {
    if (path === '__marquee') { C.marquee = value.split(',').map((s) => s.trim()).filter(Boolean); return; }
    if (path === '__skills') { C.skills = value.split(',').map((s) => s.trim()).filter(Boolean); return; }
    const parts = path.split('.');
    let obj = C;
    for (let i = 0; i < parts.length - 1; i++) obj = obj[parts[i]];
    obj[parts[parts.length - 1]] = value;
  }

  const blanks = {
    stats: { value: '0', suffix: '+', label: 'New stat' },
    videos: { title: 'New video', category: 'Category', driveId: '', file: '', note: '' },
    services: { icon: '✨', title: 'New service', text: '' },
    process: { step: '05', title: 'New step', text: '' },
    packages: { name: 'New package', price: 'Request a quote', features: 'Feature one|Feature two' },
    faqs: { q: 'New question?', a: '' },
    socials: { label: 'Link', url: 'https://' }
  };

  function bind() {
    editor.querySelectorAll('[data-path]').forEach((el) => {
      el.addEventListener('input', () => { setPath(el.dataset.path, el.value); status.textContent = 'Unsaved changes'; });
    });
    editor.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => {
      C[b.dataset.add].push(structuredClone(blanks[b.dataset.add])); render();
    }));
    editor.querySelectorAll('[data-remove]').forEach((b) => b.addEventListener('click', () => {
      const [key, i] = b.dataset.remove.split(':');
      if (confirm('Remove this item?')) { C[key].splice(+i, 1); render(); }
    }));
    editor.querySelectorAll('[data-move]').forEach((b) => b.addEventListener('click', () => {
      const [key, i, d] = b.dataset.move.split(':');
      const j = +i + +d;
      if (j < 0 || j >= C[key].length) return;
      [C[key][+i], C[key][j]] = [C[key][j], C[key][+i]]; render();
    }));
  }

  function configFileText() {
    return '/* Shahzar Portfolio — edited via admin.html (Site Settings). */\nwindow.PORTFOLIO_CONFIG = ' +
      JSON.stringify(C, null, 2) + ';\n';
  }
  function save() {
    localStorage.setItem('portfolioConfigOverride', JSON.stringify(C));
    status.textContent = '✓ Saved — preview updated on this device';
  }
  document.getElementById('saveBtn').addEventListener('click', save);
  document.getElementById('exportBtn').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([configFileText()], { type: 'text/javascript' }));
    a.download = 'config.js'; a.click(); URL.revokeObjectURL(a.href);
    status.textContent = '✓ config.js downloaded — replace js/config.js in the repo';
  });
  document.getElementById('importFile').addEventListener('change', async (e) => {
    const file = e.target.files[0]; if (!file) return;
    const txt = await file.text();
    try {
      const json = txt.includes('window.PORTFOLIO_CONFIG')
        ? txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1) : txt;
      C = JSON.parse(json); render(); save();
    } catch (err) { alert('Could not read that file: ' + err.message); }
  });
  document.getElementById('resetBtn').addEventListener('click', () => {
    if (!confirm('Reset all settings to the published version?')) return;
    localStorage.removeItem('portfolioConfigOverride');
    C = structuredClone(window.PORTFOLIO_CONFIG); render();
    status.textContent = '✓ Reset to published version';
  });

  /* Publish straight to GitHub via API */
  const gh = (id) => document.getElementById(id);
  ['ghOwner', 'ghRepo', 'ghBranch'].forEach((id) => {
    gh(id).value = localStorage.getItem('portfolio-' + id) || gh(id).value;
    gh(id).addEventListener('input', () => localStorage.setItem('portfolio-' + id, gh(id).value));
  });
  gh('publishBtn').addEventListener('click', async () => {
    const out = gh('publishStatus');
    const owner = gh('ghOwner').value.trim(), repo = gh('ghRepo').value.trim(),
          branch = gh('ghBranch').value.trim() || 'main', token = gh('ghToken').value.trim();
    if (!owner || !repo || !token) { out.textContent = 'Fill in owner, repo and token first.'; return; }
    save();
    out.textContent = 'Publishing…';
    const api = `https://api.github.com/repos/${owner}/${repo}/contents/js/config.js`;
    const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
    try {
      const cur = await fetch(api + '?ref=' + encodeURIComponent(branch), { headers });
      const sha = cur.ok ? (await cur.json()).sha : undefined;
      const content = btoa(unescape(encodeURIComponent(configFileText())));
      const res = await fetch(api, {
        method: 'PUT', headers,
        body: JSON.stringify({ message: 'Update portfolio settings via admin panel', content, branch, sha })
      });
      if (!res.ok) throw new Error((await res.json()).message || res.status);
      localStorage.removeItem('portfolioConfigOverride');
      out.textContent = '✓ Published! GitHub Pages will update in ~1 minute.';
    } catch (err) { out.textContent = '✗ ' + err.message; }
  });

  render();
})();
