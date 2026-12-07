# 0/1 LOGIC · 개발 포트폴리오

도형준의 개발 프로젝트와 학습을 정리한 포트폴리오입니다. About과 Selected Projects를 React 함수형 컴포넌트로 구현했습니다.

## 실행

```bash
npm ci
npm start
```

| 주소 | 화면 |
| --- | --- |
| `http://localhost:3000/#/` | About. 소개, 3D 큐브, 기술 목록과 연락처 |
| `http://localhost:3000/#/projects` | Selected Projects. 카테고리 필터, 프로젝트 상세 모달 및 원본 링크 |

`npm run build`는 정적 배포용 `build/`를 만든다. 해시를 이용해 두 화면을 전환하므로 정적 서버에서도 Projects 주소로 바로 접근하거나 새로고침할 수 있다.

## 학기별 작업

- **1학년 1학기** — HTML·CSS로 개발자 소개, 기술 목록, 프로젝트 카드와 3D 큐브를 구성했다.
- **1학년 2학기** — JavaScript로 화면 동작을 확장하는 단계다. 이번 과제에서는 기존 JavaScript·jQuery 버전의 필터, 상세 보기와 테마 전환을 React에 옮겨 두 대표 화면으로 나눴다.
- **2학년 1학기** — React 구조를 바탕으로 후속 프로젝트와 학습 기록을 확장할 계획이다.

프로젝트 제목, 분류와 링크는 `src/projects.js`에서 관리한다. `ProjectsPage`는 선택한 분류를 상태로 관리하고, 조건에 맞는 데이터를 `ProjectCard`에 전달한다.

## UI 구현

- `App.jsx`는 상단 메뉴와 현재 화면, 라이트·다크 테마를 관리한다. CSS의 `position: sticky`로 메뉴를 스크롤 중에도 표시하고, 테마 선택은 `localStorage`에 저장한다.
- `AboutPage.jsx`에는 자기소개, 3D 큐브, 기술 목록과 연락처가 있다. `Skills`와 `Contact` 메뉴는 About의 해당 섹션으로 연결된다.
- `ProjectsPage.jsx`는 `useState`로 선택한 분류와 상세 프로젝트를 관리한다. `filter`로 카드 목록을 좁히고, `map`과 `props`로 카드 컴포넌트를 반복 렌더링한다. 상세 화면은 브라우저의 `<dialog>`를 사용한다.

## 배포

Vercel은 `vercel.json`의 설정으로 `build/`를 배포합니다. GitHub Pages는 저장소 루트의 빌드된 `index.html`과 `static/`을 사용합니다. 소스를 변경한 경우 `npm run build` 후 루트의 Pages 파일도 갱신합니다.
