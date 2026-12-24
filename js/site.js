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

  /* Mark the section on screen: the last one whose top is within 200px of the window's top */
  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const mark = () => {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const passed = links.filter((a) => atEnd || document.querySelector(a.hash).getBoundingClientRect().top <= 200);
    const now = passed[passed.length - 1];
    links.forEach((a) => { if (a === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  };
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  mark();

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
