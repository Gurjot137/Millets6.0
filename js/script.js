
window.SITE = { whatsapp: '1234567890', telegram: 'https://t.me/yourchannel' };
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('#year').forEach(e=>e.textContent=new Date().getFullYear());
  fetch('/data/products.json').then(r=>r.json()).then(data=>{
    const fp = document.getElementById('featured-products');
    if(fp) fp.innerHTML = data.slice(0,6).map(p=>`<article class="card"><picture><source srcset="${p.image.webp}" type="image/webp"><img src="${p.image.jpg}" alt="${p.name}"></picture><h4>${p.name}</h4><p class="small-muted">${p.description}</p><div class="small-muted">Price: ${p.price}</div></article>`).join('');
    const pg = document.getElementById('products-grid');
    if(pg) pg.innerHTML = data.map(p=>`<article class="card"><picture><source srcset="${p.image.webp}" type="image/webp"><img src="${p.image.jpg}" alt="${p.name}"></picture><h4>${p.name}</h4><p class="small-muted">${p.description}</p><div class="small-muted">Price: ${p.price}</div></article>`).join('');
  });
  fetch('/data/recipes.json').then(r=>r.json()).then(data=>{const rl=document.getElementById('recipes-list'); if(rl) rl.innerHTML=data.map(r=>`<article class="card"><picture><source srcset="${r.image.webp}" type="image/webp"><img src="${r.image.jpg}" alt="${r.title}"></picture><h3>${r.title}</h3><p class="small-muted">${r.excerpt}</p><details><summary>Read</summary><div>${r.content}</div></details></article>`).join('');});
  fetch('/data/testimonials.json').then(r=>r.json()).then(data=>{const t=document.getElementById('testimonials'); if(t) t.innerHTML=data.map(x=>`<blockquote class="card"><p>“${x.text}”</p><footer>— ${x.author}</footer></blockquote>`).join('');});
  fetch('/data/knowledge.json').then(r=>r.json()).then(data=>{window.KNOW=data; const kh=document.getElementById('kh-results'); const cats=document.getElementById('kh-categories'); if(kh&&cats){const categories=['All',...Array.from(new Set(data.map(d=>d.category)))]; cats.innerHTML=categories.map(c=>`<button data-cat="${c}">${c}</button>`).join(' '); kh.innerHTML=data.map(k=>`<article class="card"><h3>${k.title}</h3><p class="small-muted">Category: ${k.category}</p><div>${k.content}</div>${k.pdf?`<p><a href="/downloads/${k.pdf}" download>Download PDF</a></p>`:''}</article>`).join(''); document.getElementById('kh-search')?.addEventListener('input',(e)=>{const q=e.target.value.toLowerCase(); kh.innerHTML=data.filter(it=>it.title.toLowerCase().includes(q)||it.content.toLowerCase().includes(q)).map(k=>`<article class="card"><h3>${k.title}</h3><p class="small-muted">Category: ${k.category}</p><div>${k.content}</div></article>`).join('')||'<p>No results</p>';});}});
  const wa=document.getElementById('whatsapp-float'); if(wa) wa.href='https://wa.me/'+SITE.whatsapp;
});
