import { useLayoutEffect, useRef, useState } from 'react';
import { categories, projects } from './projects';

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
      {(project.demo || project.source) && <div className="project-links"><ProjectLinks project={project} /></div>}
      <button type="button" className="text-btn mono" aria-haspopup="dialog"
        aria-label={project.title + ' 상세 보기'} onClick={() => onDetails(project)}>VIEW DETAILS →</button>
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
      <p className="modal-desc">{project.details}</p>
      {(project.demo || project.source) && <div className="modal-links"><ProjectLinks project={project} /></div>}
    </dialog>
  );
}

export default function ProjectsPage({ embedded = false }) {
  const [category, setCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const Heading = embedded ? 'h2' : 'h1';

  return (
    <section id="projects" className="details" aria-labelledby="projects-title">
      <div className="container">
        <Heading id="projects-title" className="section-title reveal">SELECTED PROJECTS</Heading>
        <p className="label mono reveal">Architecture &amp; Implementation</p>
        <hr className="divider" />
        <div className="filter-bar reveal" role="group" aria-label="프로젝트 분류">
          {categories.map((item) => (
            <button className={'filter-btn mono' + (category === item ? ' is-active' : '')} type="button"
              key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item.toUpperCase()}</button>
          ))}
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} number={index + 1} onDetails={setSelectedProject}
              visible={category === 'All' || project.category === category.toLowerCase()} />
          ))}
        </div>
      </div>
      {selectedProject && <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
