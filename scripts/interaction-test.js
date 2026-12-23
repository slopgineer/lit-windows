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

  // tap a day in the week view
  const dayBtn=i=>wk()[i].querySelector('button[data-day]');
  ok(wk().every(li=>{const b=li.querySelector('button');return b&&b.getAttribute('aria-expanded')==='false'&&b.getBoundingClientRect().height>=44})&&$('dayView').hidden,'each day in the week view is a 44px button, nothing open at first');
  dayBtn(6).click();
  ok(!$('dayView').hidden&&dayBtn(6).getAttribute('aria-expanded')==='true'&&document.activeElement===dayBtn(6),'tapping today opens its look-back, focus stays on the day');
  const dv=()=>$('dayView').textContent;
  ok(dv().includes($('tx-kind').textContent)&&dv().includes($('tx-common').textContent)&&/One step toward understanding: done/.test(dv())&&/One kind act: not done/.test(dv()),'the look-back shows that day\'s prompts and which were done');
  ok(/Nothing in your notebook from this day/.test(dv()),'an empty day says so');
  $('g1').value='Look-back <em>entry</em>';$('jform').requestSubmit();
  ok(!$('dayView').hidden&&$('dayView').textContent.includes('Look-back <em>entry</em>')&&!$('dayView').querySelector('em'),'a new notebook entry appears in the open look-back, escaped');
  dayBtn(5).click();
  ok(dayBtn(5).getAttribute('aria-expanded')==='true'&&dayBtn(6).getAttribute('aria-expanded')==='false'&&!dv().includes('Look-back'),'tapping another day switches to it');
  ok(/^[A-Z]/.test($('dvH').textContent)&&$('dayView').getAttribute('aria-labelledby')==='dvH','the look-back is a region named by its date');
  dayBtn(5).click();
  ok($('dayView').hidden&&dayBtn(5).getAttribute('aria-expanded')==='false','tapping the open day again closes it');
  dayBtn(6).click();$('dvClose').click();
  ok($('dayView').hidden&&document.activeElement===dayBtn(6),'Close hides it and returns focus to the day');
  ok(/^\d{4}-\d{2}-\d{2}$/.test(dayBtn(5).dataset.day)&&dayBtn(5).dataset.day<dayBtn(6).dataset.day,'days are keyed by date, oldest first');
  { const d=document.querySelector('#entries button[data-del]');if(d){d.click();d.click()} }

  // evening reminder text to copy
  ok($('today').contains($('remind'))&&$('remind').tagName==='DETAILS'&&!$('remind').open,'evening reminder is a closed disclosure in Today');
  ok($('remText').readOnly&&/What went well today\?/.test($('remText').value)&&/https:\/\/slopgineer\.github\.io\/lit-windows\/$/.test($('remText').value),'reminder text is read-only and links back to the page');
  ok(/doesn't send notifications/.test($('remind').textContent),'the reminder says plainly that the page sends no notifications');
  $('remind').open=true;$('remCopy').click();await wait(30);
  ok($('remMsg').textContent.length>0,'copying the reminder reports what happened');
  $('remind').open=false;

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
  ok($('fform').hidden,'stopping early does not offer the reflection');

  // stopping once the last circle has begun offers the reflection too (the first 25 breaths run instantly)
  { let n=0;window.setTimeout=(f,ms,...a)=>realTimeout(f,n++<25?0:ms,...a);
    $('bStart').click();
    for(let i=0;i<200&&!document.querySelector('#circles li:last-child.now');i++)await wait(5);
    window.setTimeout=realTimeout;
    ok(document.querySelector('#circles li:last-child.now')&&$('fform').hidden,'the session reaches the last circle with no reflection yet');
    $('bStop').click();
    ok(!$('fform').hidden&&/reached the last circle/.test($('phrase').textContent)&&$('orbTxt').textContent==='Ready','stopping in the last circle offers the reflection');
    $('fskip').click(); }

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
  ok(cites.some(c=>/Gaertner & Dovidio, 2000, Reducing Intergroup Bias/.test(c))&&[...document.querySelectorAll('#ev h4')].some(h=>/bigger "we"/.test(h.textContent)),'shared-identity evidence is cited');
  ok(/Eyal, Steffel & Epley, 2018/.test(($('ask')||{}).textContent||'')&&$('talk').contains($('ask')),'"Ask, don\'t guess" callout sits in the conversation guide, cited');
  ok($('good').contains($('savour'))&&/Bryant & Veroff, 2007/.test($('savour').textContent)&&/tell someone/.test($('savour').textContent),'savouring note in the notebook section, cited');
  // guess, then see
  const gb=(i,j)=>document.querySelector(`#guessCards button[data-g="${i}"][data-o="${j}"]`);
  ok(document.querySelectorAll('#guessCards .ask').length===2&&document.querySelectorAll('#guessCards [role=group] button').length===6&&$('ga0').textContent===''&&$('ga0').getAttribute('aria-live')==='polite','two guess cards with three answers each, answers hidden at first');
  gb(0,1).click();
  ok(/^Not quite\. Too high/.test($('ga0').textContent)&&gb(0,1).getAttribute('aria-pressed')==='true'&&$('ga1').textContent==='','a wrong guess reveals the finding gently, only for that card');
  gb(0,0).click();
  ok(/^You got it\./.test($('ga0').textContent)&&gb(0,1).getAttribute('aria-pressed')==='false'&&gb(0,0).getAttribute('aria-pressed')==='true','changing the guess updates the answer and the pressed state');
  gb(1,2).click();
  ok(/^You got it\. Many of them did/.test($('ga1').textContent),'second card reveals its finding');
  ok(/Mernyk, Pink, Druckman & Willer, 2022, Proceedings/.test($('guess').textContent)&&/Voelkel et al\., 2024, Science/.test($('guess').textContent)&&!/Lees/.test($('guess').textContent),'guess cards cite Mernyk and Voelkel only');
  ok(!/\d+ ?%/.test($('guess').textContent),'guess cards quote no percentages');
  ok([...document.querySelectorAll('#swap [role=row]')].some(r=>/What do you actually think/.test(r.textContent)),'swap table has the ask-don\'t-guess row');

  // printable one-page guide
  ok($('sheetWrap').hidden&&$('sheetToggle').getAttribute('aria-expanded')==='false'&&$('sheetToggle').textContent==='Show the one-page version'&&!document.body.classList.contains('print-sheet'),'one-page guide starts closed');
  $('sheetToggle').click();
  ok(!$('sheetWrap').hidden&&$('sheetToggle').getAttribute('aria-expanded')==='true'&&$('sheetToggle').textContent==='Hide the one-page version'&&document.body.classList.contains('print-sheet'),'showing it marks the page to print only the sheet');
  ok(document.querySelectorAll('#sheet ol li').length===5&&document.querySelectorAll('#sheet tbody tr').length===6&&/Ask, don't guess/.test($('sheet').textContent)&&/Eyal, Steffel & Epley, 2018/.test($('sheet').textContent)&&/slopgineer\.github\.io\/lit-windows/.test($('sheet').textContent),'the sheet holds the five moves, six swaps, the ask tip and the address');
  const printRules=[...document.styleSheets].flatMap(s=>{try{return [...s.cssRules]}catch(e){return []}}).filter(r=>r.media&&/print/.test(r.media.mediaText)).map(r=>r.cssText).join(' ');
  ok(/print-sheet/.test(printRules)&&/display: none/.test(printRules),'a print stylesheet hides everything but the open sheet');
  { const rp=window.print;let n=0;window.print=()=>{n++;throw new Error('refused')};$('sheetPrint').click();window.print=rp;
    ok(n===1,'Print calls window.print and survives a refusal'); }
  $('sheetToggle').click();
  ok($('sheetWrap').hidden&&!document.body.classList.contains('print-sheet'),'hiding it restores normal printing');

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

  // for you: best possible self with a 10-minute timer
  ok(document.querySelector('.jump a[href="#self"]')&&$('bpsClock').textContent==='10:00'&&$('bpsGo').textContent==='Start the 10-minute timer'&&$('bpsReset').hidden,'best possible self starts with a 10:00 timer and a section link');
  $('bpsCopy').click();await wait(10);
  ok(/Write something first/.test($('bpsCopied').textContent),'copying an empty page asks for writing first');
  const realNow=Date.now;
  $('bpsGo').click();
  ok($('bpsGo').textContent==='Pause'&&/ten minutes/.test($('bpsMsg').textContent)&&!$('bpsReset').hidden,'starting the timer announces it and offers Pause and Reset');
  Date.now=()=>realNow()+4*60e3;await wait(300);
  ok(/^[56]:\d\d$/.test($('bpsClock').textContent),'the timer counts down by the clock ('+$('bpsClock').textContent+')');
  $('bpsGo').click();
  const paused=$('bpsClock').textContent;
  Date.now=()=>realNow()+8*60e3;await wait(300);
  ok($('bpsGo').textContent==='Resume'&&$('bpsClock').textContent===paused,'Pause stops the countdown and offers Resume');
  $('bpsGo').click();$('bpsGo').focus();
  Date.now=()=>realNow()+20*60e3;await wait(300);
  ok($('bpsClock').textContent==='0:00'&&/Ten minutes are up/.test($('bpsMsg').textContent)&&$('bpsGo').hidden,'when time is up it says so gently and hides the start button');
  ok(document.activeElement===$('bpsReset'),'focus moves to Reset if it was on the hidden button');
  Date.now=realNow;
  $('bpsReset').click();
  ok($('bpsClock').textContent==='10:00'&&!$('bpsGo').hidden&&$('bpsReset').hidden&&document.activeElement===$('bpsGo'),'Reset returns to 10:00 with focus on Start');
  ok(/King, 2001/.test($('bps').textContent)&&/Meevissen, Peters & Alberts, 2011/.test($('bps').textContent),'best possible self is cited');
  ok(!/bps/i.test(localStorage.getItem('litwindows.v1')||''),'nothing from best possible self is stored');

  // for you: a kinder voice (self-compassion break)
  ok($('kvN').textContent==='Step 1 of 4'&&/hard for you right now/.test($('kvT').textContent)&&$('kvAgain').hidden,'self-compassion break starts at step 1');
  $('kvNext').click();
  ok(/This is a hard moment/.test($('kvT').textContent)&&!$('kvAgain').hidden,'Next names the hard moment');
  $('kvNext').click();
  ok(/Other people feel this too/.test($('kvT').textContent),'then common humanity');
  $('kvNext').click();
  ok(/If you like/.test($('kvT').textContent)&&$('kvNext').textContent==='Finish','then a kind sentence, with touch optional, and Finish');
  $('kvNext').click();
  ok($('kvN').textContent==='Done'&&$('kvNext').hidden&&document.activeElement===$('kvAgain'),'finishing moves focus to Start over');
  $('kvAgain').click();
  ok($('kvN').textContent==='Step 1 of 4'&&document.activeElement===$('kvNext'),'Start over returns to step 1');
  ok($('imN').textContent==='Step 1 of 4','the two step-through exercises keep separate places');
  ok(/Neff & Germer, 2013, Journal of Clinical Psychology/.test($('kv').textContent),'self-compassion break is cited');
  const careLink=$('kv').querySelector('a[href="#care"]');
  ok(careLink&&$('care')&&/988/.test($('care').textContent),'self-compassion break links to the crisis note');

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
  ok($('bpsGo').textContent==='Empezar los 10 minutos'&&$('bpsH').textContent==='Tu mejor yo posible','best possible self in Spanish');
  ok(/^Piensa en algo/.test($('kvT').textContent)&&$('kvN').textContent==='Paso 1 de 4'&&$('kvNext').textContent==='Siguiente','self-compassion break in Spanish');
  ok(/^Así es\. Demasiado altas/.test($('ga0').textContent)&&gb(0,0).textContent==='Demasiado altas'&&gb(0,0).getAttribute('aria-pressed')==='true'&&/Voelkel et al\., 2024, Science/.test($('guess').textContent),'guess cards switch to Spanish, keeping the answers and citations');
  dayBtn(6).click();
  ok(/Un acto amable: (hecho|sin hacer)/.test($('dayView').textContent)&&$('dvClose').textContent==='Cerrar'&&$('dayView').textContent.includes($('tx-kind').textContent),'day look-back in Spanish, with the Spanish prompts');
  $('dvClose').click();
  ok(/^Lit windows: un momento/.test($('remText').value)&&/\?lang=es$/.test($('remText').value),'reminder text in Spanish links to the Spanish page');
  ok(/^Hablar cuando pensamos distinto/.test($('sheet').textContent)&&/Simplemente te equivocas/.test($('sheet').textContent)&&/lit-windows\/\?lang=es$/.test($('sheet').textContent)&&$('sheetToggle').textContent==='Mostrar la versión de una página','one-page guide in Spanish');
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

  // accessibility: every control has a name; nothing jumps the tab order; text contrast in both themes
  const ctrls=[...document.querySelectorAll('button,a[href],input,textarea,summary')];
  const nameOf=el=>(el.getAttribute('aria-label')||(el.labels&&el.labels[0]&&el.labels[0].textContent)||el.textContent||'').trim();
  const unnamed=ctrls.filter(el=>!nameOf(el));
  ok(!unnamed.length,'every button, link, field and summary has an accessible name'+(unnamed.length?' (missing: '+unnamed.map(e=>e.id||e.tagName).join(', ')+')':''));
  ok(![...document.querySelectorAll('[tabindex]')].some(el=>Number(el.getAttribute('tabindex'))>0),'no positive tabindex');
  ok(!$('preview').closest('[aria-live]')&&!$('apPreview').closest('[aria-live]'),'letter and apology previews are not live regions (no re-reading on every keystroke)');
  dayBtn(6).click();$('remind').open=true;$('sheetToggle').click(); // include the day look-back, the reminder and the printable sheet in the contrast audit
  const probe=document.createElement('div');document.body.append(probe);
  const rgb=s=>{const m=s.match(/[\d.]+/g)||[0,0,0,0];return [+m[0],+m[1],+m[2],m.length>3?+m[3]:1]};
  const lum=([r,g,b])=>{const f=c=>{c/=255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
  const over=(fg,bg)=>{const a=fg[3];return [0,1,2].map(i=>fg[i]*a+bg[i]*(1-a))};
  const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
  const resolve=v=>{probe.style.background=v;return rgb(getComputedStyle(probe).backgroundColor)};
  // the background behind an element: the nearest solid background, or both ends of the sky gradient in the header
  const bgsOf=el=>{for(let n=el;n;n=n.parentElement){const cs=getComputedStyle(n);
   if(n.classList&&n.classList.contains('hero'))return [resolve('var(--sky1)'),resolve('var(--sky2)')];
   const c=rgb(cs.backgroundColor);if(c[3]>0.5)return [c]}return [[255,255,255]]};
  const audit=theme=>{
   document.documentElement.dataset.theme=theme;
   const bad=[];let seen=0;
   document.querySelectorAll('body *').forEach(el=>{
    if(el.closest('script,style,svg,.orb,#__t,.sr')||!el.getClientRects().length)return;
    const txt=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!txt)return;
    const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0)return;
    seen++;
    const size=parseFloat(cs.fontSize),bold=+cs.fontWeight>=700,large=size>=24||(bold&&size>=18.66);
    for(const bg of bgsOf(el)){const r=ratio(over(rgb(cs.color),bg),bg);
     if(r<(large?3:4.5)){bad.push(`${el.tagName.toLowerCase()}${el.id?'#'+el.id:''}${el.className&&typeof el.className==='string'?'.'+el.className.split(' ')[0]:''} "${el.textContent.trim().slice(0,24)}" ${r.toFixed(2)}`);break}}
   });
   ok(seen>150,`contrast audit looked at ${seen} text elements in the ${theme} theme`);
   return bad};
  for(const theme of ['light','dark']){const bad=audit(theme);ok(!bad.length,`text contrast at least 4.5:1 (3:1 for large text) in the ${theme} theme`+(bad.length?': '+bad.slice(0,8).join('; '):''))}
  // the keyboard focus ring stands out (3:1) against the band behind it, on light and dark bands in both themes
  for(const theme of ['light','dark']){
   document.documentElement.dataset.theme=theme;
   const weak=[];let checked=0;
   for(const sel of ['#bStart','#lcopy','#apCopy','#imNext','.jump a','#langs button']){
    const el=document.querySelector(sel);if(!el)continue;
    el.focus();if(!el.matches(':focus-visible'))continue;checked++;
    const cs=getComputedStyle(el),col=rgb(cs.outlineColor);
    for(const bg of bgsOf(el.parentElement)){const rr=ratio(col,bg);if(rr<3){weak.push(sel+' '+rr.toFixed(2));break}}
    el.blur()}
   ok(checked>=4&&!weak.length,`focus ring has 3:1 contrast in the ${theme} theme (${checked} checked)`+(weak.length?': '+weak.join('; '):''));
   const faint=[...document.querySelectorAll('input:not([type=checkbox]),textarea')].filter(el=>{const cs=getComputedStyle(el);return ratio(rgb(cs.borderTopColor),rgb(cs.backgroundColor))<3}).map(el=>el.id);
   ok(!faint.length,`text field borders have 3:1 contrast in the ${theme} theme`+(faint.length?': '+faint.join(', '):''))}
  delete document.documentElement.dataset.theme;probe.remove();
  localStorage.removeItem('litwindows.v1');
 }catch(err){r.push('FAIL exception: '+err.message)}
 const o=document.createElement('pre');o.id='__t';o.textContent=r.join('\n');document.body.append(o);
});
