{
const nul={},$=i=>document.getElementById(i)||nul,B=(c,e)=>`<span data-l="ca">${c}</span><span data-l="es">${e}</span>`;
const D=s=>{const[y,m,d]=s.split('-');return new Date(y,m-1,d)},f=(d,l,o)=>new Intl.DateTimeFormat(l,o).format(d);
const F=(s,o)=>B(f(D(s),'ca',o),f(D(s),'es',o));
const avui=new Date();avui.setHours(0,0,0,0);let nx=0;
$('ses').innerHTML=DADES.sessions.map(s=>{const p=D(s)<avui,c=p?'p':nx++?'':'s';return`<li class="${c}"><b>${D(s).getDate()}</b><span>${F(s,{month:'long'})}</span></li>`}).join('');
$('dies').innerHTML=DADES.dies.map(x=>`<li><div class="d">${F(x.d,{weekday:'long'})}<b>${D(x.d).getDate()}</b>${F(x.d,{month:'long'})}</div><ul>${x.actes.map(a=>`<li>${a.h?`<b>${a.h}</b>`:''}${B(a.ca,a.es)}${a.lloc?`<br>${a.lloc}`:''}</li>`).join('')||`<li>${B('Horari per anunciar','Horario por anunciar')}</li>`}</ul></li>`).join('');
$('obres').innerHTML=DADES.obres.map(o=>`<li><b>${o.obra}</b><span>${o.autor}</span><span>${B(o.ca||'',o.es||'')}</span></li>`).join('');$('obres0').hidden=DADES.obres.length>0;
$('fotos').innerHTML=DADES.fotos.map(o=>`<figure><img src="${o.f}" alt=""><figcaption>${B(o.ca||'',o.es||'')}</figcaption></figure>`).join('');$('fotos0').hidden=DADES.fotos.length>0;
const bs=[...document.querySelectorAll('[data-lang]')],set=l=>{document.documentElement.lang=l;document.title=document.body.dataset[l];bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));try{localStorage.setItem('admuam-lang',l)}catch(e){}};
bs.forEach(b=>b.onclick=()=>set(b.dataset.lang));try{const l=localStorage.getItem('admuam-lang');if(l==='es'||l==='ca')set(l)}catch(e){}
$('mb').onclick=()=>$('mb').setAttribute('aria-expanded',$('nav').classList.toggle('o'));
$('nav').onclick=()=>{$('nav').classList.remove('o');$('mb').setAttribute('aria-expanded',false)};
$('cp').onclick=async()=>{const b=$('cp'),h=b.innerHTML;try{await navigator.clipboard.writeText('info@admuam.com');b.innerHTML=B('Copiada','Copiada')}catch(e){getSelection().selectAllChildren($('mail'))}setTimeout(()=>b.innerHTML=h,1800)};
}
