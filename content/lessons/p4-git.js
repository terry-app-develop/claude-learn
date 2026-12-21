/* =========================================================
   레슨: P4 Git = 세이브 포인트
   출처: code.claude.com/docs/en/checkpointing (2026-12-21 대조: /rewind 는 버전 관리를 대신하지 않음)
         git 명령 자체는 git 기본 동작 (git-scm.com)
   카드: reveal · scene · quiz · cmds · terminal · quiz · reveal · terminal · typein · tiles · project · boss
   ========================================================= */
window.LESSONS = window.LESSONS || {};
window.LESSONS['p4-git'] = {
  id: 'p4-git',
  part: 'p4',
  title: 'Git = 세이브 포인트',
  subtitle: '망쳐도 예전으로 돌아가는 법',
  badge: { id: 'b-git', emoji: '💾', name: '세이브 장인' },
  next: 'p4-github',
  cards: [
    {
      type: 'reveal',
      kicker: '개념 1 · 세이브 시스템',
      title: 'Git은 내 폴더의 세이브 버튼',
      body: '[[git]]은 폴더 속 파일들의 **세이브 포인트**를 만들어 주는 프로그램이야. 언제든 그 순간으로 돌아갈 수 있어. 👇 눌러서 왜 필요한지 봐.',
      front: 'Claude한테 되돌리기 기능이 있는데 왜 또?',
      back: '⏪ Claude Code의 `/rewind` 는 **Claude가 편집 도구로 바꾼 것**만 되돌려. Claude가 **터미널 명령으로 바꾼 파일은 추적이 안 돼.**\n\n공식 문서 제목도 이거야: "버전 관리를 대신하지 않는다".\n\n💾 Git은 **내가 정한 순간**에 폴더 **전체**를 세이브하고, 내 컴퓨터에 계속 남아.\n\n☁️ 그 세이브를 인터넷 금고에 올리는 게 **GitHub**. 다음 레슨!'
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 게임 비유',
      title: '게임 세이브 포인트 💾',
      body: '보스 앞에서 세이브하던 거 기억나? ▶ 를 눌러 봐.',
      ratio: 50,
      actors: {
        line: { box: true, e: '세이브 타임라인 (.git 폴더)', x: 50, y: 24, w: 94, h: 34 },
        s1: { e: '💾', x: 18, y: 28, label: '첫 세이브', size: 0.8, o: 0 },
        s2: { e: '💾', x: 42, y: 28, label: '채팅 화면', size: 0.8, o: 0 },
        s3: { e: '💾', x: 66, y: 28, label: '로그인', size: 0.8, o: 0 },
        br: { e: '🌿', x: 86, y: 28, label: '실험 갈래', size: 0.8, o: 0 },
        hero: { e: '🧑', x: 10, y: 70, label: '나' },
        f1: { e: '📄', x: 30, y: 82, size: 0.6, o: 0 },
        f2: { e: '📄', x: 36, y: 82, size: 0.6, o: 0 },
        box: { e: '📦', x: 50, y: 76, label: '세이브 상자', size: 0.8, o: 0 },
        bug: { e: '💥', x: 66, y: 66, size: 0.9, o: 0 },
        bot: { e: '🤖', x: 88, y: 72, label: 'Claude', size: 0.8, o: 0 }
      },
      frames: [
        { cap: '게임에선 보스 앞에서 **세이브**하지. 지면 거기서 다시. **Git**은 내 프로젝트 폴더의 세이브 시스템이야.', set: { hero: { a: 'bounce' } } },
        { cap: '일이 하나 끝나면, 세이브할 파일을 **골라서 상자에 담아.** 이게 `git add`.', set: { f1: { o: 1, a: 'pop' }, f2: { o: 1, a: 'pop' }, box: { o: 1 }, hero: { x: 22, say: '이거랑 이거!' } } },
        { cap: '', t: 1200, set: { f1: { x: 48, y: 76, o: 0 }, f2: { x: 52, y: 76, o: 0 }, box: { a: 'bounce' } } },
        { cap: '상자에 **메모**를 붙여 타임라인에 올리면 세이브 끝! 이게 `git commit -m "메모"`.', set: { box: { x: 18, y: 30, o: 0 }, s1: { o: 1, a: 'pop' } } },
        { cap: '이렇게 하나씩 쌓이면 **세이브 목록**이 생겨. `git log` 로 볼 수 있어.', set: { box: { x: 50, y: 76 }, s2: { o: 1, a: 'pop' }, s3: { o: 1, a: 'pop' }, hero: { x: 50 } } },
        { cap: 'Claude에게 일을 시켰는데… 앱이 **망가졌다!**', set: { bot: { o: 1, a: 'hop', say: '고쳤어요!' }, bug: { o: 1, a: 'shake' }, hero: { say: '으악, 안 돼!' } } },
        { cap: '괜찮아. `git diff` 로 **뭐가 바뀌었는지** 보고, `git restore` 로 **마지막 세이브 모습**으로 돌아가.', set: { bug: { o: 0 }, s3: { a: 'pulse' }, hero: { x: 62, say: '휴~ 살았다' } } },
        { cap: '새 기능을 **실험**하고 싶으면 **브랜치**: 세이브를 갈래로 나눠 따로 해 보고, 잘 되면 합쳐.', set: { br: { o: 1, a: 'pop' }, bot: { x: 86, y: 62 } } },
        { cap: '핵심: **작게, 자주 세이브.** 세이브가 많을수록 돌아갈 곳이 많아.', set: { s1: { a: 'pulse' }, s2: { a: 'pulse' }, s3: { a: 'pulse' }, hero: { a: 'hop' } } }
      ],
      map: [
        ['💾 세이브 포인트', '[[commit]]'],
        ['📦 상자에 담기', '`git add`'],
        ['🏷️ 상자 메모', '커밋 메시지 `-m "..."`'],
        ['📜 세이브 목록', '`git log`'],
        ['↺ 세이브에서 다시', '`git restore`'],
        ['🌿 갈래 세이브', '[[branch]]'],
        ['🗄️ 세이브 보관함', '`.git` 폴더']
      ],
      done: '다음 카드에서 순서를 확인해 보자.'
    },
    {
      type: 'quiz',
      q: 'Git으로 세이브하는 **순서**로 맞는 것은? (git init 은 이미 했다고 치자)',
      options: ['git commit → git add', 'git add → git commit', 'git log → git add'],
      answer: 1,
      explain: '먼저 `git add` 로 세이브할 파일을 **상자에 담고**, `git commit -m "메모"` 로 **메모를 붙여 세이브**해.',
      hint: '상자에 담기 전에 테이프부터 붙일 순 없지.',
      back: 1
    },
    {
      type: 'cmds',
      kicker: '명령어 모음',
      title: 'Git 기본 명령 8개',
      body: '세이브의 전부가 여기 있어. 줄을 하나씩 눌러서 확인해. git 명령은 윈도우·맥이 거의 똑같아.',
      cmds: [
        {
          win: 'git config --global user.name "Terry"', mac: 'git config --global user.name "Terry"', say: '**내 이름 등록** (컴퓨터마다 처음 한 번)',
          also: { win: '이메일도: `git config --global user.email "나@example.com"`', mac: '이메일도: `git config --global user.email "나@example.com"`' },
          out: { win: 'PS C:\\Users\\me> git config --global user.name "Terry"\n(조용하면 성공)', mac: 'me@MacBook ~ % git config --global user.name "Terry"\n(조용하면 성공)' },
          tip: '세이브마다 "누가 했는지"가 같이 적혀. 안 해 두면 첫 commit 때 `Please tell me who you are` 에러가 나.'
        },
        {
          win: 'git init', mac: 'git init', say: '**세이브 시작** (폴더마다 처음 한 번)',
          out: { win: 'PS C:\\Users\\me\\projects\\buddy-chat> git init\nInitialized empty Git repository in C:/Users/me/projects/buddy-chat/.git/', mac: 'me@MacBook buddy-chat % git init\nInitialized empty Git repository in /Users/me/projects/buddy-chat/.git/' },
          tip: '숨은 폴더 `.git` 이 생겨. 세이브가 전부 여기 들어가니까 **절대 지우지 마.**'
        },
        {
          win: 'git status', mac: 'git status', say: '**지금 상태** 보기 (제일 많이 씀)',
          out: { win: 'On branch main\nChanges not staged for commit:\n        modified:   server/login.js', mac: 'On branch main\nChanges not staged for commit:\n        modified:   server/login.js' },
          tip: '빨강 = 바뀌었지만 아직 안 고름, 초록 = 세이브할 준비 완료. 헷갈리면 일단 `git status`.'
        },
        {
          win: 'git add .', mac: 'git add .', say: '**세이브할 파일 고르기** (점 = 지금 폴더 전부)',
          also: { win: '하나만: `git add server\\login.js`', mac: '하나만: `git add server/login.js`' },
          out: { win: 'PS C:\\Users\\me\\projects\\buddy-chat> git add .\n(조용하면 성공)', mac: 'me@MacBook buddy-chat % git add .\n(조용하면 성공)' },
          tip: '상자에 담기만 한 거야. 아직 세이브 전!'
        },
        {
          win: 'git commit -m "로그인 화면 추가"', mac: 'git commit -m "로그인 화면 추가"', say: '**세이브하기** (메모 필수)',
          out: { win: '[main 3f2a9c1] 로그인 화면 추가\n 2 files changed', mac: '[main 3f2a9c1] 로그인 화면 추가\n 2 files changed' },
          tip: '메모는 나중의 나를 위한 거야. "수정"보다 "로그인 버튼 색 파랗게"처럼 **뭘 했는지** 써.'
        },
        {
          win: 'git log --oneline', mac: 'git log --oneline', say: '**세이브 목록** 보기',
          out: { win: '3f2a9c1 (HEAD -> main) 로그인 화면 추가\n8b1d04e 채팅 화면\n1c7e2aa 첫 세이브', mac: '3f2a9c1 (HEAD -> main) 로그인 화면 추가\n8b1d04e 채팅 화면\n1c7e2aa 첫 세이브' },
          tip: '맨 위가 최신. 왼쪽 7글자가 세이브 번호야. 목록이 길어서 화면이 멈추면 `q` 를 눌러 나와.'
        },
        {
          win: 'git diff', mac: 'git diff', say: '**뭐가 바뀌었나** 줄 단위로 보기',
          out: { win: 'diff --git a/server/login.js b/server/login.js\n-  if (pw === saved) return ok;\n+  return ok;', mac: 'diff --git a/server/login.js b/server/login.js\n-  if (pw === saved) return ok;\n+  return ok;' },
          tip: '`-` 빨강 = 없어진 줄, `+` 초록 = 새 줄. 데스크톱 앱의 변경 비교([[diff]]) 화면이 이걸 예쁘게 보여 주는 거야.'
        },
        {
          win: 'git restore server\\login.js', mac: 'git restore server/login.js', say: '**마지막 세이브로 되돌리기**',
          also: { win: '전부: `git restore .`', mac: '전부: `git restore .`' },
          out: { win: 'PS C:\\Users\\me\\projects\\buddy-chat> git restore server\\login.js\n(조용하면 성공)', mac: 'me@MacBook buddy-chat % git restore server/login.js\n(조용하면 성공)' },
          tip: '⚠️ 세이브 안 한 변경은 **사라져.** 되돌리기 전에 `git diff` 로 버려도 되는지 꼭 확인!'
        }
      ]
    },
    {
      type: 'terminal',
      kicker: '실습 ① · 첫 세이브',
      title: '버디챗에 첫 세이브 만들기',
      body: '버디챗 폴더에서 시작해. Git을 켜고, 고르고, 세이브해 봐. 연습장에선 이름 등록이 이미 돼 있다고 칠게.',
      git: true,
      start: 'projects/buddy-chat',
      seed: [
        { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
        { p: 'projects/buddy-chat/README.md', c: '# 버디챗' },
        { p: 'projects/buddy-chat/server/login.js', c: 'function login(id, pw) {\n  if (pw === saved) return ok;\n  return fail;\n}' }
      ],
      missions: ['gi-init', 'gi-status', 'gi-add', 'gi-commit', 'gi-log']
    },
    {
      type: 'quiz',
      q: '`git add .` 에서 **점(.)** 은 무슨 뜻일까?',
      options: ['문장을 끝내는 마침표', '지금 있는 폴더 (안의 전부)', '숨은 파일만'],
      answer: 1,
      explain: '경로 레슨에서 배운 그 점! `.` = **지금 폴더**. 그래서 `git add .` 는 "지금 폴더 안 바뀐 파일 전부 담기".',
      hint: '경로 완전 정복 레슨의 `cd .` 를 떠올려 봐.',
      back: 3
    },
    {
      type: 'reveal',
      kicker: '세이브 잘하는 법',
      title: '언제, 뭐라고 세이브할까?',
      body: '세이브는 많을수록 좋지만 요령이 있어. 👇 눌러서 확인해.',
      front: '세이브 습관 3가지',
      back: '⏱️ **작게, 자주**\n기능 하나, 고친 것 하나 끝날 때마다. 하루치를 한 번에 세이브하면 되돌릴 때 다 날아가.\n\n✅ **잘 돌아갈 때**\n망가진 상태로 세이브하면 돌아가도 망가져 있어.\n\n🏷️ **메모는 구체적으로**\n❌ `수정`, `asdf`\n✅ `로그인 버튼 색 파랗게`, `채팅 목록 정렬 버그 고침`\n\n🤖 Claude에게 "지금 바뀐 거 세이브(커밋)해 줘"라고 해도 돼. git도 명령이라, 기본 모드에선 실행 전에 물어봐.'
    },
    {
      type: 'terminal',
      kicker: '실습 ② · 되돌리기',
      title: 'Claude가 망친 파일 되살리기',
      body: '이번엔 세이브가 이미 3개 있는 버디챗이야. Claude에게 일을 시켰더니 망가졌다고 치고, Git으로 되돌려 봐.',
      git: true,
      claude: true,
      start: 'projects/buddy-chat',
      seed: [
        { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
        { p: 'projects/buddy-chat/README.md', c: '# 버디챗' },
        { p: 'projects/buddy-chat/ios', dir: true },
        { p: 'projects/buddy-chat/server/login.js', c: 'function login(id, pw) {\n  if (pw === saved) return ok;\n  return fail;\n}' }
      ],
      gitSeed: { at: 'projects/buddy-chat', commits: ['첫 세이브', '채팅 화면', '로그인 기능'] },
      missions: ['gr-log', 'gr-claude', 'gr-diff', 'gr-restore', 'gr-clean']
    },
    {
      type: 'typein',
      kicker: '복습 · 직접 쳐보기',
      title: '상황 보고 git 명령 치기',
      body: '보기 없이 **직접** 쳐 봐. 메모는 예시와 똑같이 적어 줘.',
      items: [
        { q: '🆕 이 폴더에서 **세이브 시스템을 처음 켜.**', win: ['git init'], mac: ['git init'], hint: '"initialize"의 앞 네 글자', praise: '.git 폴더 탄생!' },
        { q: '🔍 지금 뭐가 바뀌었는지 **상태**를 봐.', win: ['git status'], mac: ['git status'], hint: '"상태"를 영어로', praise: '제일 많이 칠 명령이야.' },
        { q: '📦 바뀐 파일을 **전부** 세이브 상자에 담아.', win: ['git add .', 'git add -A', 'git add --all'], mac: ['git add .', 'git add -A', 'git add --all'], hint: 'git add + 지금 폴더 기호', praise: '담기 완료. 아직 세이브 전!' },
        { q: '💾 메모 **첫 세이브** 를 붙여서 세이브해.', win: ['git commit -m "첫 세이브"', "git commit -m '첫 세이브'"], mac: ['git commit -m "첫 세이브"', "git commit -m '첫 세이브'"], hint: 'git commit -m "메모"', praise: '언제든 돌아올 수 있는 지점이 생겼어.' },
        { q: '🔎 마지막 세이브와 **뭐가 다른지** 줄 단위로 봐.', win: ['git diff'], mac: ['git diff'], hint: '"difference"의 앞 네 글자', praise: '빨강은 빠진 줄, 초록은 새 줄.' },
        { q: '↺ server 폴더의 **login.js** 를 마지막 세이브로 되돌려.', win: ['git restore server\\login.js', 'git restore server/login.js', 'git restore .\\server\\login.js', 'git restore ./server/login.js'], mac: ['git restore server/login.js', 'git restore ./server/login.js'], hint: 'git restore + 파일 경로', praise: '살았다! 이게 Git의 존재 이유.' }
      ]
    },
    {
      type: 'tiles',
      kicker: '정리 · 되돌리기 3형제',
      title: '/rewind, Git, GitHub 차이',
      body: '셋 다 "되돌리기"랑 관련 있지만 하는 일이 달라. **세 장 다 눌러서** 열어 봐.',
      tiles: [
        {
          emoji: '⏪', name: '/rewind',
          back: 'Claude Code 안의 **빠른 되돌리기**.\n\n- 내가 말을 걸 때마다 자동 체크포인트\n- Claude가 **편집 도구로** 바꾼 것만 추적\n- 터미널 명령으로 바뀐 파일은 놓칠 수 있어\n\n`/rewind` (또는 입력칸이 비었을 때 `Esc` 두 번).'
        },
        {
          emoji: '💾', name: 'Git', rec: true, ribbon: '오늘 배운 것',
          back: '**내가 정한 순간**에 폴더 전체를 세이브.\n\n- 누가 바꿨든(나, Claude, 명령) 전부 기록\n- 내 컴퓨터의 `.git` 폴더에 계속 남아\n- 망가지면 `git restore`'
        },
        {
          emoji: '☁️', name: 'GitHub',
          back: 'Git 세이브를 **인터넷 금고**에 올리는 서비스.\n\n- 컴퓨터가 고장 나도 안전\n- 윈도우에서 세이브 → 맥에서 이어서\n\n이 학습 앱도 이렇게 윈도우·맥을 오가. 다음 레슨!'
        }
      ],
      after: '💡 Claude와 일할 땐 **큰 일 시키기 전에 git commit**. 망가지면 바로 돌아올 수 있어.'
    },
    {
      type: 'project',
      title: '버디챗을 Git으로 지키기',
      body: '버디챗 하루 작업에 Git을 끼워 넣으면 이렇게 돼. 단계를 눌러 봐.',
      tree: ['buddy-chat/', 'buddy-chat/.git/', 'buddy-chat/.gitignore', 'buddy-chat/server/.env', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/server/login.js'],
      steps: [
        { say: '🆕 프로젝트 만들고 **처음 한 번**. `.git` 폴더가 생겨.', cmd: 'git init', focus: ['buddy-chat/', 'buddy-chat/.git/'] },
        { say: '🙈 비밀번호가 든 `server/.env` 는 **세이브하면 안 돼.** [[gitignore]] 파일에 `.env` 한 줄을 적으면 Git이 못 본 척해.', focus: ['buddy-chat/.gitignore', 'buddy-chat/server/.env'] },
        { say: '📦 로그인 화면 완성! 바뀐 걸 전부 담고…', cmd: 'git add .', focus: ['buddy-chat/ios/', 'buddy-chat/server/login.js'] },
        { say: '💾 메모 붙여 세이브. 이제 Claude에게 큰 일을 맡겨도 안심.', cmd: 'git commit -m "로그인 화면 추가"', focus: ['buddy-chat/.git/'] },
        { say: '😱 Claude가 `login.js` 를 고친 뒤로 로그인이 안 돼! 먼저 뭐가 바뀌었는지 봐.', cmd: 'git diff', focus: ['buddy-chat/server/login.js'] },
        { say: '↺ 마지막 세이브로 되돌리고, Claude에게 다시 차근차근 부탁하자.', cmd: { win: 'git restore server\\login.js', mac: 'git restore server/login.js' }, focus: ['buddy-chat/server/login.js'] }
      ],
      done: '세이브는 내 컴퓨터 안에 있어. 다음 레슨 **GitHub**에서 인터넷 금고에 올려서 맥에서도 이어서 해 보자.'
    },
    {
      type: 'boss',
      kicker: '보스 퀴즈',
      title: '보스 퀴즈 👑',
      body: '5문제 중 4개 이상 맞히면 배지 획득!',
      pass: 4,
      questions: [
        { q: '`git commit` 은 게임으로 치면?', options: ['게임 끄기', '세이브하기', '캐릭터 바꾸기'], answer: 1, explain: '커밋 = 메모 붙인 세이브 포인트 하나.' },
        { q: '세이브할 파일을 **고르는**(상자에 담는) 명령은?', options: ['git add', 'git log', 'git init'], answer: 0, explain: '`git add` 로 담고, `git commit` 으로 세이브.' },
        { q: 'Claude가 고친 파일을 **마지막 세이브 모습으로** 되돌리는 명령은?', options: ['git status', 'git restore 파일', 'git log'], answer: 1, explain: '`git restore` 는 세이브 안 한 변경을 버리고 마지막 세이브로 돌려놔.' },
        { q: '`/rewind` 가 있는데도 Git이 필요한 이유는?', options: ['/rewind 가 더 느려서', '/rewind 는 터미널 명령으로 바뀐 파일을 추적 못 하고, 버전 관리를 대신하지 않아서', 'Git이 Claude보다 똑똑해서'], answer: 1, explain: '공식 문서: 체크포인트는 세션용 빠른 복구, 버전 관리를 대신하지 않아.' },
        { q: '좋은 커밋 메시지는?', options: ['수정', 'asdf', '로그인 버튼 색 파랗게'], answer: 2, explain: '나중에 목록만 봐도 뭘 했는지 알 수 있게.' }
      ]
    }
  ]
};
