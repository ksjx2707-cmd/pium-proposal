const PF={'피부과':'강남언니 · 바비톡 · 모두닥 · 굿닥','성형외과':'강남언니 · 바비톡 · 모두닥','치과':'모두닥 · 굿닥','한의원':'모두닥 · 굿닥','안과':'모두닥 · 굿닥','산부인과':'똑닥 · 굿닥 · 모두닥','정형외과':'똑닥 · 굿닥 · 모두닥','소아청소년과':'똑닥 · 굿닥','이비인후과':'똑닥 · 굿닥','내과':'똑닥 · 굿닥','가정의학과':'똑닥 · 굿닥'};
const $=i=>document.getElementById(i);
const ALIAS={"소아과":"소아청소년과","비뇨기과":"비뇨의학과","정신과":"정신건강의학과","정신의학과":"정신건강의학과","마취통증의학과":"통증의학과","한방병원":"한의원","치과의원":"치과","피부과의원":"피부과"};
function josa(w,p){const c=w.trim().slice(-1).charCodeAt(0)-0xAC00;const has=c>=0&&c<11172?c%28>0:false;return w+(has?p[0]:p[1])}
const esc=s=>s.replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const st={D:'',H:'',R:'',N:'',V:''};  // V: '1'이면 A4 1장 요약
const SHARE_BASE='https://ksjx2707-cmd.github.io/pium-proposal/';
const H_KEY='pg_hospitals_v1';
const loadH=()=>{try{const a=JSON.parse(localStorage.getItem(H_KEY)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
const syncHList=()=>{};
const showHDrop=(q='')=>{
  const d=$('hDrop');if(!d||document.body.classList.contains('share-mode'))return;
  const k=q.trim().toLowerCase();
  if(!k){d.hidden=true;d.innerHTML='';return}
  const hits=loadH().filter(x=>x.H.toLowerCase().startsWith(k));
  if(!hits.length){d.hidden=true;d.innerHTML='';return}
  d.innerHTML=hits.slice(0,8).map(x=>`<div class="hd-it" data-h="${esc(x.H)}"><div><b>${esc(x.H)}</b><span>${esc(x.D||'공통')}${x.R?' · '+esc(x.R):''}</span></div><button type="button" class="hd-del" data-del="${esc(x.H)}" title="기록 삭제">×</button></div>`).join('');
  d.hidden=false;
};
const applyH=h=>{
  const hit=loadH().find(x=>x.H===h);if(!hit)return;
  st.H=hit.H;$('iH').value=hit.H;
  for(const f of ['D','R','N']){st[f]=hit[f]||'';$('i'+f).value=st[f]}
  if($('hDrop'))$('hDrop').hidden=true;
  render();
};
const saveH=()=>{if(!st.H||document.body.classList.contains('share-mode'))return;try{const list=loadH().filter(x=>x.H!==st.H);list.unshift({H:st.H,D:st.D,R:st.R,N:st.N,t:Date.now()});localStorage.setItem(H_KEY,JSON.stringify(list.slice(0,200)))}catch(e){}};
function render(){
  const ALL='모든 병원',D=st.D||'병원',key=DEPTS[D]?D:(ALIAS[D]||''),d=DEPTS[key]||GENERIC;
  const v={D:esc(D),H:esc(st.H),R:esc(st.R||'우리 동네'),rp:st.R?esc(st.R)+'에서 ':'',N:esc(st.N),dt:st.H&&!/[?&]share=1/.test(location.search)?(t=>`${t.getFullYear()}년 ${t.getMonth()+1}월 ${t.getDate()}일`)(new Date()):'',k:d.k,k2:d.k2,t:d.t,tm:d.tm,g:d.g||d.k+' 안내 글 있음',kw:d.kw||d.k,pt:st.D?esc(D)+' ':'',one:st.D?esc(D):'같은 진료과는',pf:PF[key||D]||'굿닥 등 병원 플랫폼',pl:(PF[key||D]||'굿닥 · 모두닥 · 똑닥').split(' · ').slice(0,3).join(' · '),k2q:st.D?d.k2:'증상을',why:st.D?d.k:'증상',SVC};
  // '과와': 받침 있으면 '과', 없으면 '와'
  $('deck').innerHTML=(st.V?[onePage(d,v)]:pages(d,v)).map((p,i)=>p.replace(/\{(\w+)(?::(..))?\}/g,(m,a,b)=>v[a]===undefined?m:(b?josa(v[a],b):v[a])).replace('<span>#</span>',`<span>${p2(i+1)}</span>`)).join('');
  document.querySelectorAll('#deck img').forEach(im=>{const m=im.getAttribute('src').match(/^@(\w+)@$/);if(m)im.src=IMG[m[1]]});
  // 병원명이 입력된 경우 모든 페이지에 은은한 전용 워터마크 표시
  if(st.H){const wm=`PIUM GEO · ${st.H} 전용`;document.querySelectorAll('#deck .s, #deck .o1').forEach(s=>{s.dataset.wm=wm})}
  document.querySelectorAll('#chips button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===(st.D?key:ALL)));
  $('msg').textContent=!st.D?'어느 병원에나 제출할 수 있는 기본 제안서입니다. 진료과를 고르면 해당 과 내용으로 바뀝니다.':key?`${D} 내용으로 바뀌었습니다. ${st.H?'':'병원명을 넣으면 ‘원장님 귀중’ 앞에 표시됩니다.'}`:`${D}: 목록에 없는 진료과라 공통 질문으로 채웠습니다. 질문 예시를 확인해 주세요.`;
  // 병원명과 고른 진료과가 다르면 알려 줍니다 (앞 병원 이름이 남은 채 보내는 실수 방지)
  const other=Object.keys(DEPTS).find(x=>st.H.includes(x)&&x!==key),mis=st.H&&other&&!(key&&st.H.includes(key));
  if(mis)$('msg').textContent=`확인해 주세요. 병원명은 ‘${st.H}’인데 진료과는 ‘${st.D||'모든 병원'}’입니다.`;
  $('msg').classList.toggle('warn',!!mis);
  $('pg').textContent=st.V?'@page{size:210mm 297mm;margin:0}':'@page{size:1440px 810px;margin:0}';
  document.querySelectorAll('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.V));
  document.title=`PIUM_GEO_${(st.H||(st.D?D:'공통')).replace(/[\\/:*?"<>|\s]+/g,'_')}_제안서${st.V?'_1장요약':''}`;
}
function fit(){const w=document.documentElement.clientWidth;$('deck').style.zoom=Math.min(1,(w-(w<700?0:40))/(st.V?794:1440));$('deck').style.width=(st.V?794:1440)+'px'}
$('chips').innerHTML=['모든 병원',...Object.keys(DEPTS)].map(x=>`<button type="button">${x}</button>`).join('');
$('chips').onclick=e=>{if(e.target.tagName==='BUTTON'){st.D=e.target.textContent==='모든 병원'?'':e.target.textContent;$('iD').value=st.D;render()}};
for(const k of ['D','H','R','N'])$('i'+k).oninput=e=>{
  st[k]=e.target.value.trim();
  if(k==='H'){showHDrop(st.H);const hit=loadH().find(x=>x.H===st.H);if(hit){for(const f of ['D','R','N']){if(hit[f]!==undefined){st[f]=hit[f];$('i'+f).value=hit[f]}}}}
  render();
};
$('iH').addEventListener('focus',()=>showHDrop($('iH').value));
$('iH').addEventListener('click',()=>showHDrop($('iH').value));
if($('hDrop'))$('hDrop').addEventListener('mousedown',e=>{
  const del=e.target.closest('[data-del]');
  if(del){e.preventDefault();const name=del.dataset.del;localStorage.setItem(H_KEY,JSON.stringify(loadH().filter(x=>x.H!==name)));showHDrop($('iH').value);return}
  const it=e.target.closest('[data-h]');
  if(it){e.preventDefault();applyH(it.dataset.h)}
});
document.addEventListener('click',e=>{if($('hDrop')&&!e.target.closest('.h-wrap'))$('hDrop').hidden=true});
for(const k of ['D','H','R','N'])$('i'+k).addEventListener('blur',()=>{saveH();if(k==='H')setTimeout(()=>{if($('hDrop'))$('hDrop').hidden=true},160)});
$('mode').onclick=e=>{if(e.target.tagName==='BUTTON'){st.V=e.target.dataset.v;render();fit();scrollTo(0,0)}};
const clearAll=(keepMsg=false)=>{for(const k of ['D','H','R','N']){st[k]='';$('i'+k).value=''}if(location.search&&history.replaceState)history.replaceState(null,'',location.pathname);const prev=keepMsg?$('msg').textContent:'';render();if(keepMsg&&prev)$('msg').textContent=prev};
$('go').onclick=()=>{saveH();if(window.claude&&claude.use){savePdf()}else{const done=()=>{window.removeEventListener('afterprint',done);clearAll()};window.addEventListener('afterprint',done);window.print()}};
const u=new URLSearchParams(location.search);
const isReload=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0]&&performance.getEntriesByType('navigation')[0].type==='reload');
if(isReload&&u.get('share')!=='1'&&location.search&&history.replaceState){history.replaceState(null,'',location.pathname)}else{for(const k of ['D','H','R','N','V'])if(u.get(k)){st[k]=u.get(k)}}
for(const k of ['D','H','R','N'])$('i'+k).value=st[k];
render();fit();syncHList();addEventListener('resize',fit);
// 페이지가 새 버전으로 바뀌어도 입력하던 내용을 지킵니다
const hot=window.claude&&claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({...st}));
if(hot&&hot.ready)hot.ready(s=>{if(!s)return;for(const k in st)if(typeof s[k]==='string')st[k]=s[k];for(const k of ['D','H','R','N'])$('i'+k).value=st[k];render();fit()});
$('clr').onclick=()=>clearAll();
if($('shareBtn'))$('shareBtn').onclick=()=>{saveH();const enc=s=>s.replace(/\s+/g,'+').replace(/[^0-9A-Za-z가-힣ㄱ-ㅎㅏ-ㅣ_+-]/g,encodeURIComponent);const p=['share=1'];for(const k of ['D','R','N','V','H'])if(st[k])p.push(`${k}=${enc(st[k])}`);const url=SHARE_BASE+'?'+p.join('&');const after=()=>{clearAll(true);$('msg').textContent='가격을 뺀 소개용 공유 링크를 복사했습니다 (비번 3088 · 입력 칸을 비웠습니다): '+url;$('msg').classList.remove('warn')};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(after).catch(()=>{prompt('아래 링크를 복사해 주세요 (비밀번호: 3088)',url);clearAll()})}else{prompt('아래 링크를 복사해 주세요 (비밀번호: 3088)',url);clearAll()}};
// 공유 모드(?share=1): 편집 막대 숨김 + 복사·우클릭·인쇄/저장 차단
if(u.get('share')==='1'){
  document.body.classList.add('share-mode');
  const blk=e=>e.preventDefault();
  for(const ev of ['contextmenu','copy','cut','selectstart','dragstart'])document.addEventListener(ev,blk);
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['c','s','p','u','a'].includes(e.key.toLowerCase()))e.preventDefault()});
}
// 인터넷 공유 링크(github.io 등)에서는 4자리 비밀번호 확인 후 즉시 표시
(function(){const isLocal=location.protocol==='file:'||location.hostname==='localhost'||location.hostname==='127.0.0.1';const need=(!isLocal||u.get('lock')==='1')&&sessionStorage.getItem('pg_ok')!=='1';if(!need)return;const g=$('gate'),ip=$('gpw'),er=$('gerr');if(!g||!ip)return;document.body.classList.add('locked');g.hidden=false;const chk=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0)===2800534518};const unlock=()=>{const v=ip.value.trim();if(chk(v)){sessionStorage.setItem('pg_ok','1');g.hidden=true;document.body.classList.remove('locked');fit()}else{er.textContent='비밀번호가 일치하지 않습니다. 안내받으신 4자리를 확인해 주세요.';ip.value='';ip.focus()}};ip.oninput=()=>{er.textContent='';if(ip.value.trim().length===4)unlock()};ip.onkeydown=e=>{if(e.key==='Enter')unlock()};$('gok').onclick=unlock;setTimeout(()=>ip.focus(),60)})();
// 칸을 처음 누르면 전체 선택: 바로 입력하면 앞 내용이 바뀝니다
for(const k of ['D','H','R','N']){const i=$('i'+k);let first=false;i.onfocus=()=>{first=true;i.select()};i.onmouseup=e=>{if(first){e.preventDefault();first=false}}}
