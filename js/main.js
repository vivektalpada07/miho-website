/* ================================================================
   PAGE CODE — builds the menu, fills in café details,
   menu tabs and scroll effects. (No need to edit.)
================================================================ */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rs = (n) => '₹' + n;

function renderMenu() {
  document.getElementById('tabs').innerHTML = MENU.map((c, i) =>
    `<button class="tab ${i ? '' : 'on'}" data-go="${c.id}">${esc(c.name)}</button>`).join('');
  document.getElementById('menuBody').innerHTML = MENU.map((c) => `
    <div class="cat rv" id="cat-${c.id}">
      <h3>${esc(c.name)} ${c.sub ? `<small>${esc(c.sub)}</small>` : ''}</h3>
      ${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}
      ${c.build ? buildYourOwn() : `<div class="items">${c.items.map(([n, d, p, p2, tag]) => `
        <div class="it"><div><b>${esc(n)}</b>${tag ? `<span class="tag">${esc(tag)}</span>` : ''}<p>${esc(d)}</p></div>
          <div class="pr">${p2 ? `${rs(p)} / ${rs(p2)}<small>one / two slabs</small>` : rs(p)}</div></div>`).join('')}</div>`}
    </div>`).join('');
}
function buildYourOwn() {
  return `<p class="note">Build your meal in four easy steps · no mayonnaise is used</p>
  <div class="build">
    <div class="step"><h4><span>1</span>Flavour</h4><ul>${MEALS.flavours.map(([n, d]) => `<li><b>${esc(n)}</b><small>${esc(d)}</small></li>`).join('')}</ul></div>
    <div class="step"><h4><span>2</span>Base</h4><ul>${MEALS.bases.map(([n, d, p]) => `<li><div class="row"><b>${esc(n)}</b><b>${rs(p)}</b></div><small>${esc(d)}</small></li>`).join('')}</ul></div>
    <div class="step"><h4><span>3</span>Protein</h4><ul>${MEALS.proteins.map(([n, d]) => `<li><b>${esc(n)}</b><small>${esc(d)}</small></li>`).join('')}</ul></div>
    <div class="step"><h4><span>4</span>Add-ons</h4><ul>${MEALS.addons.map(([n, p]) => `<li class="row"><span>${esc(n)}</span><b>+${rs(p)}</b></li>`).join('')}</ul></div>
  </div>`;
}

function fillCafe() {
  const q = encodeURIComponent(CAFE.mapsQuery || CAFE.address);
  document.getElementById('addr').textContent = CAFE.address;
  document.getElementById('hours').textContent = CAFE.hours;
  const ig = 'https://www.instagram.com/' + CAFE.instagram + '/';
  const ins = document.getElementById('insta'); ins.textContent = '@' + CAFE.instagram; ins.href = ig;
  document.getElementById('instaBtn').href = ig;
  document.getElementById('dirBtn').href = 'https://www.google.com/maps/search/?api=1&query=' + q;
  document.getElementById('mapFrame').src = 'https://www.google.com/maps?q=' + q + '&output=embed';
  document.getElementById('yr').textContent = new Date().getFullYear();
}

renderMenu();
fillCafe();

// tabs: jump to a section, and highlight the section on screen
const tabFor = (id) => document.querySelector(`.tab[data-go="${id}"]`);
const cats = [...document.querySelectorAll('.cat')];
let current = '', jumpingTo = '', jumpTimer;
function highlight(id) {
  if (!id || id === current) return; current = id;
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('on', t.dataset.go === id));
  const t = tabFor(id), bar = document.getElementById('tabs');
  bar.scrollTo({ left: t.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
}
function onScroll() {
  if (jumpingTo) return;                       // a tab was tapped: keep that one lit
  const line = 150;                            // just under the sticky tab bar
  let id = cats[0].id;
  for (const c of cats) if (c.getBoundingClientRect().top <= line) id = c.id;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {   // bottom of page
    const last = cats[cats.length - 1]; if (last.getBoundingClientRect().top < innerHeight) id = last.id;
  }
  highlight(id.slice(4));
}
document.getElementById('tabs').addEventListener('click', (e) => {
  const id = e.target.dataset.go; if (!id) return;
  const el = document.getElementById('cat-' + id);
  jumpingTo = id; highlight(id);
  clearTimeout(jumpTimer); jumpTimer = setTimeout(() => { jumpingTo = ''; }, 900);
  window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 130, behavior: 'smooth' });
});
addEventListener('scroll', onScroll, { passive: true });

// gentle fade-in on scroll + header border
const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.rv').forEach((el) => rv.observe(el));
addEventListener('scroll', () => document.getElementById('top').classList.toggle('scrolled', scrollY > 10), { passive: true });
