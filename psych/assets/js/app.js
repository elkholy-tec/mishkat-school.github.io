{
const LOGIN_Q=[
['كل سؤال تراجعه اليوم خطوة أقرب إلى تصنيفك المهني','مذاكرة قليلة منتظمة أقوى من مذاكرة طويلة متقطعة'],
['أنت تتعلم لتفهم الإنسان، وهذا أجمل ما في المهنة','ابدأ بسؤال واحد، والباقي يأتي'],
['الخطأ في التدريب هدية، فهو يكشف لك ما تحتاج تثبيته','راجع التفسير دائمًا، ففيه الفهم الحقيقي'],
['الأخصائي المتمكن يُصنع بالمراجعة الذكية','ثلاثون سؤالًا اليوم… وثقة أكبر غدًا']
];
const OK_MSG=['إجابة موفقة!','أحسنت، معلومة ثابتة','ممتاز، واصل بنفس التركيز','رائع! هذا فهم أخصائي','صحيح تمامًا'];
const BAD_MSG=['لا بأس، هكذا نتعلم','قريبة، راجع التفسير جيدًا','خطأ مفيد، لن تنساه بعد اليوم','تمهّل، واقرأ التفسير بهدوء'];
const TIPS=[
['الصدق والثبات','الصدق: هل يقيس الاختبار ما وُضع لقياسه؟ الثبات: هل يعطي النتائج نفسها عند تكرار القياس؟'],
['فيرنيكه أم بروكا؟','فيرنيكه = كلام طليق لكن فهم ضعيف. بروكا = فهم جيد لكن كلام متقطع وصعب الإنتاج.'],
['الدوبامين في مسارين','زيادته في المسار الميزوليمبي ← أعراض ذهانية إيجابية. نقصه في المسار النيغرومخططي ← أعراض باركنسون الحركية.'],
['الاختبار الإسقاطي','يعرض مثيرًا غامضًا (كبقع الحبر في رورشاخ) ويترك للمفحوص أن يُسقط عليه تفسيره.'],
['المخيخ','تلفه يظهر غالبًا في التوازن وتناسق الحركة ودقتها، لا في اللغة أو الرؤية.'],
['خطر الانتحار أولًا','مع وجود أفكار انتحارية يبدأ الأخصائي بتقييم فوري منظم للخطر ووضع خطة أمان قبل أي إجراء آخر.']
];
const NOTES=[
['تحت المهاد ↔ الاتزان الداخلي','الجوع، العطش، حرارة الجسم.'],
['القشرة أمام الجبهية','التخطيط وضبط الاندفاع واتخاذ القرار؛ إصابتها ← اندفاعية.'],
['ستانفورد–بينيه = 5 عوامل','الاستدلال السائل، المعرفة، الكمي، البصري المكاني، الذاكرة العاملة.'],
['لورازيبام ← GABA','يعزز الناقل المثبط على مستقبلات GABA-A.'],
['ليفودوبا + كاربيدوبا','الأول يتحول إلى دوبامين في الدماغ، والثاني يقلل تحوله خارجه.'],
['الجشطلت ↔ هنا والآن','الوعي بالخبرة والمشاعر في اللحظة الراهنة.'],
['الاستبطان','ملاحظة الفرد لأفكاره ومشاعره الداخلية (السؤالان 6 و30).'],
['ريت','تراجع بعد نمو طبيعي + حركات يدوية نمطية.']
];
const L=['أ','ب','ج','د'];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const byId=id=>Q.find(x=>x.id===id);
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

let S={name:'',d:{ans:{},flag:[]}},cur=1,filt='all',sess=null,fc=null,tipI=0;
const save=()=>store.set('psy_u_'+S.name,S.d);

function show(id){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id===id));const app=id!=='login';$('#top').hidden=!app;$('#foot').hidden=!app;window.scrollTo(0,0)}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)}
function ask(t,b,fn){$('#mt').textContent=t;$('#mb').textContent=b;$('#modal').classList.add('on');$('#myes').onclick=()=>{$('#modal').classList.remove('on');fn()};}
$('#mno').onclick=()=>$('#modal').classList.remove('on');

/* login */
/* login: صورة + عبارة تتبدلان معًا */
const scenes=[...document.querySelectorAll('#scenes svg')];
$('#dots').innerHTML=scenes.map((_,i)=>`<button aria-label="الصورة ${i+1}" data-s="${i}"></button>`).join('');
let lqI=0,rotT;
function setScene(i){lqI=i;scenes.forEach((s,k)=>s.classList.toggle('on',k===i%scenes.length));document.querySelectorAll('#dots button').forEach((d,k)=>d.classList.toggle('on',k===i%scenes.length));
  const e=$('#lq');e.style.opacity=0;setTimeout(()=>{const q=LOGIN_Q[i%LOGIN_Q.length];e.innerHTML=esc(q[0])+'<small>'+esc(q[1])+'</small>';e.style.opacity=1},400)}
function autoRot(){clearInterval(rotT);rotT=setInterval(()=>setScene(lqI+1),6000)}
setScene(0);autoRot();
$('#dots').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b){setScene(+b.dataset.s);autoRot()}});

/* الصوت */
let muted=store.get('psy_mute')===true,actx=null;
function tone(seq){if(muted)return;try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();const t0=actx.currentTime+.01;
  seq.forEach(([f,st,d,type,vol,f2])=>{const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.setValueAtTime(f,t0+st);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+st+d);g.gain.setValueAtTime(.0001,t0+st);g.gain.exponentialRampToValueAtTime(vol,t0+st+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+st+d);o.connect(g);g.connect(actx.destination);o.start(t0+st);o.stop(t0+st+d+.05)})}catch(e){}}
const SFX={
  ok:()=>tone([[523,0,.16,'sine',.25],[659,.09,.16,'sine',.25],[784,.18,.4,'sine',.3],[1568,.18,.3,'sine',.05]]),
  bad:()=>tone([[196,0,.22,'sawtooth',.09,170],[147,.2,.38,'sawtooth',.09,120]]),
  next:()=>tone([[880,0,.08,'triangle',.08]]),
  streak:()=>tone([[523,0,.12,'triangle',.2],[659,.1,.12,'triangle',.2],[784,.2,.12,'triangle',.2],[1047,.3,.5,'triangle',.25]]),
  done:()=>tone([[392,0,.2,'sine',.2],[523,.15,.2,'sine',.2],[659,.3,.2,'sine',.2],[784,.45,.6,'sine',.25]])
};
const ICON_ON='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>';
const ICON_OFF='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
function paintSnd(){const b=$('#snd');b.innerHTML=muted?ICON_OFF:ICON_ON;b.classList.toggle('off',muted);b.title=b.ariaLabel=muted?'تشغيل الصوت':'كتم الصوت'}
paintSnd();
$('#snd').onclick=()=>{muted=!muted;store.set('psy_mute',muted);paintSnd();toast(muted?'تم كتم الصوت':'تم تشغيل الصوت');if(!muted)SFX.next()};
const last=store.get('psy_last');if(last)$('#nm').value=last;
$('#lform').addEventListener('submit',e=>{e.preventDefault();const n=$('#nm').value.trim();if(n.length<2){$('#nerr').textContent='اكتب اسمك من فضلك (حرفان على الأقل)';return}$('#nerr').textContent='';login(n)});
function login(n){S.name=n;S.d=store.get('psy_u_'+n)||{ans:{},flag:[]};store.set('psy_last',n);$('#hname').textContent=n;renderHome();show('home');toast('أهلاً '+n+'، بالتوفيق في مراجعتك')}
$('#logout').onclick=()=>ask('تسجيل الخروج','سيُحفظ تقدّمك باسمك، ويمكنك العودة إليه في أي وقت.',()=>{S={name:'',d:{ans:{},flag:[]}};show('login')});

/* home */
function stats(ids){const a=ids.filter(i=>S.d.ans[i]);const ok=a.filter(i=>S.d.ans[i].ok).length;return{done:a.length,ok,acc:a.length?Math.round(ok/a.length*100):0}}
function renderHome(){
  const h=new Date().getHours();
  $('#hgreet').textContent=(h<12?'صباح الخير':'مساء الخير')+'، '+S.name;
  const st=stats(Q.map(q=>q.id));
  $('#hmsg').textContent=st.done===0?'جاهز لأول جلسة مراجعة؟ ابدأ بالمجموعة الأولى، وكل سؤال معه تفسيره.':st.done<Q.length?'أنجزت '+st.done+' من '+Q.length+' سؤالًا. استمر، أنت في الطريق الصحيح.':'أنهيت جميع الأسئلة المتاحة! أعد الأخطاء لتثبيت المعلومة.';
  $('#s1').textContent=st.done;$('#s2').textContent=st.acc+'%';$('#s3').textContent=S.d.flag.length;
  $('#groups').innerHTML=GROUPS.map(g=>{
    if(!g.ready)return`<div class="grp lock"><div class="row"><h4>${g.title}</h4><span class="soon">قريبًا</span></div><p>تُضاف تباعًا بعد المراجعة والتدقيق</p></div>`;
    const ids=Q.filter(q=>q.id>=g.from&&q.id<=g.to).map(q=>q.id),s=stats(ids),p=Math.round(s.done/ids.length*100);
    const tps=[...new Set(ids.map(i=>byId(i).t))];
    return`<button class="grp ready" data-g="${g.id}"><div class="row"><div><h4>${g.title}</h4><p>الأسئلة ${g.from}–${g.to} · ${ids.length} سؤالًا</p></div><span class="ring" style="background:conic-gradient(var(--deep) ${p}%,var(--mint) 0)"><b>${p}%</b></span></div><div class="chips">${tps.slice(0,4).map(t=>`<span class="chip">${TOP[t]}</span>`).join('')}${tps.length>4?`<span class="chip">+${tps.length-4}</span>`:''}</div><p>${s.done?`الدقة ${s.acc}% · ${s.ok} صحيحة`:'لم تبدأ بعد، ابدأ الآن'}</p></button>`}).join('');
  showTip();
}
function showTip(){const t=TIPS[tipI%TIPS.length];$('#tipT').textContent='معلومة سريعة: '+t[0];$('#tipB').textContent=t[1]}
$('#tipN').onclick=()=>{tipI++;showTip()};
$('#groups').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){cur=+b.dataset.g;filt='all';renderGroup();show('group')}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const v=b.dataset.go;if(v==='home')renderHome();if(v==='group')renderGroup();show(v)});

/* group */
const gIds=()=>{const g=GROUPS.find(x=>x.id===cur);return Q.filter(q=>q.id>=g.from&&q.id<=g.to).map(q=>q.id)};
function renderGroup(){
  const g=GROUPS.find(x=>x.id===cur),ids=gIds(),s=stats(ids);
  $('#gtitle').textContent=g.title;
  $('#gsub').textContent=`${ids.length} سؤالًا في ${new Set(ids.map(i=>byId(i).t)).size} محاور · أنجزت ${s.done} · الدقة ${s.acc}%`;
  const w=ids.filter(i=>S.d.ans[i]&&!S.d.ans[i].ok).length,f=ids.filter(i=>S.d.flag.includes(i)).length;
  $('#wsub').textContent=w?`لديك ${w} سؤالًا تحتاج إعادة.`:'لا توجد أخطاء مسجلة حتى الآن.';
  $('#fsub').textContent=f?`${f} سؤالًا معلَّمًا للمراجعة.`:'علّم أي سؤال أثناء الحل ليظهر هنا.';
  const tps=[...new Set(ids.map(i=>byId(i).t))];
  $('#filters').innerHTML=[`<button class="fchip ${filt==='all'?'on':''}" data-f="all">الكل (${ids.length})</button>`].concat(tps.map(t=>`<button class="fchip ${filt===t?'on':''}" data-f="${t}">${TOP[t]} (${ids.filter(i=>byId(i).t===t).length})</button>`)).join('');
  const shown=fIds();
  $('#fcount').textContent=filt==='all'?'اضغط على أي رقم لفتح السؤال':`${shown.length} أسئلة في هذا المحور`;
  $('#qgrid').innerHTML=shown.map(i=>{const a=S.d.ans[i];return`<button class="cell ${a?(a.ok?'ok':'bad'):''} ${S.d.flag.includes(i)?'fl':''}" data-q="${i}" aria-label="السؤال ${i}">${i}</button>`}).join('');
  $('#notes').hidden=$('#notes').previousElementSibling.hidden=cur!==1;
  $('#notes').innerHTML=NOTES.map(n=>`<div class="note"><b>${n[0]}</b><p>${n[1]}</p></div>`).join('');
}
const fIds=()=>gIds().filter(i=>filt==='all'||byId(i).t===filt);
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){filt=b.dataset.f;renderGroup()}});
$('#qgrid').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const ids=fIds();startQuiz(ids,ids.indexOf(+b.dataset.q),filt==='all'?'المجموعة كاملة':TOP[filt])});
$('#mQuiz').addEventListener('click',e=>{const r=e.target.closest('[data-ord]');const ids=fIds();startQuiz(r&&r.dataset.ord==='rnd'?shuf(ids):ids,0,filt==='all'?'المجموعة كاملة':TOP[filt])});
$('#mCards').onclick=()=>startCards(fIds());
$('#mWrong').onclick=()=>{const ids=gIds().filter(i=>S.d.ans[i]&&!S.d.ans[i].ok);if(!ids.length)return toast('لا توجد أخطاء لمراجعتها، أحسنت!');startQuiz(ids,0,'مراجعة الأخطاء')};
$('#mFlag').onclick=()=>{const ids=gIds().filter(i=>S.d.flag.includes(i));if(!ids.length)return toast('لم تعلّم أي سؤال بعد');startQuiz(ids,0,'الأسئلة المعلَّمة')};

function toggleFlag(id){const f=S.d.flag,k=f.indexOf(id);k<0?f.push(id):f.splice(k,1);save();return k<0}

/* quiz */
function startQuiz(ids,start,label){sess={ids,i:Math.max(0,start),res:{},ord:{},streak:0,best:0,label};show('quiz');renderQ()}
function renderQ(){
  const id=sess.ids[sess.i],q=byId(id),ord=sess.ord[id]||(sess.ord[id]=shuf(q.o.map((_,i)=>i))),r=sess.res[id];
  const done=Object.keys(sess.res).length,n=sess.ids.length;
  let fb='';
  if(r){const okText=q.o[q.a];fb=`<div class="fb ${r.ok?'ok':'bad'}"><h4>${esc(r.msg)}</h4>${r.ok?'':`<p>الإجابة الصحيحة: <b>${esc(okText)}</b></p>`}<p class="ex"><b>التفسير: </b>${esc(q.e)}</p>${q.warn?'<p class="ex"><b>ملاحظة: </b>هذه الدرجة تحتاج مراجعة دليل اختبار نبتون الأصلي قبل اعتمادها حقيقةً معيارية.</p>':''}</div>`}
  $('#qbox').innerHTML=`
  <div class="qtop"><button class="x" data-go="group">✕ إنهاء</button><div class="bar"><i style="width:${done/n*100}%"></i></div><span class="cnt">${sess.i+1} / ${n}</span>${sess.streak>=3?`<span class="streak">${sess.streak} صحيحة متتالية</span>`:''}</div>
  <div class="qcard" key="${id}">
    <div class="qmeta"><span class="qnum">السؤال ${id}</span><span class="chip">${TOP[q.t]}</span>${q.warn?'<span class="warn">يحتاج تحقق من المصدر</span>':''}<button class="flag ${S.d.flag.includes(id)?'on':''}" id="fl">${S.d.flag.includes(id)?'معلَّم للمراجعة':'علّم للمراجعة'}</button></div>
    <p class="qtext">${esc(q.q)}</p>
    <div class="opts">${ord.map((oi,k)=>{let c='';if(r){if(oi===q.a)c='ok';else if(k===r.k)c='bad';else c='dim'}return`<button class="opt ${c}" data-k="${k}" ${r?'disabled':''}><span class="l">${L[k]}</span><span>${esc(q.o[oi])}</span></button>`}).join('')}</div>
    ${fb}
    <div class="qnav"><button class="btn ghost" id="prv" ${sess.i===0?'disabled':''}>→ السابق</button>${sess.i<n-1?`<button class="btn" id="nxt">${r?'التالي':'تخطَّ'} ←</button>`:`<button class="btn cor" id="fin">عرض النتيجة</button>`}</div>
  </div>
  <div class="kbd">اختصارات: ١–٤ أو أ–د للاختيار · Enter للتالي · ${esc(sess.label)}</div>`;
}
function answer(k){
  const id=sess.ids[sess.i];if(sess.res[id])return;const q=byId(id),ok=sess.ord[id][k]===q.a;
  sess.streak=ok?sess.streak+1:0;sess.best=Math.max(sess.best,sess.streak);
  let msg=ok?pick(OK_MSG):pick(BAD_MSG);if(ok&&sess.streak===5)msg='خمس إجابات صحيحة متتالية! أداء رائع';
  sess.res[id]={k,ok,msg};S.d.ans[id]={ok,t:Date.now()};save();renderQ();
  ok?(sess.streak===5?SFX.streak():SFX.ok()):SFX.bad();
}
$('#qbox').addEventListener('click',e=>{
  const o=e.target.closest('.opt');if(o&&!o.disabled)return answer(+o.dataset.k);
  const t=e.target.closest('button');if(!t)return;
  if(t.id==='prv'){sess.i--;renderQ()}
  if(t.id==='nxt'){sess.i++;renderQ();SFX.next()}
  if(t.id==='fin')finish();
  if(t.id==='fl'){const on=toggleFlag(sess.ids[sess.i]);toast(on?'أُضيف إلى الأسئلة المعلَّمة':'أُزيل من الأسئلة المعلَّمة');renderQ()}
});
document.addEventListener('keydown',e=>{
  if(!$('#quiz').classList.contains('on')||$('#modal').classList.contains('on'))return;
  const m={'1':0,'2':1,'3':2,'4':3,'١':0,'٢':1,'٣':2,'٤':3,'أ':0,'ب':1,'ج':2,'د':3}[e.key];
  if(m!==undefined)answer(m);
  if(e.key==='Enter'){e.preventDefault();sess.i<sess.ids.length-1?(sess.i++,renderQ(),SFX.next()):finish()}
});
function finish(){
  const ids=sess.ids,ans=ids.filter(i=>sess.res[i]),ok=ans.filter(i=>sess.res[i].ok).length,n=ids.length,p=Math.round(ok/n*100);
  const wrong=ans.filter(i=>!sess.res[i].ok),skip=n-ans.length;
  const [t,m]=p>=90?['أداء متميز!','مستوى ممتاز يليق بأخصائي متمكن. ثبّت ما تعلمته ببطاقات المراجعة.']:p>=70?['أداء جيد جدًا','أنت قريب من الإتقان. أعد الأسئلة الخاطئة مرة واحدة وستلاحظ الفرق.']:p>=50?['بداية جيدة','الأساس موجود. اقرأ التفسيرات بتركيز ثم أعد المحاولة.']:['كل بداية تحتاج صبرًا','لا تقلق من النتيجة الآن؛ المهم أنك عرفت ما تحتاج مراجعته. جرّب بطاقات المراجعة أولًا.'];
  $('#rbox').innerHTML=`
    <div class="big" style="background:conic-gradient(${p>=70?'var(--ok)':p>=50?'var(--gold)':'var(--coral)'} ${p}%,var(--mint) 0)"><b>${p}%</b></div>
    <h2>${t}</h2><p>${m}<br>صحيحة: <b>${ok}</b> · خاطئة: <b>${wrong.length}</b>${skip?` · متروكة: <b>${skip}</b>`:''} · أطول سلسلة صحيحة: <b>${sess.best}</b></p>
    <div class="resbtns">${wrong.length?'<button class="btn cor" id="rw">أعد الأخطاء فقط</button>':''}<button class="btn" id="ra">أعد الاختبار</button><button class="btn ghost" data-go="group">العودة للمجموعة</button></div>
    ${wrong.length?`<div class="wlist"><h3>راجع هذه الأسئلة</h3>${wrong.map(i=>{const q=byId(i);return`<div class="witem"><b>${i}. ${esc(q.q)}</b><p class="c">✓ ${esc(q.o[q.a])}</p><p>${esc(q.e)}</p></div>`}).join('')}</div>`:''}`;
  $('#rbox').dataset.w=wrong.join(',');$('#rbox').dataset.all=ids.join(',');$('#rbox').dataset.l=sess.label;
  show('result');p>=50?SFX.done():SFX.next();
}
$('#rbox').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=$('#rbox').dataset;
  if(b.id==='rw')startQuiz(d.w.split(',').map(Number),0,'مراجعة الأخطاء');
  if(b.id==='ra')startQuiz(d.all.split(',').map(Number),0,d.l)});

/* flashcards */
function startCards(ids){fc={ids:shuf(ids),i:0,flip:false,known:0};show('cards');renderC()}
function renderC(){
  const n=fc.ids.length;
  if(fc.i>=n){$('#cbox').innerHTML=`<div class="res"><div class="big" style="background:conic-gradient(var(--ok) ${Math.round(fc.known/n*100)}%,var(--mint) 0)"><b>${fc.known}/${n}</b></div><h2>أنهيت البطاقات!</h2><p>حفظت ${fc.known} بطاقة، والبقية أُضيفت إلى الأسئلة المعلَّمة لتعود إليها.</p><div class="resbtns"><button class="btn" id="cagain">ابدأ من جديد</button><button class="btn ghost" data-go="group">العودة للمجموعة</button></div></div>`;return}
  const q=byId(fc.ids[fc.i]);
  $('#cbox').innerHTML=`
  <div class="qtop"><button class="x" data-go="group">✕ إنهاء</button><div class="bar"><i style="width:${fc.i/n*100}%"></i></div><span class="cnt">${fc.i+1} / ${n}</span></div>
  <div class="fc ${fc.flip?'flip':''}" id="fcard"><div class="fci" role="button" tabindex="0" aria-label="اقلب البطاقة">
    <div class="face"><div class="qmeta"><span class="qnum">السؤال ${q.id}</span><span class="chip">${TOP[q.t]}</span></div><p class="qtext">${esc(q.q)}</p><span class="hint">فكّر في الإجابة ثم اضغط لقلب البطاقة</span></div>
    <div class="face b"><span class="hint" style="margin:0">الإجابة الصحيحة</span><div class="ans">${esc(q.o[q.a])}</div><p style="margin:0">${esc(q.e)}</p><span class="hint">اضغط للعودة إلى السؤال</span></div>
  </div></div>
  <div class="fcbtns">${fc.flip?'<button class="btn alt" id="cno">أحتاج مراجعة</button><button class="btn" id="cyes">حفظتها ✓</button>':'<button class="btn" id="cflip">اقلب البطاقة</button>'}</div>`;
}
$('#cbox').addEventListener('click',e=>{
  if(e.target.closest('.fci')||e.target.closest('#cflip')){fc.flip=!fc.flip;renderC();return}
  const b=e.target.closest('button');if(!b)return;const id=fc.ids[fc.i];
  if(b.id==='cyes'){fc.known++;const k=S.d.flag.indexOf(id);if(k>=0){S.d.flag.splice(k,1);save()}fc.i++;fc.flip=false;renderC()}
  if(b.id==='cno'){if(!S.d.flag.includes(id)){S.d.flag.push(id);save()}fc.i++;fc.flip=false;renderC()}
  if(b.id==='cagain')startCards(fc.ids);
});
$('#cbox').addEventListener('keydown',e=>{if(e.target.classList.contains('fci')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();fc.flip=!fc.flip;renderC()}});
}
