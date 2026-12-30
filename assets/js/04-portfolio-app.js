
    const STORAGE_KEY = 'gabriel_figueroa_portfolio_state_v6';
    const LEGACY_STORAGE_KEYS = [
      'gabriel_figueroa_portfolio_state_v3',
      'gabriel_figueroa_portfolio_state_v4',
      'gabriel_figueroa_portfolio_state_v5',
      'gf_selected_projects_order_v4'
    ];
    try { LEGACY_STORAGE_KEYS.forEach((k) => localStorage.removeItem(k)); } catch (_) {}

    const DEFAULT_PROJECTS = [
      {"id": "master-lighting", "title": "EOS TV", "category": "Lighting / LookDev", "client": "EOS TV", "year": "2025", "roles": ["Lighting", "LookDev"], "desc": "Commercial CG spot — lighting, shading, and final-frame compositing for EOS TV.", "processes": ["Lighting, look development, and ACEScg color calibration for EOS TV.", "Multi-pass AOV rendering and look-consistent compositing delivery."], "software": ["Maya", "Arnold", "Substance Painter", "Nuke"], "images": {"beauty": "./assets/images/d246a40f6e81796b.webp", "key": "", "specular": "", "ao": ""}, "svgArt": ""},
      {"id": "stylized-character", "title": "Fiji Water", "category": "Lighting / LookDev", "client": "Fiji Water", "year": "2024", "roles": ["Lighting", "LookDev"], "desc": "Look development and lighting integration for Fiji Water campaign imagery.", "processes": ["Lighting, look development, and ACEScg color calibration for Fiji Water.", "Multi-pass AOV rendering and look-consistent compositing delivery."], "software": ["Maya", "Houdini", "Arnold", "Nuke"], "images": {"beauty": "./assets/images/46edee31c93ec3dd.webp", "key": "", "specular": "", "ao": ""}, "svgArt": ""},
      {"id": "usd-environment", "title": "ZYN Product", "category": "Lighting / LookDev", "client": "ZYN Product", "year": "2025", "roles": ["Lighting", "LookDev"], "desc": "Macro product lookdev, refraction/scattering studies, and final lighting for ZYN.", "processes": ["Lighting, look development, and ACEScg color calibration for ZYN Product.", "Multi-pass AOV rendering and look-consistent compositing delivery."], "software": ["Houdini", "Arnold", "Nuke"], "images": {"beauty": "./assets/images/e6f5305af515ae36.webp", "key": "", "specular": "", "ao": ""}, "svgArt": ""},
      {"id": "vfx-integration", "title": "Lottery Blimp", "category": "LookDev / Lighting", "client": "Lottery Blimp", "year": "2025", "roles": ["LookDev", "Lighting"], "desc": "Live-action VFX integration and aerial lighting match for Lottery Blimp.", "processes": ["Lighting, look development, and ACEScg color calibration for Lottery Blimp.", "Multi-pass AOV rendering and look-consistent compositing delivery."], "software": ["Maya", "Substance Painter", "Arnold", "Nuke"], "images": {"beauty": "./assets/images/f59e5204e06367c7.webp", "key": "", "specular": "", "ao": ""}, "svgArt": ""},
      {"id": "product-lookdev", "title": "MOA Girl", "category": "Lighting / LookDev", "client": "MOA Girl", "year": "2024", "roles": ["Lighting", "LookDev"], "desc": "Character lighting, subsurface lookdev, and ACEScg finishing for MOA Girl.", "processes": ["Lighting, look development, and ACEScg color calibration for MOA Girl.", "Multi-pass AOV rendering and look-consistent compositing delivery."], "software": ["Maya", "Substance Painter", "Arnold", "Nuke"], "images": {"beauty": "./assets/images/5527dba3740d41c3.webp", "key": "", "specular": "", "ao": ""}, "svgArt": ""},
      {"id": "realtime-scene", "title": "NETFLIX PlayGround", "category": "Generalist / Lighting", "client": "NETFLIX PlayGround", "year": "2026", "roles": ["Generalist", "Lighting"], "desc": "Generalist assembly and lighting pass for NETFLIX PlayGround.", "processes": ["Lighting, look development, and ACEScg color calibration for NETFLIX PlayGround.", "Multi-pass AOV rendering and look-consistent compositing delivery."], "software": ["Maya", "Arnold", "Nuke"], "images": {"beauty": "./assets/images/6ad93121a917f961.webp", "key": "", "specular": "", "ao": ""}, "svgArt": ""}
    ];

    const DEFAULT_EXPERIENCE = [
      { id: 'exp-1', company: 'PSYOP', dates: 'May 2026 — Jun 2026', role: 'Sr. Lighter Freelance · Lighting / LookDev', mode: 'Freelance / Remote' },
      { id: 'exp-2', company: 'TAYLOR JAMES', dates: 'Oct 2019 — Jan 2026', role: 'Sr. 3D Generalist · Lighting / LookDev', mode: 'Staff / Remote' },
      { id: 'exp-3', company: 'THE HEIST STUDIO', dates: 'Dec 2018 — Oct 2019', role: '3D Generalist · Lighting / LookDev', mode: 'Freelance / In-House' },
      { id: 'exp-4', company: 'ICE VFX', dates: 'Oct 2017 — Oct 2018', role: '3D Generalist · Lighting / LookDev / Compositing', mode: 'Staff / In-House' },
      { id: 'exp-5', company: 'THE FILTER FX', dates: 'Sep 2012 — Sep 2017', role: '3D Team Coordinator · 3D Generalist · Lighting / LookDev', mode: 'Staff / In-House' },
      { id: 'exp-6', company: 'LA OTRA POST', dates: 'Jun 2012 — Sep 2012', role: 'Motion Graphics', mode: 'Freelance / In-House' },
      { id: 'exp-7', company: 'DGTVE (Televisión Educativa)', dates: 'Jun 2011 — Jun 2012', role: '3D Generalist · Social Service', mode: 'In-House' }
    ];

    const DEFAULT_SKILLS = [
      { id: 'sk-1', name: 'Lighting \\ LookDev', level: 5 },
      { id: 'sk-2', name: 'Compositing', level: 4 },
      { id: 'sk-3', name: 'Modeling', level: 4 },
      { id: 'sk-4', name: 'Texturing', level: 4 },
      { id: 'sk-5', name: 'VFX Supervisor on Set', level: 4 }
    ];

    const DEFAULT_LANGUAGES = [
      { id: 'lg-1', name: 'Spanish', subtitle: 'Native Language', level: 6 },
      { id: 'lg-2', name: 'English', subtitle: 'Professional Working', level: 4 }
    ];

    const DEFAULT_SOFTWARE_GROUPS = [
      { id: 'sw-1', title: 'LookDev / Lighting', items: ['Autodesk Maya', 'Arnold (MtoA/HtoA)', 'Houdini', 'Solaris / USD', 'Karma CPU/XPU'] },
      { id: 'sw-2', title: 'Texturing & 3D', items: ['Substance Painter', 'Unreal Engine', 'Photoshop'] },
      { id: 'sw-3', title: 'Compositing', items: ['Nuke', 'ACEScg / OCIO', 'AOVs / Deep Comp'] }
    ];

    const DEFAULT_SHOTS = [
      { id: 'sh-1', tc: '00:00 — 00:18', title: 'Hero Commercial Lighting Sequence', role: 'Master Lighting & LookDev', tools: 'Maya · Arnold · Nuke · ACEScg' },
      { id: 'sh-2', tc: '00:18 — 00:42', title: 'Stylized Character & Environment LookDev', role: 'Lighting / Shading / Groom LookDev', tools: 'Maya · Arnold · Substance Painter' },
      { id: 'sh-3', tc: '00:42 — 01:08', title: 'Full CG Solaris USD World Assembly', role: 'Sr. 3D Generalist & Lighting', tools: 'Houdini · Solaris USD · Karma XPU' },
      { id: 'sh-4', tc: '01:08 — 01:32', title: 'Live-Action VFX Plate Integration', role: 'Lighting & Slap-Comp', tools: 'Maya · Arnold · Nuke' },
      { id: 'sh-5', tc: '01:32 — 02:00', title: 'Macro Product & Glass Caustics', role: 'LookDev & Studio Lighting', tools: 'Maya · Arnold · Nuke' }
    ];

    const DEFAULT_BOOKING_WINDOW = [
      { id: 'bw-1', month: 'JAN 2027', status: 'booked' },
      { id: 'bw-2', month: 'FEB 2027', status: 'hold' },
      { id: 'bw-3', month: 'MAR 2027', status: 'open' }
    ];

    const DEFAULT_STATE = {
      avatar: '',
      avatarTransform: { zoom: 100, x: 50, y: 50 },
      navAvatar: '',
      reelUrl: 'https://vimeo.com/1162642899',
      transitionStyle: 'ipr-media',
      keyLightMode: 'olive',
      lang: 'en',
      textsByLang: { en: {}, es: {} },
      heroVideoUrl: '',
      heroVideoOpacity: 32,
      audioUrl: '',
      audioVolume: 1,
      sfxPreset: 'soft-tick',
      txSfxPreset: 'buckets-ticks',
      sfxVolume: 35,
      contactFormEndpoint: '',
      bookingWindow: JSON.parse(JSON.stringify(DEFAULT_BOOKING_WINDOW)),
      resumeUrl: './Resume_Gabriel_Figueroa_2026.pdf',
      shots: JSON.parse(JSON.stringify(DEFAULT_SHOTS)),
      texts: {},
      projects: JSON.parse(JSON.stringify(DEFAULT_PROJECTS)),
      experience: JSON.parse(JSON.stringify(DEFAULT_EXPERIENCE)),
      skills: JSON.parse(JSON.stringify(DEFAULT_SKILLS)),
      languages: JSON.parse(JSON.stringify(DEFAULT_LANGUAGES)),
      softwareGroups: JSON.parse(JSON.stringify(DEFAULT_SOFTWARE_GROUPS)),
      visibility: {
        reel: true, projects: true, experience: true, skills: true, contact: true, studios: true,
        audio: true, tab: true, lang: true, scene: true, clock: true, nda: true,
        orbit: true, glow: true, grain: true
      },
      lockEditorOnExport: false,
      lutPreset: 'neutral'
    };

    function resolveAssetUrl(src) {
      if (!src) return '';
      if (window.PortfolioStorage && typeof window.PortfolioStorage.resolvePreviewSrc === 'function') {
        return window.PortfolioStorage.resolvePreviewSrc(src);
      }
      return src;
    }

    function normalizeProjectRecord(p, idx = 0) {
      const b = (p && typeof p === 'object') ? p : {};
      const rawFrames = Array.isArray(b.frames) ? b.frames : [];
      const frames = rawFrames
        .filter((f) => typeof f === 'string' && f.trim() && !/^data:/i.test(f.trim()))
        .slice(0, 10);
      const beauty = (b.images && typeof b.images.beauty === 'string' && !/^data:/i.test(b.images.beauty.trim()))
        ? b.images.beauty.trim()
        : '';
      if (beauty && !frames.includes(beauty)) frames.unshift(beauty);
      const roles = Array.isArray(b.roles)
        ? b.roles.map((s) => String(s).trim()).filter(Boolean)
        : String(b.roles || 'Lighting, LookDev').split(',').map((s) => s.trim()).filter(Boolean);
      const processes = Array.isArray(b.processes)
        ? b.processes.map((s) => String(s).trim()).filter(Boolean)
        : String(b.processes || '').split('\n').map((s) => s.trim()).filter(Boolean);
      const software = Array.isArray(b.software)
        ? b.software.map((s) => String(s).trim()).filter(Boolean)
        : String(b.software || 'Maya, Arnold, Nuke').split(',').map((s) => s.trim()).filter(Boolean);
      return {
        id: String(b.id || `proj-${idx + 1}`),
        title: String(b.title || 'Untitled Project'),
        category: String(b.category || 'Lighting & LookDev'),
        client: String(b.client || 'Studio'),
        year: String(b.year || '2026'),
        roles: roles.length ? roles : ['Lighting', 'LookDev'],
        desc: String(b.desc || ''),
        processes,
        software,
        hud: Object.assign({ renderer: 'Arnold', color: 'ACEScg', pipe: 'Maya / USD', deliv: 'Final Comp' }, b.hud || {}),
        images: { beauty: frames[0] || '' },
        frames,
        svgArt: String(b.svgArt || ''),
        nda: Boolean(b.nda),
        ndaCode: String(b.ndaCode || ''),
        hoverVideo: (typeof b.hoverVideo === 'string' && !/^data:/i.test(b.hoverVideo.trim())) ? b.hoverVideo.trim() : ''
      };
    }

    function loadInitialState() {
      const strip = (obj) => (window.PortfolioStorage && window.PortfolioStorage.stripBase64)
        ? window.PortfolioStorage.stripBase64(obj)
        : obj;

      let externalData = null;
      if (window.__PORTFOLIO_DATA__ && typeof window.__PORTFOLIO_DATA__ === 'object') {
        externalData = strip(window.__PORTFOLIO_DATA__);
      }

      let embedded = null;
      try {
        const embEl = document.getElementById('embedded-portfolio-state');
        const rawEmb = embEl ? embEl.textContent.trim() : '';
        if (rawEmb && rawEmb !== 'null') embedded = strip(JSON.parse(rawEmb));
      } catch (e) {}

      let saved = null;
      try {
        const rawLs = localStorage.getItem(STORAGE_KEY);
        if (rawLs) saved = strip(JSON.parse(rawLs));
      } catch (e) {}

      // External portfolio-data.js is always the canonical source unless localStorage has a strictly newer v6 draft
      const fileSource = externalData || embedded;
      let base = fileSource || saved || DEFAULT_STATE;
      if (saved && fileSource) {
        const savedTs = Date.parse(saved.updatedAt || '') || 0;
        const fileTs = Date.parse(fileSource.updatedAt || '') || 0;
        if (savedTs > fileTs && Array.isArray(saved.projects) && saved.projects.length > 0) {
          base = saved;
        }
      }

      const projectsSrc = (Array.isArray(base.projects) && base.projects.length)
        ? base.projects
        : (fileSource && Array.isArray(fileSource.projects) && fileSource.projects.length
            ? fileSource.projects
            : DEFAULT_PROJECTS);

      return {
        updatedAt: base.updatedAt || new Date().toISOString(),
        avatar: base.avatar || '',
        avatarTransform: base.avatarTransform || { zoom: 100, x: 50, y: 50 },
        navAvatar: base.navAvatar || '',
        reelUrl: base.reelUrl || DEFAULT_STATE.reelUrl,
        transitionStyle: base.transitionStyle || 'ipr-media',
        keyLightMode: base.keyLightMode || 'olive',
        lang: base.lang === 'es' ? 'es' : 'en',
        textsByLang: base.textsByLang || { en: Object.assign({}, base.texts || {}), es: {} },
        heroVideoUrl: base.heroVideoUrl || '',
        heroVideoOpacity: typeof base.heroVideoOpacity === 'number' ? base.heroVideoOpacity : 32,
        audioUrl: base.audioUrl || '',
        audioVolume: typeof base.audioVolume === 'number' ? base.audioVolume : 1,
        sfxPreset: typeof base.sfxPreset === 'string' ? base.sfxPreset : 'soft-tick',
        txSfxPreset: typeof base.txSfxPreset === 'string' ? base.txSfxPreset : 'buckets-ticks',
        sfxVolume: typeof base.sfxVolume === 'number' ? base.sfxVolume : 35,
        contactFormEndpoint: base.contactFormEndpoint || '',
        bookingWindow: Array.isArray(base.bookingWindow) ? base.bookingWindow : JSON.parse(JSON.stringify(DEFAULT_BOOKING_WINDOW)),
        resumeUrl: base.resumeUrl || DEFAULT_STATE.resumeUrl,
        shots: Array.isArray(base.shots) ? base.shots : JSON.parse(JSON.stringify(DEFAULT_SHOTS)),
        texts: base.texts || {},
        projects: projectsSrc.map(normalizeProjectRecord),
        experience: Array.isArray(base.experience) ? base.experience : JSON.parse(JSON.stringify(DEFAULT_EXPERIENCE)),
        skills: Array.isArray(base.skills) ? base.skills : JSON.parse(JSON.stringify(DEFAULT_SKILLS)),
        languages: Array.isArray(base.languages) ? base.languages : JSON.parse(JSON.stringify(DEFAULT_LANGUAGES)),
        softwareGroups: Array.isArray(base.softwareGroups) ? base.softwareGroups : JSON.parse(JSON.stringify(DEFAULT_SOFTWARE_GROUPS)),
        visibility: Object.assign({}, DEFAULT_STATE.visibility, base.visibility || {}),
        lockEditorOnExport: typeof base.lockEditorOnExport === 'boolean' ? base.lockEditorOnExport : true,
        lutPreset: base.lutPreset || 'neutral'
      };
    }

    let state = loadInitialState();
    window.state = state;
    let activeFilter = 'all';
    let currentProjectId = null;
    let draftProjectImages = {};
    let editingExpId = null;

    // Toast
    const toastEl = document.getElementById('toast');
    const toastMsgEl = document.getElementById('toast-msg');
    let toastTimer = null;
    function showToast(msg) {
      toastMsgEl.textContent = msg;
      toastEl.classList.remove('translate-y-20', 'opacity-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.add('translate-y-20', 'opacity-0'), 3200);
    }

    function saveState(silent = false, immediateDisk = false) {
      state.updatedAt = new Date().toISOString();
      const clean = (window.PortfolioStorage && window.PortfolioStorage.stripBase64)
        ? window.PortfolioStorage.stripBase64(state)
        : state;
      window.state = state;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
      } catch (err) {
        console.warn('localStorage warning:', err);
      }
      if (window.PortfolioStorage && typeof window.PortfolioStorage.persistStateToDisk === 'function') {
        window.PortfolioStorage.persistStateToDisk(clean, immediateDisk).then((res) => {
          if (!silent) {
            if (res && res.ok) {
              showToast('Guardado automáticamente en assets/data/');
            } else {
              showToast('Cambios guardados en sesión (conecta la carpeta para guardar en disco)');
            }
          }
        });
      } else if (!silent) {
        showToast('Cambios guardados automáticamente');
      }
    }

    // Guarda cualquier imagen optimizada en WebP como archivo externo en ./assets/images/ (NUNCA Base64 en código)
    async function compressImageFile(file, maxWidth = 1600, quality = 0.88, preservePng = false, prefix = 'img') {
      if (window.PortfolioStorage && typeof window.PortfolioStorage.saveExternalAsset === 'function') {
        const res = await window.PortfolioStorage.saveExternalAsset(file, {
          folder: 'images',
          maxWidth,
          quality,
          prefix
        });
        if (res.manualCopy) {
          showToast(`Imagen descargada (${res.filename}): muévela a ./assets/images/ o inicia start-editor.bat`);
        }
        return res.path;
      }
      throw new Error('PortfolioStorage no disponible');
    }

    // =========================================================
    // MODO EDITOR VISUAL
    // =========================================================
    const editorToggleBtn = document.getElementById('editor-toggle-btn');
    const editorToggleLabel = document.getElementById('editor-toggle-label');
    const navAvatarPopover = document.getElementById('nav-avatar-popover');
    let isEditMode = false;

    function syncDynamicLinksAndTicker() {
      // Sincronizar copias espejo del ticker
      document.querySelectorAll('[data-ticker-mirror]').forEach(mirror => {
        const key = mirror.dataset.tickerMirror;
        const src = document.querySelector(`[data-editable="${key}"]`);
        if (src) mirror.textContent = src.textContent.trim();
      });
      // Keep the email action synchronized; no phone number or call action is published.
      const emailEl = document.getElementById('email-text');
      const mailLink = document.getElementById('open-mail-link');
      if (emailEl && mailLink) {
        mailLink.href = 'mailto:' + emailEl.textContent.trim() + '?subject=Project%20Inquiry';
      }
    }

    function setEditMode(enabled) {
      isEditMode = enabled;
      if (enabled && typeof toggleFocusMode === 'function') toggleFocusMode(false);
      document.body.classList.toggle('edit-mode', enabled);
      editorToggleLabel.textContent = enabled ? 'Salir de Edición' : 'Editar Sitio';
      if (!enabled) navAvatarPopover.classList.add('hidden');
      document.querySelectorAll('[data-editable]').forEach(el => {
        el.contentEditable = enabled ? 'true' : 'false';
      });
      renderShots();
      renderProjects();
      renderExperience();
      renderSkills();
      renderLanguages();
      renderSoftwareGroups();
      if (enabled) showToast('Modo Editor activado: haz clic sobre cualquier texto para editarlo');
    }

    // Evitar que los enlaces <a> naveguen cuando estás editando texto dentro de ellos
    document.addEventListener('click', (e) => {
      if (!isEditMode) return;
      const editableTarget = e.target.closest('[data-editable], [contenteditable="true"]');
      if (editableTarget) {
        const parentLink = editableTarget.closest('a');
        if (parentLink) {
          e.preventDefault();
          e.stopPropagation();
          editableTarget.focus();
        }
      }
    }, true);

    editorToggleBtn.addEventListener('click', () => setEditMode(!isEditMode));
    window.addEventListener('keydown', (e) => {
      if (e.shiftKey && e.key.toLowerCase() === 'e' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && !document.activeElement.isContentEditable) {
        if (document.body.classList.contains('editor-locked')) return;
        document.body.classList.remove('published-mode');
        setEditMode(!isEditMode);
      }
    });
    if (new URLSearchParams(window.location.search).get('edit') === '1' && !document.body.classList.contains('editor-locked')) {
      document.body.classList.remove('published-mode');
      setTimeout(() => setEditMode(true), 200);
    }

    const I18N_DEFAULTS = {
      en: {
        brandRole: 'CG Artist · Lighting · LookDev',
        navReel: 'Reel',
        navProjects: 'Projects',
        navExperience: 'Experience',
        navSkills: 'Skills & Pipe',
        navContact: 'Contact',
        mobNavReel: '2026 Demo Reel',
        mobNavProjects: 'Selected Projects',
        mobNavExperience: 'Work Experience',
        mobNavSkills: 'Skills & Pipeline',
        mobNavContact: 'Contact',
        availability: 'Mexico City (CST) · US Timezone Friendly · Remote',
        heroLine1: 'Light with',
        heroAccent1: 'purpose.',
        heroAccent2: 'Build with',
        heroLine2: 'precision.',
        heroBio: 'I’m Gabriel Figueroa Moreno, a Senior CG Artist specializing in Lighting, Look Development, and 3D Generalist workflows. I craft cohesive visual worlds and final-frame imagery across animation, VFX, and commercial production.',
        ctaReel: 'Watch 2026 Reel',
        ctaArtstation: 'ArtStation ↗',
        ctaResume: 'Resume PDF',
        metric1Val: '14+ yrs',
        metric1Lbl: 'Production Exp.',
        metric2Val: 'ACEScg',
        metric2Lbl: 'Color Pipeline',
        metric3Val: 'USD',
        metric3Lbl: 'Solaris / Maya',
        orbit1Lbl: 'LIGHTING',
        orbit2Lbl: 'LOOKDEV',
        orbit3Lbl: 'RENDERING',
        orbit4Lbl: 'COMPOSITING',
        studiosLabel: 'Production Credits & Studios',
        ticker1: 'Lighting',
        ticker2: 'Look Development',
        ticker3: 'Rendering',
        ticker4: 'Compositing',
        ticker5: 'Modeling & Texturing',
        ticker6: 'VFX Supervision on Set',
        ticker7: 'Solaris / USD',
        reelEyebrow: '01 // Showreel',
        reelHeading: '2026 Demo Reel',
        tabReelLbl: 'Vimeo Showreel',
        tabBreakdownLbl: 'Shot Breakdown Sheet',
        reelTitle: 'Gabriel Figueroa — CG Lighting & LookDev Reel 2026',
        reelSubtitle: 'Maya · Houdini Solaris · Arnold · Karma · Nuke · ACEScg',
        reelOpenLinkLbl: 'OPEN ON VIMEO ↗',
        breakdownHeading: '2026 Showreel — Shot Breakdown Sheet',
        breakdownSubtitle: 'Exact responsibilities, lighting setups, and pipeline tools per timecode.',
        projectsEyebrow: '02 // Selected Works & Frame Inspector',
        projectsHeading: 'Selected Projects',
        projectsSubtitle: 'Click any piece to inspect technical specs, lighting notes, and value/composition analysis on the final frame. Full breakdowns on',
        expEyebrow: '03 // Career · 2011 — 2026',
        expHeading: 'Work Experience',
        expIntro: 'Over 14 years across boutique studios, VFX houses, and global remote pipelines—evolving from 3D Generalist and Team Coordinator to Senior Lighting & LookDev Artist.',
        expCta: 'Discuss a booking ↗',
        skillsEyebrow: '04 // Craft, Pipeline & Foundation',
        skillsHeading: 'Skills, Software & Education',
        skillsCardTitle: 'Skills',
        langCardTitle: 'Languages',
        softCardTitle: 'Software & Pipeline',
        eduCardTitle: 'Education',
        eduSchool: 'UNAM — National School of Plastic Arts',
        eduDegree: 'Bachelor’s Degree in Design and Visual Communication · Specialization in “Audiovisual and Multimedia”.',
        contactEyebrow: '05 // Start a Conversation',
        contactHeading: 'Let’s make something matter.',
        contactText: 'Based in Mexico City and collaborating remotely worldwide. Available for Senior Lighting, LookDev, and CG Generalist bookings.',
        bookingWindowTitle: 'Booking Window // Availability',
        ctaVcard: 'Save vCard',
        ctaShare: 'Share Link',
        formHeading: 'Direct Booking Inquiry',
        formSubheading: 'No mail app needed · Direct to inbox',
        formLblName: 'Name / Producer',
        formLblEmail: 'Email / Studio',
        formLblType: 'Inquiry Type',
        formLblDates: 'Target Dates',
        formLblMsg: 'Project Brief',
        formSubmitBtn: 'Send Booking Inquiry →',
        contactMailBtn: 'Open Mail ↗',
        footerCopy: 'GABRIEL FIGUEROA MORENO · CG ARTIST',
        footerBackTop: 'BACK TO TOP ↑'
      },
      es: {
        brandRole: 'Artista CG · Iluminación · LookDev',
        navReel: 'Reel',
        navProjects: 'Proyectos',
        navExperience: 'Experiencia',
        navSkills: 'Skills y Pipe',
        navContact: 'Contacto',
        mobNavReel: 'Demo Reel 2026',
        mobNavProjects: 'Proyectos Seleccionados',
        mobNavExperience: 'Experiencia Laboral',
        mobNavSkills: 'Skills y Pipeline',
        mobNavContact: 'Contacto',
        availability: 'Ciudad de México (CST) · Horario US · Remoto',
        heroLine1: 'Iluminar con',
        heroAccent1: 'propósito.',
        heroAccent2: 'Construir con',
        heroLine2: 'precisión.',
        heroBio: 'Soy Gabriel Figueroa Moreno, Senior CG Artist especializado en Iluminación, Look Development y flujos de Generalista 3D. Creo mundos visuales cohesivos e imagen final para animación, VFX y producción comercial.',
        ctaReel: 'Ver Reel 2026',
        ctaArtstation: 'ArtStation ↗',
        ctaResume: 'CV en PDF',
        metric1Val: '14+ años',
        metric1Lbl: 'Exp. Producción',
        metric2Val: 'ACEScg',
        metric2Lbl: 'Pipeline Color',
        metric3Val: 'USD',
        metric3Lbl: 'Solaris / Maya',
        orbit1Lbl: 'ILUMINACIÓN',
        orbit2Lbl: 'LOOKDEV',
        orbit3Lbl: 'RENDER',
        orbit4Lbl: 'COMPOSITING',
        studiosLabel: 'Créditos de Producción y Estudios',
        ticker1: 'Iluminación',
        ticker2: 'Look Development',
        ticker3: 'Renderizado',
        ticker4: 'Compositing',
        ticker5: 'Modelado y Texturizado',
        ticker6: 'Supervisión VFX en Set',
        ticker7: 'Solaris / USD',
        reelEyebrow: '01 // Showreel',
        reelHeading: 'Demo Reel 2026',
        tabReelLbl: 'Showreel Vimeo',
        tabBreakdownLbl: 'Desglose de Shots',
        reelTitle: 'Gabriel Figueroa — Reel de Iluminación CG y LookDev 2026',
        reelSubtitle: 'Maya · Houdini Solaris · Arnold · Karma · Nuke · ACEScg',
        reelOpenLinkLbl: 'VER EN VIMEO ↗',
        breakdownHeading: 'Showreel 2026 — Desglose Técnico de Shots',
        breakdownSubtitle: 'Responsabilidades exactas, esquemas de iluminación y herramientas por código de tiempo.',
        projectsEyebrow: '02 // Obra Seleccionada e Inspector de Frame',
        projectsHeading: 'Proyectos Seleccionados',
        projectsSubtitle: 'Haz clic en cualquier pieza para inspeccionar ficha técnica, Color Script y análisis de valores/composición. Desgloses completos en',
        expEyebrow: '03 // Trayectoria · 2011 — 2026',
        expHeading: 'Experiencia Laboral',
        expIntro: 'Más de 14 años en estudios boutique, casas de VFX y pipelines remotos globales—evolucionando de Generalista 3D y Coordinador de Equipo a Senior Lighting & LookDev Artist.',
        expCta: 'Cotizar o agendar ↗',
        skillsEyebrow: '04 // Oficio, Pipeline y Formación',
        skillsHeading: 'Skills, Software y Educación',
        skillsCardTitle: 'Habilidades',
        langCardTitle: 'Idiomas',
        softCardTitle: 'Software y Pipeline',
        eduCardTitle: 'Educación',
        eduSchool: 'UNAM — Escuela Nacional de Artes Plásticas',
        eduDegree: 'Licenciatura en Diseño y Comunicación Visual · Especialidad en “Audiovisual y Multimedia”.',
        contactEyebrow: '05 // Iniciemos una Conversación',
        contactHeading: 'Hagamos algo que importe.',
        contactText: 'Basado en Ciudad de México y colaborando de forma remota a nivel global. Disponible para proyectos de Senior Lighting, LookDev y Generalista 3D.',
        bookingWindowTitle: 'Disponibilidad // Booking Window',
        ctaVcard: 'Guardar vCard',
        ctaShare: 'Compartir Link',
        formHeading: 'Solicitud Directa de Booking',
        formSubheading: 'Sin app de correo · Directo a mi bandeja',
        formLblName: 'Nombre / Productor',
        formLblEmail: 'Correo / Estudio',
        formLblType: 'Tipo de Proyecto',
        formLblDates: 'Fechas Estimadas',
        formLblMsg: 'Detalles del Proyecto',
        formSubmitBtn: 'Enviar Solicitud →',
        contactMailBtn: 'Abrir Correo ↗',
        footerCopy: 'GABRIEL FIGUEROA MORENO · ARTISTA CG',
        footerBackTop: 'VOLVER ARRIBA ↑'
      }
    };

    const langToggleBtn = document.getElementById('lang-toggle-btn');
    const langEnLbl = document.getElementById('lang-en-lbl');
    const langEsLbl = document.getElementById('lang-es-lbl');

    function applyLanguage() {
      const lang = state.lang === 'es' ? 'es' : 'en';
      document.documentElement.lang = lang;
      langEnLbl.className = lang === 'en' ? 'text-oliveNode font-bold' : 'text-sageMuted';
      langEsLbl.className = lang === 'es' ? 'text-oliveNode font-bold' : 'text-sageMuted';

      const customForLang = (state.textsByLang && state.textsByLang[lang]) || {};
      const defaultsForLang = I18N_DEFAULTS[lang] || I18N_DEFAULTS.en;

      document.querySelectorAll('[data-editable]').forEach(el => {
        const key = el.dataset.editable;
        if (customForLang[key]) {
          el.textContent = customForLang[key];
        } else if (defaultsForLang[key]) {
          el.textContent = defaultsForLang[key];
        }
      });
      syncDynamicLinksAndTicker();
    }

    langToggleBtn.addEventListener('click', () => {
      state.lang = state.lang === 'es' ? 'en' : 'es';
      applyLanguage();
      saveState(true);
      showToast(state.lang === 'es' ? 'Idioma: Español' : 'Language: English');
    });

    document.querySelectorAll('[data-editable]').forEach(el => {
      const key = el.dataset.editable;
      el.addEventListener('blur', () => {
        const lang = state.lang === 'es' ? 'es' : 'en';
        if (!state.textsByLang) state.textsByLang = { en: {}, es: {} };
        if (!state.textsByLang[lang]) state.textsByLang[lang] = {};
        state.textsByLang[lang][key] = el.textContent.trim();
        state.texts[key] = el.textContent.trim();
        syncDynamicLinksAndTicker();
        saveState(true);
      });
    });

    // =========================================================
    // BOTÓN IZQUIERDO SUPERIOR (GF / AVATAR) & AVATAR PRINCIPAL
    // =========================================================
    const brandBadgeBtn = document.getElementById('brand-badge-btn');
    const navAvatarImg = document.getElementById('nav-avatar-img');
    const navAvatarInitials = document.getElementById('nav-avatar-initials');
    const customAvatarImg = document.getElementById('custom-avatar-img');
    const defaultAvatarSvg = document.getElementById('default-avatar-svg');
    const resetAvatarBtn = document.getElementById('reset-avatar-btn');
    const avatarUploadInput = document.getElementById('avatar-upload-input');
    const avatarTrackingBg = document.getElementById('avatar-layer-bg') || document.getElementById('avatar-tracking-bg');

    function applyNavAvatar() {
      if (state.navAvatar) {
        navAvatarImg.src = resolveAssetUrl(state.navAvatar);
        navAvatarImg.classList.remove('hidden');
        navAvatarInitials.classList.add('hidden');
      } else if (avatarTrackingBg && avatarTrackingBg.src) {
        navAvatarImg.src = avatarTrackingBg.src;
        navAvatarImg.classList.remove('hidden');
        navAvatarInitials.classList.add('hidden');
      } else {
        navAvatarImg.src = '';
        navAvatarImg.classList.add('hidden');
        navAvatarInitials.classList.remove('hidden');
      }
    }

    const openAvatarAdjustBtn = document.getElementById('open-avatar-adjust-btn');
    const avatarModal = document.getElementById('avatar-modal');
    const avatarPreviewImg = document.getElementById('avatar-preview-img');
    const avatarZoomRange = document.getElementById('avatar-zoom-range');
    const avatarXRange = document.getElementById('avatar-x-range');
    const avatarYRange = document.getElementById('avatar-y-range');
    const avatarZoomVal = document.getElementById('avatar-zoom-val');
    const avatarXVal = document.getElementById('avatar-x-val');
    const avatarYVal = document.getElementById('avatar-y-val');
    const avatarSyncNavChk = document.getElementById('avatar-sync-nav-chk');

    function applyAvatarTransform() {
      const t = state.avatarTransform || { zoom: 100, x: 50, y: 50 };
      const scale = t.zoom / 100;
      const pos = `${t.x}% ${t.y}%`;
      [customAvatarImg, avatarPreviewImg].forEach(img => {
        if (!img) return;
        img.style.objectPosition = pos;
        img.style.transform = `scale(${scale})`;
      });
      if (state.navAvatar === state.avatar && navAvatarImg) {
        navAvatarImg.style.objectPosition = pos;
        navAvatarImg.style.transform = `scale(${scale})`;
      }
      avatarZoomRange.value = t.zoom;
      avatarXRange.value = t.x;
      avatarYRange.value = t.y;
      avatarZoomVal.textContent = `${t.zoom}%`;
      avatarXVal.textContent = `${t.x}%`;
      avatarYVal.textContent = `${t.y}%`;
    }

    function applyAvatar() {
      if (state.avatar) {
        const resolved = resolveAssetUrl(state.avatar);
        customAvatarImg.src = resolved;
        avatarPreviewImg.src = resolved;
        customAvatarImg.classList.remove('hidden');
        defaultAvatarSvg.classList.add('hidden');
        resetAvatarBtn.classList.remove('hidden');
        openAvatarAdjustBtn.classList.remove('hidden');
        applyAvatarTransform();
      } else {
        customAvatarImg.src = '';
        avatarPreviewImg.src = '';
        customAvatarImg.classList.add('hidden');
        defaultAvatarSvg.classList.remove('hidden');
        resetAvatarBtn.classList.add('hidden');
        openAvatarAdjustBtn.classList.add('hidden');
      }
    }

    async function handleAvatarFile(file, openModalAfter = false) {
      if (!file || !file.type.startsWith('image/')) {
        showToast('Selecciona un archivo de imagen válido (PNG, JPG, WebP)');
        return;
      }
      state.avatar = await compressImageFile(file, 900, 0.9, true, 'avatar');
      state.avatarTransform = { zoom: 100, x: 50, y: 50 };
      if (!state.navAvatar || avatarSyncNavChk.checked) {
        state.navAvatar = state.avatar;
        applyNavAvatar();
      }
      applyAvatar();
      saveState();
      if (openModalAfter) avatarModal.classList.remove('hidden');
    }

    brandBadgeBtn.addEventListener('click', (e) => {
      if (isEditMode) {
        e.preventDefault();
        navAvatarPopover.classList.toggle('hidden');
      } else {
        runLightingTransition('#top');
      }
    });

    document.getElementById('close-nav-popover').addEventListener('click', () => navAvatarPopover.classList.add('hidden'));

    document.getElementById('nav-avatar-upload').addEventListener('change', async (e) => {
      if (!e.target.files[0]) return;
      state.navAvatar = await compressImageFile(e.target.files[0], 256, 0.9, true, 'nav-avatar');
      applyNavAvatar();
      saveState();
      navAvatarPopover.classList.add('hidden');
    });

    document.getElementById('nav-avatar-sync-btn').addEventListener('click', () => {
      if (!state.avatar) {
        showToast('Primero sube tu Avatar principal en el Hero');
        return;
      }
      state.navAvatar = state.avatar;
      applyNavAvatar();
      saveState();
      navAvatarPopover.classList.add('hidden');
      showToast('Avatar sincronizado en el botón superior');
    });

    document.getElementById('nav-avatar-reset-btn').addEventListener('click', () => {
      state.navAvatar = '';
      applyNavAvatar();
      saveState();
      navAvatarPopover.classList.add('hidden');
      showToast('Iniciales GF. restauradas');
    });

    avatarUploadInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      await handleAvatarFile(file, true);
      avatarUploadInput.value = '';
    });

    function resetAvatarToSvg() {
      const wasSynced = state.navAvatar && state.navAvatar === state.avatar;
      state.avatar = '';
      state.avatarTransform = { zoom: 100, x: 50, y: 50 };
      if (wasSynced) {
        state.navAvatar = '';
        applyNavAvatar();
      }
      avatarUploadInput.value = '';
      applyAvatar();
      saveState();
      avatarModal.classList.add('hidden');
    }

    resetAvatarBtn.addEventListener('click', resetAvatarToSvg);
    document.getElementById('avatar-modal-reset-btn').addEventListener('click', resetAvatarToSvg);

    openAvatarAdjustBtn.addEventListener('click', () => {
      if (!state.avatar) { avatarUploadInput.click(); return; }
      avatarSyncNavChk.checked = (state.navAvatar === state.avatar);
      applyAvatarTransform();
      avatarModal.classList.remove('hidden');
    });

    function closeAvatarModal() { avatarModal.classList.add('hidden'); }
    document.getElementById('close-avatar-modal').addEventListener('click', closeAvatarModal);
    document.getElementById('avatar-modal-done-btn').addEventListener('click', () => {
      if (avatarSyncNavChk.checked && state.avatar) {
        state.navAvatar = state.avatar;
        applyNavAvatar();
        applyAvatarTransform();
        saveState(true);
      }
      closeAvatarModal();
    });
    avatarModal.addEventListener('click', (e) => { if (e.target === avatarModal) closeAvatarModal(); });

    [avatarZoomRange, avatarXRange, avatarYRange].forEach(inp => {
      inp.addEventListener('input', () => {
        state.avatarTransform = {
          zoom: Number(avatarZoomRange.value),
          x: Number(avatarXRange.value),
          y: Number(avatarYRange.value)
        };
        applyAvatarTransform();
        saveState(true);
      });
    });

    // =========================================================
    // REEL & BREAKDOWN
    // =========================================================
    const reelIframe = document.getElementById('vimeo-reel-iframe');
    const reelUrlInput = document.getElementById('reel-url-input');
    const reelExternalLink = document.getElementById('reel-external-link');

    function parseVideoEmbedUrl(raw) {
      const url = (raw || '').trim();
      if (url.includes('player.vimeo.com/video/')) {
        const clean = url.replace(/[?&]h=0(?=&|$)/, '');
        const sep = clean.includes('?') ? '&' : '?';
        return clean.includes('autopause=') ? clean : `${clean}${sep}autopause=0&playsinline=1&api=1`;
      }
      if (url.includes('vimeo.com/')) {
        const pathMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-zA-Z0-9]+))?/);
        if (!pathMatch) return '';
        const id = pathMatch[1];
        const hashFromPath = pathMatch[2] || '';
        const hashFromQuery = (url.match(/[?&]h=([a-zA-Z0-9]+)/) || [])[1] || '';
        const hash = (hashFromPath || hashFromQuery);
        const hParam = (hash && hash !== '0') ? `h=${encodeURIComponent(hash)}&` : '';
        return `https://player.vimeo.com/video/${id}?${hParam}title=0&byline=0&portrait=0&dnt=1&autopause=0&playsinline=1&api=1`;
      }
      if (url.includes('youtube.com/watch?v=')) {
        const id = url.split('v=')[1].split('&')[0];
        return `https://www.youtube.com/embed/${id}?enablejsapi=1&playsinline=1`;
      }
      if (url.includes('youtu.be/')) {
        const id = url.split('youtu.be/')[1].split(/[?#]/)[0];
        return `https://www.youtube.com/embed/${id}?enablejsapi=1&playsinline=1`;
      }
      return '';
    }

    function applyReelUrl() {
      const embed = parseVideoEmbedUrl(state.reelUrl);
      if (embed) {
        if (reelIframe.getAttribute('src') !== embed) {
          reelIframe.src = embed;
        }
        reelUrlInput.value = state.reelUrl;
        reelExternalLink.href = state.reelUrl;
        if (typeof initVimeoPlayerInstance === 'function') {
          initVimeoPlayerInstance();
        }
      }
    }

    document.getElementById('update-reel-url-btn').addEventListener('click', () => {
      const embed = parseVideoEmbedUrl(reelUrlInput.value);
      if (!embed) { showToast('Ingresa un enlace válido de Vimeo o YouTube'); return; }
      state.reelUrl = reelUrlInput.value.trim();
      applyReelUrl();
      saveState();
    });

    // Hero Ambient Video (Vimeo / YouTube / URL .mp4 / ./assets/ local) & Resume PDF Link
    const heroBgVideoWrap = document.getElementById('hero-bg-video-wrap');
    const heroBgVideo = document.getElementById('hero-bg-video');
    const heroBgIframe = document.getElementById('hero-bg-iframe');
    const heroVideoUrlInput = document.getElementById('hero-video-url-input');
    const heroVideoFileInput = document.getElementById('hero-video-file-input');
    const heroVideoOpacityRange = document.getElementById('hero-video-opacity-range');
    const heroVideoOpacityVal = document.getElementById('hero-video-opacity-val');
    const resumeUrlInput = document.getElementById('resume-url-input');
    const resumeDownloadLink = document.getElementById('resume-download-link');
    let localHeroBlobUrl = null;

    function parseHeroBgEmbed(raw) {
      const url = (raw || '').trim();
      if (url.includes('vimeo.com/')) {
        const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
        if (match && match[1]) {
          return `https://player.vimeo.com/video/${match[1]}?background=1&autoplay=1&loop=1&muted=1&autopause=0&dnt=1`;
        }
      }
      if (url.includes('youtube.com/watch?v=') || url.includes('youtu.be/')) {
        let id = '';
        if (url.includes('v=')) id = url.split('v=')[1].split('&')[0];
        else if (url.includes('youtu.be/')) id = url.split('youtu.be/')[1].split(/[?#]/)[0];
        if (id) {
          return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1`;
        }
      }
      return '';
    }

    function applyHeroOpacity() {
      const op = typeof state.heroVideoOpacity === 'number' ? state.heroVideoOpacity : 32;
      heroBgVideoWrap.style.setProperty('--hero-vid-opacity', (op / 100).toFixed(2));
      heroVideoOpacityRange.value = op;
      heroVideoOpacityVal.textContent = `${op}%`;
    }

    function applyHeroExtras(overrideBlobSrc = null) {
      applyHeroOpacity();
      const rawUrl = (state.heroVideoUrl || '').trim();
      heroVideoUrlInput.value = rawUrl;

      if (overrideBlobSrc) {
        // Previsualización inmediata de archivo local seleccionado
        heroBgIframe.removeAttribute('src');
        heroBgIframe.classList.add('hidden');
        heroBgVideo.src = overrideBlobSrc;
        heroBgVideo.classList.remove('hidden');
        heroBgVideoWrap.classList.remove('hidden');
        heroBgVideo.play().catch(() => {});
      } else if (rawUrl) {
        const embedUrl = parseHeroBgEmbed(rawUrl);
        if (embedUrl) {
          // Vimeo o YouTube en modo background mudo + loop
          heroBgVideo.pause();
          heroBgVideo.removeAttribute('src');
          heroBgVideo.classList.add('hidden');
          heroBgIframe.src = embedUrl;
          heroBgIframe.classList.remove('hidden');
          heroBgVideoWrap.classList.remove('hidden');
        } else {
          // Archivo directo .mp4 / .webm (URL o ./assets/archivo.mp4)
          heroBgIframe.removeAttribute('src');
          heroBgIframe.classList.add('hidden');
          if (heroBgVideo.getAttribute('src') !== rawUrl) {
            heroBgVideo.src = rawUrl;
          }
          heroBgVideo.classList.remove('hidden');
          heroBgVideoWrap.classList.remove('hidden');
          heroBgVideo.play().catch(() => {});
        }
      } else {
        heroBgVideo.pause();
        heroBgVideo.removeAttribute('src');
        heroBgVideo.classList.add('hidden');
        heroBgIframe.removeAttribute('src');
        heroBgIframe.classList.add('hidden');
        heroBgVideoWrap.classList.add('hidden');
      }

      let rUrl = (state.resumeUrl || './assets/media/Resume_Gabriel_Figueroa_2027.pdf').trim();
      if (rUrl.startsWith('./assets/') && !/\.[a-z0-9]{2,5}$/i.test(rUrl)) {
        rUrl += '.pdf';
        state.resumeUrl = rUrl;
      }
      resumeDownloadLink.href = rUrl;
      resumeDownloadLink.target = '_blank';
      resumeDownloadLink.rel = 'noopener';
      resumeUrlInput.value = rUrl;
    }

    if (resumeDownloadLink && !resumeDownloadLink.dataset.openAndDownloadBound) {
      resumeDownloadLink.dataset.openAndDownloadBound = '1';
      resumeDownloadLink.addEventListener('click', (e) => {
        if (isEditMode && e.target.closest('[data-editable]')) return;
        const url = (resumeDownloadLink.getAttribute('href') || state.resumeUrl || '').trim();
        if (!url) return;
        e.preventDefault();
        // 1) Abrir el PDF en una nueva pestaña
        window.open(url, '_blank', 'noopener,noreferrer');
        // 2) Iniciar la descarga directa del archivo PDF
        const filename = url.split('/').pop().split('?')[0] || 'Resume_Gabriel_Figueroa.pdf';
        const dl = document.createElement('a');
        dl.href = url;
        dl.download = filename;
        dl.style.display = 'none';
        document.body.appendChild(dl);
        dl.click();
        document.body.removeChild(dl);
      });
    }

    document.getElementById('save-hero-video-btn').addEventListener('click', () => {
      if (localHeroBlobUrl) { URL.revokeObjectURL(localHeroBlobUrl); localHeroBlobUrl = null; }
      state.heroVideoUrl = heroVideoUrlInput.value.trim();
      applyHeroExtras();
      saveState();
    });

    document.getElementById('clear-hero-video-btn').addEventListener('click', () => {
      if (localHeroBlobUrl) { URL.revokeObjectURL(localHeroBlobUrl); localHeroBlobUrl = null; }
      state.heroVideoUrl = '';
      heroVideoFileInput.value = '';
      applyHeroExtras();
      saveState();
      showToast('Video loop del Hero eliminado');
    });

    heroVideoFileInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        if (localHeroBlobUrl) URL.revokeObjectURL(localHeroBlobUrl);
        localHeroBlobUrl = URL.createObjectURL(file);
        if (window.PortfolioStorage && typeof window.PortfolioStorage.saveExternalAsset === 'function') {
          const res = await window.PortfolioStorage.saveExternalAsset(file, { folder: 'media', prefix: 'hero-loop' });
          state.heroVideoUrl = res.path;
          applyHeroExtras(res.manualCopy ? localHeroBlobUrl : null);
          saveState(true);
          showToast(res.manualCopy
            ? `Video descargado (${res.filename}): colócalo en ./assets/media/`
            : `Video guardado en ${res.path}`);
        } else {
          state.heroVideoUrl = `./assets/media/${file.name}`;
          applyHeroExtras(localHeroBlobUrl);
          saveState(true);
        }
      } catch (err) {
        showToast('Error al guardar el video loop');
      } finally {
        e.target.value = '';
      }
    });

    heroVideoOpacityRange.addEventListener('input', () => {
      state.heroVideoOpacity = Number(heroVideoOpacityRange.value);
      applyHeroOpacity();
      saveState(true);
    });

    document.getElementById('save-resume-url-btn').addEventListener('click', () => {
      let val = resumeUrlInput.value.trim() || './assets/media/Resume_Gabriel_Figueroa_2027.pdf';
      if (val.startsWith('./assets/') && !/\.[a-z0-9]{2,5}$/i.test(val)) {
        val += '.pdf';
      }
      state.resumeUrl = val;
      applyHeroExtras();
      saveState(false, true);
    });

    // Interactive Shot Breakdown Sheet + Live Bidirectional Sync with Vimeo Reel
    const shotBreakdownList = document.getElementById('shot-breakdown-list');
    const addShotBox = document.getElementById('add-shot-box');
    const reelLiveCaption = document.getElementById('reel-live-caption');
    const reelCapDot = document.getElementById('reel-cap-dot');
    const reelCapIndex = document.getElementById('reel-cap-index');
    const reelCapTc = document.getElementById('reel-cap-tc');
    const reelCapTitle = document.getElementById('reel-cap-title');
    const reelCapRole = document.getElementById('reel-cap-role');
    const reelCapCta = document.getElementById('reel-cap-cta');
    const reelCapProgress = document.getElementById('reel-cap-progress');
    const reelChapterStrip = document.getElementById('reel-chapter-strip');
    const reelOpenBreakdownBtn = document.getElementById('reel-open-breakdown-btn');

    let activeReelShotId = null;
    let lastReelSeconds = 0;
    let isReelPlaying = false;

    function parseTimecodePair(tc) {
      const matches = [...String(tc || '').matchAll(/(\d{1,2}):(\d{2})/g)];
      if (!matches.length) return { start: 0, end: null };
      const start = Number(matches[0][1]) * 60 + Number(matches[0][2]);
      const end = matches.length >= 2 ? (Number(matches[1][1]) * 60 + Number(matches[1][2])) : null;
      return { start, end };
    }

    function getShotTimelineRanges() {
      const list = Array.isArray(state.shots) ? state.shots : [];
      const parsed = list.map((sh, idx) => {
        const { start, end } = parseTimecodePair(sh.tc);
        return { sh, idx, start, end };
      });
      return parsed.map((item, i) => {
        const nextStart = parsed[i + 1] ? parsed[i + 1].start : null;
        const end = (typeof item.end === 'number' && item.end > item.start)
          ? item.end
          : (typeof nextStart === 'number' && nextStart > item.start ? nextStart : item.start + 15);
        return { sh: item.sh, idx: item.idx, start: item.start, end };
      });
    }

    function findShotAtSeconds(seconds) {
      const ranges = getShotTimelineRanges();
      if (!ranges.length) return null;
      const sec = Math.max(0, Number(seconds) || 0);
      // Exact range match first
      const exact = ranges.find((r) => sec >= r.start && sec < r.end);
      if (exact) return exact;
      // Otherwise last shot whose start <= sec
      let fallback = ranges[0];
      for (const r of ranges) {
        if (sec >= r.start) fallback = r;
      }
      return fallback;
    }

    function syncReelShotUI(shotId = null, playbackSec = null) {
      const ranges = getShotTimelineRanges();
      if (!ranges.length) {
        if (reelLiveCaption) reelLiveCaption.classList.add('hidden');
        return;
      }
      if (reelLiveCaption) reelLiveCaption.classList.remove('hidden');

      let entry = null;
      if (typeof playbackSec === 'number') {
        lastReelSeconds = playbackSec;
        entry = shotId
          ? (ranges.find((r) => r.sh.id === shotId) || findShotAtSeconds(playbackSec))
          : findShotAtSeconds(playbackSec);
      } else if (shotId) {
        entry = ranges.find((r) => r.sh.id === shotId) || ranges[0];
      } else {
        entry = ranges.find((r) => r.sh.id === activeReelShotId) || ranges[0];
      }
      if (!entry) return;

      activeReelShotId = entry.sh.id;
      const total = ranges.length;
      const numStr = String(entry.idx + 1).padStart(2, '0');
      const totStr = String(total).padStart(2, '0');

      if (reelCapIndex) reelCapIndex.textContent = `SHOT ${numStr}/${totStr}`;
      if (reelCapTc) reelCapTc.textContent = entry.sh.tc;
      if (reelCapTitle) reelCapTitle.textContent = entry.sh.title;
      if (reelCapRole) reelCapRole.textContent = entry.sh.role ? `— ${entry.sh.role}` : '';
      if (reelCapCta) reelCapCta.textContent = state.lang === 'es' ? 'Ver Breakdown ↗' : 'Breakdown ↗';
      if (reelCapDot) {
        reelCapDot.className = isReelPlaying
          ? 'w-2 h-2 rounded-full bg-oliveNode animate-pulse shadow-[0_0_8px_#8FA95D] shrink-0'
          : 'w-2 h-2 rounded-full bg-oliveNode/70 shrink-0';
      }
      if (reelCapProgress) {
        const span = Math.max(1, entry.end - entry.start);
        const pct = typeof playbackSec === 'number'
          ? Math.max(0, Math.min(100, Math.round(((playbackSec - entry.start) / span) * 100)))
          : 0;
        reelCapProgress.style.width = `${pct}%`;
      }
      if (reelLiveCaption) {
        reelLiveCaption.dataset.activeShotId = activeReelShotId;
      }

      if (reelChapterStrip) {
        reelChapterStrip.querySelectorAll('[data-chapter-shot-id]').forEach((pill) => {
          const isAct = pill.dataset.chapterShotId === activeReelShotId;
          pill.classList.toggle('active', isAct);
        });
      }

      if (shotBreakdownList) {
        shotBreakdownList.querySelectorAll('[data-shot-row]').forEach((row) => {
          const isAct = row.dataset.shotRow === activeReelShotId;
          row.classList.toggle('shot-row-active', isAct);
          const badge = row.querySelector('.shot-active-badge');
          if (badge) badge.classList.toggle('hidden', !isAct);
        });
      }
    }

    function openShotBreakdownFor(shotId = null) {
      const targetId = shotId || activeReelShotId || (state.shots[0] && state.shots[0].id);
      if (typeof toggleFocusMode === 'function' && document.body.classList.contains('focus-mode')) {
        toggleFocusMode(false);
      }
      // Pause Vimeo smoothly while reading the shot breakdown
      try {
        if (vimeoPlayer && typeof vimeoPlayer.pause === 'function') {
          vimeoPlayer.pause().catch(() => {});
        } else if (reelIframe && reelIframe.contentWindow) {
          reelIframe.contentWindow.postMessage(JSON.stringify({ method: 'pause' }), '*');
        }
      } catch (_) {}
      isReelPlaying = false;

      if (typeof tabBreakdownBtn !== 'undefined' && tabBreakdownBtn) {
        tabBreakdownBtn.click();
      }
      syncReelShotUI(targetId);

      setTimeout(() => {
        const row = shotBreakdownList && targetId
          ? shotBreakdownList.querySelector(`[data-shot-row="${targetId}"]`)
          : null;
        if (row) {
          row.classList.remove('shot-row-flash');
          void row.offsetWidth;
          row.classList.add('shot-row-flash');
          row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 60);
    }

    if (reelLiveCaption) {
      reelLiveCaption.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openShotBreakdownFor(activeReelShotId);
      });
    }
    if (reelOpenBreakdownBtn) {
      reelOpenBreakdownBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openShotBreakdownFor(activeReelShotId);
      });
    }

    function renderReelChapterStrip() {
      if (!reelChapterStrip) return;
      const ranges = getShotTimelineRanges();
      reelChapterStrip.innerHTML = ranges.map(({ sh, idx, start }) => {
        const isAct = sh.id === activeReelShotId || (!activeReelShotId && idx === 0);
        const startLabel = (String(sh.tc || '').match(/\d{1,2}:\d{2}/) || ['00:00'])[0];
        const shortTitle = sh.title.length > 26 ? sh.title.slice(0, 25) + '…' : sh.title;
        return `
          <div data-chapter-shot-id="${sh.id}" class="reel-chapter-pill ${isAct ? 'active' : ''}">
            <button type="button" data-chapter-seek="${start}" data-chapter-tc="${escapeHtmlAttr(sh.tc)}" data-chapter-id="${sh.id}" class="inline-flex items-center gap-1.5 text-left" title="Saltar al shot ${idx + 1} (${escapeHtmlAttr(sh.tc)})">
              <span class="text-oliveNode font-bold">${String(idx + 1).padStart(2, '0')}</span>
              <span class="text-steelLight/90">${startLabel}</span>
              <span class="text-bone/90 font-sans text-[11px]">${shortTitle}</span>
            </button>
            <button type="button" data-chapter-info="${sh.id}" class="ml-0.5 px-1.5 py-0.5 rounded bg-charcoal/90 border border-sage/25 hover:border-oliveNode text-[9px] text-sageMuted hover:text-oliveNode transition-colors" title="Ver detalles en Shot Breakdown Sheet">ⓘ</button>
          </div>
        `;
      }).join('');

      reelChapterStrip.querySelectorAll('[data-chapter-seek]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const sec = Number(btn.dataset.chapterSeek) || 0;
          const tc = btn.dataset.chapterTc || '';
          const sid = btn.dataset.chapterId || null;
          seekReelToSeconds(sec, tc, sid, true);
        });
      });
      reelChapterStrip.querySelectorAll('[data-chapter-info]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          openShotBreakdownFor(btn.dataset.chapterInfo);
        });
      });
    }

    const reelEditShotsBtn = document.getElementById('reel-edit-shots-btn');
    if (reelEditShotsBtn) {
      reelEditShotsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (typeof toggleFocusMode === 'function') toggleFocusMode(false);
        if (typeof tabBreakdownBtn !== 'undefined' && tabBreakdownBtn) tabBreakdownBtn.click();
      });
    }

    let editingShotRowId = null;

    function formatSecondsToTc(totalSec) {
      const s = Math.max(0, Math.round(Number(totalSec) || 0));
      const mm = String(Math.floor(s / 60)).padStart(2, '0');
      const ss = String(s % 60).padStart(2, '0');
      return `${mm}:${ss}`;
    }

    function suggestNextShotTimecode() {
      const ranges = getShotTimelineRanges();
      if (!ranges.length) return '00:00 — 00:15';
      const lastEnd = ranges[ranges.length - 1].end;
      return `${formatSecondsToTc(lastEnd)} — ${formatSecondsToTc(lastEnd + 15)}`;
    }

    function renderShots() {
      if (!activeReelShotId && state.shots.length) activeReelShotId = state.shots[0].id;
      shotBreakdownList.innerHTML = state.shots.map((sh, idx) => {
        const isAct = sh.id === activeReelShotId;
        const isLast = idx === state.shots.length - 1;
        if (isEditMode && editingShotRowId === sh.id) {
          return `
          <div data-shot-row="${sh.id}" class="p-4 sm:px-6 bg-ink/85 border-l-2 border-amberKey space-y-2.5">
            <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <input data-shot-edit-input="tc" value="${escapeHtmlAttr(sh.tc)}" placeholder="00:00 — 00:18" class="px-2.5 py-1.5 rounded-lg bg-charcoal border border-sage/30 text-xs font-mono text-bone focus:outline-none focus:border-oliveNode" type="text" />
              <input data-shot-edit-input="title" value="${escapeHtmlAttr(sh.title)}" placeholder="Título del Shot" class="px-2.5 py-1.5 rounded-lg bg-charcoal border border-sage/30 text-xs text-bone focus:outline-none focus:border-oliveNode" type="text" />
              <input data-shot-edit-input="role" value="${escapeHtmlAttr(sh.role)}" placeholder="Rol / Especialidad" class="px-2.5 py-1.5 rounded-lg bg-charcoal border border-sage/30 text-xs text-bone focus:outline-none focus:border-oliveNode" type="text" />
              <input data-shot-edit-input="tools" value="${escapeHtmlAttr(sh.tools)}" placeholder="Software (Maya · Arnold)" class="px-2.5 py-1.5 rounded-lg bg-charcoal border border-sage/30 text-xs font-mono text-bone focus:outline-none focus:border-oliveNode" type="text" />
            </div>
            <div class="flex items-center justify-end gap-2">
              <button type="button" data-shot-edit-cancel="${sh.id}" class="px-3 py-1 rounded-lg border border-sage/25 text-xs font-mono text-sageMuted hover:text-bone">Cancelar</button>
              <button type="button" data-shot-edit-save="${sh.id}" class="px-3.5 py-1 rounded-lg bg-oliveNode text-ink font-mono text-xs font-bold hover:bg-amberKey">Guardar Shot</button>
            </div>
          </div>`;
        }
        return `
        <div data-shot-row="${sh.id}" class="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-surface/60 transition-colors ${isAct ? 'shot-row-active' : ''}">
          <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-seek-tc="${escapeHtmlAttr(sh.tc)}" data-shot-id="${sh.id}" data-shot-field="tc" ${isEditMode ? 'contenteditable="true"' : ''} class="shot-seek-btn font-mono text-xs text-oliveNode font-semibold w-36 text-left px-2 py-1 rounded-md bg-oliveNode/10 border border-oliveNode/30 hover:bg-oliveNode hover:text-ink ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50' : ''}" title="${isEditMode ? 'Editar timecode' : 'Saltar a este timecode en el Reel'}">▶ ${sh.tc}</button>
              <button type="button" data-preview-shot-tc="${escapeHtmlAttr(sh.tc)}" data-preview-shot-id="${sh.id}" class="edit-only px-1.5 py-1 rounded-md bg-ink border border-oliveNode/40 text-oliveNode hover:bg-oliveNode hover:text-ink font-mono text-[10px]" title="Probar este timecode en el Vimeo Reel">▶</button>
            </div>
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-mono text-[10px] text-sageMuted/70">${String(idx + 1).padStart(2, '0')}</span>
                <p data-shot-id="${sh.id}" data-shot-field="title" ${isEditMode ? 'contenteditable="true"' : ''} class="text-sm font-semibold text-bone ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${sh.title}</p>
                <span class="shot-active-badge ${isAct ? '' : 'hidden'} font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-oliveNode/20 border border-oliveNode/45 text-oliveNode">● Active</span>
              </div>
              <p data-shot-id="${sh.id}" data-shot-field="role" ${isEditMode ? 'contenteditable="true"' : ''} class="text-xs text-steelLight ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${sh.role}</p>
            </div>
          </div>
          <div class="flex items-center gap-2.5 flex-wrap">
            <span data-shot-id="${sh.id}" data-shot-field="tools" ${isEditMode ? 'contenteditable="true"' : ''} class="font-mono text-[11px] text-sageMuted ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${sh.tools}</span>
            <div class="edit-only items-center gap-1">
              ${idx > 0 ? `<button type="button" data-shot-up="${idx}" class="px-1.5 py-0.5 rounded bg-ink border border-sage/25 text-[10px] text-sageMuted hover:text-bone" title="Subir shot">↑</button>` : ''}
              ${!isLast ? `<button type="button" data-shot-down="${idx}" class="px-1.5 py-0.5 rounded bg-ink border border-sage/25 text-[10px] text-sageMuted hover:text-bone" title="Bajar shot">↓</button>` : ''}
              <button type="button" data-shot-edit="${sh.id}" class="px-2 py-0.5 rounded bg-amberKey/20 border border-amberKey/50 text-[10px] font-mono text-amberKey hover:bg-amberKey/35" title="Editar shot">✎</button>
              <button type="button" data-del-shot="${sh.id}" class="px-1.5 py-0.5 rounded bg-red-500/15 border border-red-400/40 text-[10px] text-red-300 hover:bg-red-500/25" title="Eliminar shot">✕</button>
            </div>
          </div>
        </div>
      `;
      }).join('');

      shotBreakdownList.querySelectorAll('[data-del-shot]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.shots = state.shots.filter(s => s.id !== btn.dataset.delShot);
          if (activeReelShotId === btn.dataset.delShot) activeReelShotId = state.shots[0] ? state.shots[0].id : null;
          if (editingShotRowId === btn.dataset.delShot) editingShotRowId = null;
          saveState(false, true);
          renderShots();
        });
      });
      shotBreakdownList.querySelectorAll('[data-shot-up]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.shotUp);
          [state.shots[i - 1], state.shots[i]] = [state.shots[i], state.shots[i - 1]];
          saveState(false, true);
          renderShots();
        });
      });
      shotBreakdownList.querySelectorAll('[data-shot-down]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.shotDown);
          [state.shots[i + 1], state.shots[i]] = [state.shots[i], state.shots[i + 1]];
          saveState(false, true);
          renderShots();
        });
      });
      shotBreakdownList.querySelectorAll('[data-shot-edit]').forEach(btn => {
        btn.addEventListener('click', () => {
          editingShotRowId = btn.dataset.shotEdit;
          renderShots();
        });
      });
      shotBreakdownList.querySelectorAll('[data-shot-edit-cancel]').forEach(btn => {
        btn.addEventListener('click', () => {
          editingShotRowId = null;
          renderShots();
        });
      });
      shotBreakdownList.querySelectorAll('[data-shot-edit-save]').forEach(btn => {
        btn.addEventListener('click', () => {
          const sid = btn.dataset.shotEditSave;
          const row = btn.closest('[data-shot-row]');
          const sh = state.shots.find(s => s.id === sid);
          if (sh && row) {
            sh.tc = row.querySelector('[data-shot-edit-input="tc"]').value.trim() || sh.tc;
            sh.title = row.querySelector('[data-shot-edit-input="title"]').value.trim() || sh.title;
            sh.role = row.querySelector('[data-shot-edit-input="role"]').value.trim() || sh.role;
            sh.tools = row.querySelector('[data-shot-edit-input="tools"]').value.trim() || sh.tools;
          }
          editingShotRowId = null;
          saveState(false, true);
          renderShots();
        });
      });
      shotBreakdownList.querySelectorAll('[data-preview-shot-tc]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const rawTc = btn.dataset.previewShotTc || '';
          const match = rawTc.match(/(\d{1,2}):(\d{2})/);
          if (!match) return;
          const seconds = Number(match[1]) * 60 + Number(match[2]);
          seekReelToSeconds(seconds, rawTc, btn.dataset.previewShotId || null, false);
        });
      });
      shotBreakdownList.querySelectorAll('[data-seek-tc]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          if (isEditMode) return;
          e.stopPropagation();
          const rawTc = btn.dataset.seekTc || '';
          const match = rawTc.match(/(\d{1,2}):(\d{2})/);
          if (!match) return;
          const seconds = Number(match[1]) * 60 + Number(match[2]);
          seekReelToSeconds(seconds, rawTc, btn.dataset.shotId || null, false);
        });
      });
      shotBreakdownList.querySelectorAll('[data-shot-field]').forEach(el => {
        el.addEventListener('blur', () => {
          const sh = state.shots.find(s => s.id === el.dataset.shotId);
          if (!sh) return;
          const field = el.dataset.shotField;
          const cleanText = field === 'tc'
            ? el.textContent.replace(/^▶\s*/, '').trim()
            : el.textContent.trim();
          if (cleanText) {
            sh[field] = cleanText;
            if (field === 'tc') el.dataset.seekTc = cleanText;
            saveState(true, true);
            renderReelChapterStrip();
            syncReelShotUI(activeReelShotId);
          }
        });
      });

      renderReelChapterStrip();
      syncReelShotUI(activeReelShotId);
    }

    document.getElementById('add-shot-btn').addEventListener('click', () => {
      const opening = addShotBox.classList.contains('hidden');
      addShotBox.classList.toggle('hidden');
      if (opening) {
        const tcInp = document.getElementById('new-shot-tc');
        if (tcInp && !tcInp.value.trim()) tcInp.value = suggestNextShotTimecode();
        document.getElementById('new-shot-title')?.focus();
      }
    });
    const sortShotsTcBtn = document.getElementById('sort-shots-tc-btn');
    if (sortShotsTcBtn) {
      sortShotsTcBtn.addEventListener('click', () => {
        state.shots.sort((a, b) => parseTimecodePair(a.tc).start - parseTimecodePair(b.tc).start);
        saveState(false, true);
        renderShots();
        showToast('Shots ordenados por timecode');
      });
    }
    document.getElementById('cancel-add-shot').addEventListener('click', () => addShotBox.classList.add('hidden'));
    document.getElementById('confirm-add-shot').addEventListener('click', () => {
      const title = document.getElementById('new-shot-title').value.trim();
      if (!title) { showToast('Escribe el nombre del proyecto / shot'); return; }
      const newShot = {
        id: 'sh-' + Date.now(),
        tc: document.getElementById('new-shot-tc').value.trim() || suggestNextShotTimecode(),
        title,
        role: document.getElementById('new-shot-role').value.trim() || 'Lighting & LookDev',
        tools: document.getElementById('new-shot-tools').value.trim() || 'Maya · Arnold · Nuke'
      };
      state.shots.push(newShot);
      activeReelShotId = newShot.id;
      ['new-shot-tc', 'new-shot-title', 'new-shot-role', 'new-shot-tools'].forEach(id => document.getElementById(id).value = '');
      addShotBox.classList.add('hidden');
      saveState(false, true);
      renderShots();
    });

    // =========================================================
    // PROYECTOS: RENDER, FILTRO, COVER SLIDESHOW, DND, MODAL AOV Y EDICIÓN
    // =========================================================
    const projectsGrid = document.getElementById('projects-grid');
    const localProjectLoopBlobs = {};
    const unlockedNdaIds = new Set();
    let pendingNdaProjectId = null;
    let draggedProjectId = null;

    function isProjectNdaLocked(p) {
      return Boolean(p && p.nda && !unlockedNdaIds.has(p.id) && !isEditMode);
    }

    function escapeHtmlAttr(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    function getFilteredProjects(filter = activeFilter) {
      const normalizedFilter = String(filter || 'all').toLowerCase().trim();
      const sourceList = (Array.isArray(state.projects) && state.projects.length)
        ? state.projects
        : DEFAULT_PROJECTS.map(normalizeProjectRecord);
      if (normalizedFilter === 'all') return sourceList;
      if (normalizedFilter === 'nda') {
        return sourceList.filter((p) => p.nda || (Array.isArray(p.roles) && p.roles.some((r) => String(r).toLowerCase() === 'nda')));
      }
      return sourceList.filter((p) => {
        const haystack = [
          ...(Array.isArray(p.roles) ? p.roles : []),
          p.category || ''
        ].join(' ').toLowerCase();
        return haystack.includes(normalizedFilter);
      });
    }

    function moveProjectByDelta(projectId, delta) {
      const idx = state.projects.findIndex((p) => p.id === projectId);
      if (idx === -1) return;
      const targetIdx = idx + delta;
      if (targetIdx < 0 || targetIdx >= state.projects.length) return;
      const [moved] = state.projects.splice(idx, 1);
      state.projects.splice(targetIdx, 0, moved);
      saveState(false, true);
      renderProjects();
    }

    function renderProjectFiltersUI() {
      document.querySelectorAll('#project-filters .filter-btn').forEach((b) => {
        const isActive = String(b.dataset.filter || '').toLowerCase() === String(activeFilter || 'all').toLowerCase();
        b.className = isActive
          ? 'filter-btn px-3.5 py-1.5 rounded-full text-xs font-mono bg-oliveNode text-ink border border-oliveNode font-semibold transition-all'
          : 'filter-btn px-3.5 py-1.5 rounded-full text-xs font-mono bg-charcoal text-sageMuted border border-sage/25 hover:border-steelLight hover:text-bone transition-all';
      });
    }

    function renderProjects(filter = activeFilter) {
      const normalizedFilter = String(filter || 'all').toLowerCase().trim();
      activeFilter = normalizedFilter === 'all' ? 'all' : filter;
      renderProjectFiltersUI();

      const filtered = getFilteredProjects(activeFilter);
      if (!filtered.length) {
        projectsGrid.innerHTML = `
          <div class="col-span-full text-center py-12 px-6 rounded-2xl bg-charcoal/60 border border-sage/20 font-mono text-xs text-sageMuted space-y-3">
            <p>No hay proyectos en el filtro actual (${escapeHtmlAttr(activeFilter)}).</p>
            <button type="button" id="reset-project-filter-btn" class="px-4 py-1.5 rounded-full bg-oliveNode text-ink font-semibold hover:bg-amberKey transition-colors">Ver todos los proyectos</button>
          </div>`;
        const resetBtn = document.getElementById('reset-project-filter-btn');
        if (resetBtn) resetBtn.addEventListener('click', () => renderProjects('all'));
      } else {
        projectsGrid.innerHTML = filtered.map((p, idx) => {
          const frames = getProjectFrames(p);
          const coverSrc = frames[0] ? resolveAssetUrl(frames[0]) : '';
          const encodedFrames = escapeHtmlAttr(JSON.stringify(frames));
          const thumbHtml = coverSrc
            ? `<div class="project-cover-stage relative w-full h-full" data-cover-frames="${encodedFrames}" data-slide-idx="0">
                 <img src="${escapeHtmlAttr(coverSrc)}" alt="${escapeHtmlAttr(p.title)}" loading="eager" class="cover-img-front absolute inset-0 w-full h-full object-cover transition-opacity duration-500" style="opacity:1;" />
                 ${frames.length > 1 ? `<img src="${escapeHtmlAttr(resolveAssetUrl(frames[1]))}" alt="" aria-hidden="true" loading="lazy" class="cover-img-back absolute inset-0 w-full h-full object-cover transition-opacity duration-500" style="opacity:0;" />` : ''}
               </div>`
            : (p.svgArt || DEFAULT_PROJECTS[0].svgArt || '');

          const slideIndicators = (!isProjectNdaLocked(p) && frames.length > 1)
            ? `<div class="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1.5 px-2 py-1 rounded-full bg-ink/80 backdrop-blur-sm border border-sage/25 pointer-events-none">
                 <div class="flex items-center gap-1">
                   ${frames.map((_, fIdx) => `<span class="cover-slide-dot ${fIdx === 0 ? 'active' : ''}"></span>`).join('')}
                 </div>
                 <span class="cover-frame-counter font-mono text-[9px] text-bone/90 ml-0.5">1/${frames.length}</span>
               </div>`
            : '';

          const loopSrc = localProjectLoopBlobs[p.id] || resolveAssetUrl(p.hoverVideo || '');
          const loopHtml = loopSrc
            ? `<video class="project-hover-video" src="${escapeHtmlAttr(loopSrc)}" muted loop playsinline preload="metadata"></video>
               <span class="absolute bottom-2.5 left-2.5 z-20 font-mono text-[9px] px-2 py-0.5 rounded bg-ink/80 border border-oliveNode/45 text-oliveNode tracking-wider">▶ LOOP</span>`
            : '';
          const locked = isProjectNdaLocked(p);
          const lockOverlay = locked ? `
            <div class="absolute inset-0 z-20 bg-ink/85 backdrop-blur-md flex flex-col items-center justify-center gap-2 p-4 text-center">
              <span class="w-10 h-10 rounded-full bg-amberKey/15 border border-amberKey/50 flex items-center justify-center text-amberKey text-base">🔒</span>
              <span class="font-mono text-[10px] uppercase tracking-widest text-amberKey">NDA Protected</span>
              <span class="font-mono text-[10px] text-sageMuted">Click to enter access code</span>
            </div>` : '';
          const ndaBadge = p.nda ? `<span class="font-mono text-[10px] px-2 py-0.5 rounded-md bg-amberKey/15 border border-amberKey/40 text-amberKey">🔒 NDA</span>` : '';
          const globalIdx = state.projects.findIndex((item) => item.id === p.id);
          const editControls = `
            <div class="edit-only absolute top-3 left-3 z-30 items-center gap-1">
              <button type="button" data-edit-id="${p.id}" class="edit-card-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amberKey text-ink font-mono text-[10px] font-bold shadow-lg hover:bg-oliveNode">
                ✎ Editar
              </button>
              ${globalIdx > 0 ? `<button type="button" data-move-proj="${p.id}" data-move-dir="-1" class="w-6 h-6 rounded-full bg-ink/90 border border-sage/35 text-bone hover:border-oliveNode hover:text-oliveNode font-mono text-[11px] flex items-center justify-center" title="Mover izquierda">←</button>` : ''}
              ${globalIdx < state.projects.length - 1 ? `<button type="button" data-move-proj="${p.id}" data-move-dir="1" class="w-6 h-6 rounded-full bg-ink/90 border border-sage/35 text-bone hover:border-oliveNode hover:text-oliveNode font-mono text-[11px] flex items-center justify-center" title="Mover derecha">→</button>` : ''}
            </div>`;

          return `
          <article data-id="${p.id}" draggable="${isEditMode ? 'true' : 'false'}" class="project-card ink-card ${locked ? 'nda-locked-card' : ''} rounded-2xl overflow-hidden cursor-pointer flex flex-col group relative">
            <div class="relative aspect-video overflow-hidden bg-ink border-b border-sage/15">
              <div class="w-full h-full ${locked ? 'blur-sm scale-105' : 'group-hover:scale-105'} transition-transform duration-500">${thumbHtml}</div>
              ${locked ? '' : loopHtml}
              ${slideIndicators}
              ${lockOverlay}
              <span data-proj-inline="${p.id}" data-proj-field="year" ${isEditMode ? 'contenteditable="true"' : ''} class="absolute top-3 right-3 z-30 font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-ink/80 border border-steel/40 text-bone ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/60' : ''}">${p.year}</span>
              ${editControls}
            </div>
            <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span data-proj-inline="${p.id}" data-proj-field="category" ${isEditMode ? 'contenteditable="true"' : ''} class="font-mono text-[11px] text-oliveNode uppercase tracking-wider inline-block ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${p.category}</span>
                <h3 data-proj-inline="${p.id}" data-proj-field="title" ${isEditMode ? 'contenteditable="true"' : ''} class="text-lg font-bold text-bone mt-0.5 group-hover:text-steelLight transition-colors ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${p.title}</h3>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${ndaBadge}
                ${p.roles.filter((r) => r !== 'NDA').map((r) => `<span class="font-mono text-[10px] px-2 py-0.5 rounded-md bg-ink border border-sage/20 text-sageMuted">${r}</span>`).join('')}
              </div>
            </div>
          </article>`;
        }).join('');
      }

      document.querySelectorAll('[data-proj-inline]').forEach((el) => {
        el.addEventListener('click', (e) => { if (isEditMode) e.stopPropagation(); });
        el.addEventListener('blur', () => {
          const p = state.projects.find((item) => item.id === el.dataset.projInline);
          if (p) {
            const val = el.textContent.trim();
            if (val && val !== p[el.dataset.projField]) {
              p[el.dataset.projField] = val;
              saveState(true);
              renderContactSheet(getFilteredProjects(activeFilter));
            }
          }
        });
      });

      document.querySelectorAll('[data-move-proj]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          moveProjectByDelta(btn.dataset.moveProj, Number(btn.dataset.moveDir));
        });
      });

      renderContactSheet(filtered);

      document.querySelectorAll('.project-card').forEach((card) => {
        const pid = card.dataset.id;
        const hv = card.querySelector('.project-hover-video');
        if (hv) {
          card.addEventListener('mouseenter', () => {
            hv.classList.add('ready');
            card.classList.add('playing-loop');
            hv.play().catch(() => {});
          });
          card.addEventListener('mouseleave', () => {
            card.classList.remove('playing-loop');
            hv.pause();
            hv.currentTime = 0;
          });
        }

        // Drag & Drop Reorder in Edit Mode
        card.addEventListener('dragstart', (e) => {
          if (!isEditMode) { e.preventDefault(); return; }
          draggedProjectId = pid;
          card.style.opacity = '0.45';
          if (e.dataTransfer) e.dataTransfer.setData('text/plain', pid);
        });
        card.addEventListener('dragend', () => {
          card.style.opacity = '';
          projectsGrid.querySelectorAll('.project-card').forEach((c) => c.classList.remove('ring-2', 'ring-amberKey'));
          draggedProjectId = null;
        });
        card.addEventListener('dragover', (e) => {
          if (!isEditMode || !draggedProjectId || draggedProjectId === pid) return;
          e.preventDefault();
          card.classList.add('ring-2', 'ring-amberKey');
        });
        card.addEventListener('dragleave', () => card.classList.remove('ring-2', 'ring-amberKey'));
        card.addEventListener('drop', (e) => {
          if (!isEditMode || !draggedProjectId || draggedProjectId === pid) return;
          e.preventDefault();
          card.classList.remove('ring-2', 'ring-amberKey');
          const fromIdx = state.projects.findIndex((x) => x.id === draggedProjectId);
          const toIdx = state.projects.findIndex((x) => x.id === pid);
          if (fromIdx < 0 || toIdx < 0) return;
          const [moved] = state.projects.splice(fromIdx, 1);
          state.projects.splice(toIdx, 0, moved);
          saveState(false, true);
          renderProjects();
        });

        card.addEventListener('click', (e) => {
          if (isEditMode && e.target.closest('[data-proj-inline]')) return;
          if (e.target.closest('[data-move-proj]')) return;
          const editBtn = e.target.closest('.edit-card-btn');
          if (editBtn) {
            e.stopPropagation();
            openProjectModal(editBtn.dataset.editId, true);
          } else {
            const pObj = state.projects.find((item) => item.id === pid);
            if (pObj && isProjectNdaLocked(pObj)) openNdaModal(pObj.id);
            else openProjectModal(pid, false);
          }
        });
      });

      if (typeof window.refreshCoverSlideshow === 'function') {
        window.refreshCoverSlideshow();
      }
      if (typeof window.observeAllMediaTransitions === 'function') {
        window.observeAllMediaTransitions(projectsGrid);
      }
    }

    function renderContactSheet(list) {
      const sheetEl = document.getElementById('projects-contact-sheet');
      if (!sheetEl) return;
      sheetEl.innerHTML = list.map((p, idx) => `
        <button type="button" data-sheet-id="${p.id}" class="contact-sheet-item ${p.id === currentProjectId ? 'active' : ''}">
          <span class="text-oliveNode">${String(idx + 1).padStart(2, '0')}</span>
          <span>${p.title}</span>
          ${p.nda ? '<span class="text-amberKey">🔒</span>' : ''}
        </button>
      `).join('');
      sheetEl.querySelectorAll('[data-sheet-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pObj = state.projects.find((item) => item.id === btn.dataset.sheetId);
          if (!pObj) return;
          if (isProjectNdaLocked(pObj)) openNdaModal(pObj.id);
          else openProjectModal(pObj.id, false);
        });
      });
    }

    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderProjects(btn.dataset.filter);
      });
    });

    const projectModal = document.getElementById('project-modal');
    const modalViewBody = document.getElementById('modal-view-body');
    const modalEditBody = document.getElementById('modal-edit-body');
    const modalEditToggle = document.getElementById('modal-edit-toggle');
    const modalMeta = document.getElementById('modal-meta');
    const modalTitle = document.getElementById('modal-title');
    const modalVisualStage = document.getElementById('modal-visual-stage');
    const modalAovBadge = document.getElementById('modal-aov-badge');
    const modalRoles = document.getElementById('modal-roles');
    const modalDesc = document.getElementById('modal-desc');
    const modalProcesses = document.getElementById('modal-processes');
    const modalSoftware = document.getElementById('modal-software');

    const modalCompGrid = document.getElementById('modal-comp-grid');
    const modalFrameCounter = document.getElementById('modal-frame-counter');
    const modalPrevFrameBtn = document.getElementById('modal-prev-frame');
    const modalNextFrameBtn = document.getElementById('modal-next-frame');
    const modalFrameThumbs = document.getElementById('modal-frame-thumbs');
    const modalColorScript = document.getElementById('modal-color-script');
    const modalPrevProjectBtn = document.getElementById('modal-prev-project');
    const modalNextProjectBtn = document.getElementById('modal-next-project');
    const modalProjectIndexEl = document.getElementById('modal-project-index');
    let currentFrameIdx = 0;
    let currentAovKey = 'beauty';
    let draftProjectFrames = [];

    const aovStyles = {
      beauty:   { label: 'View: Final Frame (RGB)', filter: 'none', grid: false },
      values:   { label: 'Analysis: Luminance / Values (B&W)', filter: 'grayscale(1) contrast(1.08)', grid: false },
      contrast: { label: 'Analysis: Key / Shadow Read', filter: 'grayscale(1) contrast(2.2) brightness(0.95)', grid: false },
      grid:     { label: 'Analysis: Composition & Rule of Thirds', filter: 'none', grid: true }
    };

    function getProjectFrames(p) {
      if (!p) return [];
      const arr = Array.isArray(p.frames) ? p.frames.filter((f) => typeof f === 'string' && f.trim()) : [];
      if (arr.length > 0) return arr;
      if (p.images && p.images.beauty) return [p.images.beauty];
      return [];
    }

    function navigateProjectInModal(delta) {
      const list = getFilteredProjects(activeFilter).filter((p) => !isProjectNdaLocked(p));
      if (list.length < 2) return;
      const idx = list.findIndex((p) => p.id === currentProjectId);
      const nextIdx = (idx === -1) ? 0 : (idx + delta + list.length) % list.length;
      const editingNow = !modalEditBody.classList.contains('hidden');
      openProjectModal(list[nextIdx].id, editingNow);
    }

    function updateModalProjectNavUI() {
      const list = getFilteredProjects(activeFilter).filter((p) => !isProjectNdaLocked(p));
      const idx = list.findIndex((p) => p.id === currentProjectId);
      const showNav = list.length > 1 && idx !== -1;
      if (modalProjectIndexEl) {
        modalProjectIndexEl.textContent = showNav ? `${idx + 1} / ${list.length}` : '1 / 1';
      }
      if (modalPrevProjectBtn) modalPrevProjectBtn.disabled = !showNav;
      if (modalNextProjectBtn) modalNextProjectBtn.disabled = !showNav;
    }

    if (modalPrevProjectBtn) modalPrevProjectBtn.addEventListener('click', () => navigateProjectInModal(-1));
    if (modalNextProjectBtn) modalNextProjectBtn.addEventListener('click', () => navigateProjectInModal(1));

    // Extractor automático de Color Script (5 tonos dominantes reales vía canvas)
    function renderColorSwatches(hexList) {
      modalColorScript.innerHTML = hexList.map((hex) => `
        <button type="button" data-copy-hex="${hex}" class="color-script-swatch" style="background-color: ${hex};" title="Copiar ${hex}">
          <span class="color-script-hex">${hex}</span>
        </button>
      `).join('');
      modalColorScript.querySelectorAll('[data-copy-hex]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const hex = btn.dataset.copyHex;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(hex).then(() => showToast('Color copiado: ' + hex));
          } else {
            showToast('Color: ' + hex);
          }
        });
      });
    }

    function extractColorScriptFromSrc(src, fallbackSvg = '') {
      if (!src) {
        const matches = (fallbackSvg || '').match(/#[0-9A-Fa-f]{6}/g) || ['#0B0E0D', '#223542', '#4E789E', '#8FA95D', '#E89D72'];
        const unique = [...new Set(matches.map((c) => c.toUpperCase()))].slice(0, 5);
        while (unique.length < 5) unique.push('#171D1A');
        renderColorSwatches(unique);
        return;
      }
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          const cw = 64, ch = 36;
          c.width = cw; c.height = ch;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, cw, ch);
          const data = ctx.getImageData(0, 0, cw, ch).data;
          const buckets = new Map();
          for (let i = 0; i < data.length; i += 4) {
            if (data[i + 3] < 128) continue;
            const r = Math.min(255, Math.round(data[i] / 24) * 24);
            const g = Math.min(255, Math.round(data[i + 1] / 24) * 24);
            const b = Math.min(255, Math.round(data[i + 2] / 24) * 24);
            const key = `${r},${g},${b}`;
            buckets.set(key, (buckets.get(key) || 0) + 1);
          }
          const sorted = [...buckets.entries()].sort((a, b) => b[1] - a[1]);
          const picked = [];
          for (const [key] of sorted) {
            const [r, g, b] = key.split(',').map(Number);
            const tooClose = picked.some(([pr, pg, pb]) => Math.hypot(r - pr, g - pg, b - pb) < 42);
            if (!tooClose) picked.push([r, g, b]);
            if (picked.length === 5) break;
          }
          picked.sort((a, b) => (0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2]) - (0.299 * b[0] + 0.587 * b[1] + 0.114 * b[2]));
          const hexes = picked.map(([r, g, b]) => '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase());
          renderColorSwatches(hexes.length ? hexes : ['#0B0E0D', '#223542', '#4E789E', '#8FA95D', '#E89D72']);
        } catch (err) {
          renderColorSwatches(['#0B0E0D', '#223542', '#4E789E', '#8FA95D', '#E89D72']);
        }
      };
      img.onerror = () => renderColorSwatches(['#0B0E0D', '#223542', '#4E789E', '#8FA95D', '#E89D72']);
      img.src = resolveAssetUrl(src);
    }

    function renderModalFrameControls(frames) {
      const multi = frames.length > 1;
      modalFrameCounter.classList.toggle('hidden', !multi);
      modalPrevFrameBtn.classList.toggle('hidden', !multi);
      modalNextFrameBtn.classList.toggle('hidden', !multi);
      modalFrameThumbs.classList.toggle('hidden', !multi);
      if (multi) {
        modalFrameCounter.textContent = `Frame ${currentFrameIdx + 1} / ${frames.length}`;
        modalFrameThumbs.innerHTML = frames.map((src, idx) => `
          <button type="button" data-frame-idx="${idx}" class="relative w-20 aspect-video rounded-lg overflow-hidden border-2 shrink-0 transition-all ${idx === currentFrameIdx ? 'border-oliveNode scale-105 shadow-[0_0_12px_rgba(143,169,93,0.45)]' : 'border-sage/20 opacity-65 hover:opacity-100'}">
            <img src="${escapeHtmlAttr(resolveAssetUrl(src))}" alt="Frame ${idx + 1}" class="w-full h-full object-cover" />
            <span class="absolute bottom-0.5 right-1 font-mono text-[8px] px-1 rounded bg-ink/80 text-bone">${idx + 1}</span>
          </button>
        `).join('');
        modalFrameThumbs.querySelectorAll('[data-frame-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            currentFrameIdx = Number(btn.dataset.frameIdx);
            setAovPass(currentAovKey);
          });
        });
        const activeThumb = modalFrameThumbs.querySelector(`[data-frame-idx="${currentFrameIdx}"]`);
        if (activeThumb && activeThumb.scrollIntoView) {
          activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      }
    }

    function setAovPass(passKey) {
      currentAovKey = passKey;
      const p = state.projects.find((item) => item.id === currentProjectId);
      if (!p) return;
      const cfg = aovStyles[passKey] || aovStyles.beauty;
      const frames = getProjectFrames(p);
      if (currentFrameIdx >= frames.length) currentFrameIdx = 0;

      if (frames.length > 0) {
        const activeSrc = resolveAssetUrl(frames[currentFrameIdx]);
        modalVisualStage.innerHTML = `<img src="${escapeHtmlAttr(activeSrc)}" alt="${escapeHtmlAttr(p.title)} — Frame ${currentFrameIdx + 1}" class="w-full h-full object-cover" />`;
        extractColorScriptFromSrc(frames[currentFrameIdx]);
      } else {
        const svg = p.svgArt || DEFAULT_PROJECTS[0].svgArt || '';
        modalVisualStage.innerHTML = svg;
        extractColorScriptFromSrc('', svg);
      }
      if (typeof window.triggerMediaTransition === 'function' && modalVisualStage.parentElement && passKey === 'beauty') {
        window.triggerMediaTransition(modalVisualStage.parentElement, null, { fast: true, force: true });
      }
      renderModalFrameControls(frames);
      modalVisualStage.style.filter = cfg.filter;
      modalCompGrid.classList.toggle('hidden', !cfg.grid);
      modalAovBadge.textContent = cfg.label;
      document.querySelectorAll('.aov-btn').forEach((btn) => {
        const active = btn.dataset.aov === passKey;
        btn.className = active
          ? 'aov-btn px-3 py-1 rounded-lg font-mono text-xs bg-oliveNode text-ink font-medium'
          : 'aov-btn px-3 py-1 rounded-lg font-mono text-xs bg-ink text-sageMuted border border-sage/25 hover:text-bone';
      });
    }

    function stepModalFrame(delta) {
      const p = state.projects.find((item) => item.id === currentProjectId);
      if (!p) return;
      const frames = getProjectFrames(p);
      if (frames.length < 2) return;
      currentFrameIdx = (currentFrameIdx + delta + frames.length) % frames.length;
      setAovPass(currentAovKey);
    }

    modalPrevFrameBtn.addEventListener('click', () => stepModalFrame(-1));
    modalNextFrameBtn.addEventListener('click', () => stepModalFrame(1));

    // Keyboard navigation inside Project Modal (←/→ frames, Shift+←/→ projects)
    window.addEventListener('keydown', (e) => {
      if (projectModal.classList.contains('hidden')) return;
      if (!modalEditBody.classList.contains('hidden')) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (e.shiftKey) navigateProjectInModal(-1);
        else stepModalFrame(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (e.shiftKey) navigateProjectInModal(1);
        else stepModalFrame(1);
      }
    });

    document.querySelectorAll('.aov-btn').forEach((btn) => btn.addEventListener('click', () => setAovPass(btn.dataset.aov)));

    function populateProjectView(p) {
      currentFrameIdx = 0;
      modalMeta.textContent = `${p.client} // ${p.category} // ${p.year}`;
      modalTitle.textContent = p.title;
      modalDesc.textContent = p.desc;
      modalRoles.innerHTML = p.roles.map((r) => `<span class="font-mono text-xs px-2.5 py-1 rounded-full bg-steel/20 border border-steelLight/40 text-steelLight">${r}</span>`).join('');
      modalProcesses.innerHTML = p.processes.map((item) => `<li class="flex items-start gap-2.5"><span class="text-oliveNode mt-0.5">▸</span><span>${item}</span></li>`).join('');
      modalSoftware.innerHTML = p.software.map((sw) => `<span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-ink border border-sage/25 text-bone">${sw}</span>`).join('');
      const hud = p.hud || { renderer: p.software[1] || 'Arnold', color: 'ACEScg', pipe: p.software[0] || 'Maya / USD', deliv: p.roles[0] || 'Final Comp' };
      document.getElementById('modal-hud-renderer').textContent = hud.renderer;
      document.getElementById('modal-hud-color').textContent = hud.color;
      document.getElementById('modal-hud-pipe').textContent = hud.pipe;
      document.getElementById('modal-hud-deliv').textContent = hud.deliv;
      updateModalProjectNavUI();
      setAovPass('beauty');
    }

    function updateImageStatusBadges() {
      const el = document.getElementById('status-img-beauty');
      if (el) el.textContent = `(${draftProjectFrames.length}/10 frames)`;
      const listEl = document.getElementById('edit-frames-list');
      if (!listEl) return;
      listEl.innerHTML = draftProjectFrames.map((src, idx) => `
        <div class="relative aspect-video rounded-lg overflow-hidden border ${idx === 0 ? 'border-oliveNode ring-1 ring-oliveNode/60' : 'border-sage/30'} bg-charcoal group/frame">
          <img src="${escapeHtmlAttr(resolveAssetUrl(src))}" alt="Frame ${idx + 1}" class="w-full h-full object-cover" />
          <span class="absolute bottom-1 left-1 font-mono text-[9px] px-1.5 py-0.5 rounded bg-ink/85 text-bone">${idx === 0 ? '★ Cover' : 'F' + (idx + 1)}</span>
          <div class="absolute top-1 right-1 flex items-center gap-0.5">
            ${idx > 0 ? `<button type="button" data-cover-frame="${idx}" class="w-5 h-5 rounded-full bg-ink/85 text-amberKey hover:bg-amberKey hover:text-ink text-[10px] flex items-center justify-center" title="Usar como portada">★</button>` : ''}
            ${idx > 0 ? `<button type="button" data-move-frame="${idx}" data-dir="-1" class="w-5 h-5 rounded-full bg-ink/85 text-bone hover:text-oliveNode text-[10px] flex items-center justify-center" title="Mover izquierda">‹</button>` : ''}
            ${idx < draftProjectFrames.length - 1 ? `<button type="button" data-move-frame="${idx}" data-dir="1" class="w-5 h-5 rounded-full bg-ink/85 text-bone hover:text-oliveNode text-[10px] flex items-center justify-center" title="Mover derecha">›</button>` : ''}
            <button type="button" data-rm-frame="${idx}" class="w-5 h-5 rounded-full bg-ink/85 text-red-300 hover:text-red-400 text-[10px] flex items-center justify-center" title="Quitar frame">✕</button>
          </div>
        </div>
      `).join('');
      listEl.querySelectorAll('[data-rm-frame]').forEach((btn) => {
        btn.addEventListener('click', () => {
          draftProjectFrames.splice(Number(btn.dataset.rmFrame), 1);
          updateImageStatusBadges();
        });
      });
      listEl.querySelectorAll('[data-cover-frame]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.coverFrame);
          const [picked] = draftProjectFrames.splice(i, 1);
          draftProjectFrames.unshift(picked);
          updateImageStatusBadges();
          showToast('Portada actualizada (pulsa Guardar Cambios)');
        });
      });
      listEl.querySelectorAll('[data-move-frame]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.moveFrame);
          const dir = Number(btn.dataset.dir);
          const target = i + dir;
          if (target < 0 || target >= draftProjectFrames.length) return;
          [draftProjectFrames[i], draftProjectFrames[target]] = [draftProjectFrames[target], draftProjectFrames[i]];
          updateImageStatusBadges();
        });
      });
    }

    function populateProjectEditForm(p) {
      document.getElementById('edit-p-title').value = p.title;
      document.getElementById('edit-p-category').value = p.category;
      document.getElementById('edit-p-client').value = p.client;
      document.getElementById('edit-p-year').value = p.year;
      document.getElementById('edit-p-roles').value = p.roles.join(', ');
      document.getElementById('edit-p-desc').value = p.desc;
      document.getElementById('edit-p-processes').value = p.processes.join('\n');
      document.getElementById('edit-p-software').value = p.software.join(', ');
      const hud = p.hud || { renderer: 'Arnold', color: 'ACEScg', pipe: 'Maya / USD', deliv: 'Final Comp' };
      document.getElementById('edit-p-renderer').value = hud.renderer;
      document.getElementById('edit-p-color').value = hud.color;
      document.getElementById('edit-p-pipe').value = hud.pipe;
      document.getElementById('edit-p-deliv').value = hud.deliv;
      draftProjectFrames = [...getProjectFrames(p)];
      document.getElementById('edit-p-nda').checked = Boolean(p.nda);
      document.getElementById('edit-p-nda-code').value = p.ndaCode || '';
      document.getElementById('edit-p-hover-video').value = p.hoverVideo || '';
      updateImageStatusBadges();
    }

    function openProjectModal(id, startInEdit = false) {
      const p = state.projects.find((item) => item.id === id);
      if (!p) return;
      currentProjectId = id;
      populateProjectView(p);
      populateProjectEditForm(p);
      modalViewBody.classList.toggle('hidden', startInEdit);
      modalEditBody.classList.toggle('hidden', !startInEdit);
      modalEditToggle.textContent = startInEdit ? '👁 Ver Vista Previa' : '✎ Editar Proyecto';
      projectModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      renderContactSheet(getFilteredProjects(activeFilter));
      if (!startInEdit && typeof window.triggerMediaTransition === 'function' && modalVisualStage.parentElement) {
        requestAnimationFrame(() => {
          window.triggerMediaTransition(modalVisualStage.parentElement, null, { fast: true, force: true });
        });
      }
    }

    function closeProjectModal() {
      projectModal.classList.add('hidden');
      document.body.style.overflow = '';
    }

    modalEditToggle.addEventListener('click', () => {
      const editing = modalEditBody.classList.contains('hidden');
      modalViewBody.classList.toggle('hidden', editing);
      modalEditBody.classList.toggle('hidden', !editing);
      modalEditToggle.textContent = editing ? '👁 Ver Vista Previa' : '✎ Editar Proyecto';
    });

    document.getElementById('edit-img-beauty').addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      const projTitle = (document.getElementById('edit-p-title')?.value || 'project').trim();
      let added = 0;
      for (const file of files) {
        if (draftProjectFrames.length >= 10) break;
        try {
          const extPath = await compressImageFile(file, 1600, 0.88, false, projTitle);
          if (extPath && !extPath.startsWith('data:')) {
            draftProjectFrames.push(extPath);
            added++;
          }
        } catch (err) {
          console.error('Frame upload error:', err);
          showToast('No se pudo guardar una imagen en ./assets/images/');
        }
      }
      e.target.value = '';
      updateImageStatusBadges();
      if (added > 0) {
        showToast(`${added} imagen(es) guardada(s) en ./assets/images/ (${draftProjectFrames.length}/10). Pulsa Guardar Cambios.`);
      }
    });

    document.getElementById('edit-p-clear-imgs').addEventListener('click', () => {
      draftProjectFrames = [];
      updateImageStatusBadges();
      showToast('Galería borrada (pulsa Guardar Cambios)');
    });

    document.getElementById('edit-p-hover-video-file').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file || !currentProjectId) return;
      try {
        const projTitle = (document.getElementById('edit-p-title')?.value || 'project').trim();
        if (localProjectLoopBlobs[currentProjectId]) URL.revokeObjectURL(localProjectLoopBlobs[currentProjectId]);
        localProjectLoopBlobs[currentProjectId] = URL.createObjectURL(file);
        if (window.PortfolioStorage && typeof window.PortfolioStorage.saveExternalAsset === 'function') {
          const res = await window.PortfolioStorage.saveExternalAsset(file, { folder: 'media', prefix: projTitle + '-loop' });
          document.getElementById('edit-p-hover-video').value = res.path;
          showToast(res.manualCopy
            ? `Clip descargado (${res.filename}): colócalo en ./assets/media/`
            : `Clip guardado en ${res.path}. Pulsa Guardar Cambios.`);
        } else {
          document.getElementById('edit-p-hover-video').value = `./assets/media/${file.name}`;
        }
      } catch (err) {
        showToast('Error al guardar el mini-loop');
      } finally {
        e.target.value = '';
      }
    });

    document.getElementById('edit-p-clear-loop').addEventListener('click', () => {
      if (currentProjectId && localProjectLoopBlobs[currentProjectId]) {
        URL.revokeObjectURL(localProjectLoopBlobs[currentProjectId]);
        delete localProjectLoopBlobs[currentProjectId];
      }
      document.getElementById('edit-p-hover-video').value = '';
      showToast('Mini-loop quitado (pulsa Guardar Cambios)');
    });

    document.getElementById('save-project-btn').addEventListener('click', () => {
      const idx = state.projects.findIndex((item) => item.id === currentProjectId);
      if (idx === -1) return;
      const p = state.projects[idx];
      p.title = document.getElementById('edit-p-title').value.trim() || 'Untitled Project';
      p.category = document.getElementById('edit-p-category').value.trim() || '3D / CG';
      p.client = document.getElementById('edit-p-client').value.trim() || 'Studio';
      p.year = document.getElementById('edit-p-year').value.trim() || '2026';
      p.roles = document.getElementById('edit-p-roles').value.split(',').map((s) => s.trim()).filter(Boolean);
      p.desc = document.getElementById('edit-p-desc').value.trim();
      p.processes = document.getElementById('edit-p-processes').value.split('\n').map((s) => s.trim()).filter(Boolean);
      p.software = document.getElementById('edit-p-software').value.split(',').map((s) => s.trim()).filter(Boolean);
      p.hud = {
        renderer: document.getElementById('edit-p-renderer').value.trim() || 'Arnold',
        color: document.getElementById('edit-p-color').value.trim() || 'ACEScg',
        pipe: document.getElementById('edit-p-pipe').value.trim() || 'Maya / USD',
        deliv: document.getElementById('edit-p-deliv').value.trim() || 'Final Comp'
      };
      p.frames = draftProjectFrames.filter((f) => typeof f === 'string' && f.trim() && !/^data:/i.test(f.trim()));
      p.images = { beauty: p.frames[0] || '' };
      p.nda = document.getElementById('edit-p-nda').checked;
      p.ndaCode = document.getElementById('edit-p-nda-code').value.trim();
      p.hoverVideo = document.getElementById('edit-p-hover-video').value.trim();
      saveState(false, true);
      renderProjects();
      populateProjectView(p);
      modalEditBody.classList.add('hidden');
      modalViewBody.classList.remove('hidden');
      modalEditToggle.textContent = '✎ Editar Proyecto';
    });

    document.getElementById('cancel-edit-project-btn').addEventListener('click', () => {
      modalEditBody.classList.add('hidden');
      modalViewBody.classList.remove('hidden');
      modalEditToggle.textContent = '✎ Editar Proyecto';
    });

    document.getElementById('delete-project-btn').addEventListener('click', () => {
      state.projects = state.projects.filter((item) => item.id !== currentProjectId);
      saveState(false, true);
      renderProjects();
      closeProjectModal();
      showToast('Proyecto eliminado');
    });

    document.getElementById('add-project-btn').addEventListener('click', () => {
      const newProj = normalizeProjectRecord({
        id: 'proj-' + Date.now(),
        title: 'Nuevo Proyecto 3D',
        category: 'Lighting & LookDev',
        client: 'Cliente / Estudio',
        year: '2026',
        roles: ['Lighting', 'LookDev'],
        desc: 'Describe aquí el reto visual, el enfoque de iluminación y los resultados obtenidos.',
        processes: ['Master Lighting Rig y LookDev de materiales.', 'Entrega de AOVs y composición final en Nuke.'],
        software: ['Maya', 'Arnold', 'Nuke'],
        frames: [],
        images: { beauty: '' },
        svgArt: DEFAULT_PROJECTS[0].svgArt || ''
      });
      state.projects.unshift(newProj);
      saveState(true, true);
      renderProjects('all');
      openProjectModal(newProj.id, true);
    });

    document.getElementById('close-modal-btn').addEventListener('click', closeProjectModal);
    projectModal.addEventListener('click', (e) => { if (e.target === projectModal) closeProjectModal(); });

    // =========================================================
    // WORK EXPERIENCE (EDITABLE: AGREGAR, EDITAR, REORDENAR, BORRAR)
    // =========================================================
    const expTimeline = document.getElementById('experience-timeline');
    const expModal = document.getElementById('exp-modal');

    const DEFAULT_LOGO_TX = { zoom: 100, x: 0, y: 0, fit: 'contain', bg: 'dark' };
    let draftExpLogo = '';
    let draftExpLogoTx = Object.assign({}, DEFAULT_LOGO_TX);

    const editExpLogoPreview = document.getElementById('edit-exp-logo-preview');
    const editExpLogoInput = document.getElementById('edit-exp-logo-input');
    const editExpLogoControls = document.getElementById('edit-exp-logo-controls');
    const editExpLogoResetTxBtn = document.getElementById('edit-exp-logo-reset-tx');
    const expLogoZoomRange = document.getElementById('exp-logo-zoom-range');
    const expLogoXRange = document.getElementById('exp-logo-x-range');
    const expLogoYRange = document.getElementById('exp-logo-y-range');
    const expLogoZoomVal = document.getElementById('exp-logo-zoom-val');
    const expLogoXVal = document.getElementById('exp-logo-x-val');
    const expLogoYVal = document.getElementById('exp-logo-y-val');
    const expLogoFitContain = document.getElementById('exp-logo-fit-contain');
    const expLogoFitCover = document.getElementById('exp-logo-fit-cover');
    const expLogoBgDark = document.getElementById('exp-logo-bg-dark');
    const expLogoBgLight = document.getElementById('exp-logo-bg-light');

    function getStudioInitials(name) {
      return (name || 'ST').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    }

    function normalizeLogoTx(tx) {
      const t = Object.assign({}, DEFAULT_LOGO_TX, tx || {});
      return {
        zoom: Number(t.zoom) || 100,
        x: Number(t.x) || 0,
        y: Number(t.y) || 0,
        fit: t.fit === 'cover' ? 'cover' : 'contain',
        bg: t.bg === 'light' ? 'light' : 'dark'
      };
    }

    function getLogoImgStyle(tx) {
      const t = normalizeLogoTx(tx);
      const scale = (t.zoom / 100).toFixed(2);
      return `object-fit:${t.fit};transform:translate(${t.x}%, ${t.y}%) scale(${scale});`;
    }

    function getLogoBgStyle(tx) {
      const t = normalizeLogoTx(tx);
      return t.bg === 'light' ? 'background:#EDF1E9;' : 'background:#0B0E0D;';
    }

    function syncExpLogoControlsUI() {
      const t = normalizeLogoTx(draftExpLogoTx);
      expLogoZoomRange.value = t.zoom;
      expLogoXRange.value = t.x;
      expLogoYRange.value = t.y;
      expLogoZoomVal.textContent = `${t.zoom}%`;
      expLogoXVal.textContent = `${t.x}%`;
      expLogoYVal.textContent = `${t.y}%`;

      expLogoFitContain.className = t.fit === 'contain'
        ? 'px-2 py-0.5 rounded bg-oliveNode text-ink text-[10px] font-bold'
        : 'px-2 py-0.5 rounded bg-charcoal border border-sage/25 text-sageMuted text-[10px]';
      expLogoFitCover.className = t.fit === 'cover'
        ? 'px-2 py-0.5 rounded bg-oliveNode text-ink text-[10px] font-bold'
        : 'px-2 py-0.5 rounded bg-charcoal border border-sage/25 text-sageMuted text-[10px]';

      expLogoBgDark.className = t.bg === 'dark'
        ? 'px-2 py-0.5 rounded bg-ink border border-oliveNode text-bone text-[10px] font-bold'
        : 'px-2 py-0.5 rounded bg-ink border border-sage/25 text-sageMuted text-[10px]';
      expLogoBgLight.className = t.bg === 'light'
        ? 'px-2 py-0.5 rounded bg-bone text-ink border-2 border-oliveNode text-[10px] font-bold'
        : 'px-2 py-0.5 rounded bg-bone/80 text-ink/80 text-[10px]';
    }

    function updateExpLogoPreview(logoSrc, companyName) {
      const hasLogo = Boolean(logoSrc);
      editExpLogoControls.classList.toggle('hidden', !hasLogo);
      editExpLogoResetTxBtn.classList.toggle('hidden', !hasLogo);
      if (hasLogo) {
        editExpLogoPreview.style.background = draftExpLogoTx.bg === 'light' ? '#EDF1E9' : '#0B0E0D';
        editExpLogoPreview.innerHTML = `<img src="${escapeHtmlAttr(resolveAssetUrl(logoSrc))}" alt="Studio Logo" style="${getLogoImgStyle(draftExpLogoTx)}" />`;
        syncExpLogoControlsUI();
      } else {
        editExpLogoPreview.style.background = '';
        editExpLogoPreview.textContent = getStudioInitials(companyName);
      }
    }

    editExpLogoInput.addEventListener('change', async (e) => {
      if (!e.target.files[0]) return;
      const comp = (document.getElementById('edit-exp-company').value || 'studio').trim();
      draftExpLogo = await compressImageFile(e.target.files[0], 360, 0.92, true, 'logo-' + comp);
      draftExpLogoTx = Object.assign({}, DEFAULT_LOGO_TX);
      updateExpLogoPreview(draftExpLogo, comp);
      e.target.value = '';
    });

    [expLogoZoomRange, expLogoXRange, expLogoYRange].forEach(inp => {
      inp.addEventListener('input', () => {
        draftExpLogoTx.zoom = Number(expLogoZoomRange.value);
        draftExpLogoTx.x = Number(expLogoXRange.value);
        draftExpLogoTx.y = Number(expLogoYRange.value);
        updateExpLogoPreview(draftExpLogo, document.getElementById('edit-exp-company').value);
      });
    });

    expLogoFitContain.addEventListener('click', () => {
      draftExpLogoTx.fit = 'contain';
      updateExpLogoPreview(draftExpLogo, document.getElementById('edit-exp-company').value);
    });
    expLogoFitCover.addEventListener('click', () => {
      draftExpLogoTx.fit = 'cover';
      updateExpLogoPreview(draftExpLogo, document.getElementById('edit-exp-company').value);
    });
    expLogoBgDark.addEventListener('click', () => {
      draftExpLogoTx.bg = 'dark';
      updateExpLogoPreview(draftExpLogo, document.getElementById('edit-exp-company').value);
    });
    expLogoBgLight.addEventListener('click', () => {
      draftExpLogoTx.bg = 'light';
      updateExpLogoPreview(draftExpLogo, document.getElementById('edit-exp-company').value);
    });
    editExpLogoResetTxBtn.addEventListener('click', () => {
      draftExpLogoTx = Object.assign({}, DEFAULT_LOGO_TX);
      updateExpLogoPreview(draftExpLogo, document.getElementById('edit-exp-company').value);
    });

    document.getElementById('edit-exp-logo-clear').addEventListener('click', () => {
      draftExpLogo = '';
      draftExpLogoTx = Object.assign({}, DEFAULT_LOGO_TX);
      updateExpLogoPreview('', document.getElementById('edit-exp-company').value);
    });

    function renderExperience() {
      expTimeline.innerHTML = state.experience.map((job, idx) => {
        const isFirst = idx === 0;
        const isLast = idx === state.experience.length - 1;
        const dotClass = isFirst
          ? 'bg-oliveNode shadow-[0_0_12px_rgba(143,169,93,0.7)]'
          : 'bg-steel';
        const logoBg = job.logo ? getLogoBgStyle(job.logoTransform) : '';
        const thumbInner = job.logo
          ? `<img src="${job.logo}" alt="${job.company}" style="${getLogoImgStyle(job.logoTransform)}" />`
          : `<span>${getStudioInitials(job.company)}</span>`;
        return `
        <article class="relative ${isLast ? '' : 'pb-7 border-b border-sage/15'}">
          <span class="absolute -left-[35px] sm:-left-[43px] top-3 w-3.5 h-3.5 rounded-full ${dotClass} ring-4 ring-ink"></span>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div class="flex items-center gap-3">
              <div class="studio-thumb" style="${logoBg}" title="${job.company}">${thumbInner}</div>
              <h3 data-exp-inline="${job.id}" data-exp-field="company" ${isEditMode ? 'contenteditable="true"' : ''} class="text-lg font-bold text-bone tracking-tight ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${job.company}</h3>
            </div>
            <div class="flex items-center gap-2">
              <time data-exp-inline="${job.id}" data-exp-field="dates" ${isEditMode ? 'contenteditable="true"' : ''} class="font-mono text-xs text-oliveNode ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${job.dates}</time>
              <div class="edit-only items-center gap-1 ml-1">
                ${idx > 0 ? `<button type="button" data-exp-up="${idx}" class="px-1.5 py-0.5 rounded bg-ink border border-sage/25 text-[10px] text-sageMuted hover:text-bone" title="Subir">↑</button>` : ''}
                ${!isLast ? `<button type="button" data-exp-down="${idx}" class="px-1.5 py-0.5 rounded bg-ink border border-sage/25 text-[10px] text-sageMuted hover:text-bone" title="Bajar">↓</button>` : ''}
                <button type="button" data-exp-edit="${job.id}" class="px-2 py-0.5 rounded bg-amberKey/20 border border-amberKey/50 text-[10px] font-mono text-amberKey hover:bg-amberKey/30">✎</button>
                <button type="button" data-exp-del="${job.id}" class="px-1.5 py-0.5 rounded bg-red-500/15 border border-red-400/40 text-[10px] text-red-300 hover:bg-red-500/25">✕</button>
              </div>
            </div>
          </div>
          <p data-exp-inline="${job.id}" data-exp-field="role" ${isEditMode ? 'contenteditable="true"' : ''} class="text-sm text-steelLight font-medium mt-1 ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${job.role}</p>
          <span data-exp-inline="${job.id}" data-exp-field="mode" ${isEditMode ? 'contenteditable="true"' : ''} class="font-mono text-[11px] text-sageMuted uppercase tracking-wider inline-block ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${job.mode}</span>
          ${job.contextNote ? `<div class="exp-context-note">▸ ${job.contextNote}</div>` : ''}
        </article>`;
      }).join('');

      expTimeline.querySelectorAll('[data-exp-inline]').forEach(el => {
        el.addEventListener('blur', () => {
          const job = state.experience.find(j => j.id === el.dataset.expInline);
          if (job) { job[el.dataset.expField] = el.textContent.trim(); saveState(true); }
        });
      });
      expTimeline.querySelectorAll('[data-exp-edit]').forEach(btn => {
        btn.addEventListener('click', () => openExpModal(btn.dataset.expEdit));
      });
      expTimeline.querySelectorAll('[data-exp-del]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.experience = state.experience.filter(j => j.id !== btn.dataset.expDel);
          saveState(); renderExperience();
        });
      });
      expTimeline.querySelectorAll('[data-exp-up]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.expUp);
          [state.experience[i - 1], state.experience[i]] = [state.experience[i], state.experience[i - 1]];
          saveState(); renderExperience();
        });
      });
      expTimeline.querySelectorAll('[data-exp-down]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.expDown);
          [state.experience[i + 1], state.experience[i]] = [state.experience[i], state.experience[i + 1]];
          saveState(); renderExperience();
        });
      });

      renderStudiosStrip();
      if (typeof window.observeAllMediaTransitions === 'function') {
        window.observeAllMediaTransitions(expTimeline);
      }
    }

    function renderStudiosStrip() {
      const bar = document.getElementById('studios-credits-bar');
      if (!bar) return;
      const topStudios = state.experience.slice(0, 6);
      bar.innerHTML = topStudios.map((job, idx) => `
        <span data-studio-credit-id="${job.id}" class="studio-credit-pill hover:text-bone ${idx < 2 ? 'font-semibold text-bone/80' : ''}" title="${isEditMode ? 'Clic para editar logo/nombre en Experiencia' : job.company}">
          ${job.logo ? `<span class="studio-credit-logo-wrap" style="${getLogoBgStyle(job.logoTransform)}"><img src="${job.logo}" alt="${job.company}" style="${getLogoImgStyle(job.logoTransform)}" /></span>` : ''}
          <span>${job.company}</span>
        </span>
      `).join('');

      bar.querySelectorAll('[data-studio-credit-id]').forEach(el => {
        el.addEventListener('click', () => {
          if (isEditMode) openExpModal(el.dataset.studioCreditId);
        });
      });
      if (typeof window.observeAllMediaTransitions === 'function') {
        window.observeAllMediaTransitions(bar);
      }
    }

    function openExpModal(id = null) {
      editingExpId = id;
      const heading = document.getElementById('exp-modal-heading');
      if (id) {
        const job = state.experience.find(j => j.id === id);
        if (!job) return;
        heading.textContent = 'Editar Experiencia';
        document.getElementById('edit-exp-company').value = job.company;
        document.getElementById('edit-exp-dates').value = job.dates;
        document.getElementById('edit-exp-role').value = job.role;
        document.getElementById('edit-exp-mode').value = job.mode;
        document.getElementById('edit-exp-context').value = job.contextNote || '';
        draftExpLogo = job.logo || '';
        draftExpLogoTx = normalizeLogoTx(job.logoTransform);
        updateExpLogoPreview(draftExpLogo, job.company);
      } else {
        heading.textContent = 'Nueva Experiencia';
        document.getElementById('edit-exp-company').value = '';
        document.getElementById('edit-exp-dates').value = '';
        document.getElementById('edit-exp-role').value = '';
        document.getElementById('edit-exp-mode').value = 'Freelance / Remote';
        document.getElementById('edit-exp-context').value = '';
        draftExpLogo = '';
        draftExpLogoTx = Object.assign({}, DEFAULT_LOGO_TX);
        updateExpLogoPreview('', 'ST');
      }
      expModal.classList.remove('hidden');
    }

    function closeExpModal() { expModal.classList.add('hidden'); }

    document.getElementById('add-exp-btn').addEventListener('click', () => openExpModal(null));
    document.getElementById('close-exp-modal').addEventListener('click', closeExpModal);
    document.getElementById('cancel-exp-btn').addEventListener('click', closeExpModal);
    expModal.addEventListener('click', (e) => { if (e.target === expModal) closeExpModal(); });

    document.getElementById('save-exp-btn').addEventListener('click', () => {
      const company = document.getElementById('edit-exp-company').value.trim();
      if (!company) { showToast('Escribe el nombre del estudio o empresa'); return; }
      const entry = {
        id: editingExpId || ('exp-' + Date.now()),
        company,
        dates: document.getElementById('edit-exp-dates').value.trim() || '2026',
        role: document.getElementById('edit-exp-role').value.trim() || 'CG Artist',
        mode: document.getElementById('edit-exp-mode').value.trim() || 'Remote',
        logo: draftExpLogo || '',
        logoTransform: Object.assign({}, draftExpLogoTx),
        contextNote: document.getElementById('edit-exp-context').value.trim()
      };
      if (editingExpId) {
        const i = state.experience.findIndex(j => j.id === editingExpId);
        if (i !== -1) state.experience[i] = entry;
      } else {
        state.experience.unshift(entry);
      }
      saveState(); renderExperience(); closeExpModal();
    });

    // =========================================================
    // SKILLS, LANGUAGES & SOFTWARE (EDITABLES SIN CÓDIGO)
    // =========================================================
    function buildDotsHtml(level, type, id) {
      let html = '';
      for (let i = 1; i <= 6; i++) {
        const cls = i < level ? 'filled' : (i === level ? 'terminal' : '');
        html += `<button type="button" data-dot-type="${type}" data-dot-id="${id}" data-dot-val="${i}" class="skill-dot ${cls}" aria-label="Nivel ${i} de 6"></button>`;
      }
      return `<div class="dot-track">${html}</div>`;
    }

    function renderSkills() {
      const container = document.getElementById('skills-list');
      container.innerHTML = state.skills.map(sk => `
        <div class="skill-row flex items-center justify-between gap-3">
          <div class="flex items-center gap-2 min-w-0">
            <button type="button" data-del-skill="${sk.id}" class="edit-only text-[11px] text-red-300 hover:text-red-400">✕</button>
            <span data-skill-name="${sk.id}" ${isEditMode ? 'contenteditable="true"' : ''} class="text-steelLight truncate ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${sk.name}</span>
          </div>
          ${buildDotsHtml(sk.level, 'skill', sk.id)}
        </div>
      `).join('');

      container.querySelectorAll('[data-dot-type="skill"]').forEach(dot => {
        dot.addEventListener('click', () => {
          if (!isEditMode) return;
          const sk = state.skills.find(s => s.id === dot.dataset.dotId);
          if (sk) { sk.level = Number(dot.dataset.dotVal); saveState(true); renderSkills(); }
        });
      });
      container.querySelectorAll('[data-del-skill]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.skills = state.skills.filter(s => s.id !== btn.dataset.delSkill);
          saveState(); renderSkills();
        });
      });
      container.querySelectorAll('[data-skill-name]').forEach(span => {
        span.addEventListener('blur', () => {
          const sk = state.skills.find(s => s.id === span.dataset.skillName);
          if (sk) { sk.name = span.textContent.trim() || sk.name; saveState(true); }
        });
      });
    }

    const addSkillBox = document.getElementById('add-skill-box');
    document.getElementById('show-add-skill-btn').addEventListener('click', () => addSkillBox.classList.toggle('hidden'));
    document.getElementById('cancel-add-skill').addEventListener('click', () => addSkillBox.classList.add('hidden'));
    document.getElementById('confirm-add-skill').addEventListener('click', () => {
      const name = document.getElementById('new-skill-name').value.trim();
      if (!name) return;
      state.skills.push({ id: 'sk-' + Date.now(), name, level: Number(document.getElementById('new-skill-level').value) });
      document.getElementById('new-skill-name').value = '';
      addSkillBox.classList.add('hidden');
      saveState(); renderSkills();
    });

    function renderLanguages() {
      const container = document.getElementById('languages-list');
      container.innerHTML = state.languages.map(lg => `
        <div class="skill-row flex items-center justify-between gap-3">
          <div class="flex items-center gap-2 min-w-0">
            <button type="button" data-del-lang="${lg.id}" class="edit-only text-[11px] text-red-300 hover:text-red-400">✕</button>
            <div>
              <span data-lang-name="${lg.id}" ${isEditMode ? 'contenteditable="true"' : ''} class="text-steelLight block ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${lg.name}</span>
              <span data-lang-sub="${lg.id}" ${isEditMode ? 'contenteditable="true"' : ''} class="font-mono text-[10px] text-sageMuted block">${lg.subtitle}</span>
            </div>
          </div>
          ${buildDotsHtml(lg.level, 'lang', lg.id)}
        </div>
      `).join('');

      container.querySelectorAll('[data-dot-type="lang"]').forEach(dot => {
        dot.addEventListener('click', () => {
          if (!isEditMode) return;
          const lg = state.languages.find(l => l.id === dot.dataset.dotId);
          if (lg) { lg.level = Number(dot.dataset.dotVal); saveState(true); renderLanguages(); }
        });
      });
      container.querySelectorAll('[data-del-lang]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.languages = state.languages.filter(l => l.id !== btn.dataset.delLang);
          saveState(); renderLanguages();
        });
      });
      container.querySelectorAll('[data-lang-name]').forEach(span => {
        span.addEventListener('blur', () => {
          const lg = state.languages.find(l => l.id === span.dataset.langName);
          if (lg) { lg.name = span.textContent.trim() || lg.name; saveState(true); }
        });
      });
      container.querySelectorAll('[data-lang-sub]').forEach(span => {
        span.addEventListener('blur', () => {
          const lg = state.languages.find(l => l.id === span.dataset.langSub);
          if (lg) { lg.subtitle = span.textContent.trim(); saveState(true); }
        });
      });
    }

    const addLangBox = document.getElementById('add-lang-box');
    document.getElementById('show-add-lang-btn').addEventListener('click', () => addLangBox.classList.toggle('hidden'));
    document.getElementById('cancel-add-lang').addEventListener('click', () => addLangBox.classList.add('hidden'));
    document.getElementById('confirm-add-lang').addEventListener('click', () => {
      const name = document.getElementById('new-lang-name').value.trim();
      if (!name) return;
      state.languages.push({
        id: 'lg-' + Date.now(), name,
        subtitle: document.getElementById('new-lang-sub').value.trim() || 'Working Proficiency',
        level: Number(document.getElementById('new-lang-level').value)
      });
      document.getElementById('new-lang-name').value = '';
      document.getElementById('new-lang-sub').value = '';
      addLangBox.classList.add('hidden');
      saveState(); renderLanguages();
    });

    function renderSoftwareGroups() {
      const container = document.getElementById('software-groups-grid');
      container.innerHTML = state.softwareGroups.map(grp => `
        <div class="bg-ink/70 border border-sage/15 rounded-xl p-4 space-y-2.5">
          <span data-sw-title="${grp.id}" ${isEditMode ? 'contenteditable="true"' : ''} class="font-mono text-[11px] text-steelLight uppercase tracking-wider block ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${grp.title}</span>
          <div class="flex flex-wrap gap-1.5 font-mono text-xs">
            ${grp.items.map((item, idx) => `
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-charcoal border ${idx < 2 ? 'border-oliveNode/40 text-bone' : 'border-sage/25 text-sageMuted'}">
                <span data-sw-item-grp="${grp.id}" data-sw-item-idx="${idx}" ${isEditMode ? 'contenteditable="true"' : ''} class="${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-0.5 rounded' : ''}">${item}</span>
                <button type="button" data-del-sw-grp="${grp.id}" data-del-sw-idx="${idx}" class="edit-only text-[10px] text-red-300 hover:text-red-400">×</button>
              </span>
            `).join('')}
          </div>
          <div class="edit-only-flex gap-1.5 pt-1">
            <input type="text" data-add-sw-input="${grp.id}" placeholder="+ Software" class="w-full px-2 py-1 rounded bg-charcoal border border-sage/25 text-[11px] font-mono text-bone focus:outline-none focus:border-oliveNode" />
            <button type="button" data-add-sw-btn="${grp.id}" class="px-2 py-1 rounded bg-oliveNode text-ink font-mono text-[11px] font-bold">+</button>
          </div>
        </div>
      `).join('');

      container.querySelectorAll('[data-sw-title]').forEach(el => {
        el.addEventListener('blur', () => {
          const grp = state.softwareGroups.find(g => g.id === el.dataset.swTitle);
          if (grp) { grp.title = el.textContent.trim() || grp.title; saveState(true); }
        });
      });
      container.querySelectorAll('[data-sw-item-grp]').forEach(el => {
        el.addEventListener('blur', () => {
          const grp = state.softwareGroups.find(g => g.id === el.dataset.swItemGrp);
          if (grp) { grp.items[Number(el.dataset.swItemIdx)] = el.textContent.trim() || grp.items[Number(el.dataset.swItemIdx)]; saveState(true); }
        });
      });
      container.querySelectorAll('[data-del-sw-grp]').forEach(btn => {
        btn.addEventListener('click', () => {
          const grp = state.softwareGroups.find(g => g.id === btn.dataset.delSwGrp);
          if (grp) { grp.items.splice(Number(btn.dataset.delSwIdx), 1); saveState(); renderSoftwareGroups(); }
        });
      });
      container.querySelectorAll('[data-add-sw-btn]').forEach(btn => {
        btn.addEventListener('click', () => {
          const grpId = btn.dataset.addSwBtn;
          const inp = container.querySelector(`[data-add-sw-input="${grpId}"]`);
          const val = inp ? inp.value.trim() : '';
          if (!val) return;
          const grp = state.softwareGroups.find(g => g.id === grpId);
          if (grp) { grp.items.push(val); saveState(); renderSoftwareGroups(); }
        });
      });
    }

    // =========================================================
    // EXPORTAR HTML PUBLICABLE (LIGERO, SIN BASE64) + AUTO-SAVE + RESPALDO JSON
    // =========================================================
    function buildCleanPublishableHtml() {
      // Sincronizar todos los textos editables y orden actual antes de exportar
      document.querySelectorAll('[data-editable]').forEach((el) => {
        const key = el.dataset.editable;
        const val = el.textContent.trim();
        state.texts = state.texts || {};
        state.texts[key] = val;
        const lang = state.lang === 'es' ? 'es' : 'en';
        state.textsByLang = state.textsByLang || { en: {}, es: {} };
        state.textsByLang[lang] = state.textsByLang[lang] || {};
        state.textsByLang[lang][key] = val;
      });

      const wasEditing = isEditMode;
      const prevFilter = activeFilter;
      if (wasEditing) {
        document.body.classList.remove('edit-mode');
        isEditMode = false;
      }
      renderProjects('all');

      const clone = document.documentElement.cloneNode(true);
      // Silenciar y detener de inmediato cualquier <audio>/<video> clonado en memoria para evitar reproducción fantasma al 100%
      clone.querySelectorAll('audio, video').forEach((media) => {
        try {
          media.muted = true;
          media.volume = 0;
          media.pause();
        } catch (_) {}
      });
      const cloneBody = clone.querySelector('body');
      if (cloneBody) {
        cloneBody.classList.remove('edit-mode', 'focus-mode');
        cloneBody.classList.add('published-mode');
        cloneBody.style.overflow = '';
        if (state.lockEditorOnExport) cloneBody.classList.add('editor-locked');
        else cloneBody.classList.remove('editor-locked');
      }

      // Eliminar el <style> compilado en tiempo de ejecución por Tailwind CDN (~66KB)
      clone.querySelectorAll('head style').forEach((st) => {
        if (st.textContent && st.textContent.includes('--tw-border-spacing-x')) {
          st.remove();
        }
      });

      // Eliminar atributos de edición inline y estados transitorios
      clone.querySelectorAll('[contenteditable]').forEach((el) => el.removeAttribute('contenteditable'));
      clone.querySelectorAll('.project-card').forEach((card) => card.setAttribute('draggable', 'false'));
      clone.querySelectorAll('[data-qa-bound], [data-qa-lut-bound], [data-media-tx-observed], [data-tx-active], [data-tx-last-fx], [data-tx-count]').forEach((el) => {
        el.removeAttribute('data-qa-bound');
        el.removeAttribute('data-qa-lut-bound');
        el.removeAttribute('data-media-tx-observed');
        el.removeAttribute('data-tx-active');
        el.removeAttribute('data-tx-last-fx');
        el.removeAttribute('data-tx-count');
      });
      clone.querySelectorAll('.media-tx-overlay, .media-tx-canvas, .media-ipr-canvas').forEach((n) => n.remove());
      clone.querySelectorAll('.media-ipr-converge, .media-tx-exposure').forEach((n) => {
        n.classList.remove('media-ipr-converge', 'media-tx-exposure');
      });

      const tooltipEl = clone.querySelector('#edit-mode-tooltip');
      if (tooltipEl) {
        tooltipEl.classList.remove('visible');
        tooltipEl.removeAttribute('style');
      }

      // Cerrar todos los modales/popovers y restaurar estado inicial del modal de proyectos
      ['#project-modal', '#exp-modal', '#avatar-modal', '#nda-modal', '#nav-avatar-popover', '#scene-menu-popover', '#tab-menu-overlay', '#editor-visibility-drawer'].forEach((sel) => {
        const el = clone.querySelector(sel);
        if (el) el.classList.add('hidden');
      });
      const mv = clone.querySelector('#modal-view-body');
      const me = clone.querySelector('#modal-edit-body');
      if (mv) mv.classList.remove('hidden');
      if (me) me.classList.add('hidden');

      // Eliminar cualquier script embebido obsoleto con Base64: los datos viven en ./assets/data/portfolio-data.js
      const legacyEmb = clone.querySelector('#embedded-portfolio-state');
      if (legacyEmb) legacyEmb.remove();

      // Reemplazar cualquier blob: URL temporal en imágenes por su ruta relativa ./assets/
      clone.querySelectorAll('img[src^="blob:"]').forEach((img) => {
        img.removeAttribute('src');
      });

      if (wasEditing) {
        isEditMode = true;
        document.body.classList.add('edit-mode');
        renderProjects(prevFilter);
      } else if (prevFilter !== 'all') {
        renderProjects(prevFilter);
      }

      return '<!DOCTYPE html>\n' + clone.outerHTML;
    }

    const connectFolderBtn = document.getElementById('connect-folder-btn');
    if (connectFolderBtn) {
      connectFolderBtn.addEventListener('click', async () => {
        if (!window.PortfolioStorage) return;
        const ok = await window.PortfolioStorage.connectProjectFolder();
        if (ok) {
          await saveState(true, true);
          showToast('Carpeta conectada: todos los cambios e imágenes se guardarán automáticamente en assets/');
        } else {
          showToast('Usa Chrome/Edge o inicia start-editor.bat para guardar automáticamente en disco');
        }
      });
    }

    document.getElementById('export-html-btn').addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        // Sincronizar todos los textos editables antes de exportar
        document.querySelectorAll('[data-editable]').forEach((el) => {
          const key = el.dataset.editable;
          const val = el.textContent.trim();
          state.texts = state.texts || {};
          state.texts[key] = val;
          const lang = state.lang === 'es' ? 'es' : 'en';
          state.textsByLang = state.textsByLang || { en: {}, es: {} };
          state.textsByLang[lang] = state.textsByLang[lang] || {};
          state.textsByLang[lang][key] = val;
        });

        const cleanState = (window.PortfolioStorage && window.PortfolioStorage.stripBase64)
          ? window.PortfolioStorage.stripBase64(state)
          : state;
        const lockEditor = Boolean(state.lockEditorOnExport);

        if (window.PortfolioStorage && typeof window.PortfolioStorage.exportCleanHtml === 'function') {
          // Pasar generador perezoso para NO clonar el DOM (ni <audio>/<video>) cuando exporta el servidor local o carpeta conectada
          const res = await window.PortfolioStorage.exportCleanHtml(() => buildCleanPublishableHtml(), cleanState, 'index.html', { lockEditor });
          if (res && res.aborted) return;
          const kb = Math.round((res.bytes || 0) / 1024);
          if (res.backupPath && res.publishDir) {
            showToast(`Export v2.5 listo · ${res.publishIndexPath || './publish/index.html'} creado (${kb} KB, 0 Base64) · Backup en ${res.backupPath}`);
          } else if (res.backupPath) {
            showToast(`Export v2.5 · Backup en ${res.backupPath} · index.html (${kb} KB, 0 Base64)`);
          } else {
            showToast(`Export v2.5 · index.html descargado (${kb} KB, 0 Base64${lockEditor ? ', edición bloqueada' : ''})`);
          }
        } else {
          const fallbackHtml = buildCleanPublishableHtml();
          const blob = new Blob([fallbackHtml], { type: 'text/html;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = 'index.html'; a.click();
          URL.revokeObjectURL(url);
          showToast('index.html final exportado (listo para publicar)');
        }
      } catch (err) {
        console.error('Export error:', err);
        showToast('Error al exportar index.html: ' + (err.message || err));
      }
    });

    document.getElementById('export-json-btn').addEventListener('click', () => {
      const clean = (window.PortfolioStorage && window.PortfolioStorage.stripBase64)
        ? window.PortfolioStorage.stripBase64(state)
        : state;
      const blob = new Blob([JSON.stringify(clean, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'portfolio-data.json'; a.click();
      URL.revokeObjectURL(url);
      showToast('Respaldo JSON limpio descargado (sin Base64)');
    });

    document.getElementById('import-json-input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const raw = JSON.parse(ev.target.result);
          const clean = (window.PortfolioStorage && window.PortfolioStorage.stripBase64)
            ? window.PortfolioStorage.stripBase64(raw)
            : raw;
          state = Object.assign({}, DEFAULT_STATE, clean);
          state.projects = (Array.isArray(state.projects) && state.projects.length ? state.projects : DEFAULT_PROJECTS).map(normalizeProjectRecord);
          window.state = state;
          saveState(false, true);
          applyAllState();
          showToast('Respaldo JSON importado y guardado en assets/data/');
        } catch (err) { showToast('Archivo JSON inválido'); }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('reset-all-btn').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      state = loadInitialState();
      window.state = state;
      applyAllState();
      showToast('Portafolio restaurado desde assets/data/portfolio-data.js');
    });

    // =========================================================
    // INTERACTIVIDAD GENERAL
    // =========================================================
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (typeof toggleFocusMode === 'function' && document.body.classList.contains('focus-mode')) toggleFocusMode(false);
        closeProjectModal(); closeExpModal(); closeAvatarModal(); closeNdaModal(); navAvatarPopover.classList.add('hidden'); sceneMenuPopover.classList.add('hidden');
      }
    });

    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    }, { passive: true });
    document.getElementById('year').textContent = new Date().getFullYear();

    const keyLightGlow = document.getElementById('key-light-glow');
    const keyLightToggle = document.getElementById('key-light-toggle');
    const keyLightDot = document.getElementById('key-light-dot');
    const keyLightLabel = document.getElementById('key-light-label');
    const lightModes = [
      { id: 'warm',  label: 'Key: Warm',  dotClass: 'bg-amberKey shadow-[0_0_8px_#E89D72]',  glowClass: '' },
      { id: 'steel', label: 'Key: Steel', dotClass: 'bg-steelLight shadow-[0_0_8px_#76A9D2]', glowClass: 'mode-steel' },
      { id: 'olive', label: 'Key: Olive', dotClass: 'bg-oliveNode shadow-[0_0_8px_#8FA95D]',  glowClass: 'mode-sage' },
      { id: 'off',   label: 'Key: Off',   dotClass: 'bg-sageMuted/40',                        glowClass: 'mode-off' }
    ];
    let currentLightIdx = 2;
    let mouseX = window.innerWidth * 0.65, mouseY = window.innerHeight * 0.3, glowX = mouseX, glowY = mouseY;

    function applyKeyLightMode() {
      const idx = lightModes.findIndex((m) => m.id === (state.keyLightMode || 'olive'));
      currentLightIdx = idx >= 0 ? idx : 2;
      const mode = lightModes[currentLightIdx];
      if (keyLightGlow) keyLightGlow.className = mode.glowClass;
      if (keyLightDot) keyLightDot.className = `w-2.5 h-2.5 rounded-full transition-all ${mode.dotClass}`;
      if (sceneTriggerDot) sceneTriggerDot.className = `w-2.5 h-2.5 rounded-full transition-all ${mode.dotClass}`;
      if (keyLightLabel) keyLightLabel.textContent = mode.label;
    }

    window.addEventListener('pointermove', (e) => { mouseX = e.clientX; mouseY = e.clientY; }, { passive: true });
    function animateKeyLight() {
      glowX += (mouseX - glowX) * 0.12; glowY += (mouseY - glowY) * 0.12;
      keyLightGlow.style.left = `${glowX}px`; keyLightGlow.style.top = `${glowY}px`;
      requestAnimationFrame(animateKeyLight);
    }
    animateKeyLight();

    const sceneMenuBtn = document.getElementById('scene-menu-btn');
    const sceneMenuPopover = document.getElementById('scene-menu-popover');
    const sceneTriggerDot = document.getElementById('scene-trigger-dot');
    const editorSceneFxBtn = document.getElementById('editor-scene-fx-btn');

    function toggleSceneMenuPopover(forceState = null) {
      if (!sceneMenuPopover || !sceneMenuBtn) return;
      const willOpen = typeof forceState === 'boolean' ? forceState : sceneMenuPopover.classList.contains('hidden');
      sceneMenuPopover.classList.toggle('hidden', !willOpen);
      sceneMenuBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    }

    sceneMenuBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleSceneMenuPopover();
    });
    if (editorSceneFxBtn) {
      editorSceneFxBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSceneMenuPopover();
      });
    }
    document.getElementById('close-scene-popover').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSceneMenuPopover(false);
    });
    document.addEventListener('click', (e) => {
      if (
        !sceneMenuPopover.classList.contains('hidden') &&
        !sceneMenuPopover.contains(e.target) &&
        !sceneMenuBtn.contains(e.target) &&
        !(editorSceneFxBtn && editorSceneFxBtn.contains(e.target))
      ) {
        toggleSceneMenuPopover(false);
      }
    });

    keyLightToggle.addEventListener('click', () => {
      currentLightIdx = (currentLightIdx + 1) % lightModes.length;
      const mode = lightModes[currentLightIdx];
      state.keyLightMode = mode.id;
      applyKeyLightMode();
      saveState(false, true);
      showToast(`Key Light: ${mode.label.replace('Key: ', '')}`);
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.add('hidden')));

    const avatarCard = document.getElementById('avatar-tilt-card');
    const avatarGlassLens = document.getElementById('avatar-glass-lens');
    avatarCard.addEventListener('mousemove', (e) => {
      const rect = avatarCard.getBoundingClientRect();
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;
      const x = rx - 0.5;
      const y = ry - 0.5;
      avatarCard.style.transform = `rotateY(${x * 20}deg) rotateX(${-y * 20}deg) scale(1.03)`;
      if (avatarGlassLens) {
        avatarGlassLens.style.setProperty('--gx', `${Math.round(rx * 100)}%`);
        avatarGlassLens.style.setProperty('--gy', `${Math.round(ry * 100)}%`);
      }
    });
    avatarCard.addEventListener('mouseleave', () => { avatarCard.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)'; });

    // Clic directo sobre el avatar para elegir o ajustar imagen (si no está en modo publicado o si está en Modo Editor)
    avatarCard.addEventListener('click', () => {
      if (document.body.classList.contains('published-mode') && !isEditMode) return;
      if (state.avatar) {
        avatarSyncNavChk.checked = (state.navAvatar === state.avatar);
        applyAvatarTransform();
        avatarModal.classList.remove('hidden');
      } else {
        avatarUploadInput.click();
      }
    });

    // Drag & Drop de imagen directamente sobre el círculo del avatar
    ['dragenter', 'dragover'].forEach(evt => {
      avatarCard.addEventListener(evt, (e) => {
        if (document.body.classList.contains('published-mode') && !isEditMode) return;
        e.preventDefault();
        avatarCard.classList.add('drag-over');
      });
    });
    ['dragleave', 'drop'].forEach(evt => {
      avatarCard.addEventListener(evt, (e) => {
        e.preventDefault();
        avatarCard.classList.remove('drag-over');
      });
    });
    avatarCard.addEventListener('drop', async (e) => {
      if (document.body.classList.contains('published-mode') && !isEditMode) return;
      const file = e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) await handleAvatarFile(file, true);
    });

    const tabReelBtn = document.getElementById('tab-reel-btn');
    const tabBreakdownBtn = document.getElementById('tab-breakdown-btn');
    const panelReel = document.getElementById('panel-reel');
    const panelBreakdown = document.getElementById('panel-breakdown');

    tabReelBtn.addEventListener('click', () => {
      panelReel.classList.remove('hidden'); panelBreakdown.classList.add('hidden');
      tabReelBtn.className = 'px-4 py-2 rounded-lg text-xs font-mono font-medium bg-oliveNode text-ink transition-all';
      tabBreakdownBtn.className = 'px-4 py-2 rounded-lg text-xs font-mono font-medium text-sageMuted hover:text-bone transition-all';
    });
    tabBreakdownBtn.addEventListener('click', () => {
      panelBreakdown.classList.remove('hidden'); panelReel.classList.add('hidden');
      tabBreakdownBtn.className = 'px-4 py-2 rounded-lg text-xs font-mono font-medium bg-oliveNode text-ink transition-all';
      tabReelBtn.className = 'px-4 py-2 rounded-lg text-xs font-mono font-medium text-sageMuted hover:text-bone transition-all';
    });



    document.getElementById('copy-email-btn').addEventListener('click', (e) => {
      if (isEditMode && e.target.closest('[data-editable]')) return;
      const email = document.getElementById('email-text').textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => showToast('Email copied: ' + email));
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = email; document.body.appendChild(tmp); tmp.select();
        document.execCommand('copy'); document.body.removeChild(tmp);
        showToast('Email copied: ' + email);
      }
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Respaldo: si una sección ya está en pantalla o el usuario llega por hash, hacerla visible
    function forceVisibleInViewport() {
      document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.95 && r.bottom > 0) {
          el.classList.add('visible');
          revealObserver.unobserve(el);
        }
      });
    }
    window.addEventListener('load', () => setTimeout(forceVisibleInViewport, 150));
    window.addEventListener('hashchange', () => setTimeout(forceVisibleInViewport, 150));

    function applyAllState() {
      applyAvatar();
      applyNavAvatar();
      applyReelUrl();
      applyHeroExtras();
      renderShots();
      applyLanguage();
      renderProjects();
      renderExperience();
      renderSkills();
      renderLanguages();
      renderSoftwareGroups();
      syncDynamicLinksAndTicker();
      applyKeyLightMode();
      applyTransitionModeUI();
      if (typeof applySfxPresetUI === 'function') applySfxPresetUI();
      renderBookingWindow();
      applyContactFormConfig();
      applyVisibilityState();
    }

    // =========================================================
    // MOTOR DE TRANSICIONES CINEMATOGRÁFICAS DE ILUMINACIÓN
    // =========================================================
    const txStage = document.getElementById('light-transition-stage');
    const txHudTag = document.getElementById('tx-hud-tag');
    const txHudTitle = document.getElementById('tx-hud-title');
    const txModeToggle = document.getElementById('transition-mode-toggle');
    const txModeLabel = document.getElementById('transition-mode-label');

    const txIprCanvas = document.getElementById('tx-ipr-canvas');
    const txIprCtx = txIprCanvas.getContext('2d');
    const txBucketsCanvas = document.getElementById('tx-buckets-canvas');
    const txBucketsCtx = txBucketsCanvas.getContext('2d');
    const txIprSpp = document.getElementById('tx-ipr-spp');
    const txIprBarFill = document.getElementById('tx-ipr-bar-fill');
    const txIprStatus = document.getElementById('tx-ipr-status');

    const transitionModes = [
      { id: 'ipr-media', label: 'FX: IPR Media',     hudTag: 'IPR DENOISE // MEDIA & GRAPHICS ONLY' },
      { id: 'buckets',   label: 'FX: Render Buckets', hudTag: 'RENDERVIEW BUCKETS // 64×64 · 12 THREADS' },
      { id: 'ipr',       label: 'FX: IPR Full',      hudTag: 'IPR PROGRESSIVE // ARNOLD · KARMA XPU' },
      { id: 'sweep',     label: 'FX: Light Sweep',   hudTag: 'KEY LIGHT SWEEP // ACEScg' },
      { id: 'iris',      label: 'FX: Cinema Iris',   hudTag: 'APERTURE SHUTTER // 24FPS' },
      { id: 'render',    label: 'FX: Render Wipe',   hudTag: 'RENDER PASS // USD SOLARIS' },
      { id: 'off',       label: 'FX: Smooth Only',   hudTag: '' }
    ];

    const sectionTitlesMap = {
      '#top':        'Gabriel Figueroa',
      '#reel':       '2026 Demo Reel',
      '#projects':   'Selected Projects',
      '#experience': 'Work Experience',
      '#skills':     'Skills & Pipeline',
      '#contact':    'Start a Conversation'
    };

    let isTransitioning = false;

    function getActiveKeyTint() {
      const mode = lightModes[currentLightIdx] || lightModes[0];
      if (mode.glowClass === 'mode-steel') {
        return { main: '#76A9D2', soft: 'rgba(118, 169, 210, 0.38)', glow: 'rgba(118, 169, 210, 0.16)' };
      }
      if (mode.glowClass === 'mode-sage') {
        return { main: '#8FA95D', soft: 'rgba(143, 169, 93, 0.38)', glow: 'rgba(143, 169, 93, 0.16)' };
      }
      return { main: '#E89D72', soft: 'rgba(232, 157, 114, 0.38)', glow: 'rgba(232, 157, 114, 0.16)' };
    }

    function applyTransitionModeUI() {
      const current = transitionModes.find(m => m.id === state.transitionStyle) || transitionModes[0];
      txModeLabel.textContent = current.label;
    }

    txModeToggle.addEventListener('click', () => {
      const idx = transitionModes.findIndex(m => m.id === state.transitionStyle);
      const next = transitionModes[(idx + 1) % transitionModes.length];
      state.transitionStyle = next.id;
      applyTransitionModeUI();
      saveState(false, true);
      showToast(`Transición: ${next.label.replace('FX: ', '')}`);
      // Live preview on all currently visible images and videos
      if (next.id !== 'off') {
        triggerVisibleMediaTransitions(true);
      }
    });

    // =========================================================
    // UNIVERSAL MEDIA & VIDEO TRANSITION ENGINE
    // Applies the selected FX to ALL images & videos on load, scroll,
    // section arrival, menu navigation, filter change, and modal preview.
    // =========================================================
    const MEDIA_TX_SELECTOR = [
      '#hero-bg-video-wrap',
      '#avatar-tilt-card',
      '#panel-reel .aspect-video',
      '.project-card .aspect-video',
      '.studio-thumb',
      '.studio-credit-logo-wrap',
      '.pdf-badge-circle'
    ].join(', ');

    const mediaTxCooldown = new WeakMap();

    function cleanupMediaTxArtifacts(el) {
      if (!el) return;
      el.querySelectorAll(':scope > .media-tx-overlay, :scope > .media-tx-canvas, :scope > .media-ipr-canvas').forEach((n) => n.remove());
      el.classList.remove('media-ipr-converge', 'media-tx-exposure');
      delete el.dataset.txActive;
    }

    function triggerMediaTransition(el, forcedStyle = null, opts = {}) {
      if (!el || !document.body.contains(el)) return;
      if (el.closest('#light-transition-stage') || el.closest('.hidden')) return;
      if (isReelPlaying && el.closest('#panel-reel')) return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const styleId = forcedStyle || state.transitionStyle || 'buckets';
      if (styleId === 'off' || prefersReduced) return;

      const now = performance.now();
      const last = mediaTxCooldown.get(el) || 0;
      if (!opts.force && now - last < 420) return;

      const rect = el.getBoundingClientRect();
      if (rect.width < 12 || rect.height < 12) return;

      mediaTxCooldown.set(el, now);
      cleanupMediaTxArtifacts(el);

      const computedPos = window.getComputedStyle(el).position;
      if (computedPos === 'static') el.style.position = 'relative';

      const tint = getActiveKeyTint();
      const dur = opts.fast ? 440 : 620;
      el.dataset.txActive = '1';
      el.dataset.txLastFx = styleId;
      el.dataset.txCount = String((Number(el.dataset.txCount || '0') || 0) + 1);

      const hex = tint.main.replace('#', '');
      const tR = parseInt(hex.substring(0, 2), 16) || 232;
      const tG = parseInt(hex.substring(2, 4), 16) || 157;
      const tB = parseInt(hex.substring(4, 6), 16) || 114;

      // Disparar el Transition Sound FX seleccionado (respetando volumen SFX y throttle)
      if (typeof playTransitionSfx === 'function') playTransitionSfx();

      // 1) BUCKETS — Arnold / V-Ray spiral render buckets directly over the image/video
      if (styleId === 'buckets') {
        const canvas = document.createElement('canvas');
        canvas.className = 'media-tx-canvas';
        const cw = Math.max(48, Math.min(480, Math.round(rect.width)));
        const ch = Math.max(36, Math.min(320, Math.round(rect.height)));
        canvas.width = cw;
        canvas.height = ch;
        el.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        const bSize = Math.max(18, Math.min(54, Math.round(Math.min(cw, ch) / 4)));
        const cols = Math.ceil(cw / bSize);
        const rows = Math.ceil(ch / bSize);

        // Spiral order from center
        const queue = [];
        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
        let cx = Math.floor(cols / 2), cy = Math.floor(rows / 2);
        const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
        let stepLen = 1, dirIdx = 0;
        if (cy >= 0 && cy < rows && cx >= 0 && cx < cols) {
          queue.push({ c: cx, r: cy });
          visited[cy][cx] = true;
        }
        while (queue.length < cols * rows) {
          for (let turn = 0; turn < 2; turn++) {
            const [dx, dy] = dirs[dirIdx % 4];
            for (let s = 0; s < stepLen; s++) {
              cx += dx; cy += dy;
              if (cy >= 0 && cy < rows && cx >= 0 && cx < cols && !visited[cy][cx]) {
                visited[cy][cx] = true;
                queue.push({ c: cx, r: cy });
              }
            }
            dirIdx++;
          }
          stepLen++;
          if (stepLen > Math.max(cols, rows) * 2 + 4) break;
        }

        // Initial unrendered dark pass + subtle bucket grid
        ctx.fillStyle = 'rgba(8, 11, 10, 0.86)';
        ctx.fillRect(0, 0, cw, ch);
        ctx.strokeStyle = 'rgba(163, 184, 153, 0.14)';
        ctx.lineWidth = 1;
        for (let c = 0; c <= cols; c++) {
          ctx.beginPath(); ctx.moveTo(c * bSize + 0.5, 0); ctx.lineTo(c * bSize + 0.5, ch); ctx.stroke();
        }
        for (let r = 0; r <= rows; r++) {
          ctx.beginPath(); ctx.moveTo(0, r * bSize + 0.5); ctx.lineTo(cw, r * bSize + 0.5); ctx.stroke();
        }

        const total = queue.length;
        const active = [];
        const maxThreads = Math.max(3, Math.min(8, Math.ceil(total / 4)));
        let nextIdx = 0, done = 0;
        const startT = performance.now();

        function drawBrackets(x, y, w, h, color) {
          const len = Math.max(4, Math.min(10, Math.floor(Math.min(w, h) * 0.28)));
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x + 1, y + len); ctx.lineTo(x + 1, y + 1); ctx.lineTo(x + len, y + 1);
          ctx.moveTo(x + w - len, y + 1); ctx.lineTo(x + w - 1, y + 1); ctx.lineTo(x + w - 1, y + len);
          ctx.moveTo(x + 1, y + h - len); ctx.lineTo(x + 1, y + h - 1); ctx.lineTo(x + len, y + h - 1);
          ctx.moveTo(x + w - len, y + h - 1); ctx.lineTo(x + w - 1, y + h - 1); ctx.lineTo(x + w - 1, y + h - len);
          ctx.stroke();
        }

        function stepMediaBuckets(nowT) {
          if (!document.body.contains(canvas)) return;
          const elapsed = nowT - startT;
          const forceFinish = elapsed > dur + 220;

          for (let i = active.length - 1; i >= 0; i--) {
            const t = active[i];
            t.ttl--;
            if (t.ttl <= 0 || forceFinish) {
              ctx.clearRect(t.c * bSize, t.r * bSize, bSize, bSize);
              done++;
              active.splice(i, 1);
            }
          }

          const batchPerFrame = Math.max(1, Math.ceil(total / 16));
          let spawned = 0;
          while (nextIdx < total && active.length < maxThreads && spawned < batchPerFrame && !forceFinish) {
            const item = queue[nextIdx++];
            active.push({ c: item.c, r: item.r, ttl: opts.fast ? 2 : (Math.random() < 0.4 ? 3 : 2) });
            spawned++;
          }

          active.forEach((t) => {
            const bx = t.c * bSize, by = t.r * bSize;
            const bw = Math.min(bSize, cw - bx), bh = Math.min(bSize, ch - by);
            ctx.clearRect(bx, by, bw, bh);
            ctx.fillStyle = 'rgba(11, 14, 13, 0.34)';
            ctx.fillRect(bx, by, bw, bh);
            drawBrackets(bx, by, bw, bh, t.ttl > 1 ? tint.main : '#EDF1E9');
          });

          if (!forceFinish && (done < total || active.length > 0)) {
            requestAnimationFrame(stepMediaBuckets);
          } else {
            canvas.style.opacity = '0';
            setTimeout(() => {
              canvas.remove();
              delete el.dataset.txActive;
            }, 160);
          }
        }
        requestAnimationFrame(stepMediaBuckets);
        return;
      }

      // 2) IPR MEDIA / IPR FULL — Monte Carlo progressive denoise + sharp convergence
      if (styleId === 'ipr-media' || styleId === 'ipr') {
        const canvas = document.createElement('canvas');
        canvas.className = 'media-ipr-canvas';
        el.appendChild(canvas);
        el.classList.add('media-ipr-converge');
        const ctx = canvas.getContext('2d');
        const startT = performance.now();

        function stepIpr(nowT) {
          if (!document.body.contains(canvas)) return;
          const progress = Math.min(1, (nowT - startT) / dur);
          const resScale = progress < 0.3 ? 0.22 : (progress < 0.65 ? 0.4 : 0.56);
          const cw = Math.max(40, Math.min(300, Math.floor(rect.width * resScale)));
          const ch = Math.max(30, Math.min(200, Math.floor(rect.height * resScale)));
          if (canvas.width !== cw || canvas.height !== ch) {
            canvas.width = cw;
            canvas.height = ch;
          }
          const imgData = ctx.createImageData(cw, ch);
          const d = imgData.data;
          const noise = Math.pow(1 - progress, 1.55);
          const density = 0.08 + noise * 0.7;
          const alpha = Math.floor(noise * 220);

          for (let i = 0; i < d.length; i += 4) {
            const rnd = Math.random();
            if (rnd < density) {
              if (rnd < density * 0.16) {
                d[i] = tR; d[i + 1] = tG; d[i + 2] = tB;
                d[i + 3] = Math.min(255, Math.floor(alpha * 1.25));
              } else {
                const luma = Math.floor(Math.random() * 215);
                d[i] = luma; d[i + 1] = luma; d[i + 2] = Math.min(255, luma + 10);
                d[i + 3] = Math.floor(alpha * Math.random());
              }
            }
          }
          ctx.putImageData(imgData, 0, 0);

          if (progress < 1) {
            requestAnimationFrame(stepIpr);
          } else {
            canvas.style.opacity = '0';
            setTimeout(() => {
              canvas.remove();
              el.classList.remove('media-ipr-converge');
              delete el.dataset.txActive;
            }, 180);
          }
        }
        requestAnimationFrame(stepIpr);
        return;
      }

      // 3) SWEEP / IRIS / RENDER WIPE — GPU CSS overlay clipped strictly to the media container
      const overlay = document.createElement('div');
      overlay.className = 'media-tx-overlay';
      overlay.style.setProperty('--mtx-color', tint.main);
      overlay.style.setProperty('--mtx-soft', tint.soft);
      overlay.style.setProperty('--mtx-glow', tint.glow);
      overlay.style.setProperty('--mtx-dur', `${dur}ms`);

      if (styleId === 'sweep') {
        const beam = document.createElement('div');
        beam.className = 'media-tx-sweep-beam';
        overlay.appendChild(beam);
        el.classList.add('media-tx-exposure');
      } else if (styleId === 'iris') {
        const ring = document.createElement('div');
        ring.className = 'media-tx-iris-ring';
        overlay.appendChild(ring);
      } else {
        // 'render' scanline wipe + grid
        const veil = document.createElement('div');
        veil.className = 'media-tx-render-veil';
        const scan = document.createElement('div');
        scan.className = 'media-tx-scanline';
        overlay.appendChild(veil);
        overlay.appendChild(scan);
      }

      el.appendChild(overlay);
      setTimeout(() => {
        overlay.remove();
        el.classList.remove('media-tx-exposure');
        delete el.dataset.txActive;
      }, dur + 60);
    }

    function triggerMediaTransitionsInScope(scopeEl = document, staggerMs = 55, force = false) {
      if (!scopeEl) return;
      const targets = [];
      if (scopeEl !== document && scopeEl.matches && scopeEl.matches(MEDIA_TX_SELECTOR)) {
        targets.push(scopeEl);
      }
      scopeEl.querySelectorAll(MEDIA_TX_SELECTOR).forEach((el) => targets.push(el));
      const unique = [...new Set(targets)].filter((el) => {
        if (el.closest('.hidden')) return false;
        const r = el.getBoundingClientRect();
        return r.width > 12 && r.height > 12;
      });
      unique.slice(0, 14).forEach((el, i) => {
        setTimeout(() => triggerMediaTransition(el, null, { force }), i * staggerMs);
      });
    }

    function triggerVisibleMediaTransitions(force = false) {
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const visible = Array.from(document.querySelectorAll(MEDIA_TX_SELECTOR)).filter((el) => {
        if (el.closest('.hidden')) return false;
        const r = el.getBoundingClientRect();
        return r.width > 12 && r.height > 12 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
      });
      visible.slice(0, 14).forEach((el, i) => {
        setTimeout(() => triggerMediaTransition(el, null, { force }), i * 45);
      });
    }

    const mediaInViewportSet = new WeakSet();
    const mediaTxObserver = new IntersectionObserver((entries) => {
      let stagger = 0;
      entries.forEach((entry) => {
        const el = entry.target;
        if (entry.isIntersecting) {
          if (!mediaInViewportSet.has(el)) {
            mediaInViewportSet.add(el);
            const delay = stagger * 55;
            stagger++;
            setTimeout(() => {
              if (mediaInViewportSet.has(el)) {
                triggerMediaTransition(el);
              }
            }, delay);
          }
        } else {
          mediaInViewportSet.delete(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    function observeAllMediaTransitions(root = document) {
      if (!root || !root.querySelectorAll) return;
      root.querySelectorAll(MEDIA_TX_SELECTOR).forEach((el) => {
        if (el.dataset.mediaTxObserved) return;
        el.dataset.mediaTxObserved = '1';
        mediaTxObserver.observe(el);
      });
    }

    if (heroBgVideo && !heroBgVideo.dataset.txLoadBound) {
      heroBgVideo.dataset.txLoadBound = '1';
      heroBgVideo.addEventListener('loadeddata', () => {
        if (heroBgVideoWrap && !heroBgVideoWrap.classList.contains('hidden')) {
          triggerMediaTransition(heroBgVideoWrap, null, { force: true });
        }
      });
    }

    window.triggerMediaTransition = triggerMediaTransition;
    window.triggerMediaTransitionsInScope = triggerMediaTransitionsInScope;
    window.observeAllMediaTransitions = observeAllMediaTransitions;

    function runLightingTransition(hash) {
      const targetEl = hash === '#top' ? document.getElementById('top') : document.querySelector(hash);
      if (!targetEl) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const styleId = state.transitionStyle || 'sweep';

      if (styleId === 'off' || prefersReduced) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (isTransitioning) return;
      isTransitioning = true;

      const modeObj = transitionModes.find(m => m.id === styleId) || transitionModes[0];
      const tint = getActiveKeyTint();

      txStage.style.setProperty('--tx-color', tint.main);
      txStage.style.setProperty('--tx-color-soft', tint.soft);
      txStage.style.setProperty('--tx-color-glow', tint.glow);

      txHudTag.textContent = modeObj.hudTag;
      txHudTitle.textContent = sectionTitlesMap[hash] || hash.replace('#', '').toUpperCase();

      // Helper común para saltar instantáneamente a la sección destino
      function jumpToTargetSection() {
        const prevBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
        if (hash === '#top') {
          window.scrollTo(0, 0);
        } else {
          const y = targetEl.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo(0, Math.max(0, y));
        }
        document.documentElement.style.scrollBehavior = prevBehavior;
      }

      // ---------------------------------------------------------
      // MODO: IPR DENOISE SOLO EN IMÁGENES Y GRÁFICOS (Sin tocar el fondo)
      // ---------------------------------------------------------
      if (styleId === 'ipr-media') {
        txStage.className = 'active mode-ipr-media';
        void txStage.offsetWidth;
        txStage.classList.add('phase-in');

        jumpToTargetSection();

        // Buscar únicamente contenedores de imágenes, video, avatar y gráficos dentro de la sección destino
        const scope = hash === '#top' ? document.querySelector('#top > section') : targetEl;
        let mediaTargets = Array.from(scope.querySelectorAll('#avatar-tilt-card, .aspect-video, .pdf-badge-circle'));
        // Si la sección no tiene renders grandes (ej. Experience/Contact), aplicar solo a tarjetas/nodos gráficos, nunca al fondo
        if (mediaTargets.length === 0) {
          mediaTargets = Array.from(scope.querySelectorAll('.ink-card, article'));
        }
        // Limitar a los primeros 10 elementos visibles para mantener 60fps fluidos
        mediaTargets = mediaTargets.slice(0, 10);

        const hex = tint.main.replace('#', '');
        const tR = parseInt(hex.substring(0, 2), 16) || 232;
        const tG = parseInt(hex.substring(2, 4), 16) || 157;
        const tB = parseInt(hex.substring(4, 6), 16) || 114;

        // Montar un <canvas> recortado estrictamente a cada imagen/gráfico
        const mounted = mediaTargets.map(el => {
          const prevPos = el.style.position;
          const computedPos = window.getComputedStyle(el).position;
          if (computedPos === 'static') el.style.position = 'relative';

          const canvas = document.createElement('canvas');
          canvas.className = 'media-ipr-canvas';
          el.appendChild(canvas);
          el.classList.add('media-ipr-converge');
          return { el, canvas, ctx: canvas.getContext('2d'), prevPos };
        });

        txStage.classList.remove('phase-in');
        txStage.classList.add('phase-refine');

        const totalDuration = 860;
        const startTime = performance.now();

        function drawMediaIprFrame(now) {
          const progress = Math.min(1, (now - startTime) / totalDuration);
          const resScale = progress < 0.3 ? 0.22 : (progress < 0.62 ? 0.4 : 0.58);
          const noiseStrength = Math.pow(1 - progress, 1.6);
          const density = 0.08 + noiseStrength * 0.72;
          const baseAlpha = Math.floor(noiseStrength * 225);

          mounted.forEach(({ el, canvas, ctx }) => {
            const rect = el.getBoundingClientRect();
            const cw = Math.max(48, Math.min(360, Math.floor(rect.width * resScale)));
            const ch = Math.max(36, Math.min(240, Math.floor(rect.height * resScale)));
            if (canvas.width !== cw || canvas.height !== ch) {
              canvas.width = cw;
              canvas.height = ch;
            }
            const imgData = ctx.createImageData(cw, ch);
            const data = imgData.data;
            for (let i = 0; i < data.length; i += 4) {
              const rnd = Math.random();
              if (rnd < density) {
                if (rnd < density * 0.16) {
                  data[i] = tR; data[i + 1] = tG; data[i + 2] = tB;
                  data[i + 3] = Math.min(255, Math.floor(baseAlpha * 1.25));
                } else {
                  const luma = Math.floor(Math.random() * 215);
                  data[i] = luma; data[i + 1] = luma; data[i + 2] = Math.min(255, luma + 10);
                  data[i + 3] = Math.floor(baseAlpha * Math.random());
                }
              }
            }
            ctx.putImageData(imgData, 0, 0);
          });

          const spp = Math.min(256, Math.max(1, Math.round(Math.pow(2, progress * 8))));
          txIprSpp.textContent = `SPP: ${spp} / 256`;
          txIprBarFill.style.width = `${Math.round(progress * 100)}%`;
          txIprStatus.textContent = progress < 0.72 ? 'MEDIA SAMPLING' : (progress < 0.96 ? 'DENOISING' : 'CLEAN');

          if (progress < 1) {
            requestAnimationFrame(drawMediaIprFrame);
          } else {
            txStage.classList.remove('phase-refine');
            txStage.classList.add('phase-out');
            mounted.forEach(({ canvas }) => { canvas.style.opacity = '0'; });
            setTimeout(() => {
              mounted.forEach(({ el, canvas, prevPos }) => {
                canvas.remove();
                el.classList.remove('media-ipr-converge');
                if (prevPos === '') el.style.removeProperty('position');
              });
              txStage.className = '';
              isTransitioning = false;
            }, 240);
          }
        }

        requestAnimationFrame(drawMediaIprFrame);
        return;
      }

      // ---------------------------------------------------------
      // MODO: RENDERVIEW BUCKETS (Offline Bucket Render en Espiral, 8 Threads)
      // ---------------------------------------------------------
      if (typeof playTransitionSfx === 'function') playTransitionSfx();
      if (styleId === 'buckets') {
        txStage.className = 'active mode-buckets';
        void txStage.offsetWidth;
        txStage.classList.add('phase-in');

        const W = window.innerWidth;
        const H = window.innerHeight;
        txBucketsCanvas.width = W;
        txBucketsCanvas.height = H;

        // Tamaño de bucket estilo RenderView (64px en móvil, 88px en escritorio)
        const bSize = W < 640 ? 64 : 88;
        const cols = Math.ceil(W / bSize);
        const rows = Math.ceil(H / bSize);

        // Generar orden en ESPIRAL desde el centro (clásico Arnold / V-Ray RenderView)
        const queue = [];
        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
        let cx = Math.floor(cols / 2);
        let cy = Math.floor(rows / 2);
        const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
        let stepLen = 1, dirIdx = 0;

        if (cy >= 0 && cy < rows && cx >= 0 && cx < cols) {
          queue.push({ c: cx, r: cy });
          visited[cy][cx] = true;
        }
        while (queue.length < cols * rows) {
          for (let turn = 0; turn < 2; turn++) {
            const [dx, dy] = dirs[dirIdx % 4];
            for (let s = 0; s < stepLen; s++) {
              cx += dx;
              cy += dy;
              if (cy >= 0 && cy < rows && cx >= 0 && cx < cols && !visited[cy][cx]) {
                visited[cy][cx] = true;
                queue.push({ c: cx, r: cy });
              }
            }
            dirIdx++;
          }
          stepLen++;
          if (stepLen > Math.max(cols, rows) * 2 + 4) break;
        }

        // Estado de cada bucket: 0 = sin renderizar, 1 = renderizando (activo), 2 = terminado (transparente)
        const totalBuckets = queue.length;
        const bucketGridState = Array.from({ length: rows }, () => Array(cols).fill(0));
        let nextQueueIdx = 0;
        let finishedCount = 0;

        // 12 "CPU Threads" simultáneos (8 en móvil) para el doble de velocidad
        const threadCount = W < 640 ? 8 : 12;
        const activeThreads = [];

        // Pintar lienzo inicial sin renderizar (fondo oscuro RenderView + rejilla sutil de buckets)
        function drawUnrenderedBase() {
          txBucketsCtx.fillStyle = '#080B0A';
          txBucketsCtx.fillRect(0, 0, W, H);
          txBucketsCtx.strokeStyle = 'rgba(163, 184, 153, 0.08)';
          txBucketsCtx.lineWidth = 1;
          for (let c = 0; c <= cols; c++) {
            txBucketsCtx.beginPath();
            txBucketsCtx.moveTo(c * bSize + 0.5, 0);
            txBucketsCtx.lineTo(c * bSize + 0.5, H);
            txBucketsCtx.stroke();
          }
          for (let r = 0; r <= rows; r++) {
            txBucketsCtx.beginPath();
            txBucketsCtx.moveTo(0, r * bSize + 0.5);
            txBucketsCtx.lineTo(W, r * bSize + 0.5);
            txBucketsCtx.stroke();
          }
        }

        // Dibujar los clásicos corchetes de esquina [ ] de un bucket activo en Arnold/V-Ray
        function drawBucketBrackets(x, y, w, h, color) {
          const len = Math.min(14, Math.floor(Math.min(w, h) * 0.24));
          txBucketsCtx.strokeStyle = color;
          txBucketsCtx.lineWidth = 2;
          txBucketsCtx.beginPath();
          // Top-left
          txBucketsCtx.moveTo(x + 2, y + len); txBucketsCtx.lineTo(x + 2, y + 2); txBucketsCtx.lineTo(x + len, y + 2);
          // Top-right
          txBucketsCtx.moveTo(x + w - len, y + 2); txBucketsCtx.lineTo(x + w - 2, y + 2); txBucketsCtx.lineTo(x + w - 2, y + len);
          // Bottom-left
          txBucketsCtx.moveTo(x + 2, y + h - len); txBucketsCtx.lineTo(x + 2, y + h - 2); txBucketsCtx.lineTo(x + len, y + h - 2);
          // Bottom-right
          txBucketsCtx.moveTo(x + w - len, y + h - 2); txBucketsCtx.lineTo(x + w - 2, y + h - 2); txBucketsCtx.lineTo(x + w - 2, y + h - len);
          txBucketsCtx.stroke();
        }

        drawUnrenderedBase();

        // Saltar al destino tras cubrir pantalla (90ms)
        setTimeout(() => {
          jumpToTargetSection();
          txStage.classList.remove('phase-in');
          txStage.classList.add('phase-refine');

          // Detectar bounding boxes visibles de imágenes, videos, avatar y gráficos (zonas "pesadas" de raytracing)
          const heavyNodes = Array.from(document.querySelectorAll('#avatar-tilt-card, .aspect-video, .pdf-badge-circle, iframe, img:not(.hidden)'));
          const heavyRects = [];
          heavyNodes.forEach(el => {
            if (el.closest('#light-transition-stage') || el.closest('.hidden')) return;
            const r = el.getBoundingClientRect();
            if (r.width > 12 && r.height > 12 && r.bottom > 0 && r.top < H && r.right > 0 && r.left < W) {
              heavyRects.push(r);
            }
          });

          function isHeavyBucket(c, r) {
            const bx1 = c * bSize, by1 = r * bSize;
            const bx2 = bx1 + bSize, by2 = by1 + bSize;
            for (let i = 0; i < heavyRects.length; i++) {
              const hr = heavyRects[i];
              if (bx1 < hr.right && bx2 > hr.left && by1 < hr.bottom && by2 > hr.top) {
                return true;
              }
            }
            return false;
          }

          // Pre-clasificar cada bucket en la cola (heavy = imagen/gráfico, light = fondo/vacío/texto)
          queue.forEach(item => {
            item.heavy = isHeavyBucket(item.c, item.r);
          });

          function stepBuckets() {
            // 1. Finalizar los buckets activos que cumplieron su tiempo de evaluación
            for (let i = activeThreads.length - 1; i >= 0; i--) {
              const t = activeThreads[i];
              t.ttl--;
              if (t.ttl <= 0) {
                const bx = t.c * bSize;
                const by = t.r * bSize;
                txBucketsCtx.clearRect(bx, by, bSize, bSize);
                bucketGridState[t.r][t.c] = 2;
                finishedCount++;
                activeThreads.splice(i, 1);
              }
            }

            // 2. Asignar nuevos buckets:
            //    - Zonas vacías / fondo / puro texto: vuelan rápido (múltiples por frame, ttl = 1)
            //    - Zonas con imágenes / gráficos: mantienen la velocidad de muestreo detallada (ttl = 3..4)
            let fastClearedThisFrame = 0;
            while (nextQueueIdx < totalBuckets) {
              const nextItem = queue[nextQueueIdx];
              if (!nextItem.heavy) {
                // Bucket ligero (vacío / texto): doble de velocidad (hasta 20 por frame)
                if (fastClearedThisFrame < 20) {
                  nextQueueIdx++;
                  bucketGridState[nextItem.r][nextItem.c] = 1;
                  activeThreads.push({ c: nextItem.c, r: nextItem.r, heavy: false, ttl: 1, maxTtl: 1 });
                  fastClearedThisFrame++;
                } else {
                  break;
                }
              } else {
                // Bucket pesado (imagen / gráfico): doble de velocidad manteniendo el detalle visual
                const activeHeavyCount = activeThreads.filter(t => t.heavy).length;
                if (activeHeavyCount < threadCount) {
                  nextQueueIdx++;
                  bucketGridState[nextItem.r][nextItem.c] = 1;
                  const heavyTtl = Math.random() < 0.35 ? 3 : 2;
                  activeThreads.push({ c: nextItem.c, r: nextItem.r, heavy: true, ttl: heavyTtl, maxTtl: heavyTtl });
                } else {
                  break;
                }
              }
            }

            // 3. Dibujar los buckets activos con sus corchetes de esquina [ ]
            activeThreads.forEach(t => {
              const bx = t.c * bSize;
              const by = t.r * bSize;
              const bw = Math.min(bSize, W - bx);
              const bh = Math.min(bSize, H - by);

              txBucketsCtx.clearRect(bx, by, bw, bh);
              if (t.heavy) {
                const ratio = t.ttl / t.maxTtl;
                txBucketsCtx.fillStyle = `rgba(11, 14, 13, ${(0.18 + ratio * 0.45).toFixed(2)})`;
                txBucketsCtx.fillRect(bx, by, bw, bh);
                drawBucketBrackets(bx, by, bw, bh, t.ttl > 1 ? tint.main : '#EDF1E9');
              } else {
                // Flash muy breve y limpio en zonas vacías o de puro texto
                txBucketsCtx.fillStyle = 'rgba(11, 14, 13, 0.14)';
                txBucketsCtx.fillRect(bx, by, bw, bh);
                drawBucketBrackets(bx, by, bw, bh, 'rgba(163, 184, 153, 0.45)');
              }
            });

            // 4. Actualizar HUD de RenderView
            const pct = Math.min(100, Math.round((finishedCount / totalBuckets) * 100));
            txIprSpp.textContent = `BUCKETS: ${finishedCount} / ${totalBuckets}`;
            txIprBarFill.style.width = `${pct}%`;
            txIprStatus.textContent = pct < 100 ? `${pct}% RENDERING` : 'DONE';

            if (finishedCount < totalBuckets || activeThreads.length > 0) {
              requestAnimationFrame(stepBuckets);
            } else {
              txStage.classList.remove('phase-refine');
              txStage.classList.add('phase-out');
              setTimeout(() => {
                txBucketsCtx.clearRect(0, 0, W, H);
                txStage.className = '';
                isTransitioning = false;
                triggerMediaTransitionsInScope(hash === '#top' ? document.querySelector('#top > section') : targetEl, 40, true);
              }, 140);
            }
          }

          requestAnimationFrame(stepBuckets);
        }, 45);

        return;
      }

      // Rama especial: Refinamiento progresivo de grano en tiempo real (IPR / Denoise)
      if (styleId === 'ipr') {
        txStage.className = 'active mode-ipr';
        void txStage.offsetWidth;
        txStage.classList.add('phase-in');

        // Parse tint RGB for subtle colored Monte Carlo fireflies
        const hex = tint.main.replace('#', '');
        const tR = parseInt(hex.substring(0, 2), 16) || 232;
        const tG = parseInt(hex.substring(2, 4), 16) || 157;
        const tB = parseInt(hex.substring(4, 6), 16) || 114;

        const totalDuration = 880; // ms
        const startTime = performance.now();
        let jumped = false;

        function drawIprFrame(now) {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / totalDuration);

          // Saltar a la sección destino muy rápido (150ms) para verla refinar en vivo desde el grano
          if (!jumped && elapsed >= 150) {
            jumped = true;
            const prevBehavior = document.documentElement.style.scrollBehavior;
            document.documentElement.style.scrollBehavior = 'auto';
            if (hash === '#top') {
              window.scrollTo(0, 0);
            } else {
              const y = targetEl.getBoundingClientRect().top + window.scrollY - 72;
              window.scrollTo(0, Math.max(0, y));
            }
            document.documentElement.style.scrollBehavior = prevBehavior;

            targetEl.classList.remove('section-ipr-refine');
            void targetEl.offsetWidth;
            targetEl.classList.add('section-ipr-refine');
            setTimeout(() => targetEl.classList.remove('section-ipr-refine'), 900);

            txStage.classList.remove('phase-in');
            txStage.classList.add('phase-refine');
          }

          // Resolución progresiva: empieza en bloques gruesos (1/6 res) y refina hacia grano fino (1/2 res)
          const resScale = progress < 0.28 ? 0.18 : (progress < 0.58 ? 0.34 : 0.52);
          const cw = Math.max(120, Math.floor(window.innerWidth * resScale));
          const ch = Math.max(80, Math.floor(window.innerHeight * resScale));
          if (txIprCanvas.width !== cw || txIprCanvas.height !== ch) {
            txIprCanvas.width = cw;
            txIprCanvas.height = ch;
          }

          const imgData = txIprCtx.createImageData(cw, ch);
          const data = imgData.data;

          // Curva de convergencia exponencial: mucho grano al inicio, casi cero al final
          const noiseStrength = Math.pow(1 - progress, 1.65);
          const density = 0.08 + noiseStrength * 0.72;
          const baseAlpha = Math.floor(noiseStrength * 215);

          for (let i = 0; i < data.length; i += 4) {
            const rnd = Math.random();
            if (rnd < density) {
              // Fireflies sutiles con el color de tu Key Light (como samples especulares sin converger)
              if (rnd < density * 0.14) {
                data[i]     = tR;
                data[i + 1] = tG;
                data[i + 2] = tB;
                data[i + 3] = Math.min(255, Math.floor(baseAlpha * 1.25));
              } else {
                const luma = Math.floor(Math.random() * 210);
                data[i]     = luma;
                data[i + 1] = luma;
                data[i + 2] = Math.min(255, luma + 10);
                data[i + 3] = Math.floor(baseAlpha * Math.random());
              }
            }
          }
          txIprCtx.putImageData(imgData, 0, 0);

          // Actualizar contador real de SPP (1 -> 256) y barra
          const spp = Math.min(256, Math.max(1, Math.round(Math.pow(2, progress * 8))));
          txIprSpp.textContent = `SPP: ${spp} / 256`;
          txIprBarFill.style.width = `${Math.round(progress * 100)}%`;
          txIprStatus.textContent = progress < 0.72 ? 'SAMPLING' : (progress < 0.96 ? 'DENOISING' : 'CONVERGED');

          if (progress < 1) {
            requestAnimationFrame(drawIprFrame);
          } else {
            txStage.classList.remove('phase-refine');
            txStage.classList.add('phase-out');
            setTimeout(() => {
              txIprCtx.clearRect(0, 0, txIprCanvas.width, txIprCanvas.height);
              txStage.className = '';
              isTransitioning = false;
            }, 260);
          }
        }

        requestAnimationFrame(drawIprFrame);
        return;
      }

      // Reiniciar clases limpias
      txStage.className = `active mode-${styleId}`;
      void txStage.offsetWidth; // force reflow
      txStage.classList.add('phase-in', 'animating');

      // En el pico de la transición, saltar instantáneamente al destino
      const peakDelay = styleId === 'iris' ? 320 : 310;
      setTimeout(() => {
        const prevBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
        if (hash === '#top') {
          window.scrollTo(0, 0);
        } else {
          const y = targetEl.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo(0, Math.max(0, y));
        }
        document.documentElement.style.scrollBehavior = prevBehavior;

        // Efecto de iluminación de llegada sobre la sección destino + transición en todas sus imágenes y videos
        targetEl.classList.remove('section-light-hit');
        void targetEl.offsetWidth;
        targetEl.classList.add('section-light-hit');
        setTimeout(() => targetEl.classList.remove('section-light-hit'), 900);
        triggerMediaTransitionsInScope(hash === '#top' ? document.querySelector('#top > section') : targetEl, 45, true);

        // Fase de salida
        txStage.classList.remove('phase-in');
        txStage.classList.add('phase-out');
      }, peakDelay);

      // Limpieza final
      setTimeout(() => {
        txStage.className = '';
        isTransitioning = false;
      }, 780);
    }

    // Interceptar clics en todos los enlaces internos (#reel, #projects, #experience, #skills, #contact, #top)
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      // Si estamos en Modo Editor haciendo clic en texto editable, no disparar transición
      if (isEditMode && e.target.closest('[data-editable], [contenteditable="true"]')) return;

      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      if (document.querySelector(hash)) {
        e.preventDefault();
        mobileMenu.classList.add('hidden');
        runLightingTransition(hash);
      }
    });

    // =========================================================
    // HOUDINI / NUKE TAB MENU (QUICK COMMAND PALETTE)
    // =========================================================
    const tabMenuOverlay = document.getElementById('tab-menu-overlay');
    const tabMenuInput = document.getElementById('tab-menu-input');
    const tabMenuList = document.getElementById('tab-menu-list');
    const tabMenuTrigger = document.getElementById('tab-menu-trigger');
    let tabSelectedIdx = 0;

    function getTabCommands() {
      return [
        { group: 'NAV',  label: '2026 Demo Reel',            hint: '#reel',       action: () => runLightingTransition('#reel') },
        { group: 'NAV',  label: 'Selected Projects',         hint: '#projects',   action: () => runLightingTransition('#projects') },
        { group: 'NAV',  label: 'Work Experience',           hint: '#experience', action: () => runLightingTransition('#experience') },
        { group: 'NAV',  label: 'Skills & Pipeline',         hint: '#skills',     action: () => runLightingTransition('#skills') },
        { group: 'NAV',  label: 'Contact & Bookings',        hint: '#contact',    action: () => runLightingTransition('#contact') },
        { group: 'NAV',  label: 'Back to Top',               hint: '#top',        action: () => runLightingTransition('#top') },
        { group: 'TOOL', label: 'Cycle Lighting Transition', hint: txModeLabel.textContent, action: () => txModeToggle.click() },
        { group: 'TOOL', label: 'Cycle Key Light Color',     hint: keyLightLabel.textContent, action: () => keyLightToggle.click() },
        { group: 'TOOL', label: 'Switch Language (EN / ES)', hint: state.lang.toUpperCase(), action: () => langToggleBtn.click() },
        { group: 'TOOL', label: 'Toggle Ambient Audio',      hint: isAudioPlaying ? 'ON' : 'OFF', action: () => audioPlayBtn.click() },
        { group: 'ACT',  label: 'Copy Email Address',        hint: 'gabostiko@gmail.com', action: () => document.getElementById('copy-email-btn').click() },
        { group: 'ACT',  label: 'Download Resume PDF',       hint: 'PDF',         action: () => document.getElementById('resume-download-link').click() },
        { group: 'ACT',  label: 'Save Contact Card (vCard)', hint: '.vcf',        action: () => document.getElementById('download-vcard-btn').click() },
        { group: 'ACT',  label: 'Share Portfolio Link',      hint: 'URL',         action: () => document.getElementById('share-portfolio-btn').click() },
        { group: 'LINK', label: 'Open ArtStation Portfolio', hint: '↗',           action: () => window.open('https://www.artstation.com/gabostiko', '_blank', 'noopener') },
        { group: 'LINK', label: 'Open Vimeo Channel',        hint: '↗',           action: () => window.open('https://vimeo.com/gabostiko', '_blank', 'noopener') },
        { group: 'EDIT', label: isEditMode ? 'Exit Visual Editor' : 'Enter Visual Editor', hint: 'Shift+E', action: () => setEditMode(!isEditMode) }
      ];
    }

    let filteredTabCmds = [];

    function renderTabMenu(query = '') {
      const q = query.trim().toLowerCase();
      filteredTabCmds = getTabCommands().filter(c =>
        c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
      );
      if (tabSelectedIdx >= filteredTabCmds.length) tabSelectedIdx = 0;

      if (!filteredTabCmds.length) {
        tabMenuList.innerHTML = '<div class="p-4 text-center text-sageMuted">No matching nodes found</div>';
        return;
      }

      tabMenuList.innerHTML = filteredTabCmds.map((cmd, idx) => `
        <button type="button" data-tab-idx="${idx}" class="tab-menu-item w-full text-left px-3 py-2.5 rounded-xl border border-transparent flex items-center justify-between gap-3 text-sageMuted hover:text-bone transition-all ${idx === tabSelectedIdx ? 'selected' : ''}">
          <div class="flex items-center gap-2.5">
            <span class="text-[9px] px-1.5 py-0.5 rounded bg-ink border border-sage/20 text-steelLight">${cmd.group}</span>
            <span class="font-medium">${cmd.label}</span>
          </div>
          <span class="text-[10px] text-sageMuted">${cmd.hint}</span>
        </button>
      `).join('');

      tabMenuList.querySelectorAll('[data-tab-idx]').forEach(btn => {
        btn.addEventListener('click', () => executeTabCommand(Number(btn.dataset.tabIdx)));
        btn.addEventListener('mouseenter', () => {
          tabSelectedIdx = Number(btn.dataset.tabIdx);
          tabMenuList.querySelectorAll('.tab-menu-item').forEach((el, i) => el.classList.toggle('selected', i === tabSelectedIdx));
        });
      });
    }

    function openTabMenu() {
      tabSelectedIdx = 0;
      tabMenuInput.value = '';
      renderTabMenu('');
      tabMenuOverlay.classList.remove('hidden');
      setTimeout(() => tabMenuInput.focus(), 20);
    }

    function closeTabMenu() {
      tabMenuOverlay.classList.add('hidden');
    }

    function executeTabCommand(idx) {
      const cmd = filteredTabCmds[idx];
      if (!cmd) return;
      closeTabMenu();
      cmd.action();
    }

    tabMenuTrigger.addEventListener('click', openTabMenu);
    tabMenuOverlay.addEventListener('click', (e) => { if (e.target === tabMenuOverlay) closeTabMenu(); });
    tabMenuInput.addEventListener('input', (e) => { tabSelectedIdx = 0; renderTabMenu(e.target.value); });

    tabMenuInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        tabSelectedIdx = (tabSelectedIdx + 1) % Math.max(1, filteredTabCmds.length);
        renderTabMenu(tabMenuInput.value);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        tabSelectedIdx = (tabSelectedIdx - 1 + Math.max(1, filteredTabCmds.length)) % Math.max(1, filteredTabCmds.length);
        renderTabMenu(tabMenuInput.value);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeTabCommand(tabSelectedIdx);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeTabMenu();
      }
    });

    window.addEventListener('keydown', (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || (document.activeElement && document.activeElement.isContentEditable);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        tabMenuOverlay.classList.contains('hidden') ? openTabMenu() : closeTabMenu();
      } else if (e.key === 'Tab' && !typing && tabMenuOverlay.classList.contains('hidden') && projectModal.classList.contains('hidden') && expModal.classList.contains('hidden') && avatarModal.classList.contains('hidden')) {
        e.preventDefault();
        openTabMenu();
      } else if (e.key === 'Escape') {
        closeTabMenu();
      }
    });

    // =========================================================
    // REPRODUCTOR DE AUDIO AMBIENTAL (ACTIVO AL 1% + AUTO-MUTE EN REEL/FOCUS)
    // + MOTOR PROCEDURAL WEB AUDIO DE SOUND FX (5 CLICKS SUTILES + RENDER BUCKETS)
    // =========================================================
    const siteBgAudio = document.getElementById('site-bg-audio');
    const audioPlayBtn = document.getElementById('audio-play-btn');
    const audioIconPlay = document.getElementById('audio-icon-play');
    const audioIconPause = document.getElementById('audio-icon-pause');
    const audioEq = document.getElementById('audio-eq');
    const audioMuteBtn = document.getElementById('audio-mute-btn');
    const audioVolOn = document.getElementById('audio-vol-on');
    const audioVolOff = document.getElementById('audio-vol-off');
    const audioVolumeSlider = document.getElementById('audio-volume-slider');
    const audioVolumeVal = document.getElementById('audio-volume-val');
    const siteAudioUrlInput = document.getElementById('site-audio-url-input');
    const siteAudioFileInput = document.getElementById('site-audio-file-input');
    const sfxPresetSelect = document.getElementById('sfx-preset-select');
    const txSfxPresetSelect = document.getElementById('tx-sfx-preset-select');
    const sfxVolumeSlider = document.getElementById('sfx-volume-slider');
    const sfxVolumeVal = document.getElementById('sfx-volume-val');

    let isAudioPlaying = true;        // Activo por defecto desde el inicio al 1%
    let isUserPausedAudio = false;    // Solo true si el usuario pulsa Pausa manualmente
    let isAudioMuted = false;         // Mute manual del usuario
    let isAutoMutedForReel = false;   // Auto-mute cuando el Reel reproduce o entra Focus Mode
    let localAudioBlobUrl = null;
    let webAudioCtx = null;
    let webAudioGain = null;
    let webAudioOscs = [];
    let sfxAudioCtx = null;
    let lastTxSfxAt = 0;
    let audioUnlockArmed = false;

    function getSfxContext() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!sfxAudioCtx) sfxAudioCtx = new Ctx();
      if (sfxAudioCtx.state === 'suspended') {
        sfxAudioCtx.resume().catch(() => {});
      }
      return sfxAudioCtx;
    }

    function getSfxGainScale() {
      const vol = typeof state.sfxVolume === 'number' ? state.sfxVolume : 35;
      return Math.max(0, Math.min(1, vol / 100));
    }

    // 5 presets ultra-sutiles de click UI (escalados por state.sfxVolume)
    function playUiClickSfx(overridePreset = null) {
      const preset = overridePreset || state.sfxPreset || 'soft-tick';
      const scale = getSfxGainScale();
      if (preset === 'off' || scale <= 0.001) return;
      if (isAudioMuted && !overridePreset) return;
      if ((isReelPlaying || document.body.classList.contains('focus-mode')) && !overridePreset) return;

      const ctx = getSfxContext();
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const gainMult = scale * 1.45; // A 35% queda ultra-sutil; a 100% nítido sin ser molesto

      try {
        if (preset === 'soft-tick') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(1850, now);
          osc.frequency.exponentialRampToValueAtTime(620, now + 0.014);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.036 * gainMult, now + 0.002);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.018);
        } else if (preset === 'glass-tap') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(2450, now);
          osc.frequency.exponentialRampToValueAtTime(1680, now + 0.022);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.028 * gainMult, now + 0.002);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.028);
        } else if (preset === 'analog-pop') {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.exponentialRampToValueAtTime(190, now + 0.026);
          filter.type = 'lowpass';
          filter.frequency.value = 900;
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.045 * gainMult, now + 0.003);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.032);
        } else if (preset === 'hud-blip') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(980, now);
          osc.frequency.exponentialRampToValueAtTime(1340, now + 0.018);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.026 * gainMult, now + 0.002);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.020);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.024);
        } else if (preset === 'air-brush') {
          const sampleCount = Math.floor(ctx.sampleRate * 0.022);
          const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < sampleCount; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.28));
          }
          const src = ctx.createBufferSource();
          src.buffer = buffer;
          const filter = ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.value = 2700;
          filter.Q.value = 1.5;
          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.044 * gainMult, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);
          src.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          src.start(now);
        }
      } catch (_) {}
    }

    // 5 presets ultra-sutiles de Transition Sound FX (escalados por state.sfxVolume)
    function playTransitionSfx(overridePreset = null) {
      const preset = overridePreset || state.txSfxPreset || 'buckets-ticks';
      const scale = getSfxGainScale();
      if (preset === 'off' || scale <= 0.001) return;
      if (!overridePreset && (isAudioMuted || isReelPlaying || document.body.classList.contains('focus-mode'))) return;

      const nowMs = performance.now();
      if (!overridePreset && nowMs - lastTxSfxAt < 650) return;
      lastTxSfxAt = nowMs;

      const ctx = getSfxContext();
      if (!ctx || ctx.state !== 'running') return;
      const baseNow = ctx.currentTime;
      const gainMult = scale * 1.4;

      try {
        if (preset === 'buckets-ticks') {
          // 01 · Render Buckets Ticks (micro-ticks cristalinos casi imperceptibles)
          const tickCount = 5;
          for (let i = 0; i < tickCount; i++) {
            const t = baseNow + i * 0.066 + Math.random() * 0.012;
            const osc = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const gain = ctx.createGain();
            osc.type = 'sine';
            const freq = 2600 + ((i * 290) % 1300) + Math.random() * 200;
            osc.frequency.setValueAtTime(freq, t);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.82, t + 0.010);
            filter.type = 'bandpass';
            filter.frequency.value = 3100;
            filter.Q.value = 2.0;
            const peak = 0.016 * gainMult * (1 - i * 0.14);
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.linearRampToValueAtTime(peak, t + 0.0015);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.011);
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.014);
          }
        } else if (preset === 'shutter-sweep') {
          // 02 · Optical Shutter Sweep (suave barrido de aire/luz 220ms)
          const len = Math.floor(ctx.sampleRate * 0.22);
          const buf = ctx.createBuffer(1, len, ctx.sampleRate);
          const d = buf.getChannelData(0);
          for (let i = 0; i < len; i++) {
            const env = Math.sin((i / len) * Math.PI);
            d[i] = (Math.random() * 2 - 1) * env;
          }
          const src = ctx.createBufferSource();
          src.buffer = buf;
          const filter = ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(420, baseNow);
          filter.frequency.exponentialRampToValueAtTime(1900, baseNow + 0.11);
          filter.frequency.exponentialRampToValueAtTime(600, baseNow + 0.22);
          filter.Q.value = 2.2;
          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.0001, baseNow);
          gain.gain.linearRampToValueAtTime(0.026 * gainMult, baseNow + 0.09);
          gain.gain.exponentialRampToValueAtTime(0.0001, baseNow + 0.22);
          src.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          src.start(baseNow);
        } else if (preset === 'ipr-shimmer') {
          // 03 · IPR Grain Shimmer (convergencia suave de grano)
          const freqs = [1760, 2349, 3136];
          freqs.forEach((f, idx) => {
            const t = baseNow + idx * 0.055;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, t);
            osc.frequency.exponentialRampToValueAtTime(f * 1.06, t + 0.14);
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.linearRampToValueAtTime(0.011 * gainMult, t + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.16);
          });
        } else if (preset === 'aperture-hum') {
          // 04 · Soft Aperture Hum (deslizamiento suave de diafragma 200ms)
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(240, baseNow);
          osc.frequency.exponentialRampToValueAtTime(380, baseNow + 0.18);
          filter.type = 'lowpass';
          filter.frequency.value = 650;
          gain.gain.setValueAtTime(0.0001, baseNow);
          gain.gain.linearRampToValueAtTime(0.028 * gainMult, baseNow + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, baseNow + 0.21);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          osc.start(baseNow);
          osc.stop(baseNow + 0.22);
        } else if (preset === 'data-pulse') {
          // 05 · Studio Data Pulse (3 pulsos mínimos de escaneo HUD)
          [880, 1108, 1318].forEach((f, idx) => {
            const t = baseNow + idx * 0.06;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, t);
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.linearRampToValueAtTime(0.015 * gainMult, t + 0.004);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.036);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.04);
          });
        }
      } catch (_) {}
    }

    function applySfxPresetUI() {
      if (sfxPresetSelect) sfxPresetSelect.value = state.sfxPreset || 'soft-tick';
      if (txSfxPresetSelect) txSfxPresetSelect.value = state.txSfxPreset || 'buckets-ticks';
      const vol = typeof state.sfxVolume === 'number' ? state.sfxVolume : 35;
      if (sfxVolumeSlider) sfxVolumeSlider.value = vol;
      if (sfxVolumeVal) sfxVolumeVal.textContent = `${vol}%`;
    }

    if (sfxPresetSelect) {
      sfxPresetSelect.addEventListener('change', () => {
        state.sfxPreset = sfxPresetSelect.value;
        saveState(true, true);
        if (state.sfxPreset !== 'off') playUiClickSfx(state.sfxPreset);
        const label = sfxPresetSelect.options[sfxPresetSelect.selectedIndex]?.text || state.sfxPreset;
        showToast(`Click SFX: ${label}`);
      });
    }

    if (txSfxPresetSelect) {
      txSfxPresetSelect.addEventListener('change', () => {
        state.txSfxPreset = txSfxPresetSelect.value;
        saveState(true, true);
        if (state.txSfxPreset !== 'off') playTransitionSfx(state.txSfxPreset);
        const label = txSfxPresetSelect.options[txSfxPresetSelect.selectedIndex]?.text || state.txSfxPreset;
        showToast(`Transition SFX: ${label}`);
      });
    }

    if (sfxVolumeSlider) {
      sfxVolumeSlider.addEventListener('input', () => {
        state.sfxVolume = Number(sfxVolumeSlider.value);
        if (sfxVolumeVal) sfxVolumeVal.textContent = `${state.sfxVolume}%`;
        saveState(true);
      });
      sfxVolumeSlider.addEventListener('change', () => {
        saveState(true, true);
        if (state.sfxVolume > 0 && state.sfxPreset !== 'off') {
          playUiClickSfx(state.sfxPreset || 'soft-tick');
        }
      });
    }

    // Reproducir SFX sutil en cada clic sobre controles interactivos del sitio
    document.addEventListener('pointerdown', (e) => {
      const interactive = e.target && e.target.closest(
        'button, a, select, label, [role="button"], .project-card, .skill-dot, .booking-slot, .studio-credit-pill, .reel-chapter-pill'
      );
      if (!interactive) return;
      if (interactive.id === 'sfx-preset-select' || interactive.id === 'tx-sfx-preset-select') return;
      playUiClickSfx();
    }, { passive: true });

    window.playUiClickSfx = playUiClickSfx;
    window.playTransitionSfx = playTransitionSfx;
    window.playRenderBucketsSfx = playTransitionSfx;

    function updateAudioUI() {
      const effectivelyMuted = isAudioMuted || isAutoMutedForReel;
      const volPct = typeof state.audioVolume === 'number' ? state.audioVolume : 1;
      const effectiveVol = (effectivelyMuted || !isAudioPlaying) ? 0 : volPct;

      audioIconPlay.classList.toggle('hidden', isAudioPlaying);
      audioIconPause.classList.toggle('hidden', !isAudioPlaying);
      audioEq.classList.toggle('audio-playing', isAudioPlaying && !effectivelyMuted && volPct > 0);
      audioVolOn.classList.toggle('hidden', effectiveVol === 0);
      audioVolOff.classList.toggle('hidden', effectiveVol > 0);
      audioVolumeSlider.value = volPct;
      audioVolumeVal.textContent = isAutoMutedForReel ? 'MUTE' : `${volPct}%`;

      siteBgAudio.muted = (effectiveVol === 0);
      siteBgAudio.volume = Math.max(0, Math.min(1, volPct / 100));
      if (webAudioGain && webAudioCtx) {
        webAudioGain.gain.setTargetAtTime((effectiveVol / 100) * 0.14, webAudioCtx.currentTime, 0.08);
      }
    }

    function stopAmbientPad() {
      webAudioOscs.forEach(osc => { try { osc.stop(); } catch (e) {} });
      webAudioOscs = [];
    }

    function startAmbientPad() {
      stopAmbientPad();
      const AudioContextCls = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCls) return;
      if (!webAudioCtx) {
        webAudioCtx = new AudioContextCls();
        webAudioGain = webAudioCtx.createGain();
        const filter = webAudioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 340;
        webAudioGain.connect(filter);
        filter.connect(webAudioCtx.destination);
      }
      if (webAudioCtx.state === 'suspended') webAudioCtx.resume();
      const freqs = [65.41, 98.00, 146.83]; // Warm cinematic C2-G2-D3 pad
      freqs.forEach((f, i) => {
        const osc = webAudioCtx.createOscillator();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.value = f;
        osc.connect(webAudioGain);
        osc.start();
        webAudioOscs.push(osc);
      });
      updateAudioUI();
    }

    function armAudioAutoplayUnlock() {
      if (audioUnlockArmed) return;
      audioUnlockArmed = true;
      const unlock = () => {
        getSfxContext();
        if (!isUserPausedAudio && isAudioPlaying) {
          const src = localAudioBlobUrl || (state.audioUrl || '').trim();
          if (src) {
            if (!siteBgAudio.src || !siteBgAudio.src.includes(src.replace(/^\.\//, ''))) {
              siteBgAudio.src = src;
            }
            updateAudioUI();
            if (siteBgAudio.paused) {
              siteBgAudio.play().catch(() => {});
            }
          } else if (!webAudioOscs.length) {
            startAmbientPad();
          }
        }
        ['pointerdown', 'click', 'keydown', 'touchstart'].forEach((ev) => {
          window.removeEventListener(ev, unlock, true);
        });
      };
      ['pointerdown', 'click', 'keydown', 'touchstart'].forEach((ev) => {
        window.addEventListener(ev, unlock, { capture: true, passive: true });
      });
    }

    function syncReelAudioDucking() {
      const shouldMuteSite = Boolean(isReelPlaying || document.body.classList.contains('focus-mode'));
      if (isAutoMutedForReel !== shouldMuteSite) {
        isAutoMutedForReel = shouldMuteSite;
        updateAudioUI();
        // Al salir de Focus Mode / pausar el Reel, asegurar que el audio del sitio siga reproduciéndose
        if (!shouldMuteSite && isAudioPlaying && !isUserPausedAudio && !isAudioMuted) {
          const src = localAudioBlobUrl || (state.audioUrl || '').trim();
          if (src && siteBgAudio.paused) {
            siteBgAudio.play().catch(() => armAudioAutoplayUnlock());
          }
        }
      }
    }

    function applySiteAudioConfig(overrideBlob = null) {
      siteAudioUrlInput.value = state.audioUrl || '';
      const src = overrideBlob || (state.audioUrl || '').trim();
      if (src) {
        stopAmbientPad();
        if (siteBgAudio.getAttribute('src') !== src) {
          siteBgAudio.src = src;
        }
        siteBgAudio.loop = true;
        updateAudioUI();
        if (isAudioPlaying && !isUserPausedAudio && siteBgAudio.paused) {
          siteBgAudio.play().catch(() => {
            // Navegador requiere primer clic/tecla para desbloquear audio con volumen
            armAudioAutoplayUnlock();
          });
        }
      } else {
        siteBgAudio.pause();
        siteBgAudio.removeAttribute('src');
      }
      armAudioAutoplayUnlock();
      updateAudioUI();
    }

    audioPlayBtn.addEventListener('click', () => {
      const hasCustomTrack = Boolean(localAudioBlobUrl || (state.audioUrl || '').trim());
      if (!isAudioPlaying) {
        isAudioPlaying = true;
        isUserPausedAudio = false;
        if (hasCustomTrack) {
          if (!siteBgAudio.src) siteBgAudio.src = localAudioBlobUrl || state.audioUrl.trim();
          updateAudioUI();
          siteBgAudio.play().catch(() => {
            showToast('No se pudo reproducir el archivo; activando pad ambiental');
            startAmbientPad();
          });
        } else {
          startAmbientPad();
        }
      } else {
        isAudioPlaying = false;
        isUserPausedAudio = true;
        siteBgAudio.pause();
        stopAmbientPad();
      }
      updateAudioUI();
    });

    audioMuteBtn.addEventListener('click', () => {
      isAudioMuted = !isAudioMuted;
      if (!isAudioMuted && !isUserPausedAudio && isAudioPlaying && siteBgAudio.paused && (localAudioBlobUrl || state.audioUrl)) {
        siteBgAudio.play().catch(() => {});
      }
      updateAudioUI();
    });

    audioVolumeSlider.addEventListener('input', () => {
      state.audioVolume = Number(audioVolumeSlider.value);
      if (state.audioVolume > 0) {
        isAudioMuted = false;
        if (!isUserPausedAudio && isAudioPlaying && siteBgAudio.paused && (localAudioBlobUrl || state.audioUrl)) {
          siteBgAudio.play().catch(() => {});
        }
      }
      updateAudioUI();
      saveState(true);
    });

    document.getElementById('save-site-audio-btn').addEventListener('click', () => {
      if (localAudioBlobUrl) { URL.revokeObjectURL(localAudioBlobUrl); localAudioBlobUrl = null; }
      state.audioUrl = siteAudioUrlInput.value.trim();
      isAudioPlaying = true;
      isUserPausedAudio = false;
      applySiteAudioConfig();
      saveState();
    });

    document.getElementById('clear-site-audio-btn').addEventListener('click', () => {
      if (localAudioBlobUrl) { URL.revokeObjectURL(localAudioBlobUrl); localAudioBlobUrl = null; }
      state.audioUrl = '';
      siteAudioFileInput.value = '';
      isAudioPlaying = false;
      isUserPausedAudio = true;
      stopAmbientPad();
      applySiteAudioConfig();
      saveState();
      showToast('Audio personalizado eliminado');
    });

    siteAudioFileInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        if (localAudioBlobUrl) URL.revokeObjectURL(localAudioBlobUrl);
        localAudioBlobUrl = URL.createObjectURL(file);
        if (window.PortfolioStorage && typeof window.PortfolioStorage.saveExternalAsset === 'function') {
          const res = await window.PortfolioStorage.saveExternalAsset(file, { folder: 'media', prefix: 'audio' });
          state.audioUrl = res.path;
          isAudioPlaying = true;
          isUserPausedAudio = false;
          applySiteAudioConfig(res.manualCopy ? localAudioBlobUrl : null);
          saveState(true);
          showToast(res.manualCopy
            ? `Audio descargado (${res.filename}): colócalo en ./assets/media/`
            : `Audio guardado en ${res.path}`);
        } else {
          state.audioUrl = `./assets/media/${file.name}`;
          isAudioPlaying = true;
          isUserPausedAudio = false;
          applySiteAudioConfig(localAudioBlobUrl);
          saveState(true);
        }
      } catch (err) {
        showToast('Error al guardar el archivo de audio');
      } finally {
        e.target.value = '';
      }
    });

    // Auto-silenciar el audio del sitio cuando el Reel reproduce o entra Focus Mode (se restaura automáticamente al salir)
    function autoMuteSiteAudioForVideo() {
      if (!isAutoMutedForReel) {
        isAutoMutedForReel = true;
        updateAudioUI();
      }
    }

    // 1) Videos HTML5 nativos con sonido (ignora loops mudos del Hero o hover)
    document.addEventListener('play', (e) => {
      if (e.target && e.target.tagName === 'VIDEO' && !e.target.muted) {
        autoMuteSiteAudioForVideo();
      }
    }, true);

    // 2) Controlador Oficial Vimeo Player SDK + Respaldo YouTube/postMessage
    //    - Inicia siempre al 50% de volumen (0.5)
    //    - Respeta cualquier cambio de volumen/mute hecho por el usuario
    //    - Seek secuencial por Promesas (nunca se traba al cambiar capítulos o tras terminar el video)
    let vimeoPlayer = null;
    let vimeoBoundSrc = '';
    let vimeoDuration = 0;
    let vimeoInitialVolumeSet = false;
    let userReelVolume = 0.5;
    let userReelMuted = false;
    let userHasChangedReelVol = false;
    let suppressVolTrackUntil = 0;
    let activeSeekToken = 0;
    let isSeekingReel = false;

    async function ensureInitialReelVolume50() {
      if (!vimeoPlayer || userHasChangedReelVol || vimeoInitialVolumeSet) return;
      try {
        suppressVolTrackUntil = performance.now() + 700;
        await vimeoPlayer.setVolume(0.5);
        userReelVolume = 0.5;
        vimeoInitialVolumeSet = true;
      } catch (_) {}
    }

    function initVimeoPlayerInstance() {
      if (!reelIframe) return;
      const src = reelIframe.getAttribute('src') || reelIframe.src || '';
      if (!src.includes('player.vimeo.com')) {
        if (vimeoPlayer) {
          try { vimeoPlayer.destroy(); } catch (_) {}
          vimeoPlayer = null;
          vimeoBoundSrc = '';
        }
        return;
      }
      if (!window.Vimeo || !window.Vimeo.Player) {
        subscribeReelIframeEvents();
        return;
      }
      const cleanSrcBase = src.split('#')[0];
      if (vimeoPlayer && vimeoBoundSrc === cleanSrcBase) return;

      if (vimeoPlayer) {
        try { vimeoPlayer.off('play'); vimeoPlayer.off('pause'); vimeoPlayer.off('ended'); vimeoPlayer.off('timeupdate'); vimeoPlayer.off('seeked'); vimeoPlayer.off('volumechange'); } catch (_) {}
      }

      try {
        vimeoPlayer = new window.Vimeo.Player(reelIframe);
        vimeoBoundSrc = cleanSrcBase;
        window.__gfVimeoPlayer = vimeoPlayer;

        vimeoPlayer.ready().then(async () => {
          try {
            const dur = await vimeoPlayer.getDuration();
            if (typeof dur === 'number' && dur > 0) vimeoDuration = dur;
          } catch (_) {}
          await ensureInitialReelVolume50();
        }).catch(() => {});

        vimeoPlayer.on('volumechange', (data) => {
          if (performance.now() < suppressVolTrackUntil) return;
          if (data && typeof data.volume === 'number') {
            userReelVolume = data.volume;
            userHasChangedReelVol = true;
          }
          if (data && typeof data.muted === 'boolean') {
            userReelMuted = data.muted;
            userHasChangedReelVol = true;
          }
        });

        vimeoPlayer.on('play', () => {
          isReelPlaying = true;
          ensureInitialReelVolume50();
          syncReelShotUI(activeReelShotId, lastReelSeconds);
          autoMuteSiteAudioForVideo();
          if (!isEditMode && typeof toggleFocusMode === 'function') toggleFocusMode(true);
        });

        vimeoPlayer.on('pause', () => {
          if (isSeekingReel) return;
          isReelPlaying = false;
          syncReelShotUI(activeReelShotId, lastReelSeconds);
          if (typeof toggleFocusMode === 'function' && !isPointerInReelBox && !focusPinnedByMenu) toggleFocusMode(false);
          syncReelAudioDucking();
        });

        vimeoPlayer.on('ended', () => {
          isReelPlaying = false;
          syncReelShotUI(activeReelShotId, lastReelSeconds);
          if (typeof toggleFocusMode === 'function' && !isPointerInReelBox && !focusPinnedByMenu) toggleFocusMode(false);
          syncReelAudioDucking();
        });

        vimeoPlayer.on('timeupdate', (data) => {
          if (isSeekingReel) return;
          if (data && typeof data.seconds === 'number') {
            syncReelShotUI(null, data.seconds);
          }
        });

        vimeoPlayer.on('seeked', (data) => {
          if (data && typeof data.seconds === 'number') {
            syncReelShotUI(null, data.seconds);
          }
        });
      } catch (err) {
        console.warn('Vimeo SDK init fallback:', err);
        vimeoPlayer = null;
        subscribeReelIframeEvents();
      }
    }

    function subscribeReelIframeEvents() {
      if (!reelIframe || !reelIframe.contentWindow) return;
      try {
        if (!window.Vimeo || !window.Vimeo.Player) {
          ['play', 'pause', 'ended', 'timeupdate', 'seeked', 'volumechange'].forEach(ev => {
            reelIframe.contentWindow.postMessage(JSON.stringify({ method: 'addEventListener', value: ev }), '*');
          });
        }
        reelIframe.contentWindow.postMessage(JSON.stringify({ event: 'listening' }), '*');
      } catch (err) {}
    }

    reelIframe.addEventListener('load', () => {
      setTimeout(() => {
        initVimeoPlayerInstance();
        subscribeReelIframeEvents();
      }, 250);
    });
    initVimeoPlayerInstance();

    window.addEventListener('message', (e) => {
      if (!e.data) return;
      const origin = String(e.origin || '');
      if (origin && !/vimeo\.com|youtube\.com|youtube-nocookie\.com/i.test(origin)) return;
      let msg = e.data;
      if (typeof msg === 'string') {
        try { msg = JSON.parse(msg); } catch (err) { return; }
      }
      if (!msg || typeof msg !== 'object') return;

      // Si el SDK oficial de Vimeo está activo, él ya maneja todos los eventos de Vimeo sin duplicarlos
      if (/vimeo\.com/i.test(origin) && vimeoPlayer) return;

      if (msg.event === 'ready') {
        subscribeReelIframeEvents();
        if (!userHasChangedReelVol && !vimeoInitialVolumeSet && reelIframe && reelIframe.contentWindow) {
          suppressVolTrackUntil = performance.now() + 700;
          reelIframe.contentWindow.postMessage(JSON.stringify({ method: 'setVolume', value: 0.5 }), '*');
          vimeoInitialVolumeSet = true;
        }
      } else if (msg.event === 'volumechange' && msg.data && performance.now() >= suppressVolTrackUntil) {
        if (typeof msg.data.volume === 'number') { userReelVolume = msg.data.volume; userHasChangedReelVol = true; }
        if (typeof msg.data.muted === 'boolean') { userReelMuted = msg.data.muted; userHasChangedReelVol = true; }
      } else if (msg.event === 'play') {
        isReelPlaying = true;
        syncReelShotUI(activeReelShotId, lastReelSeconds);
        autoMuteSiteAudioForVideo();
        if (!isEditMode && typeof toggleFocusMode === 'function') toggleFocusMode(true);
      } else if (msg.event === 'pause' || msg.event === 'ended' || msg.event === 'finish') {
        if (isSeekingReel && msg.event === 'pause') return;
        isReelPlaying = false;
        syncReelShotUI(activeReelShotId, lastReelSeconds);
        if (typeof toggleFocusMode === 'function' && !isPointerInReelBox && !focusPinnedByMenu) toggleFocusMode(false);
        syncReelAudioDucking();
      } else if ((msg.event === 'timeupdate' || msg.event === 'seeked') && msg.data && typeof msg.data.seconds === 'number') {
        if (!isSeekingReel) syncReelShotUI(null, msg.data.seconds);
      }
      // YouTube: playerState 1 = playing; 2 = paused; 0 = ended; infoDelivery.currentTime -> sync Shot Caption
      if (msg.event === 'infoDelivery' && msg.info && typeof msg.info.currentTime === 'number') {
        syncReelShotUI(null, msg.info.currentTime);
      }
      const ytState = (msg.event === 'onStateChange')
        ? msg.info
        : (msg.info && typeof msg.info.playerState === 'number' ? msg.info.playerState : null);
      if (ytState === 1) {
        isReelPlaying = true;
        syncReelShotUI(activeReelShotId, lastReelSeconds);
        autoMuteSiteAudioForVideo();
        if (!isEditMode && typeof toggleFocusMode === 'function') toggleFocusMode(true);
      } else if (ytState === 2 || ytState === 0) {
        isReelPlaying = false;
        syncReelShotUI(activeReelShotId, lastReelSeconds);
        if (typeof toggleFocusMode === 'function' && !isPointerInReelBox && !focusPinnedByMenu) toggleFocusMode(false);
        syncReelAudioDucking();
      }
    });

    // 3) Respaldo universal: si el usuario hace clic dentro del iframe del Showreel
    window.addEventListener('blur', () => {
      setTimeout(() => {
        if (document.activeElement === reelIframe) {
          autoMuteSiteAudioForVideo();
        }
      }, 60);
    });

    // =========================================================
    // BOOKING WINDOW (DISPONIBILIDAD 3 MESES)
    // =========================================================
    const bookingWindowGrid = document.getElementById('booking-window-grid');
    const bookingStatusMeta = {
      open:   { en: 'Open',       es: 'Disponible', dot: 'bg-oliveNode animate-pulse', text: 'text-oliveNode', border: 'border-oliveNode/45 bg-oliveNode/10' },
      hold:   { en: 'First Hold', es: 'Hold',       dot: 'bg-amberKey',                text: 'text-amberKey',  border: 'border-amberKey/45 bg-amberKey/10' },
      booked: { en: 'Booked',     es: 'Ocupado',    dot: 'bg-steelLight/60',           text: 'text-sageMuted', border: 'border-sage/20 bg-charcoal/70' }
    };
    const bookingStatusOrder = ['open', 'hold', 'booked'];

    function renderBookingWindow() {
      if (!bookingWindowGrid) return;
      const lang = state.lang === 'es' ? 'es' : 'en';
      bookingWindowGrid.innerHTML = (state.bookingWindow || DEFAULT_BOOKING_WINDOW).map(slot => {
        const meta = bookingStatusMeta[slot.status] || bookingStatusMeta.open;
        return `
        <div data-bw-id="${slot.id}" class="booking-slot rounded-xl border ${meta.border} px-3 py-2.5 flex flex-col gap-1">
          <span data-bw-month="${slot.id}" ${isEditMode ? 'contenteditable="true"' : ''} class="font-mono text-[10px] text-bone font-semibold tracking-wider uppercase ${isEditMode ? 'outline outline-1 outline-dashed outline-amberKey/50 px-1 rounded' : ''}">${slot.month}</span>
          <div class="flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full ${meta.dot} shrink-0"></span>
            <span class="font-mono text-[11px] font-medium ${meta.text}">${meta[lang]}</span>
          </div>
        </div>`;
      }).join('');

      bookingWindowGrid.querySelectorAll('[data-bw-month]').forEach(el => {
        el.addEventListener('click', (e) => { if (isEditMode) e.stopPropagation(); });
        el.addEventListener('blur', () => {
          const s = state.bookingWindow.find(item => item.id === el.dataset.bwMonth);
          if (s) { s.month = el.textContent.trim().toUpperCase() || s.month; saveState(true); }
        });
      });

      bookingWindowGrid.querySelectorAll('[data-bw-id]').forEach(card => {
        card.addEventListener('click', (e) => {
          if (!isEditMode || e.target.closest('[data-bw-month]')) return;
          const s = state.bookingWindow.find(item => item.id === card.dataset.bwId);
          if (!s) return;
          const nextIdx = (bookingStatusOrder.indexOf(s.status) + 1) % bookingStatusOrder.length;
          s.status = bookingStatusOrder[nextIdx];
          saveState(true);
          renderBookingWindow();
        });
      });
    }

    // Re-render booking window when language or edit mode changes
    langToggleBtn.addEventListener('click', () => renderBookingWindow());
    editorToggleBtn.addEventListener('click', () => renderBookingWindow());

    // =========================================================
    // FORMULARIO DIRECTO DE BOOKING (FORMSPREE / WEB3FORMS + FALLBACK)
    // =========================================================
    const contactEndpointInput = document.getElementById('contact-endpoint-input');
    const bookingContactForm = document.getElementById('booking-contact-form');
    const bfSubmitBtn = document.getElementById('bf-submit-btn');
    const bfStatusMsg = document.getElementById('bf-status-msg');

    function applyContactFormConfig() {
      if (contactEndpointInput) contactEndpointInput.value = state.contactFormEndpoint || '';
    }

    document.getElementById('save-contact-endpoint-btn').addEventListener('click', () => {
      state.contactFormEndpoint = contactEndpointInput.value.trim();
      saveState();
      showToast(state.contactFormEndpoint ? 'Formulario conectado correctamente' : 'Formulario en modo respaldo de correo');
    });

    bookingContactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('bf-name').value.trim();
      const email = document.getElementById('bf-email').value.trim();
      const type = document.getElementById('bf-type').value;
      const dates = document.getElementById('bf-dates').value.trim() || 'TBD';
      const message = document.getElementById('bf-message').value.trim();
      const endpoint = (state.contactFormEndpoint || '').trim();
      const destEmail = (document.getElementById('email-text')?.textContent || 'gabostiko@gmail.com').trim();
      const isEs = state.lang === 'es';

      bfStatusMsg.classList.add('hidden');
      bfSubmitBtn.disabled = true;
      const origHtml = bfSubmitBtn.innerHTML;
      bfSubmitBtn.textContent = isEs ? 'Enviando...' : 'Sending...';

      const payload = {
        name,
        email,
        type,
        dates,
        message,
        subject: `[Portfolio Booking] ${type} — ${name} (${dates})`,
        source: window.location.href.split('#')[0],
        submittedAt: new Date().toISOString()
      };

      const openMailFallback = () => {
        const plainSummary = `To: ${destEmail}\nSubject: ${type} — ${name} (${dates})\nFrom: ${name} <${email}>\n\n${message}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(plainSummary).catch(() => {});
        }
        const subj = encodeURIComponent(`${type} — ${name} (${dates})`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nType: ${type}\nDates: ${dates}\n\n${message}`);
        window.location.href = `mailto:${destEmail}?subject=${subj}&body=${body}`;
      };

      try {
        let resp;
        if (endpoint) {
          if (endpoint.startsWith('http')) {
            // Formspree u otro endpoint HTTP directo de correo
            resp = await fetch(endpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
              body: JSON.stringify(payload)
            });
          } else {
            // Web3Forms Access Key
            resp = await fetch('https://api.web3forms.com/submit', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
              body: JSON.stringify(Object.assign({ access_key: endpoint }, payload))
            });
          }
        } else {
          // Direct email dispatch to gabostiko@gmail.com via FormSubmit AJAX (no mail app required)
          resp = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(destEmail)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
              name,
              email,
              _replyto: email,
              _subject: payload.subject,
              inquiry_type: type,
              target_dates: dates,
              message,
              _template: 'table'
            })
          });
        }

        if (resp && resp.ok) {
          bookingContactForm.reset();
          bfStatusMsg.textContent = isEs
            ? '✓ Solicitud enviada con éxito. Te responderé muy pronto.'
            : '✓ Inquiry sent successfully. I will get back to you soon.';
          bfStatusMsg.classList.remove('hidden');
          showToast(isEs ? 'Solicitud enviada' : 'Inquiry sent');
        } else {
          throw new Error(`HTTP ${resp ? resp.status : 'error'}`);
        }
      } catch (err) {
        bfStatusMsg.textContent = isEs
          ? 'No se pudo enviar automáticamente; abriendo respaldo de correo...'
          : 'Could not send directly; opening email fallback...';
        bfStatusMsg.classList.remove('hidden');
        openMailFallback();
      }

      bfSubmitBtn.disabled = false;
      bfSubmitBtn.innerHTML = origHtml;
    });

    // =========================================================
    // GUARDAR CONTACTO (vCard .vcf) & COMPARTIR ENLACE
    // =========================================================
    document.getElementById('download-vcard-btn').addEventListener('click', () => {
      const fullName = (document.querySelector('[data-editable="brandName"]')?.textContent || 'Gabriel Figueroa').trim();
      const role = (document.querySelector('[data-editable="brandRole"]')?.textContent || 'Senior 3D Lighting & LookDev Artist').trim();
      const email = (document.getElementById('email-text')?.textContent || 'gabostiko@gmail.com').trim();
      const siteUrl = window.location.href.startsWith('http') ? window.location.href.split('#')[0] : 'https://www.artstation.com/gabostiko';

      const vcard = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${fullName}`,
        `N:${fullName.split(' ').slice(1).join(' ')};${fullName.split(' ')[0]};;;`,
        `TITLE:${role}`,
        `EMAIL;TYPE=INTERNET,WORK:${email}`,
        `URL:${siteUrl}`,
        'URL;TYPE=ArtStation:https://www.artstation.com/gabostiko',
        'URL;TYPE=Vimeo:https://vimeo.com/gabostiko',
        'ADR;TYPE=WORK:;;Mexico City;;;MX',
        'END:VCARD'
      ].join('\r\n');

      const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Gabriel_Figueroa_CG_Artist.vcf';
      a.click();
      URL.revokeObjectURL(url);
      showToast(state.lang === 'es' ? 'Contacto vCard (.vcf) descargado' : 'Contact vCard (.vcf) downloaded');
    });

    document.getElementById('share-portfolio-btn').addEventListener('click', async () => {
      const shareUrl = window.location.href.split('#')[0];
      const shareData = {
        title: document.title,
        text: 'Gabriel Figueroa — Senior 3D Lighting & LookDev Portfolio',
        url: shareUrl
      };
      if (navigator.share && shareUrl.startsWith('http')) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {}
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          showToast(state.lang === 'es' ? 'Enlace del portafolio copiado' : 'Portfolio link copied');
        });
      } else {
        showToast(shareUrl);
      }
    });

    // =========================================================
    // RELOJ EN VIVO CDMX (AMERICA/MEXICO_CITY)
    // =========================================================
    const cdmxClockEl = document.getElementById('cdmx-live-clock');
    function updateCdmxClock() {
      if (!cdmxClockEl) return;
      try {
        const now = new Date();
        const timeStr = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/Mexico_City',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }).format(now);
        cdmxClockEl.textContent = `${timeStr} CST`;
      } catch (err) {
        cdmxClockEl.textContent = 'CST';
      }
    }
    updateCdmxClock();
    setInterval(updateCdmxClock, 15000);

    // =========================================================
    // SCROLL-SPY: INDICADOR DE SECCIÓN ACTIVA EN EL HEADER
    // =========================================================
    const spyLinks = Array.from(document.querySelectorAll('#desktop-nav .nav-link'));
    const spySections = spyLinks
      .map(link => ({ link, el: document.querySelector(link.dataset.navTarget) }))
      .filter(item => Boolean(item.el));

    function updateScrollSpy() {
      const scrollPos = window.scrollY + 180;
      const nearBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 60);
      let activeHref = '';

      if (nearBottom && spySections.length) {
        activeHref = spySections[spySections.length - 1].link.dataset.navTarget;
      } else {
        for (const item of spySections) {
          if (item.el.offsetTop <= scrollPos) {
            activeHref = item.link.dataset.navTarget;
          }
        }
      }

      spyLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.navTarget === activeHref);
      });
    }

    window.addEventListener('scroll', updateScrollSpy, { passive: true });
    window.addEventListener('resize', updateScrollSpy, { passive: true });
    updateScrollSpy();

    // =========================================================
    // TIMECODES CLICABLES (SEEK SECUENCIAL CON VIMEO SDK — SIN TRABARSE Y RESPETANDO VOLUMEN)
    // =========================================================
    async function seekReelToSeconds(seconds, label = '', shotId = null, stayInPlace = false) {
      const myToken = ++activeSeekToken;
      // Sincronizar de inmediato el live caption y el capítulo activo
      syncReelShotUI(shotId, seconds);

      // Asegurar que la pestaña del Showreel esté visible
      const wasBreakdownVisible = panelReel.classList.contains('hidden');
      if (wasBreakdownVisible) tabReelBtn.click();

      const rawUrl = (state.reelUrl || '').trim();
      const embedBase = parseVideoEmbedUrl(rawUrl);

      if (embedBase) {
        if (embedBase.includes('player.vimeo.com')) {
          const currentBase = (reelIframe.getAttribute('src') || reelIframe.src || '').split('#')[0].split('?')[0];
          const targetBase = embedBase.split('#')[0].split('?')[0];
          if (!currentBase || currentBase !== targetBase) {
            reelIframe.src = embedBase;
            initVimeoPlayerInstance();
          } else if (!vimeoPlayer && window.Vimeo && window.Vimeo.Player) {
            initVimeoPlayerInstance();
          }

          if (vimeoPlayer) {
            isSeekingReel = true;
            try {
              await vimeoPlayer.ready();
              if (myToken !== activeSeekToken) return;

              // Obtener duración si aún no la tenemos para evitar seek fuera de rango
              if (!vimeoDuration) {
                try {
                  const dur = await vimeoPlayer.getDuration();
                  if (typeof dur === 'number' && dur > 0) vimeoDuration = dur;
                } catch (_) {}
              }

              // Aplicar 50% de volumen SOLO si el usuario aún no ajustó su propio volumen
              await ensureInitialReelVolume50();
              if (myToken !== activeSeekToken) return;

              // Clamping seguro del timecode (evita bloqueo al final del video)
              const safeSec = vimeoDuration > 1
                ? Math.min(Math.max(0, Number(seconds) || 0), Math.max(0, vimeoDuration - 0.5))
                : Math.max(0, Number(seconds) || 0);

              // 1) Seek secuencial primero (espera confirmación de Vimeo)
              await vimeoPlayer.setCurrentTime(safeSec);
              if (myToken !== activeSeekToken) return;

              // 2) Reproducir limpiamente después de que el seek completó
              try {
                await vimeoPlayer.play();
              } catch (playErr) {
                // Si el navegador bloquea autoplay con sonido antes de gesto dentro del iframe, reintentar mudo sin trabarse
                if (myToken === activeSeekToken && playErr && (playErr.name === 'NotAllowedError' || /play/i.test(playErr.message || ''))) {
                  suppressVolTrackUntil = performance.now() + 600;
                  await vimeoPlayer.setMuted(true).catch(() => {});
                  await vimeoPlayer.play().catch(() => {});
                }
              }
              if (myToken === activeSeekToken) {
                isReelPlaying = true;
                autoMuteSiteAudioForVideo();
              }
            } catch (err) {
              console.warn('Vimeo seek warning:', err);
            } finally {
              if (myToken === activeSeekToken) {
                setTimeout(() => { if (myToken === activeSeekToken) isSeekingReel = false; }, 160);
              }
            }
          } else if (reelIframe && reelIframe.contentWindow) {
            // Respaldo sin SDK (offline): seek primero y play 180ms después, respetando 50% inicial
            isSeekingReel = true;
            try {
              if (!userHasChangedReelVol && !vimeoInitialVolumeSet) {
                suppressVolTrackUntil = performance.now() + 700;
                reelIframe.contentWindow.postMessage(JSON.stringify({ method: 'setVolume', value: 0.5 }), '*');
                vimeoInitialVolumeSet = true;
              }
              reelIframe.contentWindow.postMessage(JSON.stringify({ method: 'setCurrentTime', value: Math.max(0, Number(seconds) || 0) }), '*');
              setTimeout(() => {
                if (myToken !== activeSeekToken) return;
                try {
                  reelIframe.contentWindow.postMessage(JSON.stringify({ method: 'play' }), '*');
                } catch (_) {}
                isSeekingReel = false;
              }, 180);
            } catch (_) {
              isSeekingReel = false;
            }
            isReelPlaying = true;
            autoMuteSiteAudioForVideo();
          }
        } else if (embedBase.includes('youtube.com/embed/')) {
          const baseClean = embedBase.split('#')[0];
          const sep = baseClean.includes('?') ? '&' : '?';
          reelIframe.src = `${baseClean}${sep}start=${seconds}&autoplay=1&mute=0`;
          isReelPlaying = true;
          autoMuteSiteAudioForVideo();
        }
      }
      if (!stayInPlace && wasBreakdownVisible) {
        const reelEl = document.getElementById('reel');
        if (reelEl) reelEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      showToast(state.lang === 'es' ? `Saltando a ${label || seconds + 's'}` : `Jumping to ${label || seconds + 's'}`);
    }

    // =========================================================
    // CANDADO NDA (DESBLOQUEO POR CLAVE)
    // =========================================================
    const ndaModal = document.getElementById('nda-modal');
    const ndaUnlockForm = document.getElementById('nda-unlock-form');
    const ndaCodeInput = document.getElementById('nda-code-input');
    const ndaErrorMsg = document.getElementById('nda-error-msg');
    const ndaModalDesc = document.getElementById('nda-modal-desc');

    function openNdaModal(projectId) {
      pendingNdaProjectId = projectId;
      const p = state.projects.find(item => item.id === projectId);
      ndaErrorMsg.classList.add('hidden');
      ndaCodeInput.value = '';
      ndaModalDesc.textContent = state.lang === 'es'
        ? `"${p ? p.title : 'Este proyecto'}" está bajo NDA. Ingresa la clave de acceso para verlo.`
        : `"${p ? p.title : 'This project'}" is under NDA. Enter the access code to unlock.`;
      ndaModal.classList.remove('hidden');
      setTimeout(() => ndaCodeInput.focus(), 20);
    }

    function closeNdaModal() {
      pendingNdaProjectId = null;
      ndaModal.classList.add('hidden');
    }

    document.getElementById('close-nda-modal').addEventListener('click', closeNdaModal);
    document.getElementById('cancel-nda-btn').addEventListener('click', closeNdaModal);
    ndaModal.addEventListener('click', (e) => { if (e.target === ndaModal) closeNdaModal(); });

    ndaUnlockForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const p = state.projects.find(item => item.id === pendingNdaProjectId);
      if (!p) return;
      const expected = (p.ndaCode || 'REEL26').trim();
      if (ndaCodeInput.value.trim() === expected) {
        unlockedNdaIds.add(p.id);
        const unlockedId = p.id;
        closeNdaModal();
        renderProjects();
        openProjectModal(unlockedId, false);
        showToast(state.lang === 'es' ? 'Proyecto NDA desbloqueado' : 'NDA project unlocked');
      } else {
        ndaErrorMsg.textContent = state.lang === 'es' ? 'Clave incorrecta.' : 'Invalid access code.';
        ndaErrorMsg.classList.remove('hidden');
      }
    });

    // =========================================================
    // CHECKBOXES DE VISIBILIDAD (SECCIONES, HERRAMIENTAS, FX)
    // =========================================================
    const visDrawer = document.getElementById('editor-visibility-drawer');
    const toggleVisDrawerBtn = document.getElementById('toggle-vis-drawer-btn');
    const lockEditorExportChk = document.getElementById('lock-editor-export-chk');

    toggleVisDrawerBtn.addEventListener('click', () => {
      visDrawer.classList.toggle('hidden');
    });

    function applyVisibilityState() {
      const vis = Object.assign({}, DEFAULT_STATE.visibility, state.visibility || {});
      const secKeys = ['reel', 'projects', 'experience', 'skills', 'contact', 'studios'];
      secKeys.forEach(k => {
        document.body.classList.toggle(`hide-sec-${k}`, !vis[k]);
      });
      const toolKeys = ['audio', 'tab', 'lang', 'scene', 'clock', 'nda', 'orbit', 'glow', 'grain'];
      toolKeys.forEach(k => {
        document.body.classList.toggle(`hide-tool-${k}`, !vis[k]);
      });
      document.querySelectorAll('.vis-chk').forEach(chk => {
        const key = chk.dataset.visKey;
        if (key in vis) chk.checked = Boolean(vis[key]);
      });
      if (lockEditorExportChk) lockEditorExportChk.checked = Boolean(state.lockEditorOnExport);
    }

    document.querySelectorAll('.vis-chk').forEach(chk => {
      chk.addEventListener('change', () => {
        if (!state.visibility) state.visibility = Object.assign({}, DEFAULT_STATE.visibility);
        state.visibility[chk.dataset.visKey] = chk.checked;
        applyVisibilityState();
        saveState(true);
      });
    });

    if (lockEditorExportChk) {
      lockEditorExportChk.addEventListener('change', () => {
        state.lockEditorOnExport = lockEditorExportChk.checked;
        saveState(true);
      });
    }

    // =========================================================
    // v21: LUT PRESETS, FOCUS MODE, ASPECT RATIO, LOUPE & DEEP LINKS
    // =========================================================
    const lutSelect = document.getElementById('lut-preset-select');
    const focusBackdrop = document.getElementById('showreel-focus-backdrop');
    const focusToggleBtn = document.getElementById('focus-mode-toggle-btn');
    const focusStateLbl = document.getElementById('focus-mode-state-lbl');

    function applyLutPreset() {
      const preset = state.lutPreset || 'neutral';
      if (lutSelect) lutSelect.value = preset;
      const cls = `lut-${preset}`;
      [heroBgVideo, customAvatarImg, modalVisualStage].forEach(el => {
        if (!el) return;
        el.classList.remove('lut-neutral', 'lut-kodak-2383', 'lut-bleach-bypass', 'lut-moonlit-cyan');
        el.classList.add(cls);
      });
    }

    if (lutSelect) {
      lutSelect.addEventListener('change', () => {
        state.lutPreset = lutSelect.value;
        applyLutPreset();
        saveState(true);
        showToast('LUT: ' + lutSelect.options[lutSelect.selectedIndex].text);
      });
    }

    const reelPanelEl = document.getElementById('panel-reel');
    let isPointerInReelBox = false;
    let focusPinnedByMenu = false;
    let focusLeaveTimer = null;

    function toggleFocusMode(forceState = null, fromMenu = false) {
      const next = typeof forceState === 'boolean' ? forceState : !document.body.classList.contains('focus-mode');
      if (fromMenu) focusPinnedByMenu = next;
      else if (!next) focusPinnedByMenu = false;
      document.body.classList.toggle('focus-mode', next);
      if (focusStateLbl) focusStateLbl.textContent = next ? 'ON' : 'OFF';
      syncReelAudioDucking();
    }
    window.toggleFocusMode = toggleFocusMode;

    if (focusToggleBtn) {
      focusToggleBtn.addEventListener('click', () => {
        toggleFocusMode(null, true);
        sceneMenuPopover.classList.add('hidden');
      });
    }
    if (focusBackdrop) focusBackdrop.addEventListener('click', () => toggleFocusMode(false));

    // Activar Focus Mode automáticamente cuando el puntero entra al bounding box del video + captions (#panel-reel)
    // y desactivarlo inmediatamente al sacar el puntero de ese bounding box
    if (reelPanelEl) {
      reelPanelEl.addEventListener('pointerenter', () => {
        clearTimeout(focusLeaveTimer);
        isPointerInReelBox = true;
        if (!isEditMode && !reelPanelEl.classList.contains('hidden')) {
          toggleFocusMode(true);
        }
      });
      reelPanelEl.addEventListener('pointerleave', () => {
        isPointerInReelBox = false;
        clearTimeout(focusLeaveTimer);
        focusLeaveTimer = setTimeout(() => {
          if (!isPointerInReelBox && !focusPinnedByMenu) {
            toggleFocusMode(false);
          }
        }, 70);
      });
    }

    // Respaldo global para salidas rápidas desde el iframe de Vimeo hacia fuera del bounding box de #panel-reel
    window.addEventListener('pointermove', (e) => {
      if (!reelPanelEl || reelPanelEl.classList.contains('hidden')) return;
      if (isEditMode) return;
      const r = reelPanelEl.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (inside) {
        clearTimeout(focusLeaveTimer);
        if (!isPointerInReelBox) {
          isPointerInReelBox = true;
          toggleFocusMode(true);
        }
      } else if (document.body.classList.contains('focus-mode') && !focusPinnedByMenu) {
        isPointerInReelBox = false;
        toggleFocusMode(false);
      }
    }, { passive: true });

    // Salir automáticamente de Focus Mode al navegar a otra sección (distinta de #reel)
    document.addEventListener('click', (e) => {
      if (!document.body.classList.contains('focus-mode')) return;
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (hash && hash !== '#reel') {
        toggleFocusMode(false);
      }
    }, true);

    // Salir automáticamente de Focus Mode si el usuario hace scroll fuera de #reel
    let focusScrollTimer = null;
    window.addEventListener('scroll', () => {
      if (!document.body.classList.contains('focus-mode')) return;
      clearTimeout(focusScrollTimer);
      focusScrollTimer = setTimeout(() => {
        const reelEl = document.getElementById('reel');
        if (!reelEl) return;
        const r = reelEl.getBoundingClientRect();
        const mostlyOutOfView = r.bottom < window.innerHeight * 0.25 || r.top > window.innerHeight * 0.75;
        if (mostlyOutOfView) {
          toggleFocusMode(false);
        }
      }, 120);
    }, { passive: true });

    // Letterbox Aspect Ratio guides inside Project Inspector
    const aspectSelect = document.getElementById('modal-aspect-select');
    const modalLetterbox = document.getElementById('modal-letterbox');
    const lbTop = document.getElementById('letterbox-top');
    const lbBottom = document.getElementById('letterbox-bottom');
    const lbLabel = document.getElementById('letterbox-label');

    function applyAspectGuide() {
      const ratio = aspectSelect ? aspectSelect.value : 'none';
      if (!modalLetterbox) return;
      if (ratio === 'none') {
        modalLetterbox.classList.add('hidden');
        return;
      }
      // 16:9 = 1.777; 2.39 -> ~12.8% bars; 1.85 -> ~2% bars
      const barPct = ratio === '2.39' ? '12.8%' : '2.2%';
      lbTop.style.height = barPct;
      lbBottom.style.height = barPct;
      lbLabel.textContent = ratio === '2.39' ? '2.39:1 SCOPE' : '1.85:1 FLAT';
      modalLetterbox.classList.remove('hidden');
    }
    if (aspectSelect) aspectSelect.addEventListener('change', applyAspectGuide);

    // Pixel HEX & Luminance Loupe on active project frame
    const loupeBtn = document.getElementById('modal-loupe-btn');
    const loupeChip = document.getElementById('pixel-loupe-chip');
    const loupeSwatch = document.getElementById('pixel-loupe-swatch');
    const loupeText = document.getElementById('pixel-loupe-text');
    let loupeActive = false;

    if (loupeBtn) {
      loupeBtn.addEventListener('click', () => {
        loupeActive = !loupeActive;
        loupeBtn.classList.toggle('border-oliveNode', loupeActive);
        loupeBtn.classList.toggle('text-oliveNode', loupeActive);
        if (!loupeActive && loupeChip) loupeChip.style.display = 'none';
      });
    }

    modalVisualStage.addEventListener('mousemove', (e) => {
      if (!loupeActive || !loupeChip) return;
      const img = modalVisualStage.querySelector('img');
      if (!img) return;
      const rect = img.getBoundingClientRect();
      const xRatio = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / rect.width));
      const yRatio = Math.max(0, Math.min(0.999, (e.clientY - rect.top) / rect.height));
      try {
        const c = document.createElement('canvas');
        c.width = 32; c.height = 18;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, 32, 18);
        const px = ctx.getImageData(Math.floor(xRatio * 32), Math.floor(yRatio * 18), 1, 1).data;
        const hex = '#' + [px[0], px[1], px[2]].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
        const luma = Math.round(((0.299 * px[0] + 0.587 * px[1] + 0.114 * px[2]) / 255) * 100);
        loupeSwatch.style.backgroundColor = hex;
        loupeText.textContent = `${hex} · L:${luma}%`;
        loupeChip.style.display = 'inline-flex';
        loupeChip.style.left = `${e.clientX}px`;
        loupeChip.style.top = `${e.clientY}px`;
      } catch (err) {
        loupeChip.style.display = 'none';
      }
    });
    modalVisualStage.addEventListener('mouseleave', () => { if (loupeChip) loupeChip.style.display = 'none'; });

    // Copy Deep Link to current project + open via ?project=<id>
    const copyProjectLinkBtn = document.getElementById('modal-copy-link-btn');
    if (copyProjectLinkBtn) {
      copyProjectLinkBtn.addEventListener('click', () => {
        if (!currentProjectId) return;
        const base = window.location.href.split('?')[0].split('#')[0];
        const deepUrl = `${base}?project=${encodeURIComponent(currentProjectId)}#projects`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(deepUrl).then(() => showToast('Deep link copied'));
        } else {
          showToast(deepUrl);
        }
      });
    }

    const deepProjectId = new URLSearchParams(window.location.search).get('project');
    if (deepProjectId && state.projects.some(p => p.id === deepProjectId)) {
      setTimeout(() => openProjectModal(deepProjectId, false), 220);
    }

    // =========================================================
    // =========================================================
    // v24: MULTI-LAYER POINTER TRACKING (HEAD, EYES & GLASSES)
    // =========================================================
    const avatarHeadAssembly = document.getElementById('avatar-head-assembly');
    const avatarLayerEyes = document.getElementById('avatar-layer-eyes');
    const avatarLayerGlasses = document.getElementById('avatar-layer-glasses');
    const avatarLayerTorso = document.getElementById('avatar-layer-torso');

    let targetPointerX = 0;
    let targetPointerY = 0;
    let smoothHeadX = 0;
    let smoothHeadY = 0;
    let smoothEyeX = 0;
    let smoothEyeY = 0;
    let lastBlinkTime = 0;
    let blinkScaleY = 1;

    window.addEventListener('pointermove', (e) => {
      const rect = avatarCard.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / Math.max(220, window.innerWidth * 0.45);
      const dy = (e.clientY - cy) / Math.max(220, window.innerHeight * 0.45);
      targetPointerX = Math.max(-1, Math.min(1, dx));
      targetPointerY = Math.max(-1, Math.min(1, dy));
    }, { passive: true });

    function animateAvatarGaze(now) {
      if (state.avatar) {
        requestAnimationFrame(animateAvatarGaze);
        return;
      }

      // Eyes lead slightly ahead of head turn for natural gaze
      smoothEyeX += (targetPointerX - smoothEyeX) * 0.18;
      smoothEyeY += (targetPointerY - smoothEyeY) * 0.18;
      smoothHeadX += (targetPointerX - smoothHeadX) * 0.095;
      smoothHeadY += (targetPointerY - smoothHeadY) * 0.095;

      // Subtle organic blink every ~4.5s
      if (now - lastBlinkTime > 4500 && Math.random() < 0.03) {
        lastBlinkTime = now;
      }
      const blinkElapsed = now - lastBlinkTime;
      if (blinkElapsed < 150) {
        const phase = blinkElapsed / 150;
        blinkScaleY = Math.max(0.08, Math.abs(Math.cos(phase * Math.PI)));
      } else {
        blinkScaleY = 1;
      }

      if (avatarHeadAssembly) {
        // Tighter asymmetric clamp to completely seal the neck/collar seam on top-left gaze
        const clampedX = Math.max(-0.32, Math.min(0.75, smoothHeadX));
        const clampedY = Math.max(-0.18, Math.min(0.55, smoothHeadY));
        const rotZ = clampedX * 2.6;
        const rotY = clampedX * 6.5;
        const rotX = -clampedY * 4.2;
        const tx = clampedX * 2.6;
        const ty = clampedY * 1.8 + 4.5; // firmer downward seat into the torso collar
        avatarHeadAssembly.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rotZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
      }

      if (avatarLayerEyes) {
        const eyeTx = (smoothEyeX - smoothHeadX) * 14 + smoothEyeX * 4.5;
        const eyeTy = (smoothEyeY - smoothHeadY) * 9 + smoothEyeY * 3.5;
        avatarLayerEyes.style.transform = `translate3d(${eyeTx.toFixed(2)}px, ${eyeTy.toFixed(2)}px, 0) scaleY(${blinkScaleY.toFixed(2)})`;
      }

      if (avatarLayerGlasses) {
        const glX = (smoothEyeX - smoothHeadX) * 5;
        const glY = (smoothEyeY - smoothHeadY) * 3.5;
        avatarLayerGlasses.style.transform = `translate3d(${glX.toFixed(2)}px, ${glY.toFixed(2)}px, 0)`;
      }

      if (avatarLayerTorso) {
        const tX = smoothHeadX * -2.2;
        const tY = smoothHeadY * -1.4;
        avatarLayerTorso.style.transform = `translate3d(${tX.toFixed(2)}px, ${tY.toFixed(2)}px, 0)`;
      }

      requestAnimationFrame(animateAvatarGaze);
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      requestAnimationFrame(animateAvatarGaze);
    }

    try {
      applySiteAudioConfig();
      applyTransitionModeUI();
      applyAllState();
      applyLutPreset();
    } catch (err) {
      console.warn('Init warning:', err);
    }
    const initGrid = document.getElementById('projects-grid');
    if (initGrid && initGrid.children.length === 0 && typeof renderProjects === 'function') {
      document.querySelectorAll('#project-filters .filter-btn').forEach(b => {
        const isAll = (b.dataset.filter || '').toLowerCase() === 'all';
        b.classList.toggle('bg-oliveNode', isAll);
        b.classList.toggle('text-ink', isAll);
        b.classList.toggle('border-oliveNode', isAll);
        b.classList.toggle('bg-charcoal', !isAll);
        b.classList.toggle('text-sageMuted', !isAll);
      });
      renderProjects('all');
    }
    ['reel', 'projects', 'experience', 'skills', 'contact'].forEach(id => {
      const sec = document.getElementById(id);
      if (sec) sec.classList.add('visible');
    });
    if (typeof renderExperience === 'function') renderExperience();
    if (typeof renderSkills === 'function') renderSkills();
    if (typeof renderLanguages === 'function') renderLanguages();
    if (typeof renderSoftwareGroups === 'function') renderSoftwareGroups();
    if (typeof window.refreshCoverSlideshow === 'function') window.refreshCoverSlideshow();
    if (typeof window.observeAllMediaTransitions === 'function') {
      window.observeAllMediaTransitions(document);
      setTimeout(() => triggerVisibleMediaTransitions(true), 120);
    }
