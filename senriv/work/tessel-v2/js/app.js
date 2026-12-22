(function(){
const {$,$$,img}=T,page=document.body.dataset.page,KEY='tessel2app';
const SW={Black:'#2e3034',Navy:'#26365c',Clay:'#c0664a',Plum:'#5c3454',Teal:'#1fa58c',Red:'#cf2430',Violet:'#6a4fc0',Moss:'#5e8a2a',Sage:'#93b79f',Forest:'#1f6b43',Slate:'#5b6f92',Ink:'#2b3244',Green:'#175c3c',Burgundy:'#5e1a30',Blue:'#2b5fd0'};
const NOTE={'rill/studio':'The fabric weave picks up violet light and lowers the score. Every letter lines up.','rill/shelf':'Warm light on the fabric lowers the score. Every letter lines up.','rill/pool':'Hard sun on the fabric lowers the score. Every letter lines up.','brasa/tacos':'The label curves a little more than in the original. Spelling matches.','brasa/studio':'Small shift on the flavour line. Spelling matches.','asha/living':'Candlelight falls across the small scent line. Spelling matches.','halden/drift':'“ETHIOPIA GUJI” came back as “ETHIOPA GUJJI”, and the net weight is gone.','brasa/drift':'“BRASA” came back as “BRASSA”, and the flame changed shape.'};
const FAIL={small:['Source photo is 412 px wide. The label check needs 500.','Replace photo'],glare:['Glare covers the label in the source photo.','Replace photo'],time:['Timed out after 90 seconds.','Retry'],drift:['Label text changed in all 4 drafts. None were kept.','Retry']};
const fresh=()=>{const a=[];Object.entries(T.P).forEach(([p,P])=>{
  a.push({id:P.sku,p,c:'',ph:P.order.map(s=>({s,st:T.verdict(T.min(p,s))==='pass'?'ok':'look'}))});
  P.colours.forEach(c=>a.push({id:P.sku+'-'+c.slice(0,3).toUpperCase(),p,c,ph:P.order.map(s=>({s,st:'ok'}))}))});
 const g=id=>a.find(x=>x.id===id),all=(id,st,f)=>{const x=g(id);x.ph.forEach(q=>q.st=st);if(f)x.f=f};
 all('ORL-D1-VIO','fail','small');all('TOV-20-PLU','fail','glare');all('FEN-38-BUR','fail','time');
 g('HLD-GJ').ph[1]={s:'drift',st:'held'};g('BRS-SH').ph[2]={s:'drift',st:'held'};
 all('CRV-16-BLU','run');g('CRV-16-BLU').ph[0].st='ok';all('RIL-S2-VIO','run');g('RIL-S2-VIO').ph.forEach((q,i)=>q.n=[62,38,12][i]);g('CRV-16-BLU').ph.forEach((q,i)=>q.n=[0,71,33][i]);
 ['RIL-S2-MOS','BUR-M-PLU','ASH-FC-INK','ORL-D1-FOR'].forEach(i=>all(i,'queue'));
 ['TOV-20','KLT-01'].forEach(i=>g(i).live=true);
 return{sk:a,used:212,paused:false}};
let D;try{D=JSON.parse(localStorage[KEY])}catch(e){}if(!D||!D.sk||!D.sk.length)D=fresh();
const save=()=>{localStorage[KEY]=JSON.stringify({...D,sk:D.sk.filter(x=>!x.U)});bar()};
const th=(x,s)=>x.U?(s==='white'?x.U.src:(x.res[s]||{}).src||x.U.src):img(x.p,x.c?`${x.c.toLowerCase()}-${s}-t`:`${s}-t`);
const nm=x=>x.U?x.name:T.P[x.p].name+(x.c?' '+x.c:'');
const ti=x=>x.U?'Your upload':T.P[x.p].title;
const kind=x=>x.live?'live':x.ph.some(q=>q.st==='fail')?'failed':x.ph.some(q=>q.st==='run')?'running':x.ph.some(q=>q.st==='queue')?'queued':x.ph.some(q=>q.st==='look'||q.st==='held')?'review':x.ph.some(q=>q.st==='ok')?'ready':'empty';
const revs=()=>D.sk.flatMap(x=>x.ph.map((q,i)=>({x,q,i})).filter(o=>o.q.st==='look'||o.q.st==='held'));
const bar=()=>{const r=revs().length,n=D.sk.filter(x=>kind(x)==='ready').length;$('#nr').textContent=r;$('#nr').hidden=!r;$('#np').textContent=n;$('#np').hidden=!n;$('#use').textContent=D.used};
const mix=s=>s in T.S?T.sname(s):T.PL&&T.PL[s]?T.PL[s].n:s;
$('#reset').onclick=()=>{localStorage.removeItem(KEY);location.href=location.pathname};
T.rowsFor=()=>D.sk;

const tile=(x,q)=>{const n=q.st==='run'?`<i class="pg" style="width:${q.n||4}%"></i>`:'';const lab={look:Math.floor(x.p&&T.P[x.p].scenes[q.s]?T.min(x.p,q.s):0)+'%',held:'Held'}[q.st];
 return `<span class="t ${q.st}" title="${mix(q.s)}">${q.st==='fail'?'':`<img src="${th(x,q.st==='run'||q.st==='queue'?'white':q.s)}" alt="${nm(x)}, ${mix(q.s)}">`}${n}${lab?`<em>${lab}</em>`:''}</span>`};
const status=x=>{const k=kind(x),lk=x.ph.filter(q=>q.st==='look').length,hd=x.ph.filter(q=>q.st==='held').length;
 return{live:['<span class="pass-t">Live on Shopify</span>',x.ph.length+' photos'],ready:['<span class="pass-t">Ready to publish</span>',`${x.ph.filter(q=>q.st==='ok').length} photos approved`],review:[`<span class="warn-t">${[lk?lk+' to review':'',hd?hd+' held back':''].filter(Boolean).join(', ')}</span>`,hd?'Label text changed. Not billed.':'Below the 97% line'],
 failed:['<span class="fail-t">Failed</span>',x.f?(FAIL[x.f]||[x.f])[0]:''],running:['Rendering',x.ph.filter(q=>q.st==='ok').length+' of '+x.ph.length+' done'],queued:['Queued',D.paused?'Batch is paused':'Starts when a slot frees up'],empty:['<span class="warn-t">Nothing kept</span>','Every photo was sent back']}[k]};
const act=x=>{const k=kind(x);return{live:`<a class="lnk" href="app-publish.html?id=${x.id}">View</a>`,ready:x.U?'<span></span>':`<a class="btn s line" href="app-publish.html?id=${x.id}">Publish</a>`,review:`<a class="btn s" href="app-review.html?id=${x.id}">Review</a>`,failed:`<button class="btn s line" data-retry="${x.id}">${x.f&&FAIL[x.f]?FAIL[x.f][1]:'Replace photo'}</button>`,running:'',queued:`<button class="lnk" data-first="${x.id}">Run next</button>`,empty:`<button class="btn s line" data-retry="${x.id}">Retry</button>`}[k]};
T.row=(x,ck=true)=>{const s=status(x),n=`<b>${nm(x)}</b><span>${x.c?`<i class="sw" style="background:${SW[x.c]}"></i>`:''}${ti(x)}</span>`;return `<tr data-id="${x.id}" class="${sel.has(x.id)?'sel':''}">${ck?`<td class="ck"><input type="checkbox" aria-label="Select ${nm(x)}" ${sel.has(x.id)?'checked':''}></td>`:''}<td class="im"><div class="ph"><span class="t"><img src="${th(x,'white')}" alt="${nm(x)} original"></span>${x.ph.map(q=>tile(x,q)).join('')}</div></td><td class="nm">${x.U?n:`<a href="app-edit.html?p=${x.p}" style="text-decoration:none">${n}</a>`}</td><td class="stt">${s[0]}<small>${s[1]}</small></td><td class="ac">${act(x)}</td></tr>`};
const sel=new Set;

if(page==='batch'){
 let f=new URLSearchParams(location.search).get('f')||'all',grid=false,qs='',target=null;
 const L={all:'All',review:'Needs review',failed:'Failed',running:'In progress',ready:'Ready',live:'Live'};
 const inn=x=>{const k=kind(x);return(f==='all'||(f==='running'?k==='running'||k==='queued':f==='failed'?k==='failed'||k==='empty':k===f))&&(!qs||(nm(x)+ti(x)+x.id).toLowerCase().includes(qs))};
 const cnt=k=>{const o=f;f=k;const n=D.sk.filter(x=>{const q=qs;qs='';const r=inn(x);qs=q;return r}).length;f=o;return n};
 const ord={failed:0,review:1,empty:1,running:2,queued:3,ready:4,live:5};
 const paint=()=>{const v=D.sk.filter(inn).sort((a,b)=>ord[kind(a)]-ord[kind(b)]);const ph=D.sk.reduce((n,x)=>n+x.ph.length,0),dn=D.sk.reduce((n,x)=>n+x.ph.filter(q=>q.st==='ok').length,0);
  $('#sum').textContent=`${D.sk.length} products, ${ph} photos. ${dn} approved so far.`;
  $('#fs').innerHTML=Object.entries(L).map(([k,t])=>`<button class="f" data-f="${k}" aria-pressed="${f===k}">${t}<i>${cnt(k)}</i></button>`).join('');
  $('#list').innerHTML=!v.length?'<p style="padding:48px 20px;font-size:19px">Nothing here. <button class="lnk" data-f="all">Show all products</button></p>':grid?`<div class="gridv">${v.flatMap(x=>[`<span class="t"><img src="${th(x,'white')}" alt="${nm(x)} original"></span>`,...x.ph.map(q=>tile(x,q))]).join('')}</div>`:`<table class="bt"><tbody>${v.map(x=>T.row(x)).join('')}</tbody></table>`;
  $('#bulk').hidden=!sel.size;$('#bn').textContent=`${sel.size} selected`;$('#pause').textContent=D.paused?'Resume batch':'Pause batch';
  const fl=D.sk.filter(x=>kind(x)==='failed').length;$('#rf').hidden=!fl;$('#rf').textContent=`Retry ${fl} failed`;$('#gv').textContent=grid?'Table':'Grid';bar()};
 const retry=(x,done)=>{x.f=null;x.ph=x.ph.length?x.ph:T.P[x.p].order.map(s=>({s}));x.ph.forEach((q,i)=>{if(q.st!=='ok'){if(q.s==='drift')q.s=T.P[x.p].order[i];q.st='queue';q.n=0}});if(D.paused)D.paused=false};
 setInterval(()=>{if(D.paused)return;let ch=0,run=0;D.sk.forEach(x=>x.ph.forEach(q=>{if(q.st==='run'&&!x.U){q.n=(q.n||0)+7+Math.random()*9;ch=1;if(q.n>=100){q.st=x.c||T.verdict(T.min(x.p,q.s))==='pass'?'ok':'look';if(q.st==='ok')D.used++}else run++}}));
  D.sk.forEach(x=>x.ph.forEach(q=>{if(q.st==='queue'&&run<6&&!x.U){q.st='run';q.n=2;run++;ch=1}}));
  if(ch){save();if(!document.activeElement||!document.activeElement.closest('#list'))paint();else $$('#list tr').forEach(tr=>{const x=D.sk.find(y=>y.id===tr.dataset.id),k=kind(x);if(k==='running'||tr.dataset.k==='running'){const im=$('.ph',tr);im.innerHTML=im.firstElementChild.outerHTML+x.ph.map(q=>tile(x,q)).join('');const s=status(x);$('.stt',tr).innerHTML=s[0]+`<small>${s[1]}</small>`;if(k!=='running')$('.ac',tr).innerHTML=act(x);tr.dataset.k=k}})}},700);
 const PF=$('#pf');
 PF.onchange=async()=>{const fs=[...PF.files];PF.value='';const tg=target;target=null;if($('#add').open)$('#add').close();
  if(tg&&!tg.U){if(!fs[0])return;try{await T.prep(fs[0]);retry(tg);save();paint();T.toast('Photo replaced. Rendering again.')}catch(e){T.toast(e.message)}return}
  for(const file of fs){const x={id:'UP-'+Math.random().toString(36).slice(2,6).toUpperCase(),name:file.name.replace(/\.\w+$/,'').slice(0,28),c:'',res:{},ph:['kitchen','studio','outdoor'].map(s=>({s,st:'run',n:20}))};
   try{x.U=await T.prep(file);D.sk.unshift(x);paint();for(const q of x.ph){x.res[q.s]=await T.comp(x.U,q.s);q.st='ok';D.used++;paint()}T.toast(`${x.name}: 3 photos ready.`)}catch(e){x.f=e.message;x.U={src:URL.createObjectURL(file)};x.ph.forEach(q=>q.st='fail');D.sk.unshift(x);paint()}}};
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.f){f=d.f;paint()}
  else if(d.retry){const x=D.sk.find(y=>y.id===d.retry);if(x.U||x.f==='small'||x.f==='glare'){target=x;const R=$('#rep');$('#rept').textContent=`Replace the photo for ${nm(x)}`;$('#repw').textContent=(FAIL[x.f]||[x.f])[0];$('#sug').hidden=!!x.U;if(!x.U)$('#sugi').src=th(x,'white');R.showModal()}else{retry(x);save();paint();T.toast(`${nm(x)} is back in the queue. Retries are free.`)}}
  else if(b.id==='usesug'){$('#rep').close();retry(target);save();paint();T.toast(`${nm(target)} is rendering from the new photo.`);target=null}
  else if(b.id==='choose'){$('#rep').close();PF.multiple=false;if(target&&target.U){D.sk=D.sk.filter(y=>y!==target);target=null}PF.click()}
  else if(b.id==='rf'){D.sk.filter(x=>kind(x)==='failed'&&!x.U).forEach(x=>{if(x.f==='time'||x.f==='drift')retry(x)});save();paint();const l=D.sk.filter(x=>kind(x)==='failed').length;T.toast(l?`Retrying what can be retried. ${l} still need${l===1?'s':''} a new photo.`:'All failed products are back in the queue.')}
  else if(b.id==='pause'){D.paused=!D.paused;save();paint()}
  else if(b.id==='gv'){grid=!grid;paint()}
  else if(b.id==='addb')$('#add').showModal();
  else if(b.id==='pickf'){PF.multiple=true;PF.click()}
  else if(d.close!==undefined)b.closest('dialog').close();
  else if(d.first){const x=D.sk.find(y=>y.id===d.first);x.ph.forEach(q=>{if(q.st==='queue'){q.st='run';q.n=2}});D.paused=false;save();paint()}
  else if(b.id==='br'){let n=0;sel.forEach(i=>{const x=D.sk.find(y=>y.id===i);if(!x.U&&kind(x)!=='live'){x.ph.forEach(q=>q.st='redo');retry(x);n++}});sel.clear();save();paint();T.toast(`${n} products re-queued. You are not charged for drafts.`)}
  else if(b.id==='bp'){const r=[...sel].filter(i=>kind(D.sk.find(y=>y.id===i))==='ready');if(!r.length)return T.toast('None of the selected products are ready to publish.');location.href='app-publish.html?ids='+r.join(',')}
  else if(b.id==='bc'){sel.clear();paint()}});
 document.addEventListener('change',e=>{const c=e.target.closest('.bt input[type=checkbox]');if(c){const id=c.closest('tr').dataset.id;c.checked?sel.add(id):sel.delete(id);paint()}if(e.target.id==='allc'){$$('.bt tr').forEach(r=>e.target.checked?sel.add(r.dataset.id):sel.delete(r.dataset.id));paint()}});
 $('#qs').oninput=e=>{qs=e.target.value.toLowerCase();paint()};
 paint();
}

if(page==='edit'){
 const Q=new URLSearchParams(location.search);let p=T.P[Q.get('p')]?Q.get('p'):'tove';const P=T.P[p];
 let vs=p==='tove'?['kitchen','v2']:[...P.order],s=T.P[p].scenes[Q.get('s')]?Q.get('s'):vs[0],E={light:0,warm:0,blur:0},ar='1',zoom=1,cmp=false,lock=false;if(!vs.includes(s))vs.push(s);
 $('#pn').textContent=P.name;$('#pt').textContent=P.title+(P.colours.length?`. Scene edits apply to all ${P.colours.length+1} colours.`:'');
 const names={light:'Scene light',warm:'Warmth',blur:'Background blur'};
 const list=()=>{$('#vl').innerHTML=`<p class="hd2">Drafts</p>`+vs.map(v=>`<button class="v" data-v="${v}" aria-pressed="${v===s}"><img src="${img(p,v,'-t')}" alt=""><span>${mix(v)}</span></button>`).join('')+(p==='tove'&&vs.length<5&&!vs.includes('v4')?`<div style="padding:12px"><button class="btn s line" id="more" style="width:100%">Draft 2 more</button></div>`:'')};
 const fil=()=>`brightness(${1+E.light/100}) sepia(${Math.max(0,E.warm)/160}) saturate(${1+E.warm/220}) hue-rotate(${E.warm<0?-E.warm/6:0}deg) blur(${E.blur/6}px)`;
 const stage=()=>{const a=$('#ab'),A={'1':1,'4:5':.8,'16:9':16/9,'3:4':.75}[ar];a.style.setProperty('--ar',A);
  const mk=`url(img/${p}-${s}-m.webp)`;const w=A>=1?100:100/A;
  a.innerHTML=`<div class="lay" style="width:${w*zoom}%"><img class="bg" src="${img(p,s,cmp?'-b':'')}" alt="${P.name} in ${mix(s)}" style="${cmp?'':`filter:${fil()};transform:scale(${1+E.blur/900})`}">${cmp?'':`<img class="fg" src="${img(p,s)}" alt="" style="-webkit-mask:${mk} center/100% 100%;mask:${mk} center/100% 100%">`}${lock?P.scenes[s].r.map((r,i)=>T.box(r.box,P.regions[i].name,P.regions.length>1?'side':'')).join(''):''}</div><span class="cap">${cmp?'Original':mix(s)}</span>`};
 const side=()=>{$('#sls').innerHTML=Object.keys(E).map(k=>`<label class="sl"><span>${names[k]}</span><output>${E[k]>0?'+':''}${E[k]}</output><input type="range" data-k="${k}" min="${k==='blur'?0:-40}" max="40" value="${E[k]}"></label>`).join('');
  $('#lr').innerHTML=P.regions.map((g,i)=>`<div class="reg"><div class="ln"><b>${g.name}</b><span class="${T.vtext[T.verdict(P.scenes[s].r[i].match)][1]}">${P.scenes[s].r[i].match}%</span></div></div>`).join('')};
 const seg=()=>$$('#ars button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ar===ar));
 const all=()=>{list();stage();side();seg()};
 document.addEventListener('input',e=>{if(e.target.dataset.k){E[e.target.dataset.k]=+e.target.value;e.target.previousElementSibling.textContent=(E[e.target.dataset.k]>0?'+':'')+e.target.value;stage()}});
 const hold=v=>{cmp=v;stage()};const c=$('#cmp');c.onpointerdown=()=>hold(true);c.onpointerup=c.onpointerleave=()=>cmp&&hold(false);c.onkeydown=e=>{if(e.key===' '||e.key==='Enter')hold(true)};c.onkeyup=()=>hold(false);
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.v){s=b.dataset.v;all()}if(b.dataset.ar){ar=b.dataset.ar;stage();seg()}
  if(b.id==='zm'){zoom=zoom===1?2:1;b.textContent=zoom===1?'Zoom 2×':'Fit';stage()}
  if(b.id==='lk'){lock=!lock;b.setAttribute('aria-pressed',lock);b.textContent=lock?'Hide locked areas':'Show locked areas';stage()}
  if(b.id==='rs'){E={light:0,warm:0,blur:0};side();stage()}
  if(b.id==='more'){b.disabled=true;b.textContent='Drafting';setTimeout(()=>{vs.push('v3','v4');s='v3';all();T.toast('2 drafts added. Drafts are free.')},1500)}
  if(b.id==='sv'){const x=D.sk.find(y=>y.p===p&&!y.c),v=T.verdict(T.min(p,s));let q=x.ph.find(z=>z.s===s);if(!q){q={s,st:''};x.ph.push(q)}else if(q.st==='ok')D.used--;x.live=false;q.st=v==='pass'?'ok':'look';q.ed={...E,ar};if(q.st==='ok')D.used++;save();T.toast(v==='pass'?'Saved. The label still matches, so it is ready to publish.':'Saved. This one needs your eye before it can go live.',v==='pass'?'Publish':'Review',()=>location.href=v==='pass'?`app-publish.html?id=${x.id}`:`app-review.html?id=${x.id}`)}});
 all();
}

if(page==='review'){
 const Q=new URLSearchParams(location.search);let mode='sbs',cur=null,rg=0,bl;
 const start=revs();cur=start.find(o=>o.x.id===Q.get('id'))||start[0];let total=start.length,un=null;
 const ge=o=>T.P[o.x.p],src=o=>img(o.x.p,o.q.s),bef=o=>img(o.x.p,o.q.s,'-b');
 const paint=()=>{clearInterval(bl);const L=revs();if(cur&&!L.find(o=>o.x.id===cur.x.id&&o.i===cur.i))cur=L[0];
  $('#ql').innerHTML=`<p class="hd2">${L.length} photo${L.length===1?'':'s'} to look at</p>`+L.map((o,i)=>`<button class="q" data-i="${i}" aria-current="${o.x.id===cur.x.id&&o.i===cur.i}"><span class="t"><img src="${img(o.x.p,o.q.s,'-t')}" alt=""></span><span><b>${ge(o).name}</b><small>${o.q.s==='drift'?'Held back':mix(o.q.s)}, ${T.pct(T.min(o.x.p,o.q.s)).toLowerCase()}</small></span></button>`).join('');
  if(!cur){$('#vw').innerHTML=`<div style="max-width:440px;padding:24px;text-align:center"><h2 style="font-size:34px">All reviewed</h2><p style="margin:12px 0 20px;font-size:18px">Approved photos are ready to publish. Anything you sent back is rendering again.</p><a class="btn" href="app-publish.html">Go to publish</a></div>`;$('#rs').innerHTML='';$('#mt').textContent='';$$('#md button').forEach(b=>b.disabled=true);bar();return}
  const P=ge(cur),R=P.scenes[cur.q.s].r,held=cur.q.st==='held';if(rg>=R.length)rg=0;
  $('#mt').textContent=`${P.name}, ${P.title}`;$$('#md button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));
  const bx=(o,k)=>P.regions.map((g,i)=>{const v=T.verdict(R[i].match);return T.box(o?g.box:R[i].box,i===rg?g.name:'',o?'':v==='held'?'fail':v==='look'?'':'pass')}).join('');
  const V=$('#vw');
  if(mode==='sbs')V.innerHTML=`<div class="sbs"><div class="pane"><img src="${img(cur.x.p,'white')}" alt="Original">${bx(1)}<span class="cap">Original</span></div><div class="pane"><img src="${src(cur)}" alt="Result">${bx(0)}<span class="cap">Result</span></div></div>`;
  if(mode==='wipe')V.innerHTML=`<div class="art-b">${T.wipe(bef(cur),src(cur),P.name,50)}</div>`;
  if(mode==='diff')V.innerHTML=`<div style="width:min(100%,760px);max-height:100%;overflow:auto;background:#fff">${P.regions.map((g,i)=>`<div class="sbs" style="width:100%;margin-bottom:2px">${T.crop(src(cur),R[i].box)}<img src="img/d-${cur.x.p}-${cur.q.s}-${i}.webp" alt="Difference map, ${g.name}" style="height:100%;object-fit:cover"></div>`).join('')}<p style="padding:10px 14px;font-size:15px">Left: result. Right: the same area with every changed pixel in red.</p></div>`;
  if(mode==='blink'){V.innerHTML=`<div class="art-b"><img class="bg" src="${src(cur)}" alt="Result"><img class="fg" src="${bef(cur)}" alt="Original"><span class="cap">Original</span></div>`;let on=1;bl=setInterval(()=>{on^=1;const f=$('.fg',V);if(!f)return;f.style.opacity=on;$('.cap',V).textContent=on?'Original':'Result'},650)}
  $('#rs').innerHTML=`<div><h2>${held?'Held back: the label changed':'Below the 97% line'}</h2><p style="margin-top:6px">${NOTE[cur.x.p+'/'+cur.q.s]||'Compare the locked areas.'}</p></div><div><div class="leg"><span>Original</span><span>Result</span><span>Difference</span></div>${P.regions.map((g,i)=>{const v=T.vtext[T.verdict(R[i].match)];return `<button class="reg" data-r="${i}" aria-pressed="${i===rg}"><span class="ln"><b>${g.name}</b><span class="${v[1]}">${T.pct(R[i].match)}, ${v[0].toLowerCase()}</span></span><span class="c3">${T.crop(img(cur.x.p,'white'),g.box)}${T.crop(src(cur),R[i].box)}<img src="img/d-${cur.x.p}-${cur.q.s}-${i}.webp" alt=""></span></button>`}).join('')}</div>
  <div class="sticky-m" style="margin-top:auto;display:grid;gap:10px"><label for="why">If you send it back, say why</label><select id="why"><option>${held?'Label text changed':'Label looks soft'}</option><option>Wrong colour</option><option>Product shape is off</option><option>I don’t like the scene</option></select><div class="row"><button class="btn" id="ap" style="flex:1" ${held?'disabled':''}>Approve <kbd>A</kbd></button><button class="btn line" id="sb" style="flex:1">Send back <kbd>R</kbd></button></div>${held?'<p style="font-size:15px">Held photos can’t be approved. A redraft is free.</p>':''}</div>`;bar()};
 const step=(ok)=>{if(!cur)return;if(ok&&cur.q.st==='held')return T.toast('This photo is held: the label text changed. Send it back for a free redraft.');const o=cur,old={...o.q},f=o.x.f;const w=$('#why').value;
  if(ok){o.q.st='ok';D.used++}else{o.q.st='queue';if(o.q.s==='drift')o.q.s=T.P[o.x.p].order[o.i];o.q.why=w}
  rg=0;save();paint();T.toast(ok?`${ge(o).name} approved. 1 photo counted.`:`${ge(o).name} sent back: ${w.toLowerCase()}. No charge.`,'Undo',()=>{Object.keys(o.q).forEach(k=>delete o.q[k]);Object.assign(o.q,old);if(ok)D.used--;cur=o;save();paint();$$('#md button').forEach(b=>b.disabled=false)})};
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.i){cur=revs()[+b.dataset.i];rg=0;paint()}if(b.dataset.m){mode=b.dataset.m;paint()}if(b.dataset.r){rg=+b.dataset.r;paint()}if(b.id==='ap')step(true);if(b.id==='sb')step(false)});
 document.addEventListener('keydown',e=>{if(e.target.matches('select,input,textarea')||e.metaKey||e.ctrlKey)return;const k=e.key.toLowerCase(),L=revs(),i=L.findIndex(o=>cur&&o.x.id===cur.x.id&&o.i===cur.i);if(k==='a')step(true);if(k==='r')step(false);if(k==='j'||k==='arrowdown'){if(L[i+1]){cur=L[i+1];rg=0;paint();e.preventDefault()}}if(k==='k'||k==='arrowup'){if(L[i-1]){cur=L[i-1];rg=0;paint();e.preventDefault()}}if('1234'.includes(k)&&k){mode=['sbs','wipe','diff','blink'][k-1];if(mode)paint()}});
 paint();
}

if(page==='publish'){
 const Q=new URLSearchParams(location.search),ids=(Q.get('ids')||Q.get('id')||'').split(',').filter(Boolean);
 const L=()=>D.sk.filter(x=>!x.U&&(kind(x)==='ready'||x.live));
 let cur=L().find(x=>x.id===ids[0])||L().find(x=>kind(x)==='ready')||L()[0];const pick=new Set(ids.length?ids:cur?[cur.id]:[]);let conf=new Set(['HLD-GJ','SEL-30']);let busy=false;
 const med=x=>x.med||(x.med=[{s:'white',old:1},...x.ph.filter(q=>q.st==='ok').map(q=>({s:q.s}))].map(m=>({...m,alt:m.s==='white'?`${nm(x)} ${ti(x)} on white`:`${nm(x)} ${ti(x)}, ${mix(m.s).toLowerCase()}`})));
 const sync=x=>{const m=med(x);x.ph.filter(q=>q.st==='ok').forEach(q=>{if(!m.find(z=>z.s===q.s))m.push({s:q.s,alt:`${nm(x)} ${ti(x)}, ${mix(q.s).toLowerCase()}`})});x.med=m.filter(z=>z.old||x.ph.find(q=>q.s===z.s&&q.st==='ok'));return x.med};
 const tot=()=>[...pick].reduce((n,i)=>{const x=D.sk.find(y=>y.id===i);return n+(x&&!x.live?sync(x).filter(m=>!m.old).length:0)},0);
 const paint=()=>{const A=L();$('#pl').innerHTML=`<p class="hd2">${A.filter(x=>!x.live).length} products ready</p>`+A.map(x=>`<div class="q" data-id="${x.id}" aria-current="${x===cur}"><button data-id="${x.id}" aria-label="Open ${nm(x)}"><span class="t"><img src="${th(x,'white')}" alt=""></span></button><span style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding-right:14px"><button data-id="${x.id}" style="text-align:left"><b>${nm(x)}</b><small>${x.live?'Live':sync(x).length-1+' new photos'}</small></button>${x.live?'':`<input type="checkbox" data-c="${x.id}" aria-label="Include ${nm(x)}" ${pick.has(x.id)?'checked':''}>`}</span></div>`).join('');
  if(!cur){$('#pm').innerHTML='<p style="padding:40px 24px;font-size:19px">Nothing is ready yet. <a class="lnk" href="app-batch.html">Back to batch</a></p>';$('#ps').innerHTML='';return}
  const M=sync(cur),cf=conf.has(cur.id)&&!cur.live;
  $('#pm').innerHTML=`<div class="hd" style="padding:20px 24px 14px"><h1>${nm(cur)}<small>${ti(cur)}, $${T.P[cur.p].price}. SKU ${cur.id}</small></h1></div>${cf?`<div class="note warn" style="margin:0 24px 18px;display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap"><span><b>Someone changed this product in Shopify 4 minutes ago.</b> Reload so their new title isn’t overwritten.</span><button class="btn s" id="rl">Reload from Shopify</button></div>`:''}<div class="media">${M.map((m,i)=>`<div class="m" data-m="${i}" ${cur.live?'':'draggable="true"'}><span class="t"><img src="${th(cur,m.s)}" alt=""><em style="right:auto;left:0;font-size:15px;padding:6px 8px">${i+1}${m.old?' Already in store':''}</em></span><div class="mv"><span>${i===0?'Main image':mix(m.s)==='white'?'Original':m.old?'Original':mix(m.s)}</span>${cur.live?'':`<span><button data-mv="${i},-1" aria-label="Move earlier" ${i===0?'disabled':''}>←</button> <button data-mv="${i},1" aria-label="Move later" ${i===M.length-1?'disabled':''}>→</button></span>`}</div><label class="vh" for="a${i}">Alt text for photo ${i+1}</label><textarea class="ta" id="a${i}" data-alt="${i}" ${cur.live?'readonly':''}>${m.alt}</textarea></div>`).join('')}</div>${M[0].old?'':`<p class="note warn" style="margin:0 24px 24px">A scene photo is now the main image. That works on Shopify. If this product also sells on Amazon, keep the white-background photo first there.</p>`}`;
  const n=tot(),bad=[...pick].filter(i=>conf.has(i)&&!D.sk.find(x=>x.id===i).live);
  $('#ps').innerHTML=cur.live?`<h2>Live on Shopify</h2><p>${M.length} photos on ${nm(cur)}.</p><button class="btn line" id="ud">Undo this publish</button><p style="font-size:15px;color:var(--ink2)">Undo puts the product’s media back to how it was before. It works for 30 days.</p>`:
  `<h2>Push ${n} photo${n===1?'':'s'} to ${pick.size} product${pick.size===1?'':'s'}</h2><dl class="kv2"><dt>Store</dt><dd>northgate-goods</dd><dt>Size</dt><dd>2048 × 2048 JPG</dd><dt>Existing photos</dt><dd>Kept</dd><dt>Title, price, stock</dt><dd>Not touched</dd><dt>Cost</dt><dd>Already counted</dd></dl>${bad.length?`<p class="note warn">Reload ${bad.map(i=>nm(D.sk.find(x=>x.id===i))).join(' and ')} first.</p>`:''}<div id="pg" hidden><p id="pgt" style="margin-bottom:8px"></p><div class="pl"><i></i></div></div><button class="btn" id="go" ${!n||bad.length||busy?'disabled':''}>Publish to Shopify</button><p style="font-size:15px;color:var(--ink2)">You can undo this for 30 days.</p>`;bar()};
 let drag=null;
 document.addEventListener('dragstart',e=>{const m=e.target.closest('.m');if(m){drag=+m.dataset.m;m.classList.add('drag');e.dataTransfer.setData('text/plain','m')}});
 document.addEventListener('dragover',e=>{const m=e.target.closest('.m');if(m&&drag!==null){e.preventDefault();$$('.m').forEach(x=>x.classList.toggle('over',x===m))}});
 document.addEventListener('drop',e=>{const m=e.target.closest('.m');if(m&&drag!==null){e.preventDefault();const a=cur.med,[z]=a.splice(drag,1);a.splice(+m.dataset.m,0,z);drag=null;save();paint()}});
 document.addEventListener('dragend',()=>{drag=null;paint()});
 document.addEventListener('input',e=>{if(e.target.dataset.alt){cur.med[+e.target.dataset.alt].alt=e.target.value;save()}});
 document.addEventListener('change',e=>{const c=e.target.dataset.c;if(c){e.target.checked?pick.add(c):pick.delete(c);paint()}});
 document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||busy)return;
  if(b.dataset.id){cur=D.sk.find(x=>x.id===b.dataset.id);if(!cur.live&&!ids.length){pick.clear();pick.add(cur.id)}paint();$('#pm').scrollTop=0}
  if(b.dataset.mv){const[i,d]=b.dataset.mv.split(',').map(Number),a=cur.med;[a[i],a[i+d]]=[a[i+d],a[i]];save();paint();const n=$(`[data-mv="${i+d},${d}"]`);if(n&&!n.disabled)n.focus()}
  if(b.id==='rl'){conf.delete(cur.id);paint();T.toast('Reloaded. Their title is kept; your photo order is unchanged.')}
  if(b.id==='ud'){cur.live=false;pick.clear();pick.add(cur.id);save();paint();T.toast('Undone. The product is back to its previous photos.')}
  if(b.id==='go'){busy=true;const n=tot();b.disabled=true;$('#pg').hidden=false;for(let i=1;i<=n;i++){$('#pgt').textContent=`Uploading photo ${i} of ${n}`;$('#pg i').style.width=i/n*100+'%';await new Promise(r=>setTimeout(r,Math.max(160,1600/n)))}[...pick].forEach(i=>D.sk.find(x=>x.id===i).live=true);const names=[...pick].map(i=>nm(D.sk.find(x=>x.id===i)));pick.clear();busy=false;save();paint();T.toast(`${n} photos are live on ${names.length>1?names.length+' products':names[0]}.`)}});
 paint();
}
save();
})();
