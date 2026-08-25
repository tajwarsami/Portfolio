import { FiUser, FiCode, FiBriefcase } from 'react-icons/fi'

export default function About() {
    const stats = [
        { label: 'Internship Completed', value: '2026', icon: <FiBriefcase /> },
        { label: 'Featured Projects', value: '4', icon: <FiCode /> },
        { label: 'Problems Solved', value: '400+', icon: <FiUser /> },
    ]

    return (
        <section id="about" className="about-section">
            <div className="container">
                <div className="about-layout">

                    <div className="about-content" data-aos="fade-up">
                        <p className="mono" style={{ color: 'var(--accent)', marginBottom: '1rem' }}>01. About Me</p>
                        <h2 className="section-title">Driven by <span>Purpose</span></h2>

                        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: '4rem', alignItems: 'start' }}>
                            <div className="about-text">
                                <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--paper)' }}>
                                    Hello! I&apos;m <span style={{ color: 'var(--accent)' }}>Tajwar Hossain</span>, a Software Engineering student at Shahjalal University of Science and Technology based in Dhaka, Bangladesh.
                                </p>
                                <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
                                    I build responsive, API-driven web applications using React, Vue.js, Node.js, Express, MongoDB, and related tools. During my Software Engineer Internship at Automate IT Ltd, I worked on dynamic school websites, a school management platform, and the company&apos;s official marketing site.
                                </p>
                                <p style={{ color: 'var(--muted)', marginBottom: '2.5rem' }}>
                                    I also have experience with Java socket programming, Python data libraries, FastAPI, TensorFlow, and competitive programming, with 400+ solved problems across multiple platforms.
                                </p>

                                <div className="stats-grid">
                                    {stats.map((stat, idx) => (
                                        <div key={idx} className="stat-card">
                                            <div className="stat-icon">{stat.icon}</div>
                                            <div className="stat-value">{stat.value}</div>
                                            <div className="stat-label mono">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="about-visual" style={{ position: 'relative' }}>
                                <div style={{
                                    width: '100%',
                                    aspectRatio: '1',
                                    background: 'var(--paper)',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        position: 'absolute',
                                        inset: '20px',
                                        border: '1px solid var(--ink)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--ink)',
                                        fontFamily: 'Bebas Neue',
                                        fontSize: '4rem',
                                        textAlign: 'center',
                                        lineHeight: '0.9'
                                    }}>
                                        WORK<br />HARD
                                    </div>
                                </div>
                                <div style={{
                                    position: 'absolute',
                                    top: '20px',
                                    left: '20px',
                                    width: '100%',
                                    height: '100%',
                                    border: '2px solid var(--accent)',
                                    zIndex: -1
                                }} />
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <style>{`
        .about-section {
          background: var(--ink);
          border-top: 1px solid var(--border-muted);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .stat-card {
          padding: 1.5rem;
          background: rgba(245, 240, 232, 0.03);
          border: 1px solid var(--border-muted);
          transition: var(--transition);
        }

        .stat-card:hover {
          border-color: var(--accent);
          transform: translateY(-5px);
        }

        .stat-icon {
          color: var(--accent);
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }

        .stat-value {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2rem;
          line-height: 1;
          color: var(--paper);
        }

        .stat-label {
          font-size: 0.6rem;
          color: var(--muted);
          margin-top: 0.25rem;
        }

        @media (max-width: 900px) {
          .about-content > div {
            grid-template-columns: 1fr !important;
          }
          .about-visual {
            order: -1;
            max-width: 400px;
            margin: 0 auto 3rem;
          }
        }
        
        @media (max-width: 500px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </section>
    )
}
