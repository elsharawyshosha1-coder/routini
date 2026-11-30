const icons = {
  home:'<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10M9.5 20v-6h5v6"/></svg>',
  chart:'<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  users:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20c.5-4 2.7-6 6-6s5.5 2 6 6M15 14c3.5-.4 5.5 1.5 6 4"/></svg>',
  award:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="5"/><path d="m8.5 12-1.5 8 5-3 5 3-1.5-8"/></svg>',
  logout:'<svg viewBox="0 0 24 24"><path d="M10 4H4v16h6M14 8l4 4-4 4M8 12h10"/></svg>',
  moon:'<svg viewBox="0 0 24 24"><path d="M20 15.5A8 8 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/></svg>',
  plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  bell:'<svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>',
  pin:'<svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/></svg>',
  flame:'<svg viewBox="0 0 24 24"><path d="M12 22c4 0 7-3 7-7 0-5-4-9-7-12 0 5-3 7-3 10-2-1-2-3-2-3-2 3-2 12 5 12Z"/></svg>',
  trophy:'<svg viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM12 13v4M8 21h8M10 17h4v4h-4ZM8 6H4v2a4 4 0 0 0 4 4M16 6h4v2a4 4 0 0 1-4 4"/></svg>',
  zap:'<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>',
  target:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
  clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  "user-plus":'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20c.5-4 2.5-6 6-6 2.5 0 4.4 1 5.3 3M18 7v6M15 10h6"/></svg>',
  mosque:'<svg viewBox="0 0 24 24"><path d="M4 20h16M6 20V9h12v11M9 9V6l3-3 3 3v3M12 12v8M9 16h6"/></svg>',
  briefcase:'<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 12h18M10 12v2h4v-2"/></svg>',
  book:'<svg viewBox="0 0 24 24"><path d="M4 4h6a3 3 0 0 1 3 3v13a4 4 0 0 0-4-3H4V4ZM20 4h-4a3 3 0 0 0-3 3v13a4 4 0 0 1 4-3h3V4Z"/></svg>',
  dumbbell:'<svg viewBox="0 0 24 24"><path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/></svg>',
  coffee:'<svg viewBox="0 0 24 24"><path d="M5 8h12v7a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8ZM17 10h2a3 3 0 0 1 0 6h-2M8 4v2M12 3v3"/></svg>',
  headphones:'<svg viewBox="0 0 24 24"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v7H5a2 2 0 0 1-1-2v-5ZM20 14h-3v7h2a2 2 0 0 0 1-2v-5Z"/></svg>',
  play:'<svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7V5Z"/></svg>',
  pause:'<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7ZM14 5h4v14h-4Z"/></svg>',
  volume:'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4V5ZM15 9a5 5 0 0 1 0 6M18 6a9 9 0 0 1 0 12"/></svg>',
  trash:'<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/></svg>',
  settings:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.6V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H6v-2.6h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L9.2 6l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V4.6H15v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2V14H21a1.7 1.7 0 0 0-1.6 1Z"/></svg>',
  upload:'<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></svg>',
  lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  previous:'<svg viewBox="0 0 24 24"><path d="M6 5v14M18 6l-9 6 9 6V6Z"/></svg>',
  next:'<svg viewBox="0 0 24 24"><path d="M18 5v14M6 6l9 6-9 6V6Z"/></svg>',
  shuffle:'<svg viewBox="0 0 24 24"><path d="M3 7h3c4 0 5 10 9 10h6M18 14l3 3-3 3M3 17h3c1.5 0 2.5-1.5 3.5-3.5M18 4l3 3-3 3M14 7c.7-1.2 1.3-2 2.5-2H21"/></svg>',
  repeat:'<svg viewBox="0 0 24 24"><path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
  sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',
  grip:'<svg viewBox="0 0 24 24"><circle cx="8" cy="7" r="1"/><circle cx="16" cy="7" r="1"/><circle cx="8" cy="12" r="1"/><circle cx="16" cy="12" r="1"/><circle cx="8" cy="17" r="1"/><circle cx="16" cy="17" r="1"/></svg>',
  up:'<svg viewBox="0 0 24 24"><path d="m6 15 6-6 6 6"/></svg>',
  down:'<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>'
};

function hydrateIcons(root=document) {
  root.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = icons[el.dataset.icon] || ""; });
}

let storageScope="guest";
function storageKey(key){return `routine:${storageScope}:${key}`}
function load(key,fallback){try{const v=localStorage.getItem(storageKey(key));return v===null?fallback:JSON.parse(v)}catch{return fallback}}
function save(key,value){localStorage.setItem(storageKey(key),JSON.stringify(value))}

const defaultSchedule={
  prayerStart:"05:10",prayerEnd:"05:30",workStart:"09:00",workEnd:"14:00",
  studyStart:"16:00",studyEnd:"18:00",exerciseStart:"07:00",exerciseEnd:"08:00",
  freeStart:"19:30",freeEnd:"21:00"
};
const defaultTasks=[
  {id:"prayer",title:"الصلاة والعبادة",category:"عبادة",icon:"mosque",done:false,key:"prayer"},
  {id:"work",title:"العمل",category:"عمل",icon:"briefcase",done:false,key:"work"},
  {id:"study",title:"المذاكرة",category:"تعليم",icon:"book",done:false,key:"study"},
  {id:"exercise",title:"التمرين",category:"صحة",icon:"dumbbell",done:false,key:"exercise"},
  {id:"focus",title:"جلسة التركيز",category:"تركيز",icon:"clock",done:false,key:"focus"},
  {id:"free",title:"وقت الفراغ",category:"راحة",icon:"coffee",done:false,key:"free"}
];

const defaultLibrary={
  study:[], exercise:[], work:[], free:[]
};

const prayerDefinitions=[
  {key:"Fajr",name:"الفجر"},{key:"Dhuhr",name:"الظهر"},{key:"Asr",name:"العصر"},
  {key:"Maghrib",name:"المغرب"},{key:"Isha",name:"العشاء"}
];

const state={
  name:load("routineName",""),tasks:load("routineTasks",defaultTasks),
  schedule:load("routineSchedule",defaultSchedule),xp:load("routineXp",0),
  focusMinutes:load("routineFocus",0),challengeJoined:false,
  challenges:[],prayerTimes:null,prayerChecks:load("prayerChecks",{}),
  taskXpClaims:load("taskXpClaims",{}),prayerXpClaims:load("prayerXpClaims",{}),
  notificationEnabled:load("notificationsEnabled",false),currentUser:null,guestMode:false,
  serverReady:false,offlineMode:false,
  sessionCount:load("sessionCount",5),workMinutes:load("workMinutes",50),breakMinutes:load("breakMinutes",10),
  timerSeconds:50*60,timerRunning:false,isBreak:false,currentSession:1,timerEndAt:null,
  soundEnabled:load("soundEnabled",true),libraryCategory:"study",audioElement:null,audioContext:null,
  library:{study:[],exercise:[],work:[],free:[]},activeSound:null,playing:false,
  shuffle:load("playerShuffle",false),repeat:load("playerRepeat",true),
  adhanEnabled:load("adhanEnabled",false),adhanVolume:load("adhanVolume",70),
  adhanFileId:"settings-adhan",adhanAudio:null,adhanObjectUrl:null,
  focusFullscreen:load("focusFullscreen",true),
  timeFormat:load("timeFormat","24"),
  lastActiveIndex:0
};
window.__routineState=state;
let timerInterval;
let prayerReminderInterval;
let prayerDateInterval;
let prayerRequestId=0;
let resetEmail="";
let challengeScoreSyncInFlight=false;

function showToast(message){
  const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");
  clearTimeout(showToast.timeout);showToast.timeout=setTimeout(()=>el.classList.remove("show"),2200);
}
function setConnectionStatus(){
  const badge=document.getElementById("connectionStatus");
  if(!badge)return;
  const online=navigator.onLine;
  badge.classList.toggle("online",online&&state.serverReady);
  badge.classList.toggle("offline",!online);
  badge.classList.toggle("pending",online&&!state.serverReady);
  badge.textContent=!online?"دون اتصال":state.serverReady?"متصل ومزامن":"المزامنة متوقفة";
}
function cacheUserProfile(user){
  localStorage.setItem("routine:lastUser",JSON.stringify({name:user.name,email:user.email}));
}
function loadCachedUser(){
  try{
    const user=JSON.parse(localStorage.getItem("routine:lastUser")||"null");
    return user&&typeof user.email==="string"&&typeof user.name==="string"?user:null;
  }catch{return null}
}
function escapeHtml(value){const el=document.createElement("span");el.textContent=value;return el.innerHTML}
function openAudioDatabase(){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open("routine-audio",1);
    request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains("files"))db.createObjectStore("files",{keyPath:"id"})};
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
}
async function storeAudioFile(item){
  const db=await openAudioDatabase();
  await new Promise((resolve,reject)=>{
    const transaction=db.transaction("files","readwrite");
    transaction.objectStore("files").put({id:item.fileId,blob:item.blob,category:item.category,name:item.title,type:item.type});
    transaction.oncomplete=resolve;transaction.onerror=()=>reject(transaction.error);
  });
  db.close();
}
async function getStoredAudioFile(fileId){
  const db=await openAudioDatabase();
  const record=await new Promise((resolve,reject)=>{
    const request=db.transaction("files","readonly").objectStore("files").get(fileId);
    request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);
  });
  db.close();return record;
}
async function deleteStoredAudioFile(fileId){
  const db=await openAudioDatabase();
  await new Promise((resolve,reject)=>{
    const transaction=db.transaction("files","readwrite");
    transaction.objectStore("files").delete(fileId);
    transaction.oncomplete=resolve;transaction.onerror=()=>reject(transaction.error);
  });
  db.close();
}
async function storeAdhanFile(file){
  const db=await openAudioDatabase();
  await new Promise((resolve,reject)=>{
    const transaction=db.transaction("files","readwrite");
    transaction.objectStore("files").put({id:"settings-adhan",blob:file,name:file.name,type:"adhan"});
    transaction.oncomplete=resolve;transaction.onerror=()=>reject(transaction.error);
  });
  db.close();
}
async function getAdhanFile(){
  return getStoredAudioFile("settings-adhan");
}
async function apiFetch(url,options={}){
  const response=await fetch(url,{credentials:"same-origin",...options,headers:{"Content-Type":"application/json",...(options.headers||{})}});
  const payload=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(payload.error||`تعذر تنفيذ الطلب (${response.status})`);
  return payload;
}

async function sendNotice(title,body){
  if(!("Notification" in window)||Notification.permission!=="granted")return;
  try{
    const registration=await navigator.serviceWorker?.getRegistration();
    if(registration)await registration.showNotification(title,{body,icon:"icon.svg",badge:"icon.svg",tag:`routine-${title}`});
    else new Notification(title,{body,icon:"icon.svg",tag:`routine-${title}`});
  }catch(error){console.warn("تعذر عرض الإشعار",error)}
}

function playChime(){
  if(!state.soundEnabled)return;
  try{
    const audio=new AudioContext(),oscillator=audio.createOscillator(),gain=audio.createGain();
    oscillator.type="sine";oscillator.frequency.value=660;gain.gain.setValueAtTime(.0001,audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(.12,audio.currentTime+.03);
    gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.45);
    oscillator.connect(gain);gain.connect(audio.destination);oscillator.start();oscillator.stop(audio.currentTime+.46);
    oscillator.onended=()=>void audio.close();
  }catch(error){console.warn("تعذر تشغيل تنبيه صوتي",error)}
}

function stopAdhanAudio(){
  if(state.adhanAudio){
    state.adhanAudio.pause();
    state.adhanAudio.removeAttribute("src");
    state.adhanAudio=null;
  }
  if(state.adhanObjectUrl){
    URL.revokeObjectURL(state.adhanObjectUrl);
    state.adhanObjectUrl=null;
  }
}

async function playAdhan(prayerName){
  if(!state.adhanEnabled)return;
  const record=await getAdhanFile().catch(error=>{
    console.warn("تعذر قراءة ملف الأذان المحفوظ",error);
    return null;
  });
  if(record?.blob){
    stopAdhanAudio();
    state.adhanObjectUrl=URL.createObjectURL(record.blob);
    const objectUrl=state.adhanObjectUrl;
    state.adhanAudio=new Audio(objectUrl);
    state.adhanAudio.volume=Math.max(0,Math.min(1,state.adhanVolume/100));
    state.adhanAudio.addEventListener("ended",()=>{
      if(state.adhanObjectUrl===objectUrl)stopAdhanAudio();
    },{once:true});
    try{await state.adhanAudio.play();return}catch(error){console.warn("تعذر تشغيل ملف الأذان",error);stopAdhanAudio()}
  }
  if("speechSynthesis" in window){
    speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(`الله أكبر الله أكبر. حان وقت صلاة ${prayerName}`);
    utterance.lang="ar-EG";utterance.volume=state.adhanVolume/100;utterance.rate=.82;
    speechSynthesis.speak(utterance);
  }
}

async function enableNotifications(){
  if(!("Notification" in window)){
    showToast("المتصفح لا يدعم إشعارات سطح المكتب");return;
  }
  if(!window.isSecureContext){
    showToast("الإشعارات تحتاج HTTPS أو localhost");return;
  }
  const permission=await Notification.requestPermission();
  if(permission!=="granted"){
    state.notificationEnabled=false;save("notificationsEnabled",false);
    showToast(permission==="denied"?"الإشعارات محظورة من إعدادات المتصفح":"لم يتم السماح بالإشعارات");
    renderReminderButton();return;
  }
  state.notificationEnabled=true;save("notificationsEnabled",true);
  renderReminderButton();schedulePrayerReminders();
  await sendNotice("روتيني","تم تفعيل تنبيهات الصلاة والتركيز");
  showToast("تم تفعيل التنبيهات — اترك التطبيق مفتوحًا لمواعيدها");
}

function renderReminderButton(){
  const button=document.getElementById("reminderButton");
  const enabled=state.notificationEnabled&&"Notification" in window&&Notification.permission==="granted";
  button.classList.toggle("enabled",enabled);
  button.title=enabled?"التنبيهات مفعلة":"تفعيل تنبيهات الصلاة والتركيز";
  button.setAttribute("aria-label",enabled?"التنبيهات مفعلة":"تفعيل التنبيهات");
}

function schedulePrayerReminders(){
  clearInterval(prayerReminderInterval);
  if(!state.prayerTimes||(!state.notificationEnabled&&!state.adhanEnabled))return;
  prayerReminderInterval=setInterval(()=>{
    const now=new Date();
    const parts=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Cairo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(now).map(part=>[part.type,part.value]));
    const date=`${parts.year}-${parts.month}-${parts.day}`;
    if(date!==state.prayerTimes.dayKey)return;
    const currentMinute=Number(parts.hour)*60+Number(parts.minute);
    for(const prayer of prayerDefinitions){
      const prayerTime=normalizePrayerTime(state.prayerTimes.timings[prayer.key]);
      if(!prayerTime)continue;
      const [hour,minute]=prayerTime.split(":").map(Number);
      const minutesLate=currentMinute-(hour*60+minute);
      if(minutesLate<0||minutesLate>2)continue;
      const noticeKey=`${date}:${prayer.key}`;
      const sent=load("sentPrayerNotices",[]);
      if(sent.includes(noticeKey))continue;
      save("sentPrayerNotices",[...sent,noticeKey]);
      if(state.notificationEnabled&&"Notification" in window&&Notification.permission==="granted"){
        void sendNotice(`حان وقت صلاة ${prayer.name}`,"افتح روتيني وسجّل إنجازك اليوم.");
      }
      if(state.adhanEnabled)void playAdhan(prayer.name);
    }
  },10_000);
}

function renderDateStrip(){
  const strip=document.getElementById("dateStrip"),today=new Date(),start=new Date(today);start.setDate(today.getDate()-3);
  const names=["الجمعة","السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس"];
  strip.innerHTML=Array.from({length:7},(_,i)=>{
    const date=new Date(start);date.setDate(start.getDate()+i);
    return `<button class="date-day ${i===3?"active":""}" aria-label="${date.toLocaleDateString("ar-EG")}"><small>${names[(date.getDay()+2)%7]}</small><strong>${date.getDate()}</strong></button>`;
  }).join("");
}

function formatTime(value){
  const match=/^(\d{1,2}):(\d{2})$/.exec(value||"");
  if(!match)return value||"";
  const hour=Number(match[1]),minutes=match[2];
  if(state.timeFormat!=="12")return `${String(hour).padStart(2,"0")}:${minutes}`;
  return `${hour%12||12}:${minutes} ${hour<12?"ص":"م"}`;
}
function formatRange(start,end){return `${formatTime(start)} — ${formatTime(end)}`}
function renderTasks(){
  const list=document.getElementById("routineList");
  list.innerHTML=state.tasks.map(task=>{
    const ranges={prayer:["prayerStart","prayerEnd"],work:["workStart","workEnd"],study:["studyStart","studyEnd"],exercise:["exerciseStart","exerciseEnd"],free:["freeStart","freeEnd"]};
    const range=ranges[task.key];
    const time=task.key==="prayer"?"٥ صلوات اليوم":range?formatRange(state.schedule[range[0]],state.schedule[range[1]]):task.time?formatTime(task.time):"جلسة مثبتة";
    return `<div class="task-row ${task.done?"done":""}">
      <input class="task-check" type="checkbox" data-task-id="${escapeHtml(task.id)}" ${task.done?"checked":""} aria-label="إكمال ${escapeHtml(task.title)}" />
      <span class="task-icon" data-icon="${escapeHtml(task.icon)}"></span>
      <div class="task-info"><span class="task-name">${escapeHtml(task.title)}</span><span class="task-category">${escapeHtml(task.category)}</span></div>
      <time class="task-time">${escapeHtml(time)}</time>
      <button class="task-delete-button" type="button" data-delete-task="${escapeHtml(task.id)}" aria-label="حذف المهمة ${escapeHtml(task.title)}"><span data-icon="trash"></span></button>
    </div>`;
  }).join("");
  hydrateIcons(list);updateProgress();
  list.querySelectorAll("[data-delete-task]").forEach(button=>button.addEventListener("click",()=>{
    const task=state.tasks.find(item=>item.id===button.dataset.deleteTask);
    if(!task||!window.confirm(`هل تريد حذف مهمة "${task.title}"؟`))return;
    state.tasks=state.tasks.filter(item=>item.id!==task.id);
    save("routineTasks",state.tasks);
    renderTasks();renderAchievements();
    const activeCategory=document.querySelector(".category-view.active")?.id.replace("View","");
    if(activeCategory)renderCategory(activeCategory);
    showToast("تم حذف المهمة");
  }));
}

function getLevel(){return Math.floor(state.xp/500)+1}
function updateProgress(){
  const done=state.tasks.filter(t=>t.done).length,percent=state.tasks.length?Math.round(done/state.tasks.length*100):0;
  document.getElementById("progressPercent").textContent=`${percent}%`;
  document.getElementById("progressRing").style.setProperty("--progress",percent);
  const setText=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value};
  setText("completionValue",`${percent}%`);
  setText("tasksDoneValue",`${done} من ${state.tasks.length} مهمة`);
  setText("todayDone",`عملت ${done} من ${state.tasks.length}`);
  setText("xpValue",state.xp.toLocaleString("ar-EG"));
  setText("sideXp",`${state.xp} XP`);
  setText("sideProgress",`${percent}%`);
  setText("sideFocus",`${state.focusMinutes}د`);
  setText("focusValue",state.focusMinutes);
  setText("achievementXp",`${state.xp} XP`);
  const xpBar=document.getElementById("xpBar");if(xpBar)xpBar.style.width=`${Math.min((state.xp%1500)/15,100)}%`;
  const level=getLevel();
  setText("achievementLevel",`المستوى ${level}`);
  setText("sideLevel",`المستوى ${level}`);
  setText("profileLevel",`المستوى ${level}`);
  renderChallenge();
}

function renderPrayers(){
  const times=state.prayerTimes?.timings||{};
  const now=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Cairo",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date());
  let nextFound=false;
  document.getElementById("prayerList").innerHTML=prayerDefinitions.map(prayer=>{
    const time=normalizePrayerTime(times[prayer.key]);
    const next=!nextFound&&time&&time>now;
    if(next)nextFound=true;
    return `<div class="prayer ${next?"next":""}"><span>${prayer.name}</span><strong>${formatTime(time)||"—"}</strong></div>`;
  }).join("");
  const status=document.getElementById("prayerStatus");
  if(status&&state.prayerTimes){
    const selected=document.getElementById("regionSelect").selectedOptions[0]?.textContent||"المحافظة";
    status.textContent=`${state.prayerTimes.offlineCached?"آخر مواقيت محفوظة • ":""}${selected} • ${state.prayerTimes.date} • ${state.prayerTimes.method}`;
  }
}

function normalizePrayerTime(value){return typeof value==="string"?value.slice(0,5):""}

function cairoDateKey(date=new Date()){
  const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Cairo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(date);
  const values=Object.fromEntries(parts.map(part=>[part.type,part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

async function loadPrayerTimes({quiet=false}={}){
  const governorate=document.getElementById("regionSelect").value;
  const requestId=++prayerRequestId;
  const status=document.getElementById("prayerStatus");
  const dayKey=cairoDateKey();
  const cache=load(`prayerTimesCache:${dayKey}:${governorate}`,load("prayerTimesCache",null));
  const validCache=cache?.dayKey===dayKey&&cache?.governorate===governorate;
  if(!navigator.onLine){
    state.prayerTimes=validCache?{...cache,offlineCached:true}:null;
    renderPrayers();
    if(status)status.textContent=validCache?"لا يوجد اتصال؛ المعروض آخر مواقيت محفوظة لليوم.":"لا يوجد اتصال أو مواقيت محفوظة لهذه المنطقة اليوم.";
    return;
  }
  if(status&&!quiet)status.textContent="جاري جلب مواقيت اليوم من خدمة الحساب…";
  try{
    const result=await apiFetch(`/api/prayer-times?governorate=${encodeURIComponent(governorate)}`);
    if(requestId!==prayerRequestId||governorate!==document.getElementById("regionSelect").value)return;
    state.prayerTimes={...result,dayKey:cairoDateKey(),governorate};
    save("prayerTimesCache",state.prayerTimes);
    save(`prayerTimesCache:${state.prayerTimes.dayKey}:${governorate}`,state.prayerTimes);
    renderPrayers();
    if(document.getElementById("prayerView").classList.contains("active"))renderCategory("prayer");
    schedulePrayerReminders();
  }catch(error){
    if(requestId!==prayerRequestId)return;
    if(validCache){
      state.prayerTimes={...cache,offlineCached:true};renderPrayers();
      if(status)status.textContent="تعذر التحديث؛ المعروض آخر مواقيت محفوظة لليوم.";
    }else{
      state.prayerTimes=null;renderPrayers();
      if(status)status.textContent="تعذر تحميل المواقيت. تحقق من الإنترنت وحاول تحديث الصفحة.";
    }
    if(!quiet)showToast(error.message||"تعذر جلب مواقيت الصلاة");
  }
}
function renderWeeklyChart(){
  const values=[72,86,64,92,78,45,0],labels=["الجمعة","السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس"];
  document.getElementById("weeklyChart").innerHTML=values.map((v,i)=>`<div class="bar-column ${i===3?"today":""}"><div class="bar" style="height:${v}%"></div><span>${labels[i]}</span></div>`).join("");
}
function renderLeaderboard(){
  renderChallengeList();
}
function renderChallenge(){
  const count=document.getElementById("joinedChallengeCount");
  if(count)count.textContent=`${state.challenges.length} تحديات`;
}
function renderAchievements(){
  const completedTasks=state.tasks.filter(task=>task.done).length;
  const prayersCount=Object.values(state.prayerXpClaims).reduce((total,items)=>total+items.length,0);
  const totalClaimedSessions=state.focusMinutes;
  const items=[
    {icon:"target",title:"أول إنجاز",text:"أكمل أول مهمة من روتينك",unlocked:completedTasks>0},
    {icon:"mosque",title:"مواظب على الصلاة",text:"سجّل 5 صلوات",unlocked:prayersCount>=5},
    {icon:"clock",title:"جلسة تركيز",text:"اجمع 50 دقيقة تركيز",unlocked:state.focusMinutes>=50},
    {icon:"zap",title:"جامع النقاط",text:"اجمع 500 نقطة",unlocked:state.xp>=500},
    {icon:"flame",title:"مستمر 3 أيام",text:"أنشئ سلسلة نشاط 3 أيام",unlocked:Object.keys(state.taskXpClaims).length>=3},
    {icon:"award",title:"مستوى الذهبي",text:"وصل للمستوى 3",unlocked:getLevel()>=3},
    {icon:"book",title:"عاشق المذاكرة",text:"أكمل مهمة المذاكرة",unlocked:Boolean(state.tasks.find(t=>t.key==="study")?.done)},
    {icon:"dumbbell",title:"رياضي الأسبوع",text:"أكمل مهمة التمرين",unlocked:Boolean(state.tasks.find(t=>t.key==="exercise")?.done)},
    {icon:"briefcase",title:"محترف العمل",text:"أكمل مهمة العمل",unlocked:Boolean(state.tasks.find(t=>t.key==="work")?.done)},
    {icon:"coffee",title:"راحة متوازنة",text:"أكمل وقت الفراغ",unlocked:Boolean(state.tasks.find(t=>t.key==="free")?.done)},
    {icon:"headphones",title:"ذو جلسات محسّنة",text:"اجمع ساعتين تركيز",unlocked:totalClaimedSessions>=120},
    {icon:"trophy",title:"بطل روتيني",text:"اجمع 1500 نقطة",unlocked:state.xp>=1500}
  ];
  document.getElementById("achievementGrid").innerHTML=items.map(x=>`<article class="achievement ${x.unlocked?"":"locked"}"><div class="badge" data-icon="${x.icon}"></div><h3>${x.title}</h3><p>${x.text}</p></article>`).join("");
  hydrateIcons(document.getElementById("achievementGrid"));
}

function switchView(name){
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));document.getElementById(`${name}View`).classList.add("active");
  const titles={today:"روتين اليوم",prayer:"الصلاة والعبادة",exercise:"التمرين",work:"العمل",study:"المذاكرة",free:"وقت الفراغ",library:"مكتبة الأصوات",groups:"التحديات والمجموعات",achievements:"المستويات والإنجازات",settings:"الخيارات والحساب"};
  document.getElementById("pageTitle").textContent=titles[name];
  if(["prayer","exercise","work","study","free"].includes(name))renderCategory(name);
  if(name==="library")renderLibrary();
  if(name==="groups"&&state.currentUser&&state.serverReady)void refreshChallenges().catch(error=>showToast(error.message));
  if(name==="settings")renderSettings();
}

function renderTimer(){
  const m=Math.floor(state.timerSeconds/60),s=state.timerSeconds%60;
  const text=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  document.getElementById("timer").textContent=text;
  const overlayTime=document.getElementById("focusOverlayTime");
  if(overlayTime)overlayTime.textContent=text;
  document.getElementById("focusModeTitle").textContent=state.isBreak?`راحة بعد جلسة ${state.currentSession}`:`جلسة عمل ${state.currentSession}`;
  document.getElementById("sessionDots").innerHTML=Array.from({length:state.sessionCount},(_,i)=>`<span class="${i+1<state.currentSession?"done":i+1===state.currentSession?"current":""}"></span>`).join("");
}

function renderPrayerDetails(){
  const timings=state.prayerTimes?.timings||{};
  const checks=state.prayerChecks[cairoDateKey()]||{};
  const options=[["cairo","القاهرة"],["alexandria","الإسكندرية"],["giza","الجيزة"],["dakahlia","الدقهلية"],["redsea","البحر الأحمر"],["beheira","البحيرة"],["fayoum","الفيوم"],["gharbia","الغربية"],["ismailia","الإسماعيلية"],["menofia","المنوفية"],["minya","المنيا"],["qalyubia","القليوبية"],["newvalley","الوادي الجديد"],["northsinai","شمال سيناء"],["southsinai","جنوب سيناء"],["sharqia","الشرقية"],["sohag","سوهاج"],["suez","السويس"],["aswan","أسوان"],["assiut","أسيوط"],["benisuef","بني سويف"],["portsaid","بورسعيد"],["damietta","دمياط"],["kafrelsheikh","كفر الشيخ"],["matrouh","مطروح"],["luxor","الأقصر"],["qena","قنا"]];
  const region=document.getElementById("regionSelect")?.value||load("routineRegion","cairo");
  const regionOptions=options.map(([value,label])=>`<option value="${value}" ${value===region?"selected":""}>${label}</option>`).join("");
  return `<div class="prayer-page-tools"><label>المحافظة<select id="categoryRegionSelect">${regionOptions}</select></label></div>
  <div class="prayer-detail-grid">${prayerDefinitions.map((prayer,index)=>`
    <article class="prayer-detail ${index===2?"next":""} ${checks[prayer.key]?"prayer-done":""}">
      <span class="prayer-detail-icon" data-icon="mosque"></span>
      <div><strong>${prayer.name}</strong><small>${[2,4,4,3,4][index]} ركعات فرض</small></div>
      <time>${formatTime(normalizePrayerTime(timings[prayer.key]))||"—"}</time>
      <input class="task-check prayer-check" type="checkbox" data-prayer-key="${prayer.key}" ${checks[prayer.key]?"checked":""} aria-label="إكمال صلاة ${prayer.name}" />
    </article>`).join("")}</div>`;
}

function renderCategory(name){
  const config={
    prayer:{icon:"mosque",title:"الصلاة والعبادة",text:"تابع كل صلاة على حدة وحافظ على استمراريتك"},
    exercise:{icon:"dumbbell",title:"التمرين",text:"حافظ على جسم نشيط بخطة تمرين ومسار واضح",range:["exerciseStart","exerciseEnd"]},
    work:{icon:"briefcase",title:"العمل",text:"نظم ساعاتك وأنجز مهامك بتركيز قابل للقياس",range:["workStart","workEnd"]},
    study:{icon:"book",title:"المذاكرة",text:"قسّم المذاكرة إلى جلسات تركيز وراحة محددة",range:["studyStart","studyEnd"]},
    free:{icon:"coffee",title:"وقت الفراغ",text:"خطط لوقت راحتك ونشاطك بدون شعور بالذنب",range:["freeStart","freeEnd"]}
  };
  const item=config[name],view=document.getElementById(`${name}View`);
  const range=item.range?formatRange(state.schedule[item.range[0]],state.schedule[item.range[1]]):"وقت فردي";
  const task=state.tasks.find(entry=>entry.key===name);
  const completed=Boolean(task?.done);
  const earned=name==="prayer"?(state.prayerXpClaims[cairoDateKey()]||[]).length*10:
    (state.taskXpClaims[cairoDateKey()]||[]).includes(task?.id)?40:0;
  const todayMetrics=`<div class="category-stats">
    <article class="category-stat"><span>الجدول اليومي</span><strong>${name==="prayer"?"مواقيت الصلاة":range}</strong></article>
    <article class="category-stat"><span>حالة اليوم</span><strong>${completed?"مكتمل":"قيد الانتظار"}</strong></article>
    <article class="category-stat"><span>نقاط مكتسبة</span><strong>${earned} XP</strong></article>
  </div>`;
  const prayerDetails=name==="prayer"?renderPrayerDetails(): "";
  const adhkarDetails=name==="prayer"?`
    <div class="adhkar-grid">
      <article class="card adhkar-card">
        <div class="adhkar-heading"><span data-icon="sun"></span><div><p class="eyebrow">أذكار</p><h3>أذكار الصباح</h3></div><button type="button" class="secondary-button adhkar-toggle" data-adhkar="morning">عرض</button></div>
        <p class="adhkar-text" data-adhkar-text="morning" hidden>أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.</p>
      </article>
      <article class="card adhkar-card">
        <div class="adhkar-heading"><span data-icon="moon"></span><div><p class="eyebrow">أذكار</p><h3>أذكار المساء</h3></div><button type="button" class="secondary-button adhkar-toggle" data-adhkar="evening">عرض</button></div>
        <p class="adhkar-text" data-adhkar-text="evening" hidden>أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.</p>
      </article>
      <article class="card adhkar-card">
        <div class="adhkar-heading"><span data-icon="repeat"></span><div><p class="eyebrow">الاستغفار</p><h3>عداد الاستغفار</h3></div></div>
        <div class="tasbih-counter"><strong id="tasbihCount">0</strong><small>مرات إكمال 10,000: <b id="tasbihCycles">0</b></small></div>
        <button type="button" class="adhkar-count" id="tasbihIncrement">تم الاستغفار</button>
        <p class="tasbih-note">+1 XP لكل مرة، ومكافأة عند كل 100 مرة</p>
      </article>
    </div>`:"";
  const sessionDetails=["study","exercise","work","free"].includes(name)?`
    <section class="card category-session">
      <div class="card-heading compact"><div><p class="eyebrow">منظم الجلسات</p><h3>التركيز والراحة</h3></div><span class="flame" data-icon="clock"></span></div>
      <div class="category-session-controls">
        <label>عدد الجلسات<input type="number" min="1" max="12" value="${state.sessionCount}" data-category-session="count" /></label>
        <label>دقيقة تركيز<input type="number" min="5" max="180" value="${state.workMinutes}" data-category-session="work" /></label>
        <label>دقيقة راحة<input type="number" min="1" max="60" value="${state.breakMinutes}" data-category-session="break" /></label>
      </div>
      <div class="category-music" data-category-music="${name}">
        <div class="category-music-info"><span data-icon="headphones"></span><div><small>الموسيقى المخصصة</small><strong data-category-music-title="${name}">${getCategoryMusicTitle(name)}</strong></div></div>
        <div class="category-music-actions">
          <button type="button" class="secondary-button category-music-add" data-upload-category="${name}"><span data-icon="plus"></span> صوت من الهاتف</button>
          <button type="button" class="icon-button category-music-play" data-play-category="${name}" aria-label="تشغيل"><span data-icon="play"></span></button>
        </div>
      </div>
      <button class="primary-button full category-session-start" type="button">ابدأ جلسات ${item.title}</button>
    </section>`:"";
  view.innerHTML=`<div class="category-layout">
    <div>
      <section class="card category-hero"><div class="category-hero-copy"><p class="eyebrow">منطقتك اليومية</p><h2>${item.title}</h2><p>${item.text}</p></div><span class="category-big-icon" data-icon="${item.icon}"></span></section>
      ${prayerDetails}
      ${adhkarDetails}
      ${todayMetrics}
      ${sessionDetails}
    </div>
    <aside class="card category-panel"><h3>سجل اليوم</h3><div class="category-log">
      <div class="category-log-item"><strong>الخطة المحفوظة</strong><span>${range}</span></div>
      <div class="category-log-item"><strong>حالة اليوم</strong><span>${completed?"مكتمل":"قيد الانتظار"}</span></div>
      <div class="category-log-item"><strong>النقاط المكتسبة</strong><span>${earned} XP</span></div>
    </div></aside>
  </div>`;
  hydrateIcons(view);
  view.querySelectorAll(".adhkar-toggle").forEach(button=>button.addEventListener("click",()=>{
    const text=view.querySelector(`[data-adhkar-text="${button.dataset.adhkar}"]`);
    if(!text)return;
    text.hidden=!text.hidden;
    button.textContent=text.hidden?"عرض":"إخفاء";
  }));
  const tasbihCount=document.getElementById("tasbihCount");
  if(tasbihCount){
    let count=load("tasbihCount",0);
    let cycles=load("tasbihCycles",0);
    if(!Number.isSafeInteger(count)||count<0)count=0;
    if(!Number.isSafeInteger(cycles)||cycles<0)cycles=0;
    const completedCycles=Math.floor(count/10_000);
    if(completedCycles){
      cycles+=completedCycles;
      count%=10_000;
    }
    save("tasbihCount",count);save("tasbihCycles",cycles);
    tasbihCount.textContent=count.toLocaleString("ar-EG");
    view.querySelector("#tasbihCycles").textContent=cycles.toLocaleString("ar-EG");
    view.querySelector("#tasbihIncrement")?.addEventListener("click",()=>{
      count++;
      state.xp++;
      let message="تم تسجيل الاستغفار وإضافة 1 XP";
      if(count%100===0){
        state.xp+=10;
        message="أحسنت! أتممت 100 استغفار وحصلت على 10 XP إضافية";
      }
      if(count===10_000){
        count=0;cycles++;
        message="أتممت 10,000 استغفار! بدأ عداد جديد";
      }
      save("tasbihCount",count);save("tasbihCycles",cycles);save("routineXp",state.xp);
      tasbihCount.textContent=count.toLocaleString("ar-EG");
      view.querySelector("#tasbihCycles").textContent=cycles.toLocaleString("ar-EG");
      renderTasks();renderAchievements();syncChallengeScore();
      showToast(message);
    });
  }
  view.querySelector("#categoryRegionSelect")?.addEventListener("change",e=>{
    save("routineRegion",e.target.value);
    const mainRegion=document.getElementById("regionSelect");
    if(mainRegion){mainRegion.value=e.target.value}
    renderPrayers();loadPrayerTimes();
  });
  view.querySelectorAll(".prayer-check").forEach(input=>input.addEventListener("change",()=>{
    const day=cairoDateKey();
    state.prayerChecks[day] ||= {};
    const key=input.dataset.prayerKey;
    state.prayerChecks[day][key]=input.checked;
    save("prayerChecks",state.prayerChecks);
    state.prayerXpClaims[day] ||= [];
    if(input.checked&&!state.prayerXpClaims[day].includes(key)){
      state.prayerXpClaims[day].push(key);state.xp+=10;
      showToast("تم تسجيل الصلاة وإضافة 10 نقاط");
    }
    save("prayerXpClaims",state.prayerXpClaims);
    save("routineXp",state.xp);
    const prayerTask=state.tasks.find(task=>task.key==="prayer");
    if(prayerTask)prayerTask.done=prayerDefinitions.every(prayer=>state.prayerChecks[day][prayer.key]);
    save("routineTasks",state.tasks);
    updateProgress();renderTasks();renderAchievements();renderCategory("prayer");syncChallengeScore();
  }));
  view.querySelectorAll("[data-category-session]").forEach(input=>input.addEventListener("change",()=>{
    const count=view.querySelector('[data-category-session="count"]');
    const work=view.querySelector('[data-category-session="work"]');
    const rest=view.querySelector('[data-category-session="break"]');
    state.sessionCount=Math.max(1,Math.min(12,Number(count.value)||5));
    state.workMinutes=Math.max(5,Number(work.value)||50);
    state.breakMinutes=Math.max(1,Number(rest.value)||10);
    save("sessionCount",state.sessionCount);save("workMinutes",state.workMinutes);save("breakMinutes",state.breakMinutes);
  }));
  view.querySelector("[data-upload-category]")?.addEventListener("click",()=>{
    const category=view.querySelector("[data-upload-category]").dataset.uploadCategory;
    document.getElementById("soundFileInput").dataset.category=category;
    document.getElementById("soundFileInput").click();
  });
  view.querySelector("[data-play-category]")?.addEventListener("click",()=>{
    const category=view.querySelector("[data-play-category]").dataset.playCategory;
    const item=state.library[category]?.[0];
    if(!item){document.getElementById("soundFileInput").dataset.category=category;document.getElementById("soundFileInput").click();return}
    if(state.playing&&state.activeSound?.id===item.id)stopLibraryAudio();
    else void playLibrarySound(item);
  });
  view.querySelector(".category-session-start")?.addEventListener("click",()=>{
    switchView("today");
    document.getElementById("sessionCount").value=state.sessionCount;
    document.getElementById("workMinutes").value=state.workMinutes;
    document.getElementById("breakMinutes").value=state.breakMinutes;
    document.getElementById("adhanEnabled").checked=state.adhanEnabled;
    document.getElementById("adhanVolume").value=state.adhanVolume;
    document.getElementById("focusFullscreen").checked=state.focusFullscreen;
    renderSettings();
    void getAdhanFile().then(record=>{
      if(record?.blob)document.getElementById("adhanFileStatus").textContent=`تم اختيار: ${record.name||"ملف الأذان"}`;
    });
    document.getElementById("soundToggle").checked=state.soundEnabled;
    if(!state.timerRunning){state.timerSeconds=(state.isBreak?state.breakMinutes:state.workMinutes)*60;persistTimer()}
    startFocusTimer();
    if(state.soundEnabled&&["study","exercise","work","free"].includes(name)){
      state.libraryCategory=name;
      const first=getCustomLibrary()[0];
      if(first)void playLibrarySound(first);
    }
    showToast(`بدأت جلسات ${item.title}`);
  });
}

function stopLibraryAudio(){
  if(state.audioElement){
    state.audioElement.pause();state.audioElement.removeAttribute("src");state.audioElement.load();state.audioElement=null;
  }
  state.playing=false;
  document.getElementById("playerStatus").textContent="متوقف";
  document.getElementById("playerMainButton").innerHTML=icons.play;
  document.getElementById("playerMainButton").setAttribute("aria-label","تشغيل");
  document.getElementById("playerProgress").value="0";
  document.getElementById("elapsedTime").textContent="0:00";
  document.getElementById("playerArt").classList.remove("playing");
}

function formatAudioTime(seconds){
  if(!Number.isFinite(seconds)||seconds<0)return "0:00";
  const total=Math.floor(seconds),hours=Math.floor(total/3600),minutes=Math.floor((total%3600)/60),secs=total%60;
  return hours?`${hours}:${String(minutes).padStart(2,"0")}:${String(secs).padStart(2,"0")}`:`${minutes}:${String(secs).padStart(2,"0")}`;
}

function updatePlayerProgress(){
  const audio=state.audioElement;
  if(!audio)return;
  document.getElementById("elapsedTime").textContent=formatAudioTime(audio.currentTime);
  document.getElementById("durationTime").textContent=formatAudioTime(audio.duration);
  document.getElementById("playerProgress").max=Number.isFinite(audio.duration)?String(audio.duration):"100";
  document.getElementById("playerProgress").value=Number.isFinite(audio.duration)?String(audio.currentTime):"0";
}

function getActiveAudioIndex(){
  return getCustomLibrary().findIndex(item=>item.id===state.activeSound?.id);
}

function moveToRelativeAudio(offset){
  const list=getCustomLibrary();
  if(!list.length)return;
  let index=getActiveAudioIndex();
  if(index<0)index=0;
  else if(state.shuffle&&list.length>1){
    let next=index;
    while(next===index)next=Math.floor(Math.random()*list.length);
    index=next;
  }else{
    index=(index+offset+list.length)%list.length;
  }
  void playLibrarySound(list[index]);
}

async function playLibrarySound(item){
  stopLibraryAudio();
  state.activeSound=item;
  document.getElementById("playerTitle").textContent=item.title||"ملف صوتي";
  if(!item.fileId){document.getElementById("playerStatus").textContent="الملف غير متوفر";showToast("اختر ملفًا من جهازك");return}
  const record=await getStoredAudioFile(item.fileId);
  if(!record?.blob){document.getElementById("playerStatus").textContent="الملف غير متوفر";showToast("تعذر فتح الملف المحفوظ");return}
  state.playing=true;
  document.getElementById("playerArt").classList.add("playing");
  document.getElementById("playerStatus").textContent="قيد التشغيل";
  document.getElementById("playerMainButton").innerHTML=icons.pause;
  document.getElementById("playerMainButton").setAttribute("aria-label","إيقاف");
  state.audioElement=new Audio(URL.createObjectURL(record.blob));
  state.audioElement.volume=Number(document.getElementById("playerVolume").value)/100;
  state.audioElement.loop=false;
  state.lastActiveIndex=getActiveAudioIndex();
  state.audioElement.addEventListener("loadedmetadata",updatePlayerProgress);
  state.audioElement.addEventListener("timeupdate",updatePlayerProgress);
  state.audioElement.addEventListener("ended",()=>{
    if(state.repeat)moveToRelativeAudio(1);
    else{
      state.playing=false;
      document.getElementById("playerArt").classList.remove("playing");
      document.getElementById("playerStatus").textContent="انتهى التشغيل";
      document.getElementById("playerMainButton").innerHTML=icons.play;
      document.getElementById("playerMainButton").setAttribute("aria-label","تشغيل");
    }
  });
  try{
    await state.audioElement.play();
  }catch(error){
    state.playing=false;
    document.getElementById("playerArt").classList.remove("playing");
    document.getElementById("playerStatus").textContent="فشل التشغيل";
    document.getElementById("playerMainButton").innerHTML=icons.play;
    showToast("المتصفح لم يستطع تشغيل هذا الملف");
  }
}

function getCustomLibrary(){
  return state.library[state.libraryCategory]||[];
}

function getCategoryMusicTitle(category){
  const item=state.library[category]?.[0];
  return item?.title||"اختر صوتًا للمهمة";
}

function refreshCategoryMusic(category){
  const title=document.querySelector(`[data-category-music-title="${category}"]`);
  if(title)title.textContent=getCategoryMusicTitle(category);
}

function renderLibrary(){
  const labels={study:"المذاكرة",exercise:"التمرين",work:"العمل",free:"الفراغ"};
  document.getElementById("shuffleButton").classList.toggle("active",state.shuffle);
  document.getElementById("repeatButton").classList.toggle("active",state.repeat);
  state.library[state.libraryCategory] ||= [];
  const firstItem=getCustomLibrary()[0];
  if(!state.activeSound){
    document.getElementById("playerTitle").textContent=firstItem?.title||"اختر صوتًا من هاتفك";
    document.getElementById("playerStatus").textContent=firstItem?"جاهز للتشغيل":"لا يوجد ملف محدد";
  }
  document.getElementById("libraryTitle").textContent=`مكتبة ${labels[state.libraryCategory]}`;
  document.getElementById("playerCategory").textContent=labels[state.libraryCategory];
  document.querySelectorAll(".library-tab").forEach(tab=>tab.classList.toggle("active",tab.dataset.libraryCategory===state.libraryCategory));
  const grid=document.getElementById("soundGrid");
  grid.innerHTML=getCustomLibrary().map((item,index)=>`
    <article class="sound-card ${state.activeSound?.id===item.id&&state.playing?"playing":""}" data-sound-id="${item.id}" draggable="true">
      <button class="sound-grip" type="button" tabindex="-1" aria-label="ترتيب ${escapeHtml(item.title)}"><span data-icon="grip"></span></button>
      <button class="sound-card-play" type="button" aria-label="تشغيل ${escapeHtml(item.title)}" data-play-sound="${item.id}">
        <span data-icon="volume"></span>
      </button>
      <div><strong>${escapeHtml(item.title)}</strong><small>من جهازك</small></div>
      <div class="sound-card-actions">
        <button class="sound-order" type="button" data-move-sound="${item.id}" data-direction="-1" ${index===0?"disabled":""} aria-label="نقل للأعلى"><span data-icon="up"></span></button>
        <button class="sound-order" type="button" data-move-sound="${item.id}" data-direction="1" ${index===getCustomLibrary().length-1?"disabled":""} aria-label="نقل للأسفل"><span data-icon="down"></span></button>
        <button class="sound-delete" type="button" data-delete-sound="${item.id}" aria-label="حذف ${escapeHtml(item.title)}"><span data-icon="trash"></span></button>
      </div>
    </article>`).join("");
  hydrateIcons(grid);
  grid.querySelectorAll("[data-play-sound]").forEach(button=>button.addEventListener("click",()=>{
    const item=getCustomLibrary().find(sound=>sound.id===button.dataset.playSound);
    if(!item)return;
    if(state.playing&&state.activeSound?.id===item.id)stopLibraryAudio();
    else void playLibrarySound(item);
  }));
  grid.querySelectorAll("[data-delete-sound]").forEach(button=>button.addEventListener("click",()=>{
    const id=button.dataset.deleteSound;
    if(state.activeSound?.id===id)stopLibraryAudio();
    state.library[state.libraryCategory]=state.library[state.libraryCategory].filter(item=>item.id!==id);
    save("soundLibrary",state.library);
    void deleteStoredAudioFile(id).then(()=>{renderLibrary();showToast("تم حذف الصوت")});
  }));
  grid.querySelectorAll("[data-move-sound]").forEach(button=>button.addEventListener("click",()=>{
    const id=button.dataset.moveSound;
    const list=getCustomLibrary();
    const index=list.findIndex(item=>item.id===id);
    const direction=Number(button.dataset.direction);
    const target=index+direction;
    if(index<0||target<0||target>=list.length)return;
    [list[index],list[target]]=[list[target],list[index]];
    save("soundLibrary",state.library);
    renderLibrary();
  }));
  let draggedId=null;
  grid.querySelectorAll(".sound-card").forEach(card=>{
    card.addEventListener("dragstart",()=>{draggedId=card.dataset.soundId;card.classList.add("dragging")});
    card.addEventListener("dragend",()=>{draggedId=null;card.classList.remove("dragging")});
    card.addEventListener("dragover",event=>event.preventEvent?.());
    card.addEventListener("dragover",event=>event.preventDefault());
    card.addEventListener("drop",event=>{
      event.preventDefault();
      if(!draggedId||draggedId===card.dataset.soundId)return;
      const list=getCustomLibrary();
      const from=list.findIndex(item=>item.id===draggedId);
      const to=list.findIndex(item=>item.id===card.dataset.soundId);
      if(from<0||to<0)return;
      const [item]=list.splice(from,1);list.splice(to,0,item);
      save("soundLibrary",state.library);renderLibrary();
    });
  });
}

function setupSession(){
  state.sessionCount=Math.max(1,Math.min(12,Number(document.getElementById("sessionCount").value)||5));
  state.workMinutes=Math.max(5,Number(document.getElementById("workMinutes").value)||50);
  state.breakMinutes=Math.max(1,Number(document.getElementById("breakMinutes").value)||10);
  save("sessionCount",state.sessionCount);save("workMinutes",state.workMinutes);save("breakMinutes",state.breakMinutes);
  if(!state.timerRunning){state.timerSeconds=(state.isBreak?state.breakMinutes:state.workMinutes)*60;persistTimer();}
  renderTimer();
}

document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.view)));
document.getElementById("routineList").addEventListener("change",e=>{
  if(!e.target.matches(".task-check"))return;
  const task=state.tasks.find(t=>t.id===e.target.dataset.taskId);if(!task)return;
  task.done=e.target.checked;
  if(task.key==="prayer"){
    const day=cairoDateKey();state.prayerChecks[day]||={};
    state.prayerXpClaims[day]||=[];
    prayerDefinitions.forEach(prayer=>{
      state.prayerChecks[day][prayer.key]=task.done;
      if(task.done&&!state.prayerXpClaims[day].includes(prayer.key)){
        state.prayerXpClaims[day].push(prayer.key);state.xp+=10;
      }
    });
    save("prayerChecks",state.prayerChecks);
    save("prayerXpClaims",state.prayerXpClaims);
    if(document.getElementById("prayerView").classList.contains("active"))renderCategory("prayer");
  }else if(task.done){
    const day=cairoDateKey();state.taskXpClaims[day]||=[];
    if(!state.taskXpClaims[day].includes(task.id)){state.taskXpClaims[day].push(task.id);state.xp+=40}
    save("taskXpClaims",state.taskXpClaims);
    showToast(`تم إنجاز ${task.title}`);
  }
  save("routineTasks",state.tasks);save("routineXp",state.xp);renderTasks();renderAchievements();renderLeaderboard();syncChallengeScore();
});

const dialog=document.getElementById("taskDialog");
document.getElementById("addTaskButton").addEventListener("click",()=>{
  const form=document.getElementById("taskForm");
  Object.entries(state.schedule).forEach(([k,v])=>{if(form.elements[k])form.elements[k].value=v});
  dialog.showModal();
});
document.getElementById("closeDialog").addEventListener("click",()=>dialog.close());
document.getElementById("taskForm").addEventListener("submit",e=>{
  e.preventDefault();const data=new FormData(e.currentTarget);
  ["prayerStart","prayerEnd","workStart","workEnd","studyStart","studyEnd","exerciseStart","exerciseEnd","freeStart","freeEnd"].forEach(k=>state.schedule[k]=data.get(k));
  save("routineSchedule",state.schedule);renderTasks();dialog.close();showToast("تم حفظ روتين اليوم");
});
document.getElementById("addCustomTaskButton").addEventListener("click",()=>{
  const titleInput=document.getElementById("customTaskTitle");
  const title=titleInput.value.trim();
  if(!title){titleInput.focus();showToast("اكتب اسم المهمة أولًا");return}
  const categories={
    "عام":{icon:"target"},"عمل":{icon:"briefcase"},"مذاكرة":{icon:"book"},
    "تمرين":{icon:"dumbbell"},"عبادة":{icon:"mosque"},"راحة":{icon:"coffee"}
  };
  const category=document.getElementById("customTaskCategory").value;
  const task={
    id:`custom-${crypto.randomUUID?.()||Date.now()}`,
    title,category,icon:categories[category]?.icon||"target",key:"custom",done:false,
    time:document.getElementById("customTaskTime").value
  };
  state.tasks.push(task);save("routineTasks",state.tasks);
  titleInput.value="";document.getElementById("customTaskTime").value="";
  renderTasks();renderAchievements();showToast("تمت إضافة المهمة إلى روتينك");
});

const timerButton=document.getElementById("timerButton");
timerButton.addEventListener("click",()=>state.timerRunning?pauseFocusTimer():startFocusTimer());
["sessionCount","workMinutes","breakMinutes"].forEach(id=>document.getElementById(id).addEventListener("change",setupSession));

function persistTimer(){
  save("focusTimer",{endAt:state.timerRunning?state.timerEndAt:null,remaining:state.timerSeconds,isBreak:state.isBreak,currentSession:state.currentSession});
}

function updateTimerButton(){
  timerButton.textContent=state.timerRunning?"إيقاف مؤقت":state.isBreak?"ابدأ الراحة":state.currentSession>1?"ابدأ الجلسة التالية":"ابدأ الجلسة";
}

function openFocusOverlay(){
  const overlay=document.getElementById("focusOverlay");
  overlay.hidden=false;
  overlay.className="focus-overlay";
  document.getElementById("focusOverlayLabel").textContent=state.isBreak?"وقت الراحة":`جلسة ${state.currentSession}`;
  document.getElementById("focusOverlayTime").textContent=document.getElementById("timer").textContent;
  if(state.focusFullscreen&&document.documentElement.requestFullscreen){
    document.documentElement.requestFullscreen().catch(()=>{});
  }
}
function closeFocusOverlay(){
  const overlay=document.getElementById("focusOverlay");
  overlay.hidden=true;
  if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});
  if(state.timerRunning)pauseFocusTimer();
}

function startFocusTimer(){
  setupSessionFromCategory();
  if(state.timerSeconds<=0)state.timerSeconds=(state.isBreak?state.breakMinutes:state.workMinutes)*60;
  state.timerEndAt=Date.now()+state.timerSeconds*1000;
  state.timerRunning=true;
  openFocusOverlay();
  persistTimer();updateTimerButton();tickFocusTimer();
  clearInterval(timerInterval);timerInterval=setInterval(tickFocusTimer,1000);
}

function pauseFocusTimer(){
  if(state.timerEndAt)state.timerSeconds=Math.max(0,Math.ceil((state.timerEndAt-Date.now())/1000));
  state.timerRunning=false;state.timerEndAt=null;clearInterval(timerInterval);
  persistTimer();renderTimer();updateTimerButton();
}

function setupSessionFromCategory(){
  state.sessionCount=Math.max(1,Math.min(12,Number(document.getElementById("sessionCount").value)||state.sessionCount));
  state.workMinutes=Math.max(5,Number(document.getElementById("workMinutes").value)||state.workMinutes);
  state.breakMinutes=Math.max(1,Number(document.getElementById("breakMinutes").value)||state.breakMinutes);
  save("sessionCount",state.sessionCount);save("workMinutes",state.workMinutes);save("breakMinutes",state.breakMinutes);
}

function tickFocusTimer(){
  if(state.timerEndAt)state.timerSeconds=Math.max(0,Math.ceil((state.timerEndAt-Date.now())/1000));
  renderTimer();
  if(state.timerSeconds<=0)completeFocusStage();
}

function completeFocusStage(){
  clearInterval(timerInterval);state.timerRunning=false;state.timerEndAt=null;
  if(!state.isBreak){
    state.focusMinutes+=state.workMinutes;state.xp+=100;state.isBreak=true;state.timerSeconds=state.breakMinutes*60;
    save("routineFocus",state.focusMinutes);save("routineXp",state.xp);
    showToast(`أكملت جلسة ${state.currentSession}. خذ راحتك.`);
    void sendNotice("انتهت جلسة التركيز","خد استراحة قصيرة ثم ارجع لجلسة جديدة.");
    playChime();
    updateProgress();renderAchievements();renderLeaderboard();syncChallengeScore();
    document.getElementById("focusOverlayLabel").textContent="وقت الراحة";
    document.getElementById("focusOverlayTime").textContent=document.getElementById("timer").textContent;
  }else{
    state.isBreak=false;
    if(state.currentSession<state.sessionCount){state.currentSession++;showToast("انتهت الراحة. وقت جلسة التركيز التالية.");void sendNotice("انتهت الراحة","ابدأ جلسة التركيز التالية وقت ما تكون جاهز.");playChime()}
    else{state.currentSession=1;showToast("أنهيت كل جلساتك — إنجاز رائع!");void sendNotice("أحسنت!","أنهيت كل جلسات التركيز لهذا اليوم.");playChime();closeFocusOverlay()}
    state.timerSeconds=state.workMinutes*60;
  }
  persistTimer();renderTimer();updateTimerButton();
}

document.getElementById("focusOverlayPause").addEventListener("click",()=>{
  if(state.timerRunning)pauseFocusTimer();
  else startFocusTimer();
  document.getElementById("focusOverlayPause").innerHTML=state.timerRunning?icons.pause:icons.play;
});
document.getElementById("focusOverlayExit").addEventListener("click",()=>{
  state.timerRunning=false;clearInterval(timerInterval);
  persistTimer();renderTimer();updateTimerButton();closeFocusOverlay();
});
document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState==="hidden"&&state.timerRunning){
    pauseFocusTimer();
  }
});
window.addEventListener("pagehide",()=>{
  if(state.timerRunning){pauseFocusTimer();closeFocusOverlay()}
});

document.getElementById("regionSelect").addEventListener("change",e=>{
  save("routineRegion",e.target.value);renderPrayers();
  if(document.getElementById("prayerView").classList.contains("active"))renderCategory("prayer");
  void loadPrayerTimes();
});
document.getElementById("refreshPrayerButton").addEventListener("click",()=>void loadPrayerTimes());
document.getElementById("themeButton").addEventListener("click",()=>{document.body.classList.toggle("dark");save("routineTheme",document.body.classList.contains("dark")?"dark":"light")});
document.getElementById("adhanEnabled").addEventListener("change",e=>{
  state.adhanEnabled=e.target.checked;save("adhanEnabled",state.adhanEnabled);
  schedulePrayerReminders();
  showToast(state.adhanEnabled?"تم تشغيل الأذان عند المواقيت":"تم إيقاف الأذان");
});
document.getElementById("adhanVolume").addEventListener("input",e=>{
  state.adhanVolume=Number(e.target.value);save("adhanVolume",state.adhanVolume);
});
document.getElementById("adhanUploadButton").addEventListener("click",()=>document.getElementById("adhanFileInput").click());
document.getElementById("adhanFileInput").addEventListener("change",async e=>{
  const file=e.target.files?.[0];
  if(!file)return;
  if(!file.type.startsWith("audio/")&&!/\.(mp3|m4a|wav|ogg|aac|flac)$/i.test(file.name)){showToast("اختر ملف صوتي للأذان");return}
  try{
    await storeAdhanFile(file);
    document.getElementById("adhanFileStatus").textContent=`محفوظ على هذا الجهاز ويعمل دون إنترنت: ${file.name}`;
    showToast("تم حفظ ملف الأذان على هذا الجهاز");
  }catch(error){
    console.error("تعذر حفظ ملف الأذان على الجهاز",error);
    document.getElementById("adhanFileStatus").textContent="تعذر حفظ الملف على الجهاز؛ حاول اختيار ملف أصغر.";
    showToast("تعذر حفظ ملف الأذان على الجهاز");
  }finally{e.target.value=""}
});
document.getElementById("focusFullscreen").addEventListener("change",e=>{
  state.focusFullscreen=e.target.checked;save("focusFullscreen",state.focusFullscreen);
});
document.getElementById("timeFormatSelect").addEventListener("change",e=>{
  state.timeFormat=e.target.value==="12"?"12":"24";
  save("timeFormat",state.timeFormat);
  renderTasks();renderPrayers();
  const activeCategory=document.querySelector(".category-view.active")?.id.replace("View","");
  if(activeCategory)renderCategory(activeCategory);
});
document.getElementById("reminderButton").addEventListener("click",()=>void enableNotifications());
document.querySelectorAll(".library-tab").forEach(tab=>tab.addEventListener("click",()=>{
  state.libraryCategory=tab.dataset.libraryCategory;renderLibrary();
}));
document.getElementById("addSoundButton").addEventListener("click",()=>{
  document.getElementById("soundFileInput").dataset.category=state.libraryCategory;
  document.getElementById("soundFileInput").click();
});
document.getElementById("soundFileInput").addEventListener("change",async e=>{
  const category=e.target.dataset.category||state.libraryCategory;
  const files=Array.from(e.target.files||[]);
  if(!files.length)return;
  let added=0;
  for(const file of files){
    if(!file.type.startsWith("audio/")&&!/\.(mp3|m4a|wav|ogg|aac|flac)$/i.test(file.name)){continue}
    const id=`file-${crypto.randomUUID?.()||`${Date.now()}-${added}`}`;
    const title=file.name.replace(/\.[^.]+$/,"").trim()||"ملف صوتي";
    const item={id,fileId:id,title,category,custom:true,icon:"volume"};
    state.library[category] ||= [];
    state.library[category].push(item);
    item.blob=file;
    await storeAudioFile(item);
    delete item.blob;
    added++;
  }
  save("soundLibrary",state.library);
  state.libraryCategory=category;e.target.value="";
  renderLibrary();
  refreshCategoryMusic(category);
  if(document.getElementById(`${category}View`)?.classList.contains("active"))renderCategory(category);
  showToast(added?`تمت إضافة ${added} ملف صوتي`:"اختر ملف صوتي فقط");
});
document.getElementById("playerMainButton").addEventListener("click",()=>{
  if(state.playing)stopLibraryAudio();
  else if(state.activeSound)void playLibrarySound(state.activeSound);
  else{
    const first=getCustomLibrary()[0];
    if(first)void playLibrarySound(first);else showToast("لا توجد أصوات في هذا القسم");
  }
});
document.getElementById("playerVolume").addEventListener("input",e=>{
  const volume=Number(e.target.value)/100;
  if(state.audioElement)state.audioElement.volume=volume;
});
document.getElementById("playerProgress").addEventListener("input",e=>{
  if(!state.audioElement||!Number.isFinite(state.audioElement.duration))return;
  state.audioElement.currentTime=Math.min(Number(e.target.value),state.audioElement.duration);
  updatePlayerProgress();
});
document.getElementById("previousButton").addEventListener("click",()=>moveToRelativeAudio(-1));
document.getElementById("nextButton").addEventListener("click",()=>moveToRelativeAudio(1));
document.getElementById("shuffleButton").addEventListener("click",()=>{
  state.shuffle=!state.shuffle;
  save("playerShuffle",state.shuffle);
  document.getElementById("shuffleButton").classList.toggle("active",state.shuffle);
  showToast(state.shuffle?"تم تشغيل الترتيب العشوائي":"تم إيقاف الترتيب العشوائي");
});
document.getElementById("repeatButton").addEventListener("click",()=>{
  state.repeat=!state.repeat;
  save("playerRepeat",state.repeat);
  document.getElementById("repeatButton").classList.toggle("active",state.repeat);
  showToast(state.repeat?"سيتكرر الانتقال للقائمة":"التشغيل المتسلسل مطفأ");
});
document.getElementById("soundToggle").checked=state.soundEnabled;
document.getElementById("soundToggle").addEventListener("change",e=>{
  state.soundEnabled=e.target.checked;save("soundEnabled",state.soundEnabled);
  showToast(state.soundEnabled?"تم تشغيل صوت المؤقت":"تم إيقاف صوت المؤقت");
});
document.getElementById("joinChallenge").addEventListener("click",()=>{if(canManageChallenges())joinChallengeDialog.showModal()});
document.getElementById("inviteButton").addEventListener("click",async()=>{
  const code=state.challenges[0]?.code;
  if(!code){showToast("أنشئ تحديًا أولًا لدعوة أصدقائك");return}
  try{await navigator.clipboard.writeText(`كود تحدي روتيني: ${code}`);showToast(`تم نسخ كود التحدي ${code}`)}
  catch{showToast(`شارك كود التحدي يدويًا: ${code}`)}
});

const createChallengeDialog=document.getElementById("createChallengeDialog");
const joinChallengeDialog=document.getElementById("joinChallengeDialog");
function canManageChallenges(){
  if(state.serverReady&&navigator.onLine)return true;
  showToast("إنشاء التحديات والانضمام إليها يحتاجان اتصالًا بالإنترنت وتسجيل دخول صالحًا.");
  return false;
}
document.getElementById("createChallengeButton").addEventListener("click",()=>{if(canManageChallenges())createChallengeDialog.showModal()});
document.getElementById("joinChallengeButton").addEventListener("click",()=>{if(canManageChallenges())joinChallengeDialog.showModal()});
document.querySelectorAll(".dialog-close").forEach(button=>button.addEventListener("click",()=>button.closest("dialog").close()));

document.getElementById("createChallengeForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(!canManageChallenges())return;
  const form=e.currentTarget;
  void (async()=>{
    try{
      const data=new FormData(form);
      const {challenge}=await apiFetch("/api/challenges",{method:"POST",body:JSON.stringify({
        name:data.get("name"),days:Number(data.get("days")),password:data.get("password"),score:state.xp
      })});
      form.reset();createChallengeDialog.close();
      await refreshChallenges();
      showToast(`تم إنشاء التحدي. شارك الكود ${challenge.code} وكلمة المرور مع أصدقائك.`);
    }catch(error){showToast(error.message)}
  })();
});
document.getElementById("joinChallengeForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(!canManageChallenges())return;
  const form=e.currentTarget;
  void (async()=>{
    try{
      const data=new FormData(form);
      const result=await apiFetch("/api/challenges/join",{method:"POST",body:JSON.stringify({
        code:data.get("code"),password:data.get("password"),score:state.xp
      })});
      form.reset();joinChallengeDialog.close();
      await refreshChallenges();
      showToast(`انضممت إلى ${result.challenge.name}`);
    }catch(error){showToast(error.message)}
  })();
});

function renderChallengeList(){
  const list=document.getElementById("groupLeaderboard");
  if(!list)return;
  list.innerHTML=state.challenges.length?state.challenges.map(challenge=>`
    <article class="shared-challenge">
      <div class="shared-challenge-heading">
        <div><strong>${escapeHtml(challenge.name)}</strong><small>${challenge.days} أيام • ${challenge.members} مشتركين • الكود ${escapeHtml(challenge.code)}</small></div>
        <button class="challenge-remove-button" type="button" data-remove-challenge="${escapeHtml(challenge.code)}" data-owner="${challenge.isOwner===true?"true":challenge.isOwner===false?"false":"unknown"}" ${state.serverReady&&typeof challenge.isOwner==="boolean"?"":"disabled"}>
          <span data-icon="trash"></span>${challenge.isOwner===true?"حذف التحدي":challenge.isOwner===false?"مغادرة التحدي":"جارٍ تحديث بيانات التحدي"}
        </button>
      </div>
      <div class="leaderboard">${(challenge.leaderboard||[]).map((member,index)=>`
        <div class="leader-row"><span class="rank">${index+1}</span><span class="leader-avatar">${escapeHtml(member.name.slice(0,1))}</span><strong>${escapeHtml(member.name)}</strong><span class="leader-xp">${Number(member.score).toLocaleString("en-US")} XP</span></div>
      `).join("")}</div>
    </article>`).join(""):`<div class="empty-state"><span data-icon="users"></span><strong>لسه مفيش تحديات</strong><p>أنشئ تحدي وشارك الكود وكلمة المرور مع أصحابك.</p></div>`;
  hydrateIcons(list);
  list.querySelectorAll("[data-remove-challenge]").forEach(button=>button.addEventListener("click",()=>{
    if(!state.serverReady||!navigator.onLine){showToast("تحتاج اتصالًا بالإنترنت لإدارة التحدي");return}
    const owner=button.dataset.owner==="true";
    const action=owner?"حذف التحدي نهائيًا من جميع الأعضاء":"مغادرة هذا التحدي";
    if(!window.confirm(`هل تريد ${action}؟`))return;
    void (async()=>{
      try{
        const code=button.dataset.removeChallenge;
        const result=await apiFetch(`/api/challenges/${encodeURIComponent(code)}`,{method:"DELETE"});
        await refreshChallenges();
        showToast(result.deleted?"تم حذف التحدي": "غادرت التحدي");
      }catch(error){showToast(error.message)}
    })();
  }));
  const count=document.getElementById("joinedChallengeCount");
  if(count)count.textContent=`${state.challenges.length} تحديات`;
}

async function refreshChallenges(){
  if(!state.serverReady)throw new Error("التحديات المشتركة تحتاج اتصالًا بحسابك.");
  try{
    const result=await apiFetch("/api/challenges");
    state.challenges=result.challenges;
    save("challengeCache",state.challenges);
    renderChallengeList();
  }catch(error){
    state.serverReady=false;
    setConnectionStatus();
    throw error;
  }
}

function syncChallengeScore(){
  if(!state.currentUser)return;
  save("pendingChallengeScore",state.xp);
  void syncPendingChallengeScore();
}
async function syncPendingChallengeScore(){
  if(!state.serverReady||!navigator.onLine||challengeScoreSyncInFlight)return;
  const pendingScore=load("pendingChallengeScore",null);
  if(!Number.isFinite(pendingScore))return;
  challengeScoreSyncInFlight=true;
  try{
    await apiFetch("/api/challenges/score",{method:"POST",body:JSON.stringify({score:pendingScore})});
    if(load("pendingChallengeScore",null)===pendingScore)localStorage.removeItem(storageKey("pendingChallengeScore"));
    await refreshChallenges();
  }catch(error){
    state.serverReady=false;
    console.warn("تعذر تحديث نقاط التحدي",error);
  }finally{
    challengeScoreSyncInFlight=false;
    setConnectionStatus();
    if(state.serverReady&&load("pendingChallengeScore",null)!==null)void syncPendingChallengeScore();
  }
}

function renderSettings(){
  if(!state.currentUser)return;
  document.getElementById("settingsName").textContent=state.name;
  document.getElementById("settingsEmail").textContent=state.currentUser.email;
  document.getElementById("settingsLevel").textContent=`المستوى ${getLevel()}`;
}
function applyUser(){
  const hour=new Date().getHours();document.getElementById("greeting").textContent=hour<12?"صباح الخير":hour<18?"مساء الخير":"مساء هادئ";
}
function setAuthMessage(text){document.getElementById("authMessage").textContent=text}
function loadAccountData(user){
  storageScope=`user:${user.email}`;
  state.currentUser=user;
  state.name=load("routineName",user.name);
  const tasksDay=load("tasksDay","");
  const day=cairoDateKey();
  state.tasks=load("routineTasks",defaultTasks).map(task=>tasksDay===day?task:{...task,done:false});
  if(tasksDay!==day){save("tasksDay",day);save("routineTasks",state.tasks)}
  state.schedule={...defaultSchedule,...load("routineSchedule",{})};
  state.xp=load("routineXp",0);
  state.focusMinutes=load("routineFocus",0);
  state.prayerChecks=load("prayerChecks",{});
  state.taskXpClaims=load("taskXpClaims",{});
  state.prayerXpClaims=load("prayerXpClaims",{});
  state.notificationEnabled=load("notificationsEnabled",false);
  state.sessionCount=load("sessionCount",5);
  state.workMinutes=load("workMinutes",50);
  state.breakMinutes=load("breakMinutes",10);
  const dayKey=cairoDateKey(),governorate=document.getElementById("regionSelect").value;
  const cachedPrayerTimes=load(`prayerTimesCache:${dayKey}:${governorate}`,load("prayerTimesCache",null));
  state.prayerTimes=cachedPrayerTimes?.dayKey===dayKey&&cachedPrayerTimes?.governorate===governorate
    ?{...cachedPrayerTimes,offlineCached:!navigator.onLine}:null;
  const savedLibrary=load("soundLibrary",defaultLibrary);
  state.library={
    study:(savedLibrary?.study||[]).filter(item=>item.fileId),
    exercise:(savedLibrary?.exercise||[]).filter(item=>item.fileId),
    work:(savedLibrary?.work||[]).filter(item=>item.fileId),
    free:(savedLibrary?.free||[]).filter(item=>item.fileId)
  };
  state.soundEnabled=load("soundEnabled",true);
  state.adhanEnabled=load("adhanEnabled",false);
  state.adhanVolume=load("adhanVolume",70);
  state.focusFullscreen=load("focusFullscreen",true);
  state.timeFormat=load("timeFormat","24");
  state.challenges=load("challengeCache",[]);
  const timer=load("focusTimer",null);
  state.isBreak=Boolean(timer?.isBreak);
  state.currentSession=timer?.currentSession||1;
  state.timerEndAt=timer?.endAt||null;
  state.timerRunning=Boolean(state.timerEndAt);
  state.timerSeconds=state.timerEndAt?Math.max(0,Math.ceil((state.timerEndAt-Date.now())/1000)):(timer?.remaining??state.workMinutes*60);
}
async function startApp(user,{offline=false}={}){
  state.offlineMode=offline;
  state.serverReady=!offline&&navigator.onLine;
  if(!offline)cacheUserProfile(user);
  document.getElementById("regionSelect").value=load("routineRegion","cairo");
  loadAccountData(user);
  document.getElementById("loginScreen").hidden=true;
  document.getElementById("appShell").hidden=false;
  document.body.classList.toggle("dark",load("routineTheme","light")==="dark");
  document.getElementById("sessionCount").value=state.sessionCount;
  document.getElementById("workMinutes").value=state.workMinutes;
  document.getElementById("breakMinutes").value=state.breakMinutes;
  document.getElementById("timeFormatSelect").value=state.timeFormat;
  applyUser();hydrateIcons();
  renderDateStrip();renderTasks();renderPrayers();renderAchievements();renderTimer();renderChallengeList();updateTimerButton();renderReminderButton();
  renderLibrary();
  void getAdhanFile().then(record=>{
    if(record?.blob)document.getElementById("adhanFileStatus").textContent=`محفوظ على هذا الجهاز ويعمل دون إنترنت: ${record.name||"ملف الأذان"}`;
  }).catch(error=>console.warn("تعذر قراءة ملف الأذان المحفوظ",error));
  setConnectionStatus();
  void loadPrayerTimes({quiet:true});
  if(state.serverReady){
    try{await refreshChallenges();void syncPendingChallengeScore()}
    catch(error){console.warn("تعذر تحديث بيانات التحديات",error);state.serverReady=false;setConnectionStatus()}
  }
  if(state.timerRunning){tickFocusTimer();timerInterval=setInterval(tickFocusTimer,1000)}
  if(state.notificationEnabled||state.adhanEnabled)schedulePrayerReminders();
  clearInterval(prayerDateInterval);
  prayerDateInterval=setInterval(()=>{
    if(state.prayerTimes?.dayKey!==cairoDateKey())void loadPrayerTimes({quiet:true});
  },60_000);
}

document.getElementById("loginForm").addEventListener("submit",e=>{
  e.preventDefault();
  void (async()=>{
    const form=e.currentTarget,register=form.dataset.mode==="register",data=new FormData(form);
    const button=form.querySelector('button[type="submit"]');
    button.disabled=true;setAuthMessage("");
    try{
      const {user}=await apiFetch(register?"/api/register":"/api/login",{
        method:"POST",body:JSON.stringify({
          name:data.get("name"),email:data.get("email"),password:data.get("password")
        })
      });
      state.serverReady=true;
      state.offlineMode=false;
      form.reset();await startApp(user);
    }catch(error){setAuthMessage(error.message)}
    finally{button.disabled=false}
  })();
});
document.getElementById("authModeButton").addEventListener("click",()=>{
  const form=document.getElementById("loginForm"),register=form.dataset.mode!=="register";
  form.dataset.mode=register?"register":"login";
  const nameField=document.getElementById("loginNameField"),nameInput=document.getElementById("loginName");
  nameField.hidden=!register;nameInput.required=register;
  const password=form.elements.password;
  password.autocomplete=register?"new-password":"current-password";
  form.querySelector('button[type="submit"]').textContent=register?"إنشاء الحساب":"تسجيل الدخول";
  document.getElementById("authModeButton").textContent=register?"لديك حساب؟ سجل الدخول":"إنشاء حساب جديد";
  document.getElementById("loginScreen").querySelector("h1").textContent=register?"أنشئ حسابك":"مرحبًا بعودتك";
  setAuthMessage("");
});

let logoutInProgress=false;
function logoutApp(){
  if(logoutInProgress)return;
  logoutInProgress=true;
  void apiFetch("/api/logout",{method:"POST"}).catch(error=>console.warn("تعذر إنهاء الجلسة",error));
  pauseFocusTimer();
  clearInterval(timerInterval);clearInterval(prayerReminderInterval);clearInterval(prayerDateInterval);
  stopLibraryAudio();
  stopAdhanAudio();
  localStorage.removeItem("routine:lastUser");
  state.currentUser=null;
  state.serverReady=false;
  document.getElementById("appShell").hidden=true;
  document.getElementById("loginScreen").hidden=false;
  logoutInProgress=false;
}
document.getElementById("settingsLogoutButton").addEventListener("click",logoutApp);

document.getElementById("forgotPasswordButton").addEventListener("click",()=>{
  document.getElementById("forgotPasswordDialog").showModal();
});
document.querySelector(".forgot-close").addEventListener("click",()=>document.getElementById("forgotPasswordDialog").close());
document.getElementById("forgotPasswordForm").addEventListener("submit",e=>{
  e.preventDefault();
  const form=e.currentTarget,data=new FormData(form);
  resetEmail=String(data.get("email")).trim().toLowerCase();
  void (async()=>{
    try{
      const result=await apiFetch("/api/password/reset-request",{method:"POST",body:JSON.stringify({email:resetEmail})});
      document.getElementById("forgotPasswordDialog").close();
      if(result.demoCode)showToast(`رمز الاستعادة التجريبي: ${result.demoCode}`);
      else showToast("إذا كان الحساب موجودًا، فتم تجهيز رمز الاستعادة");
      document.getElementById("resetPasswordDialog").showModal();
    }catch(error){showToast(error.message)}
  })();
});
document.querySelector(".reset-close").addEventListener("click",()=>document.getElementById("resetPasswordDialog").close());
document.getElementById("resetPasswordForm").addEventListener("submit",e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const data=new FormData(form);
  void (async()=>{
    try{
      await apiFetch("/api/password/reset",{method:"POST",body:JSON.stringify({
        email:resetEmail,code:String(data.get("code")).trim(),password:data.get("password")
      })});
      form.reset();document.getElementById("resetPasswordDialog").close();
      showToast("تم تغيير كلمة المرور بنجاح");
    }catch(error){showToast(error.message)}
  })();
});

document.getElementById("changePasswordButton").addEventListener("click",()=>document.getElementById("changePasswordDialog").showModal());
document.querySelector(".change-password-close").addEventListener("click",()=>document.getElementById("changePasswordDialog").close());
document.getElementById("changePasswordForm").addEventListener("input",()=>{
  document.getElementById("changePasswordMessage").textContent="";
});
document.getElementById("changePasswordForm").addEventListener("submit",e=>{
  e.preventDefault();
  const form=e.currentTarget,data=new FormData(form);
  const oldPassword=String(data.get("oldPassword"));
  const newPassword=String(data.get("newPassword"));
  const confirmPassword=String(data.get("confirmPassword"));
  const message=document.getElementById("changePasswordMessage");
  if(newPassword!==confirmPassword){
    message.textContent="كلمتا المرور الجديدتان غير متطابقتين.";
    form.elements.confirmPassword.focus();
    return;
  }
  if(oldPassword===newPassword){
    message.textContent="اختر كلمة مرور مختلفة عن الحالية.";
    form.elements.newPassword.focus();
    return;
  }
  message.textContent="";
  void (async()=>{
    try{
      await apiFetch("/api/password/change",{method:"POST",body:JSON.stringify({
        oldPassword,newPassword
      })});
      form.reset();message.textContent="";document.getElementById("changePasswordDialog").close();
      showToast("تم تغيير كلمة المرور بنجاح");
    }catch(error){message.textContent=error.message;showToast(error.message)}
  })();
});

async function boot(){
  hydrateIcons();
  if("serviceWorker" in navigator){
    navigator.serviceWorker.register("./sw.js").catch(error=>console.warn("تعذر تسجيل Service Worker",error));
  }
  document.getElementById("loginScreen").hidden=false;
  try{
    const {user}=await apiFetch("/api/session");
    if(user){state.serverReady=true;await startApp(user)}
    else{
      const cachedUser=loadCachedUser();
      if(cachedUser)await startApp(cachedUser,{offline:true});
      else setConnectionStatus();
    }
  }catch(error){
    const cachedUser=loadCachedUser();
    if(cachedUser)await startApp(cachedUser,{offline:true});
    else setAuthMessage("يلزم الاتصال بالإنترنت لتسجيل الدخول أول مرة.");
  }
}

async function reconnectApp(){
  if(!navigator.onLine){setConnectionStatus();return}
  if(!state.currentUser){setConnectionStatus();return}
  try{
    const {user}=await apiFetch("/api/session");
    if(!user||user.email!==state.currentUser.email){
      state.serverReady=false;setConnectionStatus();
      showToast("اتصل الإنترنت؛ سجّل الدخول مجددًا لمزامنة التحديات.");
      return;
    }
    state.serverReady=true;state.offlineMode=false;cacheUserProfile(user);setConnectionStatus();
    await Promise.allSettled([loadPrayerTimes({quiet:true}),refreshChallenges()]);
    void syncPendingChallengeScore();
  }catch(error){
    state.serverReady=false;setConnectionStatus();
    console.warn("تعذر إعادة الاتصال بالخادم",error);
  }
}
window.addEventListener("online",()=>void reconnectApp());
window.addEventListener("offline",setConnectionStatus);
document.getElementById("connectionStatus").addEventListener("click",()=>void reconnectApp());

document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState==="visible"){
    if(navigator.onLine&&state.currentUser&&!state.serverReady)void reconnectApp();
    if(state.timerRunning)tickFocusTimer();
    if(state.notificationEnabled)schedulePrayerReminders();
  }
});
window.addEventListener("focus",()=>{
  if(state.prayerTimes?.dayKey!==cairoDateKey()&&state.currentUser)void loadPrayerTimes({quiet:true});
  if(navigator.onLine&&state.currentUser&&!state.serverReady)void reconnectApp();
});
void boot();
