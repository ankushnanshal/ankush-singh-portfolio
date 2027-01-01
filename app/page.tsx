import Link from 'next/link';
import NavbarClient from './NavbarClient';
import RevealOnScroll from './RevealOnScroll';
import ResumeButton from './ResumeButton';

const projects = [
  {
    id: 'document-searcher',
    tag: 'AI · Document Retrieval',
    title: 'Document Searcher',
    desc: 'An AI-powered document retrieval system for colleges and universities. Enables students, faculty, and administrators to quickly find academic resources such as notes, question papers, assignments, syllabus, research papers, and notices.',
    meta: ['Node.js', 'MongoDB', 'OCR', 'Hybrid Search'],
    github: 'https://github.com/ankushnanshal/Document-Searcher',
  },
  {
    id: 'movie-recommendation',
    tag: 'Machine Learning · Web App',
    title: 'Movie Recommendation System',
    desc: 'A web-based movie recommendation system that suggests movies based on user preferences like genre, language, and rating. Built with Flask and vanilla JavaScript.',
    meta: ['Flask', 'SQLite', 'Pandas', 'JavaScript'],
    github: 'https://github.com/ankushnanshal/Movie-Recommendation',
  },
  {
    id: 'human-action-detector',
    tag: 'Computer Vision',
    title: 'Human Action Detector',
    desc: 'A machine learning project that detects and classifies human actions in real-time using computer vision and pose estimation techniques.',
    meta: ['Python', 'MediaPipe', 'OpenCV', 'Flask'],
    github: 'https://github.com/ankushnanshal/Human-Action-Detector',
  },
  {
    id: 'bike-sharing-demand',
    tag: 'Machine Learning',
    title: 'Bike Sharing Demand Prediction',
    desc: 'A machine learning project that predicts bike rental demand based on factors like weather, temperature, humidity, season, holidays, and time.',
    meta: ['Python', 'Scikit-learn', 'Pandas', 'Flask'],
    github: 'https://github.com/ankushnanshal/Bike-Sharing-Demand-Prediction',
  },
  {
    id: 'fake-job-posting',
    tag: 'Machine Learning · NLP',
    title: 'Fake Job Posting Detection',
    desc: 'A machine learning web application that detects fraudulent job postings using a Random Forest classifier. The system analyzes job descriptions and company profiles to identify potentially scam job listings.',
    meta: ['Python', 'Scikit-learn', 'Flask', 'NLP'],
    github: 'https://github.com/ankushnanshal/Fake-Job-Posting-Detection',
  },
];

const demos = [
  {
    tag: 'Document Searcher',
    title: 'AI-Powered Document Retrieval',
    desc: 'Watch how the hybrid search and OCR pipeline finds academic resources in seconds.',
  },
  {
    tag: 'Movie Recommendation',
    title: 'Personalized Movie Discovery',
    desc: 'See how the recommendation engine filters movies by genre, language, and rating.',
  },
  {
    tag: 'Human Action Detector',
    title: 'Real-Time Action Detection',
    desc: 'Watch the live pose estimation and action classification in action.',
  },
  {
    tag: 'Bike Sharing Demand',
    title: 'Demand Prediction Model',
    desc: 'See how the model predicts bike rental demand from weather and time features.',
  },
  {
    tag: 'Fake Job Detection',
    title: 'Fraudulent Job Posting Classifier',
    desc: 'Watch the Random Forest classifier identify scam job listings in real time.',
  },
];

const skills = [
  {
    title: 'Languages',
    tags: ['Python', 'JavaScript', 'HTML', 'CSS'],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: 'AI & ML',
    tags: ['Machine Learning', 'Computer Vision', 'Generative AI', 'RAG'],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    title: 'Libraries',
    tags: ['Scikit-learn', 'Pandas', 'NumPy', 'OpenCV', 'MediaPipe'],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
  },
  {
    title: 'Frameworks',
    tags: ['Flask', 'Node.js', 'Express.js'],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v16H4z" />
        <path d="M4 9h16M9 4v16" />
      </svg>
    ),
  },
  {
    title: 'Databases',
    tags: ['MongoDB', 'SQLite'],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    ),
  },
  {
    title: 'Tools',
    tags: ['Git', 'GitHub', 'Docker', 'VS Code'],
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
];

const certifications = [
  { title: 'Machine Learning Specialization', issuer: 'Coursera · DeepLearning.AI' },
  { title: 'Deep Learning Specialization', issuer: 'Coursera · DeepLearning.AI' },
  { title: 'Generative AI with LLMs', issuer: 'Coursera · DeepLearning.AI' },
  { title: 'TensorFlow Developer Certificate', issuer: 'Google' },
  { title: 'Computer Vision with OpenCV', issuer: 'Coursera' },
  { title: 'Python for Data Science', issuer: 'IBM' },
  { title: 'Data Analysis with Pandas', issuer: 'Coursera' },
  { title: 'Full Stack Web Development', issuer: 'Udemy' },
  { title: 'Docker Fundamentals', issuer: 'Docker' },
];

const GithubIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FormIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

const PlayIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

export default function Home() {
  return (
    <div className="site-wrapper">
      <NavbarClient />

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <div className="hero-text">
              <span className="hero-badge">AI/ML Engineer</span>
              <h1 className="hero-title">
                Ankush <span className="accent">Singh</span>
              </h1>
              <p className="hero-headline">
                AI/ML Engineer · Generative AI · Machine Learning
              </p>
              <p className="hero-description">
                Building intelligent systems and scalable AI solutions. I turn
                complex problems into elegant, production-ready models and
                applications.
              </p>
              <div className="hero-cta-group">
                <a href="#projects" className="btn btn-primary">
                  View Projects <span className="btn-arrow">→</span>
                </a>
                <a href="#contact" className="btn btn-outline">
                  Contact Me
                </a>
                <ResumeButton />
              </div>
              <div className="hero-socials">
                <a
                  href="https://github.com/ankushnanshal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="GitHub"
                >
                  <GithubIcon />
                </a>
                <a
                  href="https://www.linkedin.com/in/ankush-singh-8956b7332/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon />
                </a>
              </div>
            </div>
            <div className="hero-photo">
              <div className="photo-frame">
                <div className="photo-placeholder">
                  <span>AS</span>
                </div>
                <div className="photo-glow"></div>
              </div>
            </div>
          </div>
          <div className="hero-scroll-indicator">
            <span>Scroll</span>
            <div className="scroll-line"></div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-header">
            <span className="section-label">Who I Am</span>
            <h2 className="section-title">About Me</h2>
          </div>
          <div className="about-grid">
            <div className="about-text">
              <p className="about-lead">
                I&apos;m a Computer Science student at IET Lucknow, passionate
                about turning ideas into intelligent systems that solve real
                problems.
              </p>
              <p className="about-body">
                My work focuses on Artificial Intelligence, Machine Learning,
                Generative AI, Retrieval-Augmented Generation (RAG), and
                Computer Vision. I enjoy exploring the full lifecycle of ML
                projects — from data preparation and model design to deployment
                and iteration.
              </p>
              <p className="about-body">
                I care about clean code, measurable results, and building things
                that are both technically solid and genuinely useful. I&apos;m
                always learning, always experimenting, and always looking for
                opportunities to apply AI to meaningful challenges.
              </p>
            </div>
            <aside className="about-facts">
              <div className="fact-card">
                <span className="fact-label">Education</span>
                <span className="fact-value">B.Tech CSE · IET Lucknow</span>
              </div>
              <div className="fact-card">
                <span className="fact-label">Focus Areas</span>
                <span className="fact-value">
                  AI · ML · Generative AI · RAG · Computer Vision
                </span>
              </div>
              <div className="fact-card">
                <span className="fact-label">Currently</span>
                <span className="fact-value">
                  Building production-ready AI solutions
                </span>
              </div>
            </aside>
          </div>
        </section>

        <section id="education" className="section">
          <div className="section-header">
            <span className="section-label">Academic Background</span>
            <h2 className="section-title">Education</h2>
          </div>
          <div className="education-card">
            <div className="education-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <div className="education-body">
              <div className="education-top">
                <h3 className="education-degree">
                  B.Tech in Computer Science and Engineering
                </h3>
                <span className="education-period">2024 – 2028</span>
              </div>
              <p className="education-institution">
                Institute of Engineering and Technology (IET), Lucknow
              </p>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-header">
            <span className="section-label">Where I&apos;ve Worked</span>
            <h2 className="section-title">Experience</h2>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-top">
                  <h3 className="timeline-role">AI/ML Engineer Intern</h3>
                  <span className="timeline-company">Innovgeist</span>
                </div>
                <p className="timeline-desc">
                  Worked on applied machine learning and AI engineering tasks,
                  contributing to model development and practical AI solutions.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-top">
                  <h3 className="timeline-role">AI/ML Intern</h3>
                  <span className="timeline-company">3Skill</span>
                </div>
                <p className="timeline-desc">
                  Focused on AI and machine learning fundamentals, building
                  hands-on projects and experimenting with real-world datasets.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-top">
                  <h3 className="timeline-role">Machine Learning Intern</h3>
                  <span className="timeline-company">Fox Trading</span>
                </div>
                <p className="timeline-desc">
                  Applied machine learning techniques to trading-related data
                  problems, exploring predictive modeling and data-driven
                  analysis.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-header">
            <span className="section-label">What I Work With</span>
            <h2 className="section-title">Technical Skills</h2>
          </div>
          <div className="skills-grid">
            {skills.map((cat) => (
              <div key={cat.title} className="skill-category">
                <div className="skill-category-header">
                  <span className="skill-icon">{cat.icon}</span>
                  <h3 className="skill-category-title">{cat.title}</h3>
                </div>
                <div className="skill-tags">
                  {cat.tags.map((t) => (
                    <span key={t} className="skill-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-header">
            <span className="section-label">Selected Work</span>
            <h2 className="section-title">Projects</h2>
          </div>
          <div className="projects-grid" id="projectsGrid">
            {projects.map((p) => (
              <article key={p.id} className="project-card">
                <div className="project-card-inner">
                  <div className="project-card-tag">{p.tag}</div>
                  <h3 className="project-card-title">{p.title}</h3>
                  <p className="project-card-desc">{p.desc}</p>
                  <div className="project-card-meta">
                    {p.meta.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                  <div className="project-card-actions">
                    <Link
                      href={`/project/${p.id}`}
                      className="project-card-link"
                    >
                      View Details →
                    </Link>
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card-link project-card-link--secondary"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="demo" className="section demo-section">
          <div className="section-header">
            <span className="section-label">See It In Action</span>
            <h2 className="section-title">Demo &amp; Walkthrough</h2>
          </div>
          <div className="demo-grid">
            {demos.map((d) => (
              <article key={d.tag} className="demo-card">
                <div className="demo-card-inner">
                  <div className="demo-card-tag">{d.tag}</div>
                  <h3 className="demo-card-title">{d.title}</h3>
                  <p className="demo-card-desc">{d.desc}</p>
                  <div className="demo-placeholder">
                    <PlayIcon />
                    <span>Demo coming soon</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" className="section">
          <div className="section-header">
            <span className="section-label">Credentials</span>
            <h2 className="section-title">Certifications</h2>
          </div>
          <div className="certifications-grid">
            {certifications.map((c) => (
              <article key={c.title} className="cert-card">
                <div className="cert-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <h3 className="cert-title">{c.title}</h3>
                <p className="cert-issuer">{c.issuer}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-content">
            <span className="section-label">Get in Touch</span>
            <h2 className="section-title">Let&apos;s build something intelligent.</h2>
            <p className="contact-text">
              I&apos;m open to collaborations, research opportunities, and
              full-time roles in AI/ML.
            </p>
            <div className="contact-actions">
              <a
                href="https://www.linkedin.com/in/ankush-singh-8956b7332/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Connect on LinkedIn <span className="btn-arrow">→</span>
              </a>
              <a
                href="https://github.com/ankushnanshal"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                View GitHub
              </a>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSebIiF4pXMsluaulDkRuKA4953M4wgRjT7sxn4ZTtFiYfOoBg/viewform?usp=sharing&ouid=106118100575046028008"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Fill G-Form
              </a>
            </div>
            <div className="contact-socials">
              <a
                href="https://github.com/ankushnanshal"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub"
              >
                <GithubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/ankush-singh-8956b7332/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <LinkedinIcon />
              </a>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSebIiF4pXMsluaulDkRuKA4953M4wgRjT7sxn4ZTtFiYfOoBg/viewform?usp=sharing&ouid=106118100575046028008"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="G-Form"
              >
                <FormIcon />
              </a>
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

      <RevealOnScroll />
    </div>
  );
}