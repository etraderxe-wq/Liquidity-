const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.goto('file://'+process.argv[2]+'/index.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
await p.locator('#story').screenshot({path:process.argv[2]+'/story.png'});await b.close();})();
