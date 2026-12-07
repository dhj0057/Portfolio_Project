import { useEffect, useState } from 'react';
import AboutPage from './AboutPage';
import ProjectsPage from './ProjectsPage';

const navigation = [
  { hash: '#/', label: 'About' },
  { hash: '#/skills', label: 'Skills', section: 'skills' },
  { hash: '#/projects', label: 'Projects' },
  { hash: '#/contact', label: 'Contact', section: 'contact' },
];

const legacyRoutes = {
  '#about': navigation[0],
  '#skills': navigation[1],
  '#projects': navigation[2],
  '#contact': navigation[3],
  '#approach': { ...navigation[0], section: 'approach' },
};

function readRoute() {
  const { hash } = window.location;
  return navigation.find((item) => item.hash === hash) ?? legacyRoutes[hash] ?? navigation[0];
}

function initialTheme() {
  try {
    const saved = localStorage.getItem('logic-portfolio-theme') ?? localStorage.getItem('dhj-theme');
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function Header({ activeRoute, theme, onThemeChange }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="logo" href="#/" onClick={() => setMenuOpen(false)}>DO_HYEONG_JUN</a>
      <nav id="primary-nav" aria-label="주 메뉴" className={menuOpen ? 'nav-open' : ''}>
        <ul>
          {navigation.map(({ hash, label }) => (
            <li key={hash}>
              <a href={hash} aria-current={activeRoute === hash ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="header-controls">
        <button type="button" className="control mono" onClick={onThemeChange}
          aria-label="밝은 테마" aria-pressed={theme === 'light'}>
          <span aria-hidden="true">◐ </span>{theme === 'light' ? 'LIGHT' : 'DARK'}
        </button>
        <button type="button" className="control menu-toggle mono"
          aria-controls="primary-nav" aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}>
          메뉴
        </button>
      </div>
    </header>
  );
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [theme, setTheme] = useState(initialTheme);
  const projectsPage = route.hash === '#/projects';

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = (projectsPage ? 'Selected Projects' : 'About') + ' | 0/1 LOGIC';
    if (route.section) {
      document.getElementById(route.section)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [projectsPage, route]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('logic-portfolio-theme', theme);
    } catch {
      // 테마 저장이 제한된 환경에서도 현재 페이지의 전환은 지원한다.
    }
  }, [theme]);

  return (
    <>
      <Header key={route.hash} activeRoute={route.hash} theme={theme}
        onThemeChange={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />
      <main>{projectsPage ? <ProjectsPage /> : <AboutPage />}</main>
      <footer className="site-footer container mono">
        <span>© DO HYEONG JUN</span>
        <a href="https://github.com/dhj0057/Portfolio_Project" target="_blank" rel="noreferrer">
          PORTFOLIO REPOSITORY ↗
        </a>
      </footer>
    </>
  );
}

