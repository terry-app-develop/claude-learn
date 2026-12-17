/* =========================================================
   커리큘럼(전체 목차) — 지도 화면이 이 파일을 그대로 그린다.
   status: 'ready'(열림) / 'locked'(아직 제작 전)
   새 모듈을 열려면: content/lessons/ 에 레슨 파일을 만들고,
   index.html 에 <script> 한 줄 추가, 여기 status 를 'ready' 로.
   ========================================================= */
window.CURRICULUM = [
  {
    id: 'p1', num: 1, emoji: '🖥️', title: '터미널과 CLI',
    tagline: '검은 창이랑 친해지기',
    modules: [
      { id: 'p1-first-steps', title: '터미널 첫걸음', status: 'ready', mins: 10,
        learn: '터미널이란 · CLI vs GUI · 셸 3형제 · 첫 명령 · 경로 맛보기' },
      { id: 'p1-commands', title: '기본 명령어 10개', status: 'ready', mins: 15,
        learn: 'pwd · ls/dir · cd · mkdir · New-Item/touch · cat · explorer/open · cls/clear · rm(위험!)',
        teaser: '미션 12개 · 짝맞추기 · 직접 쳐보기' },
      { id: 'p1-paths', title: '경로 완전 정복', status: 'locked', mins: 10,
        learn: '절대/상대경로 · ~ · . 과 .. · \\ 와 / · C:\\Users\\내이름 구조' },
      { id: 'p1-two-ways', title: 'Claude Code 두 가지 사용법', status: 'locked', mins: 10,
        learn: '데스크톱 앱 Code 탭 vs 터미널(CLI) · 설치 · claude 실행 · 종료' }
    ]
  },
  {
    id: 'p2', num: 2, emoji: '🤖', title: 'Claude Code 제대로 쓰기',
    tagline: 'claude-howto를 눌러보며 배우기',
    modules: [
      { id: 'p2-permissions', title: '권한 모드', status: 'locked', mins: 8, learn: 'Manual · Accept edits · Plan · Auto · Bypass — 뭘 언제?' },
      { id: 'p2-plan', title: 'Plan 모드', status: 'locked', mins: 6, learn: '먼저 계획 받고, 승인하고, 실행' },
      { id: 'p2-context', title: '대화 정리 /clear · /compact', status: 'locked', mins: 6, learn: '책상 정리하는 두 가지 방법' },
      { id: 'p2-rewind', title: '되돌리기 /rewind', status: 'locked', mins: 6, learn: '체크포인트와 그 한계 (git이 필요한 이유)' },
      { id: 'p2-slash', title: '슬래시 커맨드', status: 'locked', mins: 8, learn: '/로 시작하는 단축 명령 · Claude 화면 시뮬레이터', teaser: 'Claude Code 화면 시뮬레이터가 열려요' },
      { id: 'p2-memory', title: 'CLAUDE.md와 마크다운', status: 'ready', mins: 15, learn: '마크다운 문법 · README vs CLAUDE.md · 버디챗 CLAUDE.md 세팅',
        teaser: '마크다운 실습장 · 버디챗 CLAUDE.md 완성본' },
      { id: 'p2-cli', title: 'CLI 활용', status: 'locked', mins: 8, learn: 'claude 명령의 옵션들' },
      { id: 'p2-skills', title: '스킬', status: 'locked', mins: 8, learn: '자주 하는 일을 "매뉴얼 묶음"으로' },
      { id: 'p2-hooks', title: '훅', status: 'locked', mins: 8, learn: '"~할 때마다 자동으로" 규칙' },
      { id: 'p2-mcp', title: 'MCP', status: 'locked', mins: 8, learn: 'Claude에 외부 서비스 연결하는 플러그' },
      { id: 'p2-subagents', title: '서브에이전트', status: 'locked', mins: 8, learn: '잠깐 쓰는 외주 직원' },
      { id: 'p2-plugins', title: '플러그인', status: 'locked', mins: 8, learn: '스킬·훅·에이전트를 한 상자에' }
    ]
  },
  {
    id: 'p3', num: 3, emoji: '🧰', title: '바이브코딩 필수 세팅',
    tagline: '사고 안 나게 시작하기',
    modules: [
      { id: 'p3-folders', title: '프로젝트 폴더 규칙', status: 'locked', mins: 6, learn: '앱 하나 = 폴더 하나 · 띄어쓰기·한글 피하기' },
      { id: 'p3-onedrive', title: 'OneDrive 함정', status: 'locked', mins: 5, learn: '바탕화면·문서 동기화 폴더가 위험한 이유' },
      { id: 'p3-claudemd', title: 'CLAUDE.md 템플릿', status: 'locked', mins: 6, learn: '복붙해서 바로 쓰는 템플릿' },
      { id: 'p3-security', title: '보안 체크리스트', status: 'locked', mins: 10, learn: 'API 키 · .env · .gitignore · 승인 버튼 읽는 법', teaser: '가장 중요한 모듈!' },
      { id: 'p3-recommend', title: 'iOS 바이브코더 추천 도구', status: 'locked', mins: 6, learn: '공식 문서로 확인된 것만' }
    ]
  },
  {
    id: 'p4', num: 4, emoji: '🎒', title: '초보 필수 지식',
    tagline: '용어 때문에 막히지 않기',
    modules: [
      { id: 'p4-vscode', title: 'VS Code vs 데스크톱 앱', status: 'locked', mins: 8, learn: '언제 뭘 쓰나 · 내장 터미널' },
      { id: 'p4-git', title: 'Git = 세이브 포인트', status: 'locked', mins: 10, learn: 'commit · branch · 타임라인 애니메이션' },
      { id: 'p4-github', title: 'GitHub = 클라우드 백업', status: 'locked', mins: 8, learn: 'push · pull · clone' },
      { id: 'p4-tools', title: '설치 도구: winget · Homebrew', status: 'ready', mins: 12,
        learn: '터미널 속 앱스토어 · 찾기/설치/업데이트 · Homebrew 설치와 PATH · 안전한 설치 습관',
        teaser: '가짜 터미널로 Homebrew 설치 체험' },
      { id: 'p4-node', title: 'Node · npm · 패키지', status: 'ready', mins: 12,
        learn: 'Node.js가 뭐고 왜 필요해? · npm install · package.json · node_modules · npm run dev',
        teaser: '받은 프로젝트 켜기: 에러 → npm install → 성공' },
      { id: 'p4-web', title: 'localhost와 배포', status: 'locked', mins: 6, learn: '내 컴퓨터 안의 웹사이트 vs 세상에 공개' },
      { id: 'p4-errors', title: '에러 메시지 읽기', status: 'locked', mins: 8, learn: '빨간 글씨 겁먹지 않기' },
      { id: 'p4-asking', title: 'Claude에게 질문 잘하기', status: 'locked', mins: 6, learn: '막혔을 때 쓰는 질문 공식' }
    ]
  },
  {
    id: 'p5', num: 5, emoji: '🏢', title: 'AI 회사 만들기',
    tagline: '세션·에이전트 운영',
    modules: [
      { id: 'p5-concepts', title: '세션 vs 서브에이전트', status: 'locked', mins: 10, learn: '정직원 vs 외주 · 책상 크기 · 나누는 비용' },
      { id: 'p5-sidebar', title: '사이드바 정리', status: 'locked', mins: 8, learn: '프로젝트별 묶기 · 이름 규칙 · 정리 미니게임' },
      { id: 'p5-pm', title: '총괄 세션 운영법', status: 'locked', mins: 10, learn: 'PM 세션 · 인수인계 파일 4종 · branch/worktree · 충돌 체험' },
      { id: 'p5-reels', title: '릴스 속 AI 회사의 실체', status: 'locked', mins: 8, learn: '영상 분해 · 과장 vs 쓸모' },
      { id: 'p5-simulator', title: 'AI 회사 시뮬레이터', status: 'locked', mins: 12, learn: '조직도 · 업무 카드 드래그 · 실행 애니메이션', teaser: '업무 카드를 직원에게 끌어다 놓고 "실행"!' },
      { id: 'p5-templates', title: '실전 템플릿', status: 'locked', mins: 8, learn: '아이폰 앱 기준 세션 구성표 · 첫 프롬프트 · HANDOFF.md' }
    ]
  }
];
