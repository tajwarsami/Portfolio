import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi'

const projects = [
  {
    title: 'Social Sphere',
    category: 'Full-Stack Social Media',
    desc: 'Interactive platform with real-time chat (WebSockets), stories, friend management, and interactive games. Integrated secure session management.',
    tech: ['React', 'Node.js', 'WebSocket', 'Supabase', 'SendGrid'],
    link: '#',
    github: 'https://github.com/tajwarsami/Social_Sphere.git'
  },
  {
    title: 'Image Classification',
    category: 'AI / Deep Learning',
    desc: 'Web-based image identification system using custom CNN architecture with TensorFlow. Served via FastAPI for real-time processing.',
    tech: ['CNN', 'TensorFlow', 'FastAPI', 'Streamlit', 'Docker'],
    link: '#',
    github: 'https://github.com/tajwarsami/Image-Classification-CNN.git'
  },
  {
    title: 'Job Portal',
    category: 'Application Platform',
    desc: 'Comprehensive system for job seekers and employers. Features resume uploads, job tracking, and automated status notifications.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: '#',
    github: 'https://github.com/tajwarsami/JobPortal.git'
  },
  {
    title: 'Network Chat App',
    category: 'Java Networking',
    desc: 'Real-time messaging application using Java Socket programming. Multi-threaded server logic handles concurrent client connections.',
    tech: ['Java', 'Socket Programming', 'Multi-threading'],
    link: '#',
    github: 'https://github.com/tajwarsami/Chat_Application-Java_Socket.git'
  },
  {
    title: 'Full-Stack ToDo',
    category: 'Task Management',
    desc: 'Productivity application with complete CRUD operations and persistent storage using MongoDB for efficient data retrieval.',
    tech: ['React', 'Node.js', 'MongoDB'],
    link: '#',
    github: 'https://github.com/tajwarsami/ToDoproject.git'
  }
]

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <p className="mono" style={{ color: 'var(--accent)', marginBottom: '1rem' }} data-aos="fade-up">04. Works</p>
        <h2 className="section-title" data-aos="fade-up">Featured <span>Projects</span></h2>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card" data-aos="fade-up" data-aos-delay={idx * 100}>
              <div className="project-header">
                <FiFolder className="folder-icon" />
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer" title="GitHub"><FiGithub /></a>
                  {project.link !== '#' && <a href={project.link} target="_blank" rel="noreferrer" title="Live Demo"><FiExternalLink /></a>}
                </div>
              </div>

              <div className="project-body">
                <p className="project-cat mono">{project.category}</p>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
              </div>

              <div className="project-footer">
                <div className="project-tech">
                  {project.tech.map(t => <span key={t} className="mono" style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '5rem' }} data-aos="fade-up">
          <a href="https://github.com/tajwarsami" target="_blank" rel="noreferrer" className="btn btn-ghost">
            Explore All Repositories
          </a>
        </div>
      </div>

      <style>{`
        .projects-section {
          background: var(--ink);
          border-top: 1px solid var(--border-muted);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2rem;
        }

        .project-card {
          padding: 2rem;
          background: rgba(245, 240, 232, 0.02);
          border: 1px solid var(--border-muted);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: var(--transition);
          min-height: 400px;
        }

        .project-card:hover {
          border-color: var(--accent);
          background: rgba(245, 240, 232, 0.03);
          transform: translateY(-10px);
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .folder-icon {
          font-size: 2.5rem;
          color: var(--accent);
        }

        .project-links {
          display: flex;
          gap: 1.25rem;
          font-size: 1.2rem;
        }

        .project-links a {
          color: var(--muted);
          transition: var(--transition);
        }

        .project-links a:hover {
          color: var(--paper);
        }

        .project-cat {
          color: var(--accent);
          font-size: 0.7rem;
          margin-bottom: 0.75rem;
        }

        .project-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2rem;
          color: var(--paper);
          margin-bottom: 1rem;
          line-height: 1.1;
        }

        .project-desc {
          color: var(--muted);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .project-footer {
          margin-top: 2rem;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-muted);
        }
      `}</style>
    </section>
  )
}
