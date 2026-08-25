import { FiLayout, FiDatabase, FiType, FiAward } from 'react-icons/fi'

const skillCategories = [
  {
    title: 'Languages',
    icon: <FiType />,
    skills: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'SQL']
  },
  {
    title: 'Frameworks & Technologies',
    icon: <FiLayout />,
    skills: ['React', 'Vue.js 3', 'Node.js', 'Express.js', 'FastAPI', 'Tailwind', 'Vite']
  },
  {
    title: 'Libraries',
    icon: <FiAward />,
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Socket.IO', 'WebSocket', 'Selenium', 'TensorFlow', 'Streamlit', 'TipTap', 'Pinia', 'Vue Router']
  },
  {
    title: 'Data & Tools',
    icon: <FiDatabase />,
    skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'GitHub', 'VS Code', 'Postman', 'SendGrid', 'Docker', 'Gen-AI API', 'Cloudinary']
  }
]

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
          <div>
            <p className="mono" style={{ color: 'var(--accent)', marginBottom: '1rem' }} data-aos="fade-up">02. Stack & Skills</p>
            <h2 className="section-title" data-aos="fade-up" style={{ marginBottom: 0 }}>Technical <span>Proficiency</span></h2>
          </div>
          <div data-aos="fade-up" style={{ padding: '1.5rem', background: 'rgba(230, 57, 70, 0.05)', borderLeft: '3px solid var(--accent)' }}>
            <div className="mono" style={{ color: 'var(--paper)', fontSize: '1.5rem' }}>400+</div>
            <div className="mono" style={{ color: 'var(--muted)', fontSize: '0.65rem' }}>Problems Solved</div>
          </div>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="skill-category-card" data-aos="fade-up" data-aos-delay={idx * 100}>
              <div className="cat-header">
                <div className="cat-icon">{cat.icon}</div>
                <h3 className="cat-title">{cat.title}</h3>
              </div>
              <div className="skills-list">
                {cat.skills.map((skill) => (
                  <span key={skill} className="pill">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-section {
          background: var(--ink);
          border-top: 1px solid var(--border-muted);
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .skill-category-card {
          padding: 2.5rem;
          background: rgba(245, 240, 232, 0.02);
          border: 1px solid var(--border-muted);
          transition: var(--transition);
        }

        .skill-category-card:hover {
          border-color: var(--accent);
          background: rgba(245, 240, 232, 0.03);
        }

        .cat-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-muted);
        }

        .cat-icon {
          color: var(--accent);
          font-size: 1.5rem;
        }

        .cat-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.75rem;
          color: var(--paper);
          letter-spacing: 0.05em;
        }

        .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
        }
      `}</style>
    </section>
  )
}
