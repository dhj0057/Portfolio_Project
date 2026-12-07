import { useEffect, useState } from 'react';
import LogicStructure from './LogicStructure';
import ProjectsPage from './ProjectsPage';

const headline = ['ZERO SENTIMENT', '// ABSOLUTE LOGIC'];
const skills = [
  { title: 'AI & Data', items: [
    ['Gemini · 구조화 출력', 'Festival One Shot의 응답 형식 검증과 답변별 원문 근거'],
    ['Python · 시계열 분석', '도서관 입장 기록 분석과 가스 센서 시계열 예측'],
  ] },
  { title: 'Backend & Deployment', items: [
    ['FastMCP · REST API', '업무일지 MCP 서버의 사용자별 인증 분리와 원격 등록 검증'],
    ['SQL · MariaDB', '관계형 데이터 모델링과 정규화 실습'],
  ] },
  { title: 'Web & Interaction', items: [
    ['React · CSS 3D', '이 포트폴리오의 터치·키보드 조작이 가능한 3D 큐브'],
    ['Next.js · TypeScript', 'HaruFit 대화형 화면과 Vercel 배포'],
  ] },
];

function Hero({ animate }) {
  const fullLength = headline[0].length + headline[1].length;
  const [visible, setVisible] = useState(animate ? 0 : fullLength);

  useEffect(() => {
    if (!animate || visible >= fullLength) return;
    const timer = window.setTimeout(() => setVisible(visible + 1), 24);
    return () => window.clearTimeout(timer);
  }, [animate, fullLength, visible]);

  return (
    <section id="about" className="hero" aria-labelledby="typed-headline">
      <div className="hero-content">
        <p className="hero-identity"><strong>도형준</strong><span>AI 서비스 · 백엔드 개발</span></p>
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
        <p className="subtitle">답변의 근거와 현장의 사용 흐름을 확인할 수 있는 서비스를 만듭니다.</p>
        <div className="hero-actions">
          <a className="portfolio-action primary-action" href="#work">대표 프로젝트 보기 <span aria-hidden="true">↓</span></a>
          <a className="portfolio-action" href="#contact">연락하기</a>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="approach" aria-label="My Approach">
      <div className="container split">
        <div className="left-side reveal">
          <h2 className="label mono">MY APPROACH</h2>
          <LogicStructure />
        </div>
        <div className="right-side reveal">
          <span className="label mono">HOW I WORK</span>
          <h3 className="approach-title">어디서 막히는지부터 봅니다.</h3>
          <p className="description">도서관 방문 안내를 만들 때 사서와 안내 방식을 협의했습니다. 방문 전에 비교할 수 있도록 날짜와 시간대별 입장 패턴을 보여주고, 현장에서 함께 사용 흐름을 확인했습니다.</p>
          <p className="description">AI 서비스에서도 사용자가 판단을 이어갈 수 있게 설계합니다. 축제 안내 앱은 답변에 원문을 붙이고, 업무일지 서버는 초안을 검토하고 승인한 뒤에 등록합니다.</p>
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
          {skills.map(({ title, items }, index) => (
            <article className="skill-col reveal" key={title}>
              <div className="skill-header">
                <span className="num mono">0{index + 1}.</span>
                <h3>{title}</h3>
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
            <h3 className="card-name">DO HYEONG JUN</h3>
            <div className="card-links mono">
              {email && <p><strong>EMAIL</strong> <a href={'mailto:' + email}>{email}</a></p>}
              <p>한국폴리텍대학 인공지능소프트웨어과</p>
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
      <ProjectsPage featured />
      <Approach />
      <Skills />
      <Contact />
    </>
  );
}
