// Injected by scripts/check.sh into a copy of the page served from localhost by scripts/offline-server.py.
// Checks the service worker and its cache, then posts the results back to the server.
{const w=new Image();w.src='/__wait?'+Date.now();document.body.append(w)}  // holds the load event until results are posted
(async()=>{
 const r=[],ok=(c,m)=>r.push((c?'ok   ':'FAIL ')+m);
 try{
  const reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,j)=>setTimeout(()=>j(new Error('service worker never became ready')),15000))]);
  ok(!!reg.active,'service worker installs and activates');
  const keys=await caches.keys();const c=await caches.open(keys.find(k=>k.startsWith('litwindows-')));
  const need=['index.html','fonts/fonts.css','fonts/fraunces-latin.woff2','fonts/nunito-sans-latin.woff2','icons/icon-192.png','manifest.webmanifest'];
  const miss=[];for(const n of need)if(!await c.match(n))miss.push(n);
  ok(!miss.length,'offline cache holds the page, fonts, icons and manifest'+(miss.length?' (missing: '+miss.join(', ')+')':''));
  const m=await (await fetch('manifest.webmanifest')).json();
  ok(m.icons.some(i=>i.sizes==='512x512'&&i.purpose==='maskable')&&m.icons.some(i=>i.sizes==='192x192'),'manifest has 192px and maskable 512px icons');
  const f1=await document.fonts.load('600 20px Fraunces'),f2=await document.fonts.load('700 16px "Nunito Sans"');
  ok(f1.length>0&&f2.length>0&&[...f1,...f2].every(f=>f.status==='loaded'),'self-hosted fonts load');
 }catch(err){r.push('FAIL '+err.message)}
 await fetch('/__result',{method:'POST',body:r.join('\n')});
})();
