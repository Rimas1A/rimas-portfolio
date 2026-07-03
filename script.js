(() => {
  const state = {
    lang: localStorage.getItem('rimas-lang') || 'en',
    filter: 'all',
  };

  function t() { return CONTENT[state.lang]; }

  function setText(el, value) { el.textContent = value; }

  function resolvePath(obj, path) {
    return path.split('.').reduce((acc, key) => (acc ? acc[key] : undefined), obj);
  }

  function renderStaticText() {
    const c = t();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = c.dir;
    document.documentElement.style.setProperty('--display-font', c.displayFont);
    document.getElementById('lang-toggle').textContent = c.langBtn;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = resolvePath(c, el.getAttribute('data-i18n'));
      if (value != null) setText(el, value);
    });

    // Contact title needs a trailing accent-colored period.
    const contactTitleEl = document.querySelector('[data-i18n-html="contact.title"]');
    if (contactTitleEl) {
      const raw = c.contact.title.replace(/\.$/, '');
      contactTitleEl.innerHTML = `${raw}<span class="dot">.</span>`;
    }

    document.getElementById('contact-index').textContent = `05 ·`;
  }

  function renderSkills() {
    const L = state.lang;
    const grid = document.getElementById('skills-grid');
    grid.innerHTML = '';
    SKILLS_SRC.forEach((group) => {
      const g = group[L];
      const card = document.createElement('div');
      card.className = 'skill-card';
      card.setAttribute('data-reveal', '1');
      card.innerHTML = `
        <div class="skill-title"><span class="skill-dot"></span>${g.title}</div>
        <div class="skill-tags">${g.items.map((i) => `<span class="skill-tag">${i}</span>`).join('')}</div>
      `;
      grid.appendChild(card);
    });
    observeReveal(grid.querySelectorAll('[data-reveal]'));
  }

  function renderExperience() {
    const L = state.lang;
    const list = document.getElementById('experience-list');
    list.innerHTML = '';
    EXPERIENCE_SRC.forEach((exp) => {
      const e = exp[L];
      const row = document.createElement('div');
      row.className = 'exp-row';
      row.setAttribute('data-reveal', '1');
      row.innerHTML = `
        <div class="exp-period mono">${e.period}</div>
        <div>
          <div class="exp-role">${e.role}</div>
          <div class="exp-org">${e.org}</div>
          <div class="exp-note">${e.note}</div>
        </div>
      `;
      list.appendChild(row);
    });
    observeReveal(list.querySelectorAll('[data-reveal]'));
  }

  function renderFilters() {
    const L = state.lang;
    const wrap = document.getElementById('filters');
    wrap.innerHTML = '';
    FILTERS_SRC[L].forEach(([key, label]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-chip' + (state.filter === key ? ' active' : '');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        state.filter = key;
        renderFilters();
        renderProjects();
      });
      wrap.appendChild(btn);
    });
  }

  function renderProjects() {
    const L = state.lang;
    const grid = document.getElementById('projects-grid');
    grid.innerHTML = '';
    const list = PROJECTS_SRC.filter((p) => state.filter === 'all' || p.cats.includes(state.filter));
    list.forEach((p) => {
      const d = p[L];
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        ${p.hasImage ? `
        <div class="project-media">
          <div class="img-slot rect" data-slot-id="${p.slotId}" data-placeholder-en="${p.en.slotHint}" data-placeholder-ar="${p.ar.slotHint}" style="width:100%; height:200px;"></div>
          ${d.award ? `<div class="award-ribbon">🥇 ${d.award}</div>` : ''}
        </div>` : ''}
        <div class="project-body">
          <h3 class="project-title">${d.title}</h3>
          <p class="project-desc">${d.desc}</p>
          <div class="project-tags">${d.tags.map((tag) => `<span class="project-tag mono">${tag}</span>`).join('')}</div>
        </div>
      `;
      grid.appendChild(card);
    });
    initImageSlots(grid.querySelectorAll('.img-slot'));
  }

  function renderSocials() {
    const wrap = document.getElementById('socials');
    wrap.innerHTML = '';
    SOCIALS.forEach((s) => {
      const a = document.createElement('a');
      a.className = 'social-tile';
      a.href = s.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.innerHTML = `
        <span class="social-label mono">${s.label}</span>
        <span class="social-sub">${s.sub} <span class="arrow">↗</span></span>
      `;
      wrap.appendChild(a);
    });
  }

  // ---------- Scroll reveal ----------
  let io;
  function observeReveal(nodeList) {
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    }
    const fresh = [...nodeList].filter((el) => !el.dataset.revealObserved);
    fresh.forEach((el) => { el.dataset.revealObserved = '1'; io.observe(el); });
    // Safety net in case IO doesn't fire (e.g. very tall viewport).
    setTimeout(() => fresh.forEach((el) => el.classList.add('is-visible')), 1700);
  }

  // ---------- Image slots (click / drag-drop, persisted in localStorage) ----------
  const IMG_STORE_KEY = 'rimas-image-slots';
  function readImageStore() {
    try { return JSON.parse(localStorage.getItem(IMG_STORE_KEY)) || {}; } catch { return {}; }
  }
  function writeImageStore(store) {
    try { localStorage.setItem(IMG_STORE_KEY, JSON.stringify(store)); } catch { /* storage full/unavailable */ }
  }

  function initImageSlots(nodeList) {
    const store = readImageStore();
    nodeList.forEach((slot) => {
      if (slot.dataset.slotInit) { slot._renderSlot && slot._renderSlot(); return; }
      slot.dataset.slotInit = '1';
      const id = slot.getAttribute('data-slot-id');
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/png,image/jpeg,image/webp,image/avif';
      input.hidden = true;
      slot.appendChild(input);

      function renderSlot() {
        const dataUrl = store[id];
        const placeholder = slot.getAttribute(`data-placeholder-${state.lang}`) || slot.getAttribute('data-placeholder-en') || '';
        slot.querySelectorAll('img, .slot-cap, .slot-actions').forEach((n) => n.remove());
        if (dataUrl) {
          const img = document.createElement('img');
          img.src = dataUrl;
          img.alt = '';
          slot.appendChild(img);
          const actions = document.createElement('div');
          actions.className = 'slot-actions';
          actions.innerHTML = `<button type="button" data-act="replace">${state.lang === 'ar' ? 'استبدال' : 'Replace'}</button><button type="button" data-act="remove">${state.lang === 'ar' ? 'إزالة' : 'Remove'}</button>`;
          slot.appendChild(actions);
          slot.classList.add('has-image');
        } else {
          const cap = document.createElement('div');
          cap.className = 'slot-cap';
          cap.textContent = placeholder;
          slot.appendChild(cap);
          slot.classList.remove('has-image');
        }
      }
      slot._renderSlot = renderSlot;

      function ingest(file) {
        if (!file || !/^image\/(png|jpeg|webp|avif)$/.test(file.type)) return;
        const reader = new FileReader();
        reader.onload = () => {
          store[id] = reader.result;
          writeImageStore(store);
          renderSlot();
        };
        reader.readAsDataURL(file);
      }

      slot.addEventListener('click', (e) => {
        const act = e.target.getAttribute && e.target.getAttribute('data-act');
        if (act === 'remove') {
          delete store[id];
          writeImageStore(store);
          renderSlot();
          return;
        }
        if (!slot.classList.contains('has-image') || act === 'replace') input.click();
      });
      input.addEventListener('change', () => {
        if (input.files && input.files[0]) ingest(input.files[0]);
        input.value = '';
      });
      ['dragenter', 'dragover'].forEach((evt) => slot.addEventListener(evt, (e) => {
        e.preventDefault();
        slot.classList.add('drag-over');
      }));
      ['dragleave', 'drop'].forEach((evt) => slot.addEventListener(evt, (e) => {
        e.preventDefault();
        slot.classList.remove('drag-over');
      }));
      slot.addEventListener('drop', (e) => {
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (file) ingest(file);
      });

      renderSlot();
    });
  }

  // ---------- Lang toggle ----------
  document.getElementById('lang-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'ar' : 'en';
    localStorage.setItem('rimas-lang', state.lang);
    renderAll();
  });

  function renderAll() {
    renderStaticText();
    renderSkills();
    renderExperience();
    renderFilters();
    renderProjects();
    renderSocials();
    // Static (non-list) slots need re-init once, and re-caption on lang change.
    initImageSlots(document.querySelectorAll('#hero .img-slot, #about .img-slot'));
    // Skill/experience/project cards observe themselves when (re)built above;
    // this catches the static blocks (hero, about, contact, section heads)
    // that live in the original markup and are never rebuilt. observeReveal
    // itself skips anything already registered, so this is safe to re-run.
    observeReveal(document.querySelectorAll('[data-reveal]'));
  }

  renderAll();
})();
