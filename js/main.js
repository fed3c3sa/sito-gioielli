/* =========================================================
   SIMONE MENCHERINI — interactions
   ========================================================= */

(() => {
  'use strict';

  /* ---------- custom cursor ---------- */
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  document.body.appendChild(cursor);

  let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  let tx = cx, ty = cy;

  window.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
  });
  window.addEventListener('mouseleave', () => cursor.classList.add('hidden'));
  window.addEventListener('mouseenter', () => cursor.classList.remove('hidden'));

  (function tick() {
    cx += (tx - cx) * 0.18;
    cy += (ty - cy) * 0.18;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(tick);
  })();

  document.addEventListener('mouseover', e => {
    if (e.target.closest('a, button, .col-card, .gallery figure, .filter-btn, .nav-burger')) {
      cursor.classList.add('hover');
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest('a, button, .col-card, .gallery figure, .filter-btn, .nav-burger')) {
      cursor.classList.remove('hover');
    }
  });

  /* ---------- nav scroll state ---------- */
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile drawer ---------- */
  const burger = document.querySelector('.nav-burger');
  const drawer = document.querySelector('.nav-drawer');
  if (burger && drawer) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      drawer.classList.toggle('open');
      document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        burger.classList.remove('open');
        drawer.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal, .stagger').forEach(el => io.observe(el));

  /* ---------- gallery filters ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const figures = document.querySelectorAll('.gallery figure[data-cat]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      figures.forEach(fig => {
        const match = cat === 'all' || fig.dataset.cat === cat;
        fig.classList.toggle('hidden', !match);
      });
    });
  });

  /* ---------- lightbox ---------- */
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const lbImg = lightbox.querySelector('img');
    const lbName = lightbox.querySelector('.lightbox-caption .name');
    const lbCat  = lightbox.querySelector('.lightbox-caption small');
    const lbClose = lightbox.querySelector('.lightbox-close');
    const lbPrev = lightbox.querySelector('.lightbox-nav.prev');
    const lbNext = lightbox.querySelector('.lightbox-nav.next');

    let items = [];
    let idx = 0;

    const refreshItems = () => {
      items = Array.from(document.querySelectorAll('.gallery figure:not(.hidden)'));
    };

    const open = (figure) => {
      refreshItems();
      idx = items.indexOf(figure);
      render();
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const render = () => {
      const f = items[idx];
      if (!f) return;
      const img = f.querySelector('img');
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      lbName.textContent = f.dataset.name || img.alt || '';
      lbCat.textContent = f.dataset.cat || '';
    };
    const close = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };
    const next = () => { idx = (idx + 1) % items.length; render(); };
    const prev = () => { idx = (idx - 1 + items.length) % items.length; render(); };

    document.querySelectorAll('.gallery figure').forEach(fig => {
      fig.addEventListener('click', () => open(fig));
    });
    lbClose && lbClose.addEventListener('click', close);
    lbNext  && lbNext.addEventListener('click', next);
    lbPrev  && lbPrev.addEventListener('click', prev);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    });
  }

  /* ---------- video lightbox ---------- */
  const vbox = document.querySelector('.video-lightbox');
  if (vbox) {
    const frame = vbox.querySelector('.video-frame');
    const vbName = vbox.querySelector('.video-caption .name');
    const vbClose = vbox.querySelector('.video-lightbox-close');

    const openVideo = (id, title) => {
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      vbName.textContent = title;
      vbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const closeVideo = () => {
      vbox.classList.remove('open');
      frame.innerHTML = '';
      document.body.style.overflow = '';
    };

    document.querySelectorAll('.video-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.yt;
        const title = card.dataset.title || '';
        if (id) openVideo(id, title);
      });
    });
    vbClose && vbClose.addEventListener('click', closeVideo);
    vbox.addEventListener('click', e => { if (e.target === vbox) closeVideo(); });
    document.addEventListener('keydown', e => {
      if (vbox.classList.contains('open') && e.key === 'Escape') closeVideo();
    });
  }

  /* ---------- year ---------- */
  const yr = document.querySelector('[data-year]');
  if (yr) yr.textContent = new Date().getFullYear();
})();
