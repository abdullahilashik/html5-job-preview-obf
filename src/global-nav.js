/* ═══════════════════════════════════════════════════════════════
   HireFlow — Global Navigation
   Injected automatically into every page.
   ═══════════════════════════════════════════════════════════════ */
(function() {
  if (document.getElementById('hf-global-nav')) return;

  var currentPage = window.location.pathname.split('/').pop() || 'index.html';

  /* ── Data ── */
  var homeVariants = [
    { label:'Home v1 — Original', href:'index.html' },
    { label:'Home v2 — Dark Alt', href:'home-1.html' },
    { label:'Home v3 — SaaS',     href:'home-2.html' },
    { label:'Home v4 — Vibrant',  href:'home-3.html' },
    { label:'Home v5 — Warm',     href:'home-4.html' },
  ];

  var megaGroups = [
    {
      title:'Jobs & Applications',
      items:[
        { label:'Find Jobs',         href:'jobs.html' },
        { label:'Job Detail',        href:'job-detail.html' },
        { label:'Post a Job',        href:'post-job.html' },
        { label:'Job Application',   href:'application.html' },
        { label:'Categories',        href:'categories.html' },
      ]
    },
    {
      title:'Companies & Talent',
      items:[
        { label:'Companies',         href:'companies.html' },
        { label:'Company Detail',    href:'company-detail.html' },
        { label:'Candidates',        href:'candidates.html' },
        { label:'Contracts',         href:'contracts.html' },
        { label:'Contract Detail',   href:'contract-detail.html' },
      ]
    },
    {
      title:'Account & Dashboard',
      items:[
        { label:'My Account',                href:'account.html' },
        // { label:'Candidate Dashboard',       href:'candidate-dashboard.html' },
        // { label:'Employer Dashboard',        href:'employer-dashboard.html' },
        { label:'Messages',                  href:'messages.html' },
        { label:'Saved Jobs',                href:'account-saved-jobs.html' },
        { label:'Job Alerts',                href:'account-job-alert.html' },
        { label:'Resume',                    href:'account-resume.html' },
        { label:'Interviews',                href:'account-interviews.html' },
        { label:'Inbox',                     href:'account-inbox.html' },
        { label:'Applications',              href:'account-application.html' },
        { label:'History',                   href:'account-history.html' },
        { label:'Activities',                href:'account-activities.html' },
        { label:'Gigs',                      href:'account-gigs.html' },
      ]
    },
    {
      title:'Content & Legal',
      items:[
        { label:'About Us',          href:'about.html' },
        { label:'Contact',           href:'contact.html' },
        { label:'FAQ',               href:'faq.html' },
        { label:'Pricing',           href:'pricing.html' },
        { label:'Blog',              href:'blog.html' },
        { label:'Blog Post',         href:'blog-post.html' },
        { label:'Login',             href:'login.html' },
        { label:'Sign Up',           href:'signup.html' },
        { label:'Forgot Password',   href:'forgot-password.html' },
        { label:'Privacy Policy',    href:'privacy.html' },
        { label:'Terms of Service',  href:'terms.html' },
        { label:'Sitemap',           href:'sitemap.html' },
      ]
    },
    {
      title:'Components',
      items:[
        { label:'Tables & Lists',    href:'component-table.html' },
        { label:'Cards',             href:'component-card.html' },
        { label:'Modals',   href:'component-modal.html' },
        { label:'Buttons',  href:'component-buttons.html' },
      ]
    },
    {
      title:'Error & Utility',
      items:[
        { label:'403 Forbidden',     href:'403.html' },
        { label:'404 Not Found',     href:'404.html' },
        { label:'500 Server Error',  href:'500.html' },
        { label:'Maintenance',       href:'maintenance.html' },
        { label:'Coming Soon',       href:'coming-soon.html' },
      ]
    },
  ];

  var isActive = function(href) { return currentPage === href ? 'hf-nav-active' : ''; };

  /* ── Build DOM ── */
  var nav = document.createElement('nav');
  nav.id = 'hf-global-nav';
  nav.style.cssText = 'position:fixed;top:0;inset-inline:0;z-index:999;transition:all 0.3s;';

  var style = document.createElement('style');
  style.textContent = [
    '#hf-global-nav { background:rgba(255,255,255,0.85);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-bottom:1px solid rgba(226,232,240,0.6); }',
    '#hf-global-nav.hf-scrolled { background:rgba(255,255,255,0.96);border-bottom-color:#e2e8f0;box-shadow:0 1px 6px rgba(0,0,0,0.04); }',
    '#hf-global-nav .hf-container { max-width:1280px;margin:0 auto;padding:0 1.5rem; }',
    '@media(min-width:1024px){ #hf-global-nav .hf-container { padding:0 2.5rem; } }',
    '#hf-global-nav .hf-inner { display:flex;align-items:center;justify-content:space-between;height:4.25rem; }',
    '#hf-global-nav .hf-logo { display:flex;align-items:center;gap:0.625rem;text-decoration:none; }',
    '#hf-global-nav .hf-logo-box { width:2.125rem;height:2.125rem;border-radius:0.625rem;background:linear-gradient(135deg,#4f46e5,#7c3aed);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:0.8125rem; }',
    '#hf-global-nav .hf-logo-text { font-size:1.125rem;font-weight:800;color:#0f172a;letter-spacing:-0.025em; }',
    '#hf-global-nav .hf-logo-text span { color:#818cf8; }',
    '#hf-global-nav .hf-nav-links { display:flex;align-items:center;gap:0; }',
    '#hf-global-nav .hf-nav-link { display:flex;align-items:center;gap:0.375rem;padding:0.5rem 1rem;font-size:0.875rem;font-weight:500;color:#475569;text-decoration:none;border-radius:0.5rem;transition:all 0.15s;cursor:pointer;background:none;border:none;font-family:inherit;position:relative; }',
    '#hf-global-nav .hf-nav-link:hover { color:#4f46e5;background:#f1f5f9; }',
    '#hf-global-nav .hf-nav-link i.arrow { font-size:0.5625rem;transition:transform 0.2s; }',
    '#hf-global-nav .hf-nav-link.open i.arrow { transform:rotate(180deg); }',
    '#hf-global-nav .hf-nav-active { color:#4f46e5; }',
    '#hf-global-nav .hf-right { display:flex;align-items:center;gap:0.75rem; }',
    '#hf-global-nav .hf-signin { font-size:0.875rem;font-weight:500;color:#475569;text-decoration:none;transition:color 0.15s; }',
    '#hf-global-nav .hf-signin:hover { color:#4f46e5; }',
    '#hf-global-nav .hf-post-btn { display:inline-flex;align-items:center;gap:0.5rem;padding:0.5rem 1.25rem;border-radius:0.75rem;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;font-weight:600;font-size:0.8125rem;text-decoration:none;transition:all 0.2s; }',
    '#hf-global-nav .hf-post-btn:hover { transform:translateY(-1px);box-shadow:0 8px 20px -6px rgba(79,70,229,0.3); }',
    '#hf-global-nav .hf-user-btn { width:2.25rem;height:2.25rem;border-radius:0.625rem;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;cursor:pointer;background:#fff;color:#64748b;font-size:0.875rem;transition:all 0.15s;position:relative; }',
    '#hf-global-nav .hf-user-btn:hover { border-color:#c7d2fe;color:#4f46e5; }',
    '#hf-global-nav .hf-hamburger { display:none;width:2.5rem;height:2.5rem;align-items:center;justify-content:center;border-radius:0.625rem;border:1px solid #e2e8f0;background:transparent;cursor:pointer;color:#64748b; }',
    '@media(max-width:1023px){ #hf-global-nav .hf-nav-links { display:none; } #hf-global-nav .hf-hamburger { display:flex; } #hf-global-nav .hf-signin { display:none; } }',

    /* Dropdowns */
    '.hf-dropdown { position:absolute;top:calc(100% + 6px);left:0;min-width:15rem;padding:0.375rem;background:#fff;border:1px solid #e2e8f0;border-radius:0.75rem;box-shadow:0 20px 48px -12px rgba(0,0,0,0.1);opacity:0;visibility:hidden;transform:translateY(-3px);transition:all 0.1s ease;z-index:1000; }',
    '.hf-dropdown.open { opacity:1;visibility:visible;transform:translateY(0); }',
    '.hf-dropdown a { display:flex;align-items:center;padding:0.5rem 0.75rem;font-size:0.8125rem;font-weight:500;color:#334155;text-decoration:none;border-radius:0.5rem;transition:all 0.12s;white-space:nowrap; }',
    '.hf-dropdown a:hover { background:#f1f5f9;color:#4f46e5; }',

    /* Mega menu */
'.hf-mega { position:absolute;top:calc(100% + 6px);left:50%;transform:translateX(-50%) translateY(-3px);background:#fff;border:1px solid #e2e8f0;border-radius:1rem;box-shadow:0 24px 56px -16px rgba(0,0,0,0.12);opacity:0;visibility:hidden;transition:all 0.1s ease;z-index:1000;min-width:56rem;max-width:calc(100vw - 4rem); }',
'.hf-mega.open { opacity:1;visibility:visible;transform:translateX(-50%) translateY(0); }',
    '.hf-mega-inner { padding:1.125rem 0.875rem 0.5rem; }',
    '.hf-mega-grid { display:grid;grid-template-columns:repeat(5,1fr);gap:0;align-items:start; }',
    '@media(max-width:1100px){ .hf-mega { min-width:40rem; } .hf-mega-grid { grid-template-columns:repeat(3,1fr); } .hf-mega-group:nth-child(n+4) { border-right:none; } }',
    '@media(max-width:768px){ .hf-mega { min-width:auto; } .hf-mega-grid { grid-template-columns:repeat(2,1fr); } }',
    '.hf-mega-group { padding:0 0.75rem 0.75rem; }',
    '.hf-mega-group:not(:last-child) { border-right:1px solid #f1f5f9; }',
    '.hf-mega-group h4 { font-size:0.625rem;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.08em;margin:0 -0.75rem 0.5rem;padding:0.375rem 0.75rem 0.5rem;border-bottom:1px solid #f1f5f9;display:flex;align-items:center;gap:0.375rem; }',
    '.hf-mega-group a { display:flex;align-items:center;gap:0.5rem;padding:0.4375rem 0.5rem;font-size:0.8125rem;font-weight:500;color:#475569;text-decoration:none;border-radius:0.5rem;transition:all 0.15s;line-height:1.35; }',
    '.hf-mega-group a:hover { background:#f8fafc;color:#4f46e5;padding-left:0.75rem; }',
    '.hf-mega-group a.hf-nav-active { color:#4f46e5;font-weight:600; }',

    /* Mega featured footer */
    '.hf-mega-footer { display:flex;align-items:center;justify-content:space-between;padding:0.75rem 1rem 0;margin-top:0.375rem;border-top:1px solid #f1f5f9; }',
    '.hf-mega-footer span { font-size:0.75rem;color:#94a3b8; }',
    '.hf-mega-footer a { font-size:0.75rem;font-weight:600;color:#4f46e5;text-decoration:none;display:flex;align-items:center;gap:0.375rem;transition:color 0.15s; }',
    '.hf-mega-footer a:hover { color:#4338ca; }',

    /* User dropdown */
    '.hf-user-dropdown { position:absolute;top:calc(100% + 6px);right:0;min-width:15rem;padding:0.375rem;background:#fff;border:1px solid #e2e8f0;border-radius:0.75rem;box-shadow:0 20px 48px -12px rgba(0,0,0,0.1);opacity:0;visibility:hidden;transform:translateY(-3px);transition:all 0.1s ease;z-index:1000; }',
    '.hf-user-dropdown.open { opacity:1;visibility:visible;transform:translateY(0); }',
    '.hf-user-dropdown a { display:flex;align-items:center;gap:0.5rem;padding:0.5rem 0.75rem;font-size:0.8125rem;font-weight:500;color:#334155;text-decoration:none;border-radius:0.5rem;transition:all 0.12s; }',
    '.hf-user-dropdown a:hover { background:#f1f5f9;color:#4f46e5; }',
    '.hf-user-dropdown .hf-ud-header { padding:0.5rem 0.75rem 0.375rem;border-bottom:1px solid #f1f5f9;margin-bottom:0.25rem; }',
    '.hf-user-dropdown .hf-ud-header strong { display:block;font-size:0.8125rem;color:#0f172a; }',
    '.hf-user-dropdown .hf-ud-header span { font-size:0.6875rem;color:#94a3b8; }',
    '.hf-user-dropdown .hf-ud-divider { height:1px;background:#f1f5f9;margin:0.25rem 0; }',
  ].join('');
  document.head.appendChild(style);

  /* ── Nav inner ── */
  var container = document.createElement('div');
  container.className = 'hf-container';
  var inner = document.createElement('div');
  inner.className = 'hf-inner';

  /* Logo */
  var logo = document.createElement('a');
  logo.href = 'index.html';
  logo.className = 'hf-logo';
  logo.innerHTML = '<div class="hf-logo-box">H</div><span class="hf-logo-text">Hire<span>Flow</span></span>';
  inner.appendChild(logo);

  /* Center links */
  var links = document.createElement('div');
  links.className = 'hf-nav-links';

  /* Home dropdown trigger */
  var homeTrigger = document.createElement('button');
  homeTrigger.className = 'hf-nav-link';
  homeTrigger.innerHTML = 'Home <i class="fas fa-chevron-down arrow"></i>';
  homeTrigger.addEventListener('click', function(e) { e.stopPropagation(); toggleDropdown(homeDD); });
  links.appendChild(homeTrigger);

  var homeDD = document.createElement('div');
  homeDD.className = 'hf-dropdown';
  var homeHeader = document.createElement('div');
  homeHeader.style.cssText = 'padding:0.5rem 0.75rem 0.375rem;font-size:0.625rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.06em;border-bottom:1px solid #f1f5f9;margin-bottom:0.25rem;';
  homeHeader.textContent = 'Home Variations';
  homeDD.appendChild(homeHeader);
  homeVariants.forEach(function(v) {
    var a = document.createElement('a');
    a.href = v.href;
    a.textContent = v.label;
    a.className = isActive(v.href);
    homeDD.appendChild(a);
  });
  homeTrigger.appendChild(homeDD);

  /* Pages mega menu trigger */
  var pagesTrigger = document.createElement('button');
  pagesTrigger.className = 'hf-nav-link';
  pagesTrigger.innerHTML = 'Pages <i class="fas fa-chevron-down arrow"></i>';
  pagesTrigger.addEventListener('click', function(e) { e.stopPropagation(); toggleMega(mega); });
  links.appendChild(pagesTrigger);

  var mega = document.createElement('div');
  mega.className = 'hf-mega';
  var megaInner = document.createElement('div');
  megaInner.className = 'hf-mega-inner';
  var megaGrid = document.createElement('div');
  megaGrid.className = 'hf-mega-grid';
  megaGroups.forEach(function(g) {
    var col = document.createElement('div');
    col.className = 'hf-mega-group';
    var h4 = document.createElement('h4');
    h4.textContent = g.title;
    col.appendChild(h4);
    g.items.forEach(function(item) {
      var a = document.createElement('a');
      a.href = item.href;
      a.className = isActive(item.href);
      a.textContent = item.label;
      col.appendChild(a);
    });
    megaGrid.appendChild(col);
  });
  megaInner.appendChild(megaGrid);
  var megaFooter = document.createElement('div');
  megaFooter.className = 'hf-mega-footer';
  megaFooter.innerHTML = '<span>All 45+ pages across the platform + component library</span><a href="index.html">Browse all pages <i class="fas fa-arrow-right" style="font-size:0.625rem;"></i></a>';
  megaInner.appendChild(megaFooter);
  mega.appendChild(megaInner);
  pagesTrigger.appendChild(mega);

  /* Direct links */
  [{label:'Jobs',href:'jobs.html'},{label:'Companies',href:'companies.html'},{label:'Contact',href:'contact.html'}].forEach(function(link) {
    var a = document.createElement('a');
    a.href = link.href;
    a.className = 'hf-nav-link' + (isActive(link.href) ? ' hf-nav-active' : '');
    a.textContent = link.label;
    links.appendChild(a);
  });

  inner.appendChild(links);

  /* Right side */
  var right = document.createElement('div');
  right.className = 'hf-right';

  var signIn = document.createElement('a');
  signIn.href = 'login.html';
  signIn.className = 'hf-signin';
  signIn.textContent = 'Sign In';
  right.appendChild(signIn);

  var postBtn = document.createElement('a');
  postBtn.href = 'post-job.html';
  postBtn.className = 'hf-post-btn';
  postBtn.innerHTML = 'Post a Job';
  right.appendChild(postBtn);

  /* User icon */
  var userWrap = document.createElement('div');
  userWrap.style.position = 'relative';
  var userBtn = document.createElement('button');
  userBtn.className = 'hf-user-btn';
  userBtn.innerHTML = '<i class="fas fa-user"></i>';
  userBtn.addEventListener('click', function(e) { e.stopPropagation(); toggleUserDD(userDD); });
  userWrap.appendChild(userBtn);

  var userDD = document.createElement('div');
  userDD.className = 'hf-user-dropdown';
  userDD.innerHTML = [
    '<div class="hf-ud-header"><strong>John Doe</strong><span>john@example.com</span></div>',
    '<a href="account.html"><i class="fas fa-user" style="width:1rem;text-align:center;"></i> My Account</a>',
    '<a href="account-saved-jobs.html"><i class="fas fa-bookmark" style="width:1rem;text-align:center;"></i> Saved Jobs</a>',
    '<a href="account-inbox.html"><i class="fas fa-envelope" style="width:1rem;text-align:center;"></i> Inbox</a>',
    '<a href="account-settings.html"><i class="fas fa-cog" style="width:1rem;text-align:center;"></i> Settings</a>',
    '<div class="hf-ud-divider"></div>',
    '<a href="candidate-dashboard.html"><i class="fas fa-columns" style="width:1rem;text-align:center;"></i> Candidate Dashboard</a>',
    '<a href="employer-dashboard.html"><i class="fas fa-building" style="width:1rem;text-align:center;"></i> Employer Dashboard</a>',
    '<div class="hf-ud-divider"></div>',
    '<a href="login.html" style="color:#e11d48;"><i class="fas fa-sign-out-alt" style="width:1rem;text-align:center;"></i> Sign Out</a>',
  ].join('');
  userWrap.appendChild(userDD);
  right.appendChild(userWrap);

  /* Mobile hamburger */
  var hamburger = document.createElement('button');
  hamburger.className = 'hf-hamburger';
  hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  hamburger.addEventListener('click', function() { toggleMobile(); });
  right.appendChild(hamburger);

  inner.appendChild(right);
  container.appendChild(inner);
  nav.appendChild(container);
  document.body.insertBefore(nav, document.body.firstChild);

  /* ── Mobile nav (hidden panel) ── */
  var mobilePanel = document.createElement('div');
  mobilePanel.id = 'hf-mobile-panel';
  mobilePanel.style.cssText = [
    'display:none;position:fixed;top:4.25rem;left:0;right:0;bottom:0;z-index:998;',
    'background:#fff;overflow-y:auto;padding:1.5rem;border-top:1px solid #f1f5f9;',
  ].join('');
  mobilePanel.style.display = 'none';

  var mobInner = document.createElement('div');
  mobInner.style.cssText = 'display:flex;flex-direction:column;gap:1.25rem;';

  /* Home section */
  var mobHome = document.createElement('div');
  mobHome.innerHTML = '<h4 style="font-size:0.6875rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:0.5rem;">Home</h4>';
  homeVariants.forEach(function(v) {
    var a = document.createElement('a');
    a.href = v.href;
    a.textContent = v.label;
    a.style.cssText = 'display:block;padding:0.375rem 0;font-size:0.875rem;font-weight:500;color:#475569;text-decoration:none;';
    mobHome.appendChild(a);
  });
  mobInner.appendChild(mobHome);

  /* Direct links */
  [{label:'Find Jobs',href:'jobs.html'},{label:'Companies',href:'companies.html'},{label:'Contact',href:'contact.html'}].forEach(function(link) {
    var a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.label;
    a.style.cssText = 'display:block;padding:0.5rem 0;font-size:0.875rem;font-weight:500;color:#475569;text-decoration:none;border-bottom:1px solid #f1f5f9;';
    mobInner.appendChild(a);
  });

  /* Mega groups for mobile */
  megaGroups.forEach(function(g) {
    var col = document.createElement('div');
    var h4 = document.createElement('h4');
    h4.style.cssText = 'font-size:0.6875rem;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:0.375rem;margin-top:0.5rem;display:flex;align-items:center;gap:0.375rem;';
    h4.textContent = g.title;
    col.appendChild(h4);
    g.items.forEach(function(item) {
      var a = document.createElement('a');
      a.href = item.href;
      a.textContent = item.label;
      a.style.cssText = 'display:block;padding:0.375rem 0;font-size:0.8125rem;font-weight:500;color:#475569;text-decoration:none;';
      col.appendChild(a);
    });
    mobInner.appendChild(col);
  });

  /* Sign In / Post a Job for mobile */
  var mobActions = document.createElement('div');
  mobActions.style.cssText = 'display:flex;flex-direction:column;gap:0.75rem;margin-top:0.5rem;';
  mobActions.innerHTML = [
    '<a href="login.html" style="display:block;text-align:center;padding:0.75rem;border-radius:0.75rem;border:1px solid #e2e8f0;font-size:0.875rem;font-weight:600;color:#475569;text-decoration:none;">Sign In</a>',
    '<a href="post-job.html" class="hf-post-btn" style="justify-content:center;">Post a Job</a>',
  ].join('');
  mobInner.appendChild(mobActions);

  mobilePanel.appendChild(mobInner);
  document.body.appendChild(mobilePanel);

  /* ── Helpers ── */
  var activeDD = null;
  var activeMega = null;
  var activeUserDD = null;
  var hoverTimer = null;

  function closeAll() {
    if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
    if (activeDD) { activeDD.classList.remove('open'); activeDD.closest('.hf-nav-link') && activeDD.closest('.hf-nav-link').classList.remove('open'); activeDD = null; }
    if (activeMega) { activeMega.classList.remove('open'); activeMega.closest('.hf-nav-link') && activeMega.closest('.hf-nav-link').classList.remove('open'); activeMega = null; }
    if (activeUserDD) { activeUserDD.classList.remove('open'); activeUserDD = null; }
  }

  function toggleDropdown(dd) {
    closeAll();
    if (activeDD === dd) { activeDD.classList.remove('open'); activeDD.closest('.hf-nav-link').classList.remove('open'); activeDD = null; return; }
    dd.classList.add('open');
    dd.closest('.hf-nav-link').classList.add('open');
    activeDD = dd;
  }

  function toggleMega(m) {
    closeAll();
    if (activeMega === m) { activeMega.classList.remove('open'); activeMega.closest('.hf-nav-link').classList.remove('open'); activeMega = null; return; }
    m.classList.add('open');
    m.closest('.hf-nav-link').classList.add('open');
    activeMega = m;
  }

  function toggleUserDD(dd) {
    closeAll();
    if (activeUserDD === dd) { dd.classList.remove('open'); activeUserDD = null; return; }
    dd.classList.add('open');
    activeUserDD = dd;
  }

  document.addEventListener('click', function(e) { if (!e.target.closest('#hf-global-nav')) closeAll(); });
  document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeAll(); });

  var mobileOpen = false;
  function toggleMobile() {
    mobileOpen = !mobileOpen;
    mobilePanel.style.display = mobileOpen ? 'block' : 'none';
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
  }

  /* ── Scroll effect ── */
  var ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        if (window.scrollY > 40) nav.classList.add('hf-scrolled');
        else nav.classList.remove('hf-scrolled');
        ticking = false;
      });
      ticking = true;
    }
  });

  /* ── Hover support (desktop) ── */
  if (window.innerWidth > 1023) {
    function clearHoverTimer() { if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; } }
    function delayClose(fn) { clearHoverTimer(); hoverTimer = setTimeout(fn, 80); }

    homeTrigger.addEventListener('mouseenter', function() { clearHoverTimer(); toggleDropdown(homeDD); });
    homeTrigger.addEventListener('mouseleave', function() { delayClose(function() { if (activeDD) { activeDD.classList.remove('open'); activeDD.closest('.hf-nav-link').classList.remove('open'); activeDD = null; } }); });
    homeDD.addEventListener('mouseenter', function() { clearHoverTimer(); });
    homeDD.addEventListener('mouseleave', function() { delayClose(function() { if (activeDD) { activeDD.classList.remove('open'); activeDD.closest('.hf-nav-link').classList.remove('open'); activeDD = null; } }); });

    pagesTrigger.addEventListener('mouseenter', function() { clearHoverTimer(); toggleMega(mega); });
    pagesTrigger.addEventListener('mouseleave', function() { delayClose(function() { if (activeMega) { activeMega.classList.remove('open'); activeMega.closest('.hf-nav-link').classList.remove('open'); activeMega = null; } }); });
    mega.addEventListener('mouseenter', function() { clearHoverTimer(); });
    mega.addEventListener('mouseleave', function() { delayClose(function() { if (activeMega) { activeMega.classList.remove('open'); activeMega.closest('.hf-nav-link').classList.remove('open'); activeMega = null; } }); });

    userWrap.addEventListener('mouseenter', function() { clearHoverTimer(); toggleUserDD(userDD); });
    userWrap.addEventListener('mouseleave', function() { delayClose(function() { if (activeUserDD) { activeUserDD.classList.remove('open'); activeUserDD = null; } }); });
  }

})();
