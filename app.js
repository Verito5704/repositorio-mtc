
function inflateRaw(src){
// puff-style raw DEFLATE decoder (RFC 1951)
let pos=0,bb=0,bc=0,out=[];
function bits(n){let v=bb;while(bc<n){v|=src[pos++]<<bc;bc+=8}bb=v>>n;bc-=n;return v&((1<<n)-1)}
function mk(len,n){const cnt=new Uint16Array(16),sym=new Uint16Array(n),off=new Uint16Array(16);
 for(let i=0;i<n;i++)cnt[len[i]]++;cnt[0]=0;for(let i=1;i<16;i++)off[i]=off[i-1]+cnt[i-1];
 for(let i=0;i<n;i++)if(len[i])sym[off[len[i]]++]=i;return{cnt,sym}}
function dec(h){let code=0,first=0,idx=0;for(let l=1;l<16;l++){code|=bits(1);const c=h.cnt[l];if(code-c<first)return h.sym[idx+(code-first)];idx+=c;first+=c;first<<=1;code<<=1}throw 'bad'}
const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],
 DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
let fl,fd;{const l=new Uint8Array(288);for(let i=0;i<144;i++)l[i]=8;for(let i=144;i<256;i++)l[i]=9;for(let i=256;i<280;i++)l[i]=7;for(let i=280;i<288;i++)l[i]=8;fl=mk(l,288);fd=mk(new Uint8Array(30).fill(5),30)}
function codes(lc,dc){for(;;){let s=dec(lc);if(s<256)out.push(s);else if(s===256)return;else{s-=257;const len=LB[s]+bits(LE[s]);const d=dec(dc);const dist=DB[d]+bits(DE[d]);for(let i=0;i<len;i++)out.push(out[out.length-dist])}}}
let last;do{last=bits(1);const t=bits(2);
 if(t===0){bb=0;bc=0;const len=src[pos]|src[pos+1]<<8;pos+=4;for(let i=0;i<len;i++)out.push(src[pos++])}
 else if(t===1)codes(fl,fd);
 else{const nl=bits(5)+257,nd=bits(5)+1,nc=bits(4)+4,ord=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],ln=new Uint8Array(320);
  for(let i=0;i<nc;i++)ln[ord[i]]=bits(3);const lh=mk(ln,19);let i=0;const L=new Uint8Array(320);
  while(i<nl+nd){let s=dec(lh);if(s<16)L[i++]=s;else{let p=0,r;if(s===16){p=L[i-1];r=3+bits(2)}else if(s===17)r=3+bits(3);else r=11+bits(7);while(r--)L[i++]=p}}
  codes(mk(L.subarray(0,nl),nl),mk(L.subarray(nl,nl+nd),nd))}
}while(!last);
return Uint8Array.from(out)}

const R=window.__R;const D=R.D||JSON.parse(new TextDecoder().decode(inflateRaw(Uint8Array.from(atob(R.Z),c=>c.charCodeAt(0)))));const IM=R.IM,Q=R.Q;
Q.forEach(q=>{q.dk=q.m;if(q.m==='d2')q.m='d1'});
const HID={gm:1,d2:1};const DV0=D.filter(d=>!HID[d.k]).sort((a,b)=>(b.k==='sd')-(a.k==='sd'));{const a=DV0.findIndex(d=>d.k==='su'),b=DV0.findIndex(d=>d.k==='pt');if(a>=0&&b>=0){const x=DV0.splice(a,1)[0];DV0.splice(DV0.findIndex(d=>d.k==='pt')+1,0,x)}}const DV=DV0.filter(d=>Q.some(q=>q.m===d.k));const MN={};D.forEach(d=>MN[d.k]=d.n);
Q.forEach((q,i)=>{q.id=q.m+':'+q.q.slice(0,40)+':'+i});
let mem={};const SK='mtc_repo_v1';
function ld(){try{return JSON.parse(localStorage.getItem(SK))||{}}catch(e){return mem}}
function sv(s){mem=s;try{localStorage.setItem(SK,JSON.stringify(s))}catch(e){}}
let S=ld();S.q=S.q||{};S.th=S.th||'';S.seen=S.seen||{};try{if(!S.nuv2){const nm={0:0,1:0,2:3,3:3,4:3,5:3,6:3,7:3,8:1,9:2,10:1,11:1,12:3,13:2,14:4,15:5,16:6,17:7,18:8};const nd=D.findIndex(x=>x.k==='nu');const ns={};Object.keys(S.seen).forEach(k=>{const[a,b2]=k.split(':');if(+a===nd){ns[a+':'+(nm[+b2]??b2)]=1}else ns[k]=S.seen[k]});S.seen=ns;if(S.last&&S.last.di===nd)S.last.si=nm[S.last.si]??0;S.nuv2=1;localStorage.setItem(SK,JSON.stringify(S))}}catch(e){}
function applyTh(){const r=document.documentElement;if(S.th)r.setAttribute('data-theme',S.th);else r.removeAttribute('data-theme')}
applyTh();
const $=s=>document.querySelector(s);
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const IDX=[];
D.forEach((d,di)=>d.s.forEach((s,si)=>{const tp=document.createElement('template');tp.innerHTML=s.h;let cur='';
 tp.content.querySelectorAll('h3,h4,[data-b]').forEach(el=>{const tx=el.textContent.replace(/\s+/g,' ').trim();if(/^H[34]$/.test(el.tagName))cur=tx;if(el.dataset.b==null||tx.length<2)return;
  IDX.push({di,si,b:+el.dataset.b,h:cur,t:tx,n:norm(tx+' '+cur+' '+s.t)})})}));
const META={su:['輸','Los 5 puntos Shu de cada meridiano: pozo, manantial, arroyo, río y mar','#2e7d6b'],gz:['詞','Términos clave de la MTC explicados en una línea','#6d5bd0'],tf:['推','Fundamentos del Tui Na: elementos, familias de técnicas y estructura de la sesión','#b4541e'],tx:['拿','Las 20 técnicas de Tui Na: manual y detalle de cada maniobra con fotos','#c0702a'],tp:['痛','Protocolos de Tui Na para cervical, hombro y lumbar, con fichas de consulta rápida','#9a4a2a'],rt:['道','Cuatro capas para ordenar todo el material: base, causas, diagnóstico y tratamiento','#6d5bd0'],d1:['診','San Bao, Yin Yang, Zang Fu, patogenia, cuatro métodos y Ba Gang','#04788a'],d2:['證','Patogenia, cuatro métodos y Ba Gang','#059cb2'],gl:['舌','Observación de la lengua','#20a3b5'],mx:['灸','Artemisa y calor terapéutico','#db6a26'],vt:['罐','Ventosas, fuego y licor medicinal','#d9891a'],pg:['實','Elegí lo que ves en la lengua: síndrome, diagnóstico, acupuntura, moxa y dieta','#a23b72'],mt:['類','Puntos de todos los meridianos agrupados por lo que tratan','#0b7a6b'],mr:['經','Los 12 meridianos, Ren Mai y Du Mai: todos los puntos con foto','#0b7a6b'],nu:['食','Dietoterapia y estaciones','#059669'],fm:['藥','Plantas, síndromes y fórmulas Zhan-Fu','#7c5cc4'],ft:['草','Enciclopedia ilustrada de plantas','#4d8f3a'],sd:['症','Lengua, pulso, puntos y plantas de cada síndrome','#b0396b'],es:['辨','Diferenciación sindromática: síntomas, lengua, pulso, herbolaria y puntos','#2f6fa8'],pa:['病','Tratados de acupuntura por patología: puntos y técnica','#8a5a2b'],pt:['點','100 puntos guía, técnicas de punción y agujas','#c2413b'],nt:['養','Patrones, alimentos convenientes y 184 alimentos','#0f766e']};
const LBL={gl:'Glosodiagnóstico',d1:'Diagnóstico'};
const label=d=>LBL[d.k]||d.n;
// ------------- estado
let V={v:'home',di:0,si:0,b:null,tab:'leer',q:''};
const PAIR={gl:['gl','gm'],d1:['d1','d2']},PN={gl:'Massimino',gm:'Maciocia',d1:'Parte I',d2:'Parte II'},PG={gm:'gl',d2:'d1'};
function groupOf(di){const k=D[di].k;return PG[k]||k}
function nsec(k){return PAIR[k]?PAIR[k].reduce((a,x)=>a+D[dIdx(x)].s.length,0):D[dIdx(k)].s.length}
function dIdx(k){return D.findIndex(d=>d.k===k)}
// ------------- navegación
let COL={};const GO={};
function closeNav(){document.body.classList.remove('open')}
function goHome(){pushH();V.v='home';render()}
const HIST=[];
function pushH(){if(!V)return;const l=HIST[HIST.length-1];HIST.push({v:V.v,di:V.di,si:V.si,tab:V.tab,q:V.q,y:window.scrollY});if(HIST.length>40)HIST.shift()}
function goBack(){const h=HIST.pop();if(!h)return;if(h.v==='prac'){V={v:'prac'};render();return}V={v:h.v,di:h.di,si:h.si,b:null,tab:h.tab||'leer',q:h.q||''};render();setTimeout(()=>scrollTo(0,h.y||0),80)}
function openMat(di,si,tab){pushH();COL[groupOf(di)]=0;V={v:'mat',di,si:si||0,b:null,tab:tab||'leer',q:''};render()}
function openSec(di,si,b){pushH();COL[groupOf(di)]=0;V={v:'mat',di,si,b:b==null?null:b,tab:'leer',q:''};render()}

function xlGo(sec,key,mk){const di=D.findIndex(d=>d.k===(mk||'fm'));let si=0;
 if(sec){si=D[di].s.findIndex(s=>s.t.startsWith(sec));if(si<0){si=D[di].s.findIndex(s=>s.h.indexOf('data-title="'+sec)>=0);if(si<0)return;window.__ptab=sec}}
 const nk=norm(key);let b=null;
 const scan=(i)=>{const tp=document.createElement('template');tp.innerHTML=D[di].s[i].h;tp.content.querySelectorAll('[data-b]').forEach(el=>{if(b!=null)return;let m=false;
  if(el.tagName==='TR'){if(mk==='pt')return;const f=el.querySelector('td b');m=f&&norm(f.textContent)===nk}else if(el.tagName==='H4'){{const n=norm(el.textContent);m=n===nk||n.startsWith(nk+' ')}}
  if(m)b=+el.dataset.b});return b};
 if(sec){scan(si)}else{for(let i=0;i<D[di].s.length&&b==null;i++){if(scan(i)!=null){si=i}}}
 openSec(di,si,b);if(window.__ptab){const tt=window.__ptab;window.__ptab=null;setTimeout(()=>{const pn=[...document.querySelectorAll('#dc .tabp')].find(p=>(p.dataset.title||'').startsWith(tt));if(pn)revealTab(pn)},120)}}
function revealTab(el){const p=el&&el.closest&&el.closest('.tabp');if(p&&!p.classList.contains('on')){const w=p.parentElement;const bt=w.querySelector(':scope>.tbar>button[data-tab="'+p.dataset.tab+'"]');if(bt)bt.click()}}
document.addEventListener('click',e=>{const tb=e.target.closest&&e.target.closest('.stabs>.tbar>button');if(!tb)return;const w=tb.closest('.stabs');w.querySelectorAll(':scope>.tbar>button').forEach(x=>x.classList.toggle('on',x===tb));w.querySelectorAll(':scope>.tabp').forEach(p=>p.classList.toggle('on',p.dataset.tab===tb.dataset.tab))});
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('a.xs');if(x){e.preventDefault();const di=dIdx('pa');openMat(di,0);V.q=x.dataset.q;render();return}const o=e.target.closest&&e.target.closest('a.xo');if(o){e.preventDefault();const di=D.findIndex(d=>d.k===o.dataset.m);const si=D[di].s.findIndex(s=>s.t.startsWith(o.dataset.s));openSec(di,Math.max(si,0),+o.dataset.b);return}const a=e.target.closest&&e.target.closest('a.xl');if(a){e.preventDefault();xlGo(a.dataset.s,a.dataset.k,a.dataset.m)}});

// ---------- PREGUNTAR AL MATERIAL (offline)
const AS=new Set('que cual cuales como cuando donde quien quienes cuanto cuantos para por con sin sobre entre desde hasta hay son ser esta este esto estos estas ese esa eso unos unas uno una del los las les mis mas muy pero porque pues segun tiene tienen tengo puede pueden hace hacen hacer debe deben dime decime explica explicame explicar necesito quiero saber cosas algo todo toda todos todas como cual es se su sus lo le al un en el la de y o a no si ni ya me mi te tu fue ha han he haya ser sea mucho mucha muchos muchas demasiado'.split(' '));
const AK={q:'',m:''};
function aStem(t){return t.length>6?t.slice(0,t.length-2):t.length>4?t.replace(/(es|s)$/,''):t}
let AL=[],AIS=undefined;
async function aiInit(){if(AIS!==undefined)return AIS;try{AIS=(window.claude&&claude.use)?await claude.use('sample'):null}catch(e){AIS=null}return AIS}
function aiBox(){const out=$('#ar');if(!out||!AIS||!AL.length||$('#aib'))return;const d=document.createElement('div');d.id='aib';d.className='card';d.style.padding='12px 14px';d.innerHTML='<button class="btn" id="aigo" type="button">Responder con Claude usando estos pasajes</button><div id="aio" style="white-space:pre-wrap;margin-top:10px"></div><div id="aif" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"></div>';out.insertBefore(d,out.firstChild);$('#aigo').onclick=aiAsk}
async function aiAsk(){const o=$('#aio'),f=$('#aif'),btn=$('#aigo');const q=AK.q,P=AL.slice(0,12);f.innerHTML='';o.textContent='Pensando…';btn.disabled=true;
 const ctx=P.map((r,i)=>`[${i+1}] (${label(D[dIdx(groupOf(r.x.di))])} › ${D[r.x.di].s[r.x.si].t}${r.x.h&&r.x.h!==r.x.t?' › '+r.x.h.slice(0,60):''}) ${r.x.t.slice(0,650)}`).join('\n\n');
 const prompt=`Sos asistente de estudio de Medicina Tradicional China. Respondé en español rioplatense (con vos), claro y conciso, usando SOLO los pasajes de abajo, que son los apuntes de la persona. Citá las fuentes con [n] pegado a cada afirmación. Si los pasajes no alcanzan para responder bien, decilo y aclarás qué falta. No inventes datos clínicos, puntos ni dosis que no estén en los pasajes.\n\nPREGUNTA: ${q}\n\nPASAJES:\n${ctx}`;
 try{const r=await AIS(prompt,{onText:({text})=>{o.textContent=text},cache:false});o.textContent=r.text;
  const used=[...new Set([...r.text.matchAll(/\[(\d+)\]/g)].map(m=>+m[1]))].filter(n=>n>=1&&n<=P.length).sort((a,b)=>a-b);
  used.forEach(n=>{const x=P[n-1].x;const b=document.createElement('button');b.type='button';b.className='btn sec';b.style.cssText='font-size:12px;padding:4px 10px';b.textContent='['+n+'] '+label(D[dIdx(groupOf(x.di))])+' › '+D[x.di].s[x.si].t.slice(0,40);b.onclick=()=>openSec(x.di,x.si,x.b);f.appendChild(b)})}
 catch(e){o.textContent=e&&e.code==='not_granted'?'Esta página no tiene permiso para usar Claude.':e&&e.code==='rate_limited'?'Hiciste muchas consultas seguidas. Probá de nuevo en unos minutos.':'No pude redactar la respuesta ahora. Los pasajes de abajo siguen disponibles.'}
 btn.disabled=false}
function goAsk(){V={v:'ask'};render()}
function vAsk(){
 $('#m').classList.remove('wide');
 const opts='<option value="">Todos los materiales</option>'+DV0.map(d=>`<option value="${d.k}" ${AK.m===d.k?'selected':''}>${esc(label(d))}</option>`).join('');
 const ej=['¿Qué alimentos convienen en otoño?','¿Cómo se trata la mucosidad?','¿Qué es la deficiencia de Yin de Riñón?','¿Qué puntos se usan para el insomnio?','¿Cuándo no se usan ventosas?'];
 $('#m').innerHTML=`<div class="mh"><h1>Preguntar al material</h1></div><p class="mut">Escribí tu pregunta y te muestro los pasajes más relevantes de todos los materiales, con la sección de donde salen. Funciona sin internet y te lleva a lo que dicen tus apuntes. En la versión publicada en Claude, además, aparece un botón para que Claude redacte la respuesta usando solo esos pasajes.</p>
 <div class="card" style="padding:12px 14px"><form id="af"><input type="search" id="aq" placeholder="Ej.: ¿qué alimentos nutren el Yin de Riñón?" value="${esc(AK.q)}" autocomplete="off" style="width:100%;margin-bottom:8px"><div style="display:flex;gap:8px;flex-wrap:wrap"><select id="am" style="flex:1;min-width:160px">${opts}</select><button class="btn" type="submit">Preguntar</button></div></form>
 <div id="ae" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">${ej.map(x=>`<button type="button" class="btn sec" style="font-size:12px;padding:4px 10px">${esc(x)}</button>`).join('')}</div></div><div id="ar"></div>`;
 const run=()=>{AK.q=$('#aq').value;AK.m=$('#am').value;aRun()};
 $('#af').onsubmit=e=>{e.preventDefault();run()};
 $('#am').onchange=()=>{if($('#aq').value.trim())run()};
 $('#ae').querySelectorAll('button').forEach(b=>b.onclick=()=>{$('#aq').value=b.textContent;run()});
 if(AK.q.trim())aRun();else $('#aq').focus();
 aiInit().then(()=>{if(AIS&&V.v==='ask')aiBox()});
}
let RELAX=false;
function aRun(relax){RELAX=!!relax;
 const out=$('#ar');const toks=[...new Set(norm(AK.q).replace(/[^a-z0-9ñ ]/g,' ').split(/\s+/).filter(t=>t.length>1&&!AS.has(t)))];if(/\bno\s+(se\s+)?(usa|usan|usar|debe|deben|puede|pueden|conviene|corresponde)/.test(norm(AK.q))&&!toks.includes('contraindicaciones'))toks.push('contraindicaciones');
 if(!toks.length){out.innerHTML='<p class="mut">Escribí una pregunta con alguna palabra clave (por ejemplo: «insomnio», «Bazo», «mucosidad»).</p>';return}
 const SYN={contraindicacion:['evit','precaucion','no usar','no se usa','prohib','cuidado'],contraindicaciones:['evit','precaucion','no usar','no se usa','prohib','cuidado'],tratar:['trata','tratamiento','indicad'],tratamiento:['trata','indicad'],sintomas:['signo','manifestacion'],causa:['etiolog','origen','provoca'],dolor:['algia','duele'],insomnio:['sueno','dormir'],dormir:['insomnio','sueno'],comida:['aliment','dieta'],comer:['aliment','dieta'],alimentos:['aliment','dieta','comida'],dieta:['aliment','nutri'],tos:['pulmon','expectora'],miedo:['susto','riñon'],cansancio:['fatiga','astenia','deficiencia de qi'],frio:['yang','hielo'],calor:['fuego','yang'],transpiro:['sudor','sudoracion','hiperhidrosis','espontanea','nocturna'],transpiras:['sudor','sudoracion'],transpirar:['sudor','sudoracion','hiperhidrosis'],transpiracion:['sudor','sudoracion'],sudo:['sudor','sudoracion','hiperhidrosis'],sudar:['sudor','sudoracion'],sudores:['sudor','sudoracion'],sudoracion:['sudor','hiperhidrosis','espontanea','nocturna'],sudor:['sudoracion','hiperhidrosis','espontanea','nocturna'],mareo:['vertigo','mareos'],mareos:['vertigo'],hinchazon:['edema','humedad','retencion de liquidos'],hinchado:['edema','humedad'],gases:['distension','flatulencia','borborigmos'],panza:['abdomen','distension'],acidez:['reflujo','estomago'],estres:['estancamiento','higado'],nervios:['irritab','ansiedad','higado','corazon'],ansiedad:['shen','agitacion','corazon','palpitacion'],bochornos:['sofoco','calor vacio','yin'],sofocos:['calor vacio','yin'],menopausia:['yin','calor vacio'],jaqueca:['cefalea','migrana'],migrana:['cefalea','jaqueca'],estrenimiento:['constipacion','heces secas'],constipacion:['estrenimiento','heces secas'],cansado:['fatiga','astenia','deficiencia de qi'],debilidad:['astenia','vacio','deficiencia'],pelo:['cabello','alopecia'],sed:['sequedad','liquidos'],insomnio:['sueno','dormir','desvelo']};
 const st=toks.map(aStem),res=st.map((s0,k)=>{const sy=(SYN[toks[k]]||[]).map(x=>norm(x));return new RegExp('\\b(?:'+[s0,...sy].map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')')});
 const pool=IDX.filter(x=>!AK.m||groupOf(x.di)===AK.m);
 const N=pool.length;
 const hit=pool.map(x=>res.map(r=>r.test(x.n)));
 const df=st.map((_,k)=>hit.reduce((a,h)=>a+(h[k]?1:0),0));
 const idf=df.map(d=>Math.log(1+N/(1+d)));
 let sc=[];
 pool.forEach((x,i)=>{const h=hit[i];const m=h.filter(Boolean).length;if(!m)return;
  if(toks.length>=3&&m<2&&!RELAX)return;
  let s=0;const nt=norm(x.t),hd=norm(x.h+' '+D[x.di].s[x.si].t);
  h.forEach((on,k)=>{if(!on)return;const c=(nt.match(new RegExp('\\b'+st[k].replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'))||[]).length;s+=idf[k]*(1+Math.log(1+c))+(res[k].test(hd)?idf[k]*.6:0)});
  s*=Math.pow(m/toks.length,2)/Math.pow(Math.max(nt.length,120)/120,.35);
  sc.push({x,s})});
 sc.sort((a,b)=>b.s-a.s);
 const secs={};sc.slice(0,80).forEach(r=>{const k=r.x.di+':'+r.x.si;secs[k]=(secs[k]||0)+r.s});
 const top=Object.entries(secs).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k])=>k.split(':').map(Number));
 const seen=new Set(),list=[];
 for(const r of sc){const k=r.x.di+':'+r.x.si+':'+r.x.b;if(seen.has(k))continue;seen.add(k);list.push(r);if(list.length>=10)break}
 if(!list.length&&!RELAX&&toks.length>=2){aRun(true);return}AL=[];if(!list.length){out.innerHTML='<p class="mut">No encontré pasajes con esas palabras. Probá con otros términos o sin filtro de material.</p>';return}
 out.innerHTML=(RELAX?'<p class="mut">No encontré pasajes con todas las palabras; te muestro coincidencias parciales.</p>':'')+`<div class="nh" style="margin:14px 0 6px">Secciones donde más aparece</div><div style="display:flex;gap:6px;flex-wrap:wrap">${top.map(([di,si])=>`<button class="btn sec" style="font-size:12px;padding:4px 10px" data-d="${di}" data-s="${si}">${esc(label(D[groupOf(di)===D[di].k?di:dIdx(groupOf(di))]))} › ${esc(D[di].s[si].t.slice(0,48))}</button>`).join('')}</div><div class="nh" style="margin:16px 0 6px">Pasajes más relevantes</div>`+list.map((r,i)=>{const x=r.x;return `<div class="card res" data-i="${i}"><div class="src">${esc(label(D[dIdx(groupOf(x.di))]))} › ${esc(D[x.di].s[x.si].t)}${x.h&&x.h!==x.t?' › '+esc(x.h.slice(0,50)):''}</div><p>${hl(x.t,res)}</p></div>`}).join('');
 out.onclick=e=>{const b=e.target.closest('button[data-d]');if(b){openSec(+b.dataset.d,+b.dataset.s);return}const c=e.target.closest('.res');if(!c)return;const x=list[c.dataset.i].x;openSec(x.di,x.si,x.b)}; AL=list;if(AIS)aiBox();
}
function goPrac(mats){if(mats)P.mats=new Set(mats);P.sess=null;V={v:'prac'};render()}
function render(){const bk=document.getElementById('bk');if(bk)bk.hidden=!HIST.length;closeNav();nav();scrollTo(0,0);({home:vHome,mat:vMat,prac:vPracV,ask:vAsk})[V.v]();const tt=$('#tbt');if(tt)tt.textContent=V.v==='mat'?label(D[V.di]):V.v==='prac'?'Practicar':V.v==='ask'?'Preguntar':'Repositorio MTC'}
function nav(){
 const act=V.v==='mat'?groupOf(V.di):null;
 let h=`<button class="ni ${V.v==='home'?'on':''}" data-a="home"><span class="k">家</span><span class="t">Inicio</span></button><div class="nh">Materiales</div>`;
 const NG=[['Empezar',['rt','gz']],['Síndromes',['sd','es']],['Diagnóstico',['d1','gl','pg']],['Tratamiento',['pt','su','mr','mt','pa','mx','vt','tf','tx','tp']],['Plantas y nutrición',['fm','ft','nu','nt']]];
 const known=new Set(NG.flatMap(g=>g[1]));const extra=DV0.filter(d=>!known.has(d.k)).map(d=>d.k);if(extra.length)NG.push(['Otros',extra]);
 NG.forEach((g,gi)=>{const ds=g[1].map(k=>DV0.find(d=>d.k===k)).filter(Boolean);if(!ds.length)return;
  const hasAct=ds.some(d=>d.k===act);const open=GO[gi]!==undefined?GO[gi]:hasAct;
  h+=`<button class="ngh" data-a="grp" data-g="${gi}" aria-expanded="${open}"><span class="ar">${open?'▾':'▸'}</span>${esc(g[0])}<span class="c">${ds.length}</span></button>`;
  if(!open)return;
  ds.forEach(d=>{const on=act===d.k;const di=D.indexOf(d);
  h+=`<button class="ni ${on?'on':''}" aria-expanded="${on&&!COL[d.k]}" data-a="mat" data-d="${di}"><span class="k">${META[d.k][0]}</span><span class="t">${esc(label(d))}</span><span class="c">${nsec(d.k)}</span></button>`;
  if(on&&!COL[d.k]){const cd=D[V.di];
   h+='<div class="subs">';
   if(PAIR[d.k])h+=`<div class="apn">${PAIR[d.k].map(k=>`<button class="${cd.k===k?'on':''}" data-a="apn" data-d="${dIdx(k)}">${PN[k]}</button>`).join('')}</div>`;
   h+=cd.s.map((s,i)=>`<button class="si ${V.tab==='leer'&&i===V.si?'on':''}" data-a="sec" data-d="${V.di}" data-s="${i}">${i+1}. ${esc(s.t)}</button>`).join('')+'</div>'}})});
 h+=`<div class="nh">Práctica</div><button class="ni ${V.v==='prac'?'on':''}" data-a="prac"><span class="k">練</span><span class="t">Practicar</span><span class="c">${Q.length}</span></button>`+`<button class="ni ${V.v==='ask'?'on':''}" data-a="ask"><span class="k">問</span><span class="t">Preguntar al material</span></button>`;
 const nv=$('#nv'),st=nv.scrollTop;nv.innerHTML=h;nv.scrollTop=st;const a=nv.querySelector('.si.on');if(a)a.scrollIntoView({block:'nearest'})}
// ------------- INICIO

function seenN(k){return Object.keys(S.seen||{}).filter(x=>groupOf(+x.split(':')[0])===k).length}
function markSeen(){try{S.seen=S.seen||{};S.seen[V.di+':'+V.si]=1;S.last={di:V.di,si:V.si};sv(S)}catch(e){}}
function homeExtra(){let h='';const seen=Object.keys(S.seen||{}).length;const L=S.last&&D[S.last.di]&&D[S.last.di].s[S.last.si];
 if(L)h+=`<button class="cont" id="cont"><span class="mut">Continuar donde quedaste</span><b>${esc(label(D[dIdx(groupOf(S.last.di))]))} › ${esc(L.t)}</b></button>`;
 if(!seen)h+=`<div class="steps"><b>Primera vez acá</b><div class="chips"><button class="chip" id="st1">1 · Ruta de estudio</button><button class="chip" id="st2">2 · Glosario</button><button class="chip" id="st3">3 · Practicar</button></div></div>`;
 const nE=Q.filter(q=>{const s=stat(q);return s.t&&s.l===0}).length;
 if(nE)h+=`<button class="btn sec" id="perr" style="margin:8px 0">Repasar mis errores (${nE})</button>`;
 return h}
let GLM=null;
function glBuild(){if(GLM)return GLM;const items=[];(R.GL||[]).forEach((g,i)=>{if(g.inl===0)return;[g.t].concat(g.al||[]).forEach(a=>items.push([a,i]))});items.sort((a,b)=>b[0].length-a[0].length);
 const x=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const map={};items.forEach(p=>{if(map[p[0]]==null)map[p[0]]=p[1]});
 GLM={re:new RegExp('('+items.map(p=>x(p[0])).join('|')+')','g'),map};return GLM}
const WORDC=/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9_-]/;
function glossify(root){try{if(!root||!R.GL||D[V.di].k==='gz')return;const {re,map}=glBuild();const seen=new Set();
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||!n.nodeValue.trim()||p.closest('a,button,summary,h1,h2,h3,h4,th,script,style,.gt,svg,#pgapp,textarea,input,.mxw'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
 const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(n=>{const t=n.nodeValue;re.lastIndex=0;let m,last=0,frag=null;
  while((m=re.exec(t))){const a=m.index,b=a+m[0].length;if((a>0&&WORDC.test(t[a-1]))||(b<t.length&&WORDC.test(t[b])))continue;const i=map[m[1]];if(seen.has(i))continue;seen.add(i);
   if(!frag)frag=document.createDocumentFragment();frag.appendChild(document.createTextNode(t.slice(last,a)));const s=document.createElement('span');s.className='gt';s.dataset.g=i;s.textContent=m[0];frag.appendChild(s);last=b}
  if(frag){frag.appendChild(document.createTextNode(t.slice(last)));n.parentNode.replaceChild(frag,n)}})}catch(e){}}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('table.mx');if(!t)return;const info=t.closest('.mxw').previousElementSibling;if(!info||!info.classList.contains('mxinfo'))return;
 t.querySelectorAll('.hr,.hc').forEach(x=>x.classList.remove('hr','hc'));
 const th=e.target.closest('th.mxh2'),rl=e.target.closest('td.rl'),cell=e.target.closest('td.c');const j=th?th.dataset.j:(cell?cell.dataset.j:null);
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 if(j!=null){t.querySelectorAll('[data-j="'+j+'"]').forEach(x=>x.classList.add('hc'));const h=t.querySelector('th.mxh2[data-j="'+j+'"]');
  let np=0,ns=0,L='';t.querySelectorAll('tbody tr[data-r]').forEach(r=>{const c=r.querySelector('td.c[data-j="'+j+'"]');const k=c.classList.contains('p')?'p':c.classList.contains('s')?'s':'';if(!k)return;k==='p'?np++:ns++;L+='<span class="mxchip '+k+'">'+esc(r.querySelector('td.rl').textContent.replace(/^(\d+\.)/,'$1 '))+'</span>'});
  info.innerHTML='<h5>'+esc(h.querySelector('.v').textContent)+(h.querySelector('.b.on')?' · <span class="mxg"></span> está en los 100 puntos':'')+'</h5><span class="mxh">Se usa en '+(np+ns)+' afecciones: '+np+' como principal y '+ns+' como secundario.</span><br>'+L;return}
 if(rl&&rl.parentElement.dataset.r!=null){const r=rl.parentElement;r.classList.add('hr');let L='';r.querySelectorAll('td.c.p,td.c.s').forEach(c=>{const k=c.classList.contains('p')?'p':'s';L+='<span class="mxchip '+k+'">'+esc(t.querySelector('th.mxh2[data-j="'+c.dataset.j+'"] .v').textContent)+'</span>'});info.innerHTML='<h5>'+esc(rl.textContent)+'</h5>'+L}});
function gpop(){let p=document.getElementById('gpop');if(!p){p=document.createElement('div');p.id='gpop';p.hidden=true;document.body.appendChild(p)}return p}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const g=t.closest('.gt'),p=gpop();
 if(g){const x=R.GL[+g.dataset.g];p.innerHTML=`<b>${esc(x.t)}</b> <span class="mut">${esc(x.cat)}</span><p>${esc(x.d)}</p><div class="row"><button class="btn sec" data-gz="${g.dataset.g}">Ver en el glosario</button><button class="link" data-gx="1">Cerrar</button></div>`;p.hidden=false;return}
 const z=t.closest('[data-gz]');if(z){const x=R.GL[+z.dataset.gz];p.hidden=true;openSec(dIdx('gz'),x.si,x.b);return}
 if(t.closest('[data-gx]')||!t.closest('#gpop'))p.hidden=true});
function esn(g){const e=(R.ES||{})[g];if(!e)return '';const done=Object.keys(S.seen||{}).some(k=>groupOf(+k.split(':')[0])===g);const L={b:'Básico',i:'Intermedio',a:'Avanzado'}[e.l];
 return `<details class="esn"${done?'':' open'}><summary><b>Lo esencial</b> <span class="lvl lvl-${e.l}">${L}</span></summary><ul>${e.p.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul></details>`}
function examRev(s){if(P.mode!=='exam'||!s.log)return '';const bad=s.log.filter(x=>!x.ok);if(!bad.length)return '<p>¡Sin errores!</p>';
 return '<h3>Para repasar</h3>'+bad.map((x,i)=>`<div class="exp"><b>${esc(x.q.q)}</b><br>Tu respuesta: ${esc(x.my)}<br><b>Correcta: ${esc(x.q.t==='mc'?x.q.a:(x.q.a?'Verdadero':'Falso'))}</b>${x.q.e?'<br>'+esc(x.q.e):''}<br><button class="link" data-ex="${i}">Ver en el material →</button></div>`).join('')}
function vHome(){
 $('#m').classList.add('wide');
 let mastAll=0,seenAll=0;
 const cardsA=DV0.map(d=>{const di=D.indexOf(d);const qs=Q.filter(q=>q.m===d.k);let mast=0;qs.forEach(q=>{const s=stat(q);if(s.t)seenAll++;if(s.t&&s.l===1&&s.r>=2)mast++});mastAll+=mast;
  const ns=nsec(d.k);
  return {q:qs.length>0,h:`<div class="tomo" data-d="${di}" style="--ac:${META[d.k][2]}"><div class="bd"><div class="seal" aria-hidden="true">${META[d.k][0]}</div><div><h3>${esc(label(d))}</h3><p class="sub">${META[d.k][1]}<span class="sn"> · ${seenN(d.k)}/${ns} vistas</span></p></div></div>
  <div class="ft">${qs.length?`<div class="bar"><i style="width:${mast/qs.length*100}%"></i></div><span>${mast}/${qs.length}</span><button class="pb" data-p="${d.k}">Practicar</button>`:`<span>${ns} sección${ns==1?'':'es'} · solo lectura</span>`}</div></div>`}});
 $('#m').innerHTML=`<div class="sw"><input type="search" id="gs" placeholder="Buscar: insomnio, lengua pálida, hígado…" style="margin-bottom:10px" autocomplete="off"></div><div class="hero"><h1>¿Qué querés repasar hoy?</h1><p>${DV0.length} materiales · ${Q.length} preguntas de práctica · funciona sin internet.</p><button class="btn" id="prt">Ruta de estudio</button> <button class="btn sec" id="pask" style="margin-left:6px;color:#fff;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.8)">Preguntar al material</button> <button class="btn sec" id="pall" style="margin-left:6px;color:#fff;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.8)">Practicar con todo</button></div>${homeExtra()}
 <div id="gr"></div>
 <div id="cmapp"></div>
 <p class="mut"><b>Instalar en el celular o la tablet.</b> Guardá este archivo en el dispositivo y abrilo con Chrome o Safari; después usá «Añadir a pantalla de inicio». El progreso queda guardado en ese dispositivo.</p>`;
 $('#m').querySelectorAll('.tomo').forEach(c=>c.onclick=e=>{const p=e.target.closest('.pb');if(p){e.stopPropagation();goPrac([p.dataset.p]);return}openMat(+c.dataset.d)});
 $('#pall').onclick=()=>goPrac(DV.map(d=>d.k));
 $('#prt').onclick=()=>openMat(dIdx('rt'),0);
 if($('#cont'))$('#cont').onclick=()=>openSec(S.last.di,S.last.si);
 if($('#perr'))$('#perr').onclick=()=>{P.focus='err';goPrac(DV.map(d=>d.k))};
 if($('#st1'))$('#st1').onclick=()=>openMat(dIdx('rt'),0);
 if($('#st2'))$('#st2').onclick=()=>openMat(dIdx('gz'),0);
 if($('#st3'))$('#st3').onclick=()=>goPrac(['d1']);
 $('#gs').oninput=e=>vGlobal(e.target.value);$('#pask').onclick=goAsk;
 cmHome($('#cmapp'));
}
// ------------- MATERIAL
function vMat(){
 $('#m').classList.toggle('wide',D[V.di].k==='sd'||D[V.di].k==='pg');
 const d=D[V.di],g=groupOf(V.di),gd=D[dIdx(g)],hasQ=Q.some(q=>q.m===g);
 const s=d.s[V.si];
 $('#m').innerHTML=`<div class="crumb"><button data-h="1">Inicio</button> › ${esc(label(gd))}</div>
 <div class="mh"><h1>${esc(label(gd))}</h1>${hasQ?`<div class="seg"><button class="${V.tab==='leer'?'on':''}" data-t="leer">Leer</button><button class="${V.tab==='prac'?'on':''}" data-t="prac">Practicar</button></div>`:''}</div>
 <div id="mb"></div>`;
 $('.crumb button').onclick=goHome;
 $('#m').querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{if(b.dataset.t==='prac'){P.mats=new Set([g]);P.sess=null}V.tab=b.dataset.t;V.q='';document.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x===b));nav();vMatBody()});
 vMatBody();
}
let msq='';
function vMatBody(){
 const g=groupOf(V.di);
 if(V.tab==='prac'){$('#mb').innerHTML='';const keep=$('#m');vPrac($('#mb'));return}
 const d=D[V.di],s=d.s[V.si];
 $('#mb').innerHTML=`${esn(g)}<div class="sw"><input type="search" id="si" placeholder="Buscar en ${esc(label(D[dIdx(g)]))}: ej. qi de bazo, saburra…" value="${esc(V.q||'')}" autocomplete="off"></div>
 <details class="help"><summary>Cómo buscar</summary>Lo que escribas se busca como frase: <i>qi de bazo</i> trae solo los textos donde «qi» y «bazo» van juntos (también «qi del bazo»). Para combinar, separá con comas: <i>qi de bazo, lengua</i> trae solo los textos con las dos frases.</details>
 <div id="body"></div>`;
 $('#si').oninput=e=>{V.q=e.target.value;vBody()};
 vBody();
}
function printMod(){const d=D[V.di];const w=document.createElement('div');w.id='pmall';w.className='doc';w.innerHTML='<h1 class="pmt">'+esc(label(d))+'</h1>'+d.s.map((s,i)=>`<section class="pms"><h2>${i+1}. ${esc(s.t)}</h2>${s.h}</section>`).join('');w.querySelectorAll('img[data-i]').forEach(i=>{i.src=IM[i.dataset.i]});document.body.appendChild(w);const st=document.createElement('style');st.textContent='@page{size:A4;margin:10mm 10mm 10mm 22mm}';document.head.appendChild(st);document.body.classList.add('pm');const done=()=>{w.remove();st.remove();document.body.classList.remove('pm');removeEventListener('afterprint',done)};addEventListener('afterprint',done);setTimeout(()=>window.print(),80)}
function vBody(){
 const q=V.q||'',terms=q.split(',').map(x=>norm(x).replace(/\s+/g,' ').trim()).filter(x=>x.length>0);
 if(terms.length)return vResults(terms);
 const d=D[V.di],s=d.s[V.si];
 $('#body').innerHTML=`<div class="card doc" id="dc"><h2>${esc(s.t)}</h2><button class="btn sec pbtn" onclick="window.print()">Imprimir esta sección (A4 horizontal)</button><button class="btn sec pbtn" onclick="printMod()" style="margin-left:8px">Imprimir módulo completo (A4)</button>${s.h}</div>
 <div class="pn"><button class="btn sec" id="pv" ${V.si==0?'disabled':''}>← Anterior</button><button class="btn sec" id="nx" ${V.si>=d.s.length-1?'disabled':''}>Siguiente →</button></div>`;
 $('#dc').querySelectorAll('img[data-i]').forEach(i=>{i.src=IM[i.dataset.i]});
 $('#pv').onclick=()=>{V.si--;V.b=null;nav();vBody();scrollTo(0,0)};
 $('#nx').onclick=()=>{V.si++;V.b=null;nav();vBody();scrollTo(0,0)};
 sdInit();pgInit();markSeen();glossify($('#dc'));
 if(V.b!=null){const el=$('#dc').querySelector(`[data-b="${V.b}"]`);if(el){revealTab(el);setTimeout(()=>{el.scrollIntoView({block:'center'});el.classList.add('flash')},60)}V.b=null}
}

function pgInit(){const host=document.getElementById('pgapp'),hsub=document.getElementById('pgsub');if(!host&&!hsub)return;
const P={
NO:{n:'Lengua normal (sin patrón patológico)',p:'Mantener el equilibrio: regularidad en comidas, descanso y movimiento.',a:'No hace falta tratar por la lengua. Si hay síntomas, guiarse por el resto de los datos (pulso, interrogatorio).',m:'Sin indicación por la lengua.',f:['Alimentación variada, cocida y de estación','Cereales integrales, verduras, legumbres, proteínas moderadas'],e:['Excesos de fríos, fritos, azúcar y alcohol']},
QB:{n:'Deficiencia/Vacío (Xu) de Qi de Bazo (con humedad)',p:'Tonificar el Qi de Bazo y Estómago y fortalecer el transporte y transformación (Yun Hua).',a:'E-36, B-3, V-20, V-21, Ren-12, Ren-6 (tonificar). Si hay humedad: agregar B-9.',m:'Sí, indicada. Moxa suave sobre E-36, Ren-12, V-20 y Ren-6 (5 a 10 min en cada uno, 2 o 3 veces por semana).',f:['Arroz, mijo y avena bien cocidos (congee)','Calabaza, batata, zanahoria, papa','Pollo, legumbres bien cocidas, dátiles, jengibre'],e:['Crudos, helados y bebidas frías','Lácteos, azúcar y harinas refinadas','Comer apurado o picoteando']},
XU:{n:'Deficiencia/Vacío (Xu) de Sangre (Xue)',p:'Nutrir la Sangre; tonificar Bazo, Hígado y Corazón.',a:'B-6, E-36, V-17, V-20, V-18, Ren-4. Si hay insomnio o palpitaciones: C-7.',m:'Sí, si no hay signos de calor: E-36, V-17 y V-20. Con lengua roja o seca, evitarla.',f:['Hígado y carne roja, yema de huevo','Remolacha, espinaca y acelga cocidas','Lentejas, porotos negros, sésamo negro, dátiles, goji, caldo de huesos'],e:['Ayunos y dietas muy restrictivas','Té o café en exceso junto a las comidas','Crudos en exceso']},
YA:{n:'Deficiencia/Vacío (Xu) de Yang (Bazo y Riñón) con frío interno',p:'Calentar y tonificar el Yang; dispersar el frío.',a:'Du-4, V-23, Ren-4, Ren-6, E-36, R-7 (tonificar).',m:'Sí, es el tratamiento de elección. Moxa intensa en Ren-4, Ren-6, Du-4 y V-23; moxa sobre sal en Ren-8 (ombligo). 10 a 15 min por punto.',f:['Comidas calientes y cocidas: sopas, guisos, caldos','Cordero, pollo, nueces, castañas','Jengibre, canela, comino, puerro, cebolla de verdeo'],e:['Crudos, ensaladas y jugos helados','Lácteos fríos, helados','Frutas tropicales y cítricos en exceso']},
YI:{n:'Deficiencia/Vacío (Xu) de Yin (Riñón, Estómago o Pulmón)',p:'Nutrir el Yin y humectar; no dispersar.',a:'R-3, R-6, B-6, Ren-4, V-23. Si predomina Pulmón: P-7. Si predomina Estómago: E-36 y Ren-12 suaves.',m:'No, en general contraindicada. Con calor por vacío empeora el cuadro.',f:['Pera, manzana cocida, uva negra, banana','Tofu, huevo, sésamo negro, mariscos, pato, cerdo','Hongo blanco (Yin Er), trigo, cebada, caldos'],e:['Picantes, café y alcohol','Fritos, asados, cordero','Ayunos y trasnochar']},
YC:{n:'Deficiencia/Vacío (Xu) de Yin con calor por Vacío',p:'Nutrir el Yin y aclarar el calor por vacío.',a:'R-3, R-6, R-2, B-6, C-6, Ren-4 (tonificar; R-2 y C-6 suaves).',m:'No. Contraindicada: el calor por vacío se agrava.',f:['Pepino, apio, espárrago, pera, sandía en poca cantidad','Tofu, poroto mung, sésamo negro','Pato, mariscos, caldos suaves'],e:['Picantes, café, alcohol','Cordero, fritos y asados','Especias calientes (pimienta, canela en exceso)']},
CP:{n:'Calor pleno (Shi Re) en el Qi / Yang Ming',p:'Aclarar el calor y drenar el fuego; proteger los líquidos.',a:'IG-11, IG-4, E-44, Du-14 (dispersar). Sangría opcional en Du-14.',m:'No. Contraindicada con calor pleno.',f:['Pepino, sandía, melón, apio, lechuga, espinaca','Repollo, rabanito, poroto mung','Té verde, menta, mucha agua'],e:['Picantes, alcohol, café','Fritos, cordero y carne roja','Chocolate y comidas muy condimentadas']},
FC:{n:'Fuego de Corazón (calor en Corazón)',p:'Aclarar el Corazón, drenar fuego y calmar el Shen.',a:'C-8, C-7, MC-7, Ren-15, ID-2, V-15 (dispersar). Sangría opcional en C-9 o en los vasos sublinguales.',m:'No.',f:['Semilla de loto, poroto mung, pepino','Té de menta o de crisantemo','Verduras de hoja verde amargas (achicoria)'],e:['Café, alcohol, picantes','Chocolate y comidas pesadas de noche','Estimulantes en general']},
CH:{n:'Calor-humedad (Shi Re)',p:'Aclarar el calor y drenar la humedad.',a:'IG-11, E-44, B-9, E-40, Ren-9, V-22 (dispersar).',m:'No.',f:['Cebada perlada (Yi Yi Ren), poroto azuki y mung','Pepino, apio, rábano blanco, zapallito','Té verde, diente de león'],e:['Fritos, grasas y lácteos','Azúcar y dulces','Alcohol y picantes']},
HF:{n:'Humedad-frío / Humedad por Deficiencia/Vacío (Xu) de Bazo',p:'Fortalecer el Bazo, secar la humedad y calentar el Jiao medio.',a:'B-9, B-6, E-36, E-40, Ren-9, Ren-12, V-20, V-22.',m:'Sí, si predomina el frío (saburra blanca, muy lubricada): Ren-9, Ren-12, V-20 y E-36. Si hay calor, no.',f:['Cebada perlada, poroto azuki','Calabaza, zapallito, apio','Jengibre, cardamomo, sopas calientes y legumbres cocidas'],e:['Lácteos, azúcar y harinas refinadas','Frituras','Fríos y frutas tropicales (banana)']},
TN:{n:'Flema (Tan) / Humedad turbia',p:'Transformar la flema, secar la humedad y fortalecer el Bazo.',a:'E-40, B-9, Ren-12, V-20, MC-6 (dispersar E-40 y B-9; tonificar Ren-12 y V-20).',m:'Solo si es flema-frío (saburra blanca, lubricada). Con calor, no.',f:['Rábano, nabo, algas (kombu)','Jengibre, cebolla, ajo','Cáscara de mandarina (Chen Pi), pera cocida con jengibre'],e:['Lácteos y quesos','Grasas, frituras y embutidos','Dulces, helados y harinas refinadas']},
EX:{n:'Estancamiento de Sangre (Xue Yu)',p:'Activar la Sangre y eliminar el estancamiento; mover el Qi.',a:'B-10, V-17, H-3, IG-4, B-6, MC-6. Con venas sublinguales turgentes: sangría suave.',m:'Sí, si hay frío asociado. Con calor, no.',f:['Cúrcuma, cebolla, ajo, jengibre','Hongos shiitake y negros (Mu Er), azafrán','Remolacha, berenjena, algas'],e:['Fritos y grasas saturadas','Helados y bebidas frías','Exceso de sal y vida sedentaria']},
FR:{n:'Frío pleno / frío interno (Han)',p:'Dispersar el frío y calentar el interior.',a:'Ren-12, Ren-6, E-36, V-20, B-4.',m:'Sí, abundante. Ren-12, Ren-6, E-36, V-20, V-23. Moxa sobre jengibre en Ren-12 si hay dolor o diarrea.',f:['Caldos y guisos calientes','Jengibre fresco, canela, pimienta, cebolla de verdeo','Cordero, nueces'],e:['Todo lo frío o crudo','Bebidas heladas, lácteos fríos','Frutas frías (sandía, melón)']},
AL:{n:'Retención de alimentos (Shi Zhi) / estancamiento de Qi de Estómago e Intestino',p:'Promover la digestión, disipar el estancamiento y bajar el Qi de Estómago.',a:'Ren-12, E-21, E-36, E-44, MC-6, V-21.',m:'Neutra. Solo moxa suave en Ren-12 si hay frío.',f:['Espino (Shan Zha), rábano','Té de menta o de jengibre','Comidas simples, pequeñas y no tarde'],e:['Atracones y cenas pesadas','Grasas y frituras','Lácteos y dulces']},
VI:{n:'Viento interno / ascenso del Yang de Hígado',p:'Calmar el Hígado, apagar el viento y descender el Yang (nutrir Yin o Sangre si es la raíz).',a:'H-3, IG-4 (cuatro puertas), VB-34, VB-20, Du-20, Du-16, R-3 (si hay Yin vacío).',m:'No.',f:['Apio, pepino, algas, tofu','Té de crisantemo','Verduras verdes y sabor ácido suave (limón)'],e:['Alcohol, café, picantes','Grasas y comidas pesadas','Cordero y especias calientes']},
CT:{n:'Calor tóxico (Re Du)',p:'Aclarar el calor, eliminar la toxina y enfriar la Sangre.',a:'IG-11, IG-4, Du-14, V-40 (sangría). Sangría de los vasos sublinguales turgentes.',m:'No.',f:['Diente de león, bardana','Poroto mung, pepino, sandía','Té verde'],e:['Picantes, alcohol, carne roja','Fritos y azúcar','Comidas muy condimentadas']},
EY:{n:'Deficiencia/Vacío (Xu) de Qi y de Yin de Estómago',p:'Tonificar el Qi de Estómago y Bazo y nutrir el Yin de Estómago.',a:'E-36, B-6, Ren-12, V-21, B-3, R-3 (tonificar).',m:'Con cautela: moxa suave en E-36 y Ren-12 solo si no hay calor por vacío.',f:['Congee de arroz, caldos suaves','Papa, batata, calabaza, zanahoria','Huevo, pescado blanco, manzana o pera cocida'],e:['Picantes, café, alcohol','Fritos y crudos','Comer apurado, ayunos y comidas copiosas']},
HV:{n:'Calor-humedad de Hígado y Vesícula Biliar',p:'Aclarar el calor-humedad de Hígado y Vesícula Biliar; drenar el Hígado.',a:'VB-34, VB-24, H-2, V-19, B-9, VB-43 (dispersar).',m:'No.',f:['Amargos suaves: rúcula, achicoria, diente de león, alcaucil','Pepino, apio, cebada perlada','Té verde'],e:['Alcohol y fritos','Grasas, lácteos enteros y yemas fritas','Picantes']},
VF:{n:'Invasión externa de viento-frío (superficie / Tai Yang)',p:'Liberar la superficie y dispersar el viento-frío.',a:'V-12, P-7, IG-4, Du-16, V-13.',m:'Sí: moxa sobre V-12 y V-13.',f:['Té de jengibre fresco con cebolla de verdeo','Caldos calientes, congee con jengibre'],e:['Fríos, lácteos y crudos','Corrientes de aire frío']},
VC:{n:'Invasión externa de viento-calor',p:'Liberar la superficie y dispersar el viento-calor.',a:'IG-4, IG-11, P-11, Du-14, VB-20, P-7. Sangría en P-11 si hay dolor de garganta.',m:'No.',f:['Té de menta y de crisantemo','Pera, rabanito, caldos livianos','Mucha agua'],e:['Picantes, fritos, alcohol']},
XC:{n:'Deficiencia/Vacío (Xu) de Qi de Corazón con estancamiento de Sangre',p:'Tonificar el Qi de Corazón y activar la Sangre para desbloquear la circulación.',a:'V-15, C-7, MC-6, V-17, B-10, E-36.',m:'Sí, suave, si no hay calor: V-15, E-36 y Ren-6. Con calor, no.',f:['Avena, mijo, dátiles, nueces','Cúrcuma, cebolla, ajo, jengibre','Pescado azul y legumbres cocidas'],e:['Fritos y grasas saturadas','Exceso de sal','Café y alcohol']},
QH:{n:'Estancamiento de Qi de Hígado',p:'Mover el Qi de Hígado y aliviar el estancamiento.',a:'H-3, IG-4, VB-34, MC-6, H-14.',m:'No es necesaria.',f:['Cítricos y su cáscara, rabanito','Menta, albahaca, té de azahar','Verduras verdes'],e:['Alcohol y grasas','Comer apurado o enojado','Café en exceso']}
};
const M={
NO:{nat:'Normal',tc:'n',loc:'',tec:'u',mx:2,cf:''},
QB:{nat:'Deficiencia',tc:'n',loc:'Bazo y Estómago',tec:'t',mx:1,cf:'Cansancio, poco apetito, heces blandas, distensión después de comer. Pulso débil o blando.'},
XU:{nat:'Deficiencia',tc:'n',loc:'Corazón, Hígado y Bazo',tec:'t',mx:2,cf:'Mareo, visión borrosa, palpitaciones, insomnio, piel y uñas secas, menstruación escasa. Pulso fino.'},
YA:{nat:'Deficiencia',tc:'f',loc:'Bazo y Riñón',tec:'t',mx:1,cf:'Frío en cuerpo y extremidades, lumbalgia, heces sueltas, orina clara y abundante. Pulso profundo, lento y débil.'},
YI:{nat:'Deficiencia',tc:'n',loc:'Riñón, Estómago o Pulmón',tec:'t',mx:0,cf:'Calor de la tarde, sudor nocturno, boca y garganta secas, insomnio. Pulso fino y rápido.'},
YC:{nat:'Deficiencia con calor por Vacío',tc:'c',loc:'Riñón y Corazón',tec:'t',mx:0,dm:{'R-2':'d','C-6':'d'},cf:'Calor en palmas, plantas y pecho, sudor nocturno, mejillas rojas, insomnio. Pulso fino y rápido.'},
CP:{nat:'Exceso',tc:'c',loc:'Estómago e Intestino (Yang Ming)',tec:'d',mx:0,cf:'Fiebre alta, sed intensa de agua fría, sudor, estreñimiento. Pulso lleno y rápido.'},
FC:{nat:'Exceso',tc:'c',loc:'Corazón',tec:'d',mx:0,cf:'Insomnio, inquietud, úlceras en boca, palpitaciones, sed. Pulso rápido, más marcado en el Corazón.'},
CH:{nat:'Exceso',tc:'c',loc:'Bazo, Estómago o Intestino',tec:'d',mx:0,cf:'Pesadez, sed sin ganas de beber, heces pegajosas, orina oscura, irritabilidad. Pulso resbaladizo y rápido.'},
HF:{nat:'Mixto (deficiencia con humedad)',tc:'f',loc:'Bazo',tec:'t',mx:1,dm:{'B-9':'d','E-40':'d','Ren-9':'d','V-22':'d'},cf:'Pesadez de cuerpo y cabeza, heces blandas, distensión, sin sed. Pulso resbaladizo o lento.'},
TN:{nat:'Exceso sobre base de deficiencia',tc:'n',loc:'Bazo y Pulmón',tec:'d',mx:2,dm:{'Ren-12':'t','V-20':'t'},cf:'Expectoración, nódulos, opresión, mareo, náuseas. Pulso resbaladizo.'},
EX:{nat:'Exceso',tc:'n',loc:'Sangre (Hígado y Corazón)',tec:'d',mx:2,dm:{'B-6':'u'},cf:'Dolor fijo y punzante, peor de noche, cara oscura, coágulos en la menstruación. Pulso áspero.'},
FR:{nat:'Exceso',tc:'f',loc:'Jiao medio',tec:'u',mx:1,cf:'Dolor que mejora con calor, extremidades frías, sin sed, diarrea. Pulso profundo y tenso o lento.'},
AL:{nat:'Exceso',tc:'n',loc:'Estómago e Intestino',tec:'d',mx:2,cf:'Distensión y dolor epigástrico, eructos ácidos, rechazo a la comida, mal aliento. Pulso resbaladizo.'},
VI:{nat:'Mixto (exceso sobre base de deficiencia)',tc:'n',loc:'Hígado',tec:'d',mx:0,dm:{'R-3':'t'},cf:'Mareo, temblor, cefalea, irritabilidad, rigidez o entumecimiento. Pulso en cuerda.'},
CT:{nat:'Exceso',tc:'c',loc:'Corazón y Bazo',tec:'d',mx:0,cf:'Furúnculos, úlceras, dolor ardiente, fiebre, sed. Pulso rápido y lleno.'},
EY:{nat:'Deficiencia',tc:'n',loc:'Estómago y Bazo',tec:'t',mx:2,cf:'Poco apetito, boca seca, molestia epigástrica leve, náuseas. Pulso fino y rápido o débil.'},
HV:{nat:'Exceso',tc:'c',loc:'Hígado y Vesícula Biliar',tec:'d',mx:0,cf:'Dolor costal, sabor amargo, heces pegajosas, náuseas, ictericia leve. Pulso en cuerda y resbaladizo.'},
VF:{nat:'Exceso (externo)',tc:'f',loc:'Superficie (Tai Yang)',tec:'d',mx:1,cf:'Escalofríos, dolor de cabeza y nuca, sin sudor, estornudos. Pulso superficial y tenso.'},
VC:{nat:'Exceso (externo)',tc:'c',loc:'Superficie y Pulmón',tec:'d',mx:0,cf:'Fiebre con aversión al viento, garganta dolorida, sudor leve. Pulso superficial y rápido.'},
XC:{nat:'Mixto (deficiencia con estancamiento)',tc:'n',loc:'Corazón',tec:'t',mx:2,dm:{'B-10':'d','MC-6':'u'},cf:'Palpitaciones, opresión torácica, cansancio al esfuerzo, labios o uñas oscuras. Pulso débil o irregular.'},
QH:{nat:'Exceso',tc:'n',loc:'Hígado',tec:'d',mx:0,cf:'Irritabilidad, distensión en los costados, suspiros, tensión premenstrual. Pulso en cuerda.'}};
const PT={
'E-36':['Zusanli','Tonifica Qi y Sangre; fortalece Bazo y Estómago y regula la digestión.'],
'B-3':['Taibai','Punto Yuan de Bazo: tonifica el Qi de Bazo y elimina humedad.'],
'V-20':['Pishu','Shu dorsal de Bazo: tonifica el Bazo, transforma humedad y genera Sangre.'],
'V-21':['Weishu','Shu dorsal de Estómago: armoniza el Estómago y mejora la digestión.'],
'Ren-12':['Zhongwan','Mu de Estómago: tonifica y armoniza el Jiao medio.'],
'Ren-6':['Qihai','Mar del Qi: tonifica Qi y Yang y calienta el Jiao inferior.'],
'Ren-4':['Guanyuan','Tonifica el Qi original (Yuan), el Yin, el Yang y nutre la Sangre.'],
'Ren-8':['Shenque','Ombligo: se usa con moxa sobre sal para calentar el Yang.'],
'Ren-9':['Shuifen','Regula el agua: drena humedad y edema.'],
'Ren-15':['Jiuwei','Calma el Shen y regula el Corazón.'],
'B-9':['Yinlingquan','Punto Mar de Bazo: drena humedad y regula las vías del agua.'],
'B-6':['Sanyinjiao','Cruce de los tres Yin: nutre Yin y Sangre y tonifica Bazo, Hígado y Riñón.'],
'B-10':['Xuehai','Mar de la Sangre: activa y enfría la Sangre.'],
'B-4':['Gongsun','Armoniza el Jiao medio; abre el Chong Mai.'],
'V-17':['Geshu','Hui de la Sangre: nutre y activa la Sangre.'],
'V-18':['Ganshu','Shu dorsal de Hígado: nutre la Sangre y mueve el Qi de Hígado.'],
'V-19':['Danshu','Shu dorsal de Vesícula Biliar: drena calor-humedad de la VB.'],
'V-22':['Sanjiaoshu','Shu del Triple Calentador: regula las vías del agua y drena humedad.'],
'V-23':['Shenshu','Shu dorsal de Riñón: tonifica Yin, Yang y Jing de Riñón.'],
'V-15':['Xinshu','Shu dorsal de Corazón: aclara y calma el Corazón.'],
'V-12':['Fengmen','Dispersa el viento y libera la superficie.'],
'V-13':['Feishu','Shu dorsal de Pulmón: difunde y tonifica el Pulmón.'],
'V-40':['Weizhong','Mar de Vejiga: enfría la Sangre; se sangra en calor tóxico.'],
'C-6':['Yinxi','Punto Xi de Corazón: aclara el calor por vacío y detiene el sudor nocturno.'],
'C-7':['Shenmen','Punto Yuan de Corazón: calma el Shen y nutre la Sangre de Corazón.'],
'C-8':['Shaofu','Punto Ying de Corazón: aclara el fuego de Corazón.'],
'MC-6':['Neiguan','Abre el tórax, armoniza el Estómago y calma el Shen.'],
'MC-7':['Daling','Aclara el calor de Corazón y calma el Shen.'],
'ID-2':['Qiangu','Punto Ying de Intestino Delgado: aclara calor (úlceras bucales).'],
'IG-4':['Hegu','Punto Yuan: libera la superficie, dispersa viento, mueve el Qi y calma el dolor.'],
'IG-11':['Quchi','Mar de Intestino Grueso: aclara calor, enfría la Sangre y drena humedad-calor.'],
'E-21':['Liangmen','Regula el Qi de Estómago y disipa el estancamiento.'],
'E-40':['Fenglong','Punto Luo de Estómago: el principal para transformar la flema.'],
'E-44':['Neiting','Punto Ying de Estómago: aclara el calor de Estómago e Intestino.'],
'R-2':['Rangu','Punto Ying de Riñón: aclara el calor por vacío.'],
'R-3':['Taixi','Punto Yuan de Riñón: tonifica Yin y Yang de Riñón.'],
'R-6':['Zhaohai','Nutre el Yin de Riñón, calma el Shen y humecta la garganta.'],
'R-7':['Fuliu','Tonifica el Yang de Riñón y regula los líquidos.'],
'P-7':['Lieque','Libera la superficie y difunde el Qi de Pulmón.'],
'P-11':['Shaoshang','Punto Jing de Pulmón: se sangra en calor y dolor de garganta.'],
'H-2':['Xingjian','Punto Ying de Hígado: aclara el fuego de Hígado.'],
'H-3':['Taichong','Punto Yuan de Hígado: mueve el Qi, apaga el viento y nutre Sangre y Yin.'],
'H-14':['Qimen','Mu de Hígado: mueve el Qi de Hígado y armoniza.'],
'VB-20':['Fengchi','Dispersa viento externo e interno y despeja la cabeza.'],
'VB-24':['Riyue','Mu de Vesícula Biliar: drena calor-humedad de la VB.'],
'VB-34':['Yanglingquan','Mar de Vesícula Biliar: drena calor-humedad y relaja los tendones.'],
'VB-43':['Xiaxi','Punto Ying de Vesícula Biliar: aclara calor de VB y cabeza.'],
'Du-4':['Mingmen','Tonifica el Yang de Riñón y calienta el fuego vital.'],
'Du-14':['Dazhui','Aclara calor y libera la superficie.'],
'Du-16':['Fengfu','Dispersa viento interno y externo.'],
'Du-20':['Baihui','Eleva el Yang, calma el Shen y el viento interno.']};
const X={
QB:{df:'Del Yang de Bazo (más frío, extremidades frías, heces con restos de alimento, lengua más pálida y húmeda), de la humedad (saburra pegajosa y pesadez) y del hundimiento de Qi (prolapsos, cansancio al final del día).',fo:'Si Jun Zi Tang (Cuatro Caballeros); con humedad, Shen Ling Bai Zhu San.',ha:'Comer sentado, tibio y a horarios regulares; masticar bien; no estudiar ni discutir comiendo; ejercicio suave después de comer; evitar los crudos.',ev:'Las marcas de dientes y la hinchazón deben bajar, la lengua gana color y la saburra se afina.',ses:'2 sesiones por semana, retención de 20 a 30 min con técnica de tonificación; reevaluar a las 6 a 8 sesiones.'},
XU:{df:'Del Yin (lengua roja y sin saburra, calor y sequedad), del Qi (pálida pero húmeda e hinchada) y del estancamiento de Sangre (tono violáceo, dolor fijo).',fo:'Si Wu Tang (Cuatro Sustancias); con Corazón y Bazo, Gui Pi Tang.',ha:'Dormir antes de las 23 h, no sobreexigirse, comer proteína y verdes, cuidar las pérdidas de sangre (menstruación abundante).',ev:'La lengua pasa de pálida y seca a rosada y húmeda; mejoran mareo, palpitaciones y sueño.',ses:'1 o 2 sesiones por semana, tonificación suave y moxa si no hay calor; reevaluar a las 8 a 10 sesiones.'},
YA:{df:'Del Qi de Bazo (menos frío, sin dolor lumbar ni orina clara), del frío pleno (dolor agudo, pulso tenso) y de la humedad-frío.',fo:'You Gui Wan o Jin Gui Shen Qi Wan; para el Bazo, Li Zhong Wan. (Las fórmulas con Fu Zi, solo con profesional.)',ha:'Abrigar zona lumbar y abdomen, evitar frío, duchas frías y descalzarse; descansar; evitar el sobreesfuerzo y el exceso sexual.',ev:'La lengua pierde palidez y humedad excesiva; mejoran el frío de extremidades, la lumbalgia y la orina clara.',ses:'2 sesiones por semana con moxa intensa; reevaluar a las 6 a 8 sesiones.'},
YI:{df:'Del calor por vacío (sudor nocturno, calor en las 5 palmas, lengua más roja), de la deficiencia de Sangre (pálida) y de la sequedad externa (superficial y estacional).',fo:'Liu Wei Di Huang Wan (Riñón); Mai Men Dong Tang (Pulmón); Yi Wei Tang (Estómago).',ha:'Dormir lo suficiente, hidratarse, evitar picantes, café y exceso de sauna o calor; bajar el ritmo.',ev:'Aparece algo de saburra fina y las grietas se vuelven menos profundas; mejora la sequedad.',ses:'1 o 2 sesiones por semana, tonificar sin moxa; reevaluar a las 8 a 10 sesiones.'},
YC:{df:'Del Yin vacío sin calor (YI: sin sudor nocturno ni calor vespertino), del fuego de Corazón (punta roja con úlceras) y del calor pleno (saburra amarilla y seca).',fo:'Zhi Bai Di Huang Wan o Da Bu Yin Wan.',ha:'Dormir antes de las 23 h, evitar estimulantes, alcohol y picantes; técnicas de calma (respiración, meditación).',ev:'Disminuyen el sudor nocturno y el calor vespertino; la lengua pierde el rojo intenso y aparece una saburra fina.',ses:'1 o 2 sesiones por semana, tonificar el Yin sin moxa; reevaluar a las 8 a 10 sesiones.'},
CP:{df:'Del calor tóxico (úlceras, pústulas, lengua roja intensa), del calor-humedad (saburra amarilla pegajosa) y del calor por vacío (poca saburra).',fo:'Bai Hu Tang (Tigre Blanco).',ha:'Reposo, líquidos frescos, evitar picantes, alcohol, café y comidas muy condimentadas.',ev:'La saburra amarilla y seca se aclara y se humedece; baja la sed y la fiebre.',ses:'Sesiones frecuentes (3 por semana) mientras dure el cuadro agudo; dispersión rápida sin retención larga.'},
FC:{df:'Del Yin vacío con calor (YC: sin saburra y con grietas), del calor de Estómago (centro de la lengua) y del estancamiento de Qi de Hígado.',fo:'Dao Chi San o Xie Xin Tang.',ha:'Reducir estimulantes (café, mate en exceso, alcohol), cuidar el descanso mental, respiración y meditación.',ev:'La punta roja y las úlceras bajan; mejoran el insomnio y las palpitaciones.',ses:'2 sesiones por semana con dispersión; retención corta (10 a 15 min); reevaluar a las 4 a 6 sesiones.'},
CH:{df:'De la humedad-frío (saburra blanca, sin calor), de la flema-calor (más espesa, con expectoración) y del calor pleno (saburra seca).',fo:'Er Miao San o San Ren Tang; si compromete Hígado y Vesícula, Long Dan Xie Gan Tang.',ha:'Sin alcohol, fritos ni grasas; hidratarse; ejercicio regular para mover la humedad; bajar de peso si hay exceso.',ev:'La saburra amarilla y pegajosa se afina y se aclara; la pesadez y las heces pegajosas mejoran.',ses:'2 sesiones por semana con dispersión; sin moxa; reevaluar a las 6 sesiones.'},
HF:{df:'De la flema (más espesa y pegajosa, con nódulos o mucosidad), del Qi de Bazo (sin saburra gruesa) y del calor-humedad (saburra amarilla).',fo:'Ping Wei San o Wei Ling Tang.',ha:'Comidas tibias y sencillas, evitar lácteos, azúcar y fríos, caminar y evitar la humedad ambiental.',ev:'La saburra gruesa y pegajosa se adelgaza; mejoran la pesadez y las heces blandas.',ses:'2 sesiones por semana, moxa en el frío; reevaluar a las 6 a 8 sesiones.'},
TN:{df:'De la humedad simple (menos espesa), de la retención de alimentos (mal aliento, distensión tras comer) y de la flema-calor (saburra amarilla).',fo:'Er Chen Tang; con calor, Wen Dan Tang.',ha:'Evitar lácteos, frituras y dulces; caminar; comer cocido y sin saturarse; controlar el peso.',ev:'La saburra espesa se adelgaza y se despega; menos mucosidad y menos pesadez mental.',ses:'2 sesiones por semana; dispersar E-40 y B-9; reevaluar a las 6 a 8 sesiones.'},
EX:{df:'Del estancamiento de Qi (sin color violáceo), del frío con estasis (lengua pálida o azulada) y de la Sangre deficiente (pálida y seca).',fo:'Xue Fu Zhu Yu Tang; menos intensa: Tao Hong Si Wu Tang.',ha:'Moverse a diario, evitar la inmovilidad prolongada, evitar el frío, cuidar el estrés.',ev:'El tono violáceo se aclara y las venas sublinguales pierden turgencia; disminuye el dolor fijo.',ses:'1 o 2 sesiones por semana; B-10 y V-17; sangría solo si hay venas turgentes y con técnica aséptica; reevaluar a las 6 a 8 sesiones.'},
FR:{df:'Del Yang vacío (frío por falta de calor propio, con debilidad), de la humedad-frío y de la invasión externa de viento-frío.',fo:'Li Zhong Wan (frío en Bazo y Estómago) o Wu Zhu Yu Tang.',ha:'Abrigarse, evitar los fríos y crudos, comer caliente y especiado suave.',ev:'La lengua gana color y se seca algo; ceden el dolor frío y la diarrea.',ses:'2 sesiones por semana con moxa abundante; reevaluar a las 4 a 6 sesiones.'},
AL:{df:'Del Qi de Bazo débil (sin saburra gruesa ni mal aliento), del calor de Estómago y del estancamiento de Qi de Hígado.',fo:'Bao He Wan.',ha:'No cenar tarde ni demasiado, cenas livianas, masticar, no acostarse enseguida después de comer.',ev:'La saburra gruesa se afina; baja el mal aliento y la distensión.',ses:'1 o 2 sesiones; Ren-12 y E-36; reevaluar a las 3 o 4 sesiones.'},
VI:{df:'Del estancamiento de Qi de Hígado (sin temblor ni mareo), del Yin de Riñón vacío (raíz del ascenso de Yang) y de la flema-viento.',fo:'Tian Ma Gou Teng Yin.',ha:'Evitar el enojo y el exceso de estimulantes; actividad suave y regular; dormir bien.',ev:'Bajan el mareo, el temblor y la cefalea; la lengua pierde desviación o rigidez.',ses:'2 sesiones por semana; dispersar el Hígado y tonificar R-3 si hay Yin vacío; reevaluar a las 4 a 6 sesiones. Si hay desviación brusca o síntomas neurológicos, derivar.'},
CT:{df:'Del calor pleno sin toxina (sin úlceras ni pústulas), del calor-humedad y del Yin vacío con calor.',fo:'Wu Wei Xiao Du Yin o Huang Lian Jie Du Tang.',ha:'Evitar picantes, alcohol y carnes rojas, hidratarse; reposo.',ev:'Disminuyen úlceras, pústulas y el rojo intenso; baja la sed.',ses:'2 o 3 sesiones por semana con sangrías en V-40 y Du-14; derivar si hay fiebre alta o abscesos.'},
EY:{df:'Del Qi de Bazo solo (sin sequedad), del Yin de Estómago puro (más seco) y de la retención de alimentos.',fo:'Sha Shen Mai Dong Tang o Yi Wei Tang.',ha:'Comidas suaves, líquidas o blandas, evitar el picante y el café, comer despacio y sin tensión.',ev:'La lengua se humedece, aparece una saburra fina y mejora la falta de apetito.',ses:'1 o 2 sesiones por semana con técnica suave; reevaluar a las 6 sesiones.'},
HV:{df:'Del calor-humedad de Intestino o Vejiga (sin síntomas laterales), del fuego de Hígado (más seco y rojo) y de la retención de alimentos.',fo:'Long Dan Xie Gan Tang.',ha:'Sin alcohol, fritos ni grasas, comidas sencillas, cuidar el enojo y el estrés.',ev:'Baja el amargor de boca, las náuseas y el dolor en el flanco; la saburra amarilla se aclara.',ses:'2 sesiones por semana con dispersión; derivar si hay ictericia o dolor intenso.'},
VF:{df:'Del viento-calor (garganta con dolor, lengua más roja en la punta), del Qi de Pulmón débil y de la humedad externa.',fo:'Gui Zhi Tang o Ma Huang Tang (con profesional).',ha:'Abrigarse, reposo, líquidos calientes, evitar el aire acondicionado y los cambios de temperatura.',ev:'La saburra blanca y fina se mantiene; el cuadro debería resolverse en pocos días.',ses:'1 a 3 sesiones de dispersión rápida, con moxa en V-12 y V-13; derivar si hay fiebre persistente o dificultad respiratoria.'},
VC:{df:'Del viento-frío (sin sed ni garganta roja), del calor pleno interno (saburra seca y amarilla) y de la humedad-calor.',fo:'Yin Qiao San o Sang Ju Yin.',ha:'Reposo, mucha agua, evitar picantes y alcohol.',ev:'La punta roja y la saburra amarilla fina se aclaran; baja la fiebre.',ses:'1 a 3 sesiones de dispersión; sangría en P-11 si hay dolor de garganta.'},
XC:{df:'Del vacío de Qi de Corazón sin estasis (sin color violáceo), de la flema que obstruye el Corazón y de un trastorno cardíaco orgánico.',fo:'Bao Yuan Tang con Dan Shen Yin, o Xue Fu Zhu Yu Tang.',ha:'Ejercicio suave y regular, evitar el frío y el exceso de grasas, manejar la tensión emocional.',ev:'El tono violáceo se aclara; disminuyen las palpitaciones y la opresión.',ses:'1 o 2 sesiones por semana; derivar siempre si hay dolor torácico, disnea o síncope.'},
QH:{df:'Del fuego de Hígado (más rojo y seco), del ascenso de Yang de Hígado y del Qi de Bazo débil con Hígado que lo invade.',fo:'Xiao Yao San o Chai Hu Shu Gan San.',ha:'Moverse a diario, estirar, no reprimir el enojo, regularizar los horarios, evitar el café y el alcohol.',ev:'Las emociones y los hipocondrios se aflojan; los bordes de la lengua pierden el rojo.',ses:'1 o 2 sesiones por semana con técnica uniforme o dispersión suave; reevaluar a las 4 a 6 sesiones.'}
};
const XQ={"NO": "No hay un síndrome: la lengua se ve sana. Si el paciente tiene síntomas, hay que buscarlos en el pulso y el interrogatorio.", "QB": "El Bazo y el Estómago no tienen suficiente Qi para transformar y transportar los alimentos y los líquidos. Por eso hay cansancio, poco apetito, heces blandas y tendencia a juntar humedad.", "XU": "No hay suficiente Sangre para nutrir y humedecer el cuerpo. La Sangre se forma en el Bazo, se almacena en el Hígado y la gobierna el Corazón, por eso se ven mareo, palpitaciones, insomnio y palidez.", "YA": "Falta el calor propio del cuerpo, sobre todo el Yang de Bazo y de Riñón. El frío interno se instala y enlentece todo: hay frío en extremidades y espalda, heces sueltas, orina clara y cansancio profundo.", "YI": "Faltan los líquidos y la sustancia que refrescan y humedecen (Yin). Sin ese contrapeso aparece sequedad de boca, piel y heces, y malestar vespertino.", "YC": "Cuando el Yin falta, el Yang queda sin freno y se genera un calor interno que no es de exceso sino de vacío. Por eso hay calor vespertino, sudor nocturno, insomnio y sequedad.", "CP": "Hay un calor intenso y real en el interior (nivel Yang Ming, Estómago e Intestino) que consume líquidos. Se ve sed intensa, fiebre, agitación y estreñimiento.", "FC": "El calor se concentra en el Corazón y sube hacia la cabeza y la lengua. Por eso hay insomnio, agitación, palpitaciones y úlceras en la boca o en la punta de la lengua.", "CH": "Humedad y calor se juntaron y se estancan en el interior, sobre todo en el Calentador medio e inferior. Hay pesadez, sed sin ganas de beber, heces o orina de olor fuerte y malestar que se pega.", "HF": "La humedad se acumula porque el Bazo no logra transformarla, y el frío del interior la espesa. Hay pesadez, falta de apetito, heces blandas y cuerpo hinchado.", "TN": "Es una humedad espesa, la flema, que se condensa porque el Bazo no transforma los líquidos. Se acumula y bloquea: genera mucosidad, pesadez mental y mareo, y puede formar nódulos.", "EX": "La Sangre no circula y se detiene en algún lugar. Eso genera dolor fijo y punzante, que empeora de noche, y signos de oscurecimiento en la lengua, en las uñas o en la piel.", "FR": "Hay un frío real que se instaló en el interior y contrae y paraliza la circulación. Se ve dolor frío que mejora con calor, extremidades frías y diarrea.", "AL": "La comida no se digirió y quedó retenida en el Estómago, lo que bloquea el movimiento normal del Qi. Se ve distensión, mal aliento, eructos ácidos y rechazo de la comida.", "VI": "El Yang de Hígado sube con exceso y se mueve como el viento. Aparecen mareo, cefalea, temblor, rigidez o desviación.", "CT": "Un calor muy intenso se combinó con una toxina y afecta la Sangre. Se ve rojo intenso, úlceras, pústulas o abscesos, y mucha sed.", "EY": "Faltan Qi y líquidos en el Estómago al mismo tiempo. Resulta en poco apetito, sequedad de boca con pocas ganas de beber y digestión lenta.", "HV": "Humedad y calor se instalan en el Hígado y la Vesícula Biliar. Aparecen amargor de boca, dolor en los flancos, náuseas y heces o orina de olor fuerte.", "VF": "El factor externo viento-frío entra por la superficie e impide que el Qi defensivo funcione. Hay escalofríos, dolor de cuerpo y de cabeza, sin sudor y sin sed.", "VC": "El factor externo viento-calor ataca la superficie y el Pulmón. Hay fiebre, dolor de garganta, sed y sudor leve.", "XC": "El Qi de Corazón es débil y no empuja bien la Sangre, que termina estancándose. Se ven palpitaciones, opresión en el pecho y labios o lengua oscuros.", "QH": "El Qi de Hígado no fluye con suavidad y se estanca, casi siempre por estrés o emociones contenidas. Hay irritabilidad, distensión en los costados, suspiros y síntomas que van y vienen con las emociones."};
const MV={t:'tonificar',d:'dispersar',u:'método uniforme'};
function codes(k){const a=P[k].a.split(/\.\s/)[0];const r=[],seen={};(a.match(/\b(?:IG|E|B|C|ID|V|R|MC|PC|TR|VB|H|P|Du|Ren)-\d{1,2}\b/g)||[]).forEach(c=>{c=c.replace(/^PC/,'MC');if(!seen[c]){seen[c]=1;r.push(c)}});return r}
function mode(k,c){const m=M[k];return (m.dm&&m.dm[c])||m.tec}
const G=[
{k:'col',part:'c',t:'Color',multi:0,o:[
['pal','Pálida','Deficiencia de Yang, de Sangre y Qi, o frío por plenitud.',{YA:2,XU:2,QB:2,FR:1}],
['ros','Rosada (normal)','Lengua normal; también enfermedades recientes o en superficie.',{NO:3}],
['roj','Roja','Calor: externo (Yang Ming) o interno, sobre todo por deficiencia de Yin.',{CP:2,YC:2,FC:1,CH:1}],
['car','Rojo carmesí','Calor intenso en el nivel Ying o Xue, o deficiencia de Yin con generación de fuego.',{CT:2,YC:2,CP:1}],
['vio','Violácea o púrpura','Estancamiento de Sangre; si es muy oscura, frío intenso.',{EX:3,FR:1}],
['azu','Azulada o violeta oscuro','Frío muy potente, con estancamiento sanguíneo.',{FR:3,EX:1}]]},
{k:'for',part:'c',t:'Forma (se pueden marcar varias)',multi:1,o:[
['del','Delgada','Deficiencia de Yin; con color violáceo, Yin deficiente con fuego.',{YI:2,XU:1,YC:1}],
['obe','Obesa o hinchada','Deficiencia de Qi y humedad: falla del transporte y transformación.',{QB:2,HF:2,TN:1,YA:1}],
['dli','Delicada (tierna)','Deficiencia de Sangre; con pálida y lubricada, frío por deficiencia de Yang.',{XU:2,YA:1}],
['ave','Avejentada, áspera','Enfermedad por exceso: el patógeno se estanca y el Zheng Qi se debilita.',{CP:2,CH:1}],
['agr','Agrietada','Deficiencia de Yin (no es patológica si es de nacimiento y sin síntomas).',{YI:2,YC:1}],
['den','Impresiones dentales','Deficiencia de Bazo, deficiencia de Qi o humedad.',{QB:3,HF:1}],
['pap','Papilada','Viento externo en la superficie; fuego de los órganos en la región donde se presenta.',{VF:1,VC:1,FC:1}],
['esp','Espinosa (papilas duras)','Exuberancia de calor y Yang de los órganos y vísceras.',{CP:2,FC:1}],
['pun','Punta roja','Fuego de Corazón (región del Shang Jiao).',{FC:3,VC:1}],
['bor','Bordes rojos o laterales','Calor en Hígado y Vesícula Biliar, o estancamiento de Qi de Hígado.',{HV:2,QH:2,VI:1}],
['cuc','Cuchareada (bordes elevados)','Ascenso del Yang de Hígado.',{VI:2,QH:1}],
['ulc','Úlceras','Fuego de Corazón y Bazo, o Yin deficiente del Jiao inferior.',{FC:2,CT:1}],
['for','Forúnculos o nódulos','Calor tóxico en Bazo y Corazón.',{CT:3,FC:1}],
['pet','Puntos equimóticos o petequias','Estancamiento de Sangre.',{EX:3}]]},
{k:'zon',part:'c',t:'Zona donde se nota (se pueden marcar varias)',multi:1,o:[
['zpu','Punta','Shang Jiao: Pulmón (borde de la punta) y Corazón (zona justo detrás).',{FC:1,VC:1}],
['zce','Centro','Jiao medio: Bazo y Estómago.',{QB:1,AL:1,EY:1}],
['zbo','Bordes (laterales)','Hígado y Vesícula Biliar.',{HV:1,QH:1,VI:1}],
['zra','Raíz (parte posterior)','Jiao inferior: Riñón, Vejiga e Intestinos.',{YA:1,YI:1}],
['zto','Toda la lengua','Compromiso generalizado, sin una zona única.',{}]]},
{k:'mov',part:'c',t:'Movilidad',multi:0,o:[
['nor','Libre, sale con facilidad','Normal.',{NO:2}],
['rig','Rígida','Calor extremo o flema que obstruye; viento interno (apoplejía, ACV).',{VI:2,TN:2,CP:1}],
['fla','Flácida (poco o nada de movimiento)','Deficiencia de Sangre y Qi, o lesión de líquidos por calor, o consumo del Yin.',{XU:2,YI:2,QB:1}],
['cor','Expulsión corta','Frío que bloquea los tendones, flema o consumo grave de Yin. Cuadro serio.',{FR:1,TN:2,QB:1,YI:1}],
['des','Desviada','Viento: signo inicial de apoplejía; descartar trauma; alteraciones de Vesícula Biliar.',{VI:3}],
['tem','Temblorosa','Viento (frío o calor); asciende el Yang de Hígado; con temblor fino en bordes, dificultad en el Shu Xie.',{VI:3,XU:1,QH:1}],
['dan','Danzante','Viento interno de Hígado; en el fondo deficiencia de Sangre o Qi; calor en Corazón y Bazo; viento y flema.',{VI:3,XU:1,FC:1,TN:1}],
['ent','Adormecida o entumecida','Deficiencia de Sangre con viento interno, o viento y flema.',{XU:2,VI:1,TN:1}],
['pel','Punta elevada y filosa','Qi rebelde a contracorriente; falta de control del Shen.',{QH:2,FC:1}]]},
{k:'vit',part:'c',t:'Vitalidad (brillo y humedad)',multi:0,o:[
['bri','Brillante y lubricada','Normal: potencia del Zheng Qi y suficiencia de líquidos.',{NO:2}],
['mly','Muy lubricada, húmeda','Estancamiento de líquidos: alteración en la transformación y distribución.',{HF:2,YA:2,TN:1,QB:1}],
['sec','Seca','Consumo de líquidos Yin; o bloqueo del ascenso (obesa, pálida y seca).',{YI:2,CP:1,YC:1}],
['opa','Opaca, sin brillo','Estancamiento sanguíneo, o gran deficiencia del órgano.',{EX:2,YI:1,XU:1}]]},
{k:'sco',part:'s',t:'Color de la saburra',multi:0,o:[
['sin','Sin saburra (despulida)','Deficiencia del Qi y del Yin del Estómago.',{YI:2,EY:3,YC:1}],
['bla','Blanca','Frío interno (exceso o deficiencia); síndromes externos (Tai Yang, capa Wei).',{FR:1,VF:1,HF:1,QB:1,NO:1}],
['ac','Amarilla clara','Calor leve; inicio del calor.',{VC:2,CH:1,CP:1}],
['am','Amarilla de tono medio','Calor interno, nivel Qi (Yang Ming).',{CP:2,CH:2,FC:1}],
['aq','Amarilla quemada o parda','Calor muy potente.',{CP:3,CT:1}],
['gri','Gris','Frío-humedad estancados en el interior.',{HF:2,FR:2}],
['nel','Negra y lubricada','Frío y humedad estancados en el interior.',{FR:3,HF:2,YA:1}],
['nes','Negra o parda y seca','Calor extremo con consumo de líquidos.',{CP:3,YI:2,CT:1}]]},
{k:'gro',part:'s',t:'Grosor',multi:0,o:[
['fin','Delgada (se ve la lengua a través)','Normal, síndrome externo o inicio de enfermedad.',{NO:2,VF:1,VC:1}],
['gru','Gruesa (no se ve la lengua)','El patógeno ya penetró al interior; flema, humedad, humores o mala transformación de alimentos.',{TN:2,HF:2,CH:2,AL:2,CP:1}]]},
{k:'nat',part:'s',t:'Naturaleza (se pueden marcar varias)',multi:1,o:[
['lub','Lubricada, excesiva','Enfermedad por humedad, flema, humores o estancamiento de alimentos.',{HF:1,TN:1}],
['sbs','Seca','Calor o sequedad que consumió líquidos, agotamiento del Yin; o Yang deficiente que no sube líquidos.',{YI:2,CP:2,YA:1}],
['pol','Polvorienta','Sequedad extrema.',{CP:1,YI:2}],
['gra','Grasosa (como crema gruesa)','Alteración del metabolismo de líquidos: flema, humedad, humores.',{TN:3,CH:1,HF:2,AL:1}],
['peg','Pegajosa y con raíz (difícil de raspar)','Humedad turbia, flema, estancamiento de alimentos, humedad-calor. Más difícil de desprender, más potente la flema.',{HF:2,TN:2,CH:2,AL:3}],
['des','Desprendible o sin raíz (flotante)','Qi y Yin de Estómago débiles y agotándose; después aparece lengua despulida.',{EY:3,QB:1,YI:1}],
['dsp','Despulida, parcial o total','Doble deficiencia de Qi y Yin de Estómago.',{EY:3,YI:2}],
['esj','Espejada (brillante, sin saburra)','Deficiencia de Qi de Bazo y de Yin de Estómago.',{EY:3,QB:1,YI:2}],
['geo','Geográfica (parches con bordes)','Deficiencia de Yin o de Sangre y Qi.',{YI:2,XU:1,EY:1}]]},
{k:'dis',part:'s',t:'Distribución',multi:0,o:[
['com','Completa y pareja','Normal: más fina en la punta y algo más gruesa atrás.',{NO:1}],
['pul','Regional en la punta o en los lados','Patógeno externo en el interior sin llegar del todo (semi-externo); el Estómago empieza a debilitarse.',{VF:1,EY:1}],
['rai','En la raíz','Patógeno semi-interno: sigue ahí aunque debilitado; Estómago debilitado.',{EY:1,CH:1}],
['cen','Central (Jiao medio)','Tendencia a flema y humores; estancamiento de Qi en Estómago e Intestino.',{AL:2,TN:2}],
['mit','En una mitad de la lengua','Enfermedad mitad interna y mitad externa: calor-humedad de Hígado y Vesícula Biliar.',{HV:3,CH:1}],
['par','En parches','Estómago debilitado, con zonas despulidas.',{EY:2,YI:1}]]}
,

{k:'sc',part:'x',t:'Color del tejido sublingual',multi:0,o:[
['ros','Rosado normal','Normal.',{NO:3}],
['roj','Rojo','Calor, toxina o inflamación.',{CT:2,CP:1,FC:1}],
['pal','Pálido o blanquecino','Deficiencia general: deficiencia de Sangre y Qi, o anemia.',{XU:2,QB:2}],
['osc','Oscuro o violáceo','Frío y estancamiento.',{EX:3,FR:2}],
['ama','Amarillento','Exceso de grasa y viscosidad de la sangre (colesterol y triglicéridos altos), enfermedad hepática o cálculos biliares.',{TN:3,HV:1,HF:1}]]},
{k:'ve',part:'x',t:'Venas sublinguales (se pueden marcar varias)',multi:1,o:[
['nor','Finas, sin ramificaciones ni puntos','Normal.',{NO:3}],
['dil','Dilatadas o engrosadas','Circulación lenta: estancamiento de Sangre y Qi; debilidad cardíaca.',{EX:2,XC:1}],
['dia','Dilatada, sube por encima del diafragma','Signo fuerte de debilidad del Corazón.',{XC:6,EX:1}],
['osv','Oscuras o violáceas, como várices','Estancamiento de Sangre en los colaterales.',{EX:3}],
['tur','Turgentes (levantan un apéndice de la lengua)','Bloqueo interno por flema, o estancamiento de Sangre por frío.',{TN:2,EX:2,FR:1}],
['ram','Ramificadas o con puntos equimóticos','Estancamiento de Sangre.',{EX:3}]]},
{k:'al',part:'x',t:'Otras alteraciones (se pueden marcar varias)',multi:1,o:[
['gra','Grasa acumulada (tejido amarillento)','Depósito de grasa excesivo: riesgo de sobrepeso y problemas cardiovasculares con la edad.',{TN:3,HF:1}],
['ctx','Calor tóxico: carmesí, violáceo y venas muy turgentes','Calor tóxico; la sangría es de gran utilidad.',{CT:3}],
['sng','Puntos sangrantes pequeños','Calor en la Sangre con circulación lenta.',{CT:1,EX:1}],
['bul','Bultos o protuberancias (rojo oscuro o muy pálidos)','Crecimiento anormal o debilidad genética; circulación lenta. Señal de alerta.',{EX:2,TN:2}],
['he1','Hematoma rojo brillante','Hemorragia interna; alto riesgo de ACV o infarto. Señal de alerta.',{CT:2,EX:2}],
['he2','Hematoma azul oscuro','Hemorragia interna; alto riesgo de ACV o infarto. Señal de alerta.',{EX:3,FR:1}]]},
{k:'zo',part:'x',t:'Zona donde se ve (se pueden marcar varias)',multi:1,o:[
['cab','Parte superior (cabeza)','Refleja la cabeza.',{}],
['pec','Zona alta (pecho)','Refleja el pecho: Corazón y Pulmón.',{}],
['col','Línea media (columna)','Refleja la columna vertebral.',{}],
['abd','Zona baja (abdomen)','Refleja el abdomen: Bazo, Estómago, Hígado e Intestinos.',{}],
['gen','Debajo del abdomen (ovarios, testículos, genitales)','Refleja los genitales y el Jiao inferior: Riñón.',{}]]}
,
{k:'pul',part:'y',t:'Pulso (se pueden marcar varios)',multi:1,o:[
['fl','Superficial (flotante)','Invasión externa: el patógeno está en la superficie.',{VF:3,VC:3}],
['pr','Profundo','Cuadro interno: frío, estancamiento o deficiencia de Yang.',{YA:2,FR:2,QH:1,HF:1}],
['le','Lento','Frío.',{FR:3,YA:2}],
['ra','Rápido','Calor, de exceso o por vacío.',{CP:2,CH:1,FC:2,YC:2,VC:1,CT:2,HV:1}],
['re','Resbaladizo','Flema, humedad o retención de alimentos.',{TN:3,HF:2,CH:2,AL:2}],
['as','Áspero','Estancamiento de Sangre o deficiencia de Sangre.',{EX:3,XU:2}],
['cu','En cuerda','Hígado y Vesícula Biliar, estancamiento de Qi, dolor o flema.',{QH:3,VI:2,HV:2,TN:1}],
['fi','Fino','Deficiencia de Sangre o de Yin.',{XU:2,YI:2,YC:1,YA:1,QB:1}],
['de','Débil o vacío','Deficiencia de Qi, de Sangre o de Yang.',{QB:3,XU:2,YA:2,EY:1}],
['ll','Lleno o pleno','Exceso: calor o patógeno fuerte.',{CP:3,CH:1,CT:1,FC:1}],
['te','Tenso','Frío o dolor; también invasión de viento-frío.',{FR:3,VF:2,EX:1}],
['bl','Blando','Humedad o deficiencia de Bazo.',{QB:2,HF:2}],
['ir','Irregular o intermitente','Qi de Corazón débil con estancamiento de Sangre.',{XC:3,EX:1}]]},
{k:'tem',part:'y',t:'Temperatura',multi:0,o:[
['fr','Siente frío; extremidades frías','Frío por deficiencia de Yang o frío interno.',{YA:3,FR:2,HF:1,VF:1,QB:1}],
['ca','Siente calor; no tolera el calor','Calor interno.',{CP:2,CH:1,FC:1,CT:1,YC:1,HV:1}],
['tn','Calor de la tarde o sudor nocturno','Deficiencia de Yin con calor por vacío.',{YI:3,YC:3}],
['ef','Escalofríos con fiebre','Invasión externa.',{VF:2,VC:2}]]},
{k:'sed',part:'y',t:'Sed',multi:0,o:[
['ns','Sin sed','Frío o humedad: los líquidos no están consumidos.',{HF:2,YA:2,FR:1,TN:1}],
['sf','Mucha sed de agua fría','Calor pleno que consume líquidos.',{CP:3,CT:1,FC:1}],
['bs','Boca seca, sin ganas de beber','Deficiencia de Yin.',{YI:2,YC:2,EY:2}],
['sb','Sed pero bebe poco','Humedad-calor o humedad que impide la distribución.',{CH:2,HF:1,TN:1}]]},
{k:'sue',part:'y',t:'Sueño',multi:0,o:[
['in','Insomnio','Shen inquieto: fuego de Corazón, deficiencia de Sangre o de Yin.',{FC:2,XU:2,YC:2,YI:1,XC:1}],
['so','Somnolencia, sueño pesado','Humedad o flema que nublan; deficiencia de Qi o de Yang.',{HF:2,TN:2,QB:1,YA:1}]]},
{k:'hec',part:'y',t:'Heces',multi:0,o:[
['bd','Blandas o diarrea','Deficiencia de Bazo o de Yang.',{QB:2,YA:2,HF:2,FR:1,EY:1}],
['pg','Pegajosas, que cuesta evacuar','Humedad-calor.',{CH:3,HF:1,HV:1}],
['es','Estreñimiento seco','Calor o falta de líquidos o de Sangre.',{CP:2,YI:2,XU:1}]]},
{k:'ori',part:'y',t:'Orina',multi:0,o:[
['cl','Clara y abundante','Frío o deficiencia de Yang.',{YA:2,FR:2}],
['os','Oscura, escasa o con ardor','Calor o humedad-calor.',{CH:2,CP:1,FC:1,YC:1}]]},
{k:'sin',part:'y',t:'Otros síntomas (se pueden marcar varios)',multi:1,o:[
['ca2','Cansancio','Deficiencia de Qi.',{QB:2,XU:1,YA:1,EY:1}],
['di','Distensión abdominal','Estancamiento o retención.',{QB:1,AL:2,QH:1,TN:1,HF:1}],
['ap','Falta de apetito','Bazo y Estómago débiles o con retención.',{QB:2,AL:1,EY:2}],
['pe','Pesadez de cuerpo y cabeza','Humedad o flema.',{HF:3,TN:2,CH:1}],
['ma','Mareo','Sangre insuficiente, viento o flema.',{XU:2,VI:2,TN:1}],
['do','Dolor fijo y punzante','Estancamiento de Sangre.',{EX:3}],
['ir2','Irritabilidad','Qi de Hígado estancado o fuego de Hígado.',{QH:3,HV:1,VI:1,FC:1}],
['an','Ansiedad o palpitaciones','Corazón: fuego o deficiencia.',{FC:2,XC:1,XU:1,YC:1}],
['ap2','Tristeza o apatía','Qi estancado o deficiente.',{QH:1,YA:1,QB:1}]]}
];
const S={};G.forEach(g=>S[g.k]=g.multi?[]:'');
const e=x=>esc(x);
const lk=t=>e(t).replace(/\b(IG|E|B|C|ID|V|R|MC|PC|TR|VB|H|P|Du|Ren)-(\d{1,2})\b/g,(m,a,n)=>'<a class="xl" data-m="mr" data-k="'+(a=='PC'?'MC':a)+n+'">'+m+'</a>');
function picks(part,GG,SS){GG=GG||G;SS=SS||S;const r=[];GG.forEach(g=>{if(g.part!==part)return;const v=g.multi?SS[g.k]:(SS[g.k]?[SS[g.k]]:[]);v.forEach(id=>{const o=g.o.find(x=>x[0]===id);if(o)r.push({g:g.t.replace(/ \(.*\)/,''),l:o[1],m:o[2],w:o[3],id:g.k+'.'+id,part:g.part})})});return r}
function rank(list){const sc={},ct={};list.forEach(p=>{for(const k in p.w){sc[k]=(sc[k]||0)+p.w[k];ct[k]=(ct[k]||0)+1}});return Object.keys(sc).map(k=>({k,s:sc[k],c:ct[k]})).sort((a,b)=>b.s-a.s||b.c-a.c)}
function grp(g){return `<div class="pgg"><b>${e(g.t)}</b><div class="chips" data-g="${g.k}">${g.o.map(o=>{const on=g.multi?S[g.k].includes(o[0]):S[g.k]===o[0];return `<button type="button" class="chip${on?' on':''}" data-o="${o[0]}">${e(o[1])}</button>`}).join('')}</div></div>`}
function rk(r,n,list){const t=r.filter(x=>x.k!=='NO'||r.length===1).slice(0,n);if(!t.length)return '<p class="mut">Sin datos suficientes.</p>';return t.map(x=>{const why=list.filter(p=>p.w[x.k]).map(p=>e(p.g+': '+p.l.toLowerCase())).join('; ');return `<div class="pgb"><div class="pgt"><b>${e(P[x.k].n)}</b></div><p style="margin:4px 0;font-size:14px"><b>Qué es:</b> ${e(XQ[x.k]||'')}</p>${why?`<p class="mut" style="margin:2px 0;font-size:13px"><b>Lo sugieren:</b> ${why}.</p>`:''}</div>`}).join('')}
const ES=(()=>{try{return JSON.parse((host&&host.dataset.es)||'{}')}catch(_){return {}}})();
const esl=k=>(ES[k]||[]).map(x=>`<a class="xl" data-m="es" data-s="${e(x.s)}" data-k="${e(x.k)}">${e(x.l)}</a>`).join(' · ');
const IN100=new Set(Object.values(R.PT||{}).filter(v=>v.f).map(v=>v.c));
const in100=c=>IN100.has(c.replace('-',''));
function ptChips(list){return '<div class="pgpts">'+list.map(x=>`<button type="button" class="chip pgpt${in100(x.c)?' in100':''}" data-c="${x.c}" data-k="${x.ks.join(',')}">${e(x.c)} <span class="mut">${e(PT[x.c]?PT[x.c][0]:'')}</span></button>`).join('')+'</div><div class="pgleg mut">Verde claro: el punto está entre los 100 puntos de tu apartado Puntos de acupuntura.</div><div class="pgnote" hidden></div>'}
function lst(k){return codes(k).map(c=>({c,ks:[k]}))}

function dedupe(lists){const seen={},out=[];lists.forEach(it=>{const toks=it.split(', ').filter(t=>{const k=t.toLowerCase().replace(/[^a-záéíóúñ ]/g,'').trim().split(' ')[0];if(seen[k])return false;seen[k]=1;return true});if(toks.length){const j=toks.join(', ');out.push(j.charAt(0).toUpperCase()+j.slice(1))}});return out}
function extra(ids,sess){const L=ids.map(k=>[k,X[k]]).filter(x=>x[1]);if(!L.length)return '';const one=L.length===1;const pre=k=>one?'':'<span class="mut">'+e(P[k].n)+':</span> ';
 let h='<div class="pgx2">';
 h+='<p><b>Pauta de sesión:</b> '+L.map(([k,x])=>pre(k)+e(x.ses)).join('<br>')+'</p>';
 h+='<p><b>Fórmula de referencia (plantas):</b> '+L.map(([k,x])=>pre(k)+e(x.fo)).join('<br>')+' <span class="mut">Referencia clásica agregada, no es de tus apuntes: se indica con formación en fitoterapia.</span> '+lkx('fm','Introducción','Ir a Fitoterapia')+'</p>';
 h+='<p><b>Hábitos:</b> '+L.map(([k,x])=>pre(k)+e(x.ha)).join('<br>')+'</p>';
 h+='<p><b>Qué controlar en la próxima visita:</b> '+L.map(([k,x])=>pre(k)+e(x.ev)).join('<br>')+'</p>';
 return h+'</div>'}
function lkx(m,s,l){return `<a class="xl" data-m="${m}" data-s="${e(s)}" data-k="">${l}</a>`}
function plan(k,open){const p=P[k],m=M[k],rest=p.a.split(/\.\s/).slice(1).join('. ');return `<details class="pgd"${open?' open':''}><summary><b>${e(p.n)}</b></summary><div class="pgp"><p><b>Principio de tratamiento:</b> ${e(p.p)}</p>${esl(k)?`<p><b>En tu escuela:</b> ${esl(k)}</p>`:''}<p><b>Acupuntura:</b> tocá un punto para ver qué hace y por qué se usa.</p>${ptChips(lst(k))}${rest?`<p class="mut">${lk(rest)}</p>`:''}<p><b>Moxa:</b> ${lk(p.m)}</p><div class="pgdi"><div><b>Dieta: favorecer</b><ul>${p.f.map(x=>'<li>'+e(x)+'</li>').join('')}</ul></div><div><b>Dieta: evitar</b><ul>${p.e.map(x=>'<li>'+e(x)+'</li>').join('')}</ul></div></div><p class="mut"><b>Confirmar con:</b> ${e(m.cf)}</p>${X[k]?`<p><b>Diferenciar de:</b> ${e(X[k].df)}</p>`+extra([k]):''}</div></details>`}
const TCN={c:'calor',f:'frío',n:'neutro'};
const OG={"XC": ["Corazón"],"NO": [], "QB": ["Bazo", "Estómago"], "XU": ["Corazón", "Hígado", "Bazo"], "YA": ["Bazo", "Riñón"], "YI": ["Riñón", "Estómago", "Pulmón"], "YC": ["Riñón", "Corazón"], "CP": ["Estómago", "Intestino"], "FC": ["Corazón"], "CH": ["Bazo", "Estómago", "Intestino"], "HF": ["Bazo"], "TN": ["Bazo", "Pulmón"], "EX": ["Hígado", "Corazón"], "FR": ["Bazo", "Estómago"], "AL": ["Estómago", "Intestino"], "VI": ["Hígado"], "CT": ["Corazón", "Bazo"], "EY": ["Estómago", "Bazo"], "HV": ["Hígado", "Vesícula Biliar"], "VF": ["Pulmón"], "VC": ["Pulmón"], "QH": ["Hígado"]};
const ORG={'ve.dia':['Corazón'],'sc.ama':['Hígado'],'zo.pec':['Corazón','Pulmón'],'zo.abd':['Bazo','Estómago','Hígado','Intestino'],'zo.gen':['Riñón'],'for.den':['Bazo'],'for.obe':['Bazo'],'for.pun':['Corazón','Pulmón'],'for.bor':['Hígado','Vesícula Biliar'],'for.cuc':['Hígado'],'for.ulc':['Corazón','Bazo'],'for.for':['Corazón','Bazo'],'for.agr':['Riñón'],'for.del':['Riñón'],'mov.tem':['Hígado'],'mov.des':['Hígado','Vesícula Biliar'],'mov.dan':['Hígado','Corazón','Bazo'],'mov.pel':['Corazón','Hígado'],'mov.rig':['Corazón'],'vit.mly':['Bazo'],'sco.sin':['Estómago'],'nat.des':['Estómago'],'nat.dsp':['Estómago'],'nat.esj':['Bazo','Estómago'],'nat.geo':['Estómago'],'dis.pul':['Pulmón','Corazón'],'dis.rai':['Riñón','Vejiga','Intestino'],'dis.cen':['Estómago','Bazo','Intestino'],'dis.mit':['Hígado','Vesícula Biliar'],'dis.par':['Estómago'],'zon.zpu':['Pulmón','Corazón'],'zon.zce':['Bazo','Estómago'],'zon.zbo':['Hígado','Vesícula Biliar'],'zon.zra':['Riñón','Vejiga','Intestino']};
const ZN=[['Punta',['Pulmón','Corazón'],0,0,200,70],['Bordes',['Hígado','Vesícula Biliar'],0,70,48,170],['Bordes',['Hígado','Vesícula Biliar'],152,70,200,170],['Centro',['Bazo','Estómago'],48,70,152,170],['Raíz',['Riñón','Vejiga','Intestino'],0,170,200,240]];
function organs(all,ids,ra){
 const T={},ev={};const add=(o,w,txt)=>{T[o]=(T[o]||0)+w;(ev[o]=ev[o]||[]).push(txt)};
 all.forEach(p=>(ORG[p.id]||[]).forEach(o=>add(o,1,p.g.toLowerCase()+': '+p.l.toLowerCase())));
 ids.forEach((k,i)=>OG[k].forEach(o=>add(o,i===0?2:1,'diagnóstico: '+P[k].n)));
 const L=Object.keys(T).map(o=>({o,s:T[o],ev:ev[o]})).sort((a,b)=>b.s-a.s);
 if(!L.length)return '';
 const mx=L[0].s;
 const zs=ZN.map(z=>z[1].reduce((a,o)=>a+(T[o]||0),0));const zm=Math.max(1,...zs);
 const svg='<svg class="pgtg" viewBox="0 0 200 240" role="img" aria-label="Mapa de la lengua"><defs><clipPath id="pgcl"><path d="M100 6C152 6 188 58 183 132C179 200 142 234 100 234C58 234 21 200 17 132C12 58 48 6 100 6Z"/></clipPath></defs><g clip-path="url(#pgcl)">'+ZN.map((z,i)=>`<rect x="${z[2]}" y="${z[3]}" width="${z[4]-z[2]}" height="${z[5]-z[3]}" fill="var(--acc)" fill-opacity="${zs[i]?(0.15+0.65*zs[i]/zm).toFixed(2):0.04}" stroke="var(--line)"/>`).join('')+'</g><path d="M100 6C152 6 188 58 183 132C179 200 142 234 100 234C58 234 21 200 17 132C12 58 48 6 100 6Z" fill="none" stroke="var(--mut)" stroke-width="2"/><g font-size="11" text-anchor="middle" fill="var(--ink)" font-weight="700"><text x="100" y="38">Punta</text><text x="100" y="52" font-size="9" font-weight="400">Pulmón · Corazón</text><text x="100" y="118">Centro</text><text x="100" y="132" font-size="9" font-weight="400">Bazo · Estómago</text><text x="100" y="205">Raíz</text><text x="100" y="219" font-size="9" font-weight="400">Riñón · Vejiga · Intestinos</text><text x="30" y="108" font-size="9">Híg.</text><text x="30" y="120" font-size="9" font-weight="400">VB</text><text x="170" y="108" font-size="9">Híg.</text><text x="170" y="120" font-size="9" font-weight="400">VB</text></g></svg>';
 return `<div class="pgorg"><h3 style="margin-top:0">Órganos y zonas afectados</h3><div class="pgorgw">${svg}<div class="pgorgl">`+L.slice(0,6).map((x,i)=>`<div class="pgb"><div class="pgt"><b>${e(x.o)}</b><span class="mut">${i===0?'principal':x.s>=mx*0.6?'importante':'secundario'}</span></div><div class="pgbar"><i style="width:${Math.max(8,Math.round(x.s/mx*100))}%"></i></div><div class="mut" style="font-size:13px;margin-top:3px">${x.ev.map(e).join(' · ')}</div></div>`).join('')+`</div></div><p class="mut" style="font-size:13px">Mapa clásico: punta, Pulmón y Corazón; centro, Bazo y Estómago; bordes, Hígado y Vesícula Biliar; raíz, Riñón, Vejiga e Intestinos. Más oscuro, más hallazgos en esa zona. Se suman las zonas que marcaste, los signos que apuntan a un órgano y el diagnóstico integral.</p></div>`}
function integral(ra,all,c,s,sub){const x=all.filter(p=>p.part==='x'),y=all.filter(p=>p.part==='y');
 const t=ra.filter(x=>x.k!=='NO'||ra.length===1);if(!t.length)return '';
 const A=t[0],ids=[A.k];let B=null,dif=null;
 if(t[1]&&t[1].s>=A.s*0.65){const x=t[1];if((M[A.k].tc==='c'&&M[x.k].tc==='f')||(M[A.k].tc==='f'&&M[x.k].tc==='c'))dif=x;else{B=x;ids.push(x.k)}}
 const used=id=>all.filter(p=>p.w[id]);
 const lab=p=>p.g+': '+p.l.toLowerCase();
 let h='<div class="pgi"><h3 style="margin-top:0">Diagnóstico integral</h3>';
 h+=`<p class="pgbig">${e(P[A.k].n)}${B?' <span class="mut">+</span> '+e(P[B.k].n):''}</p>`;
 {const l1=esl(A.k),l2=B?esl(B.k):'';if(l1||l2)h+=`<p class="mut" style="font-size:13px"><b>En tu escuela (La Esencia):</b> ${[l1,l2].filter(Boolean).join(' · ')}</p>`}
 const mA=M[A.k];
 h+=`<p class="mut">Naturaleza: ${e(mA.nat)} · Temperatura: ${e(TCN[mA.tc])}${mA.loc?' · Zona: '+e(mA.loc):''}${B?'':''}</p>`;
 const gr=all.find(p=>p.g==='Grosor');

 { const nn=all.length||1,sh=A.c/nn,seg=sh>=0.6?'alta':sh>=0.4?'media':'baja';
   h+='<h4>Diagnóstico más fino</h4><ul class="pgh">';
   h+=`<li><b>Qué tan firme es:</b> ${seg==='alta'?'firme, casi todo lo que marcaste lleva al mismo cuadro.':seg==='media'?'probable: la mayor parte de lo que marcaste lleva a este cuadro, pero hay datos que apuntan a otro.':'dudoso: lo que marcaste se reparte entre varios cuadros. Hacé el interrogatorio y tomá el pulso antes de decidir.'}</li>`;
   if(c.length&&s.length){const rc=rank(c).filter(x=>x.k!=='NO')[0],rs=rank(s).filter(x=>x.k!=='NO')[0];
    if(rc&&rs&&rc.k!==rs.k)h+=`<li><b>Raíz (Ben) y manifestación (Biao).</b> Raíz, lo de fondo, según el cuerpo: ${e(P[rc.k].n)}. Manifestación, lo que se expresa ahora, según la saburra: ${e(P[rs.k].n)}. Si el cuadro es agudo, doloroso o con saburra gruesa, se trata primero la manifestación; si es crónico y la saburra es fina, se trata la raíz. Habitualmente se tratan juntas: la manifestación con puntos de dispersión y la raíz con puntos de tonificación.</li>`;
    else if(rc&&rs)h+='<li><b>Raíz y manifestación coinciden:</b> el cuerpo y la saburra señalan el mismo cuadro, así que no hace falta separar el tratamiento.</li>'}
   h+=`<li><b>Diferenciar de:</b> ${e(X[A.k]?X[A.k].df:'Contrastar con el pulso y el interrogatorio.')}</li>`;
   if(B&&X[B.k])h+=`<li><b>Para ${e(P[B.k].n)}, diferenciar de:</b> ${e(X[B.k].df)}</li>`;
   const falta=[];if(!x.length)falta.push('la sublingual');if(!y.filter(p=>p.g.startsWith('Pulso')).length)falta.push('el pulso');if(!y.filter(p=>!p.g.startsWith('Pulso')).length)falta.push('temperatura, sed, sueño, heces u orina');
   if(falta.length)h+=`<li><b>Para afinar más, marcá:</b> ${falta.join(', ')}.</li>`;
   h+='</ul>'}
 h+='<h4>Qué es y por qué</h4><ul class="pgh">';
h+=`<li><b>Qué es ${e(P[A.k].n)}:</b> ${e(XQ[A.k]||'')}</li>`;
 h+=`<li><b>Por qué se llega a él.</b> Lo que marcaste dice:<ul>${used(A.k).map(p=>`<li><b>${e(p.g)}: ${e(p.l.toLowerCase())}.</b> ${e(p.m)}</li>`).join('')}</ul>Todo eso junto describe ${e(P[A.k].n)}.</li>`;
if(B)h+=`<li><b>Además, ${e(P[B.k].n)}.</b> ${e(XQ[B.k]||'')} Se suma porque también aparecen: ${used(B.k).map(p=>e(lab(p))).join('; ')}. ${M[A.k].nat.startsWith('Deficiencia')&&!M[B.k].nat.startsWith('Deficiencia')?'La deficiencia es la raíz (Ben) y este cuadro es la manifestación (Biao): se tratan juntos.':M[B.k].nat.startsWith('Deficiencia')&&!M[A.k].nat.startsWith('Deficiencia')?'Este cuadro es la manifestación (Biao) y la deficiencia de abajo es la raíz (Ben): se tratan juntos.':'Se presentan juntos con frecuencia y se tratan en la misma sesión.'}</li>`;
if(dif)h+=`<li><b>Queda como posibilidad ${e(P[dif.k].n)}</b>, pero es de ${TCN[M[dif.k].tc]} y el diagnóstico principal es de ${TCN[mA.tc]}: se contradicen. Puede ser un cuadro mixto o en transición; confirmalo con pulso e interrogatorio antes de tratarlo.</li>`;
 if(!sub){if(c.length&&s.length){const rc=rank(c).filter(x=>x.k!=='NO')[0],rs=rank(s).filter(x=>x.k!=='NO')[0];if(rc&&rs){const tc1=M[rc.k].tc,tc2=M[rs.k].tc;
  h+=(tc1!==tc2&&tc1!=='n'&&tc2!=='n')?`<li><b>El cuerpo y la saburra se contradicen</b> (${TCN[tc1]} frente a ${TCN[tc2]}): puede haber un cuadro mixto, frío arriba y calor abajo, o una transición. No te quedes solo con la lengua.</li>`:`<li><b>El cuerpo y la saburra son coherentes</b>: el cuerpo indica ${e(P[rc.k].n)} y la saburra ${e(P[rs.k].n)}, ${rc.k===rs.k?'el mismo síndrome':'del mismo lado del cuadro'}.</li>`}}
 else if(!s.length)h+='<li>Falta marcar la saburra: sin ella no se ve la profundidad ni el estado de Estómago y humedad.</li>';
 else h+='<li>Falta marcar el cuerpo de la lengua: sin él no se ve la deficiencia de fondo.</li>'}
 if(gr)h+=`<li><b>Profundidad:</b> ${gr.l.startsWith('Delgada')?'saburra delgada, el cuadro es reciente o superficial.':'saburra gruesa, el cuadro ya está en el interior.'}</li>`;
 const yy=all.filter(p=>p.part==='y');
 if(yy.length){const sup=yy.filter(p=>p.w[A.k]),non=yy.filter(p=>!p.w[A.k]&&!p.w.NO);const lg=all.filter(p=>p.part!=='y');const ryy=rank(yy).filter(x=>x.k!=='NO')[0],rll=rank(lg).filter(x=>x.k!=='NO')[0];
h+=`<li><b>Pulso y síntomas:</b> ${sup.length?'confirman '+e(P[A.k].n)+': '+sup.map(p=>e(p.l.toLowerCase())+' ('+e(p.m.replace(/\.$/,''))+')').join('; ')+'.':'no confirman este cuadro.'}${non.length?' No encajan: '+non.map(p=>e(p.l.toLowerCase())).join('; ')+'. Pueden indicar otro cuadro asociado o corregir el diagnóstico.':''}</li>`;
  if(ryy&&rll&&((M[ryy.k].tc==='c'&&M[rll.k].tc==='f')||(M[ryy.k].tc==='f'&&M[rll.k].tc==='c')))h+=`<li><b>La lengua y el pulso o los síntomas se contradicen</b> (${TCN[M[rll.k].tc]} frente a ${TCN[M[ryy.k].tc]}): puede ser un cuadro mixto o en transición; en la práctica se prioriza el pulso y el interrogatorio.</li>`}
 const nf=all.filter(p=>!(p.w[A.k]||(B&&p.w[B.k]))&&!p.w.NO&&!p.g.startsWith('Zona'));
 if(nf.length)h+=`<li><b>No encajan con este diagnóstico:</b> ${nf.map(p=>e(lab(p))).join('; ')}. Pueden indicar otro cuadro asociado: revisalos.</li>`;
 h+='</ul>';
 // plan
 const seen={},pts=[];ids.forEach(k=>codes(k).forEach(cd=>{if(seen[cd])seen[cd].ks.push(k);else{seen[cd]={c:cd,ks:[k]};pts.push(seen[cd])}}));
 const mx=ids.map(k=>M[k].mx);
 const det=ids.map(k=>'<br><span class="mut">'+e(P[k].n)+':</span> '+lk(P[k].m)).join('');
 const moxa=mx.includes(0)?`No usar moxa: ${ids.filter(k=>M[k].mx===0).map(k=>e(P[k].n)).join(' y ')} es un cuadro de calor o de Yin, y el calor la contraindica.`:(mx.every(v=>v===1)?'Sí, indicada: es un cuadro de frío o de deficiencia de Yang.':'Con cautela y solo si no hay calor.')+det;
 const fav=dedupe([].concat(...ids.map(k=>P[k].f))),ev=dedupe([].concat(...ids.map(k=>P[k].e)));
 window.__pgids=ids;
 h+='<h4>Qué hacer</h4>';
 h+=`<p><b>Principio:</b> ${ids.map(k=>e(P[k].p)).join(' ')}</p>`;
 h+='<p><b>Acupuntura:</b> tocá un punto para ver qué hace y por qué se usa.</p><p class="mut" style="margin-bottom:2px">Puntos principales</p>'+ptChips(pts.slice(0,3))+(pts.length>3?'<p class="mut" style="margin-bottom:2px">Puntos de apoyo (según síntomas y tolerancia)</p>'+ptChips(pts.slice(3)):'');
 h+=`<p><b>Moxa:</b> ${moxa}</p>`;
 h+=`<div class="pgdi"><div><b>Dieta: favorecer</b><ul>${fav.map(x=>'<li>'+e(x)+'</li>').join('')}</ul></div><div><b>Dieta: evitar</b><ul>${ev.map(x=>'<li>'+e(x)+'</li>').join('')}</ul></div></div>`;
 h+=extra(ids);
 h+=(yy.length?'':`<p class="mut"><b>Confirmar con:</b> ${ids.map(k=>e(M[k].cf)).filter(Boolean).join(' · ')}</p>`)+'</div>';
 return h}
function chips(){return ''}
let TAB='c',RT='why';
const PN={c:['Cuerpo','Color, forma, movilidad y vitalidad'],s:['Saburra','Color, grosor, naturaleza y distribución'],x:['Sublingual','Levantá la lengua hacia el paladar: color, venas, alteraciones y zona'],y:['Pulso y síntomas','Opcional: confirman o corrigen lo que muestra la lengua']};
const PO=['c','s','x','y'];
const cnt=p=>picks(p).length;
function selHTML(){
 const tabs=PO.map(p=>`<button type="button" class="chip pgtab${TAB===p?' on':''}" data-t="${p}">${p==='y'?'Pulso':PN[p][0]}${cnt(p)?' <span class="pgcn">'+cnt(p)+'</span>':''}</button>`).join('');
 const i=PO.indexOf(TAB),nx=PO[i+1];
 const all=picks('c').concat(picks('s'),picks('x'),picks('y'));
 const sum=all.length?`<div class="pgsum"><span class="mut">Marcaste (tocá para quitar):</span><div class="chips">${all.map(p=>`<button type="button" class="chip on pgrm" data-rm="${p.id}">${e(p.l)} ✕</button>`).join('')}</div></div>`:'';
 return `<div class="pgtabs">${tabs}</div><div class="pgcol pgcol-${TAB}"><p class="mut">${PN[TAB][1]}</p><div class="pgcg">${G.filter(g=>g.part===TAB).map(grp).join('')}</div>${nx?`<button type="button" class="btn sec" data-t="${nx}">Siguiente: ${PN[nx][0]} →</button>`:''}</div>${sum}`}
function core(all){const ra=rank(all);const t=ra.filter(x=>x.k!=='NO'||ra.length===1);if(!t.length)return null;const A=t[0],ids=[A.k];let B=null,dif=null;
 if(t[1]&&t[1].s>=A.s*0.65){const x=t[1];if((M[A.k].tc==='c'&&M[x.k].tc==='f')||(M[A.k].tc==='f'&&M[x.k].tc==='c'))dif=x;else{B=x;ids.push(x.k)}}
 return {ra,A,B,dif,ids}}
function headCard(K,all){const {A,B}=K,mA=M[A.k],nn=all.length||1,sh=Math.min(1,A.c/nn),sg=sh>=0.6?'firme':sh>=0.4?'probable':'dudoso';
 const l1=esl(A.k),l2=B?esl(B.k):'';
 return `<div class="pgi"><div class="mut">Diagnóstico integral</div><p class="pgbig">${e(P[A.k].n)}${B?' <span class="mut">+</span> '+e(P[B.k].n):''}</p>`+
 `<div class="pgtags"><span class="pgtag">${e(mA.nat)}</span><span class="pgtag">${e(TCN[mA.tc])}</span>${mA.loc?`<span class="pgtag">${e(mA.loc)}</span>`:''}</div>`+
 `<div class="pgfirm"><b>${sg}</b><div class="pgbar"><i style="width:${Math.round(sh*100)}%"></i></div><span class="mut">${A.c} de ${all.length} hallazgos lo apoyan</span></div>`+
 `<p><b>Qué es:</b> ${e(XQ[A.k]||'')}</p>`+(B?`<p><b>Además, ${e(P[B.k].n)}:</b> ${e(XQ[B.k]||'')}</p>`:'')+
 ((l1||l2)?`<p class="mut" style="font-size:13px"><b>En tu escuela (La Esencia):</b> ${[l1,l2].filter(Boolean).join(' · ')}</p>`:'')+`</div>`}
function tabWhy(K,all,c,s,x,y){const {A,B,dif}=K,mA=M[A.k];
 const GR=[['c','Cuerpo de la lengua',c],['s','Saburra',s],['x','Sublingual',x],['y','Pulso y síntomas',y]];
 let h='<h4>Qué indica cada hallazgo</h4><p class="mut" style="font-size:13px;margin:0 0 6px">✓ aporta al diagnóstico · ○ apunta a otro cuadro · · neutro</p>';
 GR.forEach(([p,t,L])=>{if(!L.length)return;h+=`<div class="pgfg"><b>${t}</b><ul class="pgf">${L.map(q=>{const neu=q.w.NO||!Object.keys(q.w).length,ok=q.w[A.k]||(B&&q.w[B.k]);return `<li class="${neu?'':ok?'ok':'no'}"><span class="pgm">${neu?'·':ok?'✓':'○'}</span><span><b>${e(q.g)}: ${e(q.l)}.</b> ${e(q.m)}</span></li>`}).join('')}</ul></div>`});
 const bl=[],nn=all.length||1,sh=A.c/nn;
 bl.push('<b>Qué tan firme es:</b> '+(sh>=0.6?'firme, casi todo lo que marcaste lleva al mismo cuadro.':sh>=0.4?'probable: la mayor parte lleva a este cuadro, pero hay datos que apuntan a otro.':'dudoso: lo que marcaste se reparte entre varios cuadros. Hacé el interrogatorio y tomá el pulso antes de decidir.'));
 const rc=c.length?rank(c).filter(z=>z.k!=='NO')[0]:null,rs=s.length?rank(s).filter(z=>z.k!=='NO')[0]:null;
 if(rc&&rs){const t1=M[rc.k].tc,t2=M[rs.k].tc;
  if(rc.k===rs.k)bl.push('<b>Cuerpo y saburra coinciden:</b> los dos señalan '+e(P[rc.k].n)+', no hace falta separar el tratamiento.');
  else if(t1!==t2&&t1!=='n'&&t2!=='n')bl.push(`<b>El cuerpo y la saburra se contradicen</b> (${TCN[t1]} frente a ${TCN[t2]}): puede haber un cuadro mixto, frío arriba y calor abajo, o una transición. No te quedes solo con la lengua.`);
  else bl.push(`<b>Raíz (Ben) y manifestación (Biao):</b> la raíz, lo de fondo, se lee en el cuerpo (${e(P[rc.k].n)}); la manifestación, lo que se expresa ahora, en la saburra (${e(P[rs.k].n)}). Si el cuadro es agudo o la saburra es gruesa, se trata primero la manifestación; si es crónico y la saburra es fina, la raíz. Habitualmente se tratan juntas.`)}
 else if(!s.length)bl.push('Falta marcar la saburra: sin ella no se ve la profundidad ni el estado de Estómago y humedad.');
 else if(!c.length)bl.push('Falta marcar el cuerpo de la lengua: sin él no se ve la deficiencia de fondo.');
 if(B)bl.push(`<b>Se suma ${e(P[B.k].n)}</b> porque también aparecen: ${all.filter(q=>q.w[B.k]).map(q=>e(q.g+': '+q.l.toLowerCase())).join('; ')}. ${mA.nat.startsWith('Deficiencia')&&!M[B.k].nat.startsWith('Deficiencia')?'La deficiencia es la raíz y este cuadro la manifestación: se tratan juntos.':M[B.k].nat.startsWith('Deficiencia')&&!mA.nat.startsWith('Deficiencia')?'Este cuadro es la manifestación y la deficiencia la raíz: se tratan juntos.':'Se presentan juntos con frecuencia y se tratan en la misma sesión.'}`);
 if(dif)bl.push(`<b>Queda como posibilidad ${e(P[dif.k].n)}</b>, pero es de ${TCN[M[dif.k].tc]} y el diagnóstico principal es de ${TCN[mA.tc]}: se contradicen. Puede ser un cuadro mixto o en transición; confirmalo con pulso e interrogatorio.`);
 const gr=all.find(q=>q.g==='Grosor');if(gr)bl.push('<b>Profundidad:</b> '+(gr.l.startsWith('Delgada')?'saburra delgada, el cuadro es reciente o superficial.':'saburra gruesa, el cuadro ya está en el interior.'));
 if(y.length){const sup=y.filter(q=>q.w[A.k]),non=y.filter(q=>!q.w[A.k]&&!q.w.NO);
  bl.push('<b>Pulso y síntomas:</b> '+(sup.length?'confirman '+e(P[A.k].n)+'.':'no confirman este cuadro.')+(non.length?' No encajan: '+non.map(q=>e(q.l.toLowerCase())).join('; ')+'. Pueden indicar otro cuadro asociado o corregir el diagnóstico.':''));
  const ry=rank(y).filter(z=>z.k!=='NO')[0],rl=rank(all.filter(q=>q.part!=='y')).filter(z=>z.k!=='NO')[0];
  if(ry&&rl&&((M[ry.k].tc==='c'&&M[rl.k].tc==='f')||(M[ry.k].tc==='f'&&M[rl.k].tc==='c')))bl.push(`<b>La lengua y el pulso o los síntomas se contradicen</b> (${TCN[M[rl.k].tc]} frente a ${TCN[M[ry.k].tc]}): se prioriza el pulso y el interrogatorio.`)}
 bl.push('<b>Diferenciar de:</b> '+e(X[A.k]?X[A.k].df:'Contrastar con el pulso y el interrogatorio.'));
 if(B&&X[B.k])bl.push(`<b>Para ${e(P[B.k].n)}, diferenciar de:</b> ${e(X[B.k].df)}`);
 const falta=[];if(!x.length)falta.push('la sublingual');if(!y.filter(q=>q.g.startsWith('Pulso')).length)falta.push('el pulso');if(!y.filter(q=>!q.g.startsWith('Pulso')).length)falta.push('temperatura, sed, sueño, heces u orina');
 if(falta.length)bl.push('<b>Para afinar más, marcá:</b> '+falta.join(', ')+'.');
 return h+'<h4>Cómo se integra</h4><ul class="pgh">'+bl.map(z=>'<li>'+z+'</li>').join('')+'</ul>'}
function planBody(k){const p=P[k],m=M[k],rest=p.a.split(/\.\s/).slice(1).join('. ');return `<p><b>Principio de tratamiento:</b> ${e(p.p)}</p>${esl(k)?`<p><b>En tu escuela:</b> ${esl(k)}</p>`:''}<p><b>Acupuntura:</b> tocá un punto para ver qué hace y por qué se usa.</p><div>${ptChips(lst(k))}</div>${rest?`<p class="mut">${lk(rest)}</p>`:''}<p><b>Moxa:</b> ${lk(p.m)}</p><div class="pgdi"><div><b>Dieta: favorecer</b><ul>${p.f.map(z=>'<li>'+e(z)+'</li>').join('')}</ul></div><div><b>Dieta: evitar</b><ul>${p.e.map(z=>'<li>'+e(z)+'</li>').join('')}</ul></div></div><p class="mut"><b>Confirmar con:</b> ${e(m.cf)}</p>${X[k]?`<p><b>Diferenciar de:</b> ${e(X[k].df)}</p>`+extra([k]):''}`}
function tabDo(K,all){const {ids}=K,yy=all.filter(q=>q.part==='y');
 const seen={},pts=[];ids.forEach(k=>codes(k).forEach(cd=>{if(seen[cd])seen[cd].ks.push(k);else{seen[cd]={c:cd,ks:[k]};pts.push(seen[cd])}}));
 const mx=ids.map(k=>M[k].mx),det=ids.map(k=>'<br><span class="mut">'+e(P[k].n)+':</span> '+lk(P[k].m)).join('');
 const moxa=mx.includes(0)?`No usar moxa: ${ids.filter(k=>M[k].mx===0).map(k=>e(P[k].n)).join(' y ')} es un cuadro de calor o de Yin, y el calor la contraindica.`:(mx.every(v=>v===1)?'Sí, indicada: es un cuadro de frío o de deficiencia de Yang.':'Con cautela y solo si no hay calor.')+det;
 const fav=dedupe([].concat(...ids.map(k=>P[k].f))),ev=dedupe([].concat(...ids.map(k=>P[k].e)));
 let h=`<p><b>Principio:</b> ${ids.map(k=>e(P[k].p)).join(' ')}</p><p><b>Acupuntura:</b> tocá un punto para ver qué hace y por qué se usa.</p><p class="mut" style="margin-bottom:2px">Puntos principales</p><div>${ptChips(pts.slice(0,3))}</div>`+(pts.length>3?`<p class="mut" style="margin-bottom:2px">Puntos de apoyo (según síntomas y tolerancia)</p><div>${ptChips(pts.slice(3))}</div>`:'');
 h+=`<p><b>Moxa:</b> ${moxa}</p><div class="pgdi"><div><b>Dieta: favorecer</b><ul>${fav.map(z=>'<li>'+e(z)+'</li>').join('')}</ul></div><div><b>Dieta: evitar</b><ul>${ev.map(z=>'<li>'+e(z)+'</li>').join('')}</ul></div></div>`+extra(ids);
 return h+(yy.length?'':`<p class="mut"><b>Confirmar con:</b> ${ids.map(k=>e(M[k].cf)).filter(Boolean).join(' · ')}</p>`)}
function tabOrg(K,all,x){let h=organs(all,K.ids,K.ra)||'<p class="mut">Marcá más hallazgos para ver los órganos.</p>';
 const zs=x.filter(q=>q.g.startsWith('Zona'));
 if(zs.length)h+=`<div class="pgorg"><h3 style="margin-top:0">Región del cuerpo reflejada (sublingual)</h3><ul class="pgh">${zs.map(q=>`<li><b>${e(q.l)}:</b> ${e(q.m)}</li>`).join('')}</ul><p class="mut" style="font-size:13px">La zona sublingual se lee como un cuerpo acostado: arriba la cabeza, luego el pecho, en el medio la columna, abajo el abdomen y, más abajo, los genitales.</p></div>`;
 return h}
function tabAlt(K,all,others){if(!others.length)return '<p class="mut">No aparecen otros cuadros relevantes con lo que marcaste.</p>';
 return '<p class="mut" style="font-size:13px">Otros cuadros que también podrían estar presentes. Tocá uno para ver qué es y cómo se trata.</p>'+others.map(z=>{const why=all.filter(q=>q.w[z.k]).map(q=>e(q.g+': '+q.l.toLowerCase())).join('; ');return `<details class="pgd"><summary><b>${e(P[z.k].n)}</b> <span class="mut">· ${z.c} hallazgo${z.c>1?'s':''}</span></summary><div class="pgp"><p><b>Qué es:</b> ${e(XQ[z.k]||'')}</p>${why?`<p class="mut"><b>Lo sugieren:</b> ${why}.</p>`:''}${planBody(z.k)}</div></details>`}).join('')}
function res(){const c=picks('c'),s=picks('s'),x=picks('x'),y=picks('y'),all=c.concat(s,x,y);
 if(!all.length)return '<p class="mut">Marcá lo que ves en la lengua del paciente y acá aparece el diagnóstico, por qué se llega a él y qué hacer.</p>';
 const K=core(all);if(!K)return '';window.__pgids=K.ids;
 let h='';const al=x.filter(p=>/Bultos|Hematoma/.test(p.l));
 if(al.length)h+=`<div class="pgalert"><b>Señal de alerta:</b> ${al.map(p=>e(p.l.toLowerCase())).join(' y ')}. Según el material, hay que dar tratamiento rápido y conviene derivar a estudios médicos (riesgo cardiovascular o cerebrovascular, o crecimiento anormal). No lo dejes solo en la lengua.</div>`;
 h+=headCard(K,all);
 const others=K.ra.filter(z=>!K.ids.includes(z.k)&&z.k!=='NO').slice(0,4);
 const T=[['why','Por qué'],['do','Qué hacer'],['org','Órganos'],['alt','Otras'+(others.length?' ('+others.length+')':'')]];
 h+='<div class="pgtabs pgrt">'+T.map(t=>`<button type="button" class="chip pgtab${RT===t[0]?' on':''}" data-rt="${t[0]}">${t[1]}</button>`).join('')+'</div>';
 h+='<div class="pgbody">'+(RT==='why'?tabWhy(K,all,c,s,x,y):RT==='do'?tabDo(K,all):RT==='org'?tabOrg(K,all,x):tabAlt(K,all,others))+'</div>';
 h+='<p class="pgn">Orientación de estudio basada en los apuntes de glosodiagnóstico (Massimino). La lengua nunca se interpreta sola: confirmá con pulso, interrogatorio y cara (Si Zhen He Cang). Saburra negra: preguntar por antidiarreicos con bismuto o alimentos que pigmenten antes de interpretarla. La moxa se evita siempre con signos de calor.</p>';
 return h}
function ptTap(b){const box=b.closest('details,.pgi')||document,wrap=b.parentElement,note=wrap.parentElement.querySelector('.pgnote'),c=b.dataset.c,ks=b.dataset.k.split(','),pt=PT[c]||['',''];const on=b.classList.contains('on');wrap.querySelectorAll('.pgpt').forEach(x=>x.classList.remove('on'));if(on){note.hidden=true;return}b.classList.add('on');note.hidden=false;
  note.innerHTML=(R.PI&&R.PI[c]&&IM[R.PI[c]]?'<img class="pgimg" src="'+IM[R.PI[c]]+'" alt="Ubicación de '+e(c)+'">':'')+'<b>'+e(c)+' '+e(pt[0])+'</b><br><b>Qué hace:</b> '+e(pt[1])+'<br><b>Por qué acá:</b> '+ks.map(k=>'en '+e(P[k].n)+' se usa para '+MV[mode(k,c)]+': '+e(P[k].p.charAt(0).toLowerCase()+P[k].p.slice(1))).join(' ')+' <a class="xl" data-m="mr" data-k="'+c.replace('-','')+'">Ver ficha completa</a>'+(in100(c)?' · <a class="xl" data-m="pt" data-k="'+c.replace('-','')+'">Ver en los 100 puntos</a>':'');}
if(host){
function draw(){host.querySelector('.pgsel').innerHTML=selHTML();host.querySelector('.pgres').innerHTML=res()}
host.innerHTML='<div class="pgsel"></div><button type="button" class="btn sec" id="pgx">Limpiar selección</button><div class="pgres"></div>';
draw();
host.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
 if(b.classList.contains('pgpt')){ptTap(b);return}
 const st=scrollY;
 if(b.id==='pgx'){G.forEach(g=>S[g.k]=g.multi?[]:'');TAB='c';RT='why';draw();return}
 if(b.dataset.t){TAB=b.dataset.t;draw();scrollTo(0,st);return}
 if(b.dataset.rt){RT=b.dataset.rt;draw();scrollTo(0,st);return}
 if(b.dataset.rm){const [gk,oid]=b.dataset.rm.split('.');const g=G.find(x=>x.k===gk);if(g.multi)S[gk]=S[gk].filter(z=>z!==oid);else S[gk]='';draw();scrollTo(0,st);return}
 const gb=b.closest('[data-g]');if(!gb)return;const g=G.find(x=>x.k===gb.dataset.g),id=b.dataset.o;
 if(g.multi){const i=S[g.k].indexOf(id);if(i>=0)S[g.k].splice(i,1);else S[g.k].push(id)}else S[g.k]=S[g.k]===id?'':id;
 draw();scrollTo(0,st)});
}
}

// ===== Mapa de los Cinco Elementos (inicio) =====
function cmHome(host){
const CM=R.CM||{},ORD=['FU','TI','ME','AG','MA'];
const esc2=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const I100=new Set(Object.values(R.PT||{}).filter(v=>v.f).map(v=>v.c));
const lk=(m,s,k,l)=>`<a class="xl" data-m="${m}" data-s="${esc2(s)}" data-k="${esc2(k)}">${l}</a>`;
let sel=(()=>{try{return localStorage.getItem('cmSel')}catch(_){return null}})();if(!CM[sel])sel='FU';
let mode='sheng';
const P=ORD.map((k,i)=>{const a=(-90+72*i)*Math.PI/180;return {k,x:180+118*Math.cos(a),y:172+118*Math.sin(a)}});
const pos=k=>P.find(p=>p.k===k);
function arrow(a,b,cls,r){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d;return `<line class="${cls}" x1="${a.x+ux*(r+2)}" y1="${a.y+uy*(r+2)}" x2="${b.x-ux*(r+7)}" y2="${b.y-uy*(r+7)}" marker-end="url(#cmah${cls==='cmk'?'k':'s'})"/>`}
function wheel(){
 const r=33;let s=`<svg class="cmsvg" viewBox="0 -18 360 368" role="img" aria-label="Mapa de los cinco elementos"><defs><marker id="cmahs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker><marker id="cmahk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--or)"/></marker></defs>`;
 if(mode!=='ke')ORD.forEach((k,i)=>{s+=arrow(pos(k),pos(ORD[(i+1)%5]),'cms',r)});
 if(mode!=='sheng')ORD.forEach((k,i)=>{s+=arrow(pos(k),pos(ORD[(i+2)%5]),'cmk',r)});
 P.forEach(p=>{const e=CM[p.k],on=p.k===sel;s+=`<g class="cmn${on?' on':''}" data-k="${p.k}" tabindex="0" role="button" aria-label="${e.n}"><circle cx="${p.x}" cy="${p.y}" r="${r+(on?4:0)}" fill="${e.col}"/><text x="${p.x}" y="${p.y-2}" class="cmz">${e.zh}</text><text x="${p.x}" y="${p.y+17}" class="cmt">${e.n}</text></g>`;
  const top=p.k==='FU'||p.k==='MA',by=p.y+(top?-r-(on?14:10):r+(on?15:12));s+=`<text x="${p.x}" y="${by}" class="cmo">${e.estacion.replace(' (Chang Xia)','')} · ${e.zang.split(' /')[0]}</text><text x="${p.x}" y="${by+(top?-12:12)}" class="cmo cmo2" style="fill:${e.col}">Sabor ${e.sabor.toLowerCase()}</text>`});
 return s+'</svg>'}
function panel(k){const e=CM[k];if(!e)return '';
 const nm=x=>CM[x].n;
 const chip=(a,b)=>`<span class="cmc"><i>${a}</i>${b}</span>`;
 const row=(a,b)=>`<div class="cmr"><span>${a}</span><b>${b}</b></div>`;
 let h=`<div class="cmh" style="--ec:${e.col}"><div class="cmz2">${e.zh}</div><div><h2>${e.n}</h2><p>${e.prop}</p><p class="cmsh">«${e.sh}» <span class="mut">(Shang Shu)</span></p></div></div>
 <div class="cmcs">${chip('Órgano',e.zang)}${chip('Víscera',e.fu)}${chip('Estación',e.estacion)}${chip('Emoción',e.emocion)}${chip('Sabor',e.sabor)}${chip('Clima',e.clima)}</div>`;
 h+=`<details class="cmd" open><summary>Correspondencias completas</summary><div class="cmg">${row('Color',e.color)}${row('Órgano (Zang)',e.zang)}${row('Víscera (Fu)',e.fu)}${row('Sentido',e.sentido)}${row('Orificio',e.orificio)}${row('Tejido',e.tejido)}${row('Líquido',e.liquido)}${row('Emoción (pasión)',e.emocion)}${row('Alma (cualidad psíquica)',e.alma)}${row('Sabor',e.sabor)}${row('Voz',e.voz)}${row('Nota musical',e.nota)}${row('Olor',e.olor)}${row('Clima',e.clima)}${row('Estación',e.estacion)}${row('Orientación',e.orient)}${row('Etapa',e.etapa)}${row('Energía',e.energia)}${row('Planeta',e.planeta)}${row('Cereal',e.cereal)}${row('Animal',e.animal)}${row('Número',e.num)}</div>
 <p class="mut cmf">Fuente: tu material de Diagnóstico I, «Cinco Movimientos». ${lk('d1','Cinco Movimientos','','Abrir la clase')} · ${lk('d1','Zang Fu 1','','Zang (órganos)')} · ${lk('d1','Zang Fu 2','','Fu (vísceras)')} · ${lk('d1','Liu Yin 4','','Emociones')}</p></details>`;
 const sb=e.sb;if(sb){const SO=['MA','FU','TI','ME','AG'];
 h+=`<details class="cmd" open><summary>Sabor ${e.sabor}: acción y alimentos</summary><div class="cmsabs" role="group" aria-label="Los cinco sabores">${SO.map(x=>`<button data-g="${x}" class="${x===k?'on':''}" style="--ec:${CM[x].col}">${CM[x].sabor}<small>${CM[x].n}</small></button>`).join('')}</div>
 <div class="cmb"><h4>Elemento</h4><div>${sb.nat}</div></div><div class="cmb"><h4>Órganos</h4><div>${e.zang} · ${e.fu}</div></div><div class="cmb"><h4>Movimiento energético</h4><div>${sb.mov}</div></div><div class="cmb"><h4>Acción energética</h4><div>${sb.acc}</div></div><div class="cmb"><h4>Alimentos</h4><div>${sb.ali}</div></div><div class="cmb"><h4>Más alimentos y remedios</h4><div>${sb.mas}</div></div><div class="cmb"><h4>Usos terapéuticos</h4><div>${sb.uso}</div></div>
 <p class="mut cmf">Fuente: tu módulo de Nutrición (clases de Marisa Marine). ${lk('nu','Los cinco sabores','','Abrir Los cinco sabores y los cinco movimientos')}</p></details>`}
 const L=e.lk;
 h+=`<details class="cmd" open><summary>Órganos, meridianos y síndromes</summary><p><b>Meridianos:</b> ${L.mer.map(m=>lk('mr',m[0],'',m[1])).join(' · ')}</p><p><b>Síndromes en tu escuela:</b> ${L.es.map(m=>lk('es',m[0],'',m[1])).join(' · ')} · ${lk('sd','','','Cuadro central de síndromes')}</p><p><b>Patrones de alimentación (Genís Sol):</b> ${L.nt.map(m=>lk('nt',m[0],'',m[1])).join(' · ')}</p><p><b>Lengua:</b> ${lk('gl','Canales y relación','','Canales y relación de la lengua con los órganos')} · ${lk('pg','Práctica','','Practicar glosodiagnóstico')}</p></details>`;
 h+=`<details class="cmd"><summary>Estación y alimentación: ${e.estacion}</summary><p class="mut cmf">Cuadro resumen de las cinco estaciones (Genís Sol, tu módulo de Nutrición). ${lk('nu',L.est[1],'',L.est[2])} · ${lk('nu','Cuadro resumen de las cinco estaciones','','Ver el cuadro completo')} · ${lk('nu','Los cinco sabores','','Los cinco sabores')}</p>${e.est.map(x=>`<div class="cmb"><h4>${x[0]}</h4><div>${x[1]}</div></div>`).join('')}</details>`;
 h+=`<details class="cmd"><summary>Puntos clave de los meridianos del ${e.n}</summary><p class="mut cmf">Punto de tonificación, de sedación y punto fuente (Yuan) de cada meridiano. Es teoría clásica que agregué yo: no figura en tus apuntes. Verde claro: está entre los 100 puntos. Tocá un punto para abrir su ficha en Meridianos.</p><div class="cmpts">${e.pts.map(p=>{const c=x=>`<a class="xl cmpt${I100.has(x)?' g':''}" data-m="mr" data-s="${esc2(p[0])}" data-k="${x}">${x}</a>`;return `<div class="cmrow"><b>${p[0]}</b><span>Tonificar ${c(p[2])}</span><span>Sedar ${c(p[3])}</span><span>Fuente ${c(p[4])}</span></div>`}).join('')}</div></details>`;
 h+=`<details class="cmd"><summary>Ciclos: generación y control</summary><div class="cmcy"><div><b>Genera (hijo)</b><button data-g="${e.gen}">${nm(e.gen)}</button></div><div><b>Lo genera (madre)</b><button data-g="${e.madre}">${nm(e.madre)}</button></div><div><b>Controla (nieto)</b><button data-g="${e.ctl}">${nm(e.ctl)}</button></div><div><b>Lo controla (abuelo)</b><button data-g="${e.abuelo}">${nm(e.abuelo)}</button></div></div>
 <p><b>${e.n} → ${nm(e.gen)}:</b> cada movimiento favorece al que le sigue en el ciclo de generación (Sheng). <b>${e.n} ⟂ ${nm(e.ctl)}:</b> lo controla en el ciclo Ke.</p>
 <p><b>Ejemplos de tus apuntes</b></p><ul>${e.ex.map(x=>`<li>${x}</li>`).join('')}</ul>
 <p class="mut cmf">Patología: <b>Cheng</b> (opresión, sobrecontrol) y <b>Wu</b> (rebelión, el más grave) en el ciclo Ke; por vacío o por plenitud en el ciclo Sheng. ${lk('d1','Cinco Movimientos','','Leer la clase completa')}</p></details>`;
 return h}
function draw(){
 host.innerHTML=`<div class="cmw"><div class="cmtop"><h2 class="hh">Los cinco movimientos</h2><p class="mut hs">Tocá un elemento para ver todo lo que le corresponde y entrar a cada tema.</p><div class="cmmode" role="group" aria-label="Ciclo">${[['sheng','Generación'],['ke','Control'],['both','Ambos']].map(m=>`<button data-md="${m[0]}" class="${mode===m[0]?'on':''}">${m[1]}</button>`).join('')}</div></div><div class="cmgrid"><div class="cmwh">${wheel()}<p class="mut cmlg"><span class="lgs"></span> Generación (Sheng) <span class="lgk"></span> Control (Ke)</p></div><div class="cmpn" id="cmpn">${panel(sel)}</div></div></div>`}
function pick(k){sel=k;try{localStorage.setItem('cmSel',k)}catch(_){}draw()}
host.addEventListener('click',e=>{const n=e.target.closest('.cmn');if(n){pick(n.dataset.k);return}const g=e.target.closest('[data-g]');if(g){pick(g.dataset.g);host.scrollIntoView({block:'start'});return}const m=e.target.closest('[data-md]');if(m){mode=m.dataset.md;draw()}});
host.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('.cmn')){e.preventDefault();pick(e.target.closest('.cmn').dataset.k)}});
draw()}

function sdInit(){const dc=$('#dc');if(!dc||D[V.di].k!=='sd')return;
 const LC=['pálida','roja','púrpura','azulada','amarilla','blanca','pegajosa','seborreica','hinchada','delgada','agrietada','sin saburra','con marcas'],PC=['tenso','cuerda','deslizante','resbaladizo','débil','rápido','lento','fino','profundo','vacío','superficial','irregular'];
 const bar=document.createElement('div');bar.className='sdf';
 bar.innerHTML=`<div class="r"><b>Lengua</b><input id="fl" placeholder="ej. pálida, hinchada (la coma une varios)" autocomplete="off">${LC.map(x=>`<button data-f="fl" data-v="${x}">${x}</button>`).join('')}</div><div class="r"><b>Pulso</b><input id="fp" placeholder="ej. cuerda, rápido" autocomplete="off">${PC.map(x=>`<button data-f="fp" data-v="${x}">${x}</button>`).join('')}</div><div class="r"><span id="fc" class="mut"></span><button id="fx">Limpiar</button></div>`;
 dc.insertBefore(bar,dc.querySelector('blockquote').nextSibling);
 const rows=[...dc.querySelectorAll('tr[data-l]')],hs=[...dc.querySelectorAll('h4')];
 const T=id=>$(id).value.split(',').map(x=>norm(x).trim()).filter(Boolean);
 function ap(){const l=T('#fl'),p=T('#fp');let n=0;rows.forEach(r=>{const ok=l.every(t=>r.dataset.l.includes(t))&&p.every(t=>r.dataset.p.includes(t));r.style.display=ok?'':'none';if(ok)n++});
  hs.forEach(h=>{const tw=h.nextElementSibling;if(!tw)return;const any=[...tw.querySelectorAll('tr[data-l]')].some(r=>r.style.display!=='none');h.style.display=any?'':'none';tw.style.display=any?'':'none'});
  $('#fc').textContent=(l.length||p.length)?n+' de '+rows.length+' síndromes':rows.length+' síndromes';
  bar.querySelectorAll('button[data-f]').forEach(b=>{const cur=T('#'+b.dataset.f);b.classList.toggle('on',cur.includes(norm(b.dataset.v)))})}
 bar.oninput=ap;
 bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='fx'){$('#fl').value='';$('#fp').value='';return ap()}
  const i=$('#'+b.dataset.f),cur=i.value.split(',').map(x=>x.trim()).filter(Boolean),v=b.dataset.v,k=cur.findIndex(x=>norm(x)===norm(v));if(k>=0)cur.splice(k,1);else cur.push(v);i.value=cur.join(', ');ap()};
 ap()}
let GCAT='';
const GC=[['Glosario','gz'],['Síndromes','sd es'],['Puntos y meridianos','pt su pa mr mt'],['Plantas y fórmulas','fm ft'],['Alimentación','nu nt'],['Diagnóstico y causas','d1 gl'],['Otras terapias','mx vt tf tx tp']];
function vGlobal(q,keep){
 const terms=q.split(',').map(x=>norm(x).replace(/\s+/g,' ').trim()).filter(x=>x.length>1),gr=$('#gr'),gg=$('#cmapp');
 if(!keep)GCAT='';
 if(!terms.length){gr.innerHTML='';gg.style.display='';return}gg.style.display='none';
 const res=terms.map(trx),by={};
 IDX.forEach(x=>{if(res.every(t=>t.test(x.n))){const k=groupOf(x.di);(by[k]=by[k]||[]).push(x)}});
 const cnt=GC.map(c=>c[1].split(' ').reduce((n,k)=>n+(by[k]?by[k].length:0),0)),tot=cnt.reduce((a,b)=>a+b,0);
 const chips=tot?`<p class="mut" style="margin:10px 0 0">¿Qué querés ver de «${esc(q.trim())}»?</p><div class="chips"><button class="chip${GCAT?'':' on'}" data-c="">Todo ${tot}</button>`+GC.map((c,i)=>cnt[i]?`<button class="chip${GCAT===c[0]?' on':''}" data-c="${c[0]}">${c[0]} ${cnt[i]}</button>`:'').join('')+'</div>':'';
 const sel=GC.find(c=>c[0]===GCAT),allow=sel?sel[1].split(' '):null,lim=sel?15:6;
 const ks=Object.keys(by).filter(k=>!allow||allow.includes(k)),all=[];
 gr.innerHTML=chips+(ks.length?ks.map(k=>{const L=by[k],sh=L.slice(0,lim);return `<h3 class="gh">${esc(label(D[dIdx(k)]))} <span class="mut">${L.length}</span></h3>`+sh.map(x=>{all.push(x);return `<div class="card res" data-i="${all.length-1}"><div class="src">${esc(D[x.di].s[x.si].t)}${x.h&&x.h!==x.t?' › '+esc(x.h.slice(0,50)):''}</div><p>${hl(x.t,res)}</p></div>`}).join('')+(L.length>lim?`<p class="mut">y ${L.length-lim} más: abrí el material y buscá ahí para ver todos.</p>`:'')}).join(''):'<p class="mut">Sin resultados. Probá con una sola palabra (la coma une varios términos).</p>');
 gr.onclick=e=>{const ch=e.target.closest('.chip');if(ch){GCAT=ch.dataset.c;vGlobal(q,1);return}const c=e.target.closest('.res');if(!c)return;const x=all[c.dataset.i];openSec(x.di,x.si,x.b)};
}
function vResults(terms){
 const g=groupOf(V.di),res=terms.map(trx);
 let r=IDX.filter(x=>groupOf(x.di)===g&&res.every(t=>t.test(x.n)));const tot=r.length;r=r.slice(0,60);
 const out=$('#body');
 out.innerHTML=`<p class="mut">${tot} resultado${tot==1?'':'s'}${tot>60?' (se muestran 60)':''}</p>`+r.map((x,i)=>`<div class="card res" data-i="${i}"><div class="src">${esc(D[x.di].s[x.si].t)}${x.h&&x.h!==x.t?' › '+esc(x.h.slice(0,50)):''}${PAIR[groupOf(x.di)]?' · '+PN[D[x.di].k]:''}</div><p>${hl(x.t,res)}</p></div>`).join('');
 out.onclick=e=>{const c=e.target.closest('.res');if(!c)return;const x=r[c.dataset.i];openSec(x.di,x.si,x.b)};
}
const SW=new Set(['de','del','la','el','los','las','y','en','con']);
function trx(t){let w=t.split(' ');const k=w.filter(x=>!SW.has(x));if(k.length)w=k;
 return new RegExp(w.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('(?:\\s+(?:de la|del|de|la|el|los|las|y|en|con))*\\s+'))}
function hl(t,terms){ // accent-insensitive highlight
 const nt=norm(t);let ranges=[];
 terms.forEach(w=>{const g=new RegExp(w.source,'g');let m;while((m=g.exec(nt))){if(!m[0].length){g.lastIndex++;continue}ranges.push([m.index,m.index+m[0].length])}});
 ranges.sort((a,b)=>a[0]-b[0]);
 const m=[];ranges.forEach(r=>{const l=m[m.length-1];if(l&&r[0]<=l[1])l[1]=Math.max(l[1],r[1]);else m.push(r.slice())});
 let st=0,en=t.length;if(t.length>260){const f=m.length?m[0][0]:0;st=Math.max(0,f-90);en=Math.min(t.length,st+260)}
 let o='',p=st;m.forEach(r=>{if(r[1]<=st||r[0]>=en)return;const a=Math.max(r[0],st),b=Math.min(r[1],en);o+=esc(t.slice(p,a))+'<mark>'+esc(t.slice(a,b))+'</mark>';p=b});
 o+=esc(t.slice(p,en));return (st>0?'…':'')+o+(en<t.length?'…':'');
}
// ---------- PRACTICAR
let P={mats:new Set(DV.map(d=>d.k)),mode:'test',n:10,sess:null,focus:'todo',sec:''};
function stat(q){return S.q[q.id]||{r:0,w:0,l:null,t:0}}
function pick(pool,exclude){
 const w=pool.map(q=>{if(exclude.has(q.id))return 0;const s=stat(q);let x=s.t===0?3:s.l===0?4:Math.max(.3,1.4-s.r*.3);return x});
 let tot=w.reduce((a,b)=>a+b,0);if(!tot)return null;let r=Math.random()*tot;for(let i=0;i<pool.length;i++){r-=w[i];if(r<=0)return pool[i]}return pool[pool.length-1];
}
let HOST=null;
function vPrac(h){HOST=h||HOST;
 
 if(P.sess&&P.sess.on){return qView()}
 const base=Q.filter(q=>P.mats.has(q.m));
 const isE=q=>{const s=stat(q);return s.t&&s.l===0},isN=q=>!stat(q).t,isD=q=>{const s=stat(q);return s.t&&s.l===1&&s.r>=2};
 const nE=base.filter(isE).length,nN=base.filter(isN).length,nD=base.filter(isD).length;
 const one=P.mats.size===1?[...P.mats][0]:null;if(!one)P.sec='';
 let pool=base.filter(q=>P.focus==='err'?isE(q):P.focus==='new'?isN(q):true);
 if(P.sec!=='')pool=pool.filter(q=>(q.dk||q.m)+':'+q.p===P.sec);
 const sm={};base.forEach(q=>{const k=(q.dk||q.m)+':'+q.p;sm[k]=(sm[k]||0)+1});
 const secOpts=one?'<b>Tema</b><select id="psec"><option value="">Todos los temas</option>'+Object.keys(sm).map(k=>{const [dk,p]=k.split(':');const di=dIdx(dk);const nm=di>=0&&D[di].s[+p]?D[di].s[+p].t:('Tema '+(+p+1));return `<option value="${k}"${P.sec===k?' selected':''}>${esc(nm)} (${sm[k]})</option>`}).join('')+'</select>':'';
 HOST.innerHTML=`<div class="ph"><h1>Practicar</h1><p class="mut">Preguntas armadas a partir de tus apuntes.</p></div><div class="card"><div class="pst"><b>Tu avance:</b> ${nD} dominadas de ${base.length} · ${nE} para repasar · ${nN} sin ver<div class="bar"><i style="width:${base.length?nD/base.length*100:0}%"></i></div></div>${V.v==='prac'?`<b>Materiales</b><div class="chips" id="pm">${DV.map(d=>`<button class="chip ${P.mats.has(d.k)?'on':''}" data-k="${d.k}">${label(d)}</button>`).join('')}</div>`:''}
 ${secOpts}<b>Qué practicar</b><div class="chips" id="pfo"><button class="chip ${P.focus=='todo'?'on':''}" data-v="todo">Todas (${base.length})</button><button class="chip ${P.focus=='err'?'on':''}" data-v="err">Mis errores (${nE})</button><button class="chip ${P.focus=='new'?'on':''}" data-v="new">Sin ver (${nN})</button></div>
 <b>Modo</b><div class="chips" id="pmo"><button class="chip ${P.mode=='test'?'on':''}" data-v="test">Test (opciones)</button><button class="chip ${P.mode=='cards'?'on':''}" data-v="cards">Tarjetas</button><button class="chip ${P.mode=='exam'?'on':''}" data-v="exam">Examen</button></div>${P.mode=='exam'?'<p class="mut" style="margin:2px 0 6px">En el examen no ves si acertaste hasta el final; al terminar aparecen solo las que fallaste.</p>':''}
 <b>Cantidad</b><div class="chips" id="pn">${[10,20,0].map(n=>`<button class="chip ${P.n===n?'on':''}" data-v="${n}">${n||'Sin límite'}</button>`).join('')}</div>
 <p class="mut">${pool.length} preguntas disponibles. Salen primero las que nunca viste o fallaste.</p>
 <button class="btn full" id="go" ${pool.length?'':'disabled'}>Empezar</button></div>
 <p class="mut">Las preguntas están redactadas a partir de los apuntes: si alguna no coincide con lo que dio tu profe, confiá en tu material y avisá para corregirla.</p>`;
 if($('#pm'))$('#pm').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;P.mats.has(k)?P.mats.delete(k):P.mats.add(k);vPrac()};
 $('#pfo').onclick=e=>{const b=e.target.closest('button');if(b){P.focus=b.dataset.v;vPrac()}};
 if($('#psec'))$('#psec').onchange=e=>{P.sec=e.target.value;vPrac()};
 $('#pmo').onclick=e=>{const b=e.target.closest('button');if(b){P.mode=b.dataset.v;vPrac()}};
 $('#pn').onclick=e=>{const b=e.target.closest('button');if(b){P.n=+b.dataset.v;vPrac()}};
 $('#go').onclick=()=>{P.sess={on:true,pool,seen:new Set(),i:0,ok:0,done:0,q:null};next()};
}
function next(){const s=P.sess;if(P.n&&s.done>=P.n)return end();
 let ex=s.seen;if(ex.size>=s.pool.length-0){ex=new Set()}
 const q=pick(s.pool,ex);if(!q)return end();s.seen.add(q.id);if(s.seen.size>=s.pool.length)s.seen=new Set([q.id]);
 s.q=q;s.ans=false;s.opts=q.t==='mc'?shuf([q.a,...q.w]):null;qView()}
function end(){const s=P.sess;P.sess.on=false;
 HOST.innerHTML=`<div class="card"><h2 style="margin-top:0">Sesión terminada</h2><p style="font-size:20px">${s.ok} de ${s.done} correctas (${s.done?Math.round(s.ok/s.done*100):0} %)</p>${examRev(s)}
 <div class="row"><button class="btn" id="again">Otra ronda</button><button class="btn sec" id="cfg">Cambiar opciones</button></div></div>`;
 $('#again').onclick=()=>{P.sess={on:true,pool:s.pool,seen:new Set(),ok:0,done:0};next()};HOST.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{const x=s.log.filter(z=>!z.ok)[+b.dataset.ex];openSec(D.findIndex(d=>d.k===(x.q.dk||x.q.m)),x.q.p)});$('#cfg').onclick=()=>{P.sess=null;vPrac()}}
function rec(q,ok){const s=stat(q);s.t++;ok?s.r++:s.w++;s.l=ok?1:0;S.q[q.id]=s;sv(S);P.sess.done++;if(ok)P.sess.ok++}
function qView(){
 const s=P.sess,q=s.q;const head=`<div class="row" style="align-items:center;margin-bottom:6px"><span class="tag">${MN[q.m]}</span><span class="mut" style="text-align:right">${s.done+1}${P.n?' / '+P.n:''} · ✓ ${s.ok}</span></div>`;
 let body='';
 if(P.mode==='cards'){
  body=`<div class="card flip" id="fl"><div>${q.t==='vf'?'<span class="mut">Verdadero o falso:</span><br>':''}<span class="q" style="font-size:19px">${esc(q.q)}</span><br>${q.img?`<img class="qimg" src="${IM[q.img]}" alt="">`:''}<span class="mut">(tocá para ver la respuesta)</span></div></div><div id="fb"></div>`;
 } else if(q.t==='mc'){
  body=`<div class="card"><div class="q">${esc(q.q)}</div>${q.img?`<img class="qimg" src="${IM[q.img]}" alt="">`:''}${s.opts.map((o,i)=>`<button class="opt" data-i="${i}"><span class="lt">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}<div id="fb"></div></div>`;
 } else {
  body=`<div class="card"><span class="mut">Verdadero o falso:</span><div class="q">${esc(q.q)}</div><div class="vf"><button class="opt" data-v="1">Verdadero</button><button class="opt" data-v="0">Falso</button></div><div id="fb"></div></div>`;
 }
 HOST.innerHTML=head+body+`<button class="link mut" id="stop">Terminar sesión</button>`;
 $('#stop').onclick=end;
 const ansTxt=q.t==='mc'?q.a:(q.a?'Verdadero':'Falso');
 const fb=(ok)=>{$('#fb').innerHTML=`<div class="exp"><b>Respuesta: ${esc(ansTxt)}</b>${q.e?'<br>'+esc(q.e):''}<br><button class="link" id="vm">Ver en el material →</button></div><button class="btn full" id="nq" style="margin-top:10px">Siguiente</button>`;
  $('#vm').onclick=()=>{openSec(D.findIndex(d=>d.k===(q.dk||q.m)),q.p)};$('#nq').onclick=next;scrollTo({top:document.body.scrollHeight,behavior:'smooth'})};
 if(P.mode==='cards'){
  $('#fl').onclick=()=>{if(s.ans)return;s.ans=true;$('#fl').innerHTML=`<div><b style="font-size:19px">${esc(ansTxt)}</b></div>`;
   $('#fb').innerHTML=(q.e?`<div class="exp">${esc(q.e)}<br><button class="link" id="vm">Ver en el material →</button></div>`:`<div class="exp"><button class="link" id="vm">Ver en el material →</button></div>`)+`<div class="row" style="margin-top:10px"><button class="btn sec" id="kn">❌ No la sabía</button><button class="btn" id="ok">✓ La sabía</button></div>`;
   $('#vm').onclick=()=>{openSec(D.findIndex(d=>d.k===(q.dk||q.m)),q.p)};
   $('#ok').onclick=()=>{rec(q,true);next()};$('#kn').onclick=()=>{rec(q,false);next()}};
 } else {
  document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(s.ans)return;s.ans=true;s.pick=b.dataset.i!==undefined?b.dataset.i:b.dataset.v;let ok;
   if(q.t==='mc'){const t=s.opts[+b.dataset.i];ok=t===q.a;document.querySelectorAll('.opt').forEach((x,i)=>{if(s.opts[i]===q.a)x.classList.add('ok');else if(x===b)x.classList.add('no')})}
   else{ok=(b.dataset.v==='1')===q.a;document.querySelectorAll('.opt').forEach(x=>{if((x.dataset.v==='1')===q.a)x.classList.add('ok');else if(x===b)x.classList.add('no')})}
   rec(q,ok);if(P.mode==='exam'){(s.log=s.log||[]).push({q,ok,my:q.t==='mc'?s.opts[+b.dataset.i]:(b.dataset.v==='1'?'Verdadero':'Falso')});next();return}fb(ok)});
  if(s.ans){const bs=[...document.querySelectorAll('.opt')];bs.forEach((x,i)=>{const corr=q.t==='mc'?s.opts[i]===q.a:(x.dataset.v==='1')===q.a;const mine=q.t==='mc'?String(i)===s.pick:x.dataset.v===s.pick;if(corr)x.classList.add('ok');else if(mine)x.classList.add('no')});fb(true)}
 }
 if(P.mode==='cards'&&s.ans&&!$('#kn'))s.ans=false;
}

function stat(q){return S.q[q.id]||{r:0,w:0,l:null,t:0}}
function vPracV(){$('#m').classList.remove('wide');$('#m').innerHTML='<div id="pv0"></div>';vPrac($('#pv0'))}
// ------------- cromo
document.getElementById('nv').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
 if(a==='grp'){const gi=+b.dataset.g;const cur=b.getAttribute('aria-expanded')==='true';GO[gi]=!cur;nav();return}if(a==='home')goHome();else if(a==='apn')openMat(+b.dataset.d);else if(a==='mat'){const g=groupOf(+b.dataset.d);if(V.v==='mat'&&groupOf(V.di)===g){COL[g]=!COL[g];nav()}else openMat(+b.dataset.d)}else if(a==='sec')openSec(+b.dataset.d,+b.dataset.s);else if(a==='prac')goPrac();else if(a==='ask')goAsk()};
document.getElementById('bk').onclick=goBack;
document.getElementById('menu').onclick=()=>document.body.classList.toggle('open');
document.getElementById('scrim').onclick=closeNav;
function thTog(){S.th=S.th==='dark'?'light':S.th==='light'?'':'dark';applyTh();sv(S)}
document.getElementById('th').onclick=thTog;document.getElementById('th2').onclick=thTog;
document.getElementById('rs').onclick=()=>{const b=document.getElementById('rs');if(!window._rc){window._rc=1;b.textContent='¿Seguro? Tocá otra vez';setTimeout(()=>{window._rc=0;b.textContent='Borrar progreso'},4000);return}window._rc=0;b.textContent='Borrar progreso';S.q={};S.seen={};S.last=null;sv(S);render()};
render();

;
(function(){var bar=document.createElement('div');bar.id='hs';bar.innerHTML='<button type="button" aria-label="Izquierda">◀</button><input type="range" min="0" max="1000" value="0" aria-label="Desplazar tabla"><button type="button" aria-label="Derecha">▶</button>';document.body.appendChild(bar);var rg=bar.querySelector('input'),bs=bar.querySelectorAll('button'),cur=null,lk=false;
function pick(){var all=[].slice.call(document.querySelectorAll('.tw')).filter(function(w){return w.querySelector('table.cs')&&w.scrollWidth>w.clientWidth+4});var vh=innerHeight,best=null,bo=0;all.forEach(function(w){var r=w.getBoundingClientRect(),o=Math.min(r.bottom,vh)-Math.max(r.top,0);if(o>bo){bo=o;best=w}});return best}
function upd(){var w=pick();if(w!==cur){cur=w}if(!w){bar.classList.remove('on');return}bar.classList.add('on');var m=w.scrollWidth-w.clientWidth;if(!lk)rg.value=m?Math.round(w.scrollLeft/m*1000):0}
rg.addEventListener('input',function(){if(!cur)return;lk=true;cur.scrollLeft=(cur.scrollWidth-cur.clientWidth)*rg.value/1000;lk=false});
bs[0].onclick=function(){if(cur)cur.scrollBy({left:-cur.clientWidth*.6,behavior:'smooth'})};bs[1].onclick=function(){if(cur)cur.scrollBy({left:cur.clientWidth*.6,behavior:'smooth'})};
document.addEventListener('scroll',upd,true);addEventListener('resize',upd);new MutationObserver(function(){clearTimeout(window.__hs);window.__hs=setTimeout(upd,120)}).observe(document.body,{childList:true,subtree:true});upd()})()
;
(function(){var b=document.getElementById('sbt'),k='sbc';function ap(c){document.body.classList.toggle('sbc',c);b.textContent=c?'▶':'◀'}try{ap(localStorage.getItem(k)==='1')}catch(e){ap(false)}b.onclick=function(){var c=!document.body.classList.contains('sbc');ap(c);try{localStorage.setItem(k,c?'1':'0')}catch(e){}setTimeout(function(){dispatchEvent(new Event('resize'))},260)}})()
;
(function(){var o=document.createElement('div');o.id='lbx';o.innerHTML='<button class="x" aria-label="Cerrar">×</button><div class="bx"><img alt=""><div class="cp" hidden></div></div>';document.body.appendChild(o);var im=o.querySelector('img'),cp=o.querySelector('.cp');function cl(){o.classList.remove('on');im.removeAttribute('src');cp.hidden=true}
o.onclick=function(e){if(e.target.closest('.fi'))return;cl()};document.addEventListener('keydown',function(e){if(e.key==='Escape')cl()});
document.addEventListener('click',function(e){var t=e.target,c=t.closest&&t.closest('a.pchip');
if(c){e.preventDefault();var p=(R.PT||{})[c.dataset.pk];if(!p)return;im.src=IM[p.i];im.alt=p.n;cp.hidden=false;cp.innerHTML='<b>'+p.n+'</b> · '+p.c+(p.f?' <button class="fi">Ver ficha completa</button>':'');var fb=cp.querySelector('.fi');if(fb)fb.onclick=function(ev){ev.stopPropagation();cl();xlGo(null,p.c,'pt')};o.classList.add('on');return}
if(t.tagName==='IMG'&&(t.closest('#dc')||t.classList.contains('qimg'))&&t.src){im.src=t.src;im.alt=t.alt||'';cp.hidden=true;o.classList.add('on')}})})()