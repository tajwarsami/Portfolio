import { FiBookOpen, FiAward, FiUsers } from 'react-icons/fi'

export default function Education() {
  const education = [
    {
      type: 'Degree',
      icon: <FiBookOpen />,
      title: 'B.Sc. in Software Engineering',
      institution: 'Shahjalal University of Science and Technology (SUST)',
      period: 'March 2022 — Present',
      desc: 'Currently in final year. Focused on AI/ML research and software engineering principles. CGPA: 3.25/4.00 (Through 6th semester).'
    },
    {
      type: 'Achievement',
      icon: <FiAward />,
      title: 'AIIM App Funding',
      institution: 'University Innovation Hub Project, SUST',
      period: '2023',
      desc: 'Secured funding for innovative application development after presenting a structured business idea.'
    },
    {
      type: 'Volunteering',
      icon: <FiUsers />,
      title: 'Volunteer, Technovent-2022',
      institution: 'National Tech Competition, SUST',
      period: '2022',
      desc: 'Contributed to organizing and managing one of the largest national technology competitions in the country.'
    }
  ]

  return (
    <section id="education" className="edu-section">
      <div className="container">
        <p className="mono" style={{ color: 'var(--accent)', marginBottom: '1rem' }} data-aos="fade-up">05. Foundation</p>
        <h2 className="section-title" data-aos="fade-up">Academic & <span>Achievements</span></h2>

        <div className="edu-grid">
          {education.map((item, idx) => (
            <div key={idx} className="edu-card" data-aos="fade-up" data-aos-delay={idx * 100}>
              <div className="edu-header">
                <div className="edu-icon-box">{item.icon}</div>
                <div className="mono" style={{ color: 'var(--accent)', fontSize: '0.7rem' }}>{item.type}</div>
              </div>
              <h3 className="edu-title">{item.title}</h3>
              <p className="edu-inst mono">{item.institution}</p>
              <p className="edu-period mono">{item.period}</p>
              <p className="edu-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .edu-section {
          background: var(--ink);
          border-top: 1px solid var(--border-muted);
        }

        .edu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2rem;
        }

        .edu-card {
          padding: 2.5rem;
          background: rgba(245, 240, 232, 0.02);
          border: 1px solid var(--border-muted);
          transition: var(--transition);
        }

        .edu-card:hover {
          border-color: var(--accent);
          background: rgba(245, 240, 232, 0.03);
          transform: translateY(-5px);
        }

        .edu-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .edu-icon-box {
          font-size: 1.5rem;
          color: var(--accent);
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(230, 57, 70, 0.1);
        }

        .edu-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.75rem;
          color: var(--paper);
          margin-bottom: 0.5rem;
          line-height: 1.1;
        }

        .edu-inst {
          color: var(--paper);
          font-size: 0.85rem;
          margin-bottom: 0.25rem;
        }

        .edu-period {
          color: var(--muted);
          font-size: 0.7rem;
          margin-bottom: 1.5rem;
        }

        .edu-desc {
          color: var(--muted);
          font-size: 0.95rem;
          line-height: 1.6;
        }
      `}</style>
    </section>
  )
}
