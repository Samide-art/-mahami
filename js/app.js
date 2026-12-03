import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from './config.js';
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.1/+esm';
const translations=const translations={"ليس لديك حساب؟ أنشئ حسابًا":"Don't have an account? Create one","لديك حساب؟ سجّل الدخول":"Already have an account? Log in","دخول":"Log in","إنشاء الحساب":"Create account","أدخل البريد الإلكتروني وكلمة المرور.":"Enter your email address and password.","تم إنشاء الحساب. تحقق من بريدك الإلكتروني لتأكيد الحساب ثم سجّل الدخول.":"Account created. Check your email to confirm it, then log in.","تعذر إتمام العملية.":"Unable to complete the request.","تعذر تحميل بياناتك: ":"Unable to load your data: ","تعذر تهيئة جلسة الدخول: ":"Unable to initialize your session: ","اليوم":"Today","الأسبوع":"Week","الشهر":"Month","سجل الإنجاز":"Activity log","الإحصائيات":"Analytics","المراجعة":"Journal","الإعدادات":"Settings","مساحة تطويرك الشخصي":"YOUR PERSONAL GROWTH SPACE","الوقت الحالي":"Current time","الآن":"NOW","تسجيل الخروج":"Log out","نسبة إنجاز اليوم":"Today's completion","النقاط المكتملة / المستهدفة":"Points completed / target","المهام المكتملة":"Completed tasks","مهام اليوم":"Today's tasks","ما المهمة التي تريد إنجازها؟":"What task would you like to complete?","سهلة · 1 نقطة":"Easy · 1 point","متوسطة · 2 نقطتان":"Medium · 2 points","صعبة · 3 نقاط":"Hard · 3 points","تكرار المهمة":"Task recurrence","اليوم فقط":"Today only","يوميًا":"Daily","إضافة":"Add","حذف":"Delete","أضف مهامك لهذا اليوم، وسيُحسب الهدف تلقائيًا من مجموع نقاطها.":"Add tasks for today. Your goal is calculated automatically from their total points.","مؤشر التقدم":"Progress overview","الهدف اليومي = مجموع نقاط جميع مهام اليوم. كلما أكملت مهمة ارتفعت نسبة تقدمك.":"Daily goal = the total points of all today's tasks. Complete tasks to increase your progress.","النقاط المتبقية":"Remaining points","نسبة التقدم الإجمالية":"Overall progress","النقاط المنجزة / المستهدفة":"Points completed / target","إنجاز المهام":"Task completion","مؤشر التقدم اليومي":"Daily progress","سجل إنجازك":"Your activity log","سيظهر سجل إنجازك هنا بعد إضافة المهام.":"Your activity log will appear here after you add tasks.","إعدادات الحساب":"Account settings","بيانات المهام والتقدم محفوظة في قاعدة بياناتك على Supabase، وتُحمّل عند تسجيل الدخول من أي جهاز.":"Your tasks and progress are saved in Supabase and load when you sign in from any device.","البريد الإلكتروني":"Email address","بداية الأسبوع":"Week starts on","الأحد":"Sunday","الإثنين":"Monday","السبت":"Saturday","الهدف اليومي الافتراضي":"Default daily goal","تمت إضافة المهمة اليومية.":"Daily task added.","تمت إضافة مهمة اليوم فقط.":"Task added for today only.","تعذر الحفظ: ":"Unable to save: ","تعذر تحديث المهمة: ":"Unable to update task: ","تعذر حذف المهمة: ":"Unable to delete task: ","اختر هدفًا بين 1 و100 نقطة.":"Choose a goal between 1 and 100 points.","تعذر حفظ الهدف: ":"Unable to save goal: ","تم حفظ هدفك اليومي.":"Your daily goal has been saved.","مراجعة جديدة":"New journal entry","تعديل المراجعة":"Edit journal entry","دوّن أفكارك، ملاحظاتك، وما تريد تذكره لاحقًا.":"Write down your thoughts, notes, and things you want to remember.","عنوان المراجعة":"Entry title","التاريخ":"Date","ملاحظاتك وتدويناتك":"Your notes","مثلاً: مراجعة يوم الأحد":"For example: Sunday review","اكتب ما أنجزته، ما تعلمته، الأفكار التي تريد الاحتفاظ بها، وما ستعمل عليه لاحقًا...":"Write what you accomplished, learned, ideas to keep, and what you'll work on next...","حفظ التعديلات":"Save changes","حفظ المراجعة":"Save entry","دفتر المراجعات":"Journal","تصدير PDF":"Export PDF","لا توجد ملاحظات بعد. ابدأ أول مراجعة واكتب ما تعلمته أو ما تريد تحسينه.":"No notes yet. Create your first entry to record what you learned or want to improve.","أدخل عنوان المراجعة والتاريخ.":"Enter an entry title and date.","تم حفظ المراجعة في حسابك.":"Your journal entry has been saved.","تعذر حفظ المراجعة: ":"Unable to save entry: ","هل تريد حذف هذه المراجعة نهائيًا؟":"Do you want to permanently delete this entry?","تعذر الحذف: ":"Unable to delete: ","تم حذف المراجعة.":"Journal entry deleted.","اختر لغة التطبيق":"Choose your language","يمكنك تغيير اللغة لاحقًا من الإعدادات.":"You can change your language later in Settings.","تصدير CSV":"Export CSV","حفظ الهدف":"Save goal","كلمة المرور":"Password","سجّل ما أنجزته آخر اليوم. يعطيك الموقع تقييمًا من عشرة، ويحسب نموّك بدقة.":"Record what you accomplished today. Mahami scores your progress out of ten and tracks your growth.","مهامي":"Mahami","التنقل":"Navigation","نقاط":"points","نقطة":"points","مكتملة":"Completed","غير مكتملة":"Not completed","حفظ":"Save","تعديل":"Edit","لا توجد تدوينات لتصديرها بعد.":"There are no journal entries to export yet.","اسمح بالنوافذ المنبثقة لتصدير PDF.":"Allow pop-ups to export the PDF.","تقرير مهامي":"My Mahami Report","مراجعاتي":"My journal entries","آخر أسبوع":"Last week","آخر أسبوعين":"Last two weeks","آخر شهر":"Last month","آخر 60 يومًا":"Last 60 days","آخر 90 يومًا":"Last 90 days","أيام الاستمرار":"Active days","أطول سلسلة":"Longest streak","أطول انقطاع":"Longest break","النقاط المنجزة":"Points completed","معدل الإنجاز":"Completion rate","اللغة":"Language","سجّل الدخول":"Log in","إنشاء حساب":"Create account","تعذر تحميل مكوّن تسجيل الدخول. تحقق من اتصال الإنترنت ثم أعد المحاولة.":"Unable to load the sign-in component. Check your internet connection and try again.","سجّل ما أنجزته آخر اليوم.":"Record what you accomplished today.","فتح":"Open","السجل":"Activity log","سجّل ما أنجزته آخر اليوم، واحصل على تقييم من عشرة، وتابع نموّك يوميًا وأسبوعيًا وشهريًا.":"Record what you accomplish each day, get a score out of ten, and track your daily, weekly, and monthly growth.","لم تسجل مهامًا في الفترة الحالية بعد. ابدأ بإضافة مهامك لتظهر تحليلاتك.":"No tasks recorded for this period yet. Add tasks to see your analytics.","نقاطك ارتفعت بمقدار ":"Your points increased by "," نقطة مقارنة بالفترة السابقة. استمر على هذا النسق.":" points compared with the previous period. Keep it up.","إنجازك أقل بمقدار ":"Your achievement is down by "," نقطة من الفترة السابقة. جرّب تقسيم المهام الكبيرة إلى خطوات أصغر.":" points compared with the previous period. Try breaking large tasks into smaller steps.","مستوى نقاطك مماثل للفترة السابقة. يمكنك رفعه بإضافة هدف يومي واقعي.":"Your points are about the same as the previous period. Try setting a realistic daily goal.","أنجزت ":"You completed ","% من المهام المسجلة في آخر 60 يومًا.":"% of tasks recorded in the last 60 days.","أفضل يوم في آخر أسبوع كان ":"Your best day in the last week was "," بـ ":" with "," نقطة.":" points.","لديك ":"You have "," أيام أُضيفت فيها مهام دون إكمال أي منها؛ راجع حجم أهداف تلك الأيام.":" days when tasks were added but none were completed. Consider adjusting those daily goals.","أفضل يوم في آخر أسبوع كان":"Best day in the last week was","أقل":"Less","أكثر":"More","المهمة":"Task","الصعوبة":"Difficulty","الحالة":"Status","وقت الإنجاز":"Completion time","تم تجهيز ملف CSV.":"CSV file is ready.","اسمح بالنوافذ المنبثقة لتصدير التقرير PDF.":"Allow pop-ups to export the PDF report.","يوم":"days","النقاط المنجزة يوميًا":"Points completed per day","كل نقطة تمثل يومًا واحدًا · مرّر على النقاط لعرض التفاصيل":"Each point represents one day · Hover over points for details","ستظهر أفضل أيامك هنا بعد تسجيل الإنجازات.":"Your best days will appear here after you record achievements.","الفترة الزمنية":"Time period","اختر الفترة التي تريد تحليل أدائك خلالها.":"Choose the period you want to analyze.","مستوى النشاط":"Activity level","منحنى النشاط":"Activity trend","تغير النقاط المنجزة يوميًا خلال الفترة المحددة.":"Daily points completed during the selected period.","يومًا":"days","أعلى إنجاز:":"Highest achievement:","الهدف اليومي:":"Daily goal:","الاستمرار والتقطع":"Consistency and breaks","قياس انتظامك الفعلي، وليس عدد المهام فقط.":"Measure your consistency, not just the number of tasks.","أيام متتالية حاليًا":"Current consecutive days","أطول سلسلة في الفترة":"Longest streak in period","أطول انقطاع بالأيام":"Longest break in days","الانتظام":"Consistency","أيام النشاط: ":"Active days: ","أيام دون إنجاز: ":"Days without completion: ","أيام أُضيفت فيها مهام: ":"Days with tasks added: ","جودة الإنجاز":"Achievement quality","أيام مكتملة بالكامل":"Fully completed days","نسبة إكمال المهام":"Task completion rate","السلسلة الحالية الإجمالية":"Current overall streak","أفضل يوم:":"Best day:","لا توجد إنجازات مسجلة بعد":"No achievements recorded yet","أفضل 3 أيام":"Top 3 days","الأيام الأعلى من حيث النقاط المنجزة":"Days with the most points completed","الهدف اليومي":"Daily goal","أنجزت اليوم ":"Today you completed "," من ":" of "," نقطة مستهدفة.":" target points.","تعديل الهدف اليومي":"Edit daily goal","خريطة النشاط السنوية":"Yearly activity map","نظرة سريعة على انتظامك خلال آخر 12 شهرًا":"A quick look at your consistency over the last 12 months","قراءة ذكية لأدائك":"Insights into your performance","تقرير النشاط الكامل":"Full activity report","تصدير سجل المهام والإحصائيات للفترة المحددة: ":"Export tasks and statistics for the selected period: ","تدوينة محفوظة":"saved entries","تدوينة":"entry"};
let appLanguage=localStorage.getItem('mahami-language')==='en'?'en':'ar';
function tr(value){let out=String(value);if(appLanguage==='en'){for(const [ar,en] of Object.entries(translations).sort((a,b)=>b[0].length-a[0].length))out=out.split(ar).join(en);}else{for(const [ar,en] of Object.entries(translations).sort((a,b)=>b[1].length-a[1].length))out=out.split(en).join(ar);}return out;}
function applyLanguage(lang){
 appLanguage=lang==='en'?'en':'ar';
 document.documentElement.lang=appLanguage;
 document.documentElement.dir=appLanguage==='ar'?'rtl':'ltr';
 const screen=document.querySelector('#language-screen');if(screen)screen.hidden=true;
 const auth=document.querySelector('#auth');if(auth)auth.hidden=false;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let node;while((node=walker.nextNode())){if(node.parentElement&&['SCRIPT','STYLE'].includes(node.parentElement.tagName))continue;node.nodeValue=tr(node.nodeValue);}
 document.querySelectorAll('input,textarea,button,[aria-label],[title]').forEach(el=>{
  for(const attr of ['placeholder','aria-label','title'])if(el.hasAttribute(attr))el.setAttribute(attr,tr(el.getAttribute(attr)));
 });
}
document.querySelectorAll('[data-language-choice]').forEach(b=>b.addEventListener('click',()=>{
 const lang=b.dataset.languageChoice;localStorage.setItem('mahami-language',lang);applyLanguage(lang);
 if(typeof showAuth==='function')showAuth();
}));
const savedLanguage=localStorage.getItem('mahami-language');
if(savedLanguage)applyLanguage(savedLanguage);else{const screen=document.querySelector('#language-screen');if(screen)screen.hidden=false;const auth=document.querySelector('#auth');if(auth)auth.hidden=true;}


const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const $ = s => document.querySelector(s);
let user = null, entries = [], reviews = [], editingReviewId = null, settings = { week_start: 0, daily_target: 10 }, authMode = 'login', view = 'today';
const dateKey = d => [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today = () => dateKey(new Date());
const shiftDate = (date, days) => { const d = new Date(date+'T12:00:00'); d.setDate(d.getDate()+days); return dateKey(d); };
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = d => new Date(d+'T12:00:00').toLocaleDateString(appLanguage==='en'?'en-US':'ar-DZ',{weekday:'long',day:'numeric',month:'long'});
const shortDate = d => new Date(d+'T12:00:00').toLocaleDateString(appLanguage==='en'?'en-US':'ar-DZ',{day:'numeric',month:'short'});
const dayEntries = d => entries.filter(e=>e.entry_date===d);
const tasksFor = d => dayEntries(d).filter(e=>e.kind==='task');
const taskPoints = list => list.reduce((n,e)=>n+Number(e.difficulty||0),0);
const donePoints = list => list.filter(e=>e.is_completed).reduce((n,e)=>n+Number(e.difficulty||0),0);
const pct = (done,total) => total ? Math.min(100,Math.round(done/total*100)) : 0;
const dayStats = d => {const t=tasksFor(d), total=taskPoints(t), done=donePoints(t);return {total,done,pct:pct(done,total),count:t.length,completed:t.filter(x=>x.is_completed).length};};
const sumStats = dates => dates.reduce((a,d)=>{const x=dayStats(d);a.done+=x.done;a.total+=x.total;a.tasks+=x.count;a.completed+=x.completed;a.active+=x.count>0?1:0;return a;},{done:0,total:0,tasks:0,completed:0,active:0});
const lastDays = (n,end=today()) => Array.from({length:n},(_,i)=>shiftDate(end,i-(n-1)));
function toast(s){const t=$('#toast');t.textContent=tr(s);t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function authMessage(s,error=false){$('#auth-msg').textContent=tr(s);$('#auth-msg').style.color=error?'#b42318':'#667085'}
function showAuth(){ $('#app').hidden=true; $('#auth').hidden=false; $('#auth-toggle').textContent=tr(authMode==='login'?'ليس لديك حساب؟ أنشئ حسابًا':'لديك حساب؟ سجّل الدخول'); $('#auth-submit').textContent=tr(authMode==='login'?'دخول':'إنشاء الحساب'); $('#auth-pass').autocomplete=authMode==='login'?'current-password':'new-password'; $('#auth-pass').value=''; authMessage('');}
async function handleAuth(e){e.preventDefault();const email=$('#auth-email').value.trim(),password=$('#auth-pass').value;if(!email||!password)return authMessage('أدخل البريد الإلكتروني وكلمة المرور.',true);$('#auth-submit').disabled=true;try{if(authMode==='login'){const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;}else{const {data,error}=await supabase.auth.signUp({email,password});if(error)throw error;if(!data.session){authMessage('تم إنشاء الحساب. تحقق من بريدك الإلكتروني لتأكيد الحساب ثم سجّل الدخول.');return;}}}catch(e){authMessage(e.message||'تعذر إتمام العملية.',true)}finally{$('#auth-submit').disabled=false;}}
$('#auth-form').addEventListener('submit',handleAuth);
$('#auth-toggle').addEventListener('click',()=>{authMode=authMode==='login'?'signup':'login';showAuth()});
async function loadData(){
 const results=await Promise.all([
  supabase.from('mahami_entries').select('*').order('entry_date',{ascending:false}).order('created_at',{ascending:true}),
  supabase.from('mahami_settings').select('week_start,daily_target').maybeSingle(),
  supabase.from('mahami_reviews').select('*').order('review_date',{ascending:false}).order('updated_at',{ascending:false})
 ]);
 const entriesResult=results[0],settingsResult=results[1],reviewsResult=results[2];
 if(entriesResult.error)throw entriesResult.error;
 if(settingsResult.error)throw settingsResult.error;
 if(reviewsResult.error)throw reviewsResult.error;
 entries=entriesResult.data||[];
 settings={week_start:Number(settingsResult.data?.week_start??0),daily_target:Number(settingsResult.data?.daily_target??10)};
 reviews=reviewsResult.data||[];
 await materializeDailyTasks();
}
async function materializeDailyTasks(){
 const date=today(), groups=new Map();
 for(const entry of entries){
  if(entry.kind!=='task'||entry.recurrence_type!=='daily'||!entry.recurrence_id)continue;
  const previous=groups.get(entry.recurrence_id);
  if(!previous||String(entry.entry_date)>String(previous.entry_date))groups.set(entry.recurrence_id,entry);
 }
 for(const [seriesId,template] of groups){
  if(entries.some(e=>e.kind==='task'&&e.entry_date===date&&e.recurrence_id===seriesId))continue;
  const {data,error}=await supabase.from('mahami_entries').insert({
   entry_date:date,kind:'task',title:template.title,difficulty:template.difficulty,
   is_completed:false,recurrence_type:'daily',recurrence_id:seriesId
  }).select().single();
  if(error)throw error;
  entries.push(data);
 }
}
let startingUserId=null,loadedUserId=null;
async function startApp(){
 if(!user?.id)return;
 if(startingUserId===user.id)return;
 startingUserId=user.id;
 try{
  await loadData();
  loadedUserId=user.id;
  $('#auth').hidden=true;$('#app').hidden=false;render();
 }catch(e){
  console.error('Mahami data loading failed:',e);
  showAuth();authMessage('تعذر تحميل بياناتك: '+(e?.message||String(e)),true);
 }finally{startingUserId=null;}
}
supabase.auth.onAuthStateChange((event,session)=>{
 const nextUser=session?.user||null;
 user=nextUser;
 if(nextUser){
  if(loadedUserId!==nextUser.id)queueMicrotask(()=>startApp());
 }else{
  loadedUserId=null;startingUserId=null;showAuth();
 }
});
(async()=>{
 try{
  const {data,error}=await supabase.auth.getSession();
  if(error)throw error;
  user=data?.session?.user||null;
  if(user&&loadedUserId!==user.id)await startApp();else if(!user)showAuth();
 }catch(e){
  console.error('Mahami session initialization failed:',e);
  showAuth();authMessage('تعذر تهيئة جلسة الدخول: '+(e?.message||String(e)),true);
 }
})();
async function addTask(name,difficulty,repeat='once'){
 const seriesId=repeat==='daily'?crypto.randomUUID():null;
 const payload={entry_date:today(),kind:'task',title:name,difficulty,is_completed:false,recurrence_type:repeat,recurrence_id:seriesId};
 const {data,error}=await supabase.from('mahami_entries').insert(payload).select().single();
 if(error)throw error;entries.push(data);
}
async function toggleTask(id,checked){const {data,error}=await supabase.from('mahami_entries').update({is_completed:checked,completed_at:checked?new Date().toISOString():null}).eq('id',id).select().single();if(error)throw error;entries=entries.map(e=>e.id===id?data:e);}
async function deleteTask(id){
 const task=entries.find(e=>e.id===id);
 if(task?.recurrence_type==='daily'&&task.recurrence_id){
  const {error:stopError}=await supabase.from('mahami_entries').update({recurrence_type:'once'}).eq('recurrence_id',task.recurrence_id);
  if(stopError)throw stopError;
  entries=entries.map(e=>e.recurrence_id===task.recurrence_id?{...e,recurrence_type:'once'}:e);
 }
 const {error}=await supabase.from('mahami_entries').delete().eq('id',id);if(error)throw error;entries=entries.filter(e=>e.id!==id);
}
function datesFor(period){const now=new Date();if(period==='week'){const offset=(now.getDay()-Number(settings.week_start||0)+7)%7;const start=new Date(now);start.setDate(now.getDate()-offset);return Array.from({length:7},(_,i)=>{const d=new Date(start);d.setDate(start.getDate()+i);return dateKey(d)});}return Array.from({length:now.getDate()},(_,i)=>dateKey(new Date(now.getFullYear(),now.getMonth(),i+1)));}
function streakCount(){let n=0,d=today();if(dayStats(d).completed===0)d=shiftDate(d,-1);while(dayStats(d).completed>0&&n<365){n++;d=shiftDate(d,-1);}return n;}
function statCard(label,value,sub=''){return '<div class="stat"><small>'+label+'</small><strong>'+value+'</strong>'+(sub?'<div class="stat-sub">'+sub+'</div>':'')+'</div>';}
function barRow(label,value,max,sub=''){const width=max?Math.max(0,Math.min(100,Math.round(value/max*100))):0;return '<div class="chart-row"><div class="chart-label"><span>'+label+'</span><b>'+value+'</b></div><div class="bar"><i style="width:'+width+'%"></i></div>'+(sub?'<small class="muted">'+sub+'</small>':'')+'</div>';}
function insightsMarkup(current,previous,days){
 const notes=[],delta=current.done-previous.done,rate=pct(current.completed,current.tasks);
 if(current.tasks===0)notes.push('لم تسجل مهامًا في الفترة الحالية بعد. ابدأ بإضافة مهامك لتظهر تحليلاتك.');
 else {
  if(delta>0)notes.push('نقاطك ارتفعت بمقدار '+delta+' نقطة مقارنة بالفترة السابقة. استمر على هذا النسق.');
  else if(delta<0)notes.push('إنجازك أقل بمقدار '+Math.abs(delta)+' نقطة من الفترة السابقة. جرّب تقسيم المهام الكبيرة إلى خطوات أصغر.');
  else notes.push('مستوى نقاطك مماثل للفترة السابقة. يمكنك رفعه بإضافة هدف يومي واقعي.');
  notes.push('أنجزت '+rate+'% من المهام المسجلة في آخر 60 يومًا.');
  const best=days.map(d=>({d,s:dayStats(d)})).sort((a,b)=>b.s.done-a.s.done)[0];
  if(best&&best.s.done>0)notes.push('أفضل يوم في آخر أسبوع كان '+fmt(best.d)+' بـ '+best.s.done+' نقطة.');
  const missed=days.filter(d=>dayStats(d).count>0&&dayStats(d).completed===0).length;
  if(missed)notes.push('لديك '+missed+' أيام أُضيفت فيها مهام دون إكمال أي منها؛ راجع حجم أهداف تلك الأيام.');
 }
 return '<ul class="insight-list">'+notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul>';
}
function renderHeatmap(){
 const days=lastDays(364),cells=days.map(d=>{const s=dayStats(d),level=s.done===0?0:s.done<=2?1:s.done<=5?2:s.done<=9?3:4;return '<span class="heat-cell heat-'+level+'" title="'+esc(fmt(d)+': '+s.done+' نقطة، '+s.completed+' مهام مكتملة')+'"></span>';}).join('');
 return '<div class="heatmap-wrap"><div class="heatmap">'+cells+'</div><div class="heat-legend"><span>أقل</span><i class="heat-cell heat-0"></i><i class="heat-cell heat-1"></i><i class="heat-cell heat-2"></i><i class="heat-cell heat-3"></i><i class="heat-cell heat-4"></i><span>أكثر</span></div></div>';
}
function exportCsv(){
 const rows=[['التاريخ','المهمة','الصعوبة','الحالة','وقت الإنجاز'],...entries.filter(e=>e.kind==='task'&&e.entry_date>=shiftDate(today(),-(analyticsDays-1))&&e.entry_date<=today()).sort((a,b)=>a.entry_date.localeCompare(b.entry_date)).map(e=>[e.entry_date,e.title,e.difficulty,e.is_completed?'مكتملة':'غير مكتملة',e.completed_at||''])];
 const csv='\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');
 const blob=new Blob([csv],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='mahami-report-'+today()+'.csv';a.click();URL.revokeObjectURL(url);toast('تم تجهيز ملف CSV.');
}
function exportPdf(){
 const dates=lastDays(analyticsDays),s=sumStats(dates),pattern=activityPattern(dates),rows=dates.map(d=>{const x=dayStats(d);return '<tr><td>'+esc(fmt(d))+'</td><td>'+x.done+'</td><td>'+x.completed+'/'+x.count+'</td><td>'+x.pct+'%</td></tr>';}).join('');
 const w=window.open('','_blank');if(!w){toast('اسمح بالنوافذ المنبثقة لتصدير التقرير PDF.');return;}
 w.document.write('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>تقرير مهامي</title><style>body{font-family:Arial,sans-serif;padding:32px;color:#222}h1{margin-bottom:4px}.muted{color:#777}.cards{display:flex;gap:12px;margin:24px 0}.card{border:1px solid #ddd;padding:14px;border-radius:10px;flex:1}table{width:100%;border-collapse:collapse}td,th{padding:10px;border-bottom:1px solid #ddd;text-align:right}@media print{button{display:none}}</style><h1>تقرير مهامي</h1><p class="muted">'+({7:'آخر أسبوع',14:'آخر أسبوعين',30:'آخر شهر',60:'آخر 60 يومًا',90:'آخر 90 يومًا'}[analyticsDays]||('آخر '+analyticsDays+' يومًا'))+' · حتى '+today()+'</p><div class="cards"><div class="card">أيام الاستمرار<br><b>'+pattern.count+'/'+analyticsDays+'</b></div><div class="card">أطول سلسلة<br><b>'+pattern.bestRun+' يوم</b></div><div class="card">أطول انقطاع<br><b>'+pattern.longestGap+' يوم</b></div><div class="card">النقاط المنجزة<br><b>'+s.done+'</b></div><div class="card">المهام المكتملة<br><b>'+s.completed+'/'+s.tasks+'</b></div><div class="card">معدل الإنجاز<br><b>'+pct(s.completed,s.tasks)+'%</b></div></div><table><thead><tr><th>اليوم</th><th>النقاط</th><th>المهام</th><th>الإنجاز</th></tr></thead><tbody>'+rows+'</tbody></table><p class="muted">تم إنشاء هذا التقرير من بيانات حسابك في Mahami.</p><script>window.onload=()=>window.print()<\/script></html>');
 w.document.close();
}
function renderTrendChart(days){
 const values=days.map(d=>dayStats(d).done),max=Math.max(1,...values),w=900,h=230,left=42,right=12,top=14,bottom=32,plotW=w-left-right,plotH=h-top-bottom;
 const pts=values.map((v,i)=>({x:left+(i/(Math.max(1,values.length-1)))*plotW,y:top+plotH-(v/max)*plotH,v,d:days[i]}));
 const line=pts.map((p,i)=>{if(i===0)return 'M '+p.x+' '+p.y;const prev=pts[i-1],cx=(prev.x+p.x)/2;return 'C '+cx+' '+prev.y+', '+cx+' '+p.y+', '+p.x+' '+p.y;}).join(' ');
 const area=line+' L '+pts[pts.length-1].x+' '+(top+plotH)+' L '+pts[0].x+' '+(top+plotH)+' Z';
 const grid=[0,.25,.5,.75,1].map(n=>{const y=top+plotH-n*plotH;return '<line class="trend-grid" x1="'+left+'" y1="'+y+'" x2="'+(w-right)+'" y2="'+y+'"/><text class="trend-axis" x="'+(left-10)+'" y="'+(y+4)+'" text-anchor="end">'+Math.round(max*n)+'</text>';}).join('');
 const labels=pts.filter((p,i)=>i%10===0||i===pts.length-1).map(p=>'<text class="trend-axis" x="'+p.x+'" y="'+(h-7)+'" text-anchor="middle">'+esc(shortDate(p.d))+'</text>').join('');
 const dots=pts.filter((p,i)=>i%5===0||i===pts.length-1).map(p=>'<circle class="trend-dot" cx="'+p.x+'" cy="'+p.y+'" r="3.5"><title>'+esc(fmt(p.d)+': '+p.v+' نقطة')+'</title></circle>').join('');
 return '<div class="trend-chart"><div class="trend-legend"><span><i></i> النقاط المنجزة يوميًا</span><small>كل نقطة تمثل يومًا واحدًا · مرّر على النقاط لعرض التفاصيل</small></div><svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="منحنى النقاط المنجزة خلال آخر 60 يومًا">'+grid+'<path class="trend-area" d="'+area+'"/><path class="trend-line" d="'+line+'"/>'+dots+labels+'</svg></div>';
}
let analyticsDays=60;
function activityPattern(days){
 const active=days.map(d=>dayStats(d).completed>0),count=active.filter(Boolean).length;
 let bestRun=0,run=0,longestGap=0,gap=0;
 for(const yes of active){if(yes){run++;gap=0;bestRun=Math.max(bestRun,run);}else{run=0;gap++;longestGap=Math.max(longestGap,gap);}}
 let current=0;for(let i=active.length-1;i>=0&&active[i];i--)current++;
 const breaks=active.filter(x=>!x).length;
 return {count,consistency:pct(count,days.length),bestRun,current,longestGap,breaks};
}
function renderAnalytics(){
 const n=analyticsDays,days=lastDays(n),previous=lastDays(n,shiftDate(today(),-n)),cur=sumStats(days),prev=sumStats(previous),target=Number(settings.daily_target)||10;
 const pattern=activityPattern(days),activeDays=days.filter(d=>dayStats(d).count>0).length;
 const avg=Math.round(cur.done/n*10)/10,best=days.map(d=>({d,s:dayStats(d)})).sort((a,b)=>b.s.done-a.s.done)[0];
 const rate=pct(cur.completed,cur.tasks),change=cur.done-prev.done,changePct=prev.done?Math.round(change/prev.done*100):null;
 const dailyAverage=activeDays?Math.round(cur.done/activeDays*10)/10:0;
 const completionDays=pattern.count,perfectDays=days.filter(d=>dayStats(d).count>0&&dayStats(d).completed===dayStats(d).count).length;
 const maxDay=Math.max(1,...days.map(d=>dayStats(d).done));
 const topDays=days.map(d=>({d,s:dayStats(d)})).filter(x=>x.s.done>0).sort((a,b)=>b.s.done-a.s.done).slice(0,3);
 const topMarkup=topDays.length?topDays.map((x,i)=>'<div class="top-day"><b>'+(i+1)+'</b><span>'+esc(fmt(x.d))+'</span><strong>'+x.s.done+' نقطة</strong><small>'+x.s.completed+'/'+x.s.count+' مهام</small></div>').join(''):'<p class="muted">ستظهر أفضل أيامك هنا بعد تسجيل الإنجازات.</p>';
 const changeText=change>0?'+'+change:String(change);
 const rangeName={7:'آخر أسبوع',14:'آخر أسبوعين',30:'آخر شهر',60:'آخر 60 يومًا',90:'آخر 90 يومًا'}[n]||('آخر '+n+' يومًا');
 const rangeOptions=[[7,'آخر أسبوع'],[14,'آخر أسبوعين'],[30,'آخر شهر'],[60,'آخر 60 يومًا'],[90,'آخر 90 يومًا']].map(([v,label])=>'<option value="'+v+'" '+(n===v?'selected':'')+'>'+label+'</option>').join('');
 return '<section class="panel analytics-range-panel"><div><h2>مستوى النشاط</h2><p class="muted">اختر الفترة التي تريد تحليل أدائك خلالها.</p></div><label class="analytics-range-label" for="analytics-range">الفترة الزمنية<select id="analytics-range">'+rangeOptions+'</select></label></section>'+
 '<section class="stats analytics-stats">'+
 statCard('النقاط المنجزة',cur.done+' نقطة',dailyAverage+' نقطة لكل يوم أُضيفت فيه مهام')+
 statCard('معدل إكمال المهام',rate+'%',cur.completed+' من '+cur.tasks+' مهمة')+
 statCard('أيام الاستمرار',completionDays+' / '+n,pattern.consistency+'% من أيام الفترة')+
 statCard('متوسط النقاط اليومي',avg+' نقطة','باحتساب أيام الانقطاع أيضًا')+
 '</section>'+
 '<section class="panel analytics-panel trend-panel"><div class="section-heading"><div><h2>منحنى النشاط · '+rangeName+'</h2><p class="muted">تغير النقاط المنجزة يوميًا خلال الفترة المحددة.</p></div><span class="trend-period">'+n+' يومًا</span></div>'+renderTrendChart(days)+'<div class="trend-foot"><span>أعلى إنجاز: <b>'+maxDay+' نقطة</b></span><span>الهدف اليومي: <b>'+target+' نقطة</b></span></div></section>'+
 '<div class="analytics-grid"><section class="panel"><h2>الاستمرار والتقطع</h2><p class="muted">قياس انتظامك الفعلي، وليس عدد المهام فقط.</p><div class="quality-metrics"><div><strong>'+pattern.current+'</strong><span>أيام متتالية حاليًا</span></div><div><strong>'+pattern.bestRun+'</strong><span>أطول سلسلة في الفترة</span></div><div><strong>'+pattern.longestGap+'</strong><span>أطول انقطاع بالأيام</span></div></div><div class="consistency-track"><div><span>الانتظام</span><b>'+pattern.consistency+'%</b></div><div class="bar"><i style="width:'+pattern.consistency+'%"></i></div></div><p class="muted">أيام النشاط: '+pattern.count+' · أيام دون إنجاز: '+pattern.breaks+' · أيام أُضيفت فيها مهام: '+activeDays+'</p></section>'+
 '<section class="panel"><h2>جودة الإنجاز</h2><div class="quality-metrics"><div><strong>'+perfectDays+'</strong><span>أيام مكتملة بالكامل</span></div><div><strong>'+rate+'%</strong><span>نسبة إكمال المهام</span></div><div><strong>'+streakCount()+'</strong><span>السلسلة الحالية الإجمالية</span></div></div><p class="muted">أفضل يوم: '+(best&&best.s.done>0?esc(fmt(best.d))+' · '+best.s.done+' نقطة':'لا توجد إنجازات مسجلة بعد')+'</p></section></div>'+
 '<div class="analytics-grid"><section class="panel"><h2>أفضل 3 أيام</h2><p class="muted">الأيام الأعلى من حيث النقاط المنجزة</p><div class="top-days">'+topMarkup+'</div></section><section class="panel"><h2>الهدف اليومي</h2><div class="goal-big">'+target+' <small>نقطة</small></div><p class="muted">أنجزت اليوم '+dayStats(today()).done+' من '+target+' نقطة مستهدفة.</p><div class="bar"><i style="width:'+pct(dayStats(today()).done,target)+'%"></i></div><form id="goal-form" class="goal-form"><label for="daily-target">تعديل الهدف اليومي</label><div><input id="daily-target" type="number" min="1" max="100" step="1" value="'+target+'" required><button class="btn" type="submit">حفظ الهدف</button></div></form></section></div>'+
 '<section class="panel analytics-panel"><h2>خريطة النشاط السنوية</h2><p class="muted">نظرة سريعة على انتظامك خلال آخر 12 شهرًا</p>'+renderHeatmap()+'</section>'+
 '<section class="panel analytics-panel"><h2>قراءة ذكية لأدائك</h2>'+insightsMarkup(cur,prev,days)+'</section>'+
 '<section class="export-panel"><div><h2>تقرير النشاط الكامل</h2><p class="muted">تصدير سجل المهام والإحصائيات للفترة المحددة: '+rangeName+'.</p></div><div class="export-actions"><button class="btn btn-light" id="export-csv">تصدير CSV</button><button class="btn" id="export-pdf">تصدير PDF</button></div></section>';
}

function reviewDateLabel(d){return new Date(d+'T12:00:00').toLocaleDateString(appLanguage==='en'?'en-US':'ar-DZ',{day:'numeric',month:'long',year:'numeric'});}
function renderReviews(){
 const selected=editingReviewId?reviews.find(r=>r.id===editingReviewId):null;
 const date=selected?.review_date||today(),title=selected?.title||'',content=selected?.content||'';
 const list=reviews.length?reviews.map(r=>'<article class="review-item"><div class="review-item-main"><strong>'+esc(r.title)+'</strong><time>'+esc(reviewDateLabel(r.review_date))+'</time><p>'+esc((r.content||'').replace(/\\s+/g,' ').slice(0,150))+(r.content?.length>150?'…':'')+'</p></div><div class="review-item-actions"><button class="btn btn-light btn-small" data-review-edit="'+r.id+'">فتح</button><button class="btn btn-danger btn-small" data-review-delete="'+r.id+'">حذف</button></div></article>').join(''):'<div class="empty">لا توجد ملاحظات بعد. ابدأ أول مراجعة واكتب ما تعلمته أو ما تريد تحسينه.</div>';
 return '<div class="review-layout"><section class="panel review-editor"><div class="review-editor-head"><div><h2>'+(selected?'تعديل المراجعة':'مراجعة جديدة')+'</h2><p class="muted">دوّن أفكارك، ملاحظاتك، وما تريد تذكره لاحقًا.</p></div>'+(selected?'<button class="btn btn-light btn-small" id="review-new">مراجعة جديدة</button>':'')+'</div><form id="review-form"><label class="field"><span>عنوان المراجعة</span><input id="review-title" maxlength="180" required placeholder="مثلاً: مراجعة يوم الأحد" value="'+esc(title)+'"></label><label class="field"><span>التاريخ</span><input id="review-date" type="date" required value="'+esc(date)+'"></label><label class="field"><span>ملاحظاتك وتدويناتك</span><textarea id="review-content" maxlength="30000" rows="12" placeholder="اكتب ما أنجزته، ما تعلمته، الأفكار التي تريد الاحتفاظ بها، وما ستعمل عليه لاحقًا...">'+esc(content)+'</textarea></label><div class="review-editor-footer"><span class="muted" id="review-count">'+content.length+' / 30000 حرف</span><button class="btn" type="submit">'+(selected?'حفظ التعديلات':'حفظ المراجعة')+'</button></div></form></section><section class="panel review-list"><div class="review-list-head"><div><h2>دفتر المراجعات</h2><p class="muted">'+reviews.length+' تدوينة محفوظة</p></div><button class="btn btn-light btn-small" id="reviews-pdf">تصدير PDF</button></div>'+list+'</section></div>';
}
function exportReviewsPdf(){
 if(!reviews.length){toast('لا توجد تدوينات لتصديرها بعد.');return;}
 const content=reviews.map(r=>'<article><h2>'+esc(r.title)+'</h2><p class="date">'+esc(reviewDateLabel(r.review_date))+'</p><div class="note">'+esc(r.content||'').replace(/\n/g,'<br>')+'</div></article>').join('');
 const w=window.open('','_blank');if(!w){toast('اسمح بالنوافذ المنبثقة لتصدير PDF.');return;}
 w.document.write('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>مراجعاتي - Mahami</title><style>body{font-family:Arial,sans-serif;color:#20211f;padding:32px;line-height:1.9}h1{font-size:26px;margin:0}h2{font-size:19px;margin:24px 0 4px}.subtitle,.date{color:#777;font-size:12px}.note{white-space:pre-wrap;overflow-wrap:anywhere;border-bottom:1px solid #ddd;padding:8px 0 24px}article{break-inside:avoid;margin-bottom:24px}@media print{body{padding:12mm}}</style><h1>دفتر المراجعات</h1><p class="subtitle">Mahami · '+reviews.length+' تدوينة · '+today()+'</p>'+content+'<script>window.onload=()=>window.print()<\\/script></html>');
 w.document.close();
}


function updateLiveClock(){
 const now=new Date(),time=now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).split(':');
 const h=document.querySelector('[data-clock-hours]'),m=document.querySelector('[data-clock-minutes]'),s=document.querySelector('[data-clock-seconds]');
 if(!h||!m||!s)return;
 h.textContent=time[0];m.textContent=time[1];
 if(s.textContent!==time[2]){s.textContent=time[2];s.classList.remove('clock-tick');void s.offsetWidth;s.classList.add('clock-tick');}
}
updateLiveClock();setInterval(updateLiveClock,1000);

function render(){
 const d=today(),stats=dayStats(d),v=view;
 document.querySelectorAll('.nav-item').forEach(b=>{b.classList.toggle('active',b.dataset.view===v);if(appLanguage==='en'){const labels={today:'Today',week:'Week',month:'Month',log:'Activity log',analytics:'Analytics',reviews:'Journal',settings:'Settings'};b.querySelector('span').textContent=labels[b.dataset.view]||'';}});
 const titles={today:'اليوم',week:'الأسبوع',month:'الشهر',log:'سجل الإنجاز',analytics:'الإحصائيات',reviews:'المراجعة',settings:'الإعدادات'};
 let html='<header class="page-head"><div><div class="eyebrow">مساحة تطويرك الشخصي</div><h1>'+titles[v]+'</h1><div class="head-meta"><span class="muted">'+fmt(d)+'</span><span class="live-clock" aria-label="الوقت الحالي"><span class="clock-live-dot"></span><span class="clock-digits"><span data-clock-hours>00</span><span class="clock-separator">:</span><span data-clock-minutes>00</span><span class="clock-separator">:</span><span class="clock-seconds" data-clock-seconds>00</span></span><span class="clock-label">الآن</span></span></div></div><button class="btn btn-light" id="signout">تسجيل الخروج</button></header>';
 if(v==='today'){
  const tasks=tasksFor(d);
  html+='<section class="stats"><div class="stat"><small>نسبة إنجاز اليوم</small><strong>'+stats.pct+'<small>%</small></strong><div class="bar"><i style="width:'+stats.pct+'%"></i></div></div><div class="stat"><small>النقاط المكتملة / المستهدفة</small><strong>'+stats.done+' <small>/ '+stats.total+'</small></strong></div><div class="stat"><small>المهام المكتملة</small><strong>'+stats.completed+' <small>/ '+stats.count+'</small></strong></div></section><div class="layout"><section class="panel"><h2>مهام اليوم</h2><form class="task-form" id="add-form"><input id="task-name" placeholder="ما المهمة التي تريد إنجازها؟" required maxlength="200"><select id="task-points"><option value="1">سهلة · 1 نقطة</option><option value="2">متوسطة · 2 نقطتان</option><option value="3">صعبة · 3 نقاط</option></select><select id="task-repeat" aria-label="تكرار المهمة"><option value="once">اليوم فقط</option><option value="daily">يوميًا</option></select><button class="btn">إضافة</button></form><div>'+ (tasks.length?tasks.map(t=>'<div class="task '+(t.is_completed?'done':'')+'"><input type="checkbox" data-check="'+t.id+'" '+(t.is_completed?'checked':'')+'><span>'+esc(t.title)+' <small class="muted">· '+t.difficulty+' نقاط</small></span><button data-delete="'+t.id+'" aria-label="حذف">×</button></div>').join(''):'<div class="empty">أضف مهامك لهذا اليوم، وسيُحسب الهدف تلقائيًا من مجموع نقاطها.</div>')+'</div></section><section class="panel"><h2>مؤشر التقدم</h2><div class="score">'+stats.pct+'<small class="muted" style="font-size:18px">%</small></div><div class="bar"><i style="width:'+stats.pct+'%"></i></div><p class="muted">الهدف اليومي = مجموع نقاط جميع مهام اليوم. كلما أكملت مهمة ارتفعت نسبة تقدمك.</p><div class="day-row"><span>النقاط المتبقية</span><b>'+Math.max(0,stats.total-stats.done)+'</b></div></section></div>';
 } else if(v==='week'||v==='month'){
  const dates=datesFor(v),sum=sumStats(dates),progress=pct(sum.done,sum.total);
  html+='<section class="stats"><div class="stat"><small>نسبة التقدم الإجمالية</small><strong>'+progress+'%</strong><div class="bar"><i style="width:'+progress+'%"></i></div></div><div class="stat"><small>النقاط المنجزة / المستهدفة</small><strong>'+sum.done+' <small>/ '+sum.total+'</small></strong></div><div class="stat"><small>إنجاز المهام</small><strong>'+sum.completed+' <small>/ '+sum.tasks+'</small></strong></div></section><section class="panel"><h2>مؤشر التقدم اليومي</h2>'+dates.map(date=>{const x=dayStats(date);return '<div class="progress-row"><div class="day-row"><span>'+fmt(date)+'</span><b>'+x.pct+'%</b></div><div class="bar"><i style="width:'+x.pct+'%"></i></div><small class="muted">'+x.done+' من '+x.total+' نقطة · '+x.completed+'/'+x.count+' مهام</small></div>'}).join('')+'</section>';
 } else if(v==='log'){
  const ds=[...new Set(entries.map(e=>e.entry_date))].sort().reverse();
  html+='<section class="panel"><h2>سجل إنجازك</h2>'+(ds.length?ds.map(date=>{const x=dayStats(date);return '<div class="progress-row"><div class="day-row"><span>'+fmt(date)+'</span><b>'+x.pct+'%</b></div><div class="bar"><i style="width:'+x.pct+'%"></i></div><small class="muted">'+x.done+'/'+x.total+' نقطة مكتملة</small></div>'}).join(''):'<div class="empty">سيظهر سجل إنجازك هنا بعد إضافة المهام.</div>')+'</section>';
 } else if(v==='analytics'){html+=renderAnalytics();}
 else if(v==='reviews'){html+=renderReviews();}
 else {
  html+='<section class="panel"><h2>إعدادات الحساب</h2><div class="settings-row"><span>لغة التطبيق</span><select id="app-language"><option value="ar" '+(appLanguage==='ar'?'selected':'')+'>العربية</option><option value="en" '+(appLanguage==='en'?'selected':'')+'>English</option></select></div><p class="muted">بيانات المهام والتقدم محفوظة في قاعدة بياناتك على Supabase، وتُحمّل عند تسجيل الدخول من أي جهاز.</p><div class="settings-row"><span>البريد الإلكتروني</span><b dir="ltr">'+esc(user?.email||'')+'</b></div><div class="settings-row"><span>بداية الأسبوع</span><select id="week-start"><option value="0" '+(settings.week_start===0?'selected':'')+'>الأحد</option><option value="1" '+(settings.week_start===1?'selected':'')+'>الإثنين</option><option value="6" '+(settings.week_start===6?'selected':'')+'>السبت</option></select></div><div class="settings-row"><span>الهدف اليومي الافتراضي</span><b>'+settings.daily_target+' نقطة</b></div></section>';
 }
 if(appLanguage==='en'){for(const [ar,en] of Object.entries(translations))html=html.split(ar).join(en);}if(appLanguage==='en')html=tr(html);$('#view').innerHTML=html;
 $('#signout')?.addEventListener('click',async()=>{await supabase.auth.signOut();});
 $('#add-form')?.addEventListener('submit',async e=>{e.preventDefault();const name=$('#task-name').value.trim();if(!name)return;try{await addTask(name,+$('#task-points').value,$('#task-repeat').value);render();toast($('#task-repeat').value==='daily'?'تمت إضافة المهمة اليومية.':'تمت إضافة مهمة اليوم فقط.')}catch(err){toast('تعذر الحفظ: '+err.message)}});
 document.querySelectorAll('[data-check]').forEach(el=>el.addEventListener('change',async()=>{try{await toggleTask(el.dataset.check,el.checked);render()}catch(err){toast('تعذر تحديث المهمة: '+err.message)}}));
 document.querySelectorAll('[data-delete]').forEach(el=>el.addEventListener('click',async()=>{try{await deleteTask(el.dataset.delete);render()}catch(err){toast('تعذر حذف المهمة: '+err.message)}}));
 $('#app-language')?.addEventListener('change',e=>{localStorage.setItem('mahami-language',e.target.value);applyLanguage(e.target.value);render();});
 $('#week-start')?.addEventListener('change',async e=>{const next={user_id:user.id,week_start:+e.target.value,daily_target:settings.daily_target};const {error}=await supabase.from('mahami_settings').upsert(next,{onConflict:'user_id'});if(error)toast(error.message);else{settings.week_start=+e.target.value;render()}});
 $('#analytics-range')?.addEventListener('change',e=>{analyticsDays=Number(e.target.value)||60;render();});
 $('#goal-form')?.addEventListener('submit',async e=>{e.preventDefault();const target=Number($('#daily-target').value);if(!Number.isInteger(target)||target<1||target>100){toast('اختر هدفًا بين 1 و100 نقطة.');return;}const {error}=await supabase.from('mahami_settings').upsert({user_id:user.id,week_start:settings.week_start,daily_target:target},{onConflict:'user_id'});if(error)toast('تعذر حفظ الهدف: '+error.message);else{settings.daily_target=target;render();toast('تم حفظ هدفك اليومي.')}});

 $('#review-new')?.addEventListener('click',()=>{editingReviewId=null;render();});
 $('#review-content')?.addEventListener('input',e=>{$('#review-count').textContent=e.target.value.length+' / 30000 حرف';});
 $('#review-form')?.addEventListener('submit',async e=>{e.preventDefault();const title=$('#review-title').value.trim(),review_date=$('#review-date').value,content=$('#review-content').value;if(!title||!review_date){toast('أدخل عنوان المراجعة والتاريخ.');return;}const payload={user_id:user.id,title,review_date,content,updated_at:new Date().toISOString()};try{let result;if(editingReviewId){result=await supabase.from('mahami_reviews').update(payload).eq('id',editingReviewId).select().single();}else{result=await supabase.from('mahami_reviews').insert(payload).select().single();}if(result.error)throw result.error;if(editingReviewId)reviews=reviews.map(r=>r.id===editingReviewId?result.data:r);else reviews.unshift(result.data);editingReviewId=result.data.id;render();toast('تم حفظ المراجعة في حسابك.');}catch(err){toast('تعذر حفظ المراجعة: '+err.message);}});
 document.querySelectorAll('[data-review-edit]').forEach(b=>b.addEventListener('click',()=>{editingReviewId=b.dataset.reviewEdit;render();}));
 document.querySelectorAll('[data-review-delete]').forEach(b=>b.addEventListener('click',async()=>{if(!confirm('هل تريد حذف هذه المراجعة نهائيًا؟'))return;const id=b.dataset.reviewDelete;const {error}=await supabase.from('mahami_reviews').delete().eq('id',id);if(error){toast('تعذر الحذف: '+error.message);return;}reviews=reviews.filter(r=>r.id!==id);if(editingReviewId===id)editingReviewId=null;render();toast('تم حذف المراجعة.');}));
 $('#reviews-pdf')?.addEventListener('click',exportReviewsPdf);
 $('#export-csv')?.addEventListener('click',exportCsv);
 $('#export-pdf')?.addEventListener('click',exportPdf);
}
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.view;render()}));
