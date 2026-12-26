/* Optional end-to-end test. Run a local server first, then npm run test:browser.
   Install Playwright separately only if needed. */
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const {chromium} = require('playwright');
const url = process.env.APP_URL || 'http://127.0.0.1:8000/';
const screenshotDir = process.env.SCREENSHOT_DIR;
(async()=>{
 const browser=await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
 const context=await browser.newContext({viewport:{width:1440,height:1050}});
 const page=await context.newPage(), errors=[];
 page.on('pageerror',err=>errors.push(String(err)));
 const check=async (selector, message)=>assert.ok(await page.locator(selector).count(),message||selector);
 const click=async selector=>page.locator(selector).first().click();
 const go=async route=>click('.side-nav [data-page="'+route+'"]');
 const screenshot=async(name)=>{if(screenshotDir){fs.mkdirSync(screenshotDir,{recursive:true});await page.screenshot({path:path.join(screenshotDir,name),fullPage:true});}};
 try{
  await page.goto(url);await check('.module-card');
  assert.equal(await page.locator('.module-card').count(),7);
  await click('.language-banner [data-lang="en"]');
  await screenshot('dashboard.png');
  await page.locator('#search').fill('bank');
  assert.equal(await page.locator('.module-card').count(),1);
  await page.locator('#search').fill('');
  await click('[data-action="filter"][data-filter="done"]');await check('.empty');
  await click('[data-action="filter"][data-filter="all"]');
  // Resume the first module after leaving it and reloading.
  await click('.module-card[data-i="0"]');await click('[data-action="next"]');
  await go('learn');await page.reload();await click('.hero [data-action="open-module"]');
  assert.match(await page.locator('.lesson-body h2').innerText(),/Touchscreen/);
  await click('[data-action="next"]');
  assert.equal(await page.locator('[data-action="finish"]').isDisabled(),true);
  await click('[data-action="quiz"][data-i="0"]');
  assert.equal(await page.locator('[data-action="finish"]').isDisabled(),true);
  await click('[data-action="quiz"][data-i="1"]');
  await screenshot('quiz.png');
  await click('[data-action="finish"]');await check('dialog[open]');
  await click('[data-action="close-dialog"]');
  await go('badges');assert.equal(await page.locator('.badge-card:not(.locked)').count(),1);
  await go('practice');await click('[data-action="open-practice"][data-i="1"]');
  await click('[data-action="practice-answer"][data-i="0"]');await check('.feedback.bad');
  await click('[data-action="practice-answer"][data-i="1"]');
  await screenshot('practice.png');
  await go('practice');assert.equal(await page.locator('.practice-card .status:not(.todo)').count(),1);
  // Translate and check recorded audio metadata and playback.
  await page.locator('#language').selectOption('te');
  assert.equal(await page.locator('html').getAttribute('lang'),'te');
  await go('learn');await click('.module-card[data-i="1"]');
  await check('.audio-label');
  await click('[data-action="audio"]');
  await page.waitForFunction(()=>document.querySelector('[data-action="audio"]')?.getAttribute('aria-pressed')==='true');
  await page.waitForTimeout(500);
  await click('[data-action="audio"]');
  await go('learn');
  await page.locator('#language').selectOption('hi');
  assert.equal(await page.locator('html').getAttribute('lang'),'hi');
  await page.locator('#language').selectOption('en');
  // Finish remaining lessons and verify all badges are unlocked.
  const D=require('../js/content.js');
  for(let i=1;i<7;i++){
    await go('learn');await click('.module-card[data-i="'+i+'"]');
    while(await page.locator('[data-action="next"]').count())await click('[data-action="next"]');
    const right=D.SLIDES.en[i][2].answer;await click('[data-action="quiz"][data-i="'+right+'"]');
    await click('[data-action="finish"]');await click('[data-action="close-dialog"]');
  }
  await go('badges');assert.equal(await page.locator('.badge-card:not(.locked)').count(),7);
  // First online visit has pre-cached the app; core learning works after disconnect.
  await page.evaluate(()=>navigator.serviceWorker.ready);
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await context.setOffline(true);await page.reload();
  await check('.module-card');
  assert.match(await page.locator('#connection').innerText(),/Offline/);
  await click('.module-card[data-i="0"]');await check('.lesson-card');
  await context.setOffline(false);
  await go('settings');await page.locator('#large').check();assert.ok(await page.locator('body.large-text').count());
  await click('[data-action="reset"]');await click('[data-action="close-dialog"]');
  await go('badges');assert.equal(await page.locator('.badge-card:not(.locked)').count(),7);
  await go('settings');await click('[data-action="reset"]');await click('[data-action="confirm-reset"]');
  await page.reload();await go('badges');assert.equal(await page.locator('.badge-card:not(.locked)').count(),0);
  await go('settings');await page.locator('#large').uncheck();await go('learn');
  await page.setViewportSize({width:390,height:844});await screenshot('mobile.png');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true,'mobile horizontal overflow');
  await page.locator('#language').selectOption('te');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true,'Telugu mobile horizontal overflow');
  assert.deepEqual(errors,[]);
  console.log('PASS: dashboard, search, filter, resume, quiz, badges, all 7 lessons, practice, languages, audio controls, offline reload, settings, reset, mobile layout and no page errors.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
