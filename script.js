const P={hair:[['Мужская стрижка',2200],['Стрижка под машинку',1500],['Детская стрижка',1500]],
beard:[['Моделирование бороды',1400],['Королевское бритьё',2000],['Стрижка + борода',3400]],
care:[['Укладка',800],['Камуфляж седины',1800],['Массаж головы',900]]};
const list=document.getElementById('price'),fmt=n=>n.toLocaleString('ru')+' ₽';
const show=k=>list.innerHTML=P[k].map(([n,p])=>`<li><span>${n}</span><b>${fmt(p)}</b></li>`).join('');
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelector('.tabs .on').classList.remove('on');b.classList.add('on');show(b.dataset.t)});show('hair');
document.getElementById('svc').innerHTML=Object.values(P).flat().map(([n,p])=>`<option>${n} — ${fmt(p)}</option>`).join('');
const slots=document.querySelector('.slots');
slots.innerHTML=['10:00','11:30','13:00','14:30','16:00','17:30','19:00','20:30'].map(t=>`<button type="button">${t}</button>`).join('');
slots.onclick=e=>{if(e.target.tagName!=='BUTTON')return;slots.querySelector('.on')?.classList.remove('on');e.target.classList.add('on')};
const f=document.querySelector('form'),d=f.querySelector('[type=date]');d.min=new Date().toISOString().slice(0,10);
f.onsubmit=e=>{e.preventDefault();const t=slots.querySelector('.on');
f.querySelector('.msg').textContent=t?`Ждём вас ${d.value} в ${t.textContent}. Мы пришлём напоминание.`:'Выберите время.'};
