{
  // Header: transparent over hero, solid after scrolling
  const hdr = document.getElementById('hdr');
  const onScroll = () => hdr.classList.toggle('solid', scrollY > 60);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile drawer
  const drawer = document.getElementById('drawer');
  document.getElementById('burger').addEventListener('click', () => drawer.classList.add('open'));
  document.getElementById('drawerClose').addEventListener('click', () => drawer.classList.remove('open'));
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));

  // Solutions accordion + image that follows the open item
  const items = [...document.querySelectorAll('.acc-item')];
  const visual = document.getElementById('accVisual');
  const avNum = document.getElementById('avNum');
  const avTitle = document.getElementById('avTitle');
  const openItem = item => {
    items.forEach(i => i.classList.toggle('open', i === item));
    visual.style.backgroundPosition = item.dataset.pos;
    avNum.textContent = item.querySelector('.n').textContent;
    avTitle.textContent = item.querySelector('.acc-btn').childNodes[1].textContent.trim();
  };
  items.forEach(item => item.querySelector('.acc-btn').addEventListener('click', () => openItem(item)));

  // Count-up hero stats
  const countObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now();
    const tick = now => {
      const p = Math.min((now - t0) / 1600, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObs.unobserve(el);
  }), { threshold: .5 });
  document.querySelectorAll('[data-count]').forEach(c => countObs.observe(c));

  // Reveal on scroll (staggered within a group)
  const revealObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const sibs = [...e.target.parentElement.children].filter(c => c.classList.contains('rv'));
    e.target.style.transitionDelay = (Math.max(0, sibs.indexOf(e.target)) * 80) + 'ms';
    e.target.classList.add('in');
    revealObs.unobserve(e.target);
  }), { threshold: .12 });
  document.querySelectorAll('.rv').forEach(el => revealObs.observe(el));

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
    e.target.outerHTML = '<p style="color:#1f7a4d;font-weight:600;margin:0">Thanks — you\'re subscribed!</p>';
  });
}
