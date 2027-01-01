'use client';

import { useEffect } from 'react';

export default function RevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      '.hero-text, .hero-photo, .section-header, .about-grid, .education-card, .timeline-item, .skill-category, .project-card, .demo-card, .cert-card, .contact-content'
    );

    elements.forEach((el, index) => {
      el.classList.add('reveal');
      (el as HTMLElement).style.transitionDelay = `${(index % 6) * 0.06}s`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}