import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900},isMobile:false,hasTouch:true});
 const failed=[];
 page.on('pageerror',e=>failed.push(e.message));
 await page.goto('http://127.0.0.1:8017/',{waitUntil:'domcontentloaded',timeout:15000});
 await page.waitForSelector('#app .layout, #app .welcome-learning',{timeout:10000});
 assert.match(await page.title(),/UaiBrain Línguas/);
 // First load is English; course switch is available under Idiomas.
 await page.locator('button[data-action="nav"][data-route="cursos"]:visible').first().click();
 await page.locator('button[data-action="select-course"][data-id="fr-pt-a1"]').first().click();
 assert.equal(await page.locator('html').getAttribute('lang'),'pt-BR');
 const fr=await page.locator('button[data-action="nav"][data-route="aprender"]:visible').first();await fr.click();
 if(await page.locator('button[data-action="begin-zero"]').count()) await page.locator('button[data-action="begin-zero"]').first().click();
 await page.locator('button[data-action="read-theory"]').first().click();
 assert.ok(await page.locator('[lang="fr-FR"]').count()>0,'Expected French passages with language tagging');
 await page.setViewportSize({width:390,height:844});
 await page.waitForTimeout(150);
 assert.ok((await page.locator('body').evaluate(e=>e.scrollWidth))<=395,'Mobile horizontal overflow');
 if(failed.length)throw Error('Page errors: '+failed.join('; '));
 console.log('PASS real Chromium: mobile page, switching to French, pt-BR UI and lang=fr-FR for examples, no horizontal overflow');
}finally{await browser.close();}
