'use client';

export default function ResumeButton() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const resumeUrl = e.currentTarget.getAttribute('data-resume-url');

    if (resumeUrl) {
      window.open(resumeUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const notice = document.createElement('div');
    notice.textContent =
      'Resume available upon request — please reach out via LinkedIn.';
    notice.style.cssText =
      'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);' +
      'background:#0f0f0f;border:1px solid #2a2a2a;color:#f5f5f5;' +
      'padding:12px 20px;border-radius:10px;font-size:0.85rem;' +
      'font-family:Inter,sans-serif;z-index:2000;box-shadow:0 10px 30px rgba(0,0,0,0.5);' +
      'opacity:0;transition:opacity 0.3s ease;';
    document.body.appendChild(notice);
    requestAnimationFrame(() => {
      notice.style.opacity = '1';
    });
    setTimeout(() => {
      notice.style.opacity = '0';
      setTimeout(() => notice.remove(), 300);
    }, 2800);
  };

  return (
    <a href="#" className="btn btn-ghost" onClick={handleClick}>
      Download Resume <span className="btn-arrow">↓</span>
    </a>
  );
}