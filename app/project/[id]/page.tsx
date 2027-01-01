import Link from 'next/link';
import { notFound } from 'next/navigation';
import NavbarClient from '../../NavbarClient';
import { projectsData } from '@/lib/projectsData';

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projectsData[id];

  if (!project) {
    notFound();
  }

  const hasVideo = Boolean(project.video?.mp4 || project.video?.webm);

  return (
    <div className="site-wrapper">
      <NavbarClient />

      <main>
        <section className="project-hero">
          <div className="project-hero-inner">
            <Link href="/#projects" className="project-back-link">
              ← Back to Projects
            </Link>
            <div className="project-hero-tag">{project.category}</div>
            <h1 className="project-hero-title">{project.title}</h1>
            <p className="project-hero-desc">{project.description}</p>
            <div className="project-hero-meta">
              {project.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="project-hero-actions">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                View on GitHub <span className="btn-arrow">→</span>
              </a>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="project-section">
          <div className="project-section-inner">
            <div className="project-detail-grid">
              <div className="project-detail-main">
                <div className="project-detail-block">
                  <h2 className="project-detail-title">Key Features</h2>
                  <ul className="project-feature-list">
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div className="project-detail-block">
                  <h2 className="project-detail-title">Screenshots</h2>
                  <div className="project-screenshots">
                    {project.screenshots.map((s) => (
                      <div key={s.label} className="project-screenshot">
                        {s.image ? (
                          <img src={s.image} alt={s.label} />
                        ) : (
                          s.label
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="project-detail-sidebar">
                <div className="project-detail-block">
                  <h2 className="project-detail-title">
                    Demo &amp; Walkthrough
                  </h2>
                  {hasVideo ? (
                    <>
                      <div className="project-video-wrapper">
                        <video controls preload="metadata">
                          {project.video.mp4 && (
                            <source
                              src={project.video.mp4}
                              type="video/mp4"
                            />
                          )}
                          {project.video.webm && (
                            <source
                              src={project.video.webm}
                              type="video/webm"
                            />
                          )}
                        </video>
                      </div>
                      {project.video.title && (
                        <h3
                          className="demo-card-title"
                          style={{ marginTop: '16px' }}
                        >
                          {project.video.title}
                        </h3>
                      )}
                      {project.video.description && (
                        <p
                          className="demo-card-desc"
                          style={{ marginTop: '8px' }}
                        >
                          {project.video.description}
                        </p>
                      )}
                    </>
                  ) : (
                    <div className="project-video-placeholder">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                      <span>Demo coming soon</span>
                    </div>
                  )}
                </div>

                <div className="project-detail-block">
                  <h2 className="project-detail-title">Technologies</h2>
                  <div className="project-tech-list">
                    {project.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-name">Ankush Singh</span>
          <span className="footer-copy">
            AI/ML Engineer · Generative AI · Machine Learning
          </span>
        </div>
      </footer>
    </div>
  );
}