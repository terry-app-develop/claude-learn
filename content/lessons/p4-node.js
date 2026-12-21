/* =========================================================
   레슨: P4 Node · npm · 패키지
   공식 확인(2026-12-17):
   - code.claude.com/docs/en/setup: Claude Code는 네이티브 설치가 기본이고 Node가 필요 없음.
     npm으로도 설치 가능(Node.js 18 이상, npm install -g @anthropic-ai/claude-code),
     "sudo npm install -g 는 하지 마" 경고.
   - npm 동작(init -y, install, run, -g, npx, package-lock)은 npm 공식 문서 기준의 일반 동작.
   - PowerShell 실행 정책 에러: 이 PC 확인 결과 사용자 범위 정책이 기본값(Undefined).
   ========================================================= */
window.LESSONS = window.LESSONS || {};
window.LESSONS['p4-node'] = {
  id: 'p4-node',
  part: 'p4',
  title: 'Node · npm · 패키지',
  subtitle: '남이 만든 부품 빌려 쓰기',
  badge: { id: 'b-node', emoji: '🟩', name: '부품 가게 단골' },
  next: 'p4-web',
  cards: [
    {
      type: 'reveal',
      kicker: '개념 1 · Node.js',
      title: '자바스크립트의 엔진',
      body: '[[nodejs]]는 원래 **브라우저 안에서만** 돌던 자바스크립트를 **내 컴퓨터에서도** 돌게 해주는 엔진이야. 그런데 아이폰 앱(Swift)을 만드는 너한테 왜 필요할까? 👇',
      front: '나한테 Node가 필요해?',
      back: '🌐 **웹사이트·웹 도구를 만들 때는 거의 필수.** 요즘 웹 개발 도구 대부분이 Node 위에서 돌아가.\n\n🤖 **Claude Code 자체엔 필요 없어.** 공식 설치(네이티브)는 Node 없이 돌아가. npm으로 깔 수도 있지만 선택 사항이야 (그땐 Node 18 이상).\n\n🍎 **Swift 앱엔 안 써.** 대신 Xcode의 **Swift Package Manager**가 npm과 같은 "부품 가게" 역할을 해. 그래서 오늘 배우는 개념은 그대로 통해!'
    },
    {
      type: 'tiles',
      kicker: '개념 2 · 삼총사',
      title: 'Node.js · npm · npx',
      body: 'Node.js를 깔면 셋이 같이 와. **세 장 다 열어 봐.**',
      tiles: [
        { emoji: '⚙️', name: 'Node.js', ribbon: '엔진', rec: true,
          back: '자바스크립트를 실행하는 엔진.\n\n확인: `node -v`\n\n초보는 항상 **LTS**(장기 지원) 버전!' },
        { emoji: '🏪', name: 'npm', ribbon: '부품 가게',
          back: 'Node Package Manager. 전 세계 개발자가 올린 **부품(패키지)**을 받아오는 가게.\n\n`npm install 이름` = 부품 사 오기\n\n[[pkgmgr]]의 자바스크립트 버전이야.' },
        { emoji: '🎟️', name: 'npx', ribbon: '1회 이용권',
          back: '부품을 **설치하지 않고 한 번만** 빌려서 실행.\n\n예) `npx cowsay 안녕`\n\n"새 프로젝트 만들기" 도구를 딱 한 번 쓸 때 많이 봐.' }
      ],
      after: '🍺 winget·Homebrew는 **컴퓨터 전체**용 가게, npm은 **프로젝트 하나**용 부품 가게라고 생각하면 쉬워.'
    },
    {
      type: 'cmds',
      kicker: '개념 3 · 자주 치는 npm 명령',
      title: 'npm에게 하는 말',
      body: '줄을 눌러서 열어 봐. npm 명령은 윈도우·맥이 **거의 같아**.',
      cmds: [
        { win: 'npm init -y', mac: 'npm init -y', say: '**이 폴더를 Node 프로젝트로** (package.json 만들기)',
          out: { win: 'PS C:\\Users\\me\\projects\\hello-node> npm init -y\nWrote to C:\\Users\\me\\projects\\hello-node\\package.json:\n{\n  "name": "hello-node",\n  "version": "1.0.0", ...\n}', mac: 'me@MacBook hello-node % npm init -y\nWrote to /Users/me/projects/hello-node/package.json:\n{\n  "name": "hello-node",\n  "version": "1.0.0", ...\n}' },
          tip: '`-y` = 질문에 전부 "예". 안 붙이면 이름·버전 등을 하나씩 물어봐.' },
        { win: 'npm install dayjs', mac: 'npm install dayjs', say: '**부품 하나 설치** (줄여서 `npm i`)',
          out: { win: 'PS C:\\…\\hello-node> npm install dayjs\n\nadded 1 package, and audited 2 packages in 2s\n\nfound 0 vulnerabilities', mac: 'me@MacBook hello-node % npm install dayjs\n\nadded 1 package, and audited 2 packages in 2s\n\nfound 0 vulnerabilities' },
          tip: '부품은 **node_modules** 폴더에 담기고, package.json 목록에 이름이 적혀. ⚠️ 설치할 때 부품이 **자기 설치 스크립트를 실행**할 수도 있어서, 모르는 패키지는 함부로 깔지 않기!' },
        { win: 'npm install', mac: 'npm install', say: '**목록대로 전부 설치** (이름 없이!)',
          tip: 'GitHub에서 받은 프로젝트를 처음 열면 **무조건 이것부터.** package.json 목록을 보고 node_modules 를 채워 줘.' },
        { win: 'npm run dev', mac: 'npm run dev', say: '**package.json 의 scripts 실행** (보통 개발 서버 켜기)',
          out: { win: 'PS C:\\…\\fx-site> npm run dev\n\n> fx-site@1.0.0 dev\n> vite\n\n  VITE  ready in 312 ms\n  ➜  Local:   http://localhost:5173/', mac: 'me@MacBook fx-site % npm run dev\n\n> fx-site@1.0.0 dev\n> vite\n\n  VITE  ready in 312 ms\n  ➜  Local:   http://localhost:5173/' },
          tip: '`dev` 는 정해진 단어가 아니라 **프로젝트마다 package.json 에 적어둔 이름**이야. 끄려면 **Ctrl+C**. [[localhost]] 주소는 다음 모듈에서!' },
        { win: 'npm install -g 이름', mac: 'npm install -g 이름', say: '**컴퓨터 전체에 설치** (명령어 도구용)',
          tip: '`-g` = global. 예) Claude Code 공식 문서: `npm install -g @anthropic-ai/claude-code` (네이티브 설치를 안 쓸 때만). 공식 문서는 **sudo 붙이지 말라**고 해.' },
        { win: 'npx cowsay 안녕', mac: 'npx cowsay 안녕', say: '**설치 없이 한 번 실행**',
          out: { win: ' ______\n< 안녕 >\n ------\n        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\', mac: ' ______\n< 안녕 >\n ------\n        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\' },
          tip: '처음이면 "Need to install the following packages… Ok to proceed? (y)" 라고 물어. **이름이 맞는지 보고** y.' }
      ]
    },
    {
      type: 'quiz',
      q: '`npm install dayjs` 를 치면 부품은 어디에 담길까?',
      options: ['node_modules 폴더', '바탕화면', 'package.json 파일 안에 코드째로'],
      answer: 0,
      explain: '부품 본체는 **node_modules** 폴더, package.json 엔 **이름과 버전만** 적혀.',
      hint: '"부품 하나 설치" 줄의 팁을 다시 봐!',
      back: 2
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 장보기 비유',
      title: '목록 · 냉장고 · 영수증 🛒',
      body: 'Node 프로젝트의 세 파일을 장보기로 보자. ▶ 를 눌러 봐.',
      ratio: 46,
      actors: {
        cmd: { chip: true, e: '>_', x: 28, y: 8, size: 1.1 },
        pc: { box: true, e: '🪟 내 윈도우 PC', x: 27, y: 58, w: 50, h: 80 },
        mac: { box: true, e: '🍎 맥 (친구 또는 내 거)', x: 80, y: 58, w: 36, h: 80, o: 0 },
        cloud: { e: '☁️', x: 62, y: 10, label: 'GitHub', size: 0.9, o: 0 },
        list: { e: '📝', x: 16, y: 42, label: 'package.json', size: 0.7 },
        cart: { e: '🛒', x: 16, y: 42, label: 'npm', size: 0.8, o: 0 },
        fridge: { e: '🧊', x: 40, y: 58, label: 'node_modules', size: 1.1, o: 0 },
        receipt: { e: '🧾', x: 18, y: 76, label: 'package-lock.json', size: 0.7, o: 0 },
        pan: { e: '🍳', x: 26, y: 40, size: 0.8, o: 0 },
        site: { e: '🌐', x: 40, y: 84, label: 'localhost:3000', size: 0.6, o: 0 },
        list2: { e: '📝', x: 16, y: 42, size: 0.6, o: 0 },
        receipt2: { e: '🧾', x: 18, y: 76, size: 0.6, o: 0 },
        fridge2: { e: '🧊', x: 85, y: 58, label: 'node_modules', size: 0.9, o: 0 }
      },
      frames: [
        { cap: '버디챗 서버엔 부품(패키지)이 필요해. 먼저 **장보기 목록**을 써. 이게 `package.json`.', set: { list: { a: 'pulse', say: 'express, socket.io 필요!' } } },
        { cap: '`npm install` = 목록 들고 **장 보러 가기**. npm이 부품 가게야.', set: { cmd: { e: '> npm install' }, cart: { o: 1, x: 24, y: 42, a: 'bounce' } } },
        { cap: '사 온 부품은 **냉장고**에 가득. 이게 `node_modules` 폴더야. 엄청 커!', set: { cart: { x: 40, y: 34 }, fridge: { o: 1, a: 'pop' } } },
        { cap: '**영수증**도 같이 생겨: `package-lock.json`. "정확히 몇 버전을 샀는지" 적혀 있어.', set: { cart: { o: 0 }, receipt: { o: 1, a: 'pop' } } },
        { cap: '`npm run dev` = 목록에 적어 둔 **레시피 단축키**로 요리 시작! 브라우저에서 `localhost:3000`이 열려.', set: { cmd: { e: '> npm run dev' }, pan: { o: 1, a: 'hop' }, site: { o: 1, a: 'pop' } } },
        { cap: 'GitHub엔 **목록과 영수증만** 올려. 냉장고는 너무 크고, 목록만 있으면 언제든 다시 채울 수 있거든. 그래서 `.gitignore`에 `node_modules/`를 적어.', set: { pan: { o: 0 }, site: { o: 0 }, cmd: { e: '> git push' }, cloud: { o: 1, a: 'pop' }, list2: { o: 1, x: 54, y: 28 }, receipt2: { o: 1, x: 70, y: 28 }, fridge: { a: 'shake', say: '난 안 올라가!' } } },
        { cap: '맥에서 받으면 **목록과 영수증만** 도착. 냉장고는 아직 텅 비었어.', set: { mac: { o: 1, a: 'pop' }, cmd: { e: '> git pull' }, list2: { x: 70, y: 42 }, receipt2: { x: 70, y: 76 } } },
        { cap: '맥에서 `npm install` 한 번이면 영수증대로 **똑같은 버전**이 냉장고에 다시 채워져. 끝!', set: { cmd: { e: '> npm install' }, fridge2: { o: 1, a: 'pop' } } }
      ],
      map: [
        ['📝 장보기 목록', '`package.json`'],
        ['🛒 장 보러 가기', '`npm install`'],
        ['🧊 냉장고 (크고, 다시 채울 수 있음)', '`node_modules/` → GitHub에 안 올림'],
        ['🧾 영수증 (정확한 버전)', '`package-lock.json`'],
        ['🍳 레시피 단축키로 요리 시작', '`npm run dev`']
      ],
      done: '다음 카드에서 세 파일을 한 번 더 정리하고, 직접 만들어 보자.'
    },
    {
      type: 'reveal',
      kicker: '개념 4 · 세 파일의 관계',
      title: '장보기 목록 · 냉장고 · 영수증',
      body: 'Node 프로젝트에는 꼭 이 셋이 있어. 비유로 보면 한 번에 이해돼. 👇',
      front: 'package.json · node_modules · package-lock.json',
      back: '📝 **[[packagejson|package.json]] = 장보기 목록.** "dayjs 필요, vite 필요" + 실행 단축키(scripts).\n\n🧊 **[[nodemodules|node_modules]] = 냉장고.** 실제로 사 온 부품이 가득. 엄청 크고, **목록만 있으면 언제든 다시 채울 수 있어.**\n\n🧾 **package-lock.json = 영수증.** "정확히 몇 버전을 샀는지". 이게 있어야 윈도우·맥에서 **똑같은 버전**이 깔려.\n\n👉 그래서 GitHub엔 목록·영수증만 올리고, 냉장고(node_modules)는 안 올려.'
    },
    {
      type: 'terminal',
      kicker: '실습 1 · 새 프로젝트',
      title: '내 첫 Node 프로젝트 🟩',
      body: '이 연습장엔 Node.js가 **이미 깔려 있어** (지난 모듈에서 깐 걸로 치자). 오른쪽 폴더 그림에서 **package.json 과 node_modules 가 생기는 순간**을 봐. 숫자·버전은 예시야.',
      start: 'projects',
      pkg: { win: { installed: ['node', 'git'] }, mac: { brew: true, installed: ['node', 'git'] } },
      missions: ['n-ver', 'n-mk', 'n-init', 'n-dayjs', 'n-cat']
    },
    {
      type: 'quiz',
      q: '친구한테 받은 프로젝트에 package.json 은 있는데 node_modules 가 없어. 어떻게 해?',
      options: ['프로젝트가 망가진 거니까 버린다', '`npm install` 한 줄로 다시 채운다', 'Node.js를 지우고 다시 깐다'],
      answer: 1,
      explain: '장보기 목록(package.json)만 있으면 냉장고(node_modules)는 `npm install` 로 언제든 다시 채워.',
      hint: '장보기 목록 · 냉장고 비유를 떠올려 봐.',
      back: 5
    },
    {
      type: 'terminal',
      kicker: '실습 2 · 받은 프로젝트 켜기',
      title: 'GitHub에서 받은 fx-site 켜기 🌐',
      body: 'projects 안에 **fx-site** 가 있어. GitHub에서 막 받은 상태라 node_modules 가 없어. 개발자들이 매일 겪는 순서 그대로 해보자: **에러 → npm install → 성공**.',
      start: 'projects',
      pkg: { win: { installed: ['node', 'git'] }, mac: { brew: true, installed: ['node', 'git'] } },
      seed: [
        { p: 'projects/fx-site/package.json', c: '{\n  "name": "fx-site",\n  "version": "1.0.0",\n  "scripts": {\n    "dev": "vite",\n    "build": "vite build"\n  },\n  "dependencies": {\n    "dayjs": "^1.11.13"\n  },\n  "devDependencies": {\n    "vite": "^6.0.0"\n  }\n}' },
        { p: 'projects/fx-site/package-lock.json', c: '{ "lockfileVersion": 3 }' },
        { p: 'projects/fx-site/.gitignore', c: 'node_modules\n.env' },
        { p: 'projects/fx-site/index.html', c: '<h1>오늘의 환율</h1>' },
        { p: 'projects/fx-site/src/main.js', c: "import dayjs from 'dayjs'\nconsole.log(dayjs().format('YYYY-MM-DD'))" },
        { p: 'projects/fx-site/README.md', c: '# fx-site\n\n시작하기:\nnpm install\nnpm run dev' }
      ],
      missions: ['n-fail', 'n-restore', 'n-dev']
    },
    {
      type: 'project',
      title: '버디챗 서버 시작하기',
      body: '이제 진짜로 **버디챗의 메시지 배달 서버**를 세워 보자. 실습에서 친 명령이 그대로 나와. 버전 숫자는 예시야.',
      tree: ['buddy-chat/', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/docs/', 'buddy-chat/README.md'],
      steps: [
        { say: 'server 폴더로 이동.', cmd: 'cd ~/projects/buddy-chat/server', focus: ['buddy-chat/server/'] },
        { say: 'Node 프로젝트로 만들기 → **장보기 목록(package.json)** 탄생.', cmd: 'npm init -y', add: ['buddy-chat/server/package.json'] },
        { say: '부품 두 개 사 오기.\n\n- **express** — 웹 서버의 뼈대\n- **socket.io** — 메시지를 **실시간**으로 주고받게 해주는 배달부\n\n직접 짜면 몇 주 걸릴 걸 한 줄로!', cmd: 'npm install express socket.io', add: ['buddy-chat/server/node_modules/', 'buddy-chat/server/package-lock.json'] },
        { say: '서버 본체 파일. 직접 쓰기보다 Claude에게 **"server/src/index.js 에 socket.io 로 간단한 채팅 서버 만들어줘"** 라고 부탁하면 이런 걸 써줘. 지금은 연습용이라 받은 메시지를 **모두에게** 돌려줘.', add: ['buddy-chat/server/src/', 'buddy-chat/server/src/index.js'],
          code: { name: 'server/src/index.js', text: "const express = require('express');\nconst http = require('http');\nconst { Server } = require('socket.io');\n\nconst app = express();\nconst server = http.createServer(app);\nconst io = new Server(server);\n\nio.on('connection', (socket) => {\n  socket.on('message', (msg) => {\n    io.emit('message', msg); // 받은 메시지를 배달\n  });\n});\n\nserver.listen(3000, () => console.log('버디챗 서버: http://localhost:3000'));" } },
        { say: '**package.json** 의 scripts 에 실행 단축키 `dev` 추가. (Claude에게 "dev 스크립트 추가해줘" 해도 돼)', focus: ['buddy-chat/server/package.json'],
          code: { name: 'server/package.json', text: '{\n  "name": "server",\n  "version": "1.0.0",\n  "scripts": {\n    "dev": "node src/index.js"\n  },\n  "dependencies": {\n    "express": "^5.0.0",\n    "socket.io": "^4.8.0"\n  }\n}' } },
        { say: '서버 켜기! `버디챗 서버: http://localhost:3000` 이 뜨면 성공. 끌 땐 **Ctrl+C**.', cmd: 'npm run dev', focus: ['buddy-chat/server/src/index.js'] },
        { say: '**.gitignore** 만들기 — node_modules(냉장고)와 .env(비밀)는 GitHub에 안 올려. 프로젝트 맨 위에 둬.', add: ['buddy-chat/.gitignore'], code: { name: '.gitignore', text: 'node_modules/\n.env' } }
      ],
      done: '서버 뼈대 완성! 아이폰 앱(ios)이 이 서버에 연결되는 건 나중에 맥에서 Xcode와 함께 할 거야.'
    },
    {
      type: 'sort',
      kicker: '연습 · GitHub에 올릴까?',
      title: '올린다 vs 안 올린다',
      body: '`.gitignore` 는 "GitHub에 올리지 마" 목록이야. 각 파일을 알맞은 상자로!',
      buckets: [
        { id: 'up', label: '☁️ 올린다' },
        { id: 'no', label: '🚫 안 올린다 (.gitignore)' }
      ],
      items: [
        { text: 'package.json (장보기 목록)', bucket: 'up' },
        { text: 'node_modules 폴더 (냉장고)', bucket: 'no' },
        { text: 'package-lock.json (영수증)', bucket: 'up' },
        { text: 'src/main.js (내가 쓴 코드)', bucket: 'up' },
        { text: '.env (API 키·비밀번호)', bucket: 'no' }
      ],
      done: '완벽해! node_modules 는 **너무 크고 다시 만들 수 있어서**, .env 는 **비밀이라서** 안 올려. (.env 는 파트 3 보안에서 자세히)'
    },
    {
      type: 'reveal',
      kicker: '미리 보는 에러 · 윈도우',
      title: 'npm 쳤는데 빨간 글씨가 잔뜩?',
      body: '윈도우 PowerShell에서 `npm` 을 처음 칠 때 **많은 사람이 만나는 에러**야. 이 PC 설정을 보니 너도 만날 가능성이 높아. 👇',
      front: '"스크립트를 실행할 수 없으므로 … npm.ps1 파일을 로드할 수 없습니다"',
      back: '😮 **무슨 뜻?** 윈도우는 기본적으로 PowerShell 스크립트(.ps1) 실행을 막아둬 ([[execpolicy]]). 그런데 npm에 .ps1 파일이 섞여 있어서 걸린 거야. 고장 아님!\n\n🩹 **바로 해결:** `npm` 대신 `npm.cmd` 로 쳐. (예: `npm.cmd install`)\n\n🔧 **한 번에 해결:** 마이크로소프트 문서의 방법 — 내 계정에서만 "내 PC에서 만든 스크립트는 허용"\n\n```\nSet-ExecutionPolicy -Scope CurrentUser RemoteSigned\n```\n\n⚠️ 보안 설정이라, **뜻을 알고** 바꾸기. 인터넷에서 받은 스크립트는 여전히 서명이 있어야 실행돼. 헷갈리면 Claude에게 "이 설정 바꿔도 돼?" 먼저 물어봐.'
    },
    {
      type: 'typein',
      kicker: '복습 · 직접 쳐보기',
      title: '상황 보고 npm 치기 ⌨️',
      body: '보기 없이 **직접**! npm 명령은 윈도우·맥이 같아.',
      items: [
        { q: '🆕 빈 폴더를 Node 프로젝트로 만들어. (질문은 전부 "예")', win: ['npm init -y', 'npm init --yes'], mac: ['npm init -y', 'npm init --yes'], hint: 'npm + 시작(init) + 전부 예', praise: 'package.json 탄생!' },
        { q: '📅 날짜 부품 **dayjs** 를 설치해.', win: ['npm install dayjs', 'npm i dayjs', 'npm add dayjs'], mac: ['npm install dayjs', 'npm i dayjs', 'npm add dayjs'], hint: 'npm + install + 이름', praise: 'node_modules 에 쏙.' },
        { q: '📦 GitHub에서 받은 프로젝트야. 부품을 **목록대로 전부** 설치해.', win: ['npm install', 'npm i'], mac: ['npm install', 'npm i'], hint: '이름 없이!', praise: '받은 프로젝트의 첫 명령, 완벽해.' },
        { q: '🌐 package.json 에 적힌 **dev** 스크립트로 사이트를 켜.', win: ['npm run dev'], mac: ['npm run dev'], hint: 'npm + run + 스크립트 이름', praise: 'localhost 주소가 뜰 거야.' },
        { q: '🤖 (공식 문서) Claude Code를 npm으로 컴퓨터 전체에 설치해.', win: ['npm install -g @anthropic-ai/claude-code', 'npm install -g @anthropic-ai/claude-code@latest', 'npm i -g @anthropic-ai/claude-code', 'npm i -g @anthropic-ai/claude-code@latest'], mac: ['npm install -g @anthropic-ai/claude-code', 'npm install -g @anthropic-ai/claude-code@latest', 'npm i -g @anthropic-ai/claude-code', 'npm i -g @anthropic-ai/claude-code@latest'], hint: 'install + 전체(-g) + @anthropic-ai/claude-code', praise: '정답! 단, 공식 추천은 네이티브 설치야. sudo 는 절대 X.' }
      ]
    },
    {
      type: 'boss',
      kicker: '보스 퀴즈',
      title: '보스 퀴즈 👑',
      body: '5문제 중 4개 이상 맞히면 배지 획득!',
      pass: 4,
      questions: [
        { q: 'npm은 어떻게 설치해?', options: ['Node.js를 깔면 같이 깔린다', '앱스토어에서 따로 받는다', 'Claude Code를 깔면 생긴다'], answer: 0, explain: 'Node.js 설치 = node + npm + npx 세트.' },
        { q: '`npm run dev` 가 "Missing script: dev" 에러. 원인은?', options: ['인터넷이 끊겼다', 'package.json 의 scripts 에 dev 가 없다', 'Node.js 버전이 낮다'], answer: 1, explain: 'run 뒤의 이름은 package.json scripts 에 적힌 것만 돼. `cat package.json` 으로 확인!' },
        { q: 'GitHub에 올리지 않는 것은?', options: ['package.json', 'node_modules', 'package-lock.json'], answer: 1, explain: 'node_modules 는 크고, `npm install` 로 다시 만들 수 있어서 .gitignore 에 넣어.' },
        { q: '`npm install dayjs` 대신 실수로 `npm install dayjss` 를 쳤어. 뭐가 위험해?', options: ['아무 문제 없다', '이름이 비슷한 가짜 패키지가 깔릴 수 있다', '컴퓨터가 꺼진다'], answer: 1, explain: '철자 하나 다른 가짜 패키지가 실제로 있어. 설치 스크립트가 돌 수도 있으니 **철자 확인 필수**.' },
        { q: '윈도우에서 "npm.ps1 파일을 로드할 수 없습니다". 가장 안전한 바로 해결은?', options: ['npm.cmd 로 쳐서 우회', '백신을 끈다', '윈도우를 재설치'], answer: 0, explain: '`npm.cmd` 는 실행 정책에 안 걸려. 정책을 바꾸는 건 뜻을 알고 나서!' }
      ]
    }
  ]
};
