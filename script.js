/* JATHIN_OS interactive desktop */
(() => {
  const $ = (s, c=document) => c.querySelector(s);
  const $$ = (s, c=document) => Array.from(c.querySelectorAll(s));
  const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- DATA ---------- */
  const PROJECTS = [
    {name:'Vault - Provable Document Access Control', year:'2026', cat:'web', stack:['TypeScript','Next.js','Supabase RLS'], desc:'Per-email document grants, server-side authorization on every request, tamper-evident audit chain (including refusals), and instant revocation.', live:'https://vault-ruddy-two.vercel.app', github:'https://github.com/Jathin-24/Vault'},
    {name:'Aasha Saathi - Voice Healthcare for Elderly', year:'2026', cat:'ai', stack:['Flutter','Dart','Gnani STT/TTS','Gemini/Groq'], desc:'Voice-first healthcare assistant with 10 Indian languages, AI fallback chain, YouTube bhajans, and a full demo mode without API keys.', live:'https://aasha-saathi.vercel.app', github:'https://github.com/Jathin-24/Aasha_Saathi_Final'},
    {name:'LearnPath - AI Learning Path Recommender', year:'2026', cat:'ai', stack:['Python','TypeScript','Vercel'], desc:'Generates personalized learning paths with milestones, timelines, and curated resources based on goals and current skills. Built for HCLTech AMPLIFIED.', live:'https://learnpath-red.vercel.app', github:'https://github.com/Jathin-24/LearnPath'},
    {name:'AdmitGraph - AI Study-Abroad Planner', year:'2026', cat:'ai', stack:['FastAPI','SerpApi','OpenRouter','Groq','Redis','Docker'], desc:'Evidence-linked program discovery, AI fit scoring/risk analysis, roadmaps, multi-LLM failover, caching, SMTP outbox, scheduler, JWT auth.', live:'https://frontend-ffcjyduho-rangammas-projects.vercel.app', github:'https://github.com/Jathin-24/AdmitGraph_Production_Blueprint'},
    {name:'Retail Sales & Inventory Copilot', year:'2026', cat:'ai', stack:['Python','Gemini LLM','MCP'], desc:'Manager-first retail decision support with natural-language queries, deterministic analytics, proactive alerts, and MCP extensibility.', github:'https://github.com/Jathin-24/retail-sales-inventory-copilot'},
    {name:'Codebase Summarizer', year:'2025', cat:'ai', stack:['Python','Gemini API'], desc:'Summarizes unfamiliar codebases into human-readable structure/function/dependency explanations for faster onboarding.', github:'https://github.com/Jathin-24/codebase_summarizer'},
    {name:'CD Path - QR Event Booking PWA', year:'2026', cat:'web', stack:['Next.js','Supabase','QR','Vercel','PWA'], desc:'College-fest food token booking with user app, admin panel, real-time scanner, Gmail/WhatsApp confirmations. Zero downtime on event day.', github:'https://github.com/Jathin-24/CD-Path'},
    {name:'Visual Web Automation Builder', year:'2026', cat:'web', stack:['Python','Selenium','React'], desc:'Drag-and-drop browser automation that exports runnable Python/Selenium scripts. Built for non-technical users.', github:'https://github.com/Jathin-24/Visual-Web-Automation'},
    {name:'EduVault - Academic File Sharing', year:'2026', cat:'web', stack:['React','Supabase','RLS','Netlify'], desc:'Role-based academic file platform with auth, realtime, edge functions, search, and download tracking. Won 1st place at college hackathon.', github:'https://github.com/Jathin-24/EduVault'},
    {name:'Odyssey - 3D Web Experience', year:'2026', cat:'web', stack:['Three.js','JavaScript','HTML/CSS'], desc:'Interactive 3D travel journey with animated models, camera controls, and immersive visuals.', live:'https://odyssey-hazel-beta.vercel.app/', github:'https://github.com/Jathin-24/Odyssey'},
    {name:'AI Blog Generator', year:'2026', cat:'ai', stack:['Python','LLaMA-2','Ollama'], desc:'Local LLM blog pipeline with prompt templates constrained to valid JSON for reliable downstream parsing.', github:'https://github.com/Jathin-24/AI_Blog_Generator'},
    {name:'SmartDo Native', year:'2025', cat:'mobile', stack:['React Native','Expo','TypeScript'], desc:'Smart task manager mobile app. Android APK built via GitHub Actions (Expo prebuild + Gradle) and published to Releases.', github:'https://github.com/Jathin-24/smartdo-native', apk:'https://github.com/Jathin-24/smartdo-native/releases/tag/v1.0.0'},
    {name:'Luggage Tracker App', year:'2025', cat:'mobile', stack:['React Native','Expo','TypeScript'], desc:'Mobile luggage tracking app. Android APK built via GitHub Actions and published to Releases.', github:'https://github.com/Jathin-24/Luggage-Tracker-App', apk:'https://github.com/Jathin-24/Luggage-Tracker-App/releases/tag/v1.0.0'},
    {name:'HackMate - Hackathon Team Finder', year:'2026', cat:'mobile', stack:['Flutter','Dart'], desc:'Mobile app to find hackathon teammates by skills/interests/goals. Native Android CI workflow configured.', github:'https://github.com/Jathin-24/HackMate_Final'},
    {name:'Hisaabbol Backend', year:'2026', cat:'backend', stack:['Node.js','Docker','Render'], desc:'Containerized expense/accounting backend deployed as a separate Render service.', live:'https://hisaabbol-backend.onrender.com', github:'https://github.com/Jathin-24/hisaabbol'},
    {name:'CancerNet - Cancer Detection (DL)', year:'2025', cat:'ai', stack:['TensorFlow','Keras','CNN'], desc:'CNN-based cancer classification on medical imaging with augmentation and full evaluation metrics.', github:'https://github.com/Jathin-24/CancerNet'},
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
      if (typeof startFx === 'function') startFx();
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
    if(name==='projects' && !win.dataset.rendered){ renderProjects('all'); win.dataset.rendered='1'; }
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

  // Start: hide all windows on boot (desktop starts clean)
  getWins().forEach(w => { w.style.display='none'; w.classList.add('minimized'); w.classList.remove('focused'); });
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
      help: () => mout('commands: help, about, projects, skills, experience, contact, resume, tailor, theme <green|blue|red|amber|purple>, open <github|linkedin|x|email|aasha|learnpath|vault|admitgraph>, ls, clear, whoami'),
      tailor: () => { openWindow('tailor'); mout('opened AI resume tailor - enter a role/JD and generate'); },
      about: () => openWindow('about'),
      projects: () => { openWindow('projects'); mout(`opened projects window (${PROJECTS.length} items)`); },
      skills: () => openWindow('skills'),
      experience: () => openWindow('experience'),
      contact: () => openWindow('contact'),
      resume: () => openWindow('resume'),
      whoami: () => mout('Jathin Lalith Dachepelli - SWE / AI / Full-Stack / Mobile'),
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
          linkedin:'https://linkedin.com/in/jathin24',x:'https://x.com/Jathin_24',twitter:'https://x.com/Jathin_24',
          email:'mailto:jlr.jathinlalith@gmail.com',
          aasha:'https://aasha-saathi.vercel.app',
          learnpath:'https://learnpath-red.vercel.app',
          vault:'https://vault-ruddy-two.vercel.app',
          admitgraph:'https://frontend-ffcjyduho-rangammas-projects.vercel.app',
          odyssey:'https://odyssey-hazel-beta.vercel.app/'
        };
        if(map[arg]) { window.open(map[arg], '_blank', 'noopener'); mout(`opening ${arg}...`); }
        else mout('usage: open <github|linkedin|x|email|aasha|learnpath|vault|admitgraph|odyssey>', 'err');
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
  let last=0, fxOn=false;
  function startFx(){
    if(fxOn) return;
    fxOn = true;
    requestAnimationFrame(draw);
    if(waveBars.length && !REDUCE_MOTION) requestAnimationFrame(waveFrame);
  }
  function draw(ts){
    if(!fxOn) return;
    requestAnimationFrame(draw);
    if(document.hidden) return;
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
  let rzT=null;
  window.addEventListener('resize', ()=>{ clearTimeout(rzT); rzT=setTimeout(resize, 150); });
  window.addEventListener('mousemove', (e)=>{mouse.x=e.clientX; mouse.y=e.clientY;});
  window.addEventListener('mouseleave', ()=>{mouse.x=-999;mouse.y=-999;});
  resize();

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
    win.style.display = 'flex';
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
          <div class="win-title">terminal_${termSeq}.sh - session</div>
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
        help: () => print('commands: help, whoami, ls, projects, skills, experience, contact, resume, about, open <github|linkedin|x|email|aasha|learnpath|vault|admitgraph|odyssey>, theme <green|blue|red|amber|purple>, neofetch, sudo hire-jathin, clear'),
        whoami: () => print('Jathin Lalith Dachepelli - SWE / AI / Full-Stack / Mobile'),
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
          if(arg === 'hire-jathin' || arg === 'hire jathin'){ print('ACCESS GRANTED [OK]', 'accent'); print('Best move. Email: jlr.jathinlalith@gmail.com | LinkedIn: linkedin.com/in/jathin24'); openWindow('contact'); }
          else print('permission denied (try: sudo hire-jathin)', 'err');
        },
        theme: () => {
          const ok=['green','blue','red','amber','purple'];
          if(ok.includes(arg)){ setTheme(arg); print(`accent -> ${arg}`, 'accent'); }
          else print(`usage: theme <${ok.join('|')}>`, 'err');
        },
        open: () => {
          const map={github:'https://github.com/Jathin-24',linkedin:'https://linkedin.com/in/jathin24',x:'https://x.com/Jathin_24',twitter:'https://x.com/Jathin_24',email:'mailto:jlr.jathinlalith@gmail.com',aasha:'https://aasha-saathi.vercel.app',learnpath:'https://learnpath-red.vercel.app',vault:'https://vault-ruddy-two.vercel.app',admitgraph:'https://frontend-ffcjyduho-rangammas-projects.vercel.app',odyssey:'https://odyssey-hazel-beta.vercel.app/',hisaabbol:'https://hisaabbol-backend.onrender.com'};
          if(map[arg]){ window.open(map[arg],'_blank','noopener'); print(`opening ${arg}...`); }
          else print('usage: open <github|linkedin|x|email|aasha|learnpath|vault|admitgraph|odyssey|hisaabbol>', 'err');
        },
        curl: () => print('200 OK - jathin is online. repos: github.com/Jathin-24', 'accent')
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
        help:()=>print('commands: help, about, projects, skills, experience, contact, resume, theme <green|blue|red|amber|purple>, open <github|linkedin|x|email|aasha|learnpath|vault|admitgraph>, ls, clear, whoami, neofetch, sudo hire-jathin'),
        about:()=>openWindow('about'), projects:()=>{openWindow('projects'); print(`opened projects (${PROJECTS.length})`);}, skills:()=>openWindow('skills'), experience:()=>openWindow('experience'), contact:()=>openWindow('contact'), resume:()=>openWindow('resume'),
        whoami:()=>print('Jathin Lalith Dachepelli - SWE / AI / Full-Stack / Mobile'), ls:()=>print('about.term  projects.log  experience.log  skills.md  contact.sh  resume.pdf'), clear:()=>{mo.innerHTML='';},
        neofetch:()=>['JATHIN_OS','user: jathin','role: SWE / AI / Full-Stack','intern: Flipkart ML & AI (Data Science)','college: KKR & KSR ITS','cgpa: 8.82/10'].forEach(l=>print(l,'accent')),
        sudo:()=>{ if(arg==='hire-jathin'||arg==='hire jathin'){print('ACCESS GRANTED [OK]','accent'); print('Email: jlr.jathinlalith@gmail.com | LinkedIn: linkedin.com/in/jathin24'); openWindow('contact');} else print('permission denied (try: sudo hire-jathin)','err'); },
        theme:()=>{const ok=['green','blue','red','amber','purple']; if(ok.includes(arg)){setTheme(arg); print(`accent -> ${arg}`,'accent');} else print('usage: theme <green|blue|red|amber|purple>','err');},
        open:()=>{const m={github:'https://github.com/Jathin-24',linkedin:'https://linkedin.com/in/jathin24',x:'https://x.com/Jathin_24',twitter:'https://x.com/Jathin_24',email:'mailto:jlr.jathinlalith@gmail.com',aasha:'https://aasha-saathi.vercel.app',learnpath:'https://learnpath-red.vercel.app',vault:'https://vault-ruddy-two.vercel.app',admitgraph:'https://frontend-ffcjyduho-rangammas-projects.vercel.app',odyssey:'https://odyssey-hazel-beta.vercel.app/'}; if(m[arg]){window.open(m[arg],'_blank','noopener'); print(`opening ${arg}...`);} else print('usage: open <github|linkedin|x|email|aasha|learnpath|vault|admitgraph|odyssey>','err');}
      };
      (map[c]||(()=>print(`command not found: ${c} (try help)`,'err')))();
    };
    mi2.addEventListener('keydown',(e)=>{ if(e.key==='Enter'){ run(mi2.value); mi2.value=''; }});
  })();

  /* ---------- BUTTONS ---------- */
  $('#btn-new-terminal').addEventListener('click', ()=>spawnTerminal());
  $('#empty-new-terminal').addEventListener('click', ()=>spawnTerminal());
  $('#empty-open-all').addEventListener('click', ()=> ['about','projects','experience','skills','contact','resume','tailor'].forEach(openWindow));
  $('#btn-tailor')?.addEventListener('click', ()=>openWindow('tailor'));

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
    {icon:'>', text:'Open About', hint:'window', run:()=>openWindow('about')},
    {icon:'#', text:'Open Projects', hint:'window', run:()=>openWindow('projects')},
    {icon:'=', text:'Open Experience', hint:'window', run:()=>openWindow('experience')},
    {icon:'#', text:'Open Skills', hint:'window', run:()=>openWindow('skills')},
    {icon:'@', text:'Open Contact', hint:'window', run:()=>openWindow('contact')},
    {icon:'v', text:'Open Resume', hint:'window', run:()=>openWindow('resume')},
    {icon:'*', text:'Open AI Resume Tailor', hint:'window', run:()=>openWindow('tailor')},
    {icon:'+', text:'Open all windows', hint:'layout', run:()=>['about','projects','experience','skills','contact','resume'].forEach(openWindow)},
    {icon:'::', text:'Tile windows', hint:'layout', run:()=>tileWindows()},
    {icon:'//', text:'Cascade windows', hint:'layout', run:()=>cascadeWindows()},
    {icon:'*', text:'Theme: Green', hint:'accent', run:()=>setTheme('green')},
    {icon:'*', text:'Theme: Blue', hint:'accent', run:()=>setTheme('blue')},
    {icon:'*', text:'Theme: Red', hint:'accent', run:()=>setTheme('red')},
    {icon:'*', text:'Theme: Amber', hint:'accent', run:()=>setTheme('amber')},
    {icon:'*', text:'Theme: Purple', hint:'accent', run:()=>setTheme('purple')},
    {icon:'^', text:'Open GitHub', hint:'link', run:()=>window.open('https://github.com/Jathin-24','_blank')},
    {icon:'^', text:'Open LinkedIn', hint:'link', run:()=>window.open('https://linkedin.com/in/jathin24','_blank')},
    {icon:'^', text:'Open X (Twitter)', hint:'link', run:()=>window.open('https://x.com/Jathin_24','_blank')},
    {icon:'@', text:'Send Email', hint:'link', run:()=>window.open('mailto:jlr.jathinlalith@gmail.com','_blank')},
    {icon:'*', text:'sudo hire-jathin', hint:'easter egg', run:()=>{ spawnTerminal('sudo hire-jathin'); }},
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
    if(k==='7' || k==='a') openWindow('tailor');
    if(k==='t') tileWindows();
    if(k==='n') spawnTerminal();
    if(k==='escape') { const f = getWins().find(w=>w.classList.contains('focused') && w.style.display!=='none'); if(f) minimizeWindow(f); }
  });


  /* ---------- AI RESUME TAILOR (local, no API) ---------- */
  const MASTER_RESUME = {
    name: 'Jathin Lalith Dachepelli',
    phone: '+91 7075744311',
    email: 'jlr.jathinlalith@gmail.com',
    linkedin: 'linkedin.com/in/jathin24',
    github: 'github.com/Jathin-24',
    education: {
      school: 'KKR & KSR Institute of Technology and Sciences, Andhra Pradesh',
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      dates: 'Aug 2023 - Jul 2027 (Expected)',
      cgpa: 'CGPA: 8.82/10'
    },
    experience: [
      {
        title: 'Machine Learning & AI Intern (Remote)',
        company: 'Flipkart Pvt. Ltd. - Data Science Department',
        dates: 'Jun 2025 - Nov 2025',
        bullets: [
          'Worked on real-world e-commerce datasets to build and evaluate machine learning models used for business decision support.',
          'Performed data preprocessing, exploratory data analysis, and feature engineering to improve model quality and reliability.',
          'Trained, tuned, and tested predictive models using Python, scikit-learn, Pandas, NumPy, and Matplotlib, and supported deployment-oriented workflows.',
          'Collaborated in a remote team setting and gained practical exposure to production-minded ML problem solving in a large-scale product environment.'
        ],
        tags: ['python','machine learning','ml','ai','data science','pandas','numpy','scikit-learn','matplotlib','eda','feature engineering','model','deployment','ecommerce','analytics']
      }
    ],
    projects: [
      { name:'Vault', dates:'Feb 2026 - Mar 2026', one:'Privacy-first personal finance PWA with local-first storage and AI-assisted receipt scanning.', bullets:['Built a privacy-first personal finance PWA with local-first storage, AI-assisted receipt scanning, spending insights, and offline-friendly workflows.','Implemented secure local data handling, OCR-based receipt extraction, budgeting views, and a polished mobile-first dashboard experience.'], tech:'React 19, TypeScript, Vite, Dexie.js, Tailwind CSS, Groq API, Tesseract.js', live:'https://vault-ruddy-two.vercel.app', github:'https://github.com/Jathin-24/Vault', tags:['react','typescript','pwa','frontend','ai','ocr','privacy','local-first','tailwind','vite','finance'] },
      { name:'Nivesh', dates:'Feb 2026 - Mar 2026', one:'AI-powered stock analysis platform combining market data and LLM-generated research insights.', bullets:['Built an AI-powered stock analysis platform combining market data, technical indicators, and LLM-generated research insights.','Implemented stock discovery, charting, indicator views, and AI-assisted summaries to support investment research workflows.'], tech:'React 18, Vite, Node.js, Express, Groq API, Chart.js, TradingView Lightweight Charts, yfinance', github:'https://github.com/Jathin-24/nivesh', tags:['react','node','express','ai','llm','finance','charts','full stack','api','stock'] },
      { name:'Aasha Saathi', dates:'Nov 2025 - Mar 2026', one:'AI healthcare companion with triage, medicine identification, and multilingual support.', bullets:['Built an AI healthcare companion for symptom triage, medicine identification, report simplification, hospital discovery, and multilingual support.','Integrated voice interaction, OCR, maps/location workflows, and AI-backed assistance for practical patient-facing use cases.'], tech:'React 19, Vite, Tailwind CSS, Groq API, Tesseract.js, Web Speech API, Leaflet, OpenStreetMap', live:'https://aasha-saathi.vercel.app', github:'https://github.com/Jathin-24/Aasha-Saathi', tags:['react','ai','healthcare','ocr','voice','maps','frontend','pwa','multilingual','llm'] },
      { name:'SafeSphere', dates:'Feb 2026', one:'Real-time family safety platform with live location sharing and SOS alerts.', bullets:['Built a real-time family safety platform with live location sharing, SOS alerts, geofencing, and emergency contact workflows.','Implemented phone OTP authentication, Socket.IO-powered live updates, and map-based safety monitoring features.'], tech:'React 18, Vite, Node.js, Express, MongoDB, Socket.IO, Leaflet, Firebase Auth, Tailwind CSS', github:'https://github.com/Jathin-24/safesphere', tags:['react','node','express','mongodb','socket.io','real-time','maps','full stack','firebase','safety'] },
      { name:'Odyssey', dates:'Jan 2026 - Feb 2026', one:'Immersive 3D travel storytelling platform with cinematic scroll-based interactions.', bullets:['Built an immersive 3D travel storytelling platform with cinematic scroll-based interactions and interactive destination experiences.','Implemented rich motion design, 3D scenes, and responsive UI to create a premium web experience.'], tech:'React 19, Vite, Three.js, React Three Fiber, GSAP, Framer Motion, Tailwind CSS', live:'https://odyssey-hazel-beta.vercel.app/', github:'https://github.com/Jathin-24/odyssey', tags:['react','three.js','3d','frontend','animation','gsap','creative','webgl'] },
      { name:'LearnPath', dates:'Jan 2026', one:'Adaptive learning platform that generates personalized roadmaps with progress tracking.', bullets:['Developed an adaptive learning platform that generates personalized roadmaps based on goals, skill level, and time constraints.','Added progress tracking, milestone flow, and a clean dashboard experience for guided upskilling.'], tech:'React 18, Vite, React Router, Lucide React', live:'https://learnpath-red.vercel.app', github:'https://github.com/Jathin-24/LearnPath', tags:['react','frontend','education','product','ui','dashboard'] },
      { name:'Scholarship Finder / Platform', dates:'Jan 2026', one:'Scholarship discovery platform with filtering and structured detail pages.', bullets:['Built a scholarship discovery platform to help students find relevant opportunities through filtering and structured detail pages.','Focused on responsive UI, clear information architecture, and practical search/browse flows.'], tech:'React 19, Vite, CSS', live:'https://scholarship-platform-tau.vercel.app/', github:'https://github.com/Jathin-24/scholarship-platform', tags:['react','frontend','web','ui','search','platform'] },
      { name:'Smart Pill Dispenser', dates:'Dec 2025 - Jan 2026', one:'IoT medication management system for scheduled dispensing and caregiver monitoring.', bullets:['Created an IoT medication management system for scheduled dispensing, reminders, adherence tracking, and caregiver monitoring.','Worked across product, software workflow, and system design for a real-world healthcare support use case.'], tech:'IoT, Embedded Systems, Product Design, Dashboard Workflow', github:'https://github.com/Jathin-24/smart-pill-dispenser', tags:['iot','embedded','hardware','healthcare','systems','product'] },
      { name:'AdmitGraph', dates:'Nov 2025 - Dec 2025', one:'University recommendation system using skill-based matching and admission prediction.', bullets:['Built a university recommendation system that uses skill-based matching and admission prediction to suggest suitable universities.','Implemented structured candidate inputs, ranked recommendations, and an explainable evaluation flow for decision support.'], tech:'React, Vite, Node.js, Python, ML/Data Processing, Vercel', live:'https://frontend-ffcjyduho-rangammas-projects.vercel.app', github:'https://github.com/Jathin-24/AdmitGraph', tags:['react','node','python','ml','full stack','data','recommendation'] },
      { name:'PriceWatch / TrustVault', dates:'Oct 2025 - Nov 2025', one:'Product price-tracking platform with real-time comparisons and analytics.', bullets:['Built a product price-tracking platform with real-time comparisons, deal discovery, and historical price analytics.','Implemented search, comparison views, and data pipelines for tracking product prices across sources.'], tech:'Next.js, React, Node.js, Express, Prisma, PostgreSQL, Puppeteer, Cheerio, Chart.js', live:'https://trustvault-seven.vercel.app', github:'https://github.com/Jathin-24/TrustVault', tags:['next.js','react','node','express','postgresql','prisma','scraping','full stack','charts'] },
      { name:'Parkinson\'s Detector', dates:'Jul 2025 - Aug 2025', one:'Deep-learning web app for Parkinson\'s screening from spiral drawings.', bullets:['Developed a deep-learning web app for Parkinson\'s screening from spiral drawings with a simple upload-and-predict workflow.','Connected a trained CNN model to a Flask backend and deployed the app for public access.'], tech:'Python, TensorFlow, Keras, Flask, CNN, Hugging Face Spaces', live:'https://huggingface.co/spaces/jathin-lalith/parkinsons-detector', github:'https://github.com/Jathin-24/Parkinsons-Disease-Detector', tags:['python','deep learning','cnn','tensorflow','flask','ml','healthcare','ai'] },
      { name:'ResQ', dates:'Jun 2025', one:'Emergency response platform with SOS alerts and real-time location sharing.', bullets:['Built an emergency response platform with SOS alerts, real-time location sharing, and quick access to critical safety actions.','Designed the product around fast mobile-first interactions for urgent situations.'], tech:'React, Vite, PWA, Maps/Location APIs', live:'https://resq-black.vercel.app/', github:'https://github.com/Jathin-24/ResQ', tags:['react','pwa','frontend','maps','safety','mobile-first'] },
      { name:'CookBook.AI', dates:'May 2025 - Jun 2025', one:'AI recipe assistant that generates personalized recipes from user-provided ingredients.', bullets:['Created an AI recipe assistant that generates personalized recipes from user-provided ingredients and preferences.','Implemented prompt-driven recipe generation with a simple, fast user flow for everyday cooking help.'], tech:'React, Vite, Groq API, Llama 3', live:'https://cookbookai.vercel.app/', github:'https://github.com/Jathin-24/CookBook.AI', tags:['react','ai','llm','frontend','prompt','groq'] },
      { name:'AgriGuard', dates:'May 2025', one:'Plant disease diagnosis app with treatment and prevention guidance.', bullets:['Built a plant disease diagnosis app that provides treatment and prevention guidance from user inputs/images.','Designed the experience for quick, accessible agricultural decision support.'], tech:'React, Vite, AI/ML Workflow', live:'https://agriguard-beta.vercel.app/', github:'https://github.com/Jathin-24/AgriGuard', tags:['react','ai','ml','agriculture','frontend'] },
      { name:'Swachh', dates:'May 2025', one:'Civic-tech PWA for reporting public waste issues with image and location capture.', bullets:['Created a civic-tech PWA for reporting public waste issues with image capture and location-aware reporting.','Focused on a lightweight reporting workflow to make civic issue submission fast and practical.'], tech:'React, Vite, PWA, Geolocation APIs', live:'https://swachh-app.vercel.app/', github:'https://github.com/Jathin-24/Swachh', tags:['react','pwa','civic tech','maps','frontend','mobile'] },
      { name:'HackMate', dates:'2025', one:'Mobile app for discovering hackathons, forming teams, and managing collaboration.', bullets:['Built a mobile app for discovering hackathons, forming teams, and managing collaboration through a dedicated mobile workflow.','Implemented hackathon discovery, team formation, and real-time collaboration features for student builders.'], tech:'Flutter, Dart, Supabase, PostgreSQL, REST APIs', github:'https://github.com/Jathin-24/HackMate', tags:['flutter','dart','mobile','supabase','postgresql','real-time','app'] },
      { name:'SmartDo Native', dates:'2025', one:'Native productivity app with task management and local-first behavior.', bullets:['Developed a native productivity app with task management, reminders, and a clean mobile-first workflow.','Focused on fast local-first interactions and practical everyday task organization.'], tech:'React Native, Expo, JavaScript, Local Storage', github:'https://github.com/Jathin-24/smartdo-native', tags:['react native','expo','mobile','javascript','app','productivity'] },
      { name:'Luggage Tracker', dates:'2025', one:'Mobile luggage-tracking application for monitoring luggage status and updates.', bullets:['Created a mobile luggage-tracking application for monitoring luggage status and trip-related updates.','Built a simple tracking workflow aimed at reducing uncertainty during travel.'], tech:'React Native, Expo, JavaScript, Mobile UI', github:'https://github.com/Jathin-24/Luggage-Tracker-App', tags:['react native','expo','mobile','javascript','tracking','app'] },
      { name:'Hisaabbol / Foreman', dates:'2025', one:'Voice-first business management platform for small business operations.', bullets:['Built a voice-first business management platform to help small business owners manage daily operations through simple conversational workflows.','Implemented business record flows and backend services for practical day-to-day usage.'], tech:'React, Vite, Node.js, Express, Supabase, Voice/Input Workflows', github:'https://github.com/Jathin-24/foreman', tags:['react','node','express','supabase','voice','full stack','business'] }
    ],
    skills: {
      'Programming Languages': ['Python','Java','JavaScript','SQL'],
      'Machine Learning & AI': ['Supervised Learning','Classification','Model Training','Model Evaluation','Feature Engineering','Data Preprocessing','Exploratory Data Analysis','Deep Learning (CNN basics)'],
      'Libraries & Frameworks': ['Pandas','NumPy','Matplotlib','scikit-learn','TensorFlow','Keras','Flask','React','Node.js'],
      'Developer Tools': ['Git','GitHub','VS Code','Vercel','Streamlit','Jupyter Notebook'],
      'Databases': ['PostgreSQL','SQLite','MongoDB']
    },
    achievements: [
      'Smart Interviews - Smart Coder (Diamond Certified): Earned Diamond certification for strong performance in data structures, algorithms, and problem-solving.',
      'HackerRank: 5-star in Python, 4-star in Java, 4-star in C, and 3-star in SQL/problem-solving.',
      'Salesforce Trailhead: 50+ badges with hands-on learning in CRM and cloud fundamentals.',
      'Academic Excellence: 10.0 CGPA in Intermediate (Class 12).'
    ],
    certs: 'Salesforce Certified Agentforce Specialist; AWS Certified AI Practitioner; Oracle Cloud Infrastructure 2025 Certified Generative AI Professional; ServiceNow Certified System Administrator (CSA); ServiceNow Certified Application Developer (CAD); HackerRank: Python, Java, SQL, REST API; Smart Interviews: Smart Coder (Diamond), DSA'
  };

  const ROLE_PRESETS = [
    { match: ['ai','ml','machine learning','data scientist','data science','deep learning'], label:'AI / ML Engineer', summary:'Computer Science undergraduate with hands-on machine learning internship experience at Flipkart and practical AI/ML project delivery across predictive modeling, data analysis, deep learning, and LLM-powered applications.', focusSkills:['Machine Learning & AI','Programming Languages','Libraries & Frameworks','Databases','Developer Tools'], projectTags:['ml','ai','python','data','deep learning','llm','model','cnn'] },
    { match: ['frontend','front-end','react','ui','web developer'], label:'Frontend Developer', summary:'Computer Science undergraduate with strong frontend engineering experience building responsive React web apps, PWAs, dashboards, and polished product interfaces with real deployments.', focusSkills:['Programming Languages','Libraries & Frameworks','Developer Tools','Databases','Machine Learning & AI'], projectTags:['react','frontend','ui','pwa','web','dashboard','tailwind','typescript'] },
    { match: ['backend','node','api','server','express'], label:'Backend Developer', summary:'Computer Science undergraduate with backend and full-stack project experience building APIs, real-time systems, data-backed services, and deployed web applications.', focusSkills:['Programming Languages','Libraries & Frameworks','Databases','Developer Tools','Machine Learning & AI'], projectTags:['node','express','api','backend','full stack','mongodb','postgresql','socket.io','real-time'] },
    { match: ['full stack','fullstack','software engineer','sde','swe'], label:'Software Engineer (Full Stack)', summary:'Computer Science undergraduate with internship and project experience building end-to-end products across frontend, backend, data, and AI-powered workflows, with a strong focus on real deployed applications.', focusSkills:['Programming Languages','Libraries & Frameworks','Databases','Developer Tools','Machine Learning & AI'], projectTags:['full stack','react','node','api','ai','product','postgresql','mongodb'] },
    { match: ['mobile','android','react native','flutter','app'], label:'Mobile App Developer', summary:'Computer Science undergraduate with hands-on mobile development experience building native/cross-platform apps, real-time features, and practical user-facing workflows.', focusSkills:['Programming Languages','Libraries & Frameworks','Databases','Developer Tools','Machine Learning & AI'], projectTags:['mobile','react native','flutter','expo','app','android','pwa'] },
    { match: ['data analyst','analytics','analyst'], label:'Data Analyst', summary:'Computer Science undergraduate with Flipkart internship experience working on real-world datasets, EDA, feature engineering, and data-driven model evaluation using Python analytics tooling.', focusSkills:['Programming Languages','Machine Learning & AI','Libraries & Frameworks','Databases','Developer Tools'], projectTags:['data','python','ml','analytics','charts','eda'] }
  ];

  function pickRolePreset(roleText){
    const r = (roleText||'').toLowerCase();
    let best = ROLE_PRESETS[3], bestScore = -1;
    for(const p of ROLE_PRESETS){
      let sc = 0;
      p.match.forEach(k => { if(r.includes(k)) sc += 2 + k.length/10; });
      if(sc > bestScore){ bestScore = sc; best = p; }
    }
    return bestScore > 0 ? best : ROLE_PRESETS[3];
  }

  function extractKeywords(text){
    const stop = new Set(['and','the','for','with','you','will','are','our','job','role','years','year','experience','work','team','using','use','build','building','good','strong','knowledge','skills','skill','ability','plus','from','that','this','have','has','into','your','their','etc','such','including','requirements','responsibilities','description','about','candidate','looking','required','preferred']);
    return [...new Set((text||'').toLowerCase().replace(/[^a-z0-9+#.\s]/g,' ').split(/\s+/).filter(w=>w.length>2 && !stop.has(w)))];
  }

  function scoreProject(project, preset, keywords){
    const hay = [project.name, project.one, ...(project.bullets||[]), project.tech, ...(project.tags||[])].join(' ').toLowerCase();
    let s = 0;
    preset.projectTags.forEach(t => { if(hay.includes(t.toLowerCase())) s += 3; });
    keywords.forEach(k => { if(hay.includes(k)) s += 1.2; });
    // small boost for deployed/live projects
    if(project.live) s += 0.4;
    return s;
  }

  function scoreSkillGroup(name, items, preset, keywords){
    const hay = (name+' '+items.join(' ')).toLowerCase();
    let s = 0;
    const idx = preset.focusSkills.indexOf(name);
    if(idx !== -1) s += (preset.focusSkills.length - idx) * 2;
    keywords.forEach(k => { if(hay.includes(k)) s += 1; });
    return s;
  }

  function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  function buildSuggestions(role, jd, preset, rankedProjects, matchedKeywords, missingKeywords){
    const lines = [];
    lines.push(`Target role detected: ${preset.label}.`);
    lines.push(`Top projects selected: ${rankedProjects.slice(0,4).map(p=>p.name).join(', ')}.`);
    if(matchedKeywords.length) lines.push(`Matched JD/profile keywords: ${matchedKeywords.slice(0,12).join(', ')}.`);
    if(missingKeywords.length) lines.push(`Keywords to consider adding honestly (only if true): ${missingKeywords.slice(0,8).join(', ')}.`);
    lines.push('Edit suggestion: keep the summary role-specific and move the most relevant 3-4 projects to the top.');
    lines.push('Edit suggestion: mirror the JD language in skills/bullets where it matches your real experience (don\'t invent).');
    if((jd||'').length < 40) lines.push('Tip: paste a full job description for a better match score and sharper suggestions.');
    return lines.map(l=>`* ${l}`).join('\n');
  }

  function getTailorSections(){
    const defs = ['summary','education','experience','skills','projects','certifications','achievements'];
    const out = {};
    defs.forEach(k=>{
      const el = document.querySelector(`#sec-toggles input[data-sec="${k}"]`);
      out[k] = el ? el.checked : true;
    });
    return out;
  }

  function renderTailoredResume(model){
    const p = model;
    const sec = p.sections || getTailorSections();
    const skillsHtml = p.skillGroups.map(g=>`<div class="r-skill"><b>${esc(g.name)}:</b> ${esc(g.items.join(', '))}</div>`).join('');
    const projHtml = p.projects.map(pr=>{
      const links = [pr.live?`Live: ${esc(pr.live)}`:'', pr.github?`GitHub: ${esc(pr.github)}`:''].filter(Boolean).join(' | ');
      return `<div class="r-item">
        <div class="r-item-title">${esc(pr.name)} <span style="font-weight:400;color:#444">| ${esc(pr.tech)}</span></div>
        <div class="r-meta">${esc(pr.dates)}${links?` | ${links}`:''}</div>
        <ul>${pr.bullets.slice(0,2).map(b=>`<li>${esc(b)}</li>`).join('')}</ul>
      </div>`;
    }).join('');
    const expHtml = p.experience.map(ex=>`<div class="r-item">
      <div class="r-item-title">${esc(ex.title)}</div>
      <div class="r-meta">${esc(ex.company)} | ${esc(ex.dates)}</div>
      <ul>${ex.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>
    </div>`).join('');

    const parts = [];
    parts.push(`<h1>${esc(p.name)}</h1>`);
    parts.push(`<div class="r-role">Target Role: ${esc(p.targetRole || p.presetLabel)}</div>`);
    parts.push(`<div class="r-contact">${esc(p.phone)} | ${esc(p.email)} | ${esc(p.linkedin)} | ${esc(p.github)}</div>`);
    if(sec.summary){ parts.push(`<div class="r-sec">Professional Summary</div><div class="r-text">${esc(p.summary)}</div>`); }
    if(sec.education){ parts.push(`<div class="r-sec">Education</div><div class="r-item"><div class="r-item-title">${esc(p.education.school)}</div><div class="r-meta">${esc(p.education.degree)} | ${esc(p.education.dates)}</div><div class="r-text">${esc(p.education.cgpa)}</div></div>`); }
    if(sec.experience){ parts.push(`<div class="r-sec">Experience</div>${expHtml}`); }
    if(sec.skills){ parts.push(`<div class="r-sec">Technical Skills</div>${skillsHtml}`); }
    if(sec.projects){ parts.push(`<div class="r-sec">Projects (Selected for Role)</div>${projHtml}`); }
    if(sec.certifications){ parts.push(`<div class="r-sec">Certifications</div><div class="r-text">${esc(p.certs)}</div>`); }
    if(sec.achievements){ parts.push(`<div class="r-sec">Achievements</div><ul>${p.achievements.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>`); }
    return parts.join('\n');
  }

  function generateTailored(){
    const role = ($('#tailor-role')?.value || '').trim();
    const jd = ($('#tailor-jd')?.value || '').trim();
    const preset = pickRolePreset(role + ' ' + jd);
    const keywords = extractKeywords(role + ' ' + jd);

    const ranked = MASTER_RESUME.projects.map(p=>({p, s:scoreProject(p,preset,keywords)})).sort((a,b)=>b.s-a.s);
    const selected = ranked.slice(0,6).map(x=>x.p);
    const also = ranked.slice(6,9).map(x=>x.p.name);

    const skillGroups = Object.entries(MASTER_RESUME.skills).map(([name, items])=>({name, items, s:scoreSkillGroup(name,items,preset,keywords)}))
      .sort((a,b)=>b.s-a.s)
      .map(g=>({name:g.name, items:g.items}));

    // score
    const hayAll = JSON.stringify(MASTER_RESUME).toLowerCase();
    const matchedKeywords = keywords.filter(k=>hayAll.includes(k));
    const missingKeywords = keywords.filter(k=>!hayAll.includes(k) && k.length>3).slice(0,12);
    const base = 45;
    const score = Math.max(35, Math.min(96, Math.round(base + matchedKeywords.length*2.2 + Math.min(20, ranked[0]?.s || 0))));

    const summary = preset.summary + (also.length ? ` Additional relevant projects include ${also.join(', ')}.` : '');

    const model = {
      name: MASTER_RESUME.name,
      phone: MASTER_RESUME.phone,
      email: MASTER_RESUME.email,
      linkedin: MASTER_RESUME.linkedin,
      github: MASTER_RESUME.github,
      targetRole: role || preset.label,
      presetLabel: preset.label,
      summary,
      education: MASTER_RESUME.education,
      experience: MASTER_RESUME.experience,
      skillGroups,
      projects: selected,
      certs: MASTER_RESUME.certs,
      achievements: MASTER_RESUME.achievements,
      sections: getTailorSections()
    };

    const preview = $('#tailor-preview');
    const scoreNum = $('#score-num');
    const scoreSub = $('#score-sub');
    const sugg = $('#tailor-suggestions');
    if(preview) preview.innerHTML = renderTailoredResume(model);
    if(scoreNum) scoreNum.textContent = score + '%';
    if(scoreSub) scoreSub.textContent = `preset: ${preset.label}  ${selected.length} projects selected`;
    if(sugg) sugg.textContent = buildSuggestions(role, jd, preset, selected, matchedKeywords, missingKeywords);

    window.__lastTailoredResume = { model, html: preview ? preview.innerHTML : '' };
    return model;
  }

  function downloadTailored(){
    if(!window.__lastTailoredResume) generateTailored();
    const { model, html } = window.__lastTailoredResume || {};
    const doc = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(model?.name||'Resume')} - Tailored Resume</title>
    <style>body{font-family:Georgia,'Times New Roman',serif;margin:28px;color:#111;max-width:900px}
    h1{font-size:28px;margin:0 0 4px;font-family:Arial,Helvetica,sans-serif}
    .r-role{font-size:12px;color:#333;margin-bottom:4px;font-family:Arial,Helvetica,sans-serif}
    .r-contact{font-size:11px;color:#333;margin-bottom:10px;line-height:1.6;font-family:Arial,Helvetica,sans-serif}
    .r-sec{font-size:13px;font-weight:700;border-bottom:1px solid #555;margin:14px 0 6px;padding-bottom:2px;font-family:Arial,Helvetica,sans-serif;text-transform:uppercase}
    .r-item{margin-bottom:8px}.r-item-title{font-size:12px;font-weight:700;font-family:Arial,Helvetica,sans-serif}
    .r-meta{font-size:10.5px;color:#444;margin:1px 0 3px;font-style:italic}
    .r-text,.r-skill,li{font-size:11px;line-height:1.55;color:#222}
    ul{margin:4px 0 0 18px} li{margin:2px 0}.r-skill b{font-family:Arial,Helvetica,sans-serif}
    @media print{body{margin:14mm}}</style></head><body>${html}</body></html>`;
    const blob = new Blob([doc], {type:'text/html'});
    const a = document.createElement('a');
    const safeRole = (model?.targetRole || 'role').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40) || 'role';
    a.href = URL.createObjectURL(blob);
    a.download = `Jathin_Lalith_Dachepalli_${safeRole}_Resume.html`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
  }

  function printTailored(){
    if(!window.__lastTailoredResume) generateTailored();
    const { model, html } = window.__lastTailoredResume || {};
    const w = window.open('', '_blank');
    if(!w){ alert('Popup blocked. Use Download .html then open/print it.'); return; }
    w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(model?.name||'Resume')} - Tailored Resume</title>
    <style>body{font-family:Georgia,'Times New Roman',serif;margin:24px;color:#111;max-width:900px}
    h1{font-size:28px;margin:0 0 4px;font-family:Arial,Helvetica,sans-serif}
    .r-role{font-size:12px;color:#333;margin-bottom:4px;font-family:Arial,Helvetica,sans-serif}
    .r-contact{font-size:11px;color:#333;margin-bottom:10px;line-height:1.6;font-family:Arial,Helvetica,sans-serif}
    .r-sec{font-size:13px;font-weight:700;border-bottom:1px solid #555;margin:14px 0 6px;padding-bottom:2px;font-family:Arial,Helvetica,sans-serif;text-transform:uppercase}
    .r-item{margin-bottom:8px}.r-item-title{font-size:12px;font-weight:700;font-family:Arial,Helvetica,sans-serif}
    .r-meta{font-size:10.5px;color:#444;margin:1px 0 3px;font-style:italic}
    .r-text,.r-skill,li{font-size:11px;line-height:1.55;color:#222}
    ul{margin:4px 0 0 18px} li{margin:2px 0}.r-skill b{font-family:Arial,Helvetica,sans-serif}
    @media print{body{margin:14mm}}</style></head><body>${html}<script>window.onload=()=>{window.print();}<\/script></body></html>`);
    w.document.close();
  }

  $('#btn-tailor-generate')?.addEventListener('click', generateTailored);
  $('#btn-tailor-download')?.addEventListener('click', downloadTailored);
  $('#btn-tailor-print')?.addEventListener('click', printTailored);
  $('#btn-tailor-sample')?.addEventListener('click', ()=>{
    $('#tailor-role').value = 'AI / ML Engineer Intern';
    $('#tailor-jd').value = 'Looking for an AI/ML intern with strong Python skills, experience in machine learning, data preprocessing, EDA, feature engineering, model training and evaluation. Familiarity with scikit-learn, pandas, numpy, TensorFlow, and deploying ML solutions is a plus. Good problem solving and communication skills.';
    generateTailored();
  });
  $('#btn-tailor-reset')?.addEventListener('click', ()=>{
    $('#tailor-role').value=''; $('#tailor-jd').value='';
    $('#score-num').textContent='--'; $('#score-sub').textContent='enter a role and generate';
    $('#tailor-suggestions').textContent='Suggestions will appear here.';
    $('#tailor-preview').innerHTML='<div class="muted small">Generated resume preview will appear here.</div>';
    window.__lastTailoredResume = null;
  });
  // Re-render when section toggles change (keeps selections intact)
  $$('#sec-toggles input[type="checkbox"]').forEach(cb => cb.addEventListener('change', ()=>{
    if(window.__lastTailoredResume && window.__lastTailoredResume.model){
      window.__lastTailoredResume.model.sections = getTailorSections();
      const html = renderTailoredResume(window.__lastTailoredResume.model);
      $('#tailor-preview').innerHTML = html;
      window.__lastTailoredResume.html = html;
    }
  }));

  /* ---------- misc ---------- */
  updateEmptyState();
})();
