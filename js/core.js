/* Pure progress and quiz logic. Also usable in Node tests. */
(function (root, factory) {
  const core = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  else root.DigiCore = core;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const LANGS = ['en', 'hi', 'te'];
  const TOTAL = 7;
  const KEY = 'digisaathi.progress.v3';
  const isModule = n => Number.isInteger(n) && n >= 0 && n < TOTAL;
  function normalize(value) {
    const v = value && typeof value === 'object' ? value : {};
    const completed = Array.isArray(v.completed) ? [...new Set(v.completed.filter(isModule))].sort((a,b)=>a-b) : [];
    const positions = {};
    for (let i = 0; i < TOTAL; i++) {
      const p = v.positions?.[i];
      if (Number.isInteger(p) && p >= 0 && p <= 2 && !completed.includes(i)) positions[i] = p;
    }
    return {
      lang: LANGS.includes(v.lang) ? v.lang : null,
      completed, positions,
      practice: Array.isArray(v.practice) ? [...new Set(v.practice.filter(n => Number.isInteger(n) && n >= 0 && n < 3))] : [],
      large: v.large === true,
      last: isModule(v.last) && !completed.includes(v.last) ? v.last : null
    };
  }
  function load(storage) {
    try {
      const current = storage.getItem(KEY);
      if (current) return normalize(JSON.parse(current));
      // Migrate the source prototype's localStorage keys if hosted at the same origin.
      let completed = [];
      try { completed = JSON.parse(storage.getItem('completed-modules-v2') || '[]'); } catch {}
      return normalize({lang: storage.getItem('lang-v2'), completed});
    } catch { return normalize({}); }
  }
  function save(storage, value) {
    try { storage.setItem(KEY, JSON.stringify(normalize(value))); return true; }
    catch { return false; }
  }
  function markStep(p, module, step) {
    const state = normalize(p);
    if (!isModule(module) || !Number.isInteger(step) || step < 0 || step > 2 || state.completed.includes(module)) return state;
    state.positions[module] = step;
    state.last = module;
    return state;
  }
  function complete(p, module, correct) {
    const state = normalize(p);
    if (!isModule(module) || correct !== true) return state;
    state.completed = [...new Set([...state.completed, module])].sort((a,b)=>a-b);
    delete state.positions[module];
    if (state.last === module) state.last = null;
    return state;
  }
  function markPractice(p, index, correct) {
    const state = normalize(p);
    if (correct === true && Number.isInteger(index) && index >= 0 && index < 3 && !state.practice.includes(index)) state.practice.push(index);
    return state;
  }
  function nextModule(p) {
    const s = normalize(p);
    return s.last ?? Array.from({length: TOTAL}, (_,i)=>i).find(i=>!s.completed.includes(i)) ?? null;
  }
  function score(p) { return Math.round(normalize(p).completed.length / TOTAL * 100); }
  function filterModules(names, descs, p, query='', filter='all') {
    const s = normalize(p), q = String(query).trim().toLocaleLowerCase();
    return names.map((name,i)=>({i,name,desc:descs[i]})).filter(m=>{
      const done = s.completed.includes(m.i);
      return (!q || (m.name+' '+m.desc).toLocaleLowerCase().includes(q)) &&
        (filter==='all' || (filter==='done' && done) || (filter==='todo' && !done));
    });
  }
  return {LANGS,TOTAL,KEY,normalize,load,save,markStep,complete,markPractice,nextModule,score,filterModules};
});
