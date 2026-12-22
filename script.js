(() => {
  const root = document.documentElement;
  const theme = document.getElementById('theme');
  const applyTheme = (value) => {
    root.dataset.theme = value;
    theme.textContent = value === 'dark' ? '☀' : '☾';
    theme.setAttribute('aria-label', value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name="theme-color"]').content = value === 'dark' ? '#10171f' : '#f7f9fb';
  };
  let saved;
  try { saved = localStorage.getItem('portfolio-theme'); } catch {}
  applyTheme(saved === 'light' ? 'light' : 'dark');
  theme.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch {}
  });
  const nav = document.getElementById('nav'), menu = document.getElementById('menu');
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.textContent='☰'; };
  menu.addEventListener('click', () => {
    if (nav.classList.contains('open')) closeMenu();
    else { nav.classList.add('open'); menu.setAttribute('aria-expanded','true'); menu.textContent='×'; }
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', e => { if (!nav.contains(e.target) && !menu.contains(e.target)) closeMenu(); });
  const filters = [...document.querySelectorAll('.filter')], projects = [...document.querySelectorAll('.project')];
  function filterProjects(category) {
    let total=0;
    filters.forEach(btn => { const active=btn.dataset.filter===category; btn.classList.toggle('active',active); btn.setAttribute('aria-pressed',String(active)); });
    projects.forEach(project => { const visible=category==='all'||project.dataset.category.split(' ').includes(category); project.hidden=!visible; if(visible) total++; });
    document.getElementById('count').textContent=total+' selected '+(total===1?'project':'projects');
  }
  filters.forEach(btn => btn.addEventListener('click', ()=>filterProjects(btn.dataset.filter)));
  filterProjects('all');
  document.getElementById('copy-email').addEventListener('click', async () => {
    const email = document.querySelector('.email').textContent;
    try { await navigator.clipboard.writeText(email); document.getElementById('copy-status').textContent='Email copied.'; }
    catch { document.getElementById('copy-status').textContent='Copy this address: '+email; }
  });
})();
