const f=document.getElementById('request'),$=id=>document.getElementById(id),s=$('service'),n=$('name'),d=$('details'),p=$('preview'),e=$('error');
const message=()=>`مرحباً، أود طلب خدمة: ${s.value}${n.value.trim()?`\nالاسم: ${n.value.trim()}`:''}\nالتفاصيل: ${d.value.trim()}`;
const update=()=>{p.hidden=!d.value.trim();p.textContent=message();if(d.value.trim()){e.hidden=true;d.removeAttribute('aria-invalid')}};
f.addEventListener('input',update);f.noValidate=true;
f.addEventListener('submit',ev=>{ev.preventDefault();if(!d.value.trim()){e.hidden=false;d.setAttribute('aria-invalid','true');d.focus();return}window.open(f.action+'?text='+encodeURIComponent(message()),'_blank','noopener')});
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{s.value=a.dataset.service;update()}));
