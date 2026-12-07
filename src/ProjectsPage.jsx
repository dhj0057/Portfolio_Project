import { useEffect, useRef, useState } from 'react';
import { categories, projects } from './projects';

function ProjectLinks({ project }) {
  return (
    <>
      {project.demo && <a className="button mono" href={project.demo} target="_blank" rel="noreferrer">LIVE DEMO ↗</a>}
      {project.source && <a className="button mono" href={project.source} target="_blank" rel="noreferrer">SOURCE ↗</a>}
    </>
  );
}

function ProjectCard({ project, onDetails }) {
  return (
    <article className="project-card">
      <p className="label mono">{project.tag}</p>
      <h2>{project.title}</h2>
      <p className="stack mono">{project.stack}</p>
      <p className="project-summary">{project.summary}</p>
      <div className="project-actions">
        <button type="button" className="button primary mono" aria-haspopup="dialog"
          aria-label={project.title + ' 상세 보기'} onClick={() => onDetails(project)}>
          VIEW DETAILS →
        </button>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog ref={dialog} className="project-dialog" aria-labelledby="dialog-title"
      onClose={onClose} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      <div className="dialog-content">
        <button type="button" className="button dialog-close mono"
          onClick={() => dialog.current.close()}>닫기 <span aria-hidden="true">×</span></button>
        <p className="label mono">{project.tag}</p>
        <h2 id="dialog-title">{project.title}</h2>
        <p className="stack mono">{project.stack}</p>
        <p className="dialog-description">{project.details}</p>
        <div className="project-actions"><ProjectLinks project={project} /></div>
      </div>
    </dialog>
  );
}

export default function ProjectsPage() {
  const [category, setCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const visible = category === 'All' ? projects : projects.filter((project) => project.category === category.toLowerCase());

  return (
    <section className="projects-page container">
      <h1>SELECTED PROJECTS</h1>
      <p className="subtitle">프로젝트별 구현 내용, 사용 기술과 소스 링크를 정리했습니다.</p>
      <div className="project-toolbar">
        <div className="filters" role="group" aria-label="프로젝트 분류">
          {categories.map((item) => (
            <button type="button" className="button mono" key={item}
              aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        <p className="project-count mono" aria-live="polite">{visible.length}개 프로젝트</p>
      </div>
      <div className="project-grid">
        {visible.map((project) => <ProjectCard key={project.id} project={project} onDetails={setSelectedProject} />)}
      </div>
      {selectedProject && <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
