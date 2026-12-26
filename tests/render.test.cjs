/* A lightweight app-controller test with stubbed DOM/browser surfaces.
   It validates generated markup and click/change handlers, not browser layout. */
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const D=require('../js/content.js'), C=require('../js/core.js');
function harness(initial={}){
  const handlers={}, store={...initial}, grid={innerHTML:''}, live={textContent:''};
  const app={innerHTML:'',querySelector(){return null;},querySelectorAll(){return []}};
  const main={focus(){}};
  const body={classList:{toggle(){}},append(d){dialogs.push(d);}};
  const dialogs=[];
  const document={documentElement:{lang:'en'},body,activeElement:null,title:'',
    getElementById(id){return {app,live,main,'module-grid':grid}[id]||null;},
    querySelector(){return null;},
    addEventListener(type,fn){handlers[type]=fn;},
    createElement(){return {innerHTML:'',setAttribute(){},addEventListener(){},showModal(){this.open=true;},close(){this.open=false;},remove(){}};}
  };
  const localStorage={getItem(k){return store[k]??null;},setItem(k,v){store[k]=v;}};
  const window={localStorage,DigiContent:D,DigiCore:C,addEventListener(){},scrollTo(){}};
  const ctx=vm.createContext({window,document,navigator:{onLine:true},requestAnimationFrame:fn=>fn(),console,location:{protocol:'http:',hostname:'127.0.0.1'}});
  const src=name=>fs.readFileSync(path.join(__dirname,'..','js',name),'utf8');
  vm.runInContext(src('locales.js'),ctx);vm.runInContext(src('app.js'),ctx);
  const click=(action,dataset={})=>handlers.click({target:{closest(){return {dataset:{action,...dataset},disabled:false,closest(){return dialogs.at(-1)}}}}});
  return {app,grid,store,dialogs,doc:document,click,change:(id,value,checked)=>handlers.change({target:{id,value,checked}}),
    input:(value)=>handlers.input({target:{id:'search',value}}),state:()=>JSON.parse(store[C.KEY])};
}
test('dashboard renders seven lesson buttons, no undefined labels and all three languages',()=>{
  const a=harness();
  assert.equal((a.app.innerHTML.match(/class="module-card"/g)||[]).length,7);
  assert.match(a.app.innerHTML,/Choose your language/);assert.doesNotMatch(a.app.innerHTML,/undefined/);
  a.change('language','hi');assert.equal(a.doc.documentElement.lang,'hi');assert.match(a.app.innerHTML,/सीखें/);
  a.change('language','te');assert.equal(a.doc.documentElement.lang,'te');assert.match(a.app.innerHTML,/నేర్చుకోండి/);
});
test('query updates visible module results; done filter starts empty',()=>{
  const a=harness();
  a.input('bank');assert.equal((a.grid.innerHTML.match(/class="module-card"/g)||[]).length,1);
  a.click('filter',{filter:'done'});assert.match(a.grid.innerHTML,/No matching lessons/);
});
test('lesson resume and quiz gate prevent incorrect completion, save badge on correct answer',()=>{
  const a=harness();
  a.click('open-module',{i:'0'});assert.match(a.app.innerHTML,/The Power Button/);
  a.click('next');assert.match(a.app.innerHTML,/The Touchscreen/);
  a.click('nav',{page:'learn'});assert.equal(a.state().positions[0],1);
  a.click('open-module',{i:'0'});assert.match(a.app.innerHTML,/The Touchscreen/);
  a.click('next');assert.match(a.app.innerHTML,/data-action="finish" disabled/);
  a.click('quiz',{i:'0'});a.click('finish');assert.deepEqual(a.state().completed,[]);
  a.click('quiz',{i:'1'});a.click('finish');assert.deepEqual(a.state().completed,[0]);assert.equal(a.dialogs.at(-1).open,true);
  a.click('nav',{page:'badges'});assert.equal((a.app.innerHTML.match(/badge-card locked/g)||[]).length,6);
});
test('all practice scenarios render and only correct actions count',()=>{
  const a=harness();a.click('nav',{page:'practice'});assert.equal((a.app.innerHTML.match(/class="panel practice-card"/g)||[]).length,3);
  a.click('open-practice',{i:'1'});assert.match(a.app.innerHTML,/Spot a fake prize/);
  a.click('practice-answer',{i:'0'});assert.deepEqual(a.state().practice,[]);
  a.click('practice-answer',{i:'1'});assert.deepEqual(a.state().practice,[1]);assert.match(a.app.innerHTML,/warning sign/);
});
test('settings update large text and reset only learning progress after confirmation',()=>{
  const a=harness();a.change('language','te');a.click('open-module',{i:'2'});
  a.click('nav',{page:'settings'});a.change('large',null,true);
  assert.equal(a.state().large,true);a.click('reset');assert.equal(a.dialogs.at(-1).open,true);assert.equal(a.state().positions[2],0);
  a.click('confirm-reset');assert.deepEqual(a.state().positions,{});assert.equal(a.state().lang,'te');assert.equal(a.state().large,true);
});
test('safety guide and settings render official links and team credits',()=>{
  const a=harness();a.click('nav',{page:'guide'});assert.match(a.app.innerHTML,/https:\/\/cybercrime.gov.in\//);assert.match(a.app.innerHTML,/1930/);
  a.click('nav',{page:'settings'});for(const maker of D.MAKERS)assert.ok(a.app.innerHTML.includes(maker));
});
