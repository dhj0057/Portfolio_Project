import { useEffect, useLayoutEffect, useState } from 'react';
import AboutPage from './AboutPage';
import ProjectsPage from './ProjectsPage';

const navigation = [
  { id: 'about', hash: '#/', label: 'About' },
  { id: 'skills', hash: '#/skills', label: 'Skills' },
  { id: 'projects', hash: '#/projects', label: 'Projects' },
  { id: 'contact', hash: '#/contact', label: 'Contact' },
];

const sectionIds = ['about', 'approach', 'skills', 'projects', 'contact'];
const bootLines = [
  '> INITIALIZING IDENTITY SYSTEM ...',
  '> MOUNT /dev/logic ............. [ OK ]',
  '> LOAD modules: dhj.core ....... [ OK ]',
  '> AUTH: DO HYEONG JUN .......... [ OK ]',
  '> SYSTEM ONLINE_',
];

function readRoute() {
  const id = window.location.hash.replace(/^#\/?/, '');
  return sectionIds.includes(id) ? id : 'about';
}

function initialTheme() {
  try {
    return (localStorage.getItem('logic-portfolio-theme') ?? localStorage.getItem('dhj-theme')) === 'light';
  } catch {
    return false;
  }
}

function wantsMotion() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function Header({ active, scrolled, light, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <header className={scrolled ? 'scrolled' : undefined}>
      <a href="#/" className="logo" onClick={() => setMenuOpen(false)}>DO_HYEONG_JUN</a>
      <nav id="primary-nav" aria-label="주 메뉴" className={menuOpen ? 'open' : undefined}>
        <ul>
          {navigation.map(({ id, hash, label }) => (
            <li key={id}>
              <a href={hash} className={id === active ? 'nav-link active' : 'nav-link'}
                aria-current={id === active ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="header-controls">
        <button type="button" className="ctrl-btn mono" aria-label="밝은 테마" aria-pressed={light} onClick={toggleTheme}>
          <span className="ctrl-icon" aria-hidden="true">{light ? '◑' : '◐'}</span><span className="mono">{light ? 'LIGHT' : 'DARK'}</span>
        </button>
        <button type="button" className={'ctrl-btn nav-toggle' + (menuOpen ? ' open' : '')} aria-label="메뉴"
          aria-controls="primary-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}

function Boot() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 820);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div id="boot" className={done ? 'done' : undefined} aria-hidden="true">
      <div className="boot-inner mono">
        {bootLines.map((line, index) => (
          <span className={'boot-line mono' + (index === bootLines.length - 1 ? ' boot-final' : '')}
            style={{ animationDelay: index * 128 + 'ms' }} key={line}>{line}</span>
        ))}
      </div>
    </div>
  );
}

function Hud({ percent, section }) {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <aside id="hud" className="mono visible" data-section={section} aria-hidden="true">
      <span className="hud-row"><i className="mono">STATUS</i><b className="hud-online mono">● ONLINE</b></span>
      <span className="hud-row"><i className="mono">TIME</i><b className="mono">{time.toLocaleTimeString('en-GB')}</b></span>
      <span className="hud-row"><i className="mono">SCROLL</i><b className="mono">{String(percent).padStart(3, '0')}%</b></span>
      <span className="hud-row"><i className="mono">SECTION</i><b className="mono">{section.toUpperCase()}</b></span>
    </aside>
  );
}

function useScrollState(projectsPage) {
  const [scroll, setScroll] = useState({ percent: 0, scrolled: false, backToTop: false, section: 'about' });

  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')];
    let frame;
    function update() {
      frame = undefined;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const percent = height > 0 ? Math.round(Math.min(Math.max(window.scrollY / height, 0), 1) * 100) : 0;
      const section = sections.findLast((item) => item.getBoundingClientRect().top <= window.innerHeight * 0.35)?.id
        ?? sections[0].id;
      const scrolled = window.scrollY > 40;
      const backToTop = window.scrollY > 500;
      setScroll((current) => current.percent === percent && current.scrolled === scrolled
        && current.backToTop === backToTop && current.section === section
        ? current : { percent, scrolled, backToTop, section });
    }
    function schedule() {
      if (frame === undefined) frame = window.requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.querySelector('main'));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [projectsPage]);

  return scroll;
}

function useReveal(projectsPage) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!wantsMotion() || !window.IntersectionObserver) {
      elements.forEach((element) => element.classList.add('in'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add('in');
        observer.unobserve(target);
      });
    });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [projectsPage]);
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [light, setLight] = useState(initialTheme);
  const [intro] = useState(() => !window.location.hash && wantsMotion());
  const projectsPage = route === 'projects';
  const scroll = useScrollState(projectsPage);
  useReveal(projectsPage);

  useEffect(() => {
    const followHash = () => setRoute(readRoute());
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, []);

  useLayoutEffect(() => {
    document.title = (projectsPage ? 'Selected Projects' : 'DO HYEONG JUN') + ' | 0/1 LOGIC';
    if (projectsPage || route === 'about') window.scrollTo({ top: 0, behavior: 'instant' });
    else document.getElementById(route)?.scrollIntoView({ behavior: 'instant' });
  }, [projectsPage, route]);

  useLayoutEffect(() => {
    document.body.classList.toggle('light', light);
    try {
      localStorage.setItem('logic-portfolio-theme', light ? 'light' : 'dark');
    } catch {
      // Theme toggling still works when storage is unavailable.
    }
  }, [light]);

  return (
    <>
      {intro && <Boot />}
      <div id="scroll-progress" aria-hidden="true" style={{ width: scroll.percent + '%' }} />
      <Header active={scroll.section === 'approach' ? 'about' : scroll.section} scrolled={scroll.scrolled}
        light={light} toggleTheme={() => setLight((current) => !current)} />
      <main>{projectsPage ? <ProjectsPage /> : <AboutPage animate={intro && route === 'about'} />}</main>
      <Hud percent={scroll.percent} section={scroll.section} />
      <button type="button" id="back-to-top" className={'mono' + (scroll.backToTop ? ' visible' : '')}
        aria-label="맨 위로" tabIndex={scroll.backToTop ? 0 : -1} onClick={() => window.scrollTo({ top: 0 })}>↑ TOP</button>
    </>
  );
}
