(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const img=(p,s,x='')=>`img/${p}-${s}${x}.webp`;
const PASS=97,HOLD=80;
T.PASS=PASS;T.HOLD=HOLD;
T.min=(p,s)=>Math.min(...T.P[p].scenes[s].r.map(r=>r.match));
T.verdict=m=>m>=PASS?'pass':m>=HOLD?'look':'held';
T.vtext={pass:['Pass','pass-t'],look:['Needs your eye','warn-t'],held:['Held back','fail-t']};
T.pct=m=>m<10?'No match':m+'%';
T.sname=s=>T.S[s][0];
T.crop=(src,b)=>{const w=b[2]-b[0],h=b[3]-b[1];return `<i class="crop" role="img" aria-label="Detail" style="--a:${(w/h).toFixed(3)};aspect-ratio:${(w/h).toFixed(3)};background-image:url('${src}');background-size:${(1e4/w).toFixed(1)}% auto;background-position:${(b[0]/(100-w)*100).toFixed(2)}% ${(b[1]/(100-h)*100).toFixed(2)}%"></i>`};
T.box=(b,label,cls='')=>`<i class="lockbox ${cls}" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]-b[0]}%;height:${b[3]-b[1]}%">${label?`<b>${label}</b>`:''}</i>`;
T.wipe=(before,after,alt,x=38)=>`<div class="wipe" style="--x:${x}%"><img src="${after}" alt="${alt}"><img class="b" src="${before}" alt=""><i class="h"></i><input type="range" min="0" max="100" step="0.5" value="${x}" aria-label="Compare original and result"></div>`;
document.addEventListener('input',e=>{const w=e.target.closest('.wipe');if(w)w.style.setProperty('--x',e.target.value+'%')});
T.report=(p,s,o,r)=>{const P=T.P[p],R=P.scenes[s].r;return P.regions.map((g,i)=>{const v=T.verdict(R[i].match);return `<div class="rgi">${T.crop(o||img(p,'white'),g.box)}${T.crop(r||img(p,s),R[i].box)}<p>${g.name} <span class="${T.vtext[v][1]}">${T.pct(R[i].match)}</span></p></div>`}).join('')};
T.toast=(m,act,fn)=>{$$('.toast').forEach(t=>t.remove());const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;if(act){const b=document.createElement('button');b.textContent=act;b.onclick=()=>{fn();t.remove()};t.append(b)}document.body.append(t);setTimeout(()=>t.remove(),5200)};
T.save=async(src,name)=>{const i=new Image;i.src=src;await i.decode();const c=document.createElement('canvas');c.width=c.height=1024;c.getContext('2d').drawImage(i,0,0,1024,1024);const a=document.createElement('a');a.href=c.toDataURL('image/jpeg',.92);a.download=name;a.click()};
T.img=img;T.$=$;T.$$=$$;
const m=$('.menu');if(m)m.onclick=()=>{const o=$('.nav').classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'};
// gallery lightbox, shared by home and gallery
T.light=(p,s)=>{let d=$('#lb');if(!d){d=document.createElement('dialog');d.id='lb';document.body.append(d);d.onclick=e=>{if(e.target===d||e.target.closest('.x'))d.close()}}
 const P=T.P[p];d.setAttribute('aria-label',`${P.name}, ${T.sname(s)}`);
 d.innerHTML=`<div class="lb">${T.wipe(img(p,s,'-b'),img(p,s),`${P.name} ${P.title}, ${T.sname(s)}`,30)}<div class="info"><button class="x" autofocus>Close</button><h2 style="font-size:34px">${P.name}, ${T.sname(s).toLowerCase()}</h2><p>${P.title}. Drag across the photo to see the white-background original it was made from.</p><p><b>Checked against the original</b></p>${T.report(p,s)}<a class="btn" style="margin-top:auto" href="index.html?p=${p}&s=${s}#try">Try this product and scene</a></div></div>`;d.showModal()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-light]');if(b){e.preventDefault();T.light(...b.dataset.light.split('/'))}});
})();
