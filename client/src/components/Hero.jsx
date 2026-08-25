import { FiGithub, FiLinkedin, FiMail, FiArrowUpRight } from 'react-icons/fi'

const stack = ['React', 'Vue.js 3', 'Node.js', 'Express.js', 'MongoDB', 'FastAPI']

export default function Hero() {
    const publicPath = import.meta.env.BASE_URL

    return (
        <section className="hero-root" id="hero" style={{ minHeight: '100vh', padding: 0, overflow: 'hidden' }}>
            <div className="hero-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh' }}>

                <div className="hero-left" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '4rem 3rem', position: 'relative', zIndex: 2 }}>
                    <svg className="grid-bg" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.03, position: 'absolute', inset: 0 }}>
                        {[...Array(12)].map((_, i) => (
                            <line key={`v${i}`} x1={`${(i + 1) * 8.33}%`} y1="0" x2={`${(i + 1) * 8.33}%`} y2="100%" stroke="var(--paper)" strokeWidth="0.5" />
                        ))}
                        {[...Array(20)].map((_, i) => (
                            <line key={`h${i}`} x1="0" y1={`${(i + 1) * 5}%`} x2="100%" y2={`${(i + 1) * 5}%`} stroke="var(--paper)" strokeWidth="0.5" />
                        ))}
                    </svg>

                    <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
                        <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.8rem', letterSpacing: '0.12em', color: 'var(--paper)' }}>
                            TH<span style={{ color: 'var(--accent)' }}>.</span>
                        </div>
                        <div className="mono" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--muted)', fontSize: '0.7rem', border: '1px solid var(--border-muted)', padding: '0.4rem 0.8rem' }}>
                            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 10px #4ade80' }} />
                            Open to Opportunities
                        </div>
                    </nav>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '2rem 0' }}>
                        <div style={{ overflow: 'hidden', marginBottom: '1.5rem' }}>
                            <p className="mono" style={{ color: 'var(--accent)', fontSize: '0.8rem', transform: 'translateY(0)' }}>
                                Software Engineering Student · Full-Stack Developer
                            </p>
                        </div>

                        <h1 style={{ fontSize: 'clamp(5rem, 10vw, 8.5rem)', lineHeight: 0.85, marginBottom: '2.5rem', letterSpacing: '-0.02em' }}>
                            TAJWAR<br />
                            <span style={{ WebkitTextStroke: '1px var(--paper)', color: 'transparent' }}>HOSSAIN</span>
                        </h1>

                        <p style={{ fontSize: '1.05rem', fontWeight: 300, color: 'var(--muted)', maxWidth: 420, marginBottom: '3rem', lineHeight: '1.8' }}>
                            Building <em style={{ color: 'var(--paper)', fontStyle: 'normal' }}>responsive, API-driven</em> web applications with React, Vue, Node.js, and MongoDB.
                            Experienced in school platforms, job portals, and real-time communication systems.
                        </p>

                        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                            <a href="#projects" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
                                View Projects <FiArrowUpRight />
                            </a>
                            <a href="#contact" className="btn btn-ghost" style={{ padding: '1rem 2rem' }}>
                                <FiMail /> Contact Me
                            </a>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="https://github.com/tajwarsami" target="_blank" rel="noreferrer" className="social-link-hero" title="GitHub">
                                <FiGithub size={20} />
                            </a>
                            <a href="https://www.linkedin.com/in/tajwar-hossain-3b567428b/" target="_blank" rel="noreferrer" className="social-link-hero" title="LinkedIn">
                                <FiLinkedin size={20} />
                            </a>
                            <a href="mailto:tajwarhossain2808@gmail.com" className="social-link-hero" title="Email">
                                <FiMail size={20} />
                            </a>
                        </div>
                        <div className="mono" style={{ fontSize: '0.6rem', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div className="scroll-bar-animate" style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
                            Scroll to explore
                        </div>
                    </div>
                </div>

                <div className="hero-right" style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#050505' }}>
                    <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
                        <img
                            src={`${publicPath}assets/tajwar.jpg`}
                            alt="Tajwar Hossain"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center top',
                                filter: 'grayscale(100%) contrast(1.1)',
                                opacity: 0.85
                            }}
                        />
                        <div style={{
                            position: 'absolute', inset: 0,
                            background: 'linear-gradient(to right, var(--ink) 0%, rgba(10,10,10,0.5) 30%, transparent 100%), linear-gradient(to top, var(--ink) 0%, transparent 40%)'
                        }} />
                    </div>
                    <div style={{ position: 'absolute', top: 0, right: 0, width: 4, height: '100%', background: 'var(--accent)', zIndex: 10 }} />
                    <div className="mono" style={{ position: 'absolute', top: '4rem', right: '2rem', textAlign: 'right', color: 'var(--paper)', fontSize: '0.7rem', zIndex: 10 }}>
                        <div style={{ letterSpacing: '0.2em' }}>DHAKA, BD</div>
                        <div style={{ color: 'var(--accent)', marginTop: '0.4rem' }}>23.8103° N, 90.4125° E</div>
                    </div>

                    <div style={{ position: 'absolute', bottom: '4rem', right: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-end', zIndex: 10 }}>
                        <div className="mono" style={{ fontSize: '0.6rem', color: 'var(--muted)', letterSpacing: '0.1em' }}>CORE EXPERTISE</div>
                        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                            {stack.map(s => <span key={s} className="pill" style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>{s}</span>)}
                        </div>
                    </div>
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '10%',
                        transform: 'translateY(-50%)',
                        fontFamily: 'Bebas Neue',
                        fontSize: '25vw',
                        color: 'rgba(255,255,255,0.02)',
                        whiteSpace: 'nowrap',
                        zIndex: 0,
                        pointerEvents: 'none'
                    }}>
                        ENGINEER
                    </div>
                </div>
            </div>

            <style>{`
        .social-link-hero {
          color: var(--muted);
          transition: var(--transition);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: 1px solid transparent;
        }
        .social-link-hero:hover {
          color: var(--accent);
          border-color: var(--border-muted);
          background: rgba(245, 240, 232, 0.02);
        }
        .scroll-bar-animate {
          animation: scrollDown 2s infinite ease-in-out;
        }
        @keyframes scrollDown {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
        @media (max-width: 900px) {
          .hero-layout { grid-template-columns: 1fr !important; }
          .hero-right { height: 60vh; }
          .hero-left { padding: 3rem 1.5rem !important; }
        }
      `}</style>
        </section>
    )
}
