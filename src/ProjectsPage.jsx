import { useLayoutEffect, useRef, useState } from 'react';
import { categories, featuredProjectIds, projects } from './projects';

const featuredProjects = featuredProjectIds.map((id) => projects.find((project) => project.id === id));

function ProjectLinks({ project }) {
  return (
    <>
      {project.demo && <a className="project-btn mono" href={project.demo} target="_blank" rel="noreferrer">LIVE DEMO</a>}
      {project.source && <a className="project-btn mono" href={project.source} target="_blank" rel="noreferrer">SOURCE</a>}
    </>
  );
}

function ProjectCard({ project, number, visible, onDetails }) {
  return (
    <article className={'project-card reveal' + (visible ? '' : ' is-hidden')}>
      <span className="card-tag mono">{project.tag}</span>
      <span className="num mono">{String(number).padStart(2, '0')}.</span>
      <h3>{project.title}</h3>
      <p className="label mono">{project.stack}</p>
      <p className="card-desc">{project.summary}</p>
      {(project.role || project.outcome) && (
        <div className="project-proof">
          {project.role && <p className="project-role">{project.role}</p>}
          {project.outcome && <p className="project-outcome">{project.outcome}</p>}
        </div>
      )}
      <div className="project-links">
        <button type="button" className="text-btn mono" aria-haspopup="dialog"
          aria-label={project.title + ' 상세 보기'} onClick={() => onDetails(project)}>VIEW DETAILS →</button>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);

  useLayoutEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog ref={dialog} className="modal-box" aria-labelledby="modal-title" onClose={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { top, left, bottom, right } = event.currentTarget.getBoundingClientRect();
        if (event.clientY < top || event.clientY > bottom || event.clientX < left || event.clientX > right) {
          event.currentTarget.close();
        }
      }}>
      <button className="modal-close mono" type="button" aria-label="닫기" onClick={() => dialog.current.close()}>[ ESC ] ✕</button>
      <span className="modal-tag mono">{project.tag}</span>
      <h2 id="modal-title">{project.title}</h2>
      <p className="label mono">{project.stack}</p>
      {project.role && <p className="modal-role">{project.role}</p>}
      {project.problem ? (
        <div className="case-details">
          <div><h3>문제</h3><p>{project.problem}</p></div>
          <div><h3>접근 방식</h3><p>{project.details}</p></div>
          <div><h3>결과</h3><p>{project.outcome}</p></div>
        </div>
      ) : <p className="modal-desc">{project.details}</p>}
      {!project.problem && project.outcome && <p className="modal-role">{project.outcome}</p>}
      {(project.demo || project.source) && <div className="modal-links"><ProjectLinks project={project} /></div>}
    </dialog>
  );
}

export default function ProjectsPage({ featured = false }) {
  const [category, setCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const Heading = featured ? 'h2' : 'h1';
  const inventory = featured ? featuredProjects : projects;
  const matchesCategory = (project) => category === 'All' || project.category === category.toLowerCase();

  return (
    <section id={featured ? 'work' : 'projects'} className="details" aria-labelledby="projects-title">
      <div className="container">
        <div className="work-heading reveal">
          <Heading id="projects-title" className="section-title">{featured ? 'FEATURED WORK' : 'SELECTED PROJECTS'}</Heading>
          {featured && <a href="#/projects" className="portfolio-action">전체 프로젝트 보기 <span aria-hidden="true">↗</span></a>}
        </div>
        <hr className="divider" />
        {!featured && (
          <div className="projects-tools reveal">
            <div className="filter-bar" role="group" aria-label="프로젝트 분류">
              {categories.map((item) => (
                <button className={'filter-btn mono' + (category === item ? ' is-active' : '')} type="button"
                  key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item.toUpperCase()}</button>
              ))}
            </div>
            <p className="project-count" role="status">{inventory.filter(matchesCategory).length}개 프로젝트</p>
          </div>
        )}
        <div className={'project-grid' + (featured ? ' featured-grid' : '')}>
          {inventory.map((project, index) => (
            <ProjectCard key={project.id} project={project} number={index + 1} onDetails={setSelectedProject}
              visible={matchesCategory(project)} />
          ))}
        </div>
      </div>
      {selectedProject && <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
