/* JATHIN_OS interactive desktop */
(() => {
  const $ = (s, c=document) => c.querySelector(s);
  const $$ = (s, c=document) => Array.from(c.querySelectorAll(s));
  const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- DATA ---------- */
  const PROJECTS = [
    {name:'Vault — Provable Document Access Control', year:'2026', cat:'web', stack:['TypeScript','Next.js','Supabase RLS'], desc:'Per-email document grants, server-side authorization on every request, tamper-evident audit chain (including refusals), and instant revocation.', live:'https://vault-ruddy-two.vercel.app', github:'https://github.com/Jathin-24/Vault'},
    {name:'Aasha Saathi — Voice Healthcare for Elderly', year:'2026', cat:'ai', stack:['Flutter','Dart','Gnani STT/TTS','Gemini/Groq'], desc:'Voice-first healthcare assistant with 10 Indian languages, AI fallback chain, YouTube bhajans, and a full demo mode without API keys.', live:'https://aasha-saathi.vercel.app', github:'https://github.com/Jathin-24/Aasha_Saathi_Final'},
    {name:'LearnPath — AI Learning Path Recommender', year:'2026', cat:'ai', stack:['Python','TypeScript','Vercel'], desc:'Generates personalized learning paths with milestones, timelines, and curated resources based on goals and current skills. Built for HCLTech AMPLIFIED.', live:'https://learnpath-red.vercel.app', github:'https://github.com/Jathin-24/LearnPath'},
    {name:'AdmitGraph — AI Study-Abroad Planner', year:'2026', cat:'ai', stack:['FastAPI','SerpApi','OpenRouter','Groq','Redis','Docker'], desc:'Evidence-linked program discovery, AI fit scoring/risk analysis, roadmaps, multi-LLM failover, caching, SMTP outbox, scheduler, JWT auth.', live:'https://frontend-ffcjyduho-rangammas-projects.vercel.app', github:'https://github.com/Jathin-24/AdmitGraph_Production_Blueprint'},
    {name:'Retail Sales & Inventory Copilot', year:'2026', cat:'ai', stack:['Python','Gemini LLM','MCP'], desc:'Manager-first retail decision support with natural-language queries, deterministic analytics, proactive alerts, and MCP extensibility.', github:'https://github.com/Jathin-24/retail-sales-inventory-copilot'},
    {name:'Codebase Summarizer', year:'2025', cat:'ai', stack:['Python','Gemini API'], desc:'Summarizes unfamiliar codebases into human-readable structure/function/dependency explanations for faster onboarding.', github:'https://github.com/Jathin-24/codebase_summarizer'},
    {name:'CD Path — QR Event Booking PWA', year:'2026', cat:'web', stack:['Next.js','Supabase','QR','Vercel','PWA'], desc:'College-fest food token booking with user app, admin panel, real-time scanner, Gmail/WhatsApp confirmations. Zero downtime on event day.', github:'https://github.com/Jathin-24/CD-Path'},
    {name:'Visual Web Automation Builder', year:'2026', cat:'web', stack:['Python','Selenium','React'], desc:'Drag-and-drop browser automation that exports runnable Python/Selenium scripts. Built for non-technical users.', github:'https://github.com/Jathin-24/Visual-Web-Automation'},
    {name:'EduVault — Academic File Sharing', year:'2026', cat:'web', stack:['React','Supabase','RLS','Netlify'], desc:'Role-based academic file platform with auth, realtime, edge functions, search, and download tracking. Won 1st place at college hackathon.', github:'https://github.com/Jathin-24/EduVault'},
    {name:'Odyssey — 3D Web Experience', year:'2026', cat:'web', stack:['Three.js','JavaScript','HTML/CSS'], desc:'Interactive 3D travel journey with animated models, camera controls, and immersive visuals.', live:'https://odyssey-hazel-beta.vercel.app/', github:'https://github.com/Jathin-24/Odyssey'},
    {name:'AI Blog Generator', year:'2026', cat:'ai', stack:['Python','LLaMA-2','Ollama'], desc:'Local LLM blog pipeline with prompt templates constrained to valid JSON for reliable downstream parsing.', github:'https://github.com/Jathin-24/AI_Blog_Generator'},
    {name:'SmartDo Native', year:'2025', cat:'mobile', stack:['React Native','Expo','TypeScript'], desc:'Smart task manager mobile app. Android APK built via GitHub Actions (Expo prebuild + Gradle) and published to Releases.', github:'https://github.com/Jathin-24/smartdo-native', apk:'https://github.com/Jathin-24/smartdo-native/releases/tag/v1.0.0'},
    {name:'Luggage Tracker App', year:'2025', cat:'mobile', stack:['React Native','Expo','TypeScript'], desc:'Mobile luggage tracking app. Android APK built via GitHub Actions and published to Releases.', github:'https://github.com/Jathin-24/Luggage-Tracker-App', apk:'https://github.com/Jathin-24/Luggage-Tracker-App/releases/tag/v1.0.0'},
    {name:'HackMate — Hackathon Team Finder', year:'2026', cat:'mobile', stack:['Flutter','Dart'], desc:'Mobile app to find hackathon teammates by skills/interests/goals. Native Android CI workflow configured.', github:'https://github.com/Jathin-24/HackMate_Final'},
    {name:'Hisaabbol Backend', year:'2026', cat:'backend', stack:['Node.js','Docker','Render'], desc:'Containerized expense/accounting backend deployed as a separate Render service.', live:'https://hisaabbol-backend.onrender.com', github:'https://github.com/Jathin-24/hisaabbol'},
    {name:'CancerNet — Cancer Detection (DL)', year:'2025', cat:'ai', stack:['TensorFlow','Keras','CNN'], desc:'CNN-based cancer classification on medical imaging with augmentation and full evaluation metrics.', github:'https://github.com/Jathin-24/CancerNet'},
    {name:'Customer Churn Prediction', year:'2025', cat:'ai', stack:['Python','scikit-learn','XGBoost'], desc:'End-to-end churn ML workflow: EDA, feature engineering, model training/evaluation, business-facing predictions.', github:'https://github.com/Jathin-24/customer-churn-prediction-system'},
    {name:'Traffic Accident Severity Prediction', year:'2025', cat:'ai', stack:['Python','scikit-learn'], desc:'Predicts accident severity from weather, road, time, and vehicle/driver features.', github:'https://github.com/Jathin-24/Traffic_Accident_Severity_Prediction_System'},
    {name:'Employee Attrition Prediction', year:'2025', cat:'ai', stack:['Python','scikit-learn'], desc:'HR attrition prediction using satisfaction, tenure, compensation, and performance signals.', github:'https://github.com/Jathin-24/Employee_Attrition_Prediction'}
  ];

  /* ---------- BOOT ---------- */
  const boot = $('#boot');
  const desktop = $('#desktop');
  const bootLines = $$('.boot-line');
  const bootBar = $('#boot-bar');
  function decryptLogo(){
    const el = document.getElementById('boot-logo-text');
    if(!el || REDUCE_MOTION) return;
    const target = el.dataset.text || el.textContent || 'JATHIN_OS';
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*<>/\\_';
    const total = target.length;
    const start = performance.now();
    const dur = 1200;
    function step(){
      const t = Math.max(0, Math.min(1, (performance.now() - start) / dur));
      const resolved = Math.floor(t * total);
      let out = '';
      for(let i=0;i<total;i++){
        out += i < resolved ? target[i] : glyphs[(Math.random()*glyphs.length)|0];
      }
      el.textContent = out;
      if(t < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
    setTimeout(()=>{ el.textContent = target; }, dur + 150);
  }
  function runMemCheck(){
    const el = document.getElementById('boot-mem');
    if(!el) return;
    const target = 16384;
    if(REDUCE_MOTION){ el.textContent = target.toLocaleString('en-US'); return; }
    const start = performance.now();
    const dur = 950;
    function step(){
      const t = Math.max(0, Math.min(1, (performance.now() - start) / dur));
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * ease));
      if(t < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('en-US');
    }
    requestAnimationFrame(step);
    setTimeout(()=>{ el.textContent = target.toLocaleString('en-US'); }, dur + 150);
  }
  function runBoot() {
    const status = document.getElementById('boot-status');
    const pct = document.getElementById('boot-percent');
    const msgs = ['INITIALIZING...','LOADING MODULES...','CONNECTING SERVICES...','PREPARING DESKTOP...','READY.'];
    decryptLogo();
    setTimeout(runMemCheck, 650);
    bootLines.forEach((line, i) => {
      const delay = Number(line.dataset.delay || i * 220);
      setTimeout(() => {
        line.classList.add('show');
        const p = Math.min(100, Math.round(((i+1)/bootLines.length)*100));
        bootBar.style.width = p + '%';
        if(pct) pct.textContent = p + '%';
        if(status) status.textContent = msgs[Math.min(msgs.length-1, Math.floor((p/100)*msgs.length))];
      }, delay);
    });
    setTimeout(() => { bootBar.style.width='100%'; if(pct) pct.textContent='100%'; if(status) status.textContent='READY. LAUNCH WHEN YOU ARE.'; }, 1700);
  }
  function enterDesktop() {
    if (!boot || boot.classList.contains('gone')) return;
    boot.classList.add('gone');
    boot.style.transition = 'opacity .5s ease, transform .5s ease';
    boot.style.opacity = '0';
    boot.style.transform = 'scale(1.02)';
    setTimeout(() => {
      boot.style.display = 'none';
      desktop.classList.remove('hidden');
      // start clean: no windows open
      getWins().forEach(w => { w.style.display='none'; w.classList.add('minimized'); w.classList.remove('focused'); });
      refreshDock(); updateEmptyState();
      setTimeout(animateStats, 300);
    }, 480);
  }
  runBoot();
  $('#boot-enter').addEventListener('click', (e)=>{e.stopPropagation(); enterDesktop();});
  boot.addEventListener('click', enterDesktop);
  window.addEventListener('keydown', (e)=>{ if(!desktop.classList.contains('hidden')) return; if(e.key==='Enter' || e.key===' ') enterDesktop(); });

  /* ---------- CLOCK ---------- */
  const clock = $('#clock');
  function tick(){ const d=new Date(); clock.textContent = d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'}); }
  tick(); setInterval(tick, 1000);

  /* ---------- THEME ---------- */
  const THEME_KEY = 'jathin_os_theme';
  function setTheme(name){
    document.documentElement.setAttribute('data-theme', name);
    $$('.theme-dot').forEach(b=>b.classList.toggle('active', b.dataset.theme===name));
    localStorage.setItem(THEME_KEY, name);
    window.dispatchEvent(new CustomEvent('themechange',{detail:{theme:name}}));
  }
  $$('.theme-dot').forEach(btn => btn.addEventListener('click', ()=> setTheme(btn.dataset.theme)));
  setTheme(localStorage.getItem(THEME_KEY) || 'green');

  /* ---------- PROJECTS ---------- */
  const grid = $('#project-grid');
  const count = $('#project-count');
  function renderProjects(filter='all'){
    const items = PROJECTS.filter(p => filter==='all' || p.cat===filter || (filter==='ai' && p.cat==='ai'));
    count.textContent = items.length;
    grid.innerHTML = items.map(p => `
      <article class="pcard" data-cat="${p.cat}">
        <div class="pcard-top">
          <div class="pcard-name">${p.name}</div>
          <div class="pcard-year">${p.year}</div>
        </div>
        <div class="pcard-desc">${p.desc}</div>
        <div class="pcard-stack">${p.stack.map(s=>`<span>${s}</span>`).join('')}</div>
        <div class="pcard-links">
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live</a>` : ''}
          ${p.apk ? `<a href="${p.apk}" target="_blank" rel="noopener">APK</a>` : ''}
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener">GitHub</a>` : ''}
        </div>
      </article>
    `).join('');
  }
  renderProjects('all');
  $$('.filter').forEach(btn => btn.addEventListener('click', ()=>{
    $$('.filter').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  }));

  /* ---------- WINDOW MANAGER ---------- */
  const getWins = () => $$('.win');
  let z = 20;
  let termSeq = 1;
  function bringToFront(win){
    z += 1; win.style.zIndex = z;
    getWins().forEach(w=>w.classList.toggle('focused', w===win));
    updateEmptyState();
  }
  function animateOpen(win){
    win.classList.remove('closing');
    win.classList.add('opening');
    // force reflow so animation restarts
    void win.offsetWidth;
    win.addEventListener('animationend', function handler(e){
      if(e.animationName !== 'macOpen') return;
      win.classList.remove('opening');
      win.removeEventListener('animationend', handler);
    });
  }

  function openWindow(name){
    const win = document.getElementById('win-'+name);
    if(!win) return;
    const wasHidden = win.style.display === 'none' || win.classList.contains('minimized');
    win.classList.remove('minimized','closing');
    win.style.display = 'flex';
    bringToFront(win);
    refreshDock();
    updateEmptyState();
    if(wasHidden) animateOpen(win);
  }

  function closeWindow(win){
    if(win.classList.contains('closing')) return;
    win.classList.remove('opening');
    win.classList.add('closing');
    const finish = () => {
      win.classList.remove('closing');
      // remove spawned terminals, hide built-ins
      if(win.dataset.dynamic==='1'){ win.remove(); }
      else { win.style.display='none'; win.classList.add('minimized'); }
      refreshDock(); updateEmptyState();
    };
    // fallback in case animationend doesn't fire
    const t = setTimeout(finish, 260);
    win.addEventListener('animationend', function handler(e){
      if(e.animationName !== 'macClose') return;
      clearTimeout(t);
      win.removeEventListener('animationend', handler);
      finish();
    });
  }
  function minimizeWindow(win){
    if(win.classList.contains('closing')) return;
    win.classList.remove('opening');
    win.classList.add('closing'); // use same nice animation for minimize
    const t = setTimeout(done, 260);
    function done(){
      clearTimeout(t);
      win.removeEventListener('animationend', handler);
      win.classList.remove('closing');
      win.classList.add('minimized');
      win.style.display='none';
      refreshDock(); updateEmptyState();
    }
    function handler(e){ if(e.animationName==='macClose') done(); }
    win.addEventListener('animationend', handler);
  }
  function toggleMax(win){
    const was = win.classList.contains('maximized');
    // restore others? no
    win.classList.toggle('maximized');
    if(!was){ win.dataset.prevLeft = win.style.left; win.dataset.prevTop = win.style.top; win.dataset.prevWidth = win.style.width; win.dataset.prevHeight = win.style.height; }
    bringToFront(win);
  }
  function refreshDock(){
    $$('.dock-item[data-open-win]').forEach(item=>{
      const win = document.getElementById('win-'+item.dataset.openWin);
      const open = win && win.style.display !== 'none' && !win.classList.contains('minimized');
      item.classList.toggle('active', !!open);
    });
    updateEmptyState();
  }

  function visibleWins(){ return getWins().filter(w => w.style.display !== 'none' && !w.classList.contains('minimized')); }
  function animateStats(){
    $$('.stat-num[data-count]').forEach(el => {
      if(el.dataset.animated) return;
      el.dataset.animated = '1';
      const target = Number(el.dataset.count || 0);
      const decimal = Number(el.dataset.decimal || 0);
      const duration = 1100;
      const start = performance.now();
      function step(now){
        const t = Math.min(1, (now-start)/duration);
        const ease = 1 - Math.pow(1-t, 3);
        const val = target * ease;
        el.textContent = decimal ? (val/100).toFixed(decimal) : Math.round(val).toString();
        if(t < 1) requestAnimationFrame(step);
        else el.textContent = decimal ? (target/100).toFixed(decimal) : String(target);
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- SIGNAL WAVE (smooth, sine-driven) ---------- */
  const waveBars = $$('#wave-bars span');
  let wavePhase = 0.6, waveLast = 0;
  function paintWave(t){
    for(let i=0;i<waveBars.length;i++){
      const p = t - i * 0.34;
      const mix = Math.sin(p) * 0.72 + Math.sin(p * 0.53 + i * 0.19) * 0.28;
      const level = mix * 0.5 + 0.5;
      waveBars[i].style.height = (14 + level * 82).toFixed(1) + '%';
      waveBars[i].style.opacity = (0.3 + level * 0.6).toFixed(2);
    }
  }
  function waveFrame(ts){
    requestAnimationFrame(waveFrame);
    if(document.body.classList.contains('fx-off')) return;
    if(!waveLast) waveLast = ts;
    const dt = Math.min(64, ts - waveLast);
    if(dt < 33) return;
    waveLast = ts;
    wavePhase += dt * 0.0032;
    paintWave(wavePhase);
  }
  if(waveBars.length){
    paintWave(wavePhase);
    if(!REDUCE_MOTION) requestAnimationFrame(waveFrame);
  }

  /* ---------- ACTIVITY HEATMAP ---------- */
  function buildHeatmap(){
    const heat = document.getElementById('heatmap');
    if(!heat) return;
    const cols = 20, rows = 3;
    let html = '';
    for(let r=0;r<rows;r++){
      for(let c=0;c<cols;c++){
        const wave = (Math.sin(c*0.62 + r*1.15) + Math.sin(c*0.18 - r*0.9) + 2) / 4;
        const spike = Math.sin(c*1.37 + r*2.1) > 0.86 ? 0.32 : 0;
        const a = Math.max(0, Math.min(1, wave*0.72 + spike));
        const h = a < 0.2 ? 0.05 : 0.08 + a*0.62;
        const delay = ((c + r*cols) * 0.01).toFixed(2);
        html += `<i style="--h:${h.toFixed(2)};--d:${delay}s"></i>`;
      }
    }
    heat.innerHTML = html;
  }
  buildHeatmap();

  /* ---------- SPARKLINE REPLAY ---------- */
  function playSpark(){
    $$('.spark-line,.spark-area,.spark-pulse,.spark-dot').forEach(el=>{
      el.style.animation = 'none';
      el.getBoundingClientRect();
      el.style.animation = '';
    });
  }

  let emptyWasVisible = false;
  function updateEmptyState(){
    const empty = document.getElementById('empty-state');
    const hint = document.getElementById('desktop-hint');
    const widgets = document.getElementById('bg-widgets');
    if(!empty) return;
    const any = visibleWins().length > 0;
    const show = !any;
    empty.classList.toggle('visible', show);
    if(hint) hint.classList.toggle('dimmed', !any);
    if(widgets) widgets.classList.toggle('dim', any);
    if(show && !emptyWasVisible){ animateStats(); playSpark(); }
    emptyWasVisible = show;
  }

  function bindWindow(win){
    if(win.dataset.bound) return;
    win.dataset.bound = '1';
    win.addEventListener('mousedown', ()=>bringToFront(win));
    win.addEventListener('touchstart', ()=>bringToFront(win), {passive:true});

    win.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', (e)=>{
        e.stopPropagation();
        const action = btn.dataset.action;
        if(action==='close') closeWindow(win);
        if(action==='min') minimizeWindow(win);
        if(action==='max') toggleMax(win);
      });
    });

    const bar = win.querySelector('.win-bar');
    bar.addEventListener('dblclick', (e)=>{
      if(e.target.closest('.wdot')) return;
      toggleMax(win);
    });

    // Drag
    let dragging=false, sx=0, sy=0, sl=0, st=0;
    function onDown(e){
      if(e.target.closest('.wdot') || e.target.closest('button') || e.target.closest('a') || e.target.closest('input')) return;
      if(win.classList.contains('maximized')) return;
      dragging=true; win.classList.add('dragging'); bringToFront(win);
      const p = e.touches ? e.touches[0] : e;
      sx=p.clientX; sy=p.clientY;
      const rect = win.getBoundingClientRect();
      const parent = workspace.getBoundingClientRect();
      sl = rect.left - parent.left; st = rect.top - parent.top;
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
      document.addEventListener('touchmove', onMove, {passive:false});
      document.addEventListener('touchend', onUp);
    }
    function onMove(e){
      if(!dragging) return;
      if(e.cancelable) e.preventDefault();
      const p = e.touches ? e.touches[0] : e;
      let nl = sl + (p.clientX - sx);
      let nt = st + (p.clientY - sy);
      const parent = workspace.getBoundingClientRect();
      const maxL = Math.max(0, parent.width - 120);
      const maxT = Math.max(0, parent.height - 60);
      nl = Math.min(maxL, Math.max(-20, nl));
      nt = Math.min(maxT, Math.max(0, nt));
      win.style.left = nl + 'px';
      win.style.top = nt + 'px';
    }
    function onUp(){
      dragging=false; win.classList.remove('dragging');
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onUp);
    }
    bar.addEventListener('mousedown', onDown);
    bar.addEventListener('touchstart', onDown, {passive:false});
  }
  getWins().forEach(bindWindow);

  /* ---------- DOCK / OPENERS ---------- */
  const workspace = $('#workspace');
  function toggleWindow(name){
    const win = document.getElementById('win-'+name);
    if(!win) return;
    const isOpen = win.style.display !== 'none' && !win.classList.contains('minimized');
    if(isOpen && win.classList.contains('focused')) { minimizeWindow(win); }
    else openWindow(name);
  }
  $$('.dock-item[data-open-win]').forEach(btn => btn.addEventListener('click', ()=>toggleWindow(btn.dataset.openWin)));
  $$('[data-open-win]:not(.dock-item)').forEach(btn => btn.addEventListener('click', ()=>openWindow(btn.dataset.openWin)));

  // Topbar actions
  $('#btn-open-all').addEventListener('click', ()=> ['about','projects','experience','skills','contact','resume'].forEach(openWindow));
  $('#btn-tile').addEventListener('click', tileWindows);
  $('#btn-cascade').addEventListener('click', cascadeWindows);

  function tileWindows(){
    const vw = visibleWins();
    if(vw.length===0) return;
    const W = workspace.clientWidth - 20;
    const H = workspace.clientHeight - 20;
    const cols = vw.length <= 2 ? vw.length : (vw.length <= 4 ? 2 : 3);
    const rows = Math.ceil(vw.length / cols);
    const w = Math.floor((W - (cols-1)*10) / cols);
    const h = Math.floor((H - (rows-1)*10) / rows);
    vw.forEach((win, i) => {
      const c = i % cols, r = Math.floor(i/cols);
      win.classList.remove('maximized');
      win.style.left = (10 + c*(w+10)) + 'px';
      win.style.top = (10 + r*(h+10)) + 'px';
      win.style.width = w + 'px';
      win.style.height = h + 'px';
      win.style.display = 'flex';
      bringToFront(win);
    });
  }
  function cascadeWindows(){
    const vw = visibleWins();
    let x=30, y=20;
    vw.forEach((win, i)=>{
      win.classList.remove('maximized');
      win.style.left = (x + i*28) + 'px';
      win.style.top = (y + i*24) + 'px';
      win.style.width = Math.min(760, workspace.clientWidth - 120) + 'px';
      win.style.height = 'auto';
      bringToFront(win);
    });
  }

  // Start: show about, hide others
  getWins().forEach(w => { if(w.id !== 'win-about'){ w.style.display='none'; w.classList.add('minimized'); } });
  refreshDock(); updateEmptyState();
  // open about on load handled after boot

  /* ---------- MINI TERMINAL ---------- */
  const miniInput = $('#mini-input');
  const miniOut = $('#mini-output');
  function mout(text, cls=''){
    const d=document.createElement('div'); d.className='mline '+cls; d.textContent=text; miniOut.appendChild(d); miniOut.scrollTop = miniOut.scrollHeight;
  }
  function handleCmd(raw){
    const cmd = raw.trim();
    if(!cmd) return;
    mout(`jathin@portfolio:~$ ${cmd}`, 'dim');
    const [c, ...rest] = cmd.toLowerCase().split(/\s+/);
    const arg = rest.join(' ');
    const commands = {
      help: () => mout('commands: help, about, projects, skills, experience, contact, resume, theme <green|blue|red|amber|purple>, open <github|linkedin|email|aasha|learnpath|vault|admitgraph>, ls, clear, whoami'),
      about: () => openWindow('about'),
      projects: () => { openWindow('projects'); mout(`opened projects window (${PROJECTS.length} items)`); },
      skills: () => openWindow('skills'),
      experience: () => openWindow('experience'),
      contact: () => openWindow('contact'),
      resume: () => openWindow('resume'),
      whoami: () => mout('Jathin Lalith Dachepelli — SWE / AI / Full-Stack / Mobile'),
      ls: () => mout('about.term  projects.log  experience.log  skills.md  contact.sh  resume.pdf'),
      clear: () => { miniOut.innerHTML=''; },
      theme: () => {
        const t = arg || 'green';
        const ok = ['green','blue','red','amber','purple'];
        if(ok.includes(t)){ setTheme(t); mout(`accent set to ${t}`); }
        else mout(`usage: theme <${ok.join('|')}>`, 'err');
      },
      open: () => {
        const map = {
          github:'https://github.com/Jathin-24',
          linkedin:'https://linkedin.com/in/jathin24',
          email:'mailto:jlr.jathinlalith@gmail.com',
          aasha:'https://aasha-saathi.vercel.app',
          learnpath:'https://learnpath-red.vercel.app',
          vault:'https://vault-ruddy-two.vercel.app',
          admitgraph:'https://frontend-ffcjyduho-rangammas-projects.vercel.app',
          odyssey:'https://odyssey-hazel-beta.vercel.app/'
        };
        if(map[arg]) { window.open(map[arg], '_blank', 'noopener'); mout(`opening ${arg}...`); }
        else mout('usage: open <github|linkedin|email|aasha|learnpath|vault|admitgraph|odyssey>', 'err');
      }
    };
    (commands[c] || (()=>mout(`command not found: ${c}. try "help"`, 'err')))();
  }
  miniInput.addEventListener('keydown', (e)=>{
    if(e.key==='Enter'){ handleCmd(miniInput.value); miniInput.value=''; }
  });
  // seed
  mout('Welcome. Type "help" to explore. Try "projects" or "theme blue".', 'dim');

  /* ---------- CONTACT COPY ---------- */
  const copyBtn = $('#copy-email');
  const copyStatus = $('#copy-status');
  copyBtn.addEventListener('click', async ()=>{
    try{ await navigator.clipboard.writeText('jlr.jathinlalith@gmail.com'); copyStatus.textContent='copied!'; }
    catch{ copyStatus.textContent='email: jlr.jathinlalith@gmail.com'; }
    setTimeout(()=>copyStatus.textContent='', 1800);
  });

  /* ---------- CANVAS FX (matrix rain / particles) ---------- */
  const canvas = document.getElementById('fx-canvas');
  const ctx = canvas.getContext('2d');
  let W=0,H=0,cols=0,drops=[],particles=[],mouse={x:-999,y:-999};
  const RAIN = 20;
  function resize(){
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cols = Math.floor(W/RAIN);
    drops = Array(cols).fill(0).map(()=>Math.random()*H/RAIN);
    particles = Array(Math.min(48, Math.floor(W*H/34000))).fill(0).map(()=>({
      x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.24, vy:(Math.random()-.5)*.24, r:Math.random()*1.6+.35
    }));
  }
  function accentRGB(){
    const v = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim();
    return v || '57,255,122';
  }
  let last=0;
  function draw(ts){
    requestAnimationFrame(draw);
    if(ts-last < 42) return; // ~24fps
    last=ts;
    const rgb = accentRGB();
    // subtle trail fade (keeps rain visible with "falling code" trails)
    ctx.fillStyle = 'rgba(5,7,5,0.14)';
    ctx.fillRect(0,0,W,H);
    ctx.font = '13px JetBrains Mono, monospace';
    for(let i=0;i<drops.length;i++){
      const chars = '01{}<>/;:+=-_';
      const ch = chars[Math.floor(Math.random()*chars.length)];
      const x = i*RAIN;
      const y = drops[i]*RAIN;
      const head = Math.random() > 0.96;
      ctx.fillStyle = head ? `rgba(${rgb},0.55)` : `rgba(${rgb},${0.10 + Math.random()*0.18})`;
      ctx.fillText(ch, x, y);
      if(y > H && Math.random() > 0.985) drops[i] = Math.random()*-20;
      drops[i] += 0.28 + Math.random()*0.22;
    }
    // particles
    ctx.lineWidth = 1;
    for(let i=0;i<particles.length;i++){
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if(p.x<0||p.x>W) p.vx*=-1;
      if(p.y<0||p.y>H) p.vy*=-1;
      // mouse repel
      const dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.hypot(dx,dy);
      if(d<110){ p.x += dx/d*1.2; p.y += dy/d*1.2; }
      ctx.fillStyle = `rgba(${rgb},0.28)`;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
      for(let j=i+1;j<particles.length;j++){
        const q=particles[j]; const dd=Math.hypot(p.x-q.x,p.y-q.y);
        if(dd<105){
          ctx.strokeStyle = `rgba(${rgb},${0.075*(1-dd/110)})`;
          ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke();
        }
      }
    }
  }
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e)=>{mouse.x=e.clientX; mouse.y=e.clientY;});
  window.addEventListener('mouseleave', ()=>{mouse.x=-999;mouse.y=-999;});
  resize(); requestAnimationFrame(draw);

  /* ---------- SPAWNABLE TERMINALS ---------- */
  function spawnTerminal(initialCmd=''){
    termSeq += 1;
    const id = `win-term-${termSeq}`;
    const win = document.createElement('section');
    const offset = 40 + ((termSeq % 6) * 28);
    win.className = 'win';
    win.id = id;
    win.dataset.win = id;
    win.dataset.dynamic = '1';
    win.style.left = Math.min(offset + 120, workspace.clientWidth - 360) + 'px';
    win.style.top = Math.min(offset + 60, workspace.clientHeight - 260) + 'px';
    win.style.width = 'min(680px, calc(100vw - 140px))';
    win.style.zIndex = ++z;
    win.innerHTML = `
        <div class="win-bar">
          <div class="win-dots">
            <button class="wdot close" data-action="close" aria-label="Close"></button>
            <button class="wdot min" data-action="min" aria-label="Minimize"></button>
            <button class="wdot max" data-action="max" aria-label="Maximize"></button>
          </div>
          <div class="win-title">terminal_${termSeq}.sh — session</div>
          <div class="win-badge">live</div>
        </div>
        <div class="win-body">
          <div class="line"><span class="p">jathin@portfolio:~$</span> <span class="cmd">./session.sh</span></div>
          <div class="out muted">New session spawned. Type <span class="accent">help</span>. Try <span class="accent">sudo hire-jathin</span>.</div>
          <div class="term-output"></div>
          <div class="prompt-row">
            <span class="p">jathin@portfolio:~$</span>
            <input class="mini-input term-input" type="text" spellcheck="false" autocomplete="off" placeholder="help | ls | open github | theme red | neofetch | clear" />
          </div>
        </div>`;
    workspace.appendChild(win);
    bindWindow(win);
    bringToFront(win);
    wireTerminal(win.querySelector('.term-input'), win.querySelector('.term-output'));
    refreshDock(); updateEmptyState();
    animateOpen(win);
    if(initialCmd) {
      const inp = win.querySelector('.term-input');
      inp.value = initialCmd;
      inp.dispatchEvent(new KeyboardEvent('keydown', {key:'Enter'}));
    }
    setTimeout(()=>win.querySelector('.term-input')?.focus(), 120);
    return win;
  }

  function wireTerminal(input, out){
    if(!input || !out) return;
    const print = (text, cls='') => { const d=document.createElement('div'); d.className='mline '+cls; d.textContent=text; out.appendChild(d); out.scrollTop = out.scrollHeight; };
    const run = (raw) => {
      const cmd = raw.trim(); if(!cmd) return;
      print(`jathin@portfolio:~$ ${cmd}`, 'dim');
      const [c, ...rest] = cmd.toLowerCase().split(/\s+/);
      const arg = rest.join(' ');
      const map = {
        help: () => print('commands: help, whoami, ls, projects, skills, experience, contact, resume, about, open <github|linkedin|email|aasha|learnpath|vault|admitgraph|odyssey>, theme <green|blue|red|amber|purple>, neofetch, sudo hire-jathin, clear'),
        whoami: () => print('Jathin Lalith Dachepelli — SWE / AI / Full-Stack / Mobile'),
        ls: () => print('about.term  projects.log  experience.log  skills.md  contact.sh  resume.pdf  terminal_*.sh'),
        about: () => { openWindow('about'); print('opened about.term'); },
        projects: () => { openWindow('projects'); print(`opened projects.log (${PROJECTS.length} projects)`); },
        skills: () => { openWindow('skills'); print('opened skills.md'); },
        experience: () => { openWindow('experience'); print('opened experience.log'); },
        contact: () => { openWindow('contact'); print('opened contact.sh'); },
        resume: () => { openWindow('resume'); print('opened resume.pdf'); },
        clear: () => { out.innerHTML=''; },
        neofetch: () => { ['JATHIN_OS','user: jathin','role: SWE / AI / Full-Stack','intern: Flipkart ML & AI (Data Science)','college: KKR & KSR Institute of Technology and Sciences','cgpa: 8.82/10','stack: Python, TS, Flutter, FastAPI, AI/ML','motto: build real things.'].forEach(l=>print(l,'accent')); },
        sudo: () => {
          if(arg === 'hire-jathin' || arg === 'hire jathin'){ print('ACCESS GRANTED ✅', 'accent'); print('Best move. Email: jlr.jathinlalith@gmail.com | LinkedIn: linkedin.com/in/jathin24'); openWindow('contact'); }
          else print('permission denied (try: sudo hire-jathin)', 'err');
        },
        theme: () => {
          const ok=['green','blue','red','amber','purple'];
          if(ok.includes(arg)){ setTheme(arg); print(`accent -> ${arg}`, 'accent'); }
          else print(`usage: theme <${ok.join('|')}>`, 'err');
        },
        open: () => {
          const map={github:'https://github.com/Jathin-24',linkedin:'https://linkedin.com/in/jathin24',email:'mailto:jlr.jathinlalith@gmail.com',aasha:'https://aasha-saathi.vercel.app',learnpath:'https://learnpath-red.vercel.app',vault:'https://vault-ruddy-two.vercel.app',admitgraph:'https://frontend-ffcjyduho-rangammas-projects.vercel.app',odyssey:'https://odyssey-hazel-beta.vercel.app/',hisaabbol:'https://hisaabbol-backend.onrender.com'};
          if(map[arg]){ window.open(map[arg],'_blank','noopener'); print(`opening ${arg}...`); }
          else print('usage: open <github|linkedin|email|aasha|learnpath|vault|admitgraph|odyssey|hisaabbol>', 'err');
        },
        curl: () => print('200 OK — jathin is online. repos: github.com/Jathin-24', 'accent')
      };
      (map[c] || (()=>print(`command not found: ${c} (try help)`, 'err')))();
    };
    input.addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ run(input.value); input.value=''; } });
  }

  // wire main mini terminal to same engine
  (function(){
    const mi = $('#mini-input'); const mo = $('#mini-output');
    if(!mi || !mo) return;
    const print = (text, cls='') => { const d=document.createElement('div'); d.className='mline '+cls; d.textContent=text; mo.appendChild(d); mo.scrollTop = mo.scrollHeight; };
    mi.replaceWith(mi.cloneNode(true));
    const mi2 = $('#mini-input');
    const run = (raw)=>{
      const cmd=raw.trim(); if(!cmd) return;
      print(`jathin@portfolio:~$ ${cmd}`,'dim');
      const [c,...rest]=cmd.toLowerCase().split(/\s+/); const arg=rest.join(' ');
      const map = {
        help:()=>print('commands: help, about, projects, skills, experience, contact, resume, theme <green|blue|red|amber|purple>, open <github|linkedin|email|aasha|learnpath|vault|admitgraph>, ls, clear, whoami, neofetch, sudo hire-jathin'),
        about:()=>openWindow('about'), projects:()=>{openWindow('projects'); print(`opened projects (${PROJECTS.length})`);}, skills:()=>openWindow('skills'), experience:()=>openWindow('experience'), contact:()=>openWindow('contact'), resume:()=>openWindow('resume'),
        whoami:()=>print('Jathin Lalith Dachepelli — SWE / AI / Full-Stack / Mobile'), ls:()=>print('about.term  projects.log  experience.log  skills.md  contact.sh  resume.pdf'), clear:()=>{mo.innerHTML='';},
        neofetch:()=>['JATHIN_OS','user: jathin','role: SWE / AI / Full-Stack','intern: Flipkart ML & AI (Data Science)','college: KKR & KSR ITS','cgpa: 8.82/10'].forEach(l=>print(l,'accent')),
        sudo:()=>{ if(arg==='hire-jathin'||arg==='hire jathin'){print('ACCESS GRANTED ✅','accent'); print('Email: jlr.jathinlalith@gmail.com | LinkedIn: linkedin.com/in/jathin24'); openWindow('contact');} else print('permission denied (try: sudo hire-jathin)','err'); },
        theme:()=>{const ok=['green','blue','red','amber','purple']; if(ok.includes(arg)){setTheme(arg); print(`accent -> ${arg}`,'accent');} else print('usage: theme <green|blue|red|amber|purple>','err');},
        open:()=>{const m={github:'https://github.com/Jathin-24',linkedin:'https://linkedin.com/in/jathin24',email:'mailto:jlr.jathinlalith@gmail.com',aasha:'https://aasha-saathi.vercel.app',learnpath:'https://learnpath-red.vercel.app',vault:'https://vault-ruddy-two.vercel.app',admitgraph:'https://frontend-ffcjyduho-rangammas-projects.vercel.app',odyssey:'https://odyssey-hazel-beta.vercel.app/'}; if(m[arg]){window.open(m[arg],'_blank','noopener'); print(`opening ${arg}...`);} else print('usage: open <github|linkedin|email|aasha|learnpath|vault|admitgraph|odyssey>','err');}
      };
      (map[c]||(()=>print(`command not found: ${c} (try help)`,'err')))();
    };
    mi2.addEventListener('keydown',(e)=>{ if(e.key==='Enter'){ run(mi2.value); mi2.value=''; }});
  })();

  /* ---------- BUTTONS ---------- */
  $('#btn-new-terminal').addEventListener('click', ()=>spawnTerminal());
  $('#empty-new-terminal').addEventListener('click', ()=>spawnTerminal());
  $('#empty-open-all').addEventListener('click', ()=> ['about','projects','experience','skills','contact','resume'].forEach(openWindow));

  /* ---------- FX TOGGLE ---------- */
  const FX_KEY='jathin_os_fx';
  function setFx(on){
    document.body.classList.toggle('fx-off', !on);
    $('#btn-fx').textContent = on ? '[ fx: on ]' : '[ fx: off ]';
    localStorage.setItem(FX_KEY, on ? '1':'0');
  }
  $('#btn-fx').addEventListener('click', ()=> setFx(document.body.classList.contains('fx-off')));
  setFx(localStorage.getItem(FX_KEY) !== '0');

  /* ---------- COMMAND PALETTE ---------- */
  const overlay = $('#palette-overlay');
  const pInput = $('#palette-input');
  const pList = $('#palette-list');
  const PALETTE = [
    {icon:'>_', text:'New terminal session', hint:'spawn', run:()=>spawnTerminal()},
    {icon:'▣', text:'Open About', hint:'window', run:()=>openWindow('about')},
    {icon:'▦', text:'Open Projects', hint:'window', run:()=>openWindow('projects')},
    {icon:'≡', text:'Open Experience', hint:'window', run:()=>openWindow('experience')},
    {icon:'#', text:'Open Skills', hint:'window', run:()=>openWindow('skills')},
    {icon:'@', text:'Open Contact', hint:'window', run:()=>openWindow('contact')},
    {icon:'↓', text:'Open Resume', hint:'window', run:()=>openWindow('resume')},
    {icon:'+', text:'Open all windows', hint:'layout', run:()=>['about','projects','experience','skills','contact','resume'].forEach(openWindow)},
    {icon:'::', text:'Tile windows', hint:'layout', run:()=>tileWindows()},
    {icon:'//', text:'Cascade windows', hint:'layout', run:()=>cascadeWindows()},
    {icon:'●', text:'Theme: Green', hint:'accent', run:()=>setTheme('green')},
    {icon:'●', text:'Theme: Blue', hint:'accent', run:()=>setTheme('blue')},
    {icon:'●', text:'Theme: Red', hint:'accent', run:()=>setTheme('red')},
    {icon:'●', text:'Theme: Amber', hint:'accent', run:()=>setTheme('amber')},
    {icon:'●', text:'Theme: Purple', hint:'accent', run:()=>setTheme('purple')},
    {icon:'↗', text:'Open GitHub', hint:'link', run:()=>window.open('https://github.com/Jathin-24','_blank')},
    {icon:'↗', text:'Open LinkedIn', hint:'link', run:()=>window.open('https://linkedin.com/in/jathin24','_blank')},
    {icon:'✉', text:'Send Email', hint:'link', run:()=>window.open('mailto:jlr.jathinlalith@gmail.com','_blank')},
    {icon:'✦', text:'sudo hire-jathin', hint:'easter egg', run:()=>{ spawnTerminal('sudo hire-jathin'); }},
    {icon:'~', text:'Run neofetch', hint:'easter egg', run:()=>{ spawnTerminal('neofetch'); }},
  ];
  let palIndex = 0;
  function openPalette(){ overlay.classList.remove('hidden'); pInput.value=''; renderPalette(''); pInput.focus(); }
  function closePalette(){ overlay.classList.add('hidden'); }
  function renderPalette(q){
    const items = PALETTE.filter(x => x.text.toLowerCase().includes(q.toLowerCase()));
    palIndex = 0;
    if(items.length===0){ pList.innerHTML = '<div class="pal-empty">No matching command. Try "terminal", "theme", "projects"...</div>'; return; }
    pList.innerHTML = items.map((x,i)=>`<div class="pal-item ${i===0?'active':''}" data-i="${i}">
      <span class="pal-icon">${x.icon}</span><span class="pal-text">${x.text}</span><span class="pal-hint">${x.hint}</span>
    </div>`).join('');
    $$('.pal-item', pList).forEach((el, idx)=> el.addEventListener('click', ()=>{ items[idx].run(); closePalette(); }));
    pList._items = items;
  }
  function movePal(dir){
    const items = pList._items || []; if(!items.length) return;
    palIndex = Math.max(0, Math.min(items.length-1, palIndex + dir));
    $$('.pal-item', pList).forEach((el,i)=>el.classList.toggle('active', i===palIndex));
    $$('.pal-item', pList)[palIndex]?.scrollIntoView({block:'nearest'});
  }
  function runPal(){ const items=pList._items||[]; if(items[palIndex]){ items[palIndex].run(); closePalette(); } }
  pInput.addEventListener('input', ()=>renderPalette(pInput.value));
  pInput.addEventListener('keydown', (e)=>{
    if(e.key==='ArrowDown'){ e.preventDefault(); movePal(1); }
    if(e.key==='ArrowUp'){ e.preventDefault(); movePal(-1); }
    if(e.key==='Enter'){ e.preventDefault(); runPal(); }
    if(e.key==='Escape'){ closePalette(); }
  });
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay) closePalette(); });
  $('#btn-palette').addEventListener('click', openPalette);

  /* ---------- KEYBOARD SHORTCUTS ---------- */
  window.addEventListener('keydown', (e)=>{
    if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); overlay.classList.contains('hidden') ? openPalette() : closePalette(); return; }
    if(!overlay.classList.contains('hidden')) { if(e.key==='Escape') closePalette(); return; }
    if(e.target && (e.target.tagName==='INPUT' || e.target.tagName==='TEXTAREA')) return;
    const k = e.key.toLowerCase();
    if(k==='1') openWindow('about');
    if(k==='2') openWindow('projects');
    if(k==='3') openWindow('experience');
    if(k==='4') openWindow('skills');
    if(k==='5') openWindow('contact');
    if(k==='6') openWindow('resume');
    if(k==='t') tileWindows();
    if(k==='n') spawnTerminal();
    if(k==='escape') { const f = getWins().find(w=>w.classList.contains('focused') && w.style.display!=='none'); if(f) minimizeWindow(f); }
  });

  /* ---------- misc ---------- */
  updateEmptyState();
})();
