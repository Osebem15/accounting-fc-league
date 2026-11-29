// ===== CONFIG: Supabase → Project Settings → API =====
const SUPABASE_URL='https://yyqrlurxgndkbtqopyap.supabase.co';
const SUPABASE_ANON_KEY='sb_publishable_weJ35CFJquRhkJFFQy5TmQ_L--5ThBS';
// ======================================================
const CONFIGURED=!SUPABASE_URL.includes('YOUR-PROJECT');
const sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const IC={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',bars:'<path d="M5 20V10M12 20V4M19 20v-7"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',trophy:'<path d="M8 4h8v6a4 4 0 01-8 0zM8 6H4v1a4 4 0 004 4M16 6h4v1a4 4 0 01-4 4M12 14v4M8 21h8"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 010 7M18 14.5c2.2.6 3.5 2.4 3.5 5.5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',pin:'<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9a3 3 0 00-5 1c0 3 5 1.5 5 4.5a3 3 0 01-5 1M12 6.5v11"/>',ticket:'<path d="M3 8a2 2 0 002-2h14a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2H5a2 2 0 00-2-2v-2a2 2 0 000-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>'};
$$('[data-ic]').forEach(e=>e.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[e.dataset.ic]+'</svg>');

// ===== state =====
let NAMES=[],ID={},NM={},lastKey='',first=true,isOrg=false,seq=0;
let S={matches:[],fixtures:[]},selFix=null;
const orgOn=()=>isOrg&&$('#tg').getAttribute('aria-checked')==='true';
const ini=n=>{const w=n.split(/[\s_.-]+/).filter(Boolean);return(w.length>1?w[0][0]+w[1][0]:n.replace(/[^A-Za-z0-9]/g,'').slice(0,2)).toUpperCase()};
const col=n=>'hsl('+(NAMES.indexOf(n)*47%360)+' 55% 34%)';
const mono=n=>{const s=el('span','mono',ini(n));s.style.background=col(n);return s};
const shield=t=>{const d=document.createElement('div');d.innerHTML='<svg class="sh" viewBox="0 0 62 70" aria-hidden="true"><path d="M31 3 57 11v23c0 17-12 28-26 33C17 62 5 51 5 34V11z" fill="#0f1c24" stroke="#34D399" stroke-opacity=".55" stroke-width="2"/><text x="31" y="45" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="28" fill="#fff"></text></svg>';d.querySelector('text').textContent=t;return d.firstChild};
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('s');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('s'),2600)};
const fail=(e,m)=>{console.error(e);toast(m+': '+(e.message||e))};

// ===== table =====
function table(){const t={};NAMES.forEach(n=>t[n]={n,p:0,w:0,d:0,l:0,gf:0,ga:0,gd:0,pts:0});
S.matches.forEach(m=>{const H=t[m.h],A=t[m.a];H.p++;A.p++;H.gf+=m.hs;H.ga+=m.as;A.gf+=m.as;A.ga+=m.hs;
if(m.hs>m.as){H.w++;A.l++;H.pts+=3}else if(m.hs<m.as){A.w++;H.l++;A.pts+=3}else{H.d++;A.d++;H.pts++;A.pts++}});
return Object.values(t).map(r=>(r.gd=r.gf-r.ga,r)).sort((a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf||a.n.localeCompare(b.n,undefined,{numeric:true}))}
const sg=n=>n>0?'+'+n:String(n);
function renderTable(){const tb=$('#tb');tb.textContent='';table().forEach((r,i)=>{const tr=el('tr');
tr.append(el('td','pos'+(i<4?' top':''),i+1));
const c=el('td','l'),p=el('div','pl');p.append(mono(r.n),el('span',null,r.n));c.append(p);tr.append(c);
[r.p,r.w,r.d,r.l,r.gf,r.ga,sg(r.gd)].forEach((v,i)=>tr.append(el('td',i===4||i===5?'x':null,v)));
tr.append(el('td','pts',r.pts));tb.append(tr)})}
function renderPlayers(){$('#pc').textContent=NAMES.length;const b=$('#pl');b.textContent='';b.style.setProperty('--rows',Math.ceil(NAMES.length/3));NAMES.forEach((n,i)=>{const d=el('div');d.append(el('b',null,'#'+String(i+1).padStart(2,'0')),el('span',null,n));b.append(d)})}
function renderFix(){const box=$('#fxl'),all=view==='fixtures',org=orgOn();box.textContent='';
const fx=S.fixtures.filter(f=>!f.played);if(!fx.length){box.append(el('p','empty','No fixtures posted yet'));return}
if(org)box.append(el('p','hint','Tap a fixture to enter its result'));
const mds=[...new Set(fx.map(f=>f.md))].sort((a,b)=>a-b);
(all?mds:mds.slice(0,1)).forEach(md=>{const L=fx.filter(f=>f.md===md),ko=L.find(f=>f.ko);
box.append(el('div','md','Matchday '+md+(ko?' · '+ko.ko:'')));
L.forEach(f=>{const r=el('div','res'+(org?' clk':'')+(org&&f.id===selFix?' sel':''));r.append(el('span','rh',f.h),el('span','pill vsp','VS'),el('span',null,f.a));
if(org){r.dataset.fid=f.id;r.tabIndex=0;r.setAttribute('role','button')}box.append(r)})})}
function renderResults(){const box=$('#rl'),all=view==='results',ms=S.matches.slice().reverse();box.textContent='';
if(!ms.length)box.append(el('p','empty','No matches played yet'));
(all?ms:ms.slice(0,5)).forEach(m=>{const r=el('div','res');r.append(el('span','rh',m.h),el('span','pill',m.hs+' - '+m.as),el('span',null,m.a));box.append(r)});
$('#vall').hidden=all||!ms.length}
const renderAll=()=>{renderTable();renderFix();renderResults()};
const showStatus=m=>{const tb=$('#tb');tb.textContent='';const tr=el('tr'),td=el('td','empty',m);td.colSpan=10;tr.append(td);tb.append(tr)};

// ===== views =====
const VIEWS=['home','standings','fixtures','results','players','about'];let view='home';
function setView(v){view=VIEWS.includes(v)?v:'home';
$$('[data-v]').forEach(e=>e.hidden=!e.dataset.v.split(' ').includes(view));
$$('nav button').forEach(b=>{const on=b.dataset.go===view;b.classList.toggle('on',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
const L=$('#colL'),show=[...L.children].some(c=>!c.hidden);L.hidden=!show;$('#grid').classList.toggle('one',!show);renderResults();renderFix()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;e.preventDefault();const v=b.dataset.go;if(location.hash!=='#'+v)location.hash=v;else setView(v);scrollTo({top:0,behavior:'smooth'})});
addEventListener('hashchange',()=>setView(location.hash.slice(1)));

// ===== load from Supabase =====
function fillSelects(){[['hp','Home Player'],['ap','Away Player']].forEach(([id,ph])=>{const s=$('#'+id);s.textContent='';s.append(new Option(ph,''));NAMES.forEach(n=>s.append(new Option(n,n)))})}
function lock(a,b){a=$(a);b=$(b);const f=()=>{[...b.options].forEach(o=>o.disabled=!!o.value&&o.value===a.value);[...a.options].forEach(o=>o.disabled=!!o.value&&o.value===b.value)};a.onchange=b.onchange=f;return f}
const lockM=lock('#hp','#ap');
async function load(){const my=++seq;
const [p,m,f]=await Promise.all([
sb.from('players').select('id,gamer_tag'),
sb.from('matches').select('id,home_id,away_id,home_score,away_score').order('created_at').order('id'),
sb.from('fixtures').select('id,matchday,home_id,away_id,kickoff,played').order('matchday').order('id')]);
if(my!==seq)return;
if(p.error||m.error||f.error){fail(p.error||m.error||f.error,'Could not load league data');if(first)showStatus('Can’t reach the league server. Please try again shortly.');return}
NAMES=p.data.map(r=>r.gamer_tag).sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base',numeric:true}));
ID={};NM={};p.data.forEach(r=>{ID[r.gamer_tag]=r.id;NM[r.id]=r.gamer_tag});
S.matches=m.data.map(r=>({id:r.id,h:NM[r.home_id],a:NM[r.away_id],hs:r.home_score,as:r.away_score})).filter(x=>x.h&&x.a);
S.fixtures=f.data.map(r=>({id:r.id,md:r.matchday,h:NM[r.home_id],a:NM[r.away_id],ko:r.kickoff||'',played:r.played})).filter(x=>x.h&&x.a);
const key=NAMES.join('|');if(key!==lastKey){lastKey=key;fillSelects();renderPlayers();lockM()}
renderAll();first=false}
let lt;const reload=()=>{clearTimeout(lt);lt=setTimeout(load,150)};

// ===== organiser auth =====
function renderOrg(){const on=$('#tg').getAttribute('aria-checked')==='true';
$('#oh').hidden=on;$('#login').hidden=!on||isOrg;$('#ob').hidden=!on||!isOrg;$('#tlt').textContent=on?'ON':'OFF';renderFix()}
async function checkOrg(){const {data:{session}}=await sb.auth.getSession();isOrg=false;$('#lmsg').textContent='';
if(session){const r=await sb.from('organisers').select('user_id').eq('user_id',session.user.id).maybeSingle();isOrg=!!r.data;if(!isOrg)$('#lmsg').textContent='Signed in, but this account isn’t an organiser.'}
renderOrg()}
$('#tg').onclick=function(){this.setAttribute('aria-checked',this.getAttribute('aria-checked')!=='true');renderOrg()};
const toMail=u=>{u=u.trim().toLowerCase();return u.includes('@')?u:u+'@gamertag.local'};
$('#login').onsubmit=async e=>{e.preventDefault();const {error}=await sb.auth.signInWithPassword({email:toMail($('#em').value),password:$('#pw').value});$('#pw').value='';if(error)fail(error,'Login failed')};
$('#out').onclick=()=>sb.auth.signOut();
sb.auth.onAuthStateChange(()=>setTimeout(checkOrg,0));

// ===== organiser actions (RLS enforces who may write) =====
$('#post').onclick=async()=>{const h=$('#hp').value,a=$('#ap').value,x=$('#hs').value,y=$('#as').value;
if(!h||!a)return toast('Pick both players');if(h===a)return toast('A player can’t play themselves');
const hs=Number(x),as=Number(y);if(x===''||y===''||!Number.isInteger(hs)||!Number.isInteger(as)||hs<0||as<0||hs>99||as>99)return toast('Enter valid scores (0–99)');
const ins=await sb.from('matches').insert({home_id:ID[h],away_id:ID[a],home_score:hs,away_score:as});
if(ins.error)return fail(ins.error,'Post failed');
const fx=S.fixtures.find(f=>!f.played&&((f.h===h&&f.a===a)||(f.h===a&&f.a===h)));if(fx){const r=await sb.from('fixtures').update({played:true}).eq('id',fx.id);if(r.error)console.error(r.error)}
selFix=null;await load();$('#hs').value=$('#as').value='';$('#hp').value=$('#ap').value='';lockM();toast('Result posted: '+h+' '+hs+' - '+as+' '+a)};
$('#undo').onclick=async()=>{const m=S.matches[S.matches.length-1];if(!m)return toast('Nothing to undo');
const r=await sb.from('matches').delete().eq('id',m.id).select();if(r.error)return fail(r.error,'Undo failed');if(!r.data.length)return toast('Not allowed');
const fx=S.fixtures.slice().reverse().find(f=>f.played&&((f.h===m.h&&f.a===m.a)||(f.h===m.a&&f.a===m.h)));if(fx){const u=await sb.from('fixtures').update({played:false}).eq('id',fx.id);if(u.error)console.error(u.error)}
await load();toast('Removed: '+m.h+' '+m.hs+' - '+m.as+' '+m.a)};
const pickFix=r=>{const f=S.fixtures.find(x=>String(x.id)===r.dataset.fid);if(!f)return;selFix=f.id;
$('#hp').value=f.h;$('#ap').value=f.a;lockM();$('#hs').value=$('#as').value='';renderFix();
const i=$('#hs');i.scrollIntoView({behavior:'smooth',block:'center'});i.focus({preventScroll:true});toast(f.h+' vs '+f.a+': enter the score')};
$('#fxl').addEventListener('click',e=>{const r=e.target.closest('.res[data-fid]');if(r&&orgOn())pickFix(r)});
$('#fxl').addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const r=e.target.closest('.res[data-fid]');if(r&&orgOn()){e.preventDefault();pickFix(r)}});
$('#pubmd').onclick=async()=>{const msg=$('#bmsg');msg.textContent='';
const md=parseInt($('#bmd').value),ko=$('#bko').value.trim().slice(0,60)||null;
if(!(md>=1&&md<=99))return toast('Matchday must be 1–99');
const lines=$('#bulk').value.split('\n').map(x=>x.trim()).filter(Boolean);if(!lines.length)return toast('Enter at least one fixture');
const low={};NAMES.forEach(n=>low[n.toLowerCase()]=n);
const rows=[],seen=new Set(),errs=[];
lines.forEach((ln,i)=>{const L='Line '+(i+1)+': ',p=ln.split(/\s+(?:vs?\.?|-|–|—)\s+/i);
if(p.length!==2)return errs.push(L+'use "Home vs Away"');
const h=low[p[0].trim().toLowerCase()],a=low[p[1].trim().toLowerCase()];
if(!h||!a)return errs.push(L+'unknown player "'+(!h?p[0]:p[1]).trim()+'"');
if(h===a)return errs.push(L+'same player twice');
const dup=[h,a].find(n=>seen.has(n));if(dup)return errs.push(L+dup+' already plays this matchday');
seen.add(h);seen.add(a);rows.push({matchday:md,home_id:ID[h],away_id:ID[a],kickoff:ko})});
if(errs.length){msg.textContent=errs.join('\n');return toast('Fix '+errs.length+' line(s) first')}
const del=await sb.from('fixtures').delete().eq('matchday',md).eq('played',false);if(del.error)return fail(del.error,'Publish failed');
const ins=await sb.from('fixtures').insert(rows);if(ins.error)return fail(ins.error,'Publish failed');
$('#bulk').value='';await load();toast('Matchday '+md+' published ('+rows.length+' fixtures)')};
const copyText=(txt,msg)=>{const done=()=>toast(msg);
const fb=()=>{const t=document.createElement('textarea');t.value=txt;t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();ok?done():toast('Copy failed. Select the table manually')};
navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt).then(done,fb):fb()};
$('#wa').onclick=()=>{const rows=table(),n=S.matches.length,pad=(s,l)=>String(s).padEnd(l),w=Math.max(6,...rows.map(r=>r.n.length));
const lines=['#  '+pad('PLAYER',w)+' P  W  D  L  GD  PTS'].concat(rows.map((r,i)=>pad(i+1,2)+' '+pad(r.n,w)+' '+pad(r.p,2)+' '+pad(r.w,2)+' '+pad(r.d,2)+' '+pad(r.l,2)+' '+pad(sg(r.gd),3)+' '+r.pts));
const txt='*ACCOUNTING FC · FIFA LEAGUE (2026/27)*\n_Standings after '+n+(n===1?' match':' matches')+'_\n\n```'+lines.join('\n')+'```';
copyText(txt,'Standings copied. Paste in WhatsApp')};

$('#wamd').onclick=()=>{const fx=S.fixtures.filter(f=>!f.played);if(!fx.length)return toast('No fixtures to copy');
const md=Math.min(...fx.map(f=>f.md)),L=fx.filter(f=>f.md===md),ko=L.find(f=>f.ko);
copyText('*ACCOUNTING FC · MATCHDAY '+md+'*'+(ko?'\n_'+ko.ko+'_':'')+'\n\n'+L.map((f,i)=>(i+1)+'. '+f.h+' vs '+f.a).join('\n'),'Matchday copied. Paste in WhatsApp')};

// ===== init =====
setView(location.hash.slice(1));renderAll();
if(!CONFIGURED)toast('Add your Supabase URL and key in script.js');
else{showStatus('Loading standings…');load();checkOrg();
sb.channel('league').on('postgres_changes',{event:'*',schema:'public',table:'matches'},reload).on('postgres_changes',{event:'*',schema:'public',table:'fixtures'},reload).on('postgres_changes',{event:'*',schema:'public',table:'players'},reload).subscribe()}
