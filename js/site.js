(() => {
  /* Menu on small screens */
  const toggle = document.querySelector('.toggle');
  const menu = document.getElementById('menu');
  const setMenu = (open) => { menu.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });

  /* Mark the section on screen */
  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    const link = links.find((a) => a.hash === `#${e.target.id}`);
    if (e.isIntersecting) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
  }), { rootMargin: '-40% 0px -59% 0px' });
  links.forEach((a) => seen.observe(document.querySelector(a.hash)));

  /* Project filter */
  const filters = [...document.querySelectorAll('.filters button')];
  filters.forEach((b) => b.addEventListener('click', () => {
    filters.forEach((f) => f.setAttribute('aria-pressed', f === b));
    document.querySelectorAll('.project').forEach((p) => { p.hidden = b.value !== 'all' && !p.dataset.kind.split(' ').includes(b.value); });
  }));

  /* The site has no server, so the form prepares an email in the visitor's own mail app */
  document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `${f.get('message')}\n\n${f.get('name')}\n${f.get('email')}`;
    location.href = `mailto:yusufmahat01@gmail.com?subject=${encodeURIComponent(f.get('subject') || 'Message from your portfolio')}&body=${encodeURIComponent(body)}`;
  });
})();
