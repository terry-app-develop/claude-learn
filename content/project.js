/* =========================================================
   예시 프로젝트 "버디챗" — 모든 레슨이 이 채팅앱 하나를 예로 든다.
   - files: 완성됐을 때의 폴더 구조. 끝이 / 면 폴더. lesson = 이 파일을 배우는 모듈
   - stages: 개발 순서(개발 일지). 레슨 카드 type:'project' 가 각 단계를 보여준다.
   ========================================================= */
window.PROJECT = {
  name: '버디챗',
  folder: 'buddy-chat',
  emoji: '💬',
  pitch: '친구랑 1:1로 대화하는 아이폰 채팅앱',
  why: '진짜 채팅앱도 **앱(내 폰에서 보이는 화면)** + **서버(메시지를 받아서 상대에게 배달하는 컴퓨터)** 두 부분으로 나뉘어. 버디챗도 똑같이 `ios/`(아이폰 앱, SwiftUI)와 `server/`(Node.js) 두 덩어리야.',
  files: [
    { p: 'buddy-chat/', note: '프로젝트 폴더. **앱 하나 = 폴더 하나.** Claude Code도 이 폴더에서 열어.', lesson: 'p1-first-steps' },
    { p: 'buddy-chat/CLAUDE.md', note: '**Claude용 업무 매뉴얼.** Claude가 세션을 시작할 때마다 읽어. 폴더 구조·명령어·규칙·하지 말 것.', lesson: 'p2-memory' },
    { p: 'buddy-chat/README.md', note: '**사람용 안내판.** GitHub 저장소 첫 화면에 보여. "이게 뭐고 어떻게 실행해?"', lesson: 'p2-memory' },
    { p: 'buddy-chat/.gitignore', note: '**GitHub에 올리지 않을 목록.** node_modules(너무 큼), .env(비밀).', lesson: 'p4-node' },
    { p: 'buddy-chat/docs/', note: '계획·할 일 같은 **작업 문서** 모음.', lesson: 'p2-memory' },
    { p: 'buddy-chat/docs/PLAN.md', note: '큰 계획. "1단계 채팅방 화면 → 2단계 서버 연결 → 3단계 로그인". 세션을 여러 개 나눌 때 공용 지도가 돼.', lesson: 'p5-pm' },
    { p: 'buddy-chat/docs/TODO.md', note: '할 일 체크리스트. `- [ ]` → `- [x]` 로 체크.', lesson: 'p2-memory' },
    { p: 'buddy-chat/ios/', note: '**아이폰 앱** (SwiftUI). 맥의 Xcode로 열어.', lesson: 'p1-commands' },
    { p: 'buddy-chat/ios/CLAUDE.md', note: '**ios 폴더 전용 규칙.** Claude가 이 폴더 파일을 만질 때 읽어 (공식: 하위 폴더 CLAUDE.md는 필요할 때 로드).', lesson: 'p2-memory' },
    { p: 'buddy-chat/ios/BuddyChat/', note: 'Xcode 프로젝트 안의 실제 코드 폴더.', lesson: null },
    { p: 'buddy-chat/ios/BuddyChat/Views/', note: '화면(뷰) 파일 모음. 파일 하나 = 화면 하나.', lesson: null },
    { p: 'buddy-chat/ios/BuddyChat/Views/ChatListView.swift', note: '대화 목록 화면.', lesson: null },
    { p: 'buddy-chat/ios/BuddyChat/Views/ChatRoomView.swift', note: '채팅방 화면 (말풍선이 오가는 곳).', lesson: null },
    { p: 'buddy-chat/ios/BuddyChat/Models/', note: '데이터 모양 정의 모음.', lesson: null },
    { p: 'buddy-chat/ios/BuddyChat/Models/Message.swift', note: '메시지 한 개의 모양: 보낸 사람 · 내용 · 시간.', lesson: null },
    { p: 'buddy-chat/server/', note: '**채팅 서버** (Node.js). 메시지를 받아서 상대에게 실시간으로 배달.', lesson: 'p1-commands' },
    { p: 'buddy-chat/server/package.json', note: '서버의 **장보기 목록**: express, socket.io + 실행 단축키(scripts).', lesson: 'p4-node' },
    { p: 'buddy-chat/server/package-lock.json', note: '**영수증**: 정확히 몇 버전을 깔았는지. 윈도우·맥에서 같은 버전이 깔리게.', lesson: 'p4-node' },
    { p: 'buddy-chat/server/node_modules/', note: '**냉장고**: 받아온 부품들. GitHub엔 안 올리고 `npm install` 로 다시 채워.', lesson: 'p4-node' },
    { p: 'buddy-chat/server/.env', note: '**비밀 열쇠**(API 키 등). 절대 GitHub에 올리지 않기!', lesson: 'p3-security' },
    { p: 'buddy-chat/server/src/', note: '서버 코드 폴더.', lesson: 'p4-node' },
    { p: 'buddy-chat/server/src/index.js', note: '서버 본체: 메시지를 받으면 상대에게 전달.', lesson: 'p4-node' }
  ],
  stages: [
    { lesson: 'p1-first-steps', title: '📁 프로젝트 폴더 만들기', desc: '터미널로 projects 안에 buddy-chat 폴더를 만들고 들어가.' },
    { lesson: 'p1-commands', title: '🧱 뼈대 세우기', desc: 'ios/ · server/ · docs/ 폴더와 README.md 만들기.' },
    { lesson: 'p1-paths', title: '🧭 파일을 주소로 말하기', desc: 'Claude와 터미널에 buddy-chat 기준 상대경로로 파일을 정확히 가리키기.' },
    { lesson: 'p1-two-ways', title: '🚪 버디챗을 Claude로 열기', desc: '데스크톱 앱 Code 탭과 터미널 claude, 두 방법으로 buddy-chat 폴더 열기.' },
    { lesson: 'p2-permissions', title: '🔑 로그인 기능, 열쇠 골라 주기', desc: 'Plan으로 계획 받고 → 승인 → Accept edits로 실행. .env는 거부 규칙으로 잠그기.' },
    { lesson: 'p4-tools', title: '🛒 도구 장보기', desc: 'Git · Node.js · Claude Code 설치 (+ 맥은 Xcode).' },
    { lesson: 'p2-memory', title: '📝 CLAUDE.md · README 세팅', desc: 'Claude에게 줄 업무 매뉴얼과 사람용 안내판 쓰기.' },
    { lesson: 'p4-node', title: '🟩 서버 시작', desc: 'server/ 에서 npm init, express · socket.io 설치, npm run dev.' },
    { lesson: 'p2-plan', title: '🗺️ 채팅방 화면 — 계획부터', desc: '"채팅방 화면 만들어줘" 전에 Plan 모드로 계획을 받고 승인.' },
    { lesson: 'p2-context', title: '🗂️ 기능 하나 끝날 때마다 책상 정리', desc: '하던 일은 /compact 로 줄이고, 다음 기능은 /clear 로 새 대화에서.' },
    { lesson: 'p4-git', title: '💾 기능마다 세이브', desc: '채팅방 화면이 되면 commit. 망가지면 돌아갈 세이브 포인트.' },
    { lesson: 'p2-rewind', title: '⏪ 디자인 실험은 과감하게', desc: '마음에 안 들면 /rewind 로 부탁 직전으로. 큰 실험 앞에는 commit 먼저.' },
    { lesson: 'p2-slash', title: '🎛️ 버디챗 전용 버튼', desc: '새 화면 만들 때 쓰는 /new-screen 명령을 만들어 매번 같은 부탁을 한 줄로.' },
    { lesson: 'p2-skills', title: '📖 디자인 설명서', desc: '길어진 CLAUDE.md에서 디자인 규칙을 buddy-design 스킬로 옮기기.' },
    { lesson: 'p2-hooks', title: '💡 자동 정리 센서', desc: '서버 코드를 고칠 때마다 저절로 정리되는 훅 달기.' },
    { lesson: 'p2-cli', title: '🏷️ 기능마다 이름표', desc: '로그인, 알림 대화를 이름으로 나누고, 주말엔 한 일을 파일로 정리.' },
    { lesson: 'p2-mcp', title: '🔌 노션 기획서 연결', desc: '노션에 적은 기획을 Claude가 직접 읽고 docs/PLAN.md 로 정리.' },
    { lesson: 'p2-subagents', title: '🧳 검토 담당 두기', desc: '읽기만 하는 reviewer 를 만들어, 기능이 끝날 때마다 새 눈으로 검토.' },
    { lesson: 'p2-plugins', title: '📦 commit 도우미 들이기', desc: '내용물을 확인하고 commit-commands 를 설치해 세이브를 한 줄로.' },
    { lesson: 'p4-errors', title: '🩺 안 켜지는 서버 고치기', desc: '에러 글에서 파일과 줄을 찾아 원인을 고치고 다시 켜 보기.' },
    { lesson: 'p4-asking', title: '🚕 알림 기능 제대로 부탁하기', desc: '막연한 생각을 Claude의 질문으로 정리하고, 한 번에 통하게 부탁하기.' },
    { lesson: 'p4-vscode', title: '🧰 글자 하나는 내 손으로', desc: '큰 일은 데스크톱 앱에 맡기고, 작은 손질은 VS Code에서 직접 고치고 저장하기.' },
    { lesson: 'p4-github', title: '☁️ GitHub 백업 → 맥에서 이어서', desc: '비공개 저장소에 push, 맥에서 clone 해서 Xcode로 열기.' },
    { lesson: 'p3-security', title: '🔐 비밀 지키기', desc: '.env 에 API 키, .gitignore 로 안 올리기.' },
    { lesson: 'p4-web', title: '🌐 내 컴퓨터에서 시험하고 세상에 공개', desc: 'localhost 로 서버를 시험하고, 비밀을 점검한 다음 배포하기.' },
    { lesson: 'p5-pm', title: '🏢 AI 팀으로 나눠서', desc: '00-총괄 · 01-iOS · 02-서버 세션 + docs/PLAN.md 로 인수인계.' }
  ]
};
