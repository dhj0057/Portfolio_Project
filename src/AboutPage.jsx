import { projects } from './projects';

const contactEmail = process.env.REACT_APP_CONTACT_EMAIL;

const faces = ['front', 'back', 'left', 'right', 'top', 'bottom'];
const skills = [
  { title: 'Software Development', items: [
    ['Languages', 'Python, C#, C, Java, JavaScript, TypeScript'],
    ['Algorithms', '자료구조, C#으로 로직 구현'],
    ['Version Control', 'Git, GitHub 브랜치와 협업'],
  ] },
  { title: 'AI & Data Intelligence', items: [
    ['Computer Vision', 'OpenCV · NumPy · RealSense D405 RGB-D 촬영 및 정합 확인'],
    ['Generative AI', 'Gemini API · 구조화 출력 검증 · FastMCP'],
    ['Database', '관계형 DB 설계, SQL(DDL/DML)'],
  ] },
  { title: 'Web & Infrastructure', items: [
    ['Frontend', 'HTML, CSS, JavaScript, React, Next.js, TypeScript'],
    ['System', 'Linux, Shell, PuTTY, Vercel'],
  ] },
];

function LogicCube() {
  return (
    <div className="cube-stage" aria-hidden="true">
      {['outer', 'inner'].map((layer) => (
        <div className={'cube cube-' + layer} key={layer}>
          {faces.map((face) => <span className={'face face-' + face} key={face} />)}
        </div>
      ))}
    </div>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="inverted section-space">
      <div className="container">
        <h2 className="section-title">TECHNICAL INVENTORY</h2>
        <div className="skills-grid">
          {skills.map(({ title, items }) => (
            <article className="skill-group" key={title}>
              <h3>{title}</h3>
              <dl>
                {items.map(([label, value]) => (
                  <div key={label}><dt className="mono">{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className="hero container" aria-labelledby="about-title">
        <div className="hero-copy">
          <p className="mono label">0/1 LOGIC · DO HYEONG JUN</p>
          <h1 id="about-title">Zero Sentiment<br />Absolute Logic<span className="hero-caret" aria-hidden="true">_</span></h1>
          <p className="subtitle">Turning ideas into practical services through logic, code, and continuous learning.</p>
          <a className="button primary mono" href="#/projects">PROJECTS {projects.length} →</a>
        </div>
        <LogicCube />
      </section>
      <section id="approach" className="approach section-space container">
        <h2 className="section-title">MY APPROACH</h2>
        <div>
          <p>도서관 사서에게 방문 안내 서비스를 제안하고, 팀과 함께 현장에서 사용법을 시연했습니다. 소프트웨어를 쓸 사람이 어떤 결정을 내려야 하는지부터 살피며 개발합니다.</p>
          <p>축제 안내문을 읽는 AI 웹 앱에서는 답변의 근거를 확인할 수 있게 했고, 업무일지 MCP 서버에서는 여러 사용자의 초안이 섞이지 않도록 설계했습니다.</p>
        </div>
      </section>
      <SkillsSection />
      <section id="contact" className="container section-space">
        <h2 className="section-title">CONTACT</h2>
        <div className="contact">
          <div>
            <strong>DO HYEONG JUN</strong>
            {contactEmail && <a href={'mailto:' + contactEmail}>{contactEmail}</a>}
          </div>
          <a className="button mono" href="https://github.com/dhj0057" target="_blank" rel="noreferrer">VIEW GITHUB ↗</a>
        </div>
      </section>
    </>
  );
}

