/* =========================================================
   커리큘럼(전체 목차) — 지도 화면이 이 파일을 그대로 그린다.
   status: 'ready'(열림) / 'locked'(아직 제작 전)
   새 모듈을 열려면: content/lessons/ 에 레슨 파일을 만들고,
   index.html 에 <script> 한 줄 추가, 여기 status 를 'ready' 로.
   ========================================================= */
window.CURRICULUM = [
  {
    id: 'p1', num: 1, emoji: '🖥️', title: '터미널과 CLI', short: '터미널',
    tagline: '검은 창이랑 친해지기',
    modules: [
      { id: 'p1-first-steps', title: '터미널 첫걸음', status: 'ready', mins: 10,
        learn: '터미널이란 · CLI vs GUI · 셸 3형제 · 첫 명령 · 경로 맛보기' },
      { id: 'p1-commands', title: '기본 명령어 10개', status: 'ready', mins: 15,
        learn: 'pwd · ls/dir · cd · mkdir · New-Item/touch · cat · explorer/open · cls/clear · rm(위험!)',
        teaser: '미션 12개 · 짝맞추기 · 직접 쳐보기' },
      { id: 'p1-paths', title: '경로 완전 정복', status: 'ready', mins: 12,
        learn: '절대/상대경로 · ~ · . 과 .. · \\ 와 / · C:\\Users\\내이름 구조' },
      { id: 'p1-two-ways', title: 'Claude Code 두 가지 사용법', status: 'ready', mins: 12,
        learn: '데스크톱 앱 Code 탭 vs 터미널(CLI) · 설치 · claude 실행 · 종료' }
    ]
  },
  {
    id: 'p2', num: 2, emoji: '🤖', title: 'Claude Code 제대로 쓰기', short: 'Claude Code',
    tagline: 'claude-howto를 눌러보며 배우기',
    modules: [
      { id: 'p2-permissions', title: '권한 모드', status: 'ready', mins: 12, learn: 'Manual · Accept edits · Plan · Auto · Bypass — 뭘 언제?' },
      { id: 'p2-plan', title: 'Plan 모드', status: 'ready', mins: 13, learn: '먼저 계획 받고, 승인하고, 실행' },
      { id: 'p2-context', title: '대화 정리 /clear · /compact', status: 'ready', mins: 12, learn: '책상 정리하는 두 가지 방법' },
      { id: 'p2-rewind', title: '되돌리기 /rewind', status: 'ready', mins: 13, learn: '체크포인트와 그 한계 (git이 필요한 이유)' },
      { id: 'p2-slash', title: '슬래시 커맨드', status: 'ready', mins: 13, learn: '/ 메뉴 쓰는 법 · 나만의 명령 만들기', teaser: '진짜처럼 뜨는 / 메뉴 · /easy 명령 직접 만들기' },
      { id: 'p2-memory', title: 'CLAUDE.md와 마크다운', status: 'ready', mins: 15, learn: '마크다운 문법 · README vs CLAUDE.md · 버디챗 CLAUDE.md 세팅',
        teaser: '마크다운 실습장 · 버디챗 CLAUDE.md 완성본' },
      { id: 'p2-cli', title: 'CLI 활용', status: 'ready', mins: 15, learn: 'claude 뒤에 붙이는 옵션, 답만 받아 이어 붙이기', teaser: '대화에 이름표 달기 · 에러 파일을 Claude에게 넘기기' },
      { id: 'p2-skills', title: '스킬', status: 'ready', mins: 14, learn: 'Claude가 알아서 꺼내 보는 설명서 만들기', teaser: '잠자는 스킬 깨우기 · 수상한 스킬 찾기' },
      { id: 'p2-hooks', title: '훅', status: 'ready', mins: 15, learn: '"~할 때마다 자동으로" 실행되는 센서 달기', teaser: '.env 지키는 센서 · 기다리면 울리는 알림' },
      { id: 'p2-mcp', title: 'MCP', status: 'ready', mins: 15, learn: 'Claude에 노션 같은 바깥 서비스를 연결하는 플러그', teaser: '플러그 꽂고 로그인하기, 수상한 플러그 골라내기' },
      { id: 'p2-subagents', title: '서브에이전트', status: 'ready', mins: 15, learn: '일을 맡기고 결론만 받는 외주 직원 쓰기', teaser: '책상 비교 실험, 읽기만 하는 검토 담당 만들기' },
      { id: 'p2-plugins', title: '플러그인', status: 'ready', mins: 15, learn: '스킬, 훅, 서브에이전트를 한 상자로 받아 쓰기', teaser: '상자 열어 보고 설치하기, 수상한 상자 골라내기' }
    ]
  },
  {
    id: 'p3', num: 3, emoji: '🧰', title: '바이브코딩 필수 세팅', short: '세팅',
    tagline: '사고 안 나게 시작하기',
    modules: [
      { id: 'p3-folders', title: '프로젝트 폴더 규칙', status: 'ready', mins: 15, learn: '앱 하나에 폴더 하나, 이름은 쉽게', teaser: '폴더 이름을 직접 지어 보고 바로 검사받기' },
      { id: 'p3-onedrive', title: 'OneDrive 함정', status: 'ready', mins: 14, learn: '코드를 자동 동기화 폴더 밖에 두는 이유', teaser: '내 폴더 주소를 붙여 넣고 안전한지 검사하기' },
      { id: 'p3-claudemd', title: 'CLAUDE.md 템플릿', status: 'ready', mins: 14, learn: '칸만 채우면 완성되는 내 앱 안내문', teaser: '네 앱의 CLAUDE.md를 만들어 복사해 가기' },
      { id: 'p3-security', title: '보안 체크리스트', status: 'ready', mins: 15, learn: 'API 키 · .env · .gitignore · 승인 버튼 읽는 법', teaser: '가장 중요한 모듈!' },
      { id: 'p3-recommend', title: 'iOS 바이브코더 추천 도구', status: 'ready', mins: 15, learn: '공식 문서로 확인된 것만, 필요한 순서대로', teaser: '버디챗을 만드는 석 달 동안 공구함 채우기' }
    ]
  },
  {
    id: 'p4', num: 4, emoji: '🎒', title: '초보 필수 지식', short: '필수 지식',
    tagline: '용어 때문에 막히지 않기',
    modules: [
      { id: 'p4-vscode', title: 'VS Code vs 데스크톱 앱', status: 'ready', mins: 14, learn: '언제 뭘 쓰는지, 화면 읽는 법', teaser: '가짜 VS Code를 눌러 보며 고치고 저장하기' },
      { id: 'p4-git', title: 'Git = 세이브 포인트', status: 'ready', mins: 14, learn: 'commit · branch · 타임라인 애니메이션' },
      { id: 'p4-github', title: 'GitHub = 클라우드 백업', status: 'ready', mins: 14, learn: 'push · pull · clone' },
      { id: 'p4-tools', title: '설치 도구: winget · Homebrew', status: 'ready', mins: 12,
        learn: '터미널 속 앱스토어 · 찾기/설치/업데이트 · Homebrew 설치와 PATH · 안전한 설치 습관',
        teaser: '가짜 터미널로 Homebrew 설치 체험' },
      { id: 'p4-node', title: 'Node · npm · 패키지', status: 'ready', mins: 12,
        learn: 'Node.js가 뭐고 왜 필요해? · npm install · package.json · node_modules · npm run dev',
        teaser: '받은 프로젝트 켜기: 에러 → npm install → 성공' },
      { id: 'p4-web', title: 'localhost와 배포', status: 'ready', mins: 15, learn: '나만 보는 사이트와 모두가 보는 사이트', teaser: '서버를 켜고, 친구 폰에서도 열리게 배포해 보기' },
      { id: 'p4-errors', title: '에러 메시지 읽기', status: 'ready', mins: 14, learn: '빨간 글씨에서 볼 줄만 골라 읽기', teaser: '고장 난 서버를 에러만 읽고 고치기' },
      { id: 'p4-asking', title: 'Claude에게 질문 잘하기', status: 'ready', mins: 14, learn: '한 번에 통하는 부탁 쓰기', teaser: '부탁을 직접 써서 택시를 목적지까지 보내기' }
    ]
  },
  {
    id: 'p5', num: 5, emoji: '🏢', title: 'AI 회사 만들기', short: 'AI 회사',
    tagline: '세션·에이전트 운영',
    modules: [
      { id: 'p5-concepts', title: '세션 vs 서브에이전트', status: 'ready', mins: 15, learn: '일을 나눌 때와 나누지 말 때', teaser: '할 일마다 누구에게 맡길지 고르고 대가 비교하기' },
      { id: 'p5-sidebar', title: '사이드바 정리', status: 'ready', mins: 13, learn: '이름 붙이기, 묶기, 보관하기', teaser: '어질러진 대화방 여섯 개 대청소하기' },
      { id: 'p5-pm', title: '총괄 세션 운영법', status: 'ready', mins: 18, learn: '총괄과 작업 방, 인수인계 파일 네 개, worktree', teaser: '두 방이 같은 파일을 고치면 생기는 일 겪어 보기' },
      { id: 'p5-reels', title: '릴스 속 AI 회사의 실체', status: 'ready', mins: 14, learn: '과장은 걷어 내고 쓸모만 챙기기', teaser: '릴스 한 장면씩 멈춰서 진짜 정체 맞히기' },
      { id: 'p5-simulator', title: 'AI 회사 시뮬레이터', status: 'ready', mins: 16, learn: '일 맡기고 돌려 보기, 한 방과 세 방 비교하기', teaser: '업무 카드를 직원에게 끌어다 놓고 "실행"!' },
      { id: 'p5-templates', title: '실전 템플릿', status: 'ready', mins: 15, learn: '세션 구성표, 방마다 첫 부탁, HANDOFF.md 틀', teaser: '앱 이름만 넣으면 복사해서 바로 쓰는 부탁이 완성돼' }
    ]
  }
];

/* =========================================================
   학습 길(추천 순서) — 홈 화면의 "오늘 여기부터" 길이 이 순서를 그린다.
   icon = 일상 사물 비유, can = "이거 끝나면 할 수 있는 것"
   아직 안 만든 모듈(locked)도 넣어 두면 "공사 중" 정거장으로 보인다.
   ========================================================= */
window.LEARN_PATH = [
  { id: 'p1-first-steps', icon: '🍽️', metaphor: '식당에서 말로 주문하기', can: '터미널이 뭔지 알고, 첫 명령을 쳐 볼 수 있어' },
  { id: 'p1-commands', icon: '🏠', metaphor: '집 안에서 하는 10가지 행동', can: '폴더를 만들고, 이동하고, 들여다볼 수 있어' },
  { id: 'p4-tools', icon: '🛵', metaphor: '주문하면 설치까지 해 주는 배달', can: 'Git·Node·Claude Code를 명령 한 줄로 설치해' },
  { id: 'p4-node', icon: '🧊', metaphor: '장보기 목록 · 냉장고 · 영수증', can: '받은 프로젝트를 npm install → npm run dev 로 켜' },
  { id: 'p2-memory', icon: '📒', metaphor: '신입사원 업무 매뉴얼', can: 'Claude가 매번 읽는 CLAUDE.md를 직접 써' },
  { id: 'p1-paths', icon: '📮', metaphor: '택배 주소 쓰기', can: '어떤 폴더든 주소(경로)로 찾아가' },
  { id: 'p1-two-ways', icon: '🚪', metaphor: '같은 가게, 정문과 뒷문', can: '데스크톱 앱과 터미널에서 Claude Code를 켜' },
  { id: 'p2-permissions', icon: '🔑', metaphor: '직원에게 맡기는 열쇠 개수', can: 'Claude에게 얼마나 맡길지 모드를 골라' },
  { id: 'p4-git', icon: '💾', metaphor: '게임 세이브 포인트', can: '망쳐도 예전 상태로 되돌아가' },
  { id: 'p4-github', icon: '☁️', metaphor: '클라우드 금고', can: '윈도우·맥 어디서든 같은 코드로 일해' },
  { id: 'p3-security', icon: '🔐', metaphor: '금고 비밀번호 지키기', can: 'API 키를 안전하게 숨겨' },
  { id: 'p2-plan', icon: '📐', metaphor: '공사 전에 도면부터', can: '계획서를 읽고 고친 다음 일을 맡겨' },
  { id: 'p2-context', icon: '🗂️', metaphor: '책상 정리', can: '대화가 길어져도 Claude가 헷갈리지 않게 해' },
  { id: 'p2-rewind', icon: '📸', metaphor: '방 꾸미기 전에 사진 찍기', can: 'Claude가 고친 걸 방금 전으로 되돌려' },
  { id: 'p2-slash', icon: '🎛️', metaphor: '리모컨 단축 버튼', can: '자주 쓰는 명령을 / 하나로 부르고, 내 명령도 만들어' },
  { id: 'p2-skills', icon: '📖', metaphor: '요리 레시피 카드', can: 'Claude가 필요할 때 알아서 꺼내 보는 설명서를 만들어' },
  { id: 'p2-hooks', icon: '💡', metaphor: '현관 센서등', can: '"~할 때마다 자동으로" 를 만들어' },
  { id: 'p2-cli', icon: '🍜', metaphor: '곱빼기, 덜 맵게 주문하기', can: 'claude 명령에 옵션을 붙여 원하는 대로 켜' },
  { id: 'p2-mcp', icon: '🔌', metaphor: '멀티탭에 플러그 꽂기', can: 'Claude에 다른 서비스를 연결해' },
  { id: 'p2-subagents', icon: '🧳', metaphor: '잠깐 부르는 외주 직원', can: '조사나 검토를 따로 맡기고 결과만 받아' },
  { id: 'p2-plugins', icon: '📦', metaphor: '캠핑 세트 한 상자', can: '남이 만든 스킬과 훅을 확인하고 한 번에 설치해' },
  { id: 'p4-errors', icon: '🩺', metaphor: '의사에게 증상 말하기', can: '빨간 글씨를 읽고 Claude에게 정확히 물어봐' },
  { id: 'p4-asking', icon: '🙋', metaphor: '택시 기사에게 목적지 말하기', can: '막혔을 때 한 번에 통하게 물어봐' },
  { id: 'p4-vscode', icon: '🪟', metaphor: '작업실과 상담 창구', can: '코드를 직접 볼 때와 부탁할 때를 나눠 써' },
  { id: 'p4-web', icon: '🏪', metaphor: '우리 집 부엌과 진짜 가게', can: '내 컴퓨터에서만 보이는 사이트와 세상에 연 사이트를 구분해' },
  { id: 'p3-folders', icon: '🗄️', metaphor: '이름표 붙인 서랍장', can: '프로젝트마다 폴더를 깔끔하게 나눠' },
  { id: 'p3-onedrive', icon: '☂️', metaphor: '너무 부지런한 복사 도우미', can: '프로젝트를 안전한 자리에 둬' },
  { id: 'p3-claudemd', icon: '📋', metaphor: '냉장고에 붙인 쪽지', can: '새 프로젝트마다 CLAUDE.md를 금방 채워' },
  { id: 'p3-recommend', icon: '🧰', metaphor: '처음 사는 공구 세트', can: '아이폰 앱을 만들 때 쓸 도구를 골라' },
  { id: 'p5-concepts', icon: '🏢', metaphor: '정직원과 외주 직원', can: '일을 나눌지 말지 스스로 정해' },
  { id: 'p5-sidebar', icon: '🗃️', metaphor: '이름표 붙인 서류철', can: '대화방이 많아져도 바로 찾아' },
  { id: 'p5-pm', icon: '📋', metaphor: '인수인계 노트', can: '방을 여러 개 써도 일이 안 끊겨' },
  { id: 'p5-reels', icon: '🎬', metaphor: '맛집 광고 사진과 진짜 음식', can: '영상 속 과장과 쓸모를 구별해' },
  { id: 'p5-simulator', icon: '🏗️', metaphor: '모형으로 먼저 지어 보는 회사', can: '일을 나누면 어떻게 흘러가는지 눈으로 봐' },
  { id: 'p5-templates', icon: '🧾', metaphor: '빈칸만 채우는 신청서', can: '첫 부탁과 인수인계 글을 복사해서 바로 써' }
];
