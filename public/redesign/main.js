const root = document.documentElement;
document.getElementById('theme').onclick = () => root.classList.toggle('dark');
function highlight() {
  document.querySelectorAll('nav a').forEach(link => link.classList.toggle('active',link.hash === (location.hash || '#home')));
}
window.addEventListener('hashchange', highlight);
highlight();
for (const panel of document.querySelectorAll('details')) {
  const field = panel.querySelector('input');
  const sort = panel.querySelector('button');
  const list = sort.nextElementSibling;
  field.oninput = () => {
    for (const row of list.children) row.hidden = !row.textContent.toLowerCase().includes(field.value.trim().toLowerCase());
    list.nextElementSibling.hidden = !!list.querySelector('.pr:not([hidden])');
  };
  sort.onclick = () => {
    list.append(...Array.from(list.children).reverse());
    sort.textContent = sort.textContent.startsWith('Newest') ? 'Oldest ↑' : 'Newest ↓';
  };
}
async function visitors() {
  if (!location.protocol.startsWith('http')) return;
  const res = await fetch('/api/visitors',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({visitorId:localStorage.getItem('visitorId')})});
  if (!res.ok) return;
  const data = await res.json();
  if (data.visitorId) localStorage.setItem('visitorId',data.visitorId);
  if (typeof data.count === 'number') document.getElementById('count').textContent = data.count.toLocaleString()+' visitors';
}
visitors().catch(()=>{});
