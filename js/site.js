(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const chord = (e) => e.altKey || e.ctrlKey || e.metaKey;

  /* Menu: mark the section on screen, close the small-screen panel after a choice */
  const menu = document.getElementById('menu');
  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.hash));
  let waiting = false;
  function place() {
    waiting = false;
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    let now = -1;
    sections.forEach((s, i) => { if (atEnd || s.getBoundingClientRect().top <= innerHeight * .4) now = i; });
    links.forEach((a, i) => { if (i === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  addEventListener('scroll', () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(place);
  }, { passive: true });
  place();
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a') && menu.matches(':popover-open')) menu.hidePopover();
  });

  /* Loupe: a window that runs along the rocket and enlarges the section drawing */
  const loupe = document.querySelector('.loupe');
  const slider = loupe.querySelector('.window');
  const lens = loupe.querySelector('.lens');
  const marks = [...loupe.querySelectorAll('.marks li')];
  const notes = [...loupe.querySelectorAll('.bay')];
  const picks = notes.map((note, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = note.dataset.short || note.querySelector('h3').firstChild.textContent.trim();
    b.addEventListener('click', () => glide(mid(i)));
    return b;
  });
  const wide = matchMedia('(min-width: 47.5em)');
  const span = (i) => [+notes[i].dataset.from, +notes[i].dataset.to];
  const mid = (i) => (span(i)[0] + span(i)[1]) / 2;
  let view = 250;
  let at = wide.matches ? 469 : 377; // a bay with plenty to see at each zoom
  let bay = -1;
  let frame = 0;
  let lensWidth = 0;
  let labels = [];

  function show(centre) {
    at = clamp(centre, view / 2, 1000 - view / 2);
    const left = at - view / 2;
    slider.value = left;
    loupe.style.setProperty('--x', left);
    let best = 0;
    let gap = Infinity;
    notes.forEach((_, i) => {
      const [a, b] = span(i);
      const d = Math.max(a - at, at - b, 0);
      if (d < gap) { gap = d; best = i; }
    });
    if (best !== bay) {
      bay = best;
      notes.forEach((n, i) => { n.hidden = i !== bay; });
      marks.forEach((m, i) => m.classList.toggle('on', i === bay));
      picks.forEach((b, i) => b.setAttribute('aria-pressed', i === bay));
      slider.setAttribute('aria-valuetext', notes[bay].querySelector('h3').textContent.replace(/\s+/g, ' ').trim());
      measure();
    }
    setLabels(left);
  }

  /* A label stays over the part of its bay that is in view. One without room hides: a cut 477 mm would read as 77 mm. */
  function setLabels(left) {
    const px = lensWidth / view;
    const shift = (i, from, to) => {
      const [a, b] = span(i);
      const centre = ((a + b) / 2 - left) * px;
      const half = labels[i] / 2;
      const fits = to - from >= labels[i];
      const goal = fits ? clamp(centre, from + half, to - half) : clamp((from + to) / 2, half + 4, lensWidth - half - 4);
      marks[i].style.setProperty('--s', `${goal - centre}px`);
      marks[i].classList.toggle('off', !fits && i !== bay);
      return goal;
    };
    const room = (i) => [clamp((span(i)[0] - left) * px, 0, lensWidth) + 4, clamp((span(i)[1] - left) * px, 0, lensWidth) - 4];
    const chosen = shift(bay, ...room(bay));
    const reach = labels[bay] / 2 + 14;
    marks.forEach((_, i) => {
      const [from, to] = room(i);
      if (i < bay) shift(i, from, Math.min(to, chosen - reach));
      if (i > bay) shift(i, Math.max(from, chosen + reach), to);
    });
  }

  function measure() {
    lensWidth = lens.clientWidth;
    labels = marks.map((m) => Math.max(...[...m.children].map((e) => e.offsetWidth)));
  }

  function refit() {
    measure();
    setLabels(at - view / 2);
  }

  function glide(to) {
    cancelAnimationFrame(frame);
    const from = at;
    const goal = clamp(to, view / 2, 1000 - view / 2);
    if (calm.matches || from === goal) return show(goal);
    const start = performance.now();
    const time = clamp(Math.abs(goal - from) * 1.6, 320, 900);
    const step = (now) => {
      const t = clamp((now - start) / time, 0, 1);
      show(from + (goal - from) * (1 - Math.pow(1 - t, 4)));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  }

  function size() {
    view = wide.matches ? 250 : 150;
    loupe.style.setProperty('--v', view);
    slider.max = 1000 - view;
    bay = -1;
    show(at);
  }

  slider.addEventListener('input', () => {
    cancelAnimationFrame(frame);
    show(+slider.value + view / 2);
  });
  slider.addEventListener('keydown', (e) => {
    const next = { ArrowRight: bay + 1, ArrowUp: bay + 1, ArrowLeft: bay - 1, ArrowDown: bay - 1, Home: 0, End: notes.length - 1 }[e.key];
    if (next === undefined || chord(e)) return;
    e.preventDefault();
    glide(mid(clamp(next, 0, notes.length - 1)));
  });
  loupe.querySelector('.picks').append(...picks);
  loupe.classList.add('ready');
  wide.addEventListener('change', size);
  size();
  new ResizeObserver(refit).observe(lens);
  document.fonts.ready.then(refit);

  /* Drawing set: thumbnails and arrows change the large sheet */
  const set = document.querySelector('.drawings');
  const stage = set.querySelector('.sheet');
  const image = stage.querySelector('img');
  const thumbs = [...set.querySelectorAll('.thumbs a')];
  const strip = set.querySelector('.thumbs');
  const title = set.querySelector('.sheet-title');
  const note = set.querySelector('.sheet-note');
  const count = set.querySelector('.sheet-count');
  const pdf = document.querySelector('.sheet-pdf');
  let sheet = 0;

  function open(n) {
    sheet = (n + thumbs.length) % thumbs.length;
    const a = thumbs[sheet];
    const name = a.querySelector('img').alt;
    stage.classList.add('loading');
    image.src = a.href;
    if (image.complete) stage.classList.remove('loading');
    image.alt = `Drawing sheet: ${name}. ${a.dataset.note}`;
    stage.href = a.href;
    title.textContent = name;
    note.textContent = a.dataset.note;
    count.textContent = `${sheet + 1} of ${thumbs.length}`;
    pdf.href = `docs/CAD_Portfolio.pdf#page=${sheet + 2}`;
    thumbs.forEach((t, i) => {
      t.tabIndex = i === sheet ? 0 : -1;
      if (i === sheet) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    });
    const box = a.parentElement;
    if (strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({ left: box.offsetLeft - (strip.clientWidth - box.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
    }
  }
  image.addEventListener('load', () => stage.classList.remove('loading'));
  image.addEventListener('error', () => {
    stage.classList.remove('loading');
    note.textContent = 'This sheet did not load. Use the PDF link to open it.';
  });
  thumbs.forEach((a, i) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    open(i);
  }));
  set.querySelector('.prev').addEventListener('click', () => open(sheet - 1));
  set.querySelector('.next').addEventListener('click', () => open(sheet + 1));
  set.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step || chord(e)) return;
    e.preventDefault();
    const here = thumbs.indexOf(e.target.closest('.thumbs a'));
    open((here < 0 ? sheet : here) + step);
    if (here >= 0) thumbs[sheet].focus({ preventScroll: true });
  });
  thumbs.forEach((t, i) => { t.tabIndex = i ? -1 : 0; });
  set.classList.add('ready');

  /* Copy the email address */
  const copy = document.querySelector('.copy');
  const label = copy.querySelector('span');
  const idle = label.textContent;
  let timer;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      label.textContent = 'Address copied';
    } catch {
      getSelection().selectAllChildren(document.querySelector('.mail'));
      label.textContent = 'Address selected';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = idle; }, 2600);
  });
  copy.hidden = false;

  requestAnimationFrame(() => document.documentElement.classList.add('live'));
})();
