(function(){const {$,$$}=T,r=$('.calc');if(!r)return;
const PL=[['Starter',19,100],['Pro',49,400],['Studio',129,1500]];
const go=()=>{const v=k=>Math.max(0,+$(`[name=${k}]`,r).value||0),s=v('sku'),n=v('new'),m=v('per'),f=Math.max(1,v('ref')),a=n*m,b=Math.ceil(s*m/f),need=a+b;
 const c=PL.map(([t,p,q])=>({t,q,x:Math.ceil(Math.max(0,need-q)/50),c:p+Math.ceil(Math.max(0,need-q)/50)*12,p})).sort((x,y)=>x.c-y.c||y.q-x.q)[0];
 $('#need').textContent=need.toLocaleString('en-US');$('#plan').textContent=`${c.t}, $${c.c}/mo`;$('#each').textContent=need?'$'+(Math.round(c.c/need*100+1e-6)/100).toFixed(2):'–';
 $('#math').textContent=`${n} new × ${m} = ${a}. ${s} existing × ${m} ÷ ${f} months = ${b}. ${c.t} includes ${c.q.toLocaleString('en-US')}${c.x?`, plus ${c.x} pack${c.x>1?'s':''} of 50 at $12`:''}.`;
 $$('[data-plan]').forEach(e=>e.classList.toggle('on',e.dataset.plan===c.t))};
r.addEventListener('input',e=>{const i=e.target;if(i.value.length>5)i.value=i.value.slice(0,5);i.style.width=Math.max(1.3,i.value.length*.62+.55)+'em';go()});
$$('input',r).forEach(i=>{i.style.width=Math.max(1.3,i.value.length*.62+.55)+'em'});go()})();
