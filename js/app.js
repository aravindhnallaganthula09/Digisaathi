/* DigiSaathi browser application. No backend, account, API keys, or runtime packages. */
(function () {
  'use strict';
  const D = window.DigiContent, C = window.DigiCore, L = window.DigiLocales;
  const app = document.getElementById('app');
  const live = document.getElementById('live');
  const storage = {
    getItem(key) { return window.localStorage.getItem(key); },
    setItem(key, value) { window.localStorage.setItem(key, value); }
  };
  let progress = C.load(storage), canSave = true;
  let page = 'learn', active = null, step = 0, answer = null, correct = false;
  let practiceIndex = null, practiceAnswer = null, practiceCorrect = false;
  let query = '', filter = 'all';
  let audio = null, speech = null, voiceNote = '', playing = false, voiceToken = 0;
  const nav = [['learn','⌂','dashboard'],['practice','✎','practice'],['badges','★','achievements'],['guide','♧','guide'],['settings','⚙','settings']];
  const lang = () => progress.lang || 'en';
  const t = () => ({...D.UI[lang()], ...L[lang()]});
  const names = () => D.MODULE_NAMES[lang()];
  const slides = () => D.SLIDES[lang()][active];
  const tr = (key) => t()[key] || key;
  const h = (value) => String(value ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const currentPercent = () => C.score(progress);
  const statusKey = i => progress.completed.includes(i) ? 'done' : Object.prototype.hasOwnProperty.call(progress.positions,i) ? 'inProgress' : 'notStarted';
  const statusClass = i => progress.completed.includes(i) ? '' : Object.prototype.hasOwnProperty.call(progress.positions,i) ? 'started' : 'todo';
  const icon = (i) => '<span class="module-icon" style="--iconbg:'+D.COLORS[i]+'22" aria-hidden="true">'+D.EMOJI[i]+'</span>';
  function persist() { canSave = C.save(storage, progress); }
  function announce(message) { live.textContent = ''; requestAnimationFrame(()=>{ live.textContent = message; }); }
  function focusMain() {
    const main = document.getElementById('main');
    main?.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
  }
  function focusAction(action, i) {
    const s = '[data-action="'+action+'"]'+(i==null?'':'[data-i="'+i+'"]');
    app.querySelector(s)?.focus({preventScroll:true});
  }
  function btn(label, action, cls='primary', attrs='') { return '<button type="button" class="'+cls+'" data-action="'+action+'" '+attrs+'>'+h(label)+'</button>'; }
  function bar(pct, label) {
    return '<div class="mini" role="progressbar" aria-label="'+h(label)+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><span style="width:'+pct+'%"></span></div>';
  }
  function header() {
    const online = navigator.onLine;
    return '<header class="header"><button class="brand" data-action="nav" data-page="learn"><img src="assets/icons/icon-192.png" alt=""><span><strong>DigiSaathi</strong><small>'+h(tr('tagline'))+'</small></span></button>'+
      '<div class="header-controls"><span class="connection" id="connection" aria-label="'+h(tr('connection'))+'"><span class="dot '+(online?'':'offline')+'"></span><span>'+h(tr(online?'online':'offline'))+'</span></span>'+
      '<label class="sr-only" for="language">'+h(tr('language'))+'</label><select id="language" class="language-select" data-control="language"><option value="en" lang="en" '+(lang()==='en'?'selected':'')+'>English</option><option value="hi" lang="hi" '+(lang()==='hi'?'selected':'')+'>हिन्दी</option><option value="te" lang="te" '+(lang()==='te'?'selected':'')+'>తెలుగు</option></select></div></header>';
  }
  function sidebar() {
    const current = page==='lesson' ? 'learn' : page==='practice-detail' ? 'practice' : page;
    return '<aside class="sidebar"><nav class="side-nav" aria-label="'+h(tr('overview'))+'">'+nav.map(([route,ico,key])=>
      '<button class="nav-button '+(route===current?'active':'')+'" data-action="nav" data-page="'+route+'" '+(route===current?'aria-current="page"':'')+'><span class="nav-icon" aria-hidden="true">'+ico+'</span><span>'+h(tr(key))+'</span></button>').join('')+
      '</nav><div class="sidebar-bottom"><div class="side-progress"><small>'+h(tr('progress'))+'</small><strong>'+currentPercent()+'%</strong>'+bar(currentPercent(),tr('progress'))+'<small>'+progress.completed.length+' / 7 '+h(tr('lessonsDone'))+'</small></div></div></aside>';
  }
  function footer() {
    return '<footer class="footer"><span>DigiSaathi · '+h(tr('foot'))+'</span><span>'+h(canSave?tr('saved'):tr('notSaved'))+'</span></footer>';
  }
  function render(focus = false) {
    document.documentElement.lang = lang();
    document.body.classList.toggle('large-text', progress.large);
    const view = page==='lesson' ? lesson() : page==='practice-detail' ? practiceDetail() : page==='practice' ? practicePage() : page==='badges' ? badges() : page==='guide' ? guide() : page==='settings' ? settings() : dashboard();
    app.innerHTML = '<div class="layout">'+header()+sidebar()+'<main id="main" tabindex="-1">'+(!canSave?'<p class="audio-note" id="storage-warning" role="status">'+h(tr('notSaved'))+'</p>':'')+view+footer()+'</main></div>';
    document.title = 'DigiSaathi | '+(page==='lesson'?names()[active]:page==='practice-detail'?tr('practice'):tr(nav.find(n=>n[0]===page)?.[2]||'dashboard'));
    if (focus) focusMain();
  }
  function stat(emoji, count, label) {
    return '<div class="stat"><span class="stat-icon" aria-hidden="true">'+emoji+'</span><div><strong>'+count+'</strong><small>'+h(label)+'</small></div></div>';
  }
  function dashboard() {
    const next = C.nextModule(progress);
    return '<div class="page-head"><div><h1>'+h(tr('overview'))+'</h1><p>'+h(tr('welcomeSub'))+'</p></div></div>'+
    (!progress.lang?'<section class="language-banner"><p>Choose your language · अपनी भाषा चुनें · మీ భాషను ఎంచుకోండి</p><div class="lang-options"><button data-action="language" data-lang="en" lang="en">English</button><button data-action="language" data-lang="hi" lang="hi">हिन्दी</button><button data-action="language" data-lang="te" lang="te">తెలుగు</button></div></section>':'')+
    '<section class="hero"><div class="hero-copy"><p class="eyebrow">'+h(tr('appName'))+' · '+h(tr('tagline'))+'</p><h2>'+h(tr('greeting'))+'</h2><p>'+h(tr('intro'))+'</p>'+
    btn(next===null?tr('review'):progress.last!==null||progress.completed.length?tr('continue'):tr('start'),next===null?'review':'open-module','primary',next===null?'':'data-i="'+next+'"')+
    '</div><div class="hero-visual"><div class="progress-card"><small>'+h(tr('progress'))+'</small><strong>'+currentPercent()+'%</strong>'+bar(currentPercent(),tr('progress'))+'<p class="progress-caption">'+progress.completed.length+' / 7 '+h(tr('lessonsDone'))+'</p></div></div></section>'+
    '<div class="stats-grid">'+stat('✓',progress.completed.length+'/7',tr('completed'))+stat('★',progress.completed.length,tr('badges'))+stat('✎',progress.practice.length+'/3',tr('practiceDone'))+'</div>'+
    '<div class="section-head" id="modules-heading"><h2>'+h(tr('lessons'))+'</h2><span class="connection">7 '+h(tr('lesson'))+'</span></div>'+
    '<div class="controls"><div class="filters" role="group" aria-label="'+h(tr('status'))+'">'+[['all','all'],['todo','todo'],['done','completed']].map(([f,k])=>'<button class="filter" data-action="filter" data-filter="'+f+'" aria-pressed="'+(filter===f)+'">'+h(tr(k))+'</button>').join('')+'</div>'+
    '<label class="search-box"><span aria-hidden="true">⌕</span><input type="search" id="search" placeholder="'+h(tr('search'))+'" aria-label="'+h(tr('search'))+'" value="'+h(query)+'" autocomplete="off"></label></div>'+
    '<div id="module-grid" class="module-grid" aria-labelledby="modules-heading">'+moduleCards()+'</div>'+
    '<div class="callout"><div><h3>'+h(tr('practiceTitle'))+'</h3><p>'+h(tr('practicePrompt'))+'</p></div>'+btn(tr('practice'),'nav','secondary','data-page="practice"')+'</div>';
  }
  function moduleCards() {
    const matches=C.filterModules(names(),D.MODULE_DESCS[lang()],progress,query,filter);
    return matches.length?matches.map(({i,name,desc})=>
      '<button class="module-card" data-action="open-module" data-i="'+i+'" aria-label="'+h(name+' — '+tr(statusKey(i)))+'"><div class="card-top">'+icon(i)+'<span class="status '+statusClass(i)+'">'+h(tr(statusKey(i)))+'</span></div><h3>'+h(name)+'</h3><p>'+h(desc)+'</p><div class="card-bottom"><span>'+h(tr('steps'))+'</span><span class="arrow" aria-hidden="true">→</span></div></button>').join(''):
      '<p class="empty" role="status">'+h(tr('noResults'))+'</p>';
  }
  function quizButtons(options, picked, right, action) {
    return '<div class="quiz-options" role="group" aria-label="'+h(tr('chooseOption'))+'">'+options.map((opt,i)=>{
      const selected = picked===i, klass = selected?(right?'correct':'wrong'):'';
      return '<button type="button" class="quiz-option '+klass+'" data-action="'+action+'" data-i="'+i+'" aria-pressed="'+selected+'"><span class="option-letter" aria-hidden="true">'+String.fromCharCode(65+i)+'</span><span>'+h(opt)+'</span></button>';
    }).join('')+'</div>';
  }
  function lesson() {
    const slide = slides()[step], quiz = slide.type==='quiz', pct = (step+1)/slides().length*100;
    const recorded = !!D.AUDIO[lang()+'-'+active+'-'+step];
    return '<div class="lesson-wrap">'+btn('← '+tr('goHome'),'nav','ghost','data-page="learn"')+
      '<div class="lesson-heading"><h1>'+h(names()[active])+'</h1><p>'+h(tr('lesson'))+' '+(active+1)+' / 7 · '+(step+1)+' / '+slides().length+'</p></div>'+
      '<div class="stepper" role="progressbar" aria-label="'+h(tr('progress'))+'" aria-valuenow="'+Math.round(pct)+'" aria-valuemin="0" aria-valuemax="100">'+slides().map((_,i)=>'<div class="'+(i<=step?'active':'')+'"></div>').join('')+'</div>'+
      '<article class="lesson-card">'+(!quiz?'<div class="lesson-illustration" style="--iconbg:'+D.COLORS[active]+'22" aria-hidden="true">'+h(slide.emoji)+'</div>':'')+
      '<div class="lesson-body">'+(quiz?
      '<div class="lesson-meta"><small>'+h(tr('quizTitle'))+'</small></div><h2>'+h(slide.q)+'</h2><p class="reading">'+h(tr('quizInstruction'))+'</p>'+quizButtons(slide.options,answer,correct,'quiz')+
      (answer!==null?'<div class="feedback '+(correct?'':'bad')+'" role="status">'+h(tr(correct?'correct':'wrong'))+'</div>':''):
      '<div class="lesson-meta"><small>'+h(tr('lesson'))+' '+(step+1)+'</small><div><button class="audio-button" data-action="audio" aria-pressed="'+playing+'">'+(playing?'■':'▶')+' '+h(tr(playing?'stopListen':'listen'))+'</button> <span class="audio-label">'+h(tr(recorded?'recorded':'deviceVoice'))+'</span></div></div><h2>'+h(slide.title)+'</h2><p class="reading">'+h(slide.body)+'</p>'+
      (active===6&&step===1?'<a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">cybercrime.gov.in ↗</a>':'')+
      (voiceNote?'<p class="audio-note" role="status">'+h(voiceNote)+'</p>':''))+
      '</div></article><div class="lesson-actions">'+btn('← '+tr('back'),'prev','ghost',step===0?'disabled':'')+
      btn(tr(step===slides().length-1?'finish':'next')+' →',step===slides().length-1?'finish':'next','primary',quiz&&!correct?'disabled':'')+'</div></div>';
  }
  function practicePage() {
    return '<div class="page-head"><div><h1>'+h(tr('practiceTitle'))+'</h1><p>'+h(tr('practiceIntro'))+'</p></div></div><div class="practice-grid">'+t().scenarios.map((s,i)=>
      '<article class="panel practice-card"><div class="card-top"><span class="module-icon" aria-hidden="true">'+s.icon+'</span><span class="status '+(progress.practice.includes(i)?'':'todo')+'">'+h(tr(progress.practice.includes(i)?'done':'notStarted'))+'</span></div><h2>'+h(s.title)+'</h2><p>'+h(s.context)+'</p>'+btn(tr('start'),'open-practice','secondary','data-i="'+i+'"')+'</article>').join('')+'</div>';
  }
  function practiceDetail() {
    const s=t().scenarios[practiceIndex];
    return '<div class="practice-detail">'+btn('← '+tr('practice'),'nav','ghost','data-page="practice"')+'<div class="lesson-heading"><h1>'+h(s.title)+'</h1><p>'+h(tr('practiceLabel'))+' · '+(practiceIndex+1)+'/3</p></div>'+
      '<article class="lesson-card"><div class="lesson-body"><p class="reading">'+h(s.context)+'</p><div class="demo-bubble"><span aria-hidden="true">'+s.icon+'</span> '+h(s.demo)+'</div><h2>'+h(tr('pick'))+'</h2>'+quizButtons(s.options,practiceAnswer,practiceCorrect,'practice-answer')+
      (practiceAnswer!==null?'<div class="feedback '+(practiceCorrect?'':'bad')+'" role="status">'+h(tr(practiceCorrect?'pass':'fail')+' '+(practiceCorrect?s.feedback:tr('retry')))+'</div>':'')+'</div></article><div class="lesson-actions">'+btn(tr('startOver'),'open-practice','ghost','data-i="'+practiceIndex+'"')+btn(tr(practiceIndex===2?'practice':'nextPractice')+' →',practiceIndex===2?'nav':'open-practice','primary',(practiceIndex===2?'data-page="practice"':'data-i="'+(practiceIndex+1)+'"')+(practiceCorrect?'':' disabled'))+'</div></div>';
  }
  function badges() {
    return '<div class="page-head"><div><h1>'+h(tr('achievements'))+'</h1><p>'+h(tr('badgeIntro'))+'</p></div></div><div class="stats-grid" style="margin-bottom:20px">'+stat('★',progress.completed.length+'/7',tr('badges'))+stat('✓',currentPercent()+'%',tr('progress'))+stat('✎',progress.practice.length+'/3',tr('practiceDone'))+'</div>'+
      '<div class="badge-grid">'+names().map((name,i)=>'<article class="panel badge-card '+(progress.completed.includes(i)?'':'locked')+'">'+icon(i)+'<h3>'+h(name)+'</h3><span class="status '+(progress.completed.includes(i)?'':'todo')+'">'+h(tr(progress.completed.includes(i)?'earned':'locked'))+'</span>'+btn(tr(progress.completed.includes(i)?'review':'start'),'open-module','secondary','data-i="'+i+'"')+'</article>').join('')+'</div>';
  }
  function guide() {
    return '<div class="page-head"><div><h1>'+h(tr('guide'))+'</h1><p>'+h(tr('guideIntro'))+'</p></div></div><div class="guide-grid">'+t().guideTitles.map((title,i)=>'<article class="panel guide-card"><span class="guide-icon" aria-hidden="true">'+['🔐','🔎','⚠️','🆘'][i]+'</span><h2>'+h(title)+'</h2><p>'+h(t().guideBodies[i])+'</p>'+(i===3?'<a class="secondary" href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">'+h(tr('openResource'))+' ↗</a>':'')+'</article>').join('')+'</div>';
  }
  function settings() {
    return '<div class="page-head"><div><h1>'+h(tr('settings'))+'</h1></div></div><div class="settings-grid">'+
    '<section class="panel settings-panel"><h2>'+h(tr('language'))+'</h2><p>'+h(tr('languageHint'))+'</p><div class="lang-options"><button lang="en" data-action="language" data-lang="en" aria-pressed="'+(lang()==='en')+'">English</button><button lang="hi" data-action="language" data-lang="hi" aria-pressed="'+(lang()==='hi')+'">हिन्दी</button><button lang="te" data-action="language" data-lang="te" aria-pressed="'+(lang()==='te')+'">తెలుగు</button></div><div class="setting-row"><div><h2>'+h(tr('large'))+'</h2><p>'+h(tr('largeHint'))+'</p></div><label class="switch"><input type="checkbox" id="large" '+(progress.large?'checked':'')+' aria-label="'+h(tr('large'))+'"></label></div></section>'+
    '<section class="panel settings-panel"><h2>'+h(tr('personal'))+'</h2><p>'+h(tr('resetHint'))+'</p>'+btn(tr('reset'),'reset','danger')+'<p>'+h(tr(canSave?'saved':'notSaved'))+'</p></section>'+
    '<section class="panel settings-panel"><h2>'+h(tr('about'))+'</h2><p>'+h(tr('aboutText'))+'</p><h2>'+h(tr('team'))+'</h2><div class="team">'+D.MAKERS.map(m=>'<span>'+h(m)+'</span>').join('')+'</div></section>'+
    '<section class="panel settings-panel"><h2>'+h(tr('privacy'))+'</h2><p>'+h(tr('privacyText'))+'</p><h2>'+h(tr('source'))+'</h2><p>'+h(tr('sourceHint'))+'</p><div class="resource-list"><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">National Cyber Crime Reporting Portal ↗</a><a href="https://www.india.gov.in/" target="_blank" rel="noopener noreferrer">National Portal of India ↗</a></div></section></div>';
  }
  function stopVoice() {
    voiceToken++;
    if(audio) { audio.onended=null;audio.onerror=null;audio.pause();audio=null; }
    if(speech) { speech.onend=null;speech.onerror=null;speech=null; }
    if(window.speechSynthesis) window.speechSynthesis.cancel();
    playing=false;
  }
  function clearVoice() { stopVoice(); voiceNote=''; }
  function voiceUpdate() { if(page==='lesson'){render();focusAction('audio');} }
  function speakText(token, slide) {
    if(token!==voiceToken || page!=='lesson') return;
    const synth = window.speechSynthesis;
    if(!synth || !window.SpeechSynthesisUtterance) {voiceNote=tr('noVoice');playing=false;voiceUpdate();return;}
    const available=synth.getVoices();
    const voice = available.find(v=>v.lang.toLowerCase()===lang()+'-in') || available.find(v=>v.lang.toLowerCase().split('-')[0]===lang());
    if(!voice){voiceNote=tr('noVoice');playing=false;voiceUpdate();return;}
    speech=new SpeechSynthesisUtterance(slide.title+'. '+slide.body);
    speech.voice=voice; speech.lang=voice.lang; speech.rate=.9;
    speech.onend=()=>{if(token===voiceToken){playing=false;speech=null;render();}};
    speech.onerror=()=>{if(token===voiceToken){playing=false;speech=null;voiceNote=tr('voiceError');render();}};
    playing=true;voiceUpdate();
    try{synth.speak(speech);}catch{playing=false;voiceNote=tr('voiceError');voiceUpdate();}
  }
  function toggleVoice() {
    if(playing){clearVoice();voiceUpdate();return;}
    clearVoice();
    const token=voiceToken, slide=slides()[step], src=D.AUDIO[lang()+'-'+active+'-'+step];
    if(slide.type!=='info') return;
    if(src) {
      audio=new Audio(src);
      let failed=false;
      const fallback=()=>{if(!failed && token===voiceToken){failed=true;if(audio){audio.onerror=null;audio.onended=null;audio.pause();audio=null;}playing=false;speakText(token,slide);}};
      audio.onended=()=>{if(token===voiceToken){playing=false;audio=null;render();}};
      audio.onerror=fallback;
      playing=true;voiceUpdate();
      audio.play().catch(fallback);
    } else speakText(token,slide);
  }
  // Browsers can populate their voice list asynchronously; asking for it on load helps.
  window.speechSynthesis?.getVoices();
  function navigate(target) {
    clearVoice();page=target;query='';filter='all';render(true);
  }
  function changeLanguage(value) {
    if(!C.LANGS.includes(value)) return;
    clearVoice();progress.lang=value;persist();query='';filter='all';answer=null;correct=false;practiceAnswer=null;practiceCorrect=false;render();
    app.querySelector('#language')?.focus({preventScroll:true});
    announce(tr('langLabel'));
  }
  function openModule(i) {
    if(!Number.isInteger(i)||i<0||i>=7) return;
    clearVoice();active=i;step=progress.positions[i]??0;answer=null;correct=false;page='lesson';
    progress=C.markStep(progress,active,step);persist();render(true);
  }
  function moveStep(delta) {
    if(page!=='lesson') return;
    if(delta>0&&slides()[step].type==='quiz'&&!correct) return;
    const next=step+delta;
    if(next<0 || next>=slides().length) return;
    clearVoice();step=next;answer=null;correct=false;
    progress=C.markStep(progress,active,step);persist();render(true);
  }
  function dialog(title,content,actions,extra='') {
    const previous=document.activeElement;
    const d=document.createElement('dialog');d.setAttribute('aria-labelledby','dialog-title');
    d.innerHTML=extra+'<h2 id="dialog-title">'+h(title)+'</h2><p>'+h(content)+'</p><div class="dialog-actions">'+actions+'</div>';
    document.body.append(d);
    d.addEventListener('close',()=>{d.remove();if(previous?.isConnected) previous.focus();else document.getElementById('main')?.focus();},{once:true});
    d.showModal();return d;
  }
  function finish() {
    if(page!=='lesson'||step!==slides().length-1||!correct||slides()[step].type!=='quiz')return;
    const wasDone=progress.completed.includes(active), name=names()[active], completedIndex=active;
    clearVoice();progress=C.complete(progress,active,true);persist();navigate('learn');
    dialog(tr(wasDone?'completedAlready':'earned'),wasDone?name:tr('earnedNow'),btn(tr('goHome'),'close-dialog'),icon(completedIndex));
    announce(tr(wasDone?'completedAlready':'earned'));
  }
  function resetDialog() {
    dialog(tr('reset'),tr('confirmReset'),btn(tr('cancel'),'close-dialog','ghost')+btn(tr('yesReset'),'confirm-reset','danger'));
  }
  function onClick(event) {
    const el=event.target.closest('[data-action]');
    if(!el || el.disabled) return;
    const action=el.dataset.action, i=Number(el.dataset.i);
    if(action==='nav') navigate(el.dataset.page);
    else if(action==='language') changeLanguage(el.dataset.lang);
    else if(action==='open-module') openModule(i);
    else if(action==='review'){document.getElementById('modules-heading')?.scrollIntoView({block:'start'});document.querySelector('.module-card')?.focus({preventScroll:true});}
    else if(action==='filter'){
      filter=el.dataset.filter;
      app.querySelectorAll('[data-action="filter"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
      document.getElementById('module-grid').innerHTML=moduleCards();
    }
    else if(action==='prev') moveStep(-1);
    else if(action==='next') moveStep(1);
    else if(action==='quiz'&&page==='lesson'&&slides()[step].type==='quiz'&&Number.isInteger(i)&&i>=0&&i<slides()[step].options.length){answer=i;correct=i===slides()[step].answer;render();focusAction('quiz',i);}
    else if(action==='audio'&&page==='lesson') toggleVoice();
    else if(action==='finish') finish();
    else if(action==='open-practice'&&Number.isInteger(i)&&i>=0&&i<3){clearVoice();practiceIndex=i;practiceAnswer=null;practiceCorrect=false;page='practice-detail';render(true);}
    else if(action==='practice-answer'&&page==='practice-detail'&&Number.isInteger(i)&&i>=0&&i<t().scenarios[practiceIndex].options.length){
      practiceAnswer=i;practiceCorrect=i===t().scenarios[practiceIndex].answer;
      if(practiceCorrect){progress=C.markPractice(progress,practiceIndex,true);persist();}
      render();focusAction('practice-answer',i);
    }
    else if(action==='close-dialog') el.closest('dialog')?.close();
    else if(action==='reset') resetDialog();
    else if(action==='confirm-reset'){
      el.closest('dialog')?.close();
      progress=C.normalize({lang:progress.lang,large:progress.large});persist();render(true);announce(tr('reset'));
    }
  }
  document.addEventListener('click',onClick);
  document.addEventListener('change',event=>{
    if(event.target.id==='language') changeLanguage(event.target.value);
    if(event.target.id==='large'){progress.large=event.target.checked;persist();render();document.getElementById('large')?.focus();}
  });
  document.addEventListener('input',event=>{
    if(event.target.id==='search'){query=event.target.value;document.getElementById('module-grid').innerHTML=moduleCards();}
  });
  function updateConnection(){
    const el=document.getElementById('connection');if(!el)return;
    el.querySelector('.dot').classList.toggle('offline',!navigator.onLine);el.lastElementChild.textContent=tr(navigator.onLine?'online':'offline');
  }
  window.addEventListener('online',updateConnection);window.addEventListener('offline',updateConnection);
  window.addEventListener('pagehide',stopVoice);
  persist();render();
  if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')){
    window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Offline cache could not be registered:',e.message)));
  }
})();
