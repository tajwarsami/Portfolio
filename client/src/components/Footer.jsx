import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-layout">
                    <div className="footer-brand">
                        <h2 className="footer-logo">AC<span>.</span></h2>
                        <p className="footer-tagline">
                            Software Engineer crafting scalable web experiences.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-heading mono">Sitemap</h4>
                        <a href="#hero">Hero</a>
                        <a href="#about">About</a>
                        <a href="#skills">Skills</a>
                        <a href="#projects">Projects</a>
                    </div>

                    <div className="footer-socials">
                        <h4 className="footer-heading mono">Social</h4>
                        <div className="social-row">
                            <a href="https://github.com/tajwarsami" target="_blank" rel="noreferrer" title="GitHub"><FiGithub /></a>
                            <a href="https://www.linkedin.com/in/tajwar-hossain-3b567428b/" target="_blank" rel="noreferrer" title="LinkedIn"><FiLinkedin /></a>
                            <a href="mailto:tajwarhossain2808@gmail.com" title="Email"><FiMail /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="mono">© 2025 Tajwar Hossain. Designed & Built with Passion.</p>
                    <div className="footer-tech-badges">
                        <span className="pill">React</span>
                        <span className="pill">Node.js</span>
                        <span className="pill">Vite</span>
                    </div>
                </div>
            </div>

            <style>{`
        .footer {
          padding: 6rem 0 3rem;
          background: var(--ink);
          border-top: 1px solid var(--border-muted);
          position: relative;
        }

        .footer-layout {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 4rem;
          margin-bottom: 6rem;
        }

        .footer-logo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2.5rem;
          color: var(--paper);
          margin-bottom: 1.5rem;
        }

        .footer-logo span {
          color: var(--accent);
        }

        .footer-tagline {
          color: var(--muted);
          max-width: 300px;
          line-height: 1.6;
        }

        .footer-heading {
          color: var(--paper);
          font-size: 0.75rem;
          margin-bottom: 2rem;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .footer-links a {
          color: var(--muted);
          text-decoration: none;
          font-size: 0.9rem;
          transition: var(--transition);
        }

        .footer-links a:hover {
          color: var(--accent);
          transform: translateX(5px);
        }

        .social-row {
          display: flex;
          gap: 1.5rem;
          font-size: 1.5rem;
        }

        .social-row a {
          color: var(--muted);
          transition: var(--transition);
        }

        .social-row a:hover {
          color: var(--accent);
          transform: translateY(-5px);
        }

        .footer-bottom {
          padding-top: 3rem;
          border-top: 1px solid var(--border-muted);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
        }

        .footer-bottom p {
          color: var(--muted);
          font-size: 0.65rem;
        }

        .footer-tech-badges {
          display: flex;
          gap: 0.5rem;
        }

        @media (max-width: 768px) {
          .footer-layout {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
        </footer>
    )
}
