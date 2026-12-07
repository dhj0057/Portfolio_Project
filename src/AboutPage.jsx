import { useEffect, useState } from 'react';
import ProjectsPage from './ProjectsPage';
import { projects } from './projects';

const faces = ['front', 'back', 'left', 'right', 'top', 'bottom'];
const headline = ['ZERO SENTIMENT', '// ABSOLUTE LOGIC'];
const skills = [
  { title: 'Software Development', level: 85, items: [
    ['Languages', 'Python, C#, C, Java, JavaScript, TypeScript'],
    ['Algorithms', 'Data Structures, Logic Implementation via C#'],
    ['Version Control', 'Git, GitHub (Branching & Collaboration)'],
  ] },
  { title: 'AI & Data Intelligence', level: 78, items: [
    ['Computer Vision', 'OpenCV · NumPy · RealSense D405 RGB-D 촬영 및 정합 확인'],
    ['Generative AI', 'Gemini API · 구조화 출력 검증 · FastMCP'],
    ['Database', 'Relational DB Design, SQL (DDL/DML) Queries'],
  ] },
  { title: 'Web & Infrastructure', level: 72, items: [
    ['Frontend', 'HTML5, CSS3, JavaScript (ES6+), React, Next.js, TypeScript'],
    ['System', 'Linux Environment, Shell Commands, PuTTY, Vercel Deployment'],
    ['Certification', 'Candidate for Linux Master 2nd Class'],
  ] },
];

function Hero({ animate }) {
  const fullLength = headline[0].length + headline[1].length;
  const [visible, setVisible] = useState(animate ? 0 : fullLength);

  useEffect(() => {
    if (!animate || visible >= fullLength) return;
    const timer = window.setTimeout(() => setVisible(visible + 1), 33);
    return () => window.clearTimeout(timer);
  }, [animate, fullLength, visible]);

  return (
    <section id="about" className="hero" aria-labelledby="typed-headline">
      <div className="hero-content">
        <span className="label hero-eyebrow mono">// IDENTITY_SYSTEM v1.0</span>
        <h1 id="typed-headline" aria-label="Zero Sentiment, Absolute Logic">
          {visible >= fullLength || !animate ? (
            <>{headline[0]}<br />{headline[1]}<span className="caret" aria-hidden="true">_</span></>
          ) : (
            <>
              <span className="headline-layout" aria-hidden="true">{headline[0]}<br />{headline[1]}<span className="caret">_</span></span>
              <span className="headline-typed" aria-hidden="true">
                {headline[0].slice(0, visible)}
                {visible <= headline[0].length && <span className="caret">_</span>}
                <br />
                {headline[1].slice(0, Math.max(0, visible - headline[0].length))}
                {visible > headline[0].length && <span className="caret">_</span>}
              </span>
            </>
          )}
        </h1>
        <p className="subtitle">Turning ideas into practical services through logic, code, and continuous learning.</p>
        <div className="hero-meta mono">
          <span className="hero-stat"><b>6</b><i>LANGUAGES</i></span>
          <span className="hero-stat"><b>{projects.length}</b><i>PROJECTS</i></span>
          <span className="hero-stat"><b>1ST</b><i>YEAR</i></span>
        </div>
      </div>
      <a href="#approach" className="scroll-cue mono">SCROLL ↓</a>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="approach" aria-label="My Approach">
      <div className="container split">
        <div className="left-side reveal">
          <span className="label mono">↓ MY APPROACH</span>
          <div className="logic-cube-model" aria-hidden="true">
            {['inner', 'outer'].map((layer) => (
              <div className={'cube ' + layer + '-cube'} key={layer}>
                {faces.map((face) => <div className={'face ' + face} key={face} />)}
              </div>
            ))}
            {faces.map((face, index) => <div className={'node node-' + (index + 1)} key={face} />)}
          </div>
        </div>
        <div className="right-side reveal">
          <span className="label mono">WHAT I DO</span>
          <p className="description">도서관 사서에게 방문 안내 서비스를 제안하고, 팀과 함께 현장에서 사용법을 시연했습니다. 소프트웨어를 쓸 사람이 어떤 결정을 내려야 하는지부터 살피며 개발합니다.</p>
          <p className="description">축제 안내문을 읽는 AI 웹 앱에서는 답변의 근거를 확인할 수 있게 했고, 업무일지 MCP 서버에서는 여러 사용자의 초안이 섞이지 않도록 설계했습니다. AI 서비스와 백엔드 개발을 중심으로 경험을 쌓고 있습니다.</p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="details panel-invert" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title" className="section-title reveal">TECHNICAL INVENTORY</h2>
        <hr className="divider" />
        <div className="skills-dashboard-grid">
          {skills.map(({ title, level, items }, index) => (
            <article className="skill-col reveal" key={title}>
              <div className="skill-header">
                <span className="num mono">0{index + 1}.</span>
                <h3>{title}</h3>
                <div className="skill-meter" aria-label={'자기평가 ' + level + '%'}>
                  <div className="skill-status-bar"><div className="fill" style={{ '--skill-level': level + '%' }} /></div>
                  <span className="skill-pct mono">{level}%</span>
                </div>
              </div>
              <div className="skill-body">
                {items.map(([label, value]) => (
                  <div className="skill-item-group" key={label}><span className="skill-label mono">{label}</span><p>{value}</p></div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const email = process.env.REACT_APP_CONTACT_EMAIL;

  return (
    <section id="contact" className="details contact-section" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title" className="section-title reveal">CONTACT</h2>
        <hr className="divider" />
        <div className="contact-card reveal">
          <div className="card-info">
            <span className="card-label mono">// DEVELOPER</span>
            <h3 className="card-name">DO HYEONG JUN</h3>
            <div className="card-links mono">
              {email && <p><strong>EMAIL</strong> <a href={'mailto:' + email}>{email}</a></p>}
              <p><strong>BASE</strong> Korea Polytechnics</p>
            </div>
          </div>
          <div className="card-action">
            <a href="https://github.com/dhj0057" target="_blank" rel="noreferrer" className="github-btn mono">VIEW GITHUB ↗</a>
          </div>
        </div>
        <footer className="site-footer mono">
          <span>© 2026 DO HYEONG JUN</span><span>BUILT WITH HTML5 · CSS3 · REACT</span>
        </footer>
      </div>
    </section>
  );
}

export default function AboutPage({ animate }) {
  return (
    <>
      <Hero animate={animate} />
      <Approach />
      <Skills />
      <ProjectsPage embedded />
      <Contact />
    </>
  );
}
