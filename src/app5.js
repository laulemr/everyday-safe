/* ===== part 5: team challenge, sync, leads, onboarding, boot ===== */
const TEAM=[
 {q:'Q1',t:'Navigate ESQ',why:'Floor plans, routes and who needs help on the stairs.',items:['plan-09','evac-f01','mobility-f01'],act:'Walk to your second-nearest stairwell together after this meeting.'},
 {q:'Q2',t:'Hazard Detectives',why:'Find hazards, choose the strongest fix, and decide what to report.',items:['hazards-f01','hazmgmt-13','incidents-f01'],act:'Each of us checks one cord, power bar or blocked exit near our desks this week.'},
 {q:'Q3',t:'The Decision Room',why:'Who to call, and the words that keep speaking up safe.',items:['mix-f01','psych-23','care-23'],act:"Save ESQ Security's number, and thank one person this week for raising a concern."},
 {q:'Q4',t:'A Day at ESQ',why:'One evening that connects getting out, helping each other and heading home.',items:['case-late','final-f01'],act:"If you'll work late this season, check in with Security and plan your way home."}];
let TM=null;
function openTeam(qi){if(!BANK){toast('Loading questions…'); loadBank().then(()=>openTeam(qi)).catch(()=>toast("Couldn't load the questions.")); return;}
  TM={qi:qi==null?null:qi,i:0,rev:{},sc:null,prev:document.activeElement}; $('#team').hidden=false; setInert(true); document.body.style.overflow='hidden'; $('#tQuit').innerHTML=`${ic('x',20,2.6)}<span>Exit</span>`; teamRender();}
function closeTeam(){$('#team').hidden=true; setInert(false); document.body.style.overflow=''; const p=TM&&TM.prev; TM=null; render(); if(p&&p.focus&&document.contains(p)) p.focus();}
function teamScreens(t){const sc=[{k:'intro'}]; t.items.forEach((id,r)=>{const q=QB[id]; if(!q) return; const it=toItem(q); if(it.type==='branch'){sc.push({k:'setup',it,r}); it.nodes.forEach((n,j)=>sc.push({k:'node',it,n,j,r}));} else sc.push({k:'item',it,r});}); sc.push({k:'debrief'}); return sc;}
const LET='ABCDEFGH';
function teamRender(){const b=$('#tBody'), m=$('#tMain'), pv=$('#tPrev');
  if(TM.qi==null){const cur=Math.floor(new Date().getMonth()/3);
    $('#tTitle').textContent='Quarterly team challenge'; $('#tCount').textContent=''; pv.hidden=true; m.hidden=true;
    b.innerHTML=`<h2 class="tq" tabindex="-1">Quarterly team challenge</h2><p class="lead">15–20 minutes, projected on a screen. The team talks each round through, then you reveal the answer. No individual scores, and no one's personal answers are shown.</p><div class="qgrid">${TEAM.map((t,k)=>`<button type="button" class="qcard" data-q="${k}"><span class="eyebrow">${t.q}${k===cur?' · this quarter':''}</span><b style="font-size:22px">${t.t}</b><span class="muted">${t.why}</span></button>`).join('')}</div>`;
    $$('[data-q]',b).forEach(x=>x.onclick=()=>{TM.qi=+x.dataset.q; TM.sc=teamScreens(TEAM[TM.qi]); TM.i=0; TM.rev={}; teamRender();}); $('.tq',b).focus(); return;}
  const t=TEAM[TM.qi], s=TM.sc[TM.i], rv=!!TM.rev[TM.i], rounds=t.items.length; m.hidden=false; pv.hidden=false;
  $('#tTitle').textContent=`${t.q} · ${t.t}`; $('#tCount').textContent=s.r!=null?`Round ${s.r+1} of ${rounds}`:'';
  const disc='<p class="disc"><b>Talk it through:</b> what would you do, and why? Agree as a group before you reveal.</p>';
  let h='';
  if(s.k==='intro') h=`<p class="eyebrow">${t.q} · team challenge</p><h2 class="tq">${t.t}</h2><p class="lead">${t.why}</p><ol class="tlist"><li>${rounds} rounds. Read each situation aloud.</li><li>Discuss in pairs or as a group, then agree on an answer.</li><li>Reveal, and talk about why.</li><li>Finish with one action for this week.</li></ol>`;
  else if(s.k==='debrief') h=`<p class="eyebrow">Debrief</p><h2 class="tq">One action this week</h2><p class="disc">${t.act}</p><ol class="tlist"><li>What surprised us?</li><li>What would make the right move easier here at ESQ?</li></ol><p class="muted">Want to keep it fresh? Everyone's weekly Keep Ready episode practises the same skills, on their own.</p>`;
  else if(s.k==='setup') h=`<p class="eyebrow">Mini story · ${s.it.title}</p><h2 class="tq">${s.it.setup}</h2><p class="disc">Three decisions follow. For each one, agree on what you'd do.</p>`;
  else if(s.k==='node'){const best=s.n.choices.find(c=>c.good); h=`<p class="eyebrow">${s.it.title} · decision ${s.j+1}</p><h2 class="tq">${s.n.prompt}</h2><ul class="tlist">${s.n.choices.map((c,k)=>`<li class="${rv&&c.good?'ok':''}"><span><b>${LET[k]}.</b> ${c.t}${rv&&c.good?' <b>✓ strongest choice</b>':''}</span>${rv?`<span class="why">${c.consequence}</span>`:''}</li>`).join('')}</ul>${rv?'':disc}`;}
  else {const it=s.it;
    if(['choice','multi','dialogue'].includes(it.type)) h=`<p class="eyebrow">${it.type==='dialogue'?'What would you say?':it.type==='multi'?'Select all that apply':'Choose the best action'}</p><h2 class="tq">${it.q}</h2>${it.img2&&it.img2[0]==='plan'?`<figure class="vis plan-img"><img src="${VPLAN[it.img2[1]]}" alt="ESQ emergency floor plan."></figure>`:''}<ul class="tlist">${it.opts.map((o,k)=>`<li class="${rv&&o.ok?'ok':''}"><span><b>${LET[k]}.</b> ${o.t}${rv&&o.ok?' <b>✓</b>':''}</span>${rv&&o.fb?`<span class="why">${o.fb}</span>`:''}</li>`).join('')}</ul>${rv?(it.fb&&it.type==='multi'?`<p class="disc">${it.fb}</p>`:''):disc}`;
    else if(it.type==='sort') h=`<p class="eyebrow">Sort it · ${it.buckets.join(' · ')}</p><h2 class="tq">${it.q}</h2><ul class="tlist">${it.cards.map(c=>`<li class="${rv?'ok':''}"><span>${c.t}${rv?` → <b>${c.bucket}</b>`:''}</span>${rv?`<span class="why">${c.fb}</span>`:''}</li>`).join('')}</ul>${rv?'':disc}`;
    else if(it.type==='order'){const tl=TM.sh&&TM.sh[TM.i]||(TM.sh=TM.sh||{},TM.sh[TM.i]=shuffle(it.items.concat(it.extra||[]))); h=`<p class="eyebrow">Put the steps in order</p><h2 class="tq">${it.q}</h2>${rv?`<ol class="tlist">${it.items.map(x=>`<li class="ok">${x}</li>`).join('')}</ol>${it.extra.length?`<p class="disc"><b>Doesn't belong:</b> ${it.extra.join('; ')}</p>`:''}<p class="disc">${it.fb}</p>`:`<ul class="tlist">${tl.map((x,k)=>`<li><span><b>${LET[k]}.</b> ${x}</span></li>`).join('')}</ul>${disc}`}`;}
    else if(it.type==='rank'){const tl=TM.sh&&TM.sh[TM.i]||(TM.sh=TM.sh||{},TM.sh[TM.i]=shuffle(it.items)); h=`<p class="eyebrow">Rank the fixes, strongest first</p><h2 class="tq">${it.q}</h2>${rv?`<ol class="tlist">${it.items.map(x=>`<li class="ok"><span>${x.t}</span><span class="why">${x.reason}</span></li>`).join('')}</ol>`:`<ul class="tlist">${tl.map((x,k)=>`<li><span><b>${LET[k]}.</b> ${x.t}</span></li>`).join('')}</ul>${disc}`}`;}
  }
  b.innerHTML=h; const needRev=(s.k==='item'||s.k==='node')&&!rv;
  m.textContent=needRev?'Reveal':TM.i===TM.sc.length-1?'Finish':'Next'; pv.textContent=TM.i===0?'Change theme':'Back';
  const f=$('.tq',b); if(f){f.tabIndex=-1; f.focus({preventScroll:true});} b.parentElement.scrollTop=0;}
$('#tMain').onclick=()=>{if(!TM||TM.qi==null) return; const s=TM.sc[TM.i]; if((s.k==='item'||s.k==='node')&&!TM.rev[TM.i]){TM.rev[TM.i]=1; teamRender(); live('Answer revealed'); return;} if(TM.i>=TM.sc.length-1){closeTeam(); return;} TM.i++; teamRender();};
$('#tPrev').onclick=()=>{if(!TM) return; if(TM.i===0){TM.qi=null; teamRender(); return;} TM.i--; teamRender();};
$('#tQuit').onclick=()=>closeTeam();

/* ---------- sync (private per-person storage on claude.ai) ---------- */
var CAP={db:null,user:null,com:null,uid:null,admin:false};
function stripS(o){const c=JSON.parse(JSON.stringify(o)); delete c.warden; delete c.name; return c;}
var syncT=null, syncBusy=false, syncAgain=false, syncState='local';
function syncSoon(){lmsSoon(); uSoon(); if(!CAP.uid) return; clearTimeout(syncT); syncT=setTimeout(syncPush,2500);}
function flushSync(){if(syncT){clearTimeout(syncT); syncT=null; syncPush();}}
addEventListener('pagehide',flushSync);
async function syncPush(){syncT=null; if(!CAP.uid) return; if(syncBusy){syncAgain=true; return;} syncBusy=true;
  try{const ref=CAP.db.doc('data/users/'+CAP.uid+'/progress');
    try{const d=await ref.get(); const r=d.exists?d.data():null; let rem=null; try{rem=r&&typeof r.s==='string'?coerceS(JSON.parse(r.s)):null;}catch(e){rem=null;}
      if(rem){rem._t=+r.t||rem._t||0; const before=JSON.stringify(stripS(S)); const m=mergeS(S,rem); if(JSON.stringify(stripS(m))!==before){S=m; try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){} softRender();}}}catch(e){if(e&&e.code==='invalid_argument') throw e;}
    await ref.set({v:2,t:S._t||Date.now(),s:JSON.stringify(stripS(S))}); setSync('on');}
  catch(e){if(e&&e.code==='invalid_argument'){CAP.uid=null; setSync('ro');} else setSync('err');}
  syncBusy=false; if(syncAgain){syncAgain=false; syncPush();}}
async function syncPull(){if(!CAP.uid||(PL&&!player.hidden)) return;
  try{const d=await CAP.db.doc('data/users/'+CAP.uid+'/progress').get(); const r=d.exists?d.data():null; let rem=null; try{rem=r&&typeof r.s==='string'?coerceS(JSON.parse(r.s)):null;}catch(e){rem=null;}
    if(!rem){syncPush(); return;}
    rem._t=+r.t||rem._t||0; const before=JSON.stringify(stripS(S)); const m=mergeS(S,rem); const after=JSON.stringify(stripS(m));
    if(after!==before){const firstSeen=!S.onboarded&&m.onboarded, wasReset=S.onboarded&&!m.onboarded; S=m; try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){} if(wasReset){onboard(0); return;} if(firstSeen) closeOnb(); else softRender(); toast(ic('check',18)+' Progress synced from your account');}
    if(r.v!==2||JSON.stringify(stripS(rem))!==after) syncPush(); else setSync('on');}
  catch(e){setSync('err');}}
function setSync(s){syncState=s; const el=$('#syncSt'); if(el) el.innerHTML=syncLine();}
function syncLine(){return ({lms:`${ic('check',16,3)} Saved to your course record in the learning system, where course administrators can see your completion, score and progress. It follows you to any device you open the course on.`,on:`${ic('check',16,3)} Synced to your claude.ai account. Sign in on any device to pick up where you left off.`,
  local:STORE_OK?`${ic('lock',16)} Saved in this browser only. ${userOn()?'Create a user name above to use other devices':'Sign in to claude.ai to sync'}, or use a progress code below.`:`${ic('x',16,3)} Not saved: this browser view blocks storage. Copy a progress code before you leave.`,
  ro:`${ic('lock',16)} This page can't save to your account, so progress is saved in this browser only.`,
  err:`${ic('x',16,3)} Couldn't reach your account just now. Progress is still saved in this browser and will sync next time.`})[syncState];}
const B64={enc:s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))),dec:s=>new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)))};
function progressCode(){const o=stripS(S); ['kw','pulse','_t'].forEach(k=>delete o[k]); return 'ESQ2.'+B64.enc(JSON.stringify(o));}
function readCode(txt){const m=String(txt||'').trim().replace(/\s+/g,''); if(!/^ESQ[12]\./.test(m)) return null; try{const o=JSON.parse(B64.dec(m.slice(5))); return o&&typeof o==='object'&&o.done&&typeof o.done==='object'?o:null;}catch(e){return null;}}
function drawSync(){const el=$('#syncCard'); if(!el) return;
  el.innerHTML=`<h2>Save and sync</h2>${userCardHtml()}<p class="muted small" id="syncSt" role="status" ${USER&&userOn()?'hidden':''}>${syncLine()}</p>
   <details class="pcode"><summary>Your data</summary><p class="muted small">${LMS?"Saved: lessons done, first-try scores, your review schedule, missions, readiness ratings and next-step choices. Where: your course record in the learning system, and this browser. Course administrators can see whether you have completed the course, your final-challenge score and your progress. Your Floor Warden's name and anything you type in reflections stay on this device.":"Saved: lessons done, first-try scores, your review schedule, missions, readiness ratings and next-step choices. Where: this browser"+(CAP.uid?" and your claude.ai storage (Anthropic)":"")+(userOn()?". If you create a user name, the same progress is also kept in a U of A Google Sheet under a code made from that name":"")+". Your Floor Warden's name and anything you type in reflections stay on this device."}</p>${CAP.uid?'<button type="button" class="btn sec sm" id="delSync">Delete my synced data</button>':''}</details>
   <details class="pcode" ${LMS?'hidden':''}><summary>Move to another device with a progress code</summary><p class="muted small">Copy your code here, then paste it on the other device.</p><button type="button" class="btn sec sm" id="pcCopy">${ic('copy',18)} Copy my progress code</button><label for="pcIn" class="lbl">Paste a code to restore</label><textarea id="pcIn" rows="3" spellcheck="false" autocomplete="off"></textarea><div><button type="button" class="btn blue sm" id="pcGo">Restore progress</button></div></details>`;
  userCardWire();
  const ds=$('#delSync'); if(ds) ds.onclick=()=>dialog('Delete your synced data?',"This removes your progress from your claude.ai storage and this week's team tally. Progress in this browser stays.",'Delete synced data','Cancel',async()=>{try{await CAP.db.doc('data/users/'+CAP.uid+'/progress').delete(); if(S.kw) await CAP.db.doc('kpi/'+S.kw.id).delete(); CAP.uid=null; setSync('local'); toast('Synced data deleted. Sync is off until you reload.');}catch(e){toast("Couldn't delete right now. Try again.");}});
  $('#pcCopy').onclick=()=>{const c=progressCode(); copyText(c); const t=$('#pcIn'); if(t&&!t.value){t.value=c; t.select();}};
  $('#pcGo').onclick=()=>{const o=readCode($('#pcIn').value); if(!o){toast("That doesn't look like an Everyday Safe progress code."); $('#pcIn').focus(); return;}
    dialog('Replace your progress?','Your progress on this device will be replaced with the progress in the code.','Replace progress','Cancel',()=>{const w=S.warden, nm=S.name; delete o.kw; S=coerceS(o.v===2?Object.assign(fresh(),o):o); S.warden=w; S.name=nm; S.epoch=Date.now(); save(); flushSync(); render(); toast(ic('check',18)+' Progress restored');});};}
async function initCaps(){if(LMS) return; let tries=0; while(!(window.claude&&typeof window.claude.use==='function')&&tries<20){await new Promise(r=>setTimeout(r,150)); tries++;}
  if(!(window.claude&&typeof window.claude.use==='function')) return;
  try{const [db,user,com]=await Promise.all([claude.use('db'),claude.use('user'),claude.use('comments')].map(p=>p.catch(()=>null)));
    CAP.db=db; CAP.user=user; CAP.com=com; if(user){try{CAP.admin=!!(await user.canEdit());}catch(e){}}
    if(db&&user){let id=null; try{id=await user.id();}catch(e){} if(id){CAP.uid=id; setSync('on'); await syncPull();}}
    if(!CAP.uid) setSync('local'); softRender();}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden') flushSync(); else syncPull();});
addEventListener('pageshow',e=>{if(e.persisted) syncPull();});

/* anonymous weekly totals: no names, ids or scores */
function kpiKey(){const w=WEEK(); if(!S.kw||S.kw.w!==w){let id; try{id='k'+Array.from(crypto.getRandomValues(new Uint32Array(3))).join('');}catch(e){id='k'+String(Math.random()).slice(2,14);} S.kw={w,id};} return S.kw;}
let kpiBusy=false, kpiAgain=false;
async function kpiPush(){if(!CAP.db||!CAP.uid) return; if(kpiBusy){kpiAgain=true; return;} kpiBusy=true; const k=kpiKey(), w='w'+k.w; save();
  const P_=S.pulse[w]||[], wk0=k.w*7-3; const misW=Object.values(S.missions).filter(d=>d>=wk0&&d<wk0+7).length;
  const d={w:k.w,v:1,rounds:Math.min((S.ep[w]||{}).n||0,2),weekly:0,mission:misW?1:0,cases:0,stairs:P_.includes('stairs')||(S.missions.stairs>=wk0)?1:0,alertus:P_.includes('alertus')?1:0,report:P_.includes('report')?1:0,checkin:P_.includes('checkin')?1:0};
  try{await CAP.db.doc('kpi/'+k.id).set(d);}catch(e){} kpiBusy=false; if(kpiAgain){kpiAgain=false; kpiPush();}}
async function drawInsights(el){if(!el) return; if(!CAP.admin||!CAP.db){el.innerHTML=''; return;} el.innerHTML='<p class="muted">Loading team totals…</p>';
  try{const now=WEEK(); const snap=await CAP.db.collection('kpi').where('w','>=',now-5).get(); const by={};
    snap.docs.forEach(d=>{const x=d.data(); if(!x||x.v!==1||typeof x.w!=='number'||!/^k\d{8,40}$/.test(d.id||'')) return; const g=by[x.w]||(by[x.w]={n:0,r1:0,mission:0,report:0,stairs:0}); g.n++; if((+x.rounds||0)>=1) g.r1++; ['mission','report','stairs'].forEach(k=>g[k]+=x[k]?1:0);});
    const lbl=i=>i===0?'This week':i===1?'Last week':`${i} weeks ago`;
    const rows=[0,1,2,3,4,5].map(i=>{const g=by[now-i]; if(!g) return `<tr><th scope="row">${lbl(i)}</th><td colspan="4" class="muted">No activity</td></tr>`; if(g.n<3) return `<tr><th scope="row">${lbl(i)}</th><td colspan="4" class="muted">Fewer than 3 people, so totals are hidden</td></tr>`; return `<tr><th scope="row">${lbl(i)}</th><td>${g.n}</td><td>${g.r1}</td><td>${g.mission}</td><td>${g.report}</td></tr>`;}).join('');
    el.innerHTML=`<div class="tscroll"><table class="ktab"><caption class="sr">Weekly totals</caption><thead><tr><th scope="col">Week</th><th scope="col">People</th><th scope="col">Did a Keep Ready episode</th><th scope="col">Did a field mission</th><th scope="col">Reported a hazard</th></tr></thead><tbody>${rows}</tbody></table></div><p class="muted small">Approximate and self-reported. Counts come from people signed in to claude.ai and are stored without names. Engagement isn't evidence of readiness, so pair these with HSE near-miss reports and Security check-in logs.</p>`;}
  catch(e){el.innerHTML='<p class="muted">Couldn\'t load team totals right now.</p>';}}

/* ---------- leads guide ---------- */
const APP_URL='https://claude.ai/artifact/9CANNBmq7e2eU3UQ6t4Z3U';
function leadsHTML(){const w=weekTheme(), meta=(BANK&&BANK.meta)||{};
  const kick=`Hi team, we're using Everyday Safe, short practice on staying safe at work: emergencies at Enterprise Square, hazards, your rights, and speaking up as a team. Start with the five first-week essentials (about 4 minutes a day), then do the 3-minute Keep Ready episode once a week. Your completion and final-challenge score are recorded in the learning system. ${APP_URL}`;
  const hud=w?`Safety huddle, 10 minutes (${w.title})\n1. Scenario (2 min): ${w.huddle.scenario}\n2. Discuss (5 min): ${w.huddle.q1} ${w.huddle.q2}\n3. Commit (3 min): ${w.mission.t}. ${w.mission.detail}`:'';
  leadsHTML.kick=kick; leadsHTML.hud=hud;
  return `<h2 id="ldH" class="qh" tabindex="-1">For team leads</h2><p>Everyday Safe works best as a team habit, not a one-time course.</p>
   <div class="card"><h3>Launch in three steps</h3><ol><li><b>Send a kickoff note.</b> <button type="button" class="link" id="cpKick">Copy a ready-made note</button></li><li><b>Run a 10-minute huddle</b> at your next team meeting (below).</li><li><b>Book the quarterly team challenge:</b> 15–20 minutes, projected, no individual scores. <button type="button" class="link" id="ldTeam">Open it</button></li></ol></div>
   ${w?`<div class="card"><h3>This week's huddle: ${esc(w.title)}</h3><ol><li><b>Scenario (2 min):</b> ${esc(w.huddle.scenario)}</li><li><b>Discuss (5 min):</b> ${esc(w.huddle.q1)} ${esc(w.huddle.q2)}</li><li><b>Commit (3 min):</b> ${esc(w.mission.t)}.</li></ol><div><button type="button" class="btn sec sm" id="cpHud">${ic('copy',18)} Copy the huddle script</button></div></div>`:''}
   <div class="card"><h3>Check in, don't check up</h3><ul><li>Ask: "Did you try this week's action? Anything get in the way?"</li><li>Never ask for scores or screenshots in a group.</li><li>Never ask in a group who would need help on the stairs. People tell their manager or Floor Warden privately.</li></ul></div>
   <div class="card"><h3>Team totals</h3>${CAP.admin?'<div id="insights"></div>':'<p class="muted small">Weekly totals show here for people with edit access.</p>'}</div>
   <div class="card"><h3>About the content</h3><p class="muted small">Question bank version ${esc(String(meta.version||''))}. ${esc(meta.reviewedBy&&meta.reviewedOn?`Reviewed by ${meta.reviewedBy} on ${meta.reviewedOn}.`:(meta.reviewNote||'Not yet reviewed by subject-matter experts.'))} Spot an error? After answering any question, use "Report a problem with this question".</p></div>`;}
let leadsPrev=null;
function openLeads(){const p=$('#leads'); leadsPrev=document.activeElement; $('#leadsX').innerHTML=`${ic('x',20,2.6)}<span>Close</span>`; $('#leadsIn').innerHTML=leadsHTML(); p.hidden=false; setInert(true); document.body.style.overflow='hidden';
  $('#cpKick').onclick=()=>copyText(leadsHTML.kick); const h=$('#cpHud'); if(h) h.onclick=()=>copyText(leadsHTML.hud); $('#ldTeam').onclick=()=>{closeLeads(); openTeam();};
  if(CAP.admin) drawInsights($('#insights')); $('#ldH').focus();}
function closeLeads(){const p=$('#leads'); if(p.hidden) return; p.hidden=true; setInert(false); document.body.style.overflow=''; if(leadsPrev&&leadsPrev.focus&&document.contains(leadsPrev)) leadsPrev.focus();}
$('#leadsX').onclick=closeLeads;

/* ---------- LMS (SCORM 1.2 and 2004) ----------
   When the app is launched from a SCORM package, progress lives in the learner's LMS record:
   suspend_data holds the progress, and status, score and progress measure are reported from it.
   Outside an LMS none of this runs. See build_scorm.py and HANDOFF.md. */
var LMS=null, lmsT=null, lmsStart=Date.now(), lmsClosed=false;
function lmsFind(){const look=(w,name)=>{let n=0; try{while(w&&n++<12){if(w[name]) return w[name]; if(!w.parent||w.parent===w) break; w=w.parent;}}catch(e){} return null;};
  const wins=[]; try{if(window.parent&&window.parent!==window) wins.push(window.parent);}catch(e){} try{if(window.opener) wins.push(window.opener);}catch(e){} wins.push(window);
  for(const w of wins){const a=look(w,'API_1484_11'); if(a&&typeof a.Initialize==='function') return {v:'2004',api:a};}
  for(const w of wins){const a=look(w,'API'); if(a&&typeof a.LMSInitialize==='function') return {v:'1.2',api:a};}
  return null;}
const lmsGet=k=>{try{return String(LMS.v==='2004'?LMS.api.GetValue(k):LMS.api.LMSGetValue(k));}catch(e){return '';}};
const lmsSet=(k,v)=>{try{return String(LMS.v==='2004'?LMS.api.SetValue(k,String(v)):LMS.api.LMSSetValue(k,String(v)))==='true';}catch(e){return false;}};
const lmsCommit=()=>{try{LMS.v==='2004'?LMS.api.Commit(''):LMS.api.LMSCommit('');}catch(e){}};
/* what is stored in the LMS: progress only. Not the first name, the Floor Warden's name, or the weekly "since last week" answers. */
function lmsPack(limit){const o=stripS(S); ['pulse','kw'].forEach(k=>delete o[k]); let t=JSON.stringify(o); if(t.length<=limit) return t;
  delete o.prog; delete o.wr; t=JSON.stringify(o); if(t.length<=limit) return t;
  /* SCORM 1.2 allows 4,096 characters: keep lessons, scores and badges, and as much of the review schedule as fits (most recently seen first) */
  const ks=Object.keys(o.lb||{}).sort((a,b)=>((o.lb[b]&&o.lb[b].t)||0)-((o.lb[a]&&o.lb[a].t)||0)); const all=o.lb||{}; o.lb={}; o._trim=1;
  for(const k of ks){o.lb[k]=all[k]; if(JSON.stringify(o).length>limit){delete o.lb[k]; break;}}
  return JSON.stringify(o);}
function lmsInit(){const f=lmsFind(); if(!f) return; let ok=false; try{ok=String(f.v==='2004'?f.api.Initialize(''):f.api.LMSInitialize(''))==='true';}catch(e){ok=false;} if(!ok) return; LMS=f;
  const id=lmsGet(LMS.v==='2004'?'cmi.learner_id':'cmi.core.student_id'); let mine=false; try{mine=!!id&&localStorage.getItem('esq-lms-id')===id;}catch(e){}
  let rem=null; const sd=lmsGet('cmi.suspend_data'); if(sd){try{rem=coerceS(Object.assign(fresh(),JSON.parse(sd)));}catch(e){rem=null;}}
  /* the LMS record is the learner's progress. This browser's copy is merged in only when it belongs to the same learner. */
  const loc=mine?S:fresh(); S=rem?mergeS(loc,rem):loc; if(rem&&rem.onboarded) S.onboarded=true;
  if(!S.name){const nm=lmsGet(LMS.v==='2004'?'cmi.learner_name':'cmi.core.student_name'); const first=(nm.includes(',')?nm.split(',')[1]:nm.split(' ')[0]||'').trim(); if(first&&first.length<=40) S.name=first;}
  try{if(id) localStorage.setItem('esq-lms-id',id); localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}
  syncState='lms'; lmsPush();
  addEventListener('pagehide',lmsClose); addEventListener('beforeunload',lmsClose);}
function lmsTime(){const t=Math.max(0,Math.round((Date.now()-lmsStart)/1000)), h=Math.floor(t/3600), m=Math.floor(t%3600/60), sec=t%60, z=n=>String(n).padStart(2,'0');
  return LMS.v==='2004'?`PT${h}H${m}M${sec}S`:`${String(h).padStart(4,'0')}:${z(m)}:${z(sec)}`;}
function lmsPush(){clearTimeout(lmsT); lmsT=null; if(!LMS||lmsClosed) return;
  const total=LESSONS.length+1, n=LESSONS.filter(l=>S.done[l.id]).length+(S.done.final?1:0), passed=!!S.done.final, sc=Math.max(0,Math.min(100,Math.round(S.finalBest||0)));
  if(LMS.v==='2004'){lmsSet('cmi.suspend_data',lmsPack(64000)); lmsSet('cmi.progress_measure',(n/total).toFixed(4)); lmsSet('cmi.completion_status',passed?'completed':'incomplete');
    if(S.finalBest){lmsSet('cmi.score.min',0); lmsSet('cmi.score.max',100); lmsSet('cmi.score.raw',sc); lmsSet('cmi.score.scaled',(sc/100).toFixed(2));} if(passed) lmsSet('cmi.success_status','passed');
    lmsSet('cmi.location',String(n)); lmsSet('cmi.session_time',lmsTime()); lmsSet('cmi.exit','suspend');}
  else{lmsSet('cmi.suspend_data',lmsPack(4096)); lmsSet('cmi.core.lesson_status',passed?'passed':'incomplete');
    if(S.finalBest){lmsSet('cmi.core.score.min',0); lmsSet('cmi.core.score.max',100); lmsSet('cmi.core.score.raw',sc);}
    lmsSet('cmi.core.lesson_location',String(n)); lmsSet('cmi.core.session_time',lmsTime()); lmsSet('cmi.core.exit','suspend');}
  lmsCommit();}
function lmsSoon(){if(!LMS||lmsClosed) return; clearTimeout(lmsT); lmsT=setTimeout(lmsPush,1500);}
function lmsClose(){if(!LMS||lmsClosed) return; lmsPush(); lmsClosed=true; try{LMS.v==='2004'?LMS.api.Terminate(''):LMS.api.LMSFinish('');}catch(e){}}
/* ---------- user-name sync (Google Apps Script web app; see apps-script/Code.gs and HANDOFF.md) ---------- */
const SYNC_URL='';  /* user names are switched off (2026-12-22, the course is delivered as a SCORM package). To switch them on, paste the Apps Script web app address between the quotes. */
const UKEY='esq-user';
var USER=null; try{USER=JSON.parse(localStorage.getItem(UKEY)||'null'); if(!USER||!USER.n||!/^[0-9a-f]{64}$/.test(USER.k||'')) USER=null;}catch(e){USER=null;}
var uT=null, uBusy=false, uAgain=false, uState='idle', uLast=0;
const userOn=()=>!!(!LMS&&SYNC_URL&&STORE_OK&&window.crypto&&crypto.subtle&&window.fetch);
const normName=v=>String(v||'').trim().toLowerCase().replace(/\s+/g,'-');
const nameOk=n=>/^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/.test(n);
async function nameKey(n){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('everyday-safe:'+n)); return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');}
function suggestName(){const A=['amber','brisk','calm','clear','early','gentle','keen','lucky','mellow','quiet','ready','steady','sunny','swift','tidy','warm'],B=['aspen','birch','brook','cedar','falcon','heron','lynx','maple','otter','pine','prairie','raven','river','sparrow','spruce','willow']; const r=n=>Math.floor(Math.random()*n); return A[r(A.length)]+'-'+B[r(B.length)]+'-'+(10+r(90));}
async function uApi(o,keep){const r=await fetch(SYNC_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o),redirect:'follow',keepalive:!!keep}); if(!r.ok) throw new Error('http '+r.status); return r.json();}
function setU(st){uState=st; const el=$('#userSt'); if(el) el.innerHTML=userLine();}
function userLine(){return ({idle:`${ic('check',16,3)} Progress is saved under this user name.`,on:`${ic('check',16,3)} Progress is saved under this user name.`,
  err:`${ic('x',16,3)} Couldn't reach the server just now. Progress is safe on this device and will be saved next time.`})[uState]||'';}
function uSoon(){if(!USER||!userOn()) return; clearTimeout(uT); uT=setTimeout(()=>uPush(),4000);}
function uForget(){USER=null; try{localStorage.removeItem(UKEY);}catch(e){} clearTimeout(uT); uT=null;}
function uMergeIn(txt){let rem=null; try{rem=coerceS(JSON.parse(txt));}catch(e){rem=null;} if(!rem) return false;
  const before=JSON.stringify(stripS(S)); const m=mergeS(S,rem); if(JSON.stringify(stripS(m))===before) return false;
  S=m; try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){} return true;}
/* one round trip: send this device's progress, get back what was stored, merge it in. Returns true when the server has this device's progress. */
async function uPush(keep){clearTimeout(uT); uT=null; if(!USER||!userOn()) return false; if(uBusy){uAgain=true; return false;} uBusy=true; let ok=false;
  try{const body=JSON.stringify(stripS(S)); const r=await uApi({a:'sync',k:USER.k,s:body,t:S._t||Date.now()},keep&&body.length<50000);
    if(r&&r.ok){ok=true; uLast=Date.now(); if(r.s&&uMergeIn(r.s)){uAgain=true; softRender();} setU('on');}
    else if(r&&r.err==='missing'){uForget(); setU('idle'); if($('#syncCard')) drawSync(); toast('Your user name is no longer saved on the server. Progress stays on this device.');}
    else setU('err');}
  catch(e){setU('err');}
  uBusy=false; if(uAgain){uAgain=false; uSoon();} return ok;}
addEventListener('pagehide',()=>{if(uT) uPush(true);});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&USER&&userOn()&&Date.now()-uLast>60000&&(!PL||player.hidden)) uPush();});
async function userCreate(raw){const n=normName(raw); const k=await nameKey(n); const r=await uApi({a:'create',k:k,s:JSON.stringify(stripS(S)),t:S._t||Date.now()});
  if(r&&r.ok){USER={n:n,k:k}; try{localStorage.setItem(UKEY,JSON.stringify(USER));}catch(e){} uLast=Date.now(); setU('on'); return 'ok';} return (r&&r.err)||'err';}
async function userSignIn(raw){const n=normName(raw); const k=await nameKey(n); const r=await uApi({a:'get',k:k});
  if(!r||!r.ok) return (r&&r.err)||'err'; if(!r.found) return 'notfound';
  USER={n:n,k:k}; try{localStorage.setItem(UKEY,JSON.stringify(USER));}catch(e){} uMergeIn(r.s||''); uLast=Date.now(); setU('on'); uSoon(); return 'ok';}
function userCardHtml(){if(!userOn()) return '';
  return USER?`<div class="ubox"><p class="eyebrow">Your user name</p><p class="uname">${esc(USER.n)}</p><p class="muted small" id="userSt" role="status">${userLine()}</p><p class="muted small">Type this name on another device to pick up where you left off. It can't be recovered if you forget it.</p><div class="ubtns"><button type="button" class="btn sec sm" id="uCopy">${ic('copy',18)} Copy user name</button><button type="button" class="btn sec sm" id="uOut">Sign out on this device</button><button type="button" class="btn sec sm" id="uDel">Delete my saved progress</button></div></div>`
   :`<div class="ubox"><p><b>Use more than one device?</b> Create a user name and your progress follows you. No email or password.</p><div class="ubtns"><button type="button" class="btn sm" id="uNew">Create a user name</button><button type="button" class="btn sec sm" id="uHave">I already have one</button></div></div>`;}
function userCardWire(){const on=(id,f)=>{const b=$('#'+id); if(b) b.onclick=f;};
  on('uNew',()=>onboard(3)); on('uHave',()=>{obMode='have'; onboard(3);}); on('uCopy',()=>copyText(USER.n));
  on('uOut',()=>dialog('Sign out on this device?','Your progress stays saved under your user name. This device is cleared, so the next person starts fresh.','Sign out and clear this device','Cancel',async()=>{
    const ok=await uPush(); if(!ok&&USER){toast("Couldn't save your latest progress just now, so you're still signed in. Try again when you're online."); return;}
    uForget(); S=fresh(); S.epoch=Date.now(); try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){} render(); onboard(0);}));
  on('uDel',()=>dialog('Delete your saved progress?','This removes your user name and progress from the server. Progress on this device stays. Other devices using this name stop saving.','Delete saved progress','Cancel',async()=>{
    try{const r=await uApi({a:'del',k:USER.k}); if(r&&r.ok){uForget(); drawSync(); toast('Deleted. Progress is now saved on this device only.');} else toast("Couldn't delete right now. Try again.");}catch(e){toast("Couldn't delete right now. Try again.");}}));}
/* ---------- onboarding ---------- */
let ob=0, obMode='new';
function onboard(k){ob=k; const o=$('#onb'); o.hidden=false; setInert(true); document.body.style.overflow='hidden';
  const nSteps=userOn()&&!S.onboarded?4:3, pos=k===3?(S.onboarded?0:1):(k>0&&nSteps===4?k+1:k); $('#onbBar').style.width=((pos+1)/(k===3&&S.onboarded?1:nSteps)*100)+'%'; $('#onbBack').innerHTML=ic('back',22,2.6); $('#onbBack').style.visibility=k&&!(k===3&&S.onboarded)?'visible':'hidden';
  const B=$('#onbBody'), Fo=$('#onbFoot');
  if(k===0){B.innerHTML=`<span class="icb" style="width:64px;height:64px;border-radius:8px;background:var(--green);color:var(--on)">${MARK.replace('width="22" height="22"','width="40" height="40"')}</span><h1 id="onbH" tabindex="-1">Know your building. Practise the decisions that matter.</h1><p class="lead">Short, practical lessons on what to do in an emergency at Enterprise Square, then a 3-minute Keep Ready episode each week to keep it fresh.</p><ul class="tpts"><li><span class="dot">${ic('path',14,3)}</span><span>5 units that follow a workday, 26 short lessons. Open any of them.</span></li><li><span class="dot">${ic('target',14,3)}</span><span>Over 200 questions in a bank, so each week brings new situations.</span></li><li><span class="dot">${ic('card',14,3)}</span><span>A Safety Card with every number, always one tap away.</span></li></ul><p class="muted small">Built from ESQ's emergency procedures and U of A safety guidance. In a real emergency, call 911. ${LMS?'Your progress, completion and final-challenge score are saved to your course record in the learning system, where course administrators can see them.':'Your progress is saved in this browser.'}</p>`;
    Fo.innerHTML=`<button type="button" class="btn sec" id="obCard">Open the Safety Card</button><button type="button" class="btn" id="obNext">Start with the essentials</button>`;
    $('#obCard').onclick=()=>{S.onboarded=true; save(); closeOnb('card');}; $('#obNext').onclick=()=>onboard(userOn()&&!USER?3:1);}
  if(k===3) onbUser(B,Fo);
  if(k===1){B.innerHTML=`<h1 id="onbH" tabindex="-1">Which floor do you work on?</h1><p class="lead">So we can point you to your nearest AED, help station and floor plan.</p><div class="opts">${Object.entries(FLOORS).map(([f,x],j)=>`<button type="button" class="opt" data-of="${f}" aria-pressed="${S.floor===f}"><span class="key">${j+1}</span><span class="ot">${x.name}</span></button>`).join('')}</div>`;
    Fo.innerHTML=`<button type="button" class="btn sec" id="obSkip">Skip</button><button type="button" class="btn" id="obNext" ${S.floor?'':'disabled'}>Continue</button>`;
    $$('[data-of]',B).forEach(b=>b.onclick=()=>{S.floor=b.dataset.of; save(); $$('[data-of]',B).forEach(x=>x.setAttribute('aria-pressed',x===b)); $('#obNext').disabled=false;});
    $('#obSkip').onclick=()=>onboard(2); $('#obNext').onclick=()=>onboard(2);}
  if(k===2){B.innerHTML=`<h1 id="onbH" tabindex="-1">How ready do you feel for an emergency at ESQ right now?</h1><p class="lead">Optional. There's no wrong answer, and we'll ask again after the final challenge.</p><div class="scale" id="c0">${[1,2,3,4,5].map(v=>`<button type="button" aria-pressed="${S.conf0===v}" data-v="${v}" aria-label="${v} of 5">${v}</button>`).join('')}</div><div class="scale-ends"><span>Not at all</span><span>Completely</span></div>`;
    Fo.innerHTML=`<button type="button" class="btn" id="obNext">Start the first lesson</button>`;
    $$('#c0 button',B).forEach(b=>b.onclick=()=>{S.conf0=+b.dataset.v; save(); $$('#c0 button',B).forEach(x=>x.setAttribute('aria-pressed',x===b));});
    $('#obNext').onclick=()=>{S.onboarded=true; save(); closeOnb(); startLesson('1-1');};}
  const h=$('#onbH'); h&&h.focus({preventScroll:true});}
/* user-name step: shown after the welcome screen on a new device, or opened from Me > Save and sync */
function obAfterUser(){if(S.onboarded){$('#onb').hidden=true; setInert(false); document.body.style.overflow=''; render();} else onboard(1);}
function onbUser(B,Fo){const have=obMode==='have';
  B.innerHTML=`<h1 id="onbH" tabindex="-1">${have?'Welcome back':'Save your progress'}</h1>
   <p class="lead">${have?'Type your user name to pick up where you left off.':'Choose a user name so you can pick up where you left off on any device. No email or password.'}</p>
   <div class="useg" role="group" aria-label="New or returning"><button type="button" id="unNew" aria-pressed="${!have}">I'm new here</button><button type="button" id="unHave" aria-pressed="${have}">I have a user name</button></div>
   <form id="unForm" novalidate autocomplete="off">
    <label class="lbl" for="unA">User name</label><input type="text" id="unA" maxlength="30" autocapitalize="none" autocorrect="off" spellcheck="false" aria-describedby="unHint unErr" value="${have?'':suggestName()}">
    <p class="muted small" id="unHint">${have?'Capital letters don\'t matter.':'3 to 30 letters, numbers or hyphens. Keep the suggestion or type your own. Please don\'t use your real name or CCID.'}</p>
    ${have?'':`<p><button type="button" class="link" id="unSug">Suggest another</button></p><label class="lbl" for="unB">Type it again to confirm</label><input type="text" id="unB" maxlength="30" autocapitalize="none" autocorrect="off" spellcheck="false" aria-describedby="unErr">`}
    <p class="uerr" id="unErr" role="alert"></p>
    ${have?'':'<p class="ukeep"><b>Keep your user name somewhere safe.</b> You need it on a new device, and it can\'t be recovered if you forget it.</p>'}
   </form>`;
  Fo.innerHTML=`<button type="button" class="btn sec" id="unSkip">${S.onboarded?'Cancel':'Start without one'}</button><button type="button" class="btn" id="unGo">${have?'Find my progress':'Save my user name'}</button>`;
  const err=t=>{$('#unErr').textContent=t;}, busy=on=>{$('#unGo').disabled=on; $('#unGo').textContent=on?'One moment…':(have?'Find my progress':'Save my user name');};
  $('#unNew').onclick=()=>{obMode='new'; onboard(3);}; $('#unHave').onclick=()=>{obMode='have'; onboard(3);};
  const sg=$('#unSug'); if(sg) sg.onclick=()=>{$('#unA').value=suggestName(); if($('#unB')) $('#unB').value=''; err('');};
  $('#unSkip').onclick=()=>{obMode='new'; obAfterUser();};
  const go=async()=>{const a=normName($('#unA').value); err('');
    if(!a){err('Type a user name.'); $('#unA').focus(); return;}
    if(!nameOk(a)){err('Use 3 to 30 letters, numbers or hyphens, starting and ending with a letter or number.'); $('#unA').focus(); return;}
    if(!have&&normName($('#unB').value)!==a){err("The two user names don't match. Type the same name in both boxes."); $('#unB').focus(); return;}
    busy(true); let r='err'; try{r=have?await userSignIn(a):await userCreate(a);}catch(e){r='err';} if($('#unGo')) busy(false);
    if(r==='ok'){obMode='new'; if(have){toast(ic('check',18)+' Welcome back. Your progress is here.'); obAfterUser();} else onbKeep(B,Fo); return;}
    err(r==='taken'?'That name is taken. Try another.':r==='notfound'?"No progress found for that user name. Check the spelling, or choose \u201cI'm new here\u201d.":"Couldn't reach the server. Check your connection and try again, or start without a user name."); $('#unA').focus();};
  $('#unGo').onclick=go; $('#unForm').onsubmit=e=>{e.preventDefault(); go();};}
function onbKeep(B,Fo){const n=USER.n, msg='My Everyday Safe user name: '+n;
  B.innerHTML=`<h1 id="onbH" tabindex="-1">Your user name is saved</h1><p class="uname big">${esc(n)}</p><p class="lead">Keep it somewhere safe. You'll type it the first time you open Everyday Safe on another device, and it can't be recovered if you forget it.</p><div class="ubtns"><button type="button" class="btn sec sm" id="ukCopy">${ic('copy',18)} Copy it</button>${navigator.share?`<button type="button" class="btn sec sm" id="ukShare">Send it to myself</button>`:`<a class="btn sec sm" href="mailto:?subject=${encodeURIComponent('My Everyday Safe user name')}&body=${encodeURIComponent(msg)}">Email it to myself</a>`}</div><p class="muted small">It's also shown under Me, in Save and sync.</p>`;
  Fo.innerHTML=`<button type="button" class="btn" id="ukGo">${S.onboarded?'Done':'Continue'}</button>`;
  $('#ukCopy').onclick=()=>copyText(n); const sh=$('#ukShare'); if(sh) sh.onclick=()=>{try{navigator.share({text:msg}).catch(()=>{});}catch(e){}};
  $('#ukGo').onclick=obAfterUser; const h=$('#onbH'); h&&h.focus({preventScroll:true});}
function closeOnb(t){$('#onb').hidden=true; setInert(false); document.body.style.overflow=''; go(t||'today');}
$('#onbBack').onclick=()=>{if(ob===3) onboard(0); else if(ob===1&&userOn()&&!USER) onboard(3); else if(ob>0) onboard(ob-1);};

/* ---------- keyboard ---------- */
const openOv=()=>['dlg','player','team','leads','onb'].map(id=>$('#'+id)).find(x=>!x.hidden);
document.addEventListener('keydown',e=>{const ov=openOv();
  if(e.key==='Escape'){if(!$('#dlg').hidden){$('#dlgNo').click(); return;} if(!$('#leads').hidden){closeLeads(); return;} if(!$('#team').hidden){closeTeam(); return;}}
  if(e.key==='Tab'&&ov){const f=$$('button,[href],input,textarea,select,summary,[tabindex]:not([tabindex="-1"])',ov).filter(x=>!x.disabled&&x.offsetParent!==null&&!x.closest('[hidden]')); if(!f.length) return; const a=f[0], z=f[f.length-1];
    if(!ov.contains(document.activeElement)){e.preventDefault(); a.focus(); return;} if(e.shiftKey&&document.activeElement===a){e.preventDefault(); z.focus();} else if(!e.shiftKey&&document.activeElement===z){e.preventDefault(); a.focus();} return;}
  if(ov!==player||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.target.closest('.opts,.tiles,.answer,.rk,.buckets,.pairs,.seg,.planwrap,.hzscroll')){if(e.key==='ArrowLeft'&&PL&&PL.view>0&&!PL.done){e.preventDefault(); pPrev.onclick(); return;} if(e.key==='ArrowRight'&&!pMain.hidden&&!pMain.disabled&&PL&&(PL.res[PL.view]||NONQ.includes((PL.q[PL.view]||{}).type))){e.preventDefault(); pMain.click(); return;}}
  if(e.key==='Enter'&&!e.target.closest('button,a,summary')){e.preventDefault(); if(!pMain.disabled) pMain.click(); return;}
  if(/^[1-9]$/.test(e.key)&&!e.altKey&&!e.ctrlKey&&!e.metaKey){const c=$$('[data-key]',pBody).filter(b=>!b.disabled&&b.dataset.key===e.key&&b.offsetParent!==null); const t=c[c.length-1]; if(t){t.click(); e.preventDefault();}}});

/* ---------- boot ---------- */
document.documentElement.lang='en-CA'; document.documentElement.dataset.theme='light'; $('#topMark').innerHTML=ic('shield',24,2.2); $('#railMark').innerHTML=ic('shield',20,2.2); $('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg') $('#dlgNo').click();});
lmsInit(); render(); if(!S.onboarded) onboard(0);
loadBank().then(()=>{if(location.hash==='#team'&&S.onboarded) openTeam();}).catch(()=>{});
if(USER&&userOn()) uPush();
initCaps();
