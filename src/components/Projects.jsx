import React, { useState, useEffect } from 'react';
import { ExternalLink, Info, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';

const getInitialVisibleCount = () => {
  if (typeof window === 'undefined') return 9;
  if (window.innerWidth < 768) return 3;   // 1 col × 3 rows
  if (window.innerWidth < 1148) return 6;  // 2 cols × 3 rows
  return 9;                                // 3 cols × 3 rows
};

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [initialCount, setInitialCount] = useState(getInitialVisibleCount);

  useEffect(() => {
    const handleResize = () => {
      setInitialCount(getInitialVisibleCount());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const categories = [
    { label: 'All Projects', value: 'all' },
    { label: 'AI Based', value: 'ai' },
    { label: 'E-Commerce', value: 'e-commerce' },
    { label: 'Corporate & Services', value: 'corporate' },
    { label: 'Institutional & EdTech', value: 'institutional' },
    { label: 'Food & Hospitality', value: 'food' },
    { label: 'Design & Tech', value: 'design' }
  ];

  const filteredProjects = projects.filter((proj) => {
    if (filter === 'all') return true;
    if (filter === 'ai') {
      return proj.category.toLowerCase().startsWith('ai') || proj.id.includes('ai-interview') || proj.id.includes('chatcv') || proj.id.includes('ambition');
    }
    if (filter === 'e-commerce') {
      return proj.category.toLowerCase().includes('e-commerce') || proj.id.includes('salmara') || proj.id.includes('amila');
    }
    if (filter === 'corporate') {
      return proj.category.toLowerCase().includes('corporate') || proj.category.toLowerCase().includes('saas') || proj.category.toLowerCase().includes('fintech') || proj.id.includes('chillmaster') || proj.id.includes('kalangara') || proj.id.includes('mindbees') || proj.id.includes('wpcaps') || proj.id.includes('phoenix') || proj.id.includes('zyvest');
    }
    if (filter === 'institutional') {
      return proj.category.toLowerCase().includes('institutional') || proj.category.toLowerCase().includes('edtech') || proj.id.includes('holycross') || proj.id.includes('trade') || proj.id.includes('scaleup') || proj.id.includes('form-and-field');
    }
    if (filter === 'food') {
      return proj.category.toLowerCase().includes('food') || proj.category.toLowerCase().includes('travel') || proj.id.includes('choco') || proj.id.includes('day-off');
    }
    if (filter === 'design') {
      return proj.category.toLowerCase().includes('architecture') || proj.category.toLowerCase().includes('security') || proj.category.toLowerCase().includes('media') || proj.id.includes('ar-architects') || proj.id.includes('security') || proj.id.includes('true-news');
    }
    return true;
  });

  const hasMoreProjects = filteredProjects.length > initialCount;
  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, initialCount);

  const handleFilterChange = (value) => {
    setFilter(value);
    setShowAll(false);
  };

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="header-split fade-up">
          <div>
            <SectionHeader 
              title="Featured Projects" 
              subtitle="AI-powered platforms, live commercial web applications, e-commerce storefronts, and SaaS platforms built with modern full-stack technologies."
              alignment="left"
              tag="Selected Work"
              Icon={Sparkles}
            />
          </div>

          <div className="filter-controls" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat.value}
                type="button"
                className={`filter-btn ${filter === cat.value ? 'active' : ''}`}
                onClick={() => handleFilterChange(cat.value)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card fade-up">
              <div className="project-img-wrap" onClick={() => setSelectedProject(project)} style={{ cursor: 'pointer' }}>
                {project.image ? (
                  <img src={project.image} alt={project.title} className="project-img" loading="lazy" />
                ) : (
                  <div className="project-img" style={{ background: 'var(--bg-glass)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Sparkles size={40} color="var(--accent-primary)" opacity={0.3} />
                  </div>
                )}
                <div className="project-overlay">
                  <button className="btn btn-sage" onClick={() => setSelectedProject(project)}>View Details</button>
                </div>
              </div>

              <div className="project-body">
                <div style={{ color: 'var(--accent-primary)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                  {project.category}
                </div>
                <h3 className="project-heading" onClick={() => setSelectedProject(project)} style={{ cursor: 'pointer' }}>
                  {project.title}
                </h3>
                <p className="project-desc">{project.shortDesc}</p>

                <div className="project-footer-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  {project.techStack.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                  <button
                    onClick={() => setSelectedProject(project)}
                    style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
                  >
                    <Info size={14} />
                    <span style={{ fontSize: '0.85rem' }}>Details</span>
                  </button>
                  
                  {project.liveUrl && project.liveUrl !== '#' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', fontSize: '0.85rem', fontWeight: '500' }}
                    >
                      <span>Visit Live</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {hasMoreProjects && (
          <div className="projects-view-more-wrap fade-up">
            <button
              type="button"
              className="btn btn-sage projects-view-more-btn"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? (
                <>
                  <span>Show Less</span>
                  <ChevronUp size={18} />
                </>
              ) : (
                <>
                  <span>View More Projects ({filteredProjects.length - visibleProjects.length})</span>
                  <ChevronDown size={18} />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
