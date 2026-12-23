// Injected into a temporary copy of the page by scripts/check.sh. Writes results into #__t.
addEventListener('load',async()=>{
 const r=[],ok=(c,m)=>r.push((c?'ok   ':'FAIL ')+m);
 const $=id=>document.getElementById(id);
 const realTimeout=window.setTimeout.bind(window);
 const wait=ms=>new Promise(res=>realTimeout(res,ms));
 try{
  const b=()=>document.querySelector('button[data-t="kind"]');
  b().click();
  ok(b().getAttribute('aria-pressed')==='true','marking a task done toggles it');
  ok(/1 of 3/.test($('status').textContent),'status shows 1 of 3');
  ok(document.querySelectorAll('#scene .win.lit').length===7,'one task lights a third of the windows');
  $('g1').value='Test good thing <b>x</b>';
  $('jform').requestSubmit();
  const e=document.querySelector('#entries li ol li');
  ok(e&&e.textContent==='Test good thing <b>x</b>','journal saves and escapes text');
  ok(/2 of 3/.test($('status').textContent),'saving the journal completes task two');
  ok($('sGood').textContent==='1','good-things counter updates');
  ok($('sRun').textContent==='1','day run is 1');
  const d=document.querySelector('#entries button[data-del]');d.click();d.click();
  ok(!document.querySelector('#entries button[data-del]'),'delete needs two taps and works');
  $('lto').value='Ana';$('lform').dispatchEvent(new Event('input'));
  ok($('preview').textContent.startsWith('Dear Ana,'),'letter updates as you type');
  $('bStart').click();
  ok($('orbTxt').textContent==='Breathe in','meditation starts');
  ok(document.querySelector('.circles li.now')!==null,'current circle highlighted');
  ok($('fform').hidden,'no reflection prompt during the session');
  $('bStop').click();
  ok($('orbTxt').textContent==='Ready','meditation stops');

  // reflection after a full meditation (timers sped up so the 2.5-minute session ends quickly)
  document.querySelector('button[data-t="kind"]').click();
  document.querySelector('button[data-t="good"]').click();
  ok($('sDays').textContent==='0','unmarking every task leaves no practised day');
  window.setTimeout=(f,ms,...a)=>realTimeout(f,0,...a);
  $('bStart').click();
  for(let i=0;i<100&&$('fform').hidden;i++)await wait(10);
  window.setTimeout=realTimeout;
  ok(!$('fform').hidden,'reflection prompt appears when the session ends');
  $('fform').requestSubmit();
  ok(/word or two/.test($('fmsg').textContent),'empty reflection is not saved');
  $('feel').value='Calmer <i>now</i>';
  $('fform').requestSubmit();
  const f=document.querySelector('#entries .feel');
  ok(f&&/Calmer <i>now<\/i>$/.test(f.textContent),'reflection shows in the notebook, escaped');
  ok($('sDays').textContent==='0','a reflection alone does not count as a practised day');
  let saved={};try{saved=JSON.parse(localStorage.getItem('litwindows.v1'))}catch(err){}
  ok(saved&&saved.days&&Object.values(saved.days).some(x=>x&&x.feel&&x.feel.text==='Calmer <i>now</i>')&&Array.isArray(saved.journal),'reflection stored with the day, journal kept');
  $('fskip').click();
  ok($('fform').hidden,'Not now hides the reflection prompt');
  const fd=document.querySelector('#entries button[data-feel]');fd.click();fd.click();
  ok(!document.querySelector('#entries .feel'),'reflection can be deleted from the notebook');
  ok(document.activeElement===$('nbH'),'focus moves to the notebook heading after a delete');

  // section links
  const jump=[...document.querySelectorAll('.jump a')];
  ok(jump.length>=5&&jump.every(a=>document.getElementById(a.getAttribute('href').slice(1))),'every section link has a target');

  // week view
  const wk=()=>[...document.querySelectorAll('#week li')];
  ok(wk().length===7,'week view shows seven days');
  ok(wk()[6].classList.contains('now')&&wk()[6].getAttribute('aria-current')==='date','today is the last day and marked current');
  const litToday=()=>wk()[6].querySelectorAll('.wl.on').length;
  ok(litToday()===0,'no windows lit in the week view before any practice');
  document.querySelector('button[data-t="common"]').click();
  ok(litToday()===1&&/1 of 3 practices/.test(wk()[6].textContent),'week view lights a window per practice, with a text label');

  // show me another
  const txt=()=>$('tx-kind').textContent;
  const before=txt();
  document.querySelector('button[data-alt="kind"]').click();
  ok(txt()!==before,'Show me another changes the prompt');
  ok(document.activeElement===document.querySelector('button[data-alt="kind"]'),'focus stays on Show me another');
  ok(document.querySelector('button[data-t="common"]').getAttribute('aria-pressed')==='true','swapping keeps the done state');
  const swapped=txt();
  let st2={};try{st2=JSON.parse(localStorage.getItem('litwindows.v1'))}catch(err){}
  ok(Object.values(st2.days||{}).some(x=>x&&x.alt&&x.alt.kind===1),'the swapped prompt is remembered for today');
  ok($('sDays').textContent==='1','a swap alone does not change counts');

  // keep a copy / restore
  $('g1').value='Backup me';$('jform').requestSubmit();
  $('xText').click();await wait(30);
  ok(!$('xOut').hidden&&/1\. Backup me/.test($('xOut').value),'Copy as text shows a readable notebook');
  $('xCode').click();await wait(30);
  const code=$('xOut').value;
  ok(JSON.parse(code).app==='litwindows','backup code is valid JSON');
  $('xIn').value='not json';$('xRestore').click();
  ok(/doesn't look like/.test($('xMsg').textContent),'a bad code is rejected with a clear message');
  $('xIn').value='{"app":"other"}';$('xRestore').click();
  ok(/isn't from Lit windows/.test($('xMsg').textContent),'a code from another app is rejected');
  $('xIn').value=code;$('xRestore').click();
  ok(/Nothing new/.test($('xMsg').textContent),'restoring the same code adds nothing twice');
  localStorage.removeItem('litwindows.v1');
  const other=JSON.stringify({app:'litwindows',v:1,days:{'2020-01-02':{kind:true,good:'yes',feel:{text:'Old <b>day</b>',t:5}},'bad-key':{kind:true}},journal:[{d:'2020-01-02',t:7,items:['From my phone',3]},{t:8,items:[]}]});
  $('xIn').value=other;$('xRestore').click();
  ok(/1 notebook entry and 1 day/.test($('xMsg').textContent),'restore merges new entries and days: '+$('xMsg').textContent);
  ok([...document.querySelectorAll('#entries li')].some(li=>/From my phone/.test(li.textContent)),'restored entry appears in the notebook');
  ok([...document.querySelectorAll('#entries .feel')].some(x=>/Old <b>day<\/b>/.test(x.textContent)),'restored reflection appears, escaped');
  let st3={};try{st3=JSON.parse(localStorage.getItem('litwindows.v1'))}catch(err){}
  ok(st3.days['2020-01-02'].good===undefined&&!st3.days['bad-key'],'restore ignores wrong types and bad dates');
  ok($('sDays').textContent==='2','restored practised days count');

  // breath cue for screen readers
  $('cueSr').checked=true;$('bStart').click();
  ok($('cue').textContent==='Breathe in','breath cue announced when chosen');
  $('bStop').click();$('cueSr').checked=false;

  // content: each prompt list cycles fully with no duplicates; every citation names a year
  const MIN={kind:120,good:120,common:120}; // End state in ROADMAP.md: at least 120 per practice
  // cycle(id) presses "Show me another" until the prompt comes round again; returns the set of prompts and the step count
  const cycle=id=>{const first=$('tx-'+id).textContent,seen=new Set([first]);let steps=1;
   for(;steps<1000;steps++){document.querySelector(`button[data-alt="${id}"]`).click();const t=$('tx-'+id).textContent;if(t===first)break;seen.add(t)}
   return [seen,steps]};
  const CNT={},EN_PROMPTS={};
  for(const id of ['kind','good','common']){
   const [seen,steps]=cycle(id);CNT[id]=steps;EN_PROMPTS[id]=seen;
   ok(seen.size===steps&&steps>=MIN[id],`${id} prompts cycle with no duplicates, at least ${MIN[id]} (${steps})`);
   ok([...seen].every(t=>/[.?!]["”]?$/.test(t)&&t.length<=200),`${id} prompts are complete sentences under 200 characters`);
  }
  const cites=[...document.querySelectorAll('#ev cite')].map(c=>c.textContent);
  ok(cites.every(c=>/\b(19|20)\d\d\b/.test(c)),'every evidence entry cites a year');
  ok(cites.every(c=>c.split(';').every(s=>/\b(19|20)\d\d, \S/.test(s))),'every cited study names its journal after the year');
  ok(document.querySelectorAll('#ev h3.evg').length===4&&document.querySelectorAll('#ev ul.ev').length===4&&document.querySelectorAll('#ev li h4').length===cites.length,'evidence grouped under four theme headings');
  ok(cites.some(c=>/Kardas, Kumar & Epley, 2022/.test(c)),'deeper-conversation evidence is cited');
  ok(cites.some(c=>/Boothby & Bohns, 2021/.test(c))&&cites.some(c=>/Liu, Rim, Min & Min, 2023/.test(c)),'compliment and reaching-out evidence is cited');
  ok(cites.some(c=>/Dunn, Aknin & Norton, 2008, Science/.test(c)),'prosocial spending evidence is cited');
  ok(cites.some(c=>/Sturm et al., 2022, Emotion/.test(c)),'awe walk evidence is cited');
  ok(/Eyal, Steffel & Epley, 2018/.test(($('ask')||{}).textContent||'')&&$('talk').contains($('ask')),'"Ask, don\'t guess" callout sits in the conversation guide, cited');
  ok([...document.querySelectorAll('#swap [role=row]')].some(r=>/What do you actually think/.test(r.textContent)),'swap table has the ask-don\'t-guess row');

  // repair: apology builder and forgiveness steps
  ok(/^I'm sorry\. I snapped at you/.test($('apPreview').textContent),'apology preview shows example text when empty');
  $('apWhat').value='I forgot <your> birthday.';$('aform').dispatchEvent(new Event('input'));
  ok($('apPreview').textContent.startsWith("I'm sorry. I forgot <your> birthday.")&&!$('apPreview').querySelector('*'),'apology preview updates as you type, as plain text');
  ok(/That wasn't fair/.test($('apPreview').textContent),'empty apology fields still show their example');
  $('apCopy').click();await wait(30);
  ok($('apMsg').textContent.length>0,'copying the apology reports what happened');
  ok(document.querySelectorAll('#fsteps li').length===5&&document.querySelectorAll('#fsteps h4').length===5,'five forgiveness steps rendered');
  const rp=$('repair').textContent;
  ok(/Lewicki, Polin & Lount, 2016/.test(rp)&&/Wade, Hoyt, Kidwell & Worthington, 2014/.test(rp),'repair section cites its studies');
  ok(/isn't excusing/.test(rp)&&/don't owe anyone forgiveness/.test(rp),'repair section says forgiving is not excusing, and is never owed');
  ok(document.querySelector('.jump a[href="#repair"]'),'section links include Repair');

  // picture a good conversation (self-paced imagined contact)
  ok($('imN').textContent==='Step 1 of 4'&&/rarely spend time with/.test($('imT').textContent)&&$('imAgain').hidden,'imagined-contact exercise starts at step 1');
  $('imNext').click();
  ok($('imN').textContent==='Step 2 of 4'&&!$('imAgain').hidden,'Next advances and offers Start over');
  $('imNext').click();$('imNext').click();
  ok($('imNext').textContent==='Finish','last step offers Finish');
  $('imNext').click();
  ok($('imN').textContent==='Done'&&$('imNext').hidden&&document.activeElement===$('imAgain'),'finishing shows a closing line and moves focus to Start over');
  $('imAgain').click();
  ok($('imN').textContent==='Step 1 of 4'&&document.activeElement===$('imNext'),'Start over returns to step 1 with focus on Next');
  ok(/Miles & Crisp, 2014/.test($('imagine').textContent),'imagined-contact exercise is cited');

  // language: English by default; Spanish switch re-renders in place and keeps what was typed
  ok(document.documentElement.lang==='en'&&!$('langs').hidden&&document.querySelector('#langs button[data-lang="en"]').getAttribute('aria-pressed')==='true','English for an English browser, with a visible language switch');
  ok([...document.querySelectorAll('#langs button')].every(b=>b.getBoundingClientRect().height>=44)&&$('langs').getAttribute('aria-label')==='Language','language buttons are 44px tall and labelled as a group');
  const tags=[...document.querySelectorAll('[data-i18n],[data-i18n-ph],[data-i18n-aria]')];
  const snap=el=>[el.hasAttribute('data-i18n')?el.innerHTML:null,el.hasAttribute('data-i18n-ph')?el.placeholder:null,el.hasAttribute('data-i18n-aria')?el.getAttribute('aria-label'):null];
  const en0=new Map(tags.map(el=>[el,snap(el)]));
  $('lto').value='Ana';$('lform').dispatchEvent(new Event('input'));
  document.querySelector('#langs button[data-lang="es"]').click();
  ok(document.documentElement.lang==='es','choosing Español sets <html lang="es">');
  const same=tags.filter(el=>{const a=en0.get(el),b=snap(el);return a.some((v,i)=>v!==null&&v===b[i])&&el.getAttribute('data-i18n-ph')!=='lfromP'});
  ok(!same.length,'every tagged interface string has a Spanish version'+(same.length?' (missing: '+same.map(e=>e.getAttribute('data-i18n')||e.getAttribute('data-i18n-ph')||e.getAttribute('data-i18n-aria')).join(', ')+')':''));
  ok($('todayH').textContent==='Las tres de hoy'&&/^Hoy: \d de 3 hechas/.test($('status').textContent),'headings and status line switch to Spanish');
  ok(/Marcar como hecho|Hecho, gracias/.test(document.querySelector('button[data-t="kind"]').textContent)&&document.querySelector('button[data-alt]').textContent==='Muéstrame otra','task buttons switch to Spanish');
  ok($('preview').textContent.startsWith('Hola, Ana:')&&$('lto').value==='Ana','the letter switches language and keeps what was typed');
  ok(document.querySelector('#langs button[data-lang="es"]').getAttribute('aria-pressed')==='true','the switch shows Español as chosen');
  for(const id of ['kind','good','common']){
   const [seen,steps]=cycle(id);
   ok(steps===CNT[id]&&seen.size===steps&&[...seen].every(t=>!EN_PROMPTS[id].has(t)&&/[.?!]["”]?$/.test(t)&&t.length<=220),`${id} prompts in Spanish: same count as English (${steps}), no duplicates, all translated`);
  }
  ok(/Anótalo en el cuaderno de abajo\.$/.test($('tx-good').textContent),'the good-things prompt ends with the Spanish notebook hint');
  // section content
  ok(document.querySelector('#circles li b').textContent==='A ti'&&document.querySelectorAll('#circles li').length===5,'meditation circles in Spanish');
  ok(document.querySelector('#steps h3').textContent==='Pregunta primero'&&document.querySelector('#fsteps h4').textContent==='Nombra la herida','conversation and forgiveness steps in Spanish');
  ok(/Simplemente te equivocas/.test($('swap').textContent)&&document.querySelectorAll('#swap [role=row]').length===7&&/En vez de/.test($('swap').textContent),'phrase swaps in Spanish');
  ok(/^Piensa en un grupo/.test($('imT').textContent)&&$('imN').textContent==='Paso 1 de 4','imagined-contact steps in Spanish');
  const evEs=[...document.querySelectorAll('#ev cite')].map(c=>c.textContent);
  ok(document.querySelector('#ev h3.evg').textContent==='Amabilidad y generosidad'&&JSON.stringify(evEs)===JSON.stringify(cites),'evidence in Spanish, citations unchanged');
  $('bStart').click();
  ok(/^Que yo esté a salvo/.test($('phrase').textContent)&&$('orbTxt').textContent==='Inhala','meditation runs in Spanish');
  $('bStop').click();
  let st4={};try{st4=JSON.parse(localStorage.getItem('litwindows.v1'))}catch(err){}
  ok(st4.lang==='es'&&st4.days&&Array.isArray(st4.journal),'language choice saved as an extra field; days and journal kept');
  $('xCode').click();await wait(30);
  ok(!('lang' in JSON.parse($('xOut').value)),'backup code carries only notebook data');
  document.querySelector('#langs button[data-lang="en"]').click();
  ok(document.documentElement.lang==='en'&&$('todayH').textContent==='Today\'s three'&&$('preview').textContent.startsWith('Dear Ana,'),'switching back restores English');
  ok(tags.every(el=>JSON.stringify(snap(el))===JSON.stringify(en0.get(el))),'English text is restored exactly');
  localStorage.removeItem('litwindows.v1');
 }catch(err){r.push('FAIL exception: '+err.message)}
 const o=document.createElement('pre');o.id='__t';o.textContent=r.join('\n');document.body.append(o);
});
