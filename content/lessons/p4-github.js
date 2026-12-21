/* =========================================================
   레슨: P4 GitHub = 클라우드 백업
   출처 (2026-12-21 대조):
   - docs.github.com about-remote-repositories: Git 작업에 계정 비밀번호 대신 토큰·자격 증명 관리자
   - docs.github.com githubs-plans: GitHub Free = 비공개 저장소 무제한
   - cli.github.com manual: gh auth login(브라우저 로그인), gh repo create(--private --source --push), gh repo clone
   카드: reveal · scene · quiz · reveal · cmds · terminal · quiz · sort · reveal · typein · tiles · project · boss
   ========================================================= */
window.LESSONS = window.LESSONS || {};
window.LESSONS['p4-github'] = {
  id: 'p4-github',
  part: 'p4',
  title: 'GitHub = 클라우드 백업',
  subtitle: '윈도우에서 올리고, 맥에서 받기',
  badge: { id: 'b-github', emoji: '☁️', name: '금고 관리인' },
  next: 'p3-security',
  cards: [
    {
      type: 'reveal',
      kicker: '개념 1 · Git과 GitHub',
      title: 'Git은 내 컴퓨터, GitHub는 인터넷 금고',
      body: '[[git]]과 [[github]], 이름이 비슷해서 헷갈리지? 👇 눌러서 차이를 봐.',
      front: 'Git vs GitHub',
      back: '💾 **Git** = 프로그램\n내 컴퓨터 안에서 세이브를 만들어. 인터넷 없어도 돼.\n\n☁️ **GitHub** = 웹사이트(서비스)\nGit 세이브를 **인터넷 금고**에 보관해 줘. 금고 하나를 [[repo]]라고 불러.\n\n금고에 올려 두면 좋은 점 3가지:\n- 컴퓨터가 고장 나도 **안전**\n- 회사 윈도우 ↔ 집 맥, **어디서든 이어서**\n- 다른 사람과 **같이** 작업\n\n개인 계정은 무료로 **비공개 저장소를 무제한** 만들 수 있어 (공식 문서).'
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 금고 비유',
      title: '두 집 사이의 인터넷 금고 🏦',
      body: '회사 윈도우 PC와 집 맥이 같은 금고를 써. ▶ 를 눌러 봐.',
      ratio: 50,
      actors: {
        sky: { box: true, e: 'GitHub (인터넷 금고)', x: 50, y: 22, w: 44, h: 34 },
        winbox: { box: true, e: '회사 윈도우 PC', x: 18, y: 72, w: 32, h: 48 },
        macbox: { box: true, e: '집 맥', x: 82, y: 72, w: 32, h: 48 },
        vault: { e: '🏦', x: 50, y: 26, label: 'buddy-chat 저장소', size: 0.9 },
        pc: { e: '🪟', x: 12, y: 74, size: 0.8 },
        mac: { e: '🍎', x: 76, y: 74, size: 0.8 },
        wfile: { e: '📁', x: 24, y: 80, label: '버디챗', size: 0.7 },
        mfile: { e: '📁', x: 88, y: 80, label: '버디챗', size: 0.7, o: 0 },
        pkg: { e: '📦', x: 24, y: 72, size: 0.7, o: 0 },
        you: { e: '🧑', x: 34, y: 56, size: 0.7 }
      },
      frames: [
        { cap: 'Git 세이브는 **내 컴퓨터 안**에만 있어. 컴퓨터가 고장 나면? 집 맥에서 이어서 하려면?', set: { you: { a: 'bounce', say: '세이브가 이 PC에만…' } } },
        { cap: '**GitHub** = 인터넷에 있는 **세이브 금고**. 여기 올려 두면 어디서든 꺼낼 수 있어.', set: { vault: { a: 'pulse' } } },
        { cap: '**push** (밀어 올리기): 윈도우 PC의 세이브를 금고로 올려.', set: { pkg: { o: 1, a: 'pop' }, you: { say: 'git push' } } },
        { cap: '', t: 1300, set: { pkg: { x: 63, y: 24 } } },
        { cap: '금고에 세이브가 들어갔어. 이제 PC가 고장 나도 안전!', set: { pkg: { o: 0 }, vault: { a: 'bounce' } } },
        { cap: '집 맥엔 아직 버디챗이 없어. 처음 한 번은 **clone** (복제): 금고에서 **통째로** 복사해 와.', set: { you: { x: 86, y: 38, say: 'git clone 주소' }, pkg: { x: 63, y: 24, o: 1 } } },
        { cap: '', t: 1300, set: { pkg: { x: 88, y: 76 } } },
        { cap: '맥에도 버디챗 등장! 세이브 기록까지 전부 따라와.', set: { pkg: { o: 0 }, mfile: { o: 1, a: 'pop' } } },
        { cap: '맥에서 일하고 **commit → push**. 금고에 새 세이브가 쌓여.', set: { pkg: { x: 76, y: 72, o: 1 }, you: { say: 'git push' } } },
        { cap: '', t: 1300, set: { pkg: { x: 63, y: 24 } } },
        { cap: '다음 날 회사에선 **pull** (당겨 오기): 맥에서 한 일을 받아 와.', set: { pkg: { x: 24, y: 76 }, you: { x: 34, y: 56, say: 'git pull' } } },
        { cap: '규칙 하나: **시작할 땐 pull, 끝날 땐 push.** 이것만 지키면 두 컴퓨터가 안 엇갈려.', set: { pkg: { o: 0 }, wfile: { a: 'pulse' }, mfile: { a: 'pulse' }, you: { a: 'hop', say: '시작 pull, 끝 push!' } } }
      ],
      map: [
        ['🏦 인터넷 세이브 금고', '**GitHub 저장소** (repository)'],
        ['⬆️ 금고에 올리기', '`git push`'],
        ['📋 처음 통째로 복사', '`git clone 주소`'],
        ['⬇️ 새 세이브 받아 오기', '`git pull`'],
        ['🏷️ 금고 별명', '`origin`'],
        ['🔑 금고 열쇠', 'GitHub 로그인 (계정 비밀번호 말고 브라우저 로그인·토큰)']
      ],
      done: '다음 카드에서 push와 pull을 구분해 봐.'
    },
    {
      type: 'quiz',
      q: '집 맥에서 작업 끝! 내일 회사 PC에서 이어서 하려면, 맥에서 **마지막에** 할 일은?',
      options: ['git pull', 'git push', 'git clone'],
      answer: 1,
      explain: '끝날 땐 **push** 로 금고에 올려 둬야 해. 그래야 내일 회사 PC에서 `git pull` 로 받을 수 있어.',
      hint: '시작할 땐 pull, 끝날 땐…?',
      back: 1
    },
    {
      type: 'reveal',
      kicker: '처음 한 번만',
      title: '금고 만들고 연결하기',
      body: '프로젝트마다 처음 한 번만 하는 준비야. 👇 눌러서 순서를 봐.',
      front: '처음 세팅 4단계',
      back: '1. **github.com** 가입 (무료)\n2. 오른쪽 위 **+** → **New repository** → 이름 `buddy-chat`, **Private** 선택\n3. 내 폴더와 연결: `git remote add origin 저장소주소`\n4. 첫 올리기: `git push -u origin main`\n\n🔑 처음 올릴 때 로그인이 필요해. **GitHub 계정 비밀번호는 안 받아** (공식 문서). 브라우저 로그인 창이나 토큰으로 들어가.\n\n⚡ **GitHub CLI**(`gh`)가 있으면 2~4를 한 줄로: `gh repo create buddy-chat --private --source=. --push`\n\n🤖 Claude에게 "이 폴더를 GitHub 비공개 저장소로 올려 줘"라고 해도 돼. 실행 전에 물어보니까 명령을 읽고 허락해.'
    },
    {
      type: 'cmds',
      kicker: '명령어 모음',
      title: 'GitHub 명령 8개',
      body: '줄을 하나씩 눌러서 확인해. 윈도우·맥 똑같아. 예시 주소의 `me` 자리에는 내 GitHub 아이디가 들어가.',
      cmds: [
        {
          win: 'git remote add origin https://github.com/me/buddy-chat.git', mac: 'git remote add origin https://github.com/me/buddy-chat.git', say: '**금고와 연결** (처음 한 번)',
          out: { win: '(조용하면 성공)', mac: '(조용하면 성공)' },
          tip: '`origin` 은 "원래 저장소"라는 **별명**. 주소는 GitHub 저장소 페이지의 초록색 **Code** 버튼에서 복사해.'
        },
        {
          win: 'git remote -v', mac: 'git remote -v', say: '**어디랑 연결됐나** 확인',
          out: { win: 'origin  https://github.com/me/buddy-chat.git (fetch)\norigin  https://github.com/me/buddy-chat.git (push)', mac: 'origin  https://github.com/me/buddy-chat.git (fetch)\norigin  https://github.com/me/buddy-chat.git (push)' },
          tip: '아무것도 안 나오면 아직 연결 전이야.'
        },
        {
          win: 'git push -u origin main', mac: 'git push -u origin main', say: '**첫 올리기** (어디로 올릴지까지 기억시키기)',
          out: { win: 'To https://github.com/me/buddy-chat.git\n * [new branch]      main -> main\nbranch \'main\' set up to track \'origin/main\'.', mac: 'To https://github.com/me/buddy-chat.git\n * [new branch]      main -> main\nbranch \'main\' set up to track \'origin/main\'.' },
          tip: '`-u` 는 "앞으로도 여기로"라는 뜻. 한 번 해 두면 다음부턴 `git push` 만 쳐.'
        },
        {
          win: 'git push', mac: 'git push', say: '**올리기** (일 끝날 때마다)',
          out: { win: 'To https://github.com/me/buddy-chat.git\n   8b1d04e..3f2a9c1  main -> main', mac: 'To https://github.com/me/buddy-chat.git\n   8b1d04e..3f2a9c1  main -> main' },
          tip: 'commit 한 세이브만 올라가. commit 안 한 변경은 안 올라가!'
        },
        {
          win: 'git pull', mac: 'git pull', say: '**받아 오기** (일 시작할 때마다)',
          out: { win: 'Updating 3f2a9c1..a07e5b2\nFast-forward', mac: 'Updating 3f2a9c1..a07e5b2\nFast-forward' },
          tip: '`Already up to date.` 가 나오면 받을 게 없다는 뜻.'
        },
        {
          win: 'git clone https://github.com/me/buddy-chat.git', mac: 'git clone https://github.com/me/buddy-chat.git', say: '**새 컴퓨터에 통째로 받기** (컴퓨터마다 처음 한 번)',
          also: { win: 'gh 가 있으면: `gh repo clone me/buddy-chat`', mac: 'gh 가 있으면: `gh repo clone me/buddy-chat`' },
          out: { win: "Cloning into 'buddy-chat'...", mac: "Cloning into 'buddy-chat'..." },
          tip: '지금 있는 폴더 **안에** buddy-chat 폴더가 생겨. 그래서 먼저 `cd projects` 하고 clone.'
        },
        {
          win: 'gh auth login', mac: 'gh auth login', say: '**GitHub CLI 로그인** (컴퓨터마다 처음 한 번)',
          out: { win: '(몇 가지 질문에 답하면 브라우저가 열려. 거기서 GitHub에 로그인하면 끝)', mac: '(몇 가지 질문에 답하면 브라우저가 열려. 거기서 GitHub에 로그인하면 끝)' },
          tip: '브라우저가 열려서 로그인하는 방식이야. 이 윈도우 PC는 이 앱을 처음 올릴 때 이미 해 뒀어.'
        },
        {
          win: 'gh repo create buddy-chat --private --source=. --push', mac: 'gh repo create buddy-chat --private --source=. --push', say: '**금고 만들기 + 연결 + 첫 올리기** 한 번에',
          out: { win: '(GitHub에 저장소가 생기고, 연결되고, 세이브가 올라갔다는 ✓ 줄들이 나와)', mac: '(GitHub에 저장소가 생기고, 연결되고, 세이브가 올라갔다는 ✓ 줄들이 나와)' },
          tip: '`--private` 비공개, `--source=.` 지금 폴더를, `--push` 바로 올리기. 프로젝트 폴더 안에서, commit 이 하나 이상 있을 때 쳐.'
        }
      ]
    },
    {
      type: 'terminal',
      kicker: '실습 · 컴퓨터 2대',
      title: '회사 윈도우 → GitHub → 집 맥',
      body: '이번 연습장은 **컴퓨터가 2대**야. 위의 🪟 회사 PC / 🍎 집 맥 버튼을 누르면 그 컴퓨터 앞에 앉는 거고, 폴더도 컴퓨터마다 따로야. 둘이 같이 보는 건 GitHub 금고뿐! (금고는 미리 만들어서 연결해 뒀어)',
      git: true,
      machines: true,
      cloud: ['me/buddy-chat'],
      start: 'projects/buddy-chat',
      seed: [
        { p: 'projects/buddy-chat/README.md', c: '# 버디챗' },
        { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
        { p: 'projects/buddy-chat/server/login.js', c: 'function login(id, pw) {\n  if (pw === saved) return ok;\n  return fail;\n}' }
      ],
      gitSeed: { at: 'projects/buddy-chat', commits: ['첫 세이브', '로그인 기능'], remote: 'https://github.com/me/buddy-chat.git' },
      seedMac: [{ p: 'projects', dir: true }],
      missions: ['hb-remote', 'hb-push', 'hb-clone', 'hb-mac-push', 'hb-pull']
    },
    {
      type: 'quiz',
      q: '회사 PC에서 `git push` 를 했더니 **rejected (fetch first)** 에러가 났어. 무슨 뜻일까?',
      options: ['GitHub가 고장 났다', '금고에 다른 컴퓨터가 올린 세이브가 있다. 먼저 git pull', '비밀번호가 틀렸다'],
      answer: 1,
      explain: '집 맥에서 올린 세이브가 금고에 있는데 회사 PC는 아직 그걸 몰라. **`git pull` 로 받아 온 다음** 다시 push 하면 돼.',
      hint: '실습에서 맥에서 올린 뒤 윈도우로 돌아왔을 때를 떠올려 봐.',
      back: 4
    },
    {
      type: 'sort',
      kicker: '연습 · 분류 게임',
      title: '언제 치는 명령일까?',
      body: '명령 카드를 알맞은 때로 **끌어다 놓아 봐**. (폰에서는 카드 탭 → 상자 탭)',
      buckets: [
        { id: 'once', label: '처음 한 번만' },
        { id: 'start', label: '일 시작할 때' },
        { id: 'end', label: '일 끝날 때' }
      ],
      items: [
        { text: 'gh auth login (GitHub 로그인)', bucket: 'once' },
        { text: 'git clone 주소 (새 컴퓨터에 받기)', bucket: 'once' },
        { text: 'git remote add origin 주소', bucket: 'once' },
        { text: 'git pull', bucket: 'start' },
        { text: 'git add . 와 git commit', bucket: 'end' },
        { text: 'git push', bucket: 'end' }
      ],
      done: '매일 쓰는 건 결국 **pull (시작) → 일 → add · commit · push (끝)** 이게 전부야.'
    },
    {
      type: 'reveal',
      kicker: '에러 읽는 법',
      title: '자주 만나는 에러 3개',
      body: '빨간 글씨가 떠도 당황하지 마. 대부분 이 셋이야. 👇',
      front: '에러 3개와 해결법',
      back: '🧭 **no upstream branch**\n처음 올리는데 어디로 올릴지 안 정했어.\n→ `git push -u origin main`\n\n🚫 **rejected (fetch first)**\n금고에 다른 컴퓨터가 올린 세이브가 있어.\n→ `git pull` 먼저, 그다음 `git push`\n\n🔍 **Repository not found**\n주소 오타, 또는 다른 계정으로 로그인했어.\n→ `git remote -v` 로 주소 확인\n\n🤖 모르겠으면 에러를 통째로 복사해서 Claude에게 "이거 무슨 뜻이야?" 물어봐.'
    },
    {
      type: 'typein',
      kicker: '복습 · 직접 쳐보기',
      title: '상황 보고 명령 치기',
      body: '보기 없이 **직접** 쳐 봐. 저장소 주소는 `https://github.com/me/buddy-chat.git` 이야.',
      items: [
        { q: '🔍 이 폴더가 **어느 금고와 연결**됐는지 봐.', win: ['git remote -v'], mac: ['git remote -v'], hint: 'git remote + 자세히 옵션', praise: 'origin 주소가 보이면 연결 완료.' },
        { q: '🆕 처음으로 금고에 올리면서 **앞으로 올릴 곳도 기억**시켜.', win: ['git push -u origin main', 'git push --set-upstream origin main'], mac: ['git push -u origin main', 'git push --set-upstream origin main'], hint: 'git push -u + 별명 + 브랜치 이름', praise: '다음부턴 git push 만!' },
        { q: '⬆️ (연결이 끝난 상태) 오늘 한 세이브를 금고에 **올려.**', win: ['git push'], mac: ['git push'], hint: '밀어 올리기', praise: '퇴근 전 필수 루틴.' },
        { q: '⬇️ 다른 컴퓨터에서 올린 세이브를 **받아 와.**', win: ['git pull'], mac: ['git pull'], hint: '당겨 오기', praise: '출근하자마자 필수 루틴.' },
        { q: '📋 새 컴퓨터에 버디챗 저장소를 **통째로 복사해 와.**', win: ['git clone https://github.com/me/buddy-chat.git', 'git clone https://github.com/me/buddy-chat', 'gh repo clone me/buddy-chat'], mac: ['git clone https://github.com/me/buddy-chat.git', 'git clone https://github.com/me/buddy-chat', 'gh repo clone me/buddy-chat'], hint: 'git clone + 주소', praise: '새 컴퓨터 세팅 끝!' }
      ]
    },
    {
      type: 'tiles',
      kicker: '정리 · 금고 안전 수칙',
      title: '금고에 넣기 전에 알아 둘 것',
      body: '**세 장 다 눌러서** 열어 봐.',
      tiles: [
        {
          emoji: '🔒', name: '비공개 (Private)', rec: true, ribbon: '개인 프로젝트는 이걸로',
          back: '나와 내가 초대한 사람만 봐.\n\n개인 계정도 **무료로 무제한** 만들 수 있어. 이 학습 앱도 비공개 저장소에 있어.'
        },
        {
          emoji: '🌍', name: '공개 (Public)',
          back: '**전 세계 누구나** 코드를 볼 수 있어.\n\n남과 나누려는 오픈소스용. 실수로 공개로 만들지 않게 저장소 만들 때 꼭 확인!'
        },
        {
          emoji: '🙈', name: '비밀은 절대 올리지 않기',
          back: '`.env`, API 키, 비밀번호는 **비공개 저장소에도** 올리지 마.\n\n한 번 commit 해서 올리면, 나중에 지워도 **예전 세이브에 남아.**\n\n그래서 처음부터 [[gitignore]] 에 `.env` 를 적어 둬. 자세한 건 다음 레슨 **비밀 지키기**에서!'
        }
      ],
      after: '💡 저장소 만들 때 **Private** 체크, 첫 commit 전에 **.gitignore**. 이 두 개만 기억해.'
    },
    {
      type: 'project',
      title: '버디챗, 회사 윈도우에서 집 맥으로',
      body: '이 학습 앱을 윈도우와 맥에서 오가는 방식 그대로야. 단계를 눌러 봐.',
      tree: ['buddy-chat/', 'buddy-chat/.gitignore', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/server/.env', 'buddy-chat/server/node_modules/', 'buddy-chat/server/package.json'],
      steps: [
        { say: '🙈 올리기 전에 `.gitignore` 확인! `.env` 와 `node_modules/` 가 적혀 있으면 금고에 **안 올라가.**', focus: ['buddy-chat/.gitignore', 'buddy-chat/server/.env', 'buddy-chat/server/node_modules/'] },
        { say: '🪟 회사 PC: 비공개 금고를 만들고 연결해서 첫 올리기까지 한 줄로.', cmd: 'gh repo create buddy-chat --private --source=. --push', focus: ['buddy-chat/'] },
        { say: '🪟 퇴근 전: 오늘 한 일을 commit 하고 올리기.', cmd: 'git push', focus: ['buddy-chat/'] },
        { say: '🍎 집 맥 첫날: projects 폴더에서 통째로 받기.', cmd: 'git clone https://github.com/me/buddy-chat.git', focus: ['buddy-chat/'] },
        { say: '⚠️ 맥에는 `.env` 와 `node_modules/` 가 **없어** (안 올렸으니까!). `.env` 는 직접 다시 만들고, 서버 폴더에서 `npm install` 로 냉장고를 다시 채워.', cmd: 'npm install', focus: ['buddy-chat/server/.env', 'buddy-chat/server/node_modules/'] },
        { say: '🔁 다음부턴 어느 컴퓨터든 **시작할 때 `git pull`, 끝날 때 `git push`**. 이 학습 앱도 맥에서 `git pull` 한 번이면 최신이 되는 이유가 이거야.', cmd: 'git pull', focus: ['buddy-chat/'] }
      ],
      done: '금고 사용법 완성! 다음은 금고에 절대 넣으면 안 되는 것, **비밀 지키기(API 키·.env)**.'
    },
    {
      type: 'boss',
      kicker: '보스 퀴즈',
      title: '보스 퀴즈 👑',
      body: '5문제 중 4개 이상 맞히면 배지 획득!',
      pass: 4,
      questions: [
        { q: 'Git과 GitHub의 관계로 맞는 것은?', options: ['같은 것이다', 'Git은 내 컴퓨터의 세이브 프로그램, GitHub는 세이브를 보관하는 인터넷 금고', 'GitHub를 깔면 Git이 필요 없다'], answer: 1, explain: 'Git으로 세이브하고, GitHub에 올려서 보관·공유해.' },
        { q: '새 컴퓨터에 GitHub 저장소를 **처음** 받을 때 쓰는 명령은?', options: ['git pull', 'git clone 주소', 'git init'], answer: 1, explain: '처음은 clone(통째로 복사), 그다음부턴 pull.' },
        { q: '매일 지킬 규칙은?', options: ['시작할 때 push, 끝날 때 pull', '시작할 때 pull, 끝날 때 push', '일주일에 한 번 push'], answer: 1, explain: '시작 pull, 끝 push. 그래야 두 컴퓨터가 안 엇갈려.' },
        { q: '처음 push 할 때 GitHub 로그인은 어떻게 할까?', options: ['GitHub 계정 비밀번호를 터미널에 친다', '브라우저 로그인이나 토큰으로 한다', '로그인은 필요 없다'], answer: 1, explain: '공식 문서: Git 작업에 계정 비밀번호 방식은 없어졌어.' },
        { q: '`.env` 파일(비밀 키)은?', options: ['비공개 저장소면 올려도 된다', '.gitignore 에 적어서 아예 안 올린다', '공개 저장소에만 올린다'], answer: 1, explain: '한 번 올리면 예전 세이브에 남아. 처음부터 .gitignore!' }
      ]
    }
  ]
};
