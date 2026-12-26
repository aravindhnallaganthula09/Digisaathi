const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const C = require('../js/core.js'), D = require('../js/content.js');
const memory = initial=>({data:{...initial},getItem(k){return this.data[k]??null;},setItem(k,v){this.data[k]=v;}});
test('all three languages have seven modules, three slides and valid quiz answers',()=>{
  for(const lang of C.LANGS){
    assert.equal(D.MODULE_NAMES[lang].length,7);
    assert.equal(D.MODULE_DESCS[lang].length,7);
    for(const slides of D.SLIDES[lang]){
      assert.equal(slides.length,3); assert.equal(slides[2].type,'quiz');
      assert.equal(slides[0].type,'info');assert.equal(slides[1].type,'info');
      assert.ok(slides[2].options[slides[2].answer]);
    }
  }
});
test('audio files exist and only point to unmodified information slides',()=>{
  assert.equal(Object.keys(D.AUDIO).length,11);
  for(const [key,p] of Object.entries(D.AUDIO)){
    const [lang,m,s]=key.split('-'); assert.equal(D.SLIDES[lang][m][s].type,'info');
    assert.ok(fs.statSync(path.join(__dirname,'..',p)).size>0);
  }
  for(const key of ['te-3-1','te-6-0','te-6-1'])assert.equal(D.AUDIO[key],undefined);
});
test('invalid and duplicate values are sanitized',()=>{
  const p=C.normalize({lang:'xx',completed:[0,0,1,-1,9,'2'],positions:{0:2,2:3,3:1},last:0,practice:[0,0,8],large:'yes'});
  assert.deepEqual(p,{lang:null,completed:[0,1],positions:{3:1},practice:[0],large:false,last:null});
});
test('legacy localStorage keys are migrated',()=>{
  const p=C.load(memory({'lang-v2':'te','completed-modules-v2':'[0,2]'}));
  assert.equal(p.lang,'te');assert.deepEqual(p.completed,[0,2]);
});
test('storage round trip and blocked storage',()=>{
  const s=memory();assert.equal(C.save(s,{lang:'hi',completed:[1]}),true);assert.deepEqual(C.load(s).completed,[1]);
  const broken={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}};
  assert.equal(C.load(broken).completed.length,0);assert.equal(C.save(broken,{}),false);
});
test('lesson positions persist and the last visited module is suggested',()=>{
  let p=C.markStep({lang:'en'},4,1);
  assert.equal(p.positions[4],1);assert.equal(C.nextModule(p),4);
  p=C.markStep(p,4,2);assert.equal(p.positions[4],2);
});
test('incorrect answers do not complete lessons; correct answers are counted once',()=>{
  const p=C.markStep({},2,2);const wrong=C.complete(p,2,false);
  assert.deepEqual(wrong.completed,[]);const right=C.complete(wrong,2,true);
  assert.deepEqual(right.completed,[2]);assert.equal(right.positions[2],undefined);
  assert.deepEqual(C.complete(right,2,true).completed,[2]);assert.equal(C.score(right),14);
});
test('all seven lessons reaches 100 percent and no next module',()=>{
  let p={};for(let i=0;i<7;i++)p=C.complete(p,i,true);
  assert.equal(C.score(p),100);assert.equal(C.nextModule(p),null);
});
test('practice records only correct, unique activity IDs',()=>{
  let p=C.markPractice({},0,false);assert.deepEqual(p.practice,[]);
  p=C.markPractice(p,0,true);p=C.markPractice(p,0,true);p=C.markPractice(p,8,true);
  assert.deepEqual(p.practice,[0]);
});
test('search and completion filters cooperate',()=>{
  const n=D.MODULE_NAMES.en,d=D.MODULE_DESCS.en,p={completed:[4]};
  assert.deepEqual(C.filterModules(n,d,p,'bank','done').map(m=>m.i),[4]);
  assert.equal(C.filterModules(n,d,p,'bank','todo').length,0);
  assert.deepEqual(C.filterModules(n,d,p,'  INTERNET ').map(m=>m.i),[1,4]);
});
