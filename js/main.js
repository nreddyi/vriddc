{
  // Sticky header shadow + back-to-top button
  const header = document.getElementById('header');
  const toTop = document.getElementById('toTop');
  const onScroll = () => {
    header.classList.toggle('scrolled', scrollY > 10);
    toTop.classList.toggle('show', scrollY > 600);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const mm = document.getElementById('mobileMenu');
  document.getElementById('menuOpen').addEventListener('click', () => mm.classList.add('open'));
  document.getElementById('menuClose').addEventListener('click', () => mm.classList.remove('open'));
  mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mm.classList.remove('open')));

  // Active nav link while scrolling
  const links = [...document.querySelectorAll('.nav > .nav-link, .nav-item > .nav-link')];
  const sections = ['about', 'solutions', 'why', 'ecosystem', 'contact'].map(id => document.getElementById(id));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => s && spy.observe(s));

  // Deployment model tabs
  document.querySelectorAll('.vtab').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('.vtab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.vpanel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  }));

  // Count-up numbers in the stats bar
  const counters = document.querySelectorAll('[data-count]');
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, start = performance.now();
      const tick = now => {
        const p = Math.min((now - start) / 1400, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObs.unobserve(el);
    });
  }, { threshold: .6 });
  counters.forEach(c => countObs.observe(c));

  // Reveal on scroll
  const revealObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  // Contact form -> opens the visitor's email app (no server needed)
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `Name: ${f.get('name')}\nEmail: ${f.get('email')}\nPhone: ${f.get('phone')}\nService: ${f.get('service')}\n\n${f.get('message') || ''}`;
    location.href = `mailto:support.ind@kortexdata.in?subject=${encodeURIComponent('Enquiry: ' + f.get('service'))}&body=${encodeURIComponent(body)}`;
    document.getElementById('formNote').textContent = 'Opening your email app to send the message…';
  });

  // Newsletter (front-end only)
  document.getElementById('subForm').addEventListener('submit', e => {
    e.preventDefault();
    e.target.innerHTML = '<p style="margin:0;color:#fcd435;font-weight:600">Thanks — you\'re subscribed!</p>';
  });
}
