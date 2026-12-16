/* Agile-PF project page — interactions (no dependencies) */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -----------------------------------------------------------------------
     Sticky header state
     ----------------------------------------------------------------------- */
  var header = document.getElementById('site-header');

  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* -----------------------------------------------------------------------
     Mobile menu
     ----------------------------------------------------------------------- */
  var menuToggle = document.querySelector('.menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

  function closeMenu() {
    if (!header || !menuToggle) return;
    header.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && header) {
    menuToggle.addEventListener('click', function () {
      var isOpen = header.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    if (mobileMenu) {
      mobileMenu.addEventListener('click', function (event) {
        if (event.target.closest('a')) closeMenu();
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('menu-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) closeMenu();
    });
  }

  /* -----------------------------------------------------------------------
     Scroll spy for the desktop navigation
     ----------------------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      var match = link.getAttribute('href') === '#' + id;
      link.classList.toggle('active', match);
      if (match) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && navLinks.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 }
    );

    var seen = {};
    navLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var section = document.getElementById(id);
      if (section && !seen[id]) {
        seen[id] = true;
        spy.observe(section);
      }
    });
  }

  /* -----------------------------------------------------------------------
     Scroll reveal
     ----------------------------------------------------------------------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  if (!reduceMotion && 'IntersectionObserver' in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );

    revealItems.forEach(function (el) {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  }

  /* -----------------------------------------------------------------------
     Demonstration videos: lazy load + autoplay only while visible
     ----------------------------------------------------------------------- */
  var demoVideos = Array.prototype.slice.call(document.querySelectorAll('.demo-video'));

  function loadDemo(video) {
    if (video.getAttribute('src')) return;
    var src = video.getAttribute('data-src');
    if (!src) return;
    video.setAttribute('src', src);
    video.load();
  }

  function playDemo(video) {
    loadDemo(video);
    if (reduceMotion) return;
    var promise = video.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(function () {
        /* Autoplay blocked or interrupted — poster remains visible. */
      });
    }
  }

  function resumeVisibleDemos() {
    demoVideos.forEach(function (video) {
      if (video.dataset.inview === '1') playDemo(video);
    });
  }

  if ('IntersectionObserver' in window && demoVideos.length) {
    var demoObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var video = entry.target;
          video.dataset.inview = entry.isIntersecting ? '1' : '0';
          if (entry.isIntersecting) {
            playDemo(video);
          } else {
            video.pause();
          }
        });
      },
      { rootMargin: '160px 0px', threshold: 0.2 }
    );

    demoVideos.forEach(function (video) {
      demoObserver.observe(video);
    });
  } else {
    demoVideos.forEach(function (video) {
      video.setAttribute('src', video.getAttribute('data-src') || '');
    });
  }

  /* -----------------------------------------------------------------------
     Lightbox (figures + demonstration videos)
     ----------------------------------------------------------------------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxMedia = document.getElementById('lightbox-media');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

  function pauseInlineDemos() {
    demoVideos.forEach(function (video) {
      video.pause();
    });
  }

  function cleanupLightbox() {
    if (lightboxMedia) lightboxMedia.innerHTML = '';
    if (lightboxCaption) lightboxCaption.textContent = '';
    document.body.classList.remove('lightbox-open');
    resumeVisibleDemos();
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (typeof lightbox.close === 'function' && lightbox.open) {
      lightbox.close(); // fires the 'close' event → cleanupLightbox
    } else {
      lightbox.removeAttribute('open');
      cleanupLightbox();
    }
  }

  function openLightbox() {
    if (!lightbox) return;
    pauseInlineDemos();
    document.body.classList.add('lightbox-open');
    if (typeof lightbox.showModal === 'function') {
      if (!lightbox.open) lightbox.showModal();
    } else {
      lightbox.setAttribute('open', '');
    }
    if (lightboxClose) lightboxClose.focus();
  }

  function openImage(src, caption, alt) {
    if (!lightbox || !lightboxMedia) return;
    lightboxMedia.innerHTML = '';
    var img = document.createElement('img');
    img.src = src;
    img.alt = alt || caption || 'Enlarged figure';
    lightboxMedia.appendChild(img);
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    openLightbox();
  }

  function openVideo(src, title) {
    if (!lightbox || !lightboxMedia) return;
    lightboxMedia.innerHTML = '';
    var video = document.createElement('video');
    video.setAttribute('controls', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('loop', '');
    video.muted = true;
    video.autoplay = true;
    video.src = src;
    video.setAttribute('aria-label', title || 'Demonstration video');
    lightboxMedia.appendChild(video);
    if (lightboxCaption) lightboxCaption.textContent = title || '';
    openLightbox();
    var promise = video.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(function () {});
    }
  }

  if (lightbox) {
    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener('cancel', function (event) {
      event.preventDefault();
      closeLightbox();
    });

    lightbox.addEventListener('close', cleanupLightbox);
  }

  document.querySelectorAll('.figure-zoom').forEach(function (button) {
    button.addEventListener('click', function () {
      var figure = button.closest('figure');
      var captionEl = figure ? figure.querySelector('figcaption') : null;
      var caption = button.getAttribute('data-zoom-caption') || (captionEl ? captionEl.textContent.trim() : '');
      var img = button.querySelector('img');
      openImage(button.getAttribute('data-zoom-src'), caption, img ? img.alt : '');
    });
  });

  document.querySelectorAll('.demo-open').forEach(function (button) {
    button.addEventListener('click', function () {
      openVideo(button.getAttribute('data-video'), button.getAttribute('data-title'));
    });
  });

  /* -----------------------------------------------------------------------
     Copy BibTeX
     ----------------------------------------------------------------------- */
  document.querySelectorAll('[data-copy-target]').forEach(function (button) {
    var timer = null;

    button.addEventListener('click', function () {
      var target = document.querySelector(button.getAttribute('data-copy-target'));
      if (!target) return;
      var text = target.innerText;
      var label = button.querySelector('.copy-text');

      function showCopied() {
        button.classList.add('copied');
        if (label) label.textContent = 'Copied!';
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          button.classList.remove('copied');
          if (label) label.textContent = 'Copy';
        }, 2000);
      }

      function fallbackCopy() {
        var textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        var ok = false;
        try {
          ok = document.execCommand('copy');
        } catch (err) {
          ok = false;
        }
        document.body.removeChild(textarea);
        if (ok) showCopied();
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(showCopied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  });
})();
