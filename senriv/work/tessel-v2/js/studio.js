(function(){
const {$,$$,img}=T;
/* Uploaded photos never leave the browser: background removal and compositing run on a canvas. */
const PL={kitchen:{y:.86,s:.72,n:'Bright kitchen'},studio:{y:.84,s:.72,n:'Coral studio'},outdoor:{y:.86,s:.66,n:'Lakeside rock'}};
const load=u=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=()=>n(Error('That file could not be read as an image. Use a JPG, PNG or WebP.'));i.src=u});
const cv=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const url=(c,t='image/png')=>new Promise(r=>c.toBlob(b=>r(URL.createObjectURL(b)),t,.92));
async function prep(file){
 if(!/^image\//.test(file.type))throw Error('That is not an image. Use a JPG, PNG or WebP.');
 const i=await load(URL.createObjectURL(file));
 if(Math.min(i.width,i.height)<500)throw Error(`This photo is ${i.width} × ${i.height} px. The label check needs at least 500 px on the short side.`);
 const N=880,c=cv(N),x=c.getContext('2d',{willReadFrequently:true}),k=Math.min(N/i.width,N/i.height),w=i.width*k,h=i.height*k;
 x.fillStyle='#fff';x.fillRect(0,0,N,N);x.drawImage(i,(N-w)/2,(N-h)/2,w,h);
 const d=x.getImageData(0,0,N,N),a=d.data,X0=Math.ceil((N-w)/2)+2,Y0=Math.ceil((N-h)/2)+2,X1=N-X0-1,Y1=N-Y0-1;
 const bg=[0,0,0],cs=[[X0,Y0],[X1,Y0],[X0,Y1],[X1,Y1]].map(([u,v])=>{const q=(v*N+u)*4;return[a[q],a[q+1],a[q+2]]});
 cs.forEach(q=>q.forEach((v,j)=>bg[j]+=v/4));
 if(cs.some(q=>q.some((v,j)=>Math.abs(v-bg[j])>34)))throw Error('This background is not plain, so the browser demo cannot cut the product out. Try a photo on a plain white or light background.');
 const seen=new Uint8Array(N*N),st=[],tol=30;
 const push=(u,v)=>{if(u<0||v<0||u>=N||v>=N)return;const p=v*N+u;if(seen[p])return;const q=p*4,out=u<X0||u>X1||v<Y0||v>Y1;if(out||(Math.abs(a[q]-bg[0])<tol&&Math.abs(a[q+1]-bg[1])<tol&&Math.abs(a[q+2]-bg[2])<tol)){seen[p]=1;st.push(p)}};
 for(let n=0;n<N;n++){push(n,0);push(n,N-1);push(0,n);push(N-1,n)}
 while(st.length){const p=st.pop(),u=p%N,v=p/N|0;push(u-1,v);push(u+1,v);push(u,v-1);push(u,v+1)}
 let bx=[N,N,0,0],cnt=0;const rowc=new Uint16Array(N);
 for(let p=0;p<N*N;p++){if(seen[p])a[p*4+3]=0;else{cnt++;const u=p%N,v=p/N|0;rowc[v]++;if(u<bx[0])bx[0]=u;if(u>bx[2])bx[2]=u;if(v<bx[1])bx[1]=v;if(v>bx[3])bx[3]=v}}
 if(cnt<N*N*.01)throw Error('No product found: the whole photo looks like background.');
 const cut=cv(N);cut.getContext('2d').putImageData(d,0,0);
 const W=bx[2]-bx[0],H=bx[3]-bx[1];
 return{src:await url(c),orig:c,cut,bx,box:[[bx[0]+W*.25,bx[1]+H*.35,bx[0]+W*.75,bx[1]+H*.62].map(v=>v/N*100)]};
}
async function comp(U,pl){
 const N=880,p=PL[pl],c=cv(N),x=c.getContext('2d'),b=U.bx,W=b[2]-b[0],H=b[3]-b[1],k=Math.min(N*p.s/H,N*.7/W),w=W*k,h=H*k,dx=(N-w)/2,dy=N*p.y-h;
 x.drawImage(await load(`img/plate-${pl}.webp`),0,0,N,N);
 x.save();x.filter='blur(16px)';x.fillStyle='rgba(20,14,8,.42)';x.beginPath();x.ellipse(N/2+w*.05,dy+h-3,w*.5,Math.max(9,w*.06),0,0,7);x.fill();x.filter='blur(4px)';x.fillStyle='rgba(20,14,8,.5)';x.beginPath();x.ellipse(N/2,dy+h-2,w*.42,5,0,0,7);x.fill();x.restore();
 x.drawImage(U.cut,b[0],b[1],W,H,dx,dy,w,h);
 const bf=cv(N),y=bf.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,N,N);y.drawImage(U.cut,b[0],b[1],W,H,dx,dy,w,h);
 const map=q=>[(q[0]*N/100-b[0])*k+dx,(q[1]*N/100-b[1])*k+dy,(q[2]*N/100-b[0])*k+dx,(q[3]*N/100-b[1])*k+dy].map(v=>v/N*100);
 const grab=(s,q)=>{const t=cv(96,48),z=t.getContext('2d');z.drawImage(s,q[0]*N/100,q[1]*N/100,(q[2]-q[0])*N/100,(q[3]-q[1])*N/100,0,0,96,48);const D=z.getImageData(0,0,96,48).data,g=[];for(let i=0;i<D.length;i+=4)g.push(D[i]*.3+D[i+1]*.59+D[i+2]*.11);return g},alp=q=>{const t=cv(96,48),z=t.getContext('2d');z.drawImage(U.cut,q[0]*N/100,q[1]*N/100,(q[2]-q[0])*N/100,(q[3]-q[1])*N/100,0,0,96,48);return z.getImageData(0,0,96,48).data};
 const r=U.box.map(q=>{const m=map(q),al=alp(q),keep=(v,i)=>al[i*4+3]>250,A=grab(U.orig,q).filter(keep),B=grab(c,m).filter(keep),av=v=>v.reduce((s,n)=>s+n,0)/(v.length||1),ma=av(A),mb=av(B);let s=0,sa=0,sb=0;A.forEach((v,i)=>{s+=(v-ma)*(B[i]-mb);sa+=(v-ma)**2;sb+=(B[i]-mb)**2});const n=sa<50?(sb<50?1:0):s/Math.sqrt(sa*sb);return{box:m,match:Math.round(Math.max(0,n)*1000)/10}});
 return{src:await url(c,'image/jpeg'),before:await url(bf),r};
}
T.prep=prep;T.comp=comp;T.PL=PL;
T.up='<svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 16V4M5.5 9 11 3.5 16.5 9M3 19h16"/></svg>';
/* draw lock areas on an uploaded original */
T.draw=(el,U,done)=>{let s,g;const pt=e=>{const r=el.getBoundingClientRect();return[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100].map(v=>Math.max(0,Math.min(100,v)))};
 el.onpointerdown=e=>{if(e.target.closest('button'))return;s=pt(e);el.setPointerCapture(e.pointerId);g=document.createElement('i');g.className='lockbox';el.append(g)};
 el.onpointermove=e=>{if(!s)return;const q=pt(e);Object.assign(g.style,{left:Math.min(s[0],q[0])+'%',top:Math.min(s[1],q[1])+'%',width:Math.abs(s[0]-q[0])+'%',height:Math.abs(s[1]-q[1])+'%'})};
 el.onpointerup=e=>{if(!s)return;const q=pt(e),b=[Math.min(s[0],q[0]),Math.min(s[1],q[1]),Math.max(s[0],q[0]),Math.max(s[1],q[1])];s=null;g.remove();if(b[2]-b[0]>3&&b[3]-b[1]>2){if(U.auto!==false){U.box=[];U.auto=false}U.box.push(b);if(U.box.length>4)U.box.shift();done()}}};
const KW={kitchen:/kitchen|counter|breakfast|morning|cook/,desk:/desk|office|work|laptop/,hand:/hand|hold|street|autumn|walk/,camp:/camp|dusk|night|forest/,tent:/tent|inside/,trail:/trail|hik|mountain|forest|run|rock/,bath:/bath|spa|sink|stone/,water:/water|citrus|orange|splash/,living:/living|sofa|cosy|cozy|table|evening/,studio:/studio|colou?r|bright|bold|plain|yellow|red|orange|pink/,floor:/floor|kitchen|rug/,deck:/deck|garden|cat|outdoor|yard/,market:/market|flower|shop|street/,entry:/entry|hall|wall|hook/,cafe:/caf|bar|coffee shop|espresso/,street:/street|city|rain|night/,pool:/pool|water|summer|beach/,shelf:/shelf|record|living|music/,slate:/slate|navy|dark|luxur/,sand:/sand|desert|dune/,tacos:/taco|food|dinner|table/,grill:/grill|fire|bbq|barbecue/,gym:/gym|dark/,home:/home|living|yoga/,roof:/roof|city|sunset/};
T.match=(p,q)=>{q=q.toLowerCase();return T.P[p].order.find(s=>KW[s]&&KW[s].test(q))};
T.lead=()=>JSON.parse(localStorage.tessel2lead||'{"kept":0}');T.setLead=v=>localStorage.tessel2lead=JSON.stringify(v);

T.studio=root=>{
 const S={p:'halden',s:'studio',U:null,res:null,state:'done',t:0};
 const q=new URLSearchParams(location.search);if(T.P[q.get('p')]){S.p=q.get('p');S.s=T.P[S.p].scenes[q.get('s')]?q.get('s'):T.P[S.p].order[0]}
 root.innerHTML=`<div class="shelf" role="group" aria-label="Pick a product"><button class="up">${T.up}Upload<br>yours</button>${Object.entries(T.P).map(([k,P])=>`<button data-p="${k}" aria-label="${P.name}, ${P.title}"><img src="${img(k,'white-t')}" alt="" width="240" height="240"></button>`).join('')}</div><input type="file" accept="image/*" hidden><div class="stage"><div class="pane orig"></div><div class="pane res" aria-live="polite"></div><div class="pane scn"></div></div><div class="report"></div>`;
 const F=$('input[type=file]',root),st=$('.stage',root),[O,R,C]=$$('.pane',root),rep=$('.report',root);
 const regs=()=>S.U?S.U.box.map((b,i)=>({name:'Area '+(i+1),box:b})):T.P[S.p].regions;
 const drawO=()=>{O.className='pane orig'+(S.U?' can':'');O.innerHTML=`<img src="${S.U?S.U.src:img(S.p,'white')}" alt="Original product photo" draggable="false">${regs().map(g=>T.box(g.box,g.name,regs().length>1?'side':'')).join('')}<span class="cap">Original</span>${S.U?`<p class="hint"><span>Drag a box over anything that must not change. Then pick a scene.</span></p>`:''}`;if(S.U)T.draw(O,S.U,()=>{S.state='pick';paint()});else O.onpointerdown=O.onpointermove=O.onpointerup=null};
 const drawC=()=>{C.innerHTML=(S.U?Object.entries(PL).map(([k,v])=>[k,v.n,`img/plate-${k}.webp`]):T.P[S.p].order.map(s=>[s,T.sname(s),img(S.p,s,'-t')])).map(([k,n,u])=>`<button data-s="${k}" aria-pressed="${S.s===k&&S.state!=='pick'}"><img src="${u}" alt=""><span>${n}</span></button>`).join('')+`<form><label class="vh" for="own">Describe a scene</label><textarea id="own" placeholder="Or type a scene: “dark, at night”"></textarea><button>Find a scene</button></form>`};
 const drawR=()=>{const busy=S.state==='busy';R.classList.toggle('busy',busy);
  if(S.state==='pick'){R.innerHTML=`<span class="cap">Result</span><p class="hint" style="top:44%;bottom:auto;text-align:center;font-size:19px">Pick a scene on the right.</p>`;return}
  const src=S.U?S.res&&S.res.src:img(S.p,S.s),bf=S.U?S.res&&S.res.before:img(S.p,S.s,'-b');
  if(busy){R.innerHTML=`<img src="${S.U?S.U.src:img(S.p,'white')}" alt="" style="filter:brightness(.97)"><p class="st">${S.t?`Checking ${regs().length} locked area${regs().length>1?'s':''} against the original`:'Building the scene'}</p>`;return}
  const rr=S.U?S.res.r:T.P[S.p].scenes[S.s].r;
  R.innerHTML=T.wipe(bf,src,S.U?'Your product in a scene':`${T.P[S.p].name} ${T.P[S.p].title} in ${T.sname(S.s)}`,S.fresh?0:0)+`<span class="cap">Result</span>`;
  const w=$('.wipe',R),rg=$('input',w);const set=v=>{w.style.setProperty('--x',v+'%');rg.value=v};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)set(30);else{let t0;const f=t=>{if(!w.isConnected)return;t0=t0||t;const k=Math.min(1,(t-t0)/1500);set(k<.6?Math.sin(k/.6*Math.PI/2)*62:62-(k-.6)/.4*62+ (k-.6)/.4*14);if(k<1&&!w.dataset.u)requestAnimationFrame(f)};rg.addEventListener('pointerdown',()=>w.dataset.u=1);requestAnimationFrame(f)}
 };
 const drawP=()=>{
  if(S.err){rep.innerHTML=`<div class="sum" style="flex:1"><span class="err">${S.err}</span></div><div class="act"><button class="btn" data-a="up">Choose another photo</button><button class="btn line" data-a="sample">Use a sample</button></div>`;return}
  if(S.state==='pick'){rep.innerHTML=`<div class="sum" style="flex:1">${S.U?'Your photo stays in this browser.':'Pick a scene.'}<small>${S.U?'This demo cuts it out and places it on a prepared set. Nothing is uploaded.':'We check the locked areas after every draft.'}</small></div>`;return}
  if(S.state==='busy'){rep.innerHTML=`<div class="sum" style="flex:1">Working<small>Drafts are free. You pay only for photos you keep.</small></div>`;return}
  const P=T.P[S.p],rr=S.U?S.res.r:P.scenes[S.s].r,m=Math.min(...rr.map(r=>r.match)),v=T.verdict(m);
  const cells=S.U?S.U.box.map((b,i)=>`<div class="rgi">${T.crop(S.U.src,b)}${T.crop(S.res.src,rr[i].box)}<p>Area ${i+1} <span class="${T.vtext[T.verdict(rr[i].match)][1]}">${rr[i].match}%</span></p></div>`).join(''):T.report(S.p,S.s);
  const L=T.lead();let act;
  if(S.kept)act=`<p><b>Kept.</b> ${L.email?'Saved to '+L.email+'.':'That was your no-account photo.'}</p><button class="btn" data-a="dl">Download JPG</button><a class="btn line" href="app-publish.html">Put it in a listing</a>`;
  else if(S.gate)act=`<form data-a="mail"><p>You have used the no-account photo. Add an email for 10 more, no card.</p><label class="vh" for="em">Email</label><input id="em" type="email" required placeholder="you@store.com" style="flex:1;min-width:170px"><button class="btn">Continue</button></form>`;
  else act=`<button class="btn" data-a="keep">Keep this photo</button><button class="btn line" data-a="again">Try another scene</button>`;
  rep.innerHTML=`<div class="sum">${v==='pass'?'Product unchanged':v==='look'?'Look before you keep it':'Held back'}<small>Original left, result right</small></div><div class="rg">${cells}</div><div class="act">${act}</div>`};
 const paint=()=>{st.dataset.state=S.state;$$('.shelf [data-p]',root).forEach(b=>b.setAttribute('aria-pressed',!S.U&&b.dataset.p===S.p));$('.up',root).setAttribute('aria-pressed',!!S.U);drawO();drawC();drawR();drawP()};
 const wait=n=>new Promise(r=>setTimeout(r,n));let job=0;
 const run=async s=>{const j=++job;S.s=s;S.state='busy';S.t=0;S.kept=S.gate=false;S.err='';paint();await wait(750);if(j!==job)return;if(S.U)S.res=await comp(S.U,s);S.t=1;drawR();await wait(750);if(j!==job)return;S.state='done';paint()};
 F.onchange=async()=>{const f=F.files[0];F.value='';if(!f)return;job++;S.err='';try{S.U=await prep(f);S.state='pick';S.s=null}catch(e){S.err=e.message;S.U=null;S.s=S.s&&T.P[S.p].scenes[S.s]?S.s:T.P[S.p].order[0];S.state='done'}paint()};
 root.addEventListener('dragover',e=>e.preventDefault());root.addEventListener('drop',e=>{e.preventDefault();if(e.dataTransfer.files[0]){const d=new DataTransfer;d.items.add(e.dataTransfer.files[0]);F.files=d.files;F.onchange()}});
 root.addEventListener('click',e=>{const b=e.target.closest('button,[data-a]');if(!b)return;
  if(b.matches('.up')||b.dataset.a==='up')return F.click();
  if(b.dataset.p){S.U=null;S.p=b.dataset.p;return run(T.P[S.p].order[0])}
  if(b.dataset.s)return run(b.dataset.s);
  const a=b.dataset.a;
  if(a==='sample'){S.err='';paint()}
  if(a==='again'){const o=S.U?Object.keys(PL):T.P[S.p].order;run(o[(o.indexOf(S.s)+1)%o.length])}
  if(a==='keep'){const L=T.lead();if(L.kept>=1&&!L.email)S.gate=true;else{L.kept++;T.setLead(L);S.kept=true}drawP();const i=$('#em');if(i)i.focus()}
  if(a==='dl')T.save(S.U?S.res.src:img(S.p,S.s),`tessel-${S.U?'yours':S.p}-${S.s}.jpg`)});
 root.addEventListener('submit',e=>{e.preventDefault();if(e.target.dataset.a==='mail'){const L=T.lead();L.email=$('#em').value;L.kept++;T.setLead(L);S.gate=false;S.kept=true;drawP();return}
  const v=$('#own').value.trim();if(!v)return $('#own').focus();if(S.U)return run(/red|coral|studio|colou?r|bright/.test(v)?'studio':/lake|mountain|out|rock|sun/.test(v)?'outdoor':'kitchen');
  const s=T.match(S.p,v);if(s)run(s);else T.toast('No prepared scene matches that. Samples use three prepared scenes each; try one of those.')});
 paint();
};
})();
