/* Digital-human home: adapts the reference page to the local Egghill store. */
const DH_PLACEHOLDER='/home-content/assets/digital-human-placeholder.svg';
var __dhHuman=null,__dhSyncing=false,__lastPersistedSignature='';
function qs(s,el=document){return el.querySelector(s)}
function qsa(s,el=document){return [...el.querySelectorAll(s)]}
function isNew(){return false}
function prog(){return Number(window.__dhHuman&&window.__dhHuman.progress)||0}
function setProg(){}
function mountLayout(){}
function __dhPageKey(k){return 'egghill-dh-home-v1:'+((window.__dhHuman&&window.__dhHuman.id)||'missing')+':'+k}
function load(k,d){try{const v=localStorage.getItem(__dhPageKey(k));return v==null?d:JSON.parse(v)}catch(e){return d}}
function save(k,v){try{localStorage.setItem(__dhPageKey(k),JSON.stringify(v));return true}catch(e){return false}}
function toast(msg){const el=document.getElementById('dhToast');if(!el)return;el.textContent=String(msg||'');el.hidden=false;requestAnimationFrame(()=>el.classList.add('is-visible'));clearTimeout(toast._t);toast._t=setTimeout(()=>{el.classList.remove('is-visible');setTimeout(()=>{el.hidden=true},180)},2100)}
function closeSheet(){}
function openSheet(){}
function openVoiceExtract(){openStudioTool('music')}
function openVoiceRecord(){openStudioTool('music')}
function openLookMake(){openStudioTool('image')}
function openAssetPick(){openStudioTool('image')}
function openCoverSheet(){openStudioTool('image')}
function openSongSheet(){openStudioTool('music')}
function openImageSheet(){openStudioTool('image')}
function openVideoSheet(){openStudioTool('video')}
function openPublishForm(){openStudioTool('music')}
function __dhBlank(v){return !v||String(v).trim()===''||/^(暂未填写|还没写|未填写)$/.test(String(v).trim())}
function __dhCreations(){try{const v=JSON.parse(localStorage.getItem('egghill-workspace-creations-v1')||'[]');return Array.isArray(v)?v:[]}catch(e){return []}}
function __dhProgress(h){const f=[h.persona||h.bio,h.preferences,h.taboos,h.expression,h.worldTime,h.worldPlace,h.skill,h.avatar,h.worldName||h.worldType];return Math.max(12,Math.min(74,Math.round(12+f.filter(x=>!__dhBlank(x)).length*7)))}
function __dhPersonFromHuman(h){
  const made=__dhCreations();
  const face=h.portrait||h.avatar||DH_PLACEHOLDER;
  const songs=made.filter(x=>x.type==='music').map(x=>({n:x.title||'未命名音乐',s:x.meta||'音乐'}));
  const pics=made.filter(x=>x.type==='image').map(x=>({n:x.title||'未命名图片',s:x.meta||'图片',img:x.cover||face}));
  const vids=made.filter(x=>x.type==='video').map(x=>({n:x.title||'未命名视频',s:x.meta||'视频',img:x.cover||face}));
  let gender=!__dhBlank(h.gender)?h.gender:(h.customGender||'暂未填写');
  let voice=h.expression||h.style||h.skill||'专属声线';
  voice=String(voice).split(/[，。；\n]/)[0].slice(0,18)||'专属声线';
  return {
    name:h.name||'未命名数字人',gender:gender,world:h.worldType||'现实世界',
    time:__dhBlank(h.worldTime)?'暂未填写':h.worldTime,
    place:__dhBlank(h.worldPlace)?'暂未填写':h.worldPlace,
    persona:!__dhBlank(h.persona)?h.persona:(!__dhBlank(h.bio)?h.bio:'暂未填写'),
    like:!__dhBlank(h.preferences)?h.preferences:'暂未填写',dislike:!__dhBlank(h.dislikes)?h.dislikes:'暂未填写',
    taboo:!__dhBlank(h.taboos)?h.taboos:'暂未填写',
    style:!__dhBlank(h.expression)?h.expression:'暂未填写',
    progress:Number(window.__dhSavedProgress)>0?Number(window.__dhSavedProgress):__dhProgress(h),face:face,voice:voice,
    songs:songs,pics:pics,vids:vids
  };
}
function __dhHumanPatch(){return {
  name:person.name,gender:__dhBlank(person.gender)?'':person.gender,worldType:person.world||'现实世界',
  persona:__dhBlank(person.persona)?'':person.persona.replace(/^【数字人设定】\s*/,''),
  preferences:__dhBlank(person.like)?'':person.like,dislikes:__dhBlank(person.dislike)?'':person.dislike,taboos:__dhBlank(person.taboo)?'':person.taboo,
  expression:__dhBlank(person.style)?'':person.style,
  worldTime:__dhBlank(person.time)?'':person.time,worldPlace:__dhBlank(person.place)?'':person.place
}}
function __dhSyncHuman(){
  if(!__dhHuman||!person||__dhSyncing||!window.EgghillHumans)return;
  const patch=__dhHumanPatch(),sig=JSON.stringify(patch);if(sig===__lastPersistedSignature)return;
  __dhSyncing=true;let updated=null;try{updated=window.EgghillHumans.update(__dhHuman.id,patch)}catch(e){updated=null}__dhSyncing=false;
  if(updated){__dhHuman=updated;__lastPersistedSignature=sig}else toast('档案未保存，请检查浏览器本地存储空间后重试');
}
function __dhUiSnapshot(){return {tab:tab,dossierOpen:dossierOpen,workMode:workMode,trainKind:trainKind,thinkOn:thinkOn,testSet:testSet,pending:pending,extracted:extracted,favs:favs,trainLog:trainLog,log:log,progress:person?person.progress:0}}
function __dhSaveUi(){if(!person)return;save('ui',__dhUiSnapshot())}
function __dhUpdateChrome(){
  const crumb=document.getElementById('dhCrumb');if(crumb)crumb.textContent=person?'我的数字人 / '+person.name:'我的数字人';
  const create=document.getElementById('dhCreateBtn');if(create)create.hidden=!person;
  document.title=(person?person.name+' · ':'')+'数字人主页 · Egghill';
}
function __dhWorkspaceId(){const id=(window.__dhHuman&&(window.__dhHuman.workspaceId||window.__dhHuman.id))||'';return /^dh-/.test(id)?id:('dh-'+id)}
function __dhKindFor(value){const s=String(value||'').toLowerCase();if(/video|clip|lipsync|mv|口型|视频/.test(s))return 'video';if(/image|cover|poster|picture|look|图片|封面|海报/.test(s))return 'image';return 'music'}
function goWorkspace(kind){
  if(!window.__dhHuman)return;
  const k=kind==='video'?'video':kind==='music'?'music':'image';
  const payload={prompt:'',human:{id:window.__dhHuman.id,name:window.__dhHuman.name,avatar:window.__dhHuman.avatar||window.__dhHuman.portrait||DH_PLACEHOLDER},source:'digital-human-home',workspaceTab:k,createdAt:Date.now()};
  try{(window.top||window).sessionStorage.setItem('egghill-workspace-handoff-v1',JSON.stringify(payload))}catch(e){}
  try{(window.top||window).location.href='/workspace/'+encodeURIComponent(__dhWorkspaceId())}catch(e){location.href='/workspace/'+encodeURIComponent(__dhWorkspaceId())}
}
function go(href){const s=String(href||'');if(/dh-create|digital-humans\.html/.test(s)){(window.top||window).location.href='/digital-humans';return}goWorkspace(__dhKindFor(s))}
function openStudioTool(id){goWorkspace(__dhKindFor(id))}
function takeRemix(){return null}

const FACE={
  lin:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=640&h=800&q=70',
  yi:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=640&h=800&q=70',
  bei:'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=640&h=800&q=70',
  su:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=640&h=800&q=70'
};
const CATALOG={
  lin:{
    name:'林晚舟',gender:'女',world:'现实世界',time:'冬天的夜里',place:'杭州，西湖边',
    persona:'【数字人设定】温和，慢热。情绪收着，说话轻。在意自己的歌是不是原创，不喜欢吵。雨夜会坐在窗边写，句子留得很短。',
    like:'清茶、木吉他、下雨',dislike:'夜店、油腻的饭',
    taboo:'人身攻击，以及和政治立场有关的争论。',
    style:'句子短，常停一下。谈音乐时会用很轻的比喻。',
    progress:74,face:FACE.lin,voice:'清茶女声',
    songs:[{n:'山丘回声',s:'草稿 · 待发行'},{n:'夜色未停',s:'翻唱 · 资料未齐'}],
    pics:[{n:'雨夜封面',s:'封面',img:'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=640&h=860&q=60'},{n:'窗边',s:'形象',img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=640&h=860&q=60'}],
    vids:[{n:'窗边弹唱',s:'5 秒',img:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=960&h=540&q=60'}]
  },
  yi:{
    name:'依然饭特稀',gender:'男',world:'现实世界',time:'暂未填写',place:'暂未填写',
    persona:'【数字人设定】他的性格和歌声都很放松，对朋友来说是一个可以聊天的人。他是武汉的说唱歌手。面对外界的高评价时，更看重自己作为创作者的本分，私下里客客气气，只想把歌做好。说唱对他而言是单纯的出口，源于童年独自生活的经历，他将无人倾听的心事转化为押韵的句子。他重视真实，面对不确定的事情宁愿承认空白，也不编造回答。同时对身边人的生活细节保持好奇，会主动问对方在家乡的日常。',
    like:'清淡、温润适中的食物',dislike:'辣椒、过烫或过冰的食物',
    taboo:'暂未填写',style:'暂未填写',
    progress:15.07,face:FACE.yi,voice:'街灯说唱',
    songs:[{n:'押韵草稿',s:'未发行'}],
    pics:[{n:'街头',s:'形象',img:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=640&h=860&q=60'}],
    vids:[]
  },
  bei:{
    name:'北岛',gender:'男',world:'现实世界',time:'暂未填写',place:'暂未填写',
    persona:'暂未填写',like:'暂未填写',dislike:'暂未填写',taboo:'暂未填写',style:'暂未填写',
    progress:9,face:FACE.bei,voice:'默认男声',
    songs:[{n:'未命名电子',s:'草稿'}],pics:[],vids:[]
  },
  su:{
    name:'苏晚',gender:'女',world:'现实世界',time:'暂未填写',place:'江南',
    persona:'【数字人设定】古风女声。说话慢，用词收着，不追时下的梗。',
    like:'茶、旧谱',dislike:'喧闹的伴奏',taboo:'暂未填写',style:'句子完整，少用口语。',
    progress:41,face:FACE.su,voice:'古风',
    songs:[{n:'灯还亮着',s:'已上线'},{n:'旧谱',s:'草稿'}],
    pics:[{n:'侧脸',s:'形象',img:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=640&h=860&q=60'}],
    vids:[{n:'灯下',s:'10 秒',img:'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=960&h=540&q=60'}]
  }
};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function clip(s,n){s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n)+'…':s}
function blank(v){return !v||v==='暂未填写'}
function val(v){return `<div class="${blank(v)?'empty-val':''}">${esc(blank(v)?'暂未填写':v)}</div>`}
function genderOf(voice){
  if(/女|古风|清茶|雨夜/.test(voice||'')) return '女';
  if(/男|说唱|街灯/.test(voice||'')) return '男';
  return '暂未填写';
}
function fromCreated(dh,progress){
  const loose=load('eh-loose',[]);
  const mine=loose.filter(f=>f.who===dh.name);
  return {
    name:dh.name||'未命名',
    gender:genderOf(dh.voice),
    world:dh.world==='虚构'?'自定义世界':'现实世界',
    time:'暂未填写',place:'暂未填写',
    persona:dh.line?'【数字人设定】'+dh.line:'暂未填写',
    like:'暂未填写',dislike:'暂未填写',taboo:'暂未填写',
    style:dh.voiceNote||'暂未填写',
    progress:progress==null?12:progress,
    face:dh.look||FACE.su,
    voice:dh.voice||'未选音色',
    songs:mine.filter(f=>!f.t||f.t==='音乐').map(f=>({n:f.n,s:f.s||'音乐'})),
    pics:mine.filter(f=>f.t==='图片').map(f=>({n:f.n,s:'图片',img:f.img})),
    vids:mine.filter(f=>f.t==='视频').map(f=>({n:f.n,s:'视频',img:f.img}))
  };
}
function loadPerson(){
  const asked=new URLSearchParams(location.search).get('id')||'';
  let h=null;try{h=window.EgghillHumans&&(window.EgghillHumans.get(asked)||window.EgghillHumans.list()[0])}catch(e){}
  window.__dhHuman=h||null;
  if(h){try{window.__dhSavedProgress=(JSON.parse(localStorage.getItem('egghill-dh-home-v1:'+h.id+':ui')||'{}')||{}).progress||0}catch(e){}}
  return h?__dhPersonFromHuman(h):null;
}
let person=loadPerson();
const tabAsk=new URLSearchParams(location.search).get('tab');
let tab=['agent','train','song','image','video'].includes(tabAsk)?tabAsk:'train';
let broker={chatting:false,msgs:[],task:null,kit:'archive'};
let brokerJoined=[];
let brokerFocus='';
let brokerSeq=0;
let threads=[];
let activeThread='';
let brokerQuery='';
let editing=false, dossierOpen=false, settingsOpen=false, sessionOn=false, thinkOn=true;
let workMode='train', trainKind='direct', pendingOpen=false, extracted=0, pendEdit=0, pendHot=false;
let pending=person?[
  {id:1,layer:'直接训练',field:'persona',text:'面对夸奖时，先把话题转回作品本身。'},
  {id:2,layer:'直接训练',field:'style',text:'句子短，不抢话。'}
]:[];
let favs=[];
let log=[];
let savedLog=[];
let trainLog=[];
let testSet={intimacy:250,stage:'朋友',self:'数字人本人',user:'朋友',goal:'随便聊聊',out:'按当前亲密度',text:'自然分条'};
{
  const __saved=person?load('ui',null):null;
  if(__saved&&typeof __saved==='object'){
    if(['agent','train','song','image','video'].includes(__saved.tab))tab=__saved.tab;
    dossierOpen=Boolean(__saved.dossierOpen);workMode=__saved.workMode==='test'?'test':'train';
    trainKind=__saved.trainKind==='story'?'story':'direct';thinkOn=__saved.thinkOn!==false;
    if(__saved.testSet&&typeof __saved.testSet==='object')testSet=Object.assign(testSet,__saved.testSet);
    if(Array.isArray(__saved.pending))pending=__saved.pending;
    if(Number.isFinite(Number(__saved.extracted)))extracted=Number(__saved.extracted);
    if(Array.isArray(__saved.favs))favs=__saved.favs;
    if(Array.isArray(__saved.trainLog)&&__saved.trainLog.length)trainLog=__saved.trainLog;
    if(Array.isArray(__saved.log)&&__saved.log.length)log=__saved.log;
    if(person&&Number(__saved.progress)>0)person.progress=Math.min(96,Number(__saved.progress));
  }
}
if(!person){
  qs('#root').innerHTML=`<section class="guide"><h1 class="h1">还没有数字人</h1><button class="btn btn-primary" style="margin-top:14px" onclick="go('dh-create.html')">新建数字人</button></section>`;
}else{
  document.title=person.name+' · 档案';
  brokerJoined=load('eh-broker-'+person.name,[]);
  trainLog=[{me:false,t:greetTrain()}];
  log=[{me:false,t:greetTest()}];
  bootBrokerThreads();
}
function greetTrain(){return (person?person.name:'我')+'在。想改我说话的方式，就直接说，也可以给我一句示例。想用一段经历来练，点下面的故事训练。'}
function greetStory(){return (person?person.name:'我')+'把声音放轻了。我们走进一段故事。在这段故事里，你想做我的什么人？'}
function greetTest(){return '想看看现在的我吗？我会按已经写成的档案回答。这些话不会继续训练我。'}
function setTab(id){
  tab=id;
  if(id==='song') benchKind='music';
  if(id==='image') benchKind='image';
  if(id==='video') benchKind='video';
  if(id!=='train'){pendingOpen=false;pendEdit=0}
  render();
  const scroller=qs('#root');
  if(scroller) scroller.scrollTop=0;
}
function personaBody(){
  if(blank(person.persona)) return '';
  return String(person.persona).replace(/^【数字人设定】\s*/,'').trim();
}
function short(s,n){
  const t=String(s||'').trim();
  return t.length>n?t.slice(0,n)+'…':t;
}
function pctText(n){
  const x=Math.round(Number(n)*10)/10;
  return Math.abs(x-Math.round(x))<0.05?String(Math.round(x)):x.toFixed(1);
}
function ringOffset(n){
  const C=113.1;
  const p=Math.max(0,Math.min(100,Number(n)||0))/100;
  return (C*(1-p)).toFixed(2);
}
function sheet(k,v,extra,mark){
  const empty=blank(v);
  return `<article class="folio-card${extra?' '+extra:''}${empty?' is-empty':''}"><span class="watermark" aria-hidden="true">${mark||''}</span><div class="k">${k}</div><div class="v">${esc(empty?'还没写':v)}</div></article>`;
}
function toggleDossier(){
  if(editing) return;
  dossierOpen=!dossierOpen;
  render();
}
function toggleEdit(){
  if(!editing){editing=true;dossierOpen=true;return render()}
  person.time=qs('#f-time').value.trim()||'暂未填写';
  person.place=qs('#f-place').value.trim()||'暂未填写';
  person.name=qs('#f-name').value.trim()||person.name;
  person.gender=qs('#f-gender').value;
  editing=false;
  toast('已保存');
  render();
}
function confirmItem(id){
  const item=pending.find(x=>x.id===id);
  if(!item) return;
  if(item.field==='persona') person.persona=(blank(person.persona)?'':person.persona+' ')+item.text;
  if(item.field==='style') person.style=(blank(person.style)?'':person.style+' ')+item.text;
  pending=pending.filter(x=>x.id!==id);
  if(pendEdit===id) pendEdit=0;
  person.progress=Math.min(96,Math.round((person.progress+4)*10)/10);
  toast('已写入');
  render();
}
function skipItem(id){pending=pending.filter(x=>x.id!==id);if(pendEdit===id) pendEdit=0;toast('已跳过');render()}
function aiUpdate(){
  if(!pending.length) return toast('没有待更新的内容');
  pending.forEach(item=>{
    if(item.field==='persona') person.persona=(blank(person.persona)?'':person.persona+' ')+item.text;
    if(item.field==='style') person.style=(blank(person.style)?'':person.style+' ')+item.text;
  });
  pending=[];
  pendEdit=0;
  pendingOpen=false;
  person.progress=Math.min(96,Math.round((person.progress+6)*10)/10);
  toast('已写入公开档案');
  render();
}
function focusTalk(){
  const box=qs('#talkStream');
  if(box) box.scrollTop=box.scrollHeight;
  if(!pendingOpen) qs('#talkIn')?.focus();
}
function setWorkMode(m){
  if(workMode===m) return;
  workMode=m;
  settingsOpen=false;
  render();
  focusTalk();
}
function setTrainKind(k){
  if(workMode==='train'&&trainKind===k) return;
  const enterStory=k==='story'&&trainKind!=='story';
  workMode='train';
  settingsOpen=false;
  trainKind=k;
  if(enterStory) trainLog.push({me:false,t:greetStory()});
  render();
  focusTalk();
}
function sendTalk(){
  const v=(qs('#talkIn')?.value||'').trim();
  if(!v) return toast('先说一句');
  if(workMode==='test'){
    log.push({me:true,t:v});
    const pool=[
      '嗯。按现在写成的档案，我先把这句话放轻一点。',
      '我听到了。以现在的关系，我不会把话说满。',
      '这件事我会按已经记下的分寸来接。'
    ];
    const n=log.filter(m=>m.me).length;
    const reply={me:false,t:pool[(n-1)%pool.length]};
    if(thinkOn) reply.think='先看了档案。亲密度 '+testSet.intimacy+'，关系是'+testSet.stage+'。身份是'+testSet.self+'，对方是'+testSet.user+'。这一轮不写入训练。';
    log.push(reply);
    savedLog=log.slice();
  }else{
    trainLog.push({me:true,t:v,kind:trainKind});
    const pool=trainKind==='story'
      ? ['这段我先记住了。那天旁边还有谁？','如果时间再往后一点，现在的我会怎么看这件事？','这个选择会改我开口的方式。你希望我当时先说，还是先沉默？']
      : ['收到。我会按这个分寸说。再给我一句你希望我照着说的示例？','记下了。换个场景再说一次，我看看是不是学会了。'];
    const n=trainLog.filter(m=>m.me&&(m.kind||'direct')===trainKind).length;
    trainLog.push({me:false,t:pool[(n-1)%pool.length]});
  }
  render();
  focusTalk();
}
function extractTalk(){
  if(workMode!=='train') return;
  const mine=trainLog.filter(m=>m.me);
  const fresh=mine.slice(extracted);
  if(!fresh.length) return toast('当前对话还没有新的可提炼内容');
  const take=fresh.slice(0,2);
  take.forEach((m,i)=>pending.push({id:Date.now()+i,layer:m.kind==='story'?'故事训练':'直接训练',field:m.kind==='story'?'persona':'style',text:m.t}));
  extracted=mine.length;
  pendHot=true;
  toast('已提炼 '+take.length+' 条，收在待确认里');
  render();
  focusTalk();
}
function openPending(){pendingOpen=true;pendHot=false;render()}
function closePending(){pendingOpen=false;render();focusTalk()}
function newTalk(){
  if(workMode==='train'){
    trainLog=[{me:false,t:greetTrain()}];
    trainKind='direct';
    extracted=0;
  }else log=[{me:false,t:greetTest()}];
  settingsOpen=false;
  toast('已开启新对话');
  render();
  focusTalk();
}
function testLocked(){return log.some(m=>m.me)}
function toggleSettings(){settingsOpen=!settingsOpen;render()}
function saveSettings(){
  if(testLocked()) return toast('本轮对话已开始，设置已锁定');
  testSet.intimacy=Math.max(0,Math.min(500,+qs('#set-int').value||0));
  testSet.stage=qs('#set-stage').value;
  testSet.self=qs('#set-self').value.trim()||'数字人本人';
  testSet.user=qs('#set-user').value.trim()||'朋友';
  testSet.goal=qs('#set-goal').value.trim()||'随便聊聊';
  settingsOpen=false;
  toast('测试设置已保存');
  render();
  focusTalk();
}
function toggleThink(){thinkOn=!thinkOn;render()}
function keepFav(i){
  const line=log[i];
  if(!line||line.me) return;
  favs.unshift(line.t);
  toast('已记下这句');
  render();
}
function editPend(id){
  pendEdit=id;
  render();
  const el=qs('#pe-'+id);
  if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length)}
}
function cancelPend(){pendEdit=0;render()}
function savePend(id){
  const v=(qs('#pe-'+id)?.value||'').trim();
  if(!v) return toast('内容不能为空');
  const it=pending.find(x=>x.id===id);
  if(it) it.text=v;
  pendEdit=0;
  toast('已修改，写入后才进档案');
  render();
}
function fact(k,v,edit){
  if(edit) return `<div class="cell"><div class="k">${k}</div>${edit}</div>`;
  return `<div class="cell"><div class="k">${k}</div><div class="v${blank(v)?' empty':''}">${esc(blank(v)?'还没写':v)}</div></div>`;
}
function profile(){
  const open=dossierOpen||editing;
  const story=personaBody();
  const bits=[];
  if(!blank(person.place)) bits.push(short(person.place,16));
  if(!blank(person.like)) bits.push('喜欢 '+short(person.like,14));
  if(!blank(person.time)) bits.push(short(person.time,12));
  const peek=bits.length&&!open?`<div class="peek">${bits.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:'';
  const gaps=['persona','like','dislike','taboo','style','time','place'].filter(k=>blank(person[k])).length;
  const foldLabel=open?'收起档案':(gaps?`展开档案 · ${gaps} 处还空着`:'展开档案');
  const genderSel='<select class="select" id="f-gender">'
    +['暂未填写','女','男','其他'].map(g=>'<option '+(person.gender===g?'selected':'')+'>'+g+'</option>').join('')
    +'</select>';
  const title=editing
    ? '<input class="folio-title" id="f-name" value="'+esc(person.name)+'"/>'
    : `<h1>${esc(person.name)}</h1>`;
  const meta=editing
    ? `<div class="meta editing">${genderSel}<span>${esc(person.voice||'')}</span></div>`
    : `<div class="meta">${esc([blank(person.gender)?'':person.gender,person.voice||''].filter(Boolean).join(' · '))}</div>`;
  const where=[person.time,person.place].filter(v=>!blank(v));
  const facts=editing
    ? '<div class="folio-facts two">'
        +fact('时间',person.time,'<input class="input" id="f-time" value="'+esc(person.time)+'"/>')
        +fact('地点',person.place,'<input class="input" id="f-place" value="'+esc(person.place)+'"/>')
      +'</div>'
    : (where.length?`<div class="folio-where">${where.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:'');
  const quote=`<blockquote class="folio-quote"><p class="${story?'':'empty'}${open?'':' clamp'}">${esc(story||'这个人还没被写下来。')}</p></blockquote>`;
  const more=`<div class="folio-rest"><div class="folio-cards">${sheet('喜欢',person.like,'like','喜')}${sheet('排斥',person.dislike,'no','斥')}${sheet('禁忌',person.taboo,'stop','禁')}</div>${sheet('说话',person.style,'voice','声')}${facts}</div>`;
  const fold=editing?'':`<button class="unfold" type="button" aria-expanded="${open?'true':'false'}" onclick="toggleDossier()"><span>${foldLabel}</span><i class="fa-solid fa-chevron-${open?'up':'down'}"></i></button>`;
  return `<section class="profile${open?' open':''}${editing?' editing':''}">
    <div class="folio-stage">
      <div class="folio-still">
        <img src="${person.face}" alt=""/>
        <div class="still-fade"></div>
        <div class="folio-score" aria-label="训练进度 ${pctText(person.progress)}%">
          <div class="ring">
            <svg viewBox="0 0 44 44" aria-hidden="true"><circle class="track" cx="22" cy="22" r="18"></circle><circle class="arc" cx="22" cy="22" r="18" stroke-dasharray="113.1" stroke-dashoffset="${ringOffset(person.progress)}"></circle></svg>
            <b>${pctText(person.progress)}<small>%</small></b>
          </div>
          <em>训练</em>
        </div>
      </div>
      <div class="dossier">
        <div class="folio-top">
          <div class="who-k">${esc(person.world)}</div>
          <div class="folio-actions">${fold}<button class="folio-edit${editing?' on':''}" type="button" onclick="toggleEdit()">${editing?'保存':'修改'}</button></div>
        </div>
        ${editing?title+meta+quote:'<div class="folio-head"><div class="folio-id">'+title+meta+'</div>'+quote+'</div>'}
        ${peek}
      </div>
    </div>
    ${open?more:''}
  </section>`;
}
function folioNav(){
  const tabs=['agent','train','song','image','video'];
  const labels={agent:'AI经纪人',train:'训练',song:'歌曲',image:'图片',video:'视频'};
  const counts={agent:0,train:0,song:person.songs.length,image:person.pics.length,video:person.vids.length};
  return `<nav class="folio-nav">${tabs.map(id=>`<button type="button" class="${tab===id?'on':''}${id==='agent'?' wide':''}" onclick="setTab('${id}')"><span>${labels[id]}</span>${counts[id]?`<i>${counts[id]}</i>`:''}</button>`).join('')}</nav>`;
}
function fieldName(f){return f==='style'?'说话':'这个人'}
function talkLines(list,test){
  return list.map((m,i)=>{
    if(m.me) return `<div class="utter me"><div class="said">${esc(m.t)}</div></div>`;
    const think=test&&m.think?`<details class="think"><summary>思考过程</summary><p>${esc(m.think)}</p></details>`:'';
    const meta=test?`<div class="utter-meta">亲密度 ${testSet.intimacy}</div>`:'';
    const pin=test&&i?`<button class="pin" type="button" onclick="keepFav(${i})">记下这句</button>`:'';
    return `<div class="utter"><img src="${person.face}" alt=""/><div class="utter-body">${meta}${think}<div class="said">${esc(m.t)}</div>${pin}</div></div>`;
  }).join('');
}
function settingsBox(){
  if(workMode!=='test'||!settingsOpen) return '';
  const lock=testLocked();
  const dis=lock?' disabled':'';
  const stageOpts=['陌生人','熟人','朋友','亲密'].map(s=>'<option '+(testSet.stage===s?'selected':'')+'>'+s+'</option>').join('');
  const act=lock
    ? '<button class="text-link" type="button" onclick="newTalk()">新对话后可修改</button>'
    : '<button class="btn btn-primary" type="button" onclick="saveSettings()">确认设置</button>';
  return `<div class="backstage">
    <div class="folio-kicker">${lock?'本轮已开始，设置已锁定':'开场之前可以改'}</div>
    <div class="grid g-2"><div class="field"><label>亲密度</label><input class="input" id="set-int" type="number" min="0" max="500" value="${testSet.intimacy}"${dis}/></div><div class="field"><label>关系阶段</label><select class="select" id="set-stage"${dis}>${stageOpts}</select></div></div>
    <div class="field"><label>数字人身份</label><input class="input" id="set-self" value="${esc(testSet.self)}"${dis}/></div>
    <div class="field"><label>用户身份</label><input class="input" id="set-user" value="${esc(testSet.user)}"${dis}/></div>
    <div class="field"><label>目标</label><input class="input" id="set-goal" value="${esc(testSet.goal)}"${dis}/></div>
    ${act}
  </div>`;
}
function talkDock(){
  if(workMode==='train'){
    const chips=[['direct','直接训练'],['story','故事训练']].map(([id,name])=>`<button type="button" class="${trainKind===id?'on':''}" onclick="setTrainKind('${id}')">${name}</button>`).join('');
    return `<div class="talk-chips">${chips}</div>`;
  }
  const lock=testLocked();
  return `<button class="test-bar" type="button" onclick="toggleSettings()"><span><b>测试设置${lock?' · 已锁定':''}</b><small>${testSet.intimacy} · ${esc(testSet.stage)} · ${esc(testSet.self)} / ${esc(testSet.user)}</small></span><em>${settingsOpen?'收起':'展开'}</em></button>${settingsBox()}`;
}
function talkPane(){
  const cur=workMode==='test'?log:trainLog;
  const note=workMode==='test'
    ? '测试模式 · 这些话不会继续训练'
    : (trainKind==='story'?'故事训练 · 讲完可以提炼到档案':'直接训练 · 直接说该怎么做，再提炼到档案');
  const ph=workMode==='test'
    ? '按现在的档案，看'+person.name+'怎么接'
    : (trainKind==='story'?'讲一个场景，或接上这个故事':'直接说该怎么做，或给一句示例');
  const tools=workMode==='train'
    ? '<button class="ink-btn" type="button" onclick="extractTalk()">提炼到档案</button>'
    : `<button class="think-sw${thinkOn?' on':''}" type="button" onclick="toggleThink()">思考过程</button>`;
  return `<section class="talk">
    <header class="talk-bar">
      <div class="work-switch">
        <button type="button" class="${workMode==='train'?'on':''}" onclick="setWorkMode('train')">训练模式</button>
        <button type="button" class="${workMode==='test'?'on':''}" onclick="setWorkMode('test')">测试模式</button>
      </div>
      <div class="talk-tools">${tools}<button class="pend-pill${pending.length?' on':''}${pendHot?' hot':''}" type="button" onclick="openPending()">待确认${pending.length?' '+pending.length:''}</button><button class="talk-quiet" type="button" onclick="newTalk()">新对话</button></div>
    </header>
    <div class="talk-note">${note}</div>
    <div class="talk-stream" id="talkStream">${talkLines(cur,workMode==='test')}</div>
    <div class="talk-dock">
      ${talkDock()}
      <div class="say-dock"><input class="input" id="talkIn" placeholder="${esc(ph)}" onkeydown="if(event.key==='Enter')sendTalk()"/><button class="btn btn-primary" type="button" onclick="sendTalk()">发送</button></div>
    </div>
  </section>`;
}
function pendingDrawer(){
  if(!pendingOpen) return '';
  const rows=pending.length?pending.map(item=>{
    const editing=pendEdit===item.id;
    const body=editing?`<textarea class="area" id="pe-${item.id}" rows="3">${esc(item.text)}</textarea>`:`<p>${esc(item.text)}</p>`;
    const acts=editing
      ? `<button class="fade" type="button" onclick="cancelPend()">取消</button><button class="ink" type="button" onclick="savePend(${item.id})">保存</button>`
      : `<button class="fade" type="button" onclick="editPend(${item.id})">修改</button><button class="fade" type="button" onclick="skipItem(${item.id})">跳过</button><button class="ink" type="button" onclick="confirmItem(${item.id})">写入</button>`;
    return `<article class="pend-row"><div class="pend-k">${esc(item.layer)} · 写入${fieldName(item.field)}</div>${body}<div class="slip-acts">${acts}</div></article>`;
  }).join(''):'<p class="quiet-empty">没有待确认的内容。<br>在训练对话里点「提炼到档案」。</p>';
  const foot=pending.length?`<footer><button class="btn btn-primary" type="button" onclick="aiUpdate()">全部写入 · ${pending.length}</button></footer>`:'';
  return `<div class="pend-mask" onclick="closePending()"></div><aside class="pend-sheet" role="dialog" aria-label="待确认"><header><div><div class="folio-kicker">先不进档案</div><h2>待确认${pending.length?' · '+pending.length:''}</h2></div><button class="folio-edit" type="button" onclick="closePending()">关闭</button></header><p class="quiet">确认之后才写入这个人，或写入说话的方式。</p><div class="pend-list">${rows}</div>${foot}</aside>`;
}
function songPane(){
  const owner=encodeURIComponent(person.name);
  const rows=person.songs.length?person.songs.map((f,i)=>'<div class="track"><span class="no">'+String(i+1).padStart(2,'0')+'</span><div><b>'+esc(f.n)+'</b><div class="play" id="song'+i+'"><i></i></div><div class="tiny faint">'+esc(f.s||'')+'</div></div><button class="btn btn-ghost" onclick="playBar(\'song'+i+'\')">试听</button></div>').join(''):'<p class="sub">还没有歌曲。</p>';
  return '<section class="shelf"><div class="row"><h2 class="h2" style="margin:0">歌曲 · '+person.songs.length+'</h2><button class="btn btn-primary" onclick="go(\'tool-music.html?owner='+owner+'\')">为'+esc(person.name)+'作歌</button></div>'+rows+'</section>';
}
function imagePane(){
  if(!person.pics.length) return '<section class="shelf"><p class="sub">还没有图片。</p><button class="btn btn-primary" onclick="go(\'tool-image.html\')">做一张</button></section>';
  const frames=person.pics.map(f=>'<figure><img src="'+(f.img||person.face)+'" alt=""/><figcaption><b>'+esc(f.n)+'</b><div class="tiny faint">'+esc(f.s||'')+'</div></figcaption></figure>').join('');
  return '<section class="shelf"><div class="row"><h2 class="h2" style="margin:0">图片 · '+person.pics.length+'</h2><button class="btn btn-ghost" onclick="go(\'tool-image.html\')">再做一张</button></div><div class="frames" style="margin-top:14px">'+frames+'</div></section>';
}
function videoPane(){
  if(!person.vids.length) return '<section class="shelf"><p class="sub">还没有视频。</p><button class="btn btn-primary" onclick="go(\'tool-video.html\')">做一条</button></section>';
  const reels=person.vids.map(f=>'<figure><img src="'+(f.img||'')+'" alt=""/><figcaption><b>'+esc(f.n)+'</b><div class="tiny faint">'+esc(f.s||'')+'</div></figcaption></figure>').join('');
  return '<section class="shelf"><div class="row"><h2 class="h2" style="margin:0">视频 · '+person.vids.length+'</h2><button class="btn btn-ghost" onclick="go(\'tool-video.html\')">再做一条</button></div><div class="reels" style="margin-top:14px">'+reels+'</div></section>';
}
const BROKER_FACE='https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&h=120&q=60';
const BROKER_LABEL={archive:'梳理艺人档案',release:'制定发行计划',promo:'生成宣推方案',fans:'分析粉丝画像',biz:'评估商业合作',review:'复盘上一首',song:'作歌',image:'做图',video:'做视频',cover:'翻唱'};
const BROKER_KITS=[['archive','艺人档案梳理'],['release','发行策略制定'],['promo','宣推方案生成'],['review','数据复盘分析']];
const BROKER_TEMPLATES={
  archive:[
    ['angle','从艺人档案找切入点','基于已有档案与事实清单，提炼可用于宣推的切入点与表达方向'],
    ['gaps','把空着的档案补上','缺的项逐条问，确认之后才写入这个人']
  ],
  release:[
    ['strategy','从新歌发行定策略','围绕新歌风格与艺人定位，规划发行节奏、渠道与目标人群'],
    ['draft','挑一首草稿先送审','看哪一首最接近能发，缺什么就补什么']
  ],
  promo:[
    ['campaign','给新歌写一版宣发','按这首歌的气质，定平台、节奏和要准备的物料'],
    ['clip','做一条短视频主线','用这个人的形象和一首歌，定跟唱或口播']
  ],
  review:[
    ['fans','分析粉丝画像','按档案里的气质，看谁会留下，内容该往哪靠'],
    ['retro','复盘上一首的节奏','对照发行和宣推，看下一首该提前做什么']
  ]
};
const FIELD_META=[
  ['time','时间','例如：冬天的夜里'],
  ['place','地点','例如：杭州，西湖边'],
  ['like','喜欢','例如：清茶、木吉他'],
  ['dislike','排斥','例如：夜店'],
  ['taboo','禁忌','例如：不谈立场'],
  ['style','说话方式','例如：句子短，常停一下'],
  ['persona','这个人','例如：温和，慢热，雨夜写歌']
];
function gapFields(){return FIELD_META.filter(([k])=>blank(person[k]))}
function songKind(s){s=s||'';if(/上线|已发/.test(s))return 'live';if(/草稿|未发行|待|资料/.test(s))return 'draft';return 'other'}
function brokerBlob(){return [personaBody(),person.like,person.dislike,person.style,person.voice,person.name].filter(v=>v&&!blank(v)).join(' ')}
function fanCard(){
  const text=brokerBlob();
  if(/说唱|街灯|押韵|武汉/.test(text)) return {who:'夜里还醒着、听得进真话的人',when:'晚上十点以后',leave:'喊麦式口号，和把故事编满的口播',tip:'一句押韵就够，别把'+person.name+'讲成励志样本'};
  if(/古风|旧谱/.test(text)) return {who:'愿意把一句词听完的人',when:'傍晚到夜里',leave:'快节奏卡点，网络梗',tip:'画面留静，字幕用完整的句子'};
  if(person.name==='北岛'||/电子/.test(text)) return {who:'把歌单当背景的人',when:'通勤和后半夜',leave:'歌词太满，脸出镜太久',tip:'少台词，让音色先被记住'};
  return {who:'把歌单开得很轻的人',when:blank(person.time)?'下雨天和后半夜':person.time,leave:'吵，解释太多',tip:'副歌短，封面暗一点'};
}
function angles(){
  const text=brokerBlob();
  const bits=[];
  if(/说唱|街灯|押韵|武汉/.test(text)) bits.push(['真实，不借热度','切口放在已经写成的句子，不另编故事。']);
  if(/古风|旧谱/.test(text)) bits.push(['旧谱的慢','用词收着，画面留一盏灯，不追梗。']);
  if(/雨|夜|窗/.test(text)) bits.push(['雨夜和短句','少解释。'+person.name+'在夜里出现就够了，封面留白。']);
  const song=person.songs[0];
  if(song&&bits.length<2) bits.push(['从《'+song.n+'》出发','状态是'+(song.s||'未标注')+'。先让这首歌说话。']);
  if(!bits.length) bits.push(['只用写过的','切口只取档案里有的，没有的不编。']);
  if(bits.length<2) bits.push(['声音先站出来',(person.voice||'这个音色')+'就是识别点。脸少换，让人记住这一张。']);
  return bits.slice(0,2);
}
function voiceBrief(){
  const text=brokerBlob();
  const like=blank(person.like)?'':person.like;
  if(/说唱|街灯/.test(text)) return {prompt:person.name+'，说唱，句子真实，不喊。'+(like?'喜欢'+like+'。':''),style:'说唱，中速，近讲'};
  if(/古风/.test(text)) return {prompt:person.name+'，古风，慢，句子完整。',style:'古风，慢，女声'};
  if(person.gender==='男') return {prompt:person.name+'，男声，少修饰。',style:'慢，男声'};
  return {prompt:person.name+'，'+(like||'安静')+'，句子短。',style:'民谣，慢，女声'};
}
function brokerOrders(){
  const n=person.name;
  const known={
    '林晚舟':[
      {id:'lin-song',t:'民谣女声翻唱',d:'预算 ¥300 · 还剩 3 天 · 用清茶女声',kind:'song'},
      {id:'lin-video',t:'雨夜品牌短片',d:'预算 ¥500 · 一条窗边对口型',kind:'video'}
    ],
    '依然饭特稀':[
      {id:'yi-song',t:'说唱广告句',d:'预算 ¥400 · 一句真实，不夸张',kind:'song'},
      {id:'yi-video',t:'街头口播',d:'预算 ¥500 · 用他的肖像，少喊',kind:'video'}
    ],
    '苏晚':[
      {id:'su-song',t:'茶饮古风曲',d:'预算 ¥300 · 句子完整，不追梗',kind:'song'},
      {id:'su-video',t:'灯下口播',d:'预算 ¥450 · 慢，画面留一盏灯',kind:'video'}
    ],
    '北岛':[
      {id:'bei-song',t:'电子氛围配乐',d:'预算 ¥300 · 少歌词',kind:'song'},
      {id:'bei-video',t:'无台词短片',d:'预算 ¥400 · 脸少出，音色先出来',kind:'video'}
    ]
  };
  if(known[n]) return known[n];
  return [
    {id:'x-song',t:person.gender==='男'?'一段原声':'一首短歌',d:'预算 ¥200 · 60 秒 · 交给'+n,kind:'song'},
    {id:'x-video',t:'品牌口播',d:'预算 ¥500 · 用'+n+'的肖像',kind:'video'}
  ];
}
function brokerSay(text){return '<div class="say">'+esc(text)+'</div>'}
function brokerOpts(list){
  const chips=(list||[]).map(([t,fn])=>'<button class="chip" type="button" onclick="'+fn+'">'+esc(t)+'</button>').join('');
  if(!chips) return '';
  return '<div class="suggest">'+chips+'</div>';
}
function brokerCards(rows){
  return rows.map(([k,v])=>'<div class="choice" style="cursor:default"><div><b>'+esc(k)+'</b><div class="tiny faint">'+esc(v)+'</div></div></div>').join('');
}
function brokerUser(text){
  brokerSeq++;
  broker.chatting=true;
  broker.msgs.forEach(m=>{if(m.live) m.live=false});
  broker.msgs.push({role:'me',html:esc(text),live:false});
  syncThread(true);
  if(tab==='agent') render();
}
function brokerLater(fn){
  const seq=brokerSeq;
  setTimeout(()=>{if(seq===brokerSeq) fn()},220);
}
function brokerReply(html){
  broker.msgs.forEach(m=>{if(m.live) m.live=false});
  broker.msgs.push({role:'ai',html,live:true});
  syncThread(false);
  if(tab==='agent') render();
}
function currentSong(){
  const n=(broker.task&&broker.task.data&&broker.task.data.song)||brokerFocus;
  if(n) return person.songs.find(s=>s.n===n)||person.songs[0]||null;
  return person.songs[0]||null;
}
function pinStudio(track){
  window.EH_OWNER=person.name;
  window.EH_FACE=person.face;
  window.EH_VOICE=person.name+' · '+(person.voice||'默认');
  window.EH_TRACK=track||brokerFocus||(person.songs[0]&&person.songs[0].n)||'';
}
function stripWords(v,words){
  let s=String(v||'');
  words.forEach(w=>{s=s.split(w).join('')});
  return s.replace(/^[，,。：:\s给把帮请的想我要]+/,'').trim();
}
function writePersonField(key,value){
  if(key==='persona'){
    const body=personaBody();
    person.persona='【数字人设定】'+(body?body+' ':'')+value;
  }else person[key]=value;
  person.progress=Math.min(96,Math.round((Number(person.progress)+3)*10)/10);
}
function brokerDetect(v){
  const map=[
    [['粉丝画像','粉丝','画像'],'fans'],
    [['数据复盘','复盘'],'review'],
    [['宣推','宣发','推广'],'promo'],
    [['商单','商业合作','接单','报价','商务'],'biz'],
    [['切入','切口','梳理','艺人档案','档案'],'archive'],
    [['发行','上架','送审'],'release'],
    [['翻唱'],'cover'],
    [['海报','封面','做图','图片'],'image'],
    [['视频','短片','mv','MV'],'video'],
    [['作歌','写歌','写一首','来一首','做一首','新歌'],'song']
  ];
  const hit=map.find(([ks])=>ks.some(k=>String(v).includes(k)));
  return hit?hit[1]:null;
}
function brokerBegin(id){
  broker.task=null;
  brokerUser(BROKER_LABEL[id]||id);
  brokerLater(()=>brokerOpen(id));
}
function brokerOpen(id,raw){
  if(id==='archive') return showArchiveHome();
  if(id==='release') return showReleasePick();
  if(id==='promo') return showPromoPick();
  if(id==='fans') return showFans();
  if(id==='biz') return showBiz();
  if(id==='review') return showRetro();
  if(id==='song') return openSongTalk(raw);
  if(id==='image') return openImageTalk(raw);
  if(id==='video') return openVideoTalk(raw);
  if(id==='cover') return openCoverTalk(raw);
}
function brokerTemplate(key){
  let card=null;
  Object.keys(BROKER_TEMPLATES).forEach(id=>{
    const hit=BROKER_TEMPLATES[id].find(x=>x[0]===key);
    if(hit) card=hit;
  });
  if(!card) return;
  broker.task=null;
  brokerUser(card[1]);
  brokerLater(()=>openTemplate(key));
}
function openTemplate(key){
  if(key==='angle') return showAngles();
  if(key==='gaps') return gapFields().length?showGapPick():showArchiveHome();
  if(key==='strategy') return showReleasePick('strategy');
  if(key==='draft') return showReleasePick('draft');
  if(key==='campaign') return showPromoPlan('all',false);
  if(key==='clip') return showPromoPlan('video',false);
  if(key==='fans') return showFans();
  if(key==='retro') return showRetro();
}
function brokerKit(id){
  if(!BROKER_TEMPLATES[id]) return;
  broker.kit=id;
  if(tab==='agent'&&!broker.chatting) render();
}
function threadKey(){
  const id=isNew()?'new':(new URLSearchParams(location.search).get('fresh')?'fresh':(new URLSearchParams(location.search).get('id')||'lin'));
  return 'eh-agent-threads-'+id;
}
function blankThread(){
  return {id:'t'+Date.now(),title:'新对话',preview:'从一句需求开始',when:'现在',chatting:false,msgs:[],task:null,focus:'',lockedTitle:false};
}
function syncThread(bump){
  const t=threads.find(x=>x.id===activeThread);
  if(!t) return;
  t.chatting=!!broker.chatting;
  t.msgs=broker.msgs;
  t.task=broker.task||null;
  t.focus=brokerFocus||'';
  const first=(t.msgs||[]).find(m=>m.role==='me');
  if(first&&!t.lockedTitle){
    const title=clip(String(first.html||'').replace(/<[^>]+>/g,''),18);
    if(title) t.title=title;
  }
  const last=(t.msgs||[])[t.msgs.length-1];
  if(last){
    const preview=clip(String(last.html||'').replace(/<[^>]+>/g,''),32);
    if(preview) t.preview=preview;
  }
  if(bump){
    t.when='刚刚';
    const i=threads.indexOf(t);
    if(i>0){threads.splice(i,1);threads.unshift(t)}
  }
  save(threadKey(),{list:threads,active:activeThread});
}
function applyBrokerThread(t){
  activeThread=t.id;
  broker.chatting=!!t.chatting;
  broker.msgs=Array.isArray(t.msgs)?t.msgs:[];
  broker.task=t.task||null;
  brokerFocus=t.focus||'';
}
function openBrokerThread(id){
  if(!id) return;
  if(id===activeThread){brokerListOpen=false;return render()}
  syncThread(false);
  const cur=threads.find(x=>x.id===activeThread);
  if(cur&&!(cur.msgs&&cur.msgs.length)) threads=threads.filter(x=>x!==cur);
  brokerSeq++;
  closeSheet();
  const t=threads.find(x=>x.id===id);
  if(!t) return;
  applyBrokerThread(t);
  brokerListOpen=false;
  syncThread(false);
  render();
}
function threadItems(){
  const q=brokerQuery.trim();
  const list=threads.filter(t=>!q||((t.title||'')+' '+(t.preview||'')).includes(q));
  if(!list.length) return '<p class="threads-empty">'+(q?'没有匹配的对话':'还没有历史对话')+'</p>';
  return list.map(t=>'<button type="button" class="thread'+(t.id===activeThread?' on':'')+'" onclick="openBrokerThread(\''+t.id+'\')"><b>'+esc(t.title)+'</b><small>'+esc(t.when)+' · '+esc(t.preview||'还没开始')+'</small></button>').join('');
}
function filterBroker(){
  brokerQuery=qs('#threadFind')?.value||'';
  const box=qs('#threadList');
  if(box) box.innerHTML=threadItems();
}
let brokerListOpen=false;
function toggleBrokerList(e){
  if(e) e.stopPropagation();
  brokerListOpen=!brokerListOpen;
  qs('#threads')?.classList.toggle('open', brokerListOpen);
  if(brokerListOpen) setTimeout(()=>qs('#threadFind')?.focus(),30);
}
function closeBrokerList(){
  brokerListOpen=false;
  qs('#threads')?.classList.remove('open');
}
function threadRail(){
  const cur=threads.find(t=>t.id===activeThread);
  const title=esc(cur&&cur.title?cur.title:'对话');
  return '<button class="talk-launch" type="button" onclick="toggleBrokerList(event)"><i class="fa-solid fa-clock-rotate-left"></i><span>'+title+'</span></button>'
    +'<button class="talk-fresh" type="button" onclick="brokerNew()">新对话</button>'
    +'<aside class="threads'+(brokerListOpen?' open':'')+'" id="threads"><div class="threads-head"><b>对话</b><button class="threads-new" type="button" onclick="brokerNew()">新对话</button></div><label class="threads-find"><i class="fa-solid fa-magnifying-glass"></i><input id="threadFind" placeholder="找历史对话" value="'+esc(brokerQuery)+'" oninput="filterBroker()"/></label><div class="threads-list" id="threadList">'+threadItems()+'</div></aside>';
}
function seedBrokerThreads(){
  if(isNew()||new URLSearchParams(location.search).get('fresh')) return [];
  const id=new URLSearchParams(location.search).get('id')||'lin';
  const me=t=>({role:'me',html:esc(t),live:false});
  const ai=t=>({role:'ai',html:brokerSay(t),live:false});
  const pack=(tid,title,when,msgs)=>{
    const last=msgs[msgs.length-1];
    return {id:tid,title,preview:clip(String(last.html||'').replace(/<[^>]+>/g,''),32),when,chatting:true,msgs,task:null,focus:'',lockedTitle:true};
  };
  const book={
    lin:[
      pack('lin-release','《山丘回声》发行','昨天',[
        me('制定发行计划'),
        ai('《山丘回声》还是草稿。发行前差实名和林晚舟的艺人资料。封面可以先用雨夜那张。'),
        me('封面先用窗边'),
        ai('记下了。送审时艺人按林晚舟，歌名先用《山丘回声》。')
      ]),
      pack('lin-promo','雨夜的宣推切口','3 天前',[
        me('从艺人档案找切入点'),
        ai('能用的是雨夜和短句。少解释，林晚舟在夜里出现就够了。副歌短，封面暗一点。')
      ]),
      pack('lin-fans','谁会留下听完','上周',[
        me('分析粉丝画像'),
        ai('更可能留下的是把歌单开得很轻的人。下雨天和后半夜在。吵、解释太多会划走。')
      ])
    ],
    yi:[
      pack('yi-archive','说话方式还空着','昨天',[
        me('梳理艺人档案'),
        ai('档案里有武汉、说唱、真实。说话方式还空着，禁忌也还空着。确认之前我不写入。')
      ]),
      pack('yi-biz','说唱广告句','4 天前',[
        me('评估商业合作'),
        ai('有一单说唱广告句，预算 ¥400。要一句真实的，不夸张，用他的声音。')
      ])
    ],
    su:[
      pack('su-promo','《灯还亮着》的宣推','昨天',[
        me('生成宣推方案'),
        ai('《灯还亮着》已经上线。按古风的慢来：傍晚发，画面留一盏灯，不追梗。')
      ]),
      pack('su-release','《旧谱》要不要送审','上周',[
        me('制定发行计划'),
        ai('《旧谱》还是草稿。《灯还亮着》已经上线。这首先把句子补完整，再谈送审。')
      ])
    ],
    bei:[
      pack('bei-archive','档案几乎是空的','昨天',[
        me('梳理艺人档案'),
        ai('北岛现在几乎只有一张脸，和一首草稿《未命名电子》。喜欢、排斥、说话都还空着。')
      ]),
      pack('bei-release','这首电子怎么发','5 天前',[
        me('制定发行计划'),
        ai('《未命名电子》还不能送审。先给它一个名字，再补北岛是谁。')
      ])
    ]
  };
  return book[id]||[];
}
function bootBrokerThreads(){
  const saved=load(threadKey(),null);
  if(saved&&Array.isArray(saved.list)&&saved.list.length){
    threads=saved.list;
    activeThread=threads.some(t=>t.id===saved.active)?saved.active:threads[0].id;
  }else{
    const fresh=blankThread();
    fresh.preview=isNew()?'先把这个人做下去':'从一句需求开始';
    threads=[fresh].concat(seedBrokerThreads());
    activeThread=fresh.id;
    save(threadKey(),{list:threads,active:activeThread});
  }
  applyBrokerThread(threads.find(t=>t.id===activeThread)||threads[0]);
}
function brokerNew(){
  closeSheet();
  closeBrokerList();
  syncThread(false);
  const cur=threads.find(x=>x.id===activeThread);
  const empty=t=>!(t.msgs&&t.msgs.length);
  if(cur&&empty(cur)) return toast('已经是新对话');
  brokerSeq++;
  const blank=threads.find(t=>t!==cur&&empty(t));
  if(blank){
    const i=threads.indexOf(blank);
    if(i>0){threads.splice(i,1);threads.unshift(blank)}
    applyBrokerThread(blank);
    syncThread(false);
    toast('已开启新对话');
    render();
    return;
  }
  const fresh=blankThread();
  threads.unshift(fresh);
  applyBrokerThread(fresh);
  syncThread(false);
  toast('已开启新对话');
  render();
}
function brokerSend(){
  const q=qs('#brokerQ');
  const v=(q&&q.value||'').trim();
  if(!v) return;
  if(q){q.value='';q.style.height=''}
  brokerUser(v);
  brokerLater(()=>brokerIntake(v));
}
function brokerGrow(){
  const q=qs('#brokerQ');
  if(!q) return;
  q.style.height='auto';
  q.style.height=q.scrollHeight+'px';
}
function brokerIntake(v){
  if(v==='取消'||v==='先停'||v==='停'){
    broker.task=null;
    return brokerReply(brokerSay('好，先停在这里。'));
  }
  if(broker.task&&broker.task.wait){
    const key=broker.task.wait;
    broker.task.wait=null;
    broker.task.data[key]=v;
    return brokerAdvance();
  }
  if(broker.task){
    const step=broker.task.step, id=broker.task.id, data=broker.task.data||{};
    if(id==='archive'&&step==='pick') return showGapPick();
    if(id==='archive'&&step==='angle') return showAngles();
    if(id==='archive') return showArchiveHome();
    if(id==='release'&&step==='plan') return showReleasePlan(data.song, broker.task.back==='pick');
    if(id==='release') return showReleasePick();
    if(id==='promo'&&step==='plan') return showPromoPlan(data.mode||'all', broker.task.back==='pick');
    if(id==='promo') return showPromoPick();
    return brokerReply(brokerSay('先点上面的选项。想换一件事，说「取消」。'));
  }
  const id=brokerDetect(v);
  if(id) return brokerOpen(id,v);
  brokerReply(brokerSay('直接说就行。档案、发行、宣推、粉丝、商单，都围着'+person.name+'。')+brokerOpts([
    ['梳理艺人档案',"brokerBegin('archive')"],
    ['制定发行计划',"brokerBegin('release')"],
    ['生成宣推方案',"brokerBegin('promo')"],
    ['分析粉丝画像',"brokerBegin('fans')"],
    ['评估商业合作',"brokerBegin('biz')"]
  ]));
}
function brokerAdvance(){
  if(!broker.task||broker.task.id!=='archive') return;
  const key=broker.task.data.key;
  const value=broker.task.data.text;
  if(!key||!value) return;
  writePersonField(key,value);
  toast('已写入');
  broker.task={id:'archive',step:'wrote',back:'home'};
  brokerReply(brokerSay('写上了。')+brokerOpts([['再补一处','brokerGoGaps()'],['提炼宣推切口','brokerGoAngles()']]));
}
function showArchiveHome(){
  const g=gapFields();
  const story=personaBody();
  broker.task={id:'archive',step:'home'};
  let html=brokerSay(person.name+' · '+(person.voice||'未选音色')+' · 歌 '+person.songs.length+' 首。');
  if(story) html+=brokerSay(short(story,80));
  html+=brokerSay(g.length?'还有 '+g.length+' 处空着：'+g.map(x=>x[1]).join('、')+'。':'档案这几项都写过了。可以提炼宣推切口。');
  const acts=[];
  if(g.length) acts.push(['补一处空白','brokerGoGaps()']);
  acts.push(['提炼宣推切口','brokerGoAngles()']);
  brokerReply(html+brokerOpts(acts));
}
function brokerGoGaps(){brokerUser('补一处空白');brokerLater(showGapPick)}
function brokerGoAngles(){brokerUser('提炼宣推切口');brokerLater(showAngles)}
function showGapPick(){
  const g=gapFields();
  if(!g.length) return showArchiveHome();
  broker.task={id:'archive',step:'pick',back:'home'};
  brokerReply(brokerSay('先补哪一项？')+brokerOpts(g.map(([k,label])=>[label,"brokerAskField('"+k+"')"])));
}
function brokerAskField(key){
  const meta=FIELD_META.find(x=>x[0]===key);
  if(!meta) return;
  brokerUser(meta[1]);
  brokerLater(()=>askField(key));
}
function askField(key){
  const meta=FIELD_META.find(x=>x[0]===key);
  if(!meta) return;
  broker.task={id:'archive',step:'write',back:'pick',wait:'text',data:{key},placeholder:meta[2]};
  brokerReply(brokerSay(meta[1]+'怎么写？直接打在下面。'));
}
function showAngles(){
  const list=angles();
  broker.task={id:'archive',step:'angle',back:'home',data:{line:list[0][1]}};
  brokerReply(brokerSay('从'+person.name+'的档案里，现在能用的切口是这两条。')+brokerCards(list)+brokerOpts([['写入说话方式','brokerSaveAngle()'],['按这个做宣推',"brokerBegin('promo')"]]));
}
function brokerSaveAngle(){
  const line=broker.task&&broker.task.data&&broker.task.data.line;
  if(!line) return showAngles();
  brokerUser('写入说话方式');
  brokerLater(()=>{
    person.style=blank(person.style)?line:(person.style+' '+line);
    person.progress=Math.min(96,Math.round((Number(person.progress)+3)*10)/10);
    toast('已写入');
    broker.task=null;
    brokerReply(brokerSay('写进说话方式了。之后宣推也按这个分寸。')+brokerOpts([['制定发行计划',"brokerBegin('release')"],['生成宣推方案',"brokerBegin('promo')"]]));
  });
}
function showReleasePick(prefer){
  const songs=person.songs;
  if(!songs.length){
    broker.task={id:'release',step:'empty'};
    return brokerReply(brokerSay(person.name+'还没有歌。发行得先有一首。')+'<div class="suggest"><button class="btn btn-primary" type="button" onclick="openPersonSong()">为'+esc(person.name)+'作歌</button></div>');
  }
  if(prefer==='draft'){
    const draft=songs.find(s=>songKind(s.s)==='draft');
    if(!draft) return brokerReply(brokerSay('没有待送审的草稿。')+brokerOpts([['看已有的歌',"brokerBegin('release')"],['再作一首','openPersonSong()']]));
    return showReleasePlan(draft.n,songs.length>1);
  }
  if(prefer==='strategy'||songs.length===1){
    const song=songs.find(s=>songKind(s.s)!=='live')||songs[0];
    return showReleasePlan(song.n,songs.length>1);
  }
  broker.task={id:'release',step:'pick'};
  const list=songs.map((s,i)=>'<div class="choice" onclick="brokerPickSong('+i+')"><div><b>'+esc(s.n)+'</b><div class="tiny faint">'+esc(s.s||'未标注')+'</div></div></div>').join('');
  brokerReply(brokerSay('围着哪一首定计划？')+list);
}
function brokerPickSong(i){
  const song=person.songs[+i];
  if(!song) return;
  brokerUser(song.n);
  brokerLater(()=>showReleasePlan(song.n,person.songs.length>1));
}
function showReleasePlan(name,canBack){
  const song=person.songs.find(s=>s.n===name)||person.songs[0];
  if(!song) return showReleasePick();
  brokerFocus=song.n;
  broker.task={id:'release',step:'plan',data:{song:song.n},back:canBack?'pick':null};
  const live=songKind(song.s)==='live';
  const fan=fanCard();
  const where=blank(person.place)?'':' · '+person.place;
  const rows=[
    ['定位',(person.voice||'未选音色')+where],
    ['节奏',live?'已经上线。下一首提前做母带和封面，不要等当天。':'先母带，再封面，再送审。'],
    ['渠道','网易云、QQ音乐、汽水。短视频只发副歌。'],
    ['人群',fan.who],
    [live?'资料':'送审前','实名和艺人资料用'+person.name+'。歌曲从《'+song.n+'》带入。']
  ];
  const lead=live?('《'+song.n+'》已经上线。下一首按'+person.name+'的定位提前排。'):('《'+song.n+'》按'+person.name+'来排。现在是'+(song.s||'未标注')+'。');
  const acts=live?[['做封面','brokerCover()'],['生成宣推方案',"brokerBegin('promo')"]]:[['做母带','brokerMaster()'],['做封面','brokerCover()'],['填写上线信息','brokerPublishForm()']];
  brokerReply(brokerSay(lead)+brokerCards(rows)+brokerOpts(acts));
}
function showPromoPick(){
  const song=person.songs.find(s=>songKind(s.s)!=='live')||person.songs[0]||null;
  if(song) brokerFocus=song.n;
  broker.task={id:'promo',step:'pick',data:{song:song&&song.n}};
  if(!song) return brokerReply(brokerSay(person.name+'还没有歌。可以先做一张封面，或先作一首。')+brokerOpts([['做一张封面','brokerCover()'],['先作歌','openPersonSong()']]));
  brokerReply(brokerSay('宣推围着'+person.name+'，《'+song.n+'》。主物料用哪种？')+brokerOpts([['短视频',"brokerSetPromo('video')"],['封面和海报',"brokerSetPromo('image')"],['一套都要',"brokerSetPromo('all')"]]));
}
function brokerSetPromo(mode){
  const label={video:'短视频',image:'封面和海报',all:'一套都要'}[mode]||mode;
  brokerUser(label);
  brokerLater(()=>showPromoPlan(mode,true));
}
function showPromoPlan(mode,fromPick){
  const song=fromPick?currentSong():(person.songs.find(s=>songKind(s.s)!=='live')||person.songs[0]||null);
  if(!song&&mode!=='image'){
    broker.task={id:'promo',step:'empty'};
    return brokerReply(brokerSay('还没有歌。短视频可以先作一首，或先做一张封面。')+brokerOpts([['先作歌','openPersonSong()'],['做一张封面','brokerCover()']]));
  }
  if(song) brokerFocus=song.n;
  broker.task={id:'promo',step:'plan',back:fromPick?'pick':null,data:{mode,song:song&&song.n}};
  const a=angles()[0];
  const title=song?'《'+song.n+'》':person.name;
  let lead='按一套物料来发。', rows;
  if(mode==='video'){
    lead=title+'走短视频。切口是「'+a[0]+'」。';
    rows=[['主线',person.name+(song?'跟着《'+song.n+'》':'对镜头说一句')+'，只留一句。'],['切口',a[1]],['时长','15 秒。不讲完整故事。']];
  }else if(mode==='image'){
    lead=title+'先把画面定住。';
    rows=[['封面',a[1]],['海报','脸少换，字少。让人记住'+person.name+'这一张。'],['用法','发行封面和宣发静帧用同一张。']];
  }else{
    lead=title+'按一套物料来发。';
    rows=[['主句',a[1]],['节奏','当天发副歌，第二天静帧，第三天一句人声。'],['物料','封面、15 秒跟唱、一条口播。']];
  }
  const acts=[];
  if(mode!=='video') acts.push(['做封面','brokerCover()']);
  if(mode!=='image') acts.push(['做一条视频','brokerVideo()']);
  brokerReply(brokerSay(lead)+brokerCards(rows)+brokerOpts(acts));
}
function showFans(){
  const f=fanCard();
  broker.task=null;
  brokerReply(brokerSay('还没有平台回传。这版按'+person.name+'的档案估的，数据接上再改。')+brokerCards([['更可能留下',f.who],['什么时候在',f.when],['会划走',f.leave],['内容建议',f.tip]])+brokerOpts([['按这个做宣推',"brokerBegin('promo')"],['看看商单',"brokerBegin('biz')"]]));
}
function showRetro(){
  const song=currentSong();
  broker.task=null;
  if(!song) return brokerReply(brokerSay('还没有可复盘的歌。')+brokerOpts([['先作一首','openPersonSong()'],['先看档案',"brokerBegin('archive')"]]));
  const live=songKind(song.s)==='live';
  const rows=live?[
    ['已经在线上','《'+song.n+'》不用再补送审。下一首把封面提前做好。'],
    ['短视频','副歌先裁出来，不然宣发当天没得发。'],
    ['切口','继续用档案里写过的，不临时加故事。']
  ]:[
    ['还没发出去','《'+song.n+'》停在「'+(song.s||'未标注')+'」。'],
    ['先补物料','母带和封面没齐，宣推会空转。'],
    ['人群','先按档案里的气质，不按平台猜。']
  ];
  brokerReply(brokerSay('复盘围着《'+song.n+'》。')+brokerCards(rows)+brokerOpts([['制定发行计划',"brokerBegin('release')"],['生成宣推方案',"brokerBegin('promo')"]]));
}
function showBiz(){
  broker.task=null;
  const rows=brokerOrders().map(o=>{
    const done=brokerJoined.includes(o.id);
    return '<div class="choice"><div style="flex:1"><b>'+esc(o.t)+'</b><div class="tiny faint">'+esc(o.d)+'</div></div><button class="chip" type="button" '+(done?'disabled':'')+' onclick="brokerTake(\''+o.id+'\')">'+(done?'已接':'接单')+'</button></div>';
  }).join('');
  brokerReply(brokerSay('这几单和'+person.name+'比较贴。')+rows);
}
function brokerTake(id){
  const o=brokerOrders().find(x=>x.id===id);
  if(!o||brokerJoined.includes(id)) return;
  brokerJoined.push(id);
  save('eh-broker-'+person.name,brokerJoined);
  toast('已接单');
  const next=o.kind==='video'
    ? '<div class="suggest"><button class="btn btn-primary" type="button" onclick="brokerVideo()">做视频</button></div>'
    : '<div class="suggest"><button class="btn btn-primary" type="button" onclick="openPersonSong()">去作歌</button></div>';
  brokerReply(brokerSay('「'+o.t+'」接好了。用'+person.name+'的'+(o.kind==='video'?'肖像':'音色')+'交付。')+next);
}
function openPersonSong(prompt){
  const preset=voiceBrief();
  const song=currentSong();
  pinStudio(song&&song.n);
  openSongSheet({
    prompt:prompt||preset.prompt,
    style:preset.style,
    lyric:'',
    voice:window.EH_VOICE,
    owner:person.name,
    onKeep(name){
      closeSheet();
      if(!person.songs.some(s=>s.n===name)) person.songs.unshift({n:name,s:'刚刚 · 作歌'});
      brokerFocus=name;
      broker.task=null;
      brokerReply(brokerSay('《'+name+'》归入了'+person.name+'。')+brokerOpts([['制定发行计划',"brokerBegin('release')"],['生成宣推方案',"brokerBegin('promo')"]]));
    }
  });
}
function openSongTalk(raw){
  broker.task=null;
  const rest=stripWords(raw||'',['作歌','写歌','写一首','来一首','做一首','新歌']);
  brokerReply(brokerSay('作歌。点开就是那张表，归入'+person.name+'。')+'<div class="suggest"><button class="btn btn-primary" type="button" onclick="openPersonSong()">打开作歌</button></div>');
  openPersonSong(rest.length>=2?rest:'');
}
function openPersonCover(){
  pinStudio(currentSong()&&currentSong().n);
  openCoverSheet(name=>openPersonSong('翻唱《'+name+'》，用'+person.name+'的音色。'));
}
function openCoverTalk(raw){
  const m=String(raw||'').match(/《([^》]+)》/);
  broker.task=null;
  if(m){
    brokerReply(brokerSay('翻唱《'+m[1]+'》。用'+person.name+'的音色，点开就是作歌那张表。')+'<div class="suggest"><button class="btn btn-primary" type="button" onclick="openPersonSong()">打开作歌</button></div>');
    return openPersonSong('翻唱《'+m[1]+'》，用'+person.name+'的音色。');
  }
  brokerReply(brokerSay('翻唱也用「作歌」。先选词曲。')+'<div class="suggest"><button class="btn btn-primary" type="button" onclick="openPersonCover()">选择词曲</button></div>');
  openPersonCover();
}
function openPersonImage(song,prompt){
  const picked=song===undefined?currentSong():(song||null);
  pinStudio(picked&&picked.n);
  const use=/海报/.test(prompt||'')?'海报':'封面';
  const name=(picked?picked.n:person.name)+' · '+use;
  const line=angles()[0][1];
  openImageSheet({
    prompt:prompt|| (person.name+'，'+(picked?'《'+picked.n+'》的'+use+'。':'肖像。')+line),
    use,
    owner:person.name,
    fileName:name,
    offerPublish:!!picked,
    onPublish(){brokerPublishForm()},
    onGenerated(info){
      const n=(info&&info.file)||name;
      const row={n,s:use,img:(info&&info.url)||person.face};
      const at=person.pics.findIndex(p=>p.n===n);
      if(at>=0) person.pics[at]=row; else person.pics.unshift(row);
      if(tab==='agent') render();
    }
  });
}
function openImageTalk(raw){
  broker.task=null;
  const rest=stripWords(raw||'',['做图','图片','海报','封面','形象','做一张']);
  brokerReply(brokerSay('做图。点开就是那张表，归入'+person.name+'。')+'<div class="suggest"><button class="btn btn-primary" type="button" onclick="openPersonImage()">打开做图</button></div>');
  openPersonImage(currentSong(),rest.length>=2?rest:'');
}
function brokerCover(){
  const song=currentSong();
  brokerReply(brokerSay('封面用做图那张表，归入'+person.name+'。')+'<div class="suggest"><button class="btn btn-primary" type="button" onclick="openPersonImage()">打开做图</button></div>');
  openPersonImage(song);
}
function openPersonVideo(song,raw){
  const picked=song===undefined?currentSong():(song||null);
  pinStudio(picked&&picked.n);
  const name=(picked?picked.n:person.name)+' · '+(picked?'短片':'口播');
  const extra=stripWords(raw||'',['做视频','视频','短片','mv','MV','做一条']);
  openVideoSheet({
    mode:picked?'跟着唱':'参考画面',
    desc:extra.length>=2?extra:(person.name+(picked?'跟着《'+picked.n+'》唱，镜头慢。':'对镜头说一句，灯光暗。')),
    owner:person.name,
    fileName:name,
    onKeep(){
      const img=qs('#vidStill')?.src||person.face;
      closeSheet();
      if(!person.vids.some(v=>v.n===name)) person.vids.unshift({n:name,s:'刚刚 · 视频',img});
      broker.task=null;
      brokerReply(brokerSay('短片归入了'+person.name+'。')+brokerOpts([['看看商单',"brokerBegin('biz')"]]));
    }
  });
}
function openVideoTalk(raw){
  broker.task=null;
  brokerReply(brokerSay('做视频。点开就是那张表，用'+person.name+'的肖像。')+'<div class="suggest"><button class="btn btn-primary" type="button" onclick="openPersonVideo()">打开做视频</button></div>');
  openPersonVideo(currentSong(),raw||'');
}
function brokerVideo(){openVideoTalk('')}
function brokerMaster(){
  const song=currentSong();
  if(!song) return openSongTalk('');
  pinStudio(song.n);
  openStudioTool('master',{
    onDone(){
      brokerReply(brokerSay('《'+song.n+'》母带做好了，响度对齐流媒体。')+brokerOpts([['做封面','brokerCover()'],['填写上线信息','brokerPublishForm()']]));
    },
    onSong(){openSongTalk('')}
  });
}
function brokerPublishForm(){
  const song=currentSong();
  if(!song) return brokerReply(brokerSay('还没有可送审的歌。')+brokerOpts([['先作歌','openPersonSong()']]));
  pinStudio(song.n);
  openPublishForm({
    song:song.n,
    onSubmit(data){
      song.s='已提交审核';
      toast('已提交审核');
      broker.task=null;
      brokerReply(brokerSay('《'+(data.title||song.n)+'》已提交审核。艺人按'+person.name+'。')+brokerOpts([['生成宣推方案',"brokerBegin('promo')"],['看看商单',"brokerBegin('biz')"]]));
    }
  });
}
function brokerLede(){
  const song=person.songs[0];
  const gaps=gapFields().length;
  let hint;
  if(!person.songs.length&&gaps>=4) hint=person.name+'的档案还空着，歌也还没有。先把人写清楚。';
  else if(!person.songs.length) hint='还没有可发行的歌。档案、宣推和商单，都先围着'+person.name+'。';
  else if(song&&songKind(song.s)==='draft') hint='《'+song.n+'》还没发行。缺的按'+person.name+'来补。';
  else if(song&&songKind(song.s)==='live') hint='《'+song.n+'》已经上线。接下来可以宣推，或看适合的商单。';
  else hint='档案、发行、宣推，都围着'+person.name+'。';
  return {title:'你好，我是'+person.name+'的AI经纪人',cap:'档案管理、发行规划、宣推经营，围着'+person.name+'做。',hint};
}
function quickChips(){
  return ['archive','release','promo','fans','biz'].map(id=>'<button class="chip" type="button" onclick="brokerBegin(\''+id+'\')">'+BROKER_LABEL[id]+'</button>').join('');
}
function brokerKitsHtml(){
  const tabs=BROKER_KITS.map(([id,name])=>'<button type="button" class="'+(broker.kit===id?'on':'')+'" onclick="brokerKit(\''+id+'\')">'+name+'</button>').join('');
  const cards=(BROKER_TEMPLATES[broker.kit]||[]).map(([key,title,desc])=>'<button type="button" class="kit-card" onclick="brokerTemplate(\''+key+'\')"><span><b>'+esc(title)+'</b><small>'+esc(desc)+'</small></span><i class="fa-solid fa-arrow-right"></i></button>').join('');
  return '<div class="broker-kits"><div class="kit-head"><span>试试点击任意模版开始对话</span><div class="kit-tabs">'+tabs+'</div></div><div class="kit-grid">'+cards+'</div></div>';
}
function brokerMsgsHtml(){
  return broker.msgs.map(m=>{
    if(m.role==='me') return '<div class="msg me"><div><div class="bubble">'+m.html+'</div></div></div>';
    return '<div class="msg ai"><img class="avatar" src="'+BROKER_FACE+'" alt=""/><div><div class="who">小葵</div><div class="bubble'+(m.live?'':' locked')+'">'+m.html+'</div></div></div>';
  }).join('');
}
function brokerHello(){
  const lede=brokerLede();
  return '<div class="msg ai"><img class="avatar" src="'+BROKER_FACE+'" alt=""/><div><div class="who">小葵</div><div class="bubble"><div class="say">'+esc(lede.title)+'</div><div class="say">'+esc(lede.cap)+'</div><div class="say">'+esc(lede.hint)+'</div><div class="suggest">'+quickChips()+'</div></div></div></div>';
}
function agentPane(){
  const idle=!broker.chatting;
  const ph=esc((broker.task&&broker.task.placeholder)||'描述你的创作需求，或补充歌词、画面和这个人的参考…');
  const compose='<div class="broker-compose"><div class="dock"><textarea class="area" id="brokerQ" rows="1" placeholder="'+ph+'" oninput="brokerGrow()" onkeydown="if(event.key===\'Enter\'&&!event.shiftKey){event.preventDefault();brokerSend()}"></textarea><button class="btn btn-primary" type="button" onclick="brokerSend()">发送</button></div></div>';
  const body=idle?brokerHello():brokerMsgsHtml();
  return '<section class="broker'+(idle?' is-idle':' is-chat')+'">'
    +'<div class="broker-bg" style="background-image:url(\''+esc(person.face)+'\')"></div>'
    +'<div class="broker-main">'
    +threadRail()
    +'<div class="broker-stream'+(idle?' idle':'')+'" id="brokerStream"><div class="broker-col">'+body+'</div></div>'
    +compose
    +(idle?brokerKitsHtml():'')
    +'</div></section>';
}
const BENCH_NOTE={
  '1':'工作台一直停在右侧，和档案并排。',
  '2':'默认是悬浮器。点「创作」后，工作台以侧边栏滑出，档案不动。',
  '3':'默认不显示。点顶部「创作」后，工作台以侧边栏滑出，档案不动。'
};
let benchMode='1';
try{
  const saved=sessionStorage.getItem('eh-bench-mode');
  if(saved==='2'||saved==='3') benchMode=saved;
}catch(e){}
let benchOpen=benchMode==='1';
let benchKind=tab==='image'?'image':tab==='video'?'video':'music';
let benchItems=null;
let benchDraft='';
let benchSel=null;
let benchWantFocus=false;
let benchStickTop=false;
const benchTimers={};
function benchNow(){
  const d=new Date();
  const p=n=>String(n).padStart(2,'0');
  return d.getFullYear()+'/'+p(d.getMonth()+1)+'/'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds());
}
function seedBench(){
  if(benchItems||!person) return;
  const face=person.face;
  const cover=(person.pics[0]&&person.pics[0].img)||face;
  benchItems=[];
  person.songs.forEach((s,i)=>{
    benchItems.push({id:'song-'+i,kind:'music',title:'音乐生成',model:'Suno V5',use:'常见作曲',name:s.n,status:'已放入主页',at:'2026/12/17 12:40:'+String(10+i).padStart(2,'0'),img:cover});
  });
  person.pics.forEach((p,i)=>{
    benchItems.push({id:'pic-'+i,kind:'image',title:'图片生成',model:'Seedream 5.0 Pro',use:'形象',name:p.n,status:'已放入主页',at:'2026/12/16 18:0'+i+':21',img:p.img||face});
  });
  person.vids.forEach((v,i)=>{
    benchItems.push({id:'vid-'+i,kind:'video',title:'视频生成',model:'Seedance 2.0',use:'跟着唱',name:v.n,status:'已放入主页',at:'2026/12/15 21:1'+i+':08',img:v.img||face});
  });
}
function ensureBench(){
  if(qs('.bench-switch')) return;
  const content=qs('.content');
  const root=qs('#root');
  if(!content||!root) return;
  content.insertAdjacentHTML('afterbegin',
    '<div class="bench-switch" role="toolbar" aria-label="侧栏方案">'+
      '<span class="k">侧栏方案</span>'+
      '<div class="seg" role="tablist">'+
        '<button type="button" data-mode="1" role="tab">第一版 · 常驻</button>'+
        '<button type="button" data-mode="2" role="tab">第二版 · 悬浮</button>'+
        '<button type="button" data-mode="3" role="tab">第三版 · 按需</button>'+
      '</div>'+
      '<span class="note" id="benchNote"></span>'+
      '<button type="button" class="bench-entry" id="benchEntry" hidden>创作</button>'+
    '</div>');
  const split=document.createElement('div');
  split.className='folio-split';
  content.appendChild(split);
  split.appendChild(root);
  root.classList.add('folio-main');
  split.insertAdjacentHTML('beforeend','<div class="bench-scrim" id="benchScrim" hidden></div><aside class="bench" id="bench" aria-label="工作台"></aside>');
  content.insertAdjacentHTML('beforeend','<button type="button" class="bench-float" id="benchFloat" hidden><i class="fa-solid fa-wand-magic-sparkles"></i><span>创作</span><em id="benchFloatN">0</em></button>');
  qs('.bench-switch').addEventListener('click',onSwitchClick);
  qs('#bench').addEventListener('click',onBenchClick);
  qs('#bench').addEventListener('keydown',onBenchKey);
  qs('#benchScrim').addEventListener('click',()=>{ if(benchMode!=='1') setBenchOpen(false); });
  qs('#benchFloat').addEventListener('click',()=>setBenchOpen(true));
}
function syncBenchChrome(){
  const content=qs('.content');
  if(!content) return;
  content.classList.add('folio-page');
  content.dataset.bench=benchMode;
  content.classList.toggle('bench-open',benchOpen);
  const narrow=window.matchMedia('(max-width:1080px)').matches;
  const overlay=benchOpen&&(benchMode!=='1'||narrow);
  content.classList.toggle('bench-overlay',overlay);
  const bench=qs('#bench');
  const float=qs('#benchFloat');
  const scrim=qs('#benchScrim');
  if(bench) bench.hidden=!benchOpen;
  if(float) float.hidden=!(benchMode==='2'&&!benchOpen);
  if(scrim) scrim.hidden=!overlay;
  const entry=qs('#benchEntry');
  if(entry){
    entry.hidden=benchMode!=='3';
    entry.textContent=benchOpen?'收起':'创作';
    entry.setAttribute('aria-expanded',benchOpen?'true':'false');
  }
  qsa('.bench-switch button[data-mode]').forEach(b=>{
    const on=b.dataset.mode===benchMode;
    b.classList.toggle('on',on);
    b.setAttribute('aria-pressed',on?'true':'false');
  });
  const note=qs('#benchNote');
  if(note) note.textContent=BENCH_NOTE[benchMode]||'';
  const n=qs('#benchFloatN');
  if(n&&benchItems) n.textContent=String(benchItems.length);
}
function armItem(it){
  if(!it||it.status!=='生成中'||benchTimers[it.id]) return;
  benchTimers[it.id]=setTimeout(()=>{
    delete benchTimers[it.id];
    if(it.status!=='生成中') return;
    it.status='成功';
    paintBench();
  },1200);
}
function setBenchMode(m){
  if(m!=='1'&&m!=='2'&&m!=='3') return;
  if(m===benchMode) return;
  benchMode=m;
  try{sessionStorage.setItem('eh-bench-mode',m)}catch(e){}
  benchOpen=m==='1';
  paintBench();
}
function setBenchOpen(open){
  if(benchMode==='1') open=true;
  const next=!!open;
  if(next&&!benchOpen) benchWantFocus=true;
  benchOpen=next;
  paintBench();
}
function submitBench(){
  const q=qs('#benchQ');
  const v=(q?q.value:benchDraft).trim();
  if(!v){toast('先写一句想法');q?.focus();return}
  const meta={
    music:['音乐生成','Suno V5','常见作曲'],
    image:['图片生成','Seedream 5.0 Pro','形象'],
    video:['视频生成','Seedance 2.0','跟着唱']
  }[benchKind];
  seedBench();
  const it={
    id:'new-'+Date.now(),
    kind:benchKind,
    title:meta[0],
    model:meta[1],
    use:meta[2],
    name:v.length>18?v.slice(0,18)+'…':v,
    prompt:v,
    status:'生成中',
    at:benchNow(),
    img:person.face
  };
  benchItems.unshift(it);
  benchDraft='';
  benchSel=null;
  if(q) q.value='';
  benchStickTop=true;
  paintBench();
  armItem(it);
}
function reviseBench(id){
  const it=benchItems.find(x=>x.id===id);
  if(!it||it.status==='生成中') return;
  benchKind=it.kind;
  benchDraft='基于「'+it.name+'」再改一版：';
  benchWantFocus=true;
  const q=qs('#benchQ');
  if(q) q.value=benchDraft;
  paintBench();
}
function placeBench(id){
  const it=(benchItems||[]).find(x=>x.id===id);
  if(!it||it.status!=='成功') return;
  if(it.kind==='music'&&!person.songs.some(s=>s.n===it.name)) person.songs.unshift({n:it.name,s:'草稿 · 刚放入'});
  if(it.kind==='image'&&!person.pics.some(p=>p.n===it.name)) person.pics.unshift({n:it.name,s:'图片',img:it.img||person.face});
  if(it.kind==='video'&&!person.vids.some(v=>v.n===it.name)) person.vids.unshift({n:it.name,s:'视频',img:it.img||person.face});
  it.status='已放入主页';
  toast('已放入'+person.name+'的主页');
  render();
}
function clearBench(){
  seedBench();
  const removed=benchItems.filter(it=>it.kind===benchKind&&it.status!=='已放入主页');
  if(!removed.length) return toast('没有可清空的记录');
  removed.forEach(it=>{
    if(benchTimers[it.id]){clearTimeout(benchTimers[it.id]);delete benchTimers[it.id]}
  });
  benchItems=benchItems.filter(it=>it.kind!==benchKind||it.status==='已放入主页');
  toast('已清空未放入主页的记录');
  paintBench();
}
function onSwitchClick(e){
  const mode=e.target.closest('button[data-mode]');
  if(mode) return setBenchMode(mode.dataset.mode);
  if(e.target.closest('#benchEntry')) setBenchOpen(!benchOpen);
}
function onBenchClick(e){
  const kindBtn=e.target.closest('.bench-kinds button');
  if(kindBtn){
    benchKind=kindBtn.dataset.kind;
    paintBench();
    return;
  }
  const act=e.target.closest('[data-act]');
  if(!act) return;
  const type=act.dataset.act;
  if(type==='send') submitBench();
  if(type==='focus'){benchWantFocus=true;paintBench()}
  if(type==='clear') clearBench();
  if(type==='close') setBenchOpen(false);
  if(type==='revise') reviseBench(act.dataset.id);
  if(type==='place') placeBench(act.dataset.id);
}
function onBenchKey(e){
  if(e.key==='Enter'&&!e.shiftKey&&e.target.id==='benchQ'){
    e.preventDefault();
    submitBench();
  }
}
function benchCard(it){
  const st=it.status==='生成中'
    ? '<span class="bench-st wait">生成中</span>'
    : it.status==='已放入主页'
      ? '<span class="bench-st home">已在主页</span>'
      : '<span class="bench-st ok">生成成功</span>';
  const acts=it.status==='生成中'?'':`<div class="bench-acts">
      <button type="button" data-act="revise" data-id="${esc(it.id)}">${it.status==='已放入主页'?'继续改':'再改一版'}</button>
      ${it.status==='已放入主页'?'<span class="bench-placed">已放入主页</span>':'<button type="button" class="ink" data-act="place" data-id="'+esc(it.id)+'">放入主页</button>'}
    </div>`;
  return `<article class="bench-card${it.status==='生成中'?' is-wait':''}">
    <img src="${esc(it.img||person.face)}" alt=""/>
    <div class="bench-card-body">
      <div class="bench-card-top"><b>${esc(it.title)}</b>${st}</div>
      <p>模型 ${esc(it.model)}</p>
      <p>创建时间 ${esc(it.at)}</p>
      <p>使用「${esc(it.use)}」：${esc(it.name)}</p>
    </div>
    ${acts}
  </article>`;
}
function paintBench(){
  if(!person) return;
  ensureBench();
  seedBench();
  const q=qs('#benchQ');
  const typing=!!(q&&document.activeElement===q);
  if(q){
    benchDraft=q.value;
    benchSel=[q.selectionStart,q.selectionEnd];
  }
  const prevList=qs('#benchList');
  const keepScroll=prevList?prevList.scrollTop:0;
  syncBenchChrome();
  const bench=qs('#bench');
  if(!bench) return;
  const rows=benchItems.filter(it=>it.kind===benchKind);
  const ph=benchKind==='image'
    ? '为'+person.name+'做一张图'
    : benchKind==='video'
      ? '为'+person.name+'做一支 MV'
      : '为'+person.name+'写一首，或做一支 MV';
  const close=benchMode==='1'?'':`<button type="button" class="bench-close" data-act="close">${benchMode==='2'?'收起':'关闭'}</button>`;
  const list=rows.length?rows.map(benchCard).join(''):'<p class="bench-empty">还没有这类生成。<br>写一句，从下面开始。</p>';
  bench.innerHTML=`<header class="bench-head">
      <div class="bench-id"><b>工作台</b><small>为${esc(person.name)}创作</small></div>
      ${close}
    </header>
    <div class="bench-kinds" role="tablist">
      <button type="button" data-kind="image" class="${benchKind==='image'?'on':''}">图片</button>
      <button type="button" data-kind="video" class="${benchKind==='video'?'on':''}">视频</button>
      <button type="button" data-kind="music" class="${benchKind==='music'?'on':''}">音乐</button>
    </div>
    <div class="bench-sub">
      <span>共 ${rows.length} 条生成记录</span>
      <button type="button" data-act="focus">新建创作</button>
      <button type="button" data-act="clear">清空</button>
    </div>
    <div class="bench-list" id="benchList">${list}<p class="bench-ai">以上内容由 AI 生成</p></div>
    <div class="bench-compose">
      <textarea id="benchQ" rows="1" placeholder="${esc(ph)}"></textarea>
      <button type="button" class="btn btn-primary" data-act="send">发送</button>
    </div>`;
  const listEl=qs('#benchList');
  if(listEl) listEl.scrollTop=benchStickTop?0:keepScroll;
  benchStickTop=false;
  const nq=qs('#benchQ');
  if(nq){
    nq.value=benchDraft;
    if(typing||benchWantFocus){
      nq.focus();
      const end=benchDraft.length;
      const a=benchWantFocus?end:(benchSel?benchSel[0]:end);
      const b=benchWantFocus?end:(benchSel?benchSel[1]:end);
      try{nq.setSelectionRange(a,b)}catch(err){}
    }
  }
  benchWantFocus=false;
  benchItems.forEach(it=>{if(it.status==='生成中') armItem(it)});
  const n=qs('#benchFloatN');
  if(n) n.textContent=String(benchItems.length);
}
function brokerAfterRender(){
  brokerGrow();
  const stream=qs('#brokerStream');
  if(stream&&broker.chatting) stream.scrollTop=stream.scrollHeight;
  const scroller=qs('#root');
  if(scroller&&broker.chatting){
    const card=qs('.broker');
    if(card){
      const delta=card.getBoundingClientRect().top-scroller.getBoundingClientRect().top;
      if(Math.abs(delta)>8) scroller.scrollTop+=delta-8;
    }
  }
  const sheet=qs('#sheet');
  if(sheet&&sheet.classList.contains('show')) return;
  if(broker.task&&broker.task.wait) qs('#brokerQ')?.focus();
}
function render(){
  document.querySelector('.content')?.classList.add('folio-page');
  const fresh=new URLSearchParams(location.search).get('fresh')?`<p class="folio-fresh">${esc(person.name)} 已创建。档案可以从这里继续补。</p>`:'';
  const body=tab==='agent'?agentPane():tab==='song'?songPane():tab==='image'?imagePane():tab==='video'?videoPane():talkPane();
  qs('#root').innerHTML=fresh+profile()+folioNav()+body+(tab==='train'?pendingDrawer():'');
  const box=qs('#talkStream');
  if(box) box.scrollTop=box.scrollHeight;
  if(tab==='agent'){
    const scroller=qs('#root');
    if(scroller&&!dossierOpen&&!broker.chatting) scroller.scrollTop=0;
    brokerAfterRender();
  }
  paintBench();
}
function playBar(id){qs('#'+id)?.classList.add('run')}
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape') return;
  if(pendingOpen) return closePending();
  if(benchOpen&&benchMode!=='1') setBenchOpen(false);
});
window.setTab=setTab;window.playBar=playBar;window.toggleDossier=toggleDossier;window.toggleEdit=toggleEdit;window.confirmItem=confirmItem;window.skipItem=skipItem;window.aiUpdate=aiUpdate;window.setWorkMode=setWorkMode;window.setTrainKind=setTrainKind;window.sendTalk=sendTalk;window.extractTalk=extractTalk;window.openPending=openPending;window.closePending=closePending;window.newTalk=newTalk;window.toggleSettings=toggleSettings;window.saveSettings=saveSettings;window.toggleThink=toggleThink;window.keepFav=keepFav;window.editPend=editPend;window.cancelPend=cancelPend;window.savePend=savePend;window.openBrokerThread=openBrokerThread;window.brokerNew=brokerNew;window.filterBroker=filterBroker;window.toggleBrokerList=toggleBrokerList;
document.addEventListener('click',e=>{
  if(!brokerListOpen) return;
  if(e.target.closest('#threads')||e.target.closest('.talk-launch')) return;
  closeBrokerList();
});
if(person) render();


/* Store and shell bridge. */
if(person){
  __lastPersistedSignature=JSON.stringify(__dhHumanPatch());
  const __referenceRender=render;
  function __dhInstallProfileCreate(){
    if(typeof editing!=='undefined'&&editing)return;
    const actions=document.querySelector('#root .profile .folio-actions');
    if(!actions||document.getElementById('dhProfileCreate'))return;
    const button=document.createElement('button');
    button.type='button';button.id='dhProfileCreate';button.className='dh-profile-create';
    button.setAttribute('aria-label','进入工作台创作');
    button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></svg><span>创作</span>';
    button.addEventListener('click',()=>{const kind=tab==='song'?'music':tab==='video'?'video':'image';goWorkspace(kind)});
    actions.appendChild(button);
  }
  render=function(){__referenceRender();__dhSyncHuman();__dhSaveUi();__dhUpdateChrome();__dhInstallProfileCreate()};
  __dhUpdateChrome();
  __dhInstallProfileCreate();
  const backBtn=document.getElementById('dhBack');
  if(backBtn)backBtn.addEventListener('click',()=>{(window.top||window).location.href='/digital-humans'});
  const createBtn=document.getElementById('dhCreateBtn');
  if(createBtn)createBtn.addEventListener('click',()=>{const k=tab==='song'?'music':tab==='video'?'video':'image';goWorkspace(k)});
  try{
    const rootEl=document.getElementById('root');
    if(rootEl)rootEl.addEventListener('click',e=>{
      const link=e.target.closest('[onclick*="go("]');if(!link)return;
      const raw=link.getAttribute('onclick')||'';const m=raw.match(/go\(['"]?([^'"]+)/);
      if(m&&!/^goWorkspace/.test(raw)){e.preventDefault();e.stopImmediatePropagation();go(m[1])}
    },true);
  }catch(e){}
}else{
  const root=document.getElementById('root');
  if(root)root.innerHTML='<section class="dh-empty"><img src="'+DH_PLACEHOLDER+'" alt=""><h1>没有找到这个数字人</h1><p>它可能已经被删除，返回列表选择另一位角色。</p><button type="button" id="dhEmptyBack">返回我的数字人</button></section>';
  const b=document.getElementById('dhEmptyBack');if(b)b.addEventListener('click',()=>{(window.top||window).location.href='/digital-humans'});
  __dhUpdateChrome();
}
window.addEventListener('egghill:humans-changed',()=>{
  if(__dhSyncing||!window.__dhHuman||!person)return;
  let h=null;try{h=window.EgghillHumans.get(window.__dhHuman.id)}catch(e){}
  if(!h){(window.top||window).location.href='/digital-humans';return}
  window.__dhHuman=h;const oldProgress=person.progress;Object.assign(person,__dhPersonFromHuman(h));person.progress=oldProgress;__lastPersistedSignature=JSON.stringify(__dhHumanPatch());render();
});
window.addEventListener('storage',e=>{if(e.key==='egghill-digital-humans-v1'&&!__dhSyncing)window.dispatchEvent(new CustomEvent('egghill:humans-changed'))});
