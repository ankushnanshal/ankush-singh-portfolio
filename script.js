(function () {
  'use strict';

  const navbar = document.querySelector('.navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkEls = document.querySelectorAll('.nav-link');
  const revealElements = document.querySelectorAll(
    '.hero-text, .hero-photo, .section-header, .about-grid, .education-card, .timeline-item, .skill-category, .project-card, .demo-card, .cert-card, .contact-content'
  );
  const downloadResumeBtn = document.getElementById('downloadResume');

  function handleScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveLink();
  }

  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let currentSection = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinkEls.forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }

  function closeMenu() {
    menuToggle.classList.remove('open');
    navLinks.classList.remove('open');
  }

  menuToggle.addEventListener('click', function () {
    menuToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinkEls.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
    });
  });

  document.addEventListener('click', function (event) {
    if (
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target) &&
      navLinks.classList.contains('open')
    ) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach(function (el, index) {
    el.classList.add('reveal');
    el.style.transitionDelay = (index % 6) * 0.06 + 's';
    revealObserver.observe(el);
  });

  downloadResumeBtn.addEventListener('click', function (event) {
    event.preventDefault();
    const resumeUrl = downloadResumeBtn.getAttribute('data-resume-url');
    if (resumeUrl) {
      window.open(resumeUrl, '_blank', 'noopener,noreferrer');
    } else {
      const notice = document.createElement('div');
      notice.textContent = 'Resume available upon request — please reach out via LinkedIn.';
      notice.style.cssText =
        'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);' +
        'background:#0f0f0f;border:1px solid #2a2a2a;color:#f5f5f5;' +
        'padding:12px 20px;border-radius:10px;font-size:0.85rem;' +
        'font-family:Inter,sans-serif;z-index:2000;box-shadow:0 10px 30px rgba(0,0,0,0.5);' +
        'opacity:0;transition:opacity 0.3s ease;';
      document.body.appendChild(notice);
      requestAnimationFrame(function () {
        notice.style.opacity = '1';
      });
      setTimeout(function () {
        notice.style.opacity = '0';
        setTimeout(function () {
          notice.remove();
        }, 300);
      }, 2800);
    }
  });

  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  handleScroll();
})();