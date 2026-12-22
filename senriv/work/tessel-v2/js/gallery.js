(function(){const {$,img}=T;let c=new URLSearchParams(location.search).get('c')||'',s='';
const A=[];for(let i=0;i<3;i++)Object.keys(T.P).forEach((p,j)=>A.push([p,T.P[p].order[(i+j)%3]]));A.splice(9,0,['tove','v4']);A.splice(20,0,['tove','v2']);A.splice(30,0,['tove','v3']);
const cats=[...new Set(Object.values(T.P).map(p=>p.cat))];
const go=()=>{$('#fc').innerHTML=['',...cats].map(k=>`<button data-c="${k}" aria-pressed="${k===c}">${k||'All'}</button>`).join('');
 const L=A.filter(([p,q])=>(!c||T.P[p].cat===c)&&(!s||T.S[q][1]===s)),few=L.length<7;
 $('#gs').textContent=L.length+' photos';
 $('#gw').innerHTML=L.length?L.map(([p,q],i)=>`<button class="${few||[0,8,15,23,30].includes(i)?'b2':''}" data-light="${p}/${q}" aria-label="${T.P[p].name}, ${T.sname(q)}"><img src="${img(p,q)}" alt="${T.P[p].name} ${T.P[p].title}, ${T.sname(q)}" loading="lazy"><img class="o" src="${img(p,'white')}" alt="" loading="lazy"></button>`).join(''):`<div class="txt" style="grid-column:1/-1;aspect-ratio:auto;min-height:280px;justify-content:center;gap:14px"><h2 style="font-size:30px">No ${s.toLowerCase()} photos in ${c}.</h2><p><button class="lnk" id="clr">Show all ${c.toLowerCase()} photos</button></p></div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){c=b.dataset.c;go()}if(e.target.id==='clr'){s='';$('#fs').value='';go()}});
$('#fs').onchange=e=>{s=e.target.value;go()};$('#og').onchange=e=>$('#gw').classList.toggle('orig',e.target.checked);go()})();