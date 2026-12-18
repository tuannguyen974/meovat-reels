const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for (const [f,w,h,o] of [['avatar',1080,1080,'avatar-meo-vat-moi-ngay.png'],['cover',1640,624,'cover-meo-vat-moi-ngay.png']]){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
 await p.goto('file://'+__dirname+'/'+f+'.html');await p.waitForTimeout(500);
 await p.screenshot({path:__dirname+'/../'+o});}
await b.close();})();
