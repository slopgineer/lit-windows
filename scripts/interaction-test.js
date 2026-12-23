// Injected into a temporary copy of the page by scripts/check.sh. Writes results into #__t.
addEventListener('load',()=>{
 const r=[],ok=(c,m)=>r.push((c?'ok   ':'FAIL ')+m);
 try{
  const b=()=>document.querySelector('button[data-t="kind"]');
  b().click();
  ok(b().getAttribute('aria-pressed')==='true','marking a task done toggles it');
  ok(/1 of 3/.test(document.getElementById('status').textContent),'status shows 1 of 3');
  ok(document.querySelectorAll('#scene .win.lit').length===7,'one task lights a third of the windows');
  document.getElementById('g1').value='Test good thing <b>x</b>';
  document.getElementById('jform').requestSubmit();
  const e=document.querySelector('#entries li ol li');
  ok(e&&e.textContent==='Test good thing <b>x</b>','journal saves and escapes text');
  ok(/2 of 3/.test(document.getElementById('status').textContent),'saving the journal completes task two');
  ok(document.getElementById('sGood').textContent==='1','good-things counter updates');
  ok(document.getElementById('sRun').textContent==='1','day run is 1');
  const d=document.querySelector('#entries button[data-del]');d.click();d.click();
  ok(!document.querySelector('#entries button[data-del]'),'delete needs two taps and works');
  document.getElementById('lto').value='Ana';document.getElementById('lform').dispatchEvent(new Event('input'));
  ok(document.getElementById('preview').textContent.startsWith('Dear Ana,'),'letter updates as you type');
  document.getElementById('bStart').click();
  ok(document.getElementById('orbTxt').textContent==='Breathe in','meditation starts');
  ok(document.querySelector('.circles li.now')!==null,'current circle highlighted');
  document.getElementById('bStop').click();
  ok(document.getElementById('orbTxt').textContent==='Ready','meditation stops');
  localStorage.removeItem('litwindows.v1');
 }catch(err){r.push('FAIL exception: '+err.message)}
 const o=document.createElement('pre');o.id='__t';o.textContent=r.join('\n');document.body.append(o);
});
