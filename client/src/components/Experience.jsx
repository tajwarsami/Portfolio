export default function Experience() {
    const experiences = [
        {
            company: 'Automate IT Ltd · Dhaka, BD',
            role: 'Software Engineer Intern',
            period: 'Jan 2026 — Apr 2026',
            desc: 'Developed and maintained a dynamic school website with notices, news, academic information, events, and media galleries through API-driven rendering. Built the frontend of a School Management Platform for feature exploration, package comparison, service details, and product inquiries. Also developed the company marketing website to showcase products, services, and solutions.',
            tech: ['JavaScript', 'Vue.js 3', 'Vite', 'Pinia', 'Vue Router', 'Node.js']
        }
    ]

    return (
        <section id="experience" className="exp-section">
            <div className="container">
                <p className="mono" style={{ color: 'var(--accent)', marginBottom: '1rem' }} data-aos="fade-up">03. Journey</p>
                <h2 className="section-title" data-aos="fade-up">Professional <span>Experience</span></h2>

                <div className="exp-timeline">
                    {experiences.map((exp, idx) => (
                        <div key={idx} className="exp-item" data-aos="fade-up">
                            <div className="exp-dot" />
                            <div className="exp-card">
                                <div className="exp-header">
                                    <div>
                                        <h3 className="exp-role">{exp.role}</h3>
                                        <p className="exp-company mono">{exp.company}</p>
                                    </div>
                                    <span className="exp-period mono">{exp.period}</span>
                                </div>
                                <p className="exp-desc">{exp.desc}</p>
                                <div className="exp-tech">
                                    {exp.tech.map(t => <span key={t} className="pill">{t}</span>)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .exp-section {
          background: var(--ink);
          border-top: 1px solid var(--border-muted);
        }

        .exp-timeline {
          padding-left: 2rem;
          border-left: 1px solid var(--border-muted);
          display: flex;
          flex-direction: column;
          gap: 3rem;
          margin-top: 2rem;
        }

        .exp-item {
          position: relative;
        }

        .exp-dot {
          position: absolute;
          left: -2.35rem;
          top: 0.5rem;
          width: 11px;
          height: 11px;
          background: var(--accent);
          border-radius: 50%;
        }

        .exp-card {
          padding: 2.5rem;
          background: rgba(245, 240, 232, 0.02);
          border: 1px solid var(--border-muted);
          transition: var(--transition);
        }

        .exp-card:hover {
          border-color: var(--accent);
          background: rgba(245, 240, 232, 0.03);
          transform: translateX(10px);
        }

        .exp-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
          gap: 1rem;
        }

        .exp-role {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2rem;
          color: var(--paper);
          line-height: 1;
        }

        .exp-company {
          color: var(--accent);
          font-size: 0.8rem;
          margin-top: 0.5rem;
        }

        .exp-period {
          font-size: 0.7rem;
          color: var(--muted);
          background: rgba(245, 240, 232, 0.05);
          padding: 0.3rem 0.6rem;
        }

        .exp-desc {
          color: var(--muted);
          margin-bottom: 2rem;
          max-width: 700px;
        }

        .exp-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        @media (max-width: 768px) {
          .exp-header {
            flex-direction: column;
          }
          .exp-period {
            order: -1;
            margin-bottom: 0.5rem;
          }
        }
      `}</style>
        </section>
    )
}
