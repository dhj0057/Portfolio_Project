export const categories = ['All', 'AI', 'Data', 'Web', 'Java'];
export const featuredProjectIds = ['festival-one-shot', 'ai-worklog-automation-mcp-server', 'library-visit'];

export const projects = [
  {
    "id": "festival-one-shot",
    "category": "ai",
    "tag": "AI · HACK:ON",
    "title": "Festival One Shot",
    "stack": "Node.js · Gemini · JavaScript",
    "summary": "축제 안내문 사진을 한·영 요약과 현장 질문 카드로 바꾸는 개인 개발 웹 앱.",
    "role": "개인 개발",
    "outcome": "HACK:ON · SYNNEX Local Impact Award",
    "problem": "외국인 방문객이 한국어 축제 안내문에서 가격, 시간, 장소를 빠르게 찾기 어렵습니다.",
    "details": "Gemini로 안내문을 분석하고 결과를 한국어·영어 요약과 현장 질문 카드로 나눴습니다. 각 답변에 원문 근거를 붙이고, 읽을 수 없는 항목은 비워 두며, 서버에서 응답 구조를 검사합니다."
  },
  {
    "id": "ai-worklog-automation-mcp-server",
    "category": "ai",
    "tag": "AI · MCP",
    "title": "AI Worklog Automation MCP Server",
    "stack": "Python · MCP(Model Context Protocol) · REST API",
    "summary": "Claude Code 연동 업무일지 자동화 MCP 서버 개발·배포.",
    "role": "팀 프로젝트 · MCP 서버 설계·구현·배포 담당",
    "outcome": "HTTPS 원격 환경에서 초안부터 HR 등록까지 검증",
    "problem": "일일 업무 기록이 여러 작업에 흩어져 있어 일지에 누락되기 쉽습니다.",
    "details": "Claude 세션의 작업을 일지 초안으로 정리하고 사용자 승인 후 HR SaaS에 등록하도록 연결했습니다. 로컬(stdio)과 원격(Streamable HTTP) 접속을 지원하고, 원격 환경의 사용자별 인증과 초안을 분리했습니다."
  },
  {
    "id": "library-visit",
    "category": "data",
    "tag": "DATA · SEMICOLON",
    "title": "용산꿈나무도서관 방문 안내",
    "stack": "Python · 입장 통계 · 웹 배포",
    "summary": "도서관에 직접 협업을 제안하고 팀과 함께 시간대별 방문 안내 서비스를 배포했습니다.",
    "role": "팀 프로젝트 · 현장 제안·사서 협의·시연",
    "outcome": "현장 시연 후 사용설명서와 안내 포스터 인계",
    "problem": "방문자가 어느 날짜와 시간대에 입장이 몰리는지 방문 전에 파악하기 어렵습니다.",
    "details": "과거 입장 기록으로 날짜별·시간대별 패턴을 비교할 수 있게 구성했습니다. 사서와 사용 방식을 협의해 현장에서 시연했고 공개 저장소에는 합성 예제 데이터를 제공합니다.",
    "source": "https://github.com/dhj0057/library-congestion-service"
  },
  {
    "id": "autocert-ai-lab",
    "category": "ai",
    "tag": "AI · EDUCATION",
    "title": "AutoCert AI Lab",
    "stack": "자동화 설비 · 과정중심평가 · 아이디어 제안",
    "summary": "기출문제와 설비 신호를 연결한 교육장비 아이디어로 한국실천공학교육학회 경진대회 공동 동상.",
    "role": "공동 아이디어 제안·논문형 발표",
    "outcome": "교육장비 개발 및 아이디어 경진대회 공동 동상",
    "details": "학습자가 설비의 출력과 센서 입력을 해석하고 필요한 추가 확인을 설명하는 실습을 제안했습니다. 판단 과정을 평가하는 방안을 논문 형식으로 정리해 발표했습니다."
  },
  {
    "id": "ai-smart-help-desk",
    "category": "web",
    "tag": "WEB · IN PROGRESS",
    "title": "AI Smart Help Desk",
    "stack": "Python · 공통 데이터 모델 · 팀 통합",
    "summary": "대학 문의를 분류하고 FAQ 답변이나 관리자 검토로 연결하는 5인 팀 프로젝트.",
    "role": "5인 팀 프로젝트 · 공통 데이터 모델·팀 통합",
    "details": "분류 결과와 관리자 화면이 같은 접수번호로 문의를 조회할 수 있도록 공통 데이터 형식, 저장과 접수 상태 변경 규칙을 정리하고 있습니다."
  },
  {
    "id": "harufit-ai-health-chatbot",
    "category": "web",
    "tag": "WEB · AI",
    "title": "HaruFit AI Health Chatbot",
    "stack": "Next.js · TypeScript · Gemini API · Vercel",
    "summary": "생활 습관 기반 AI 건강 코칭 챗봇 개발 및 배포.",
    "details": "사용자의 식단, 운동 목표, 수면 상태와 생활 습관을 바탕으로 실천 가능한 일반 건강 관리 조언을 제공하는 대화형 서비스를 구현했습니다. Next.js API Route에서 Gemini API를 호출하여 키를 서버 환경 변수로 보호하고, 최근 대화만 전달해 토큰 사용량을 최적화했습니다. 반응형 채팅 UI와 빠른 질문 버튼, 로딩 및 오류 안내를 구성하고 Vercel에 배포했습니다.",
    "source": "https://github.com/dhj0057/HealthCareAPP",
    "demo": "https://health-care-app-steel.vercel.app"
  },
  {
    "id": "cafe-kiosk-order-system",
    "category": "java",
    "tag": "JAVA · OOP",
    "title": "Cafe Kiosk Order System",
    "stack": "Java · Java Swing · OOP",
    "summary": "객체지향 기반 카페 키오스크 주문 관리 시스템.",
    "details": "객체지향 설계 원칙(상속, 캡슐화, 다형성)을 적용하여 카페 키오스크 프로그램을 구현했습니다. Product 추상 클래스를 Coffee·Dessert가 상속하는 구조로 다형성을 실현하고, ArrayList 컬렉션으로 주문 내역을 관리합니다. 20,000원 이상 주문 시 10% 할인이 자동 적용되며, 고객명 포함 영수증이 출력됩니다.",
    "source": "https://github.com/dhj0057/JAVA_CafeKiosk"
  },
  {
    "id": "gas-sensor-forecast",
    "category": "data",
    "tag": "DATA · TIME SERIES",
    "title": "가스환경 센서 예측",
    "stack": "Python · Dense · Conv1D",
    "summary": "온도·압력·가속도·가스 관측값으로 3초 후와 30초 후의 센서값을 예측한 수업 프로젝트.",
    "details": "6개 센서의 관측값을 0~1 범위로 맞추고 과거 관측 구간과 미래 목표값을 구성했습니다. 같은 데이터를 이용해 예측 시점과 모델에 따른 결과 차이를 비교했습니다."
  },
  {
    "id": "vision-processing-engine",
    "category": "ai",
    "tag": "AI · VISION",
    "title": "Vision Processing Engine",
    "stack": "Python · OpenCV · NumPy",
    "summary": "이미지 전처리 및 객체 인식 파이프라인 설계.",
    "details": "실시간 영상 데이터의 노이즈 제거 및 엣지 검출 알고리즘을 구현했습니다. 단순 학습을 넘어, 픽셀 단위의 연산 효율성을 고려한 필터링 기술을 연구하고 있습니다."
  },
  {
    "id": "rdbms-structural-design",
    "category": "data",
    "tag": "DATA · DB",
    "title": "RDBMS Structural Design",
    "stack": "SQL · MariaDB · ERD",
    "summary": "데이터 무결성을 위한 관계형 데이터베이스 모델링.",
    "details": "관계형 데이터의 구조와 제약 조건을 ERD로 표현하고 정규화를 통해 중복을 줄이는 데이터베이스 설계 실습입니다."
  }
];
