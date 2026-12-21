/* =========================================================
   레슨: P1-3 경로 완전 정복
   카드: reveal · scene · sort · quiz · cmds · quiz · reveal · terminal · tiles · typein · project · boss
   ========================================================= */
window.LESSONS = window.LESSONS || {};
window.LESSONS['p1-paths'] = {
  id: 'p1-paths',
  part: 'p1',
  title: '경로 완전 정복',
  subtitle: '어떤 폴더든 주소로 찾아가기',
  badge: { id: 'b-paths', emoji: '🧭', name: '경로 탐험가' },
  next: 'p1-two-ways',
  cards: [
    {
      type: 'reveal',
      kicker: '개념 1 · 홈 폴더',
      title: '네 컴퓨터의 진짜 주소',
      body: '연습장에선 사용자 이름을 **me** 로 썼어. 진짜 컴퓨터에선 네 **사용자 이름**이 들어가. 이 폴더를 [[home]]이라고 해. 👇 눌러서 확인해 봐.',
      front: '내 홈 폴더는 어디?',
      back: '🪟 **윈도우** `C:\\Users\\내이름`\n\n🍎 **맥** `/Users/내이름`\n\n바탕화면(Desktop)·문서(Documents)·다운로드(Downloads)가 전부 이 안에 있어. 터미널을 새로 열면 보통 여기서 시작하니까, 바로 `pwd` 를 쳐 보면 진짜 이름이 보여.\n\n☁️ 윈도우에서 OneDrive 백업을 켜 두면 바탕화면·문서가 `C:\\Users\\내이름\\OneDrive\\...` 안에 있기도 해.'
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 송장과 길 안내',
      title: '주소를 알려 주는 두 가지 방법 📮',
      body: '택배 송장에 쓰는 주소와, 옆 사람에게 말로 하는 길 안내. ▶ 를 눌러 봐.',
      ratio: 50,
      actors: {
        addr: { chip: true, e: '📮 주소', x: 50, y: 7, size: 1.1 },
        town: { box: true, e: 'me — 우리 동네 (홈)', x: 50, y: 59, w: 96, h: 76 },
        proj: { box: true, e: 'projects 아파트', x: 30, y: 65, w: 52, h: 56 },
        docs: { box: true, e: 'Documents 아파트', x: 77, y: 65, w: 36, h: 56 },
        buddy: { e: '🏠', x: 17, y: 72, label: 'buddy-chat', size: 0.9 },
        myapp: { e: '🏠', x: 43, y: 72, label: 'my-app', size: 0.9 },
        reports: { e: '🏠', x: 77, y: 72, label: 'reports', size: 0.9 },
        home: { e: '🏡', x: 50, y: 29, label: '~', size: 0.8, o: 0 },
        truck: { e: '🚚', x: 8, y: 26, size: 0.8 },
        you: { e: '🧑', x: 17, y: 86, size: 0.7, o: 0 }
      },
      frames: [
        { cap: '주소를 알려 주는 방법은 **두 가지**야. 송장에 전부 적거나, 옆 사람에게 "여기서 저기"라고 말하거나.', set: { truck: { a: 'hop' } } },
        { cap: '**택배 송장**엔 맨 꼭대기(C:)부터 끝까지 전부 써. 이게 **절대경로**야.', set: { addr: { e: '📮 C:\\Users\\me\\projects\\buddy-chat' }, truck: { x: 17, y: 52 }, buddy: { a: 'pop' } } },
        { cap: '기사님이 다른 아파트(Documents)에 있다가 출발해도…', set: { truck: { x: 77, y: 52 } } },
        { cap: '똑같은 집에 도착! 절대경로는 **어디서 출발해도 같은 곳**을 가리켜. 대신 길어.', set: { truck: { x: 17, y: 52, a: 'bounce' }, buddy: { a: 'pulse' } } },
        { cap: '이번엔 내가 **buddy-chat** 에 있어. 옆집 my-app에 가려면 "복도로 한 칸 나가서(`..`) my-app으로". 이게 **상대경로**야.', set: { truck: { o: 0 }, you: { o: 1, a: 'pop', say: 'cd ../my-app' }, addr: { e: '🗣️ ../my-app' } } },
        { cap: '`..` = 한 칸 **바깥**으로. buddy-chat에서 나오면 projects 복도야.', set: { you: { x: 30, y: 52, a: 'hop' }, proj: { a: 'pulse' } } },
        { cap: '`my-app` = 그 집으로 들어가기. 도착! 지금 위치 기준이라 **짧아**.', set: { you: { x: 43, y: 86, a: 'hop' }, myapp: { a: 'pop' } } },
        { cap: '그런데 **같은 말**을 Documents의 reports 집에서 하면 어떻게 될까?', set: { you: { x: 77, y: 86 } } },
        { cap: '`..` 로 나오면 이번엔 **Documents** 복도야…', set: { you: { x: 87, y: 62, a: 'hop' }, docs: { a: 'pulse' } } },
        { cap: '여기엔 my-app이 없어! 상대경로는 **내가 어디 서 있느냐**에 따라 뜻이 바뀌어. 그래서 헷갈리면 먼저 `pwd`.', set: { you: { a: 'shake', say: '여긴 없어!' } } },
        { cap: '`~` = **우리 동네(홈)의 별명**. 어디에 있든 `cd ~` 한 번이면 홈(me)으로 순간이동.', set: { home: { o: 1, a: 'pop' }, you: { x: 59, y: 29, a: 'hop', say: 'cd ~' }, addr: { e: '🏡 ~  =  C:\\Users\\me' } } },
        { cap: '`.` = **지금 서 있는 이 자리**. `explorer .`(맥 `open .`) = "여기 문 열어서 창으로 보여 줘".', set: { you: { x: 43, y: 86, a: 'hop' }, myapp: { a: 'pulse' }, addr: { e: '👀 explorer .  /  open .' } } }
      ],
      map: [
        ['📮 송장에 주소 전부 쓰기', '**절대경로** `C:\\Users\\me\\projects\\buddy-chat`'],
        ['🗣️ "한 칸 나가서 옆집"', '**상대경로** `../my-app`'],
        ['🚪 복도로 한 칸 나가기', '`..`'],
        ['🧍 지금 서 있는 자리', '`.`'],
        ['🏡 "우리 동네"라는 별명', '`~` (홈 폴더)']
      ],
      done: '다음 카드에서 주소를 보고 "송장식"인지 "말로 길 안내"인지 골라 봐.'
    },
    {
      type: 'sort',
      kicker: '연습 · 분류 게임',
      title: '어떤 주소일까?',
      body: '주소 카드를 알맞은 상자로 **끌어다 놓아 봐**. 힌트: **첫 글자**만 보면 돼. (폰에서는 카드 탭 → 상자 탭)',
      buckets: [
        { id: 'abs', label: '절대경로: 맨 꼭대기부터' },
        { id: 'home', label: '홈 기준: ~ 로 시작' },
        { id: 'rel', label: '상대경로: 지금 위치부터' }
      ],
      items: [
        { text: 'C:\\Users\\me\\projects', bucket: 'abs' },
        { text: '/Users/me/Documents', bucket: 'abs' },
        { text: '~/projects/buddy-chat', bucket: 'home' },
        { text: '~\\Downloads', bucket: 'home' },
        { text: 'my-app', bucket: 'rel' },
        { text: '..\\Documents', bucket: 'rel' },
        { text: './notes.txt', bucket: 'rel' }
      ],
      done: '첫 글자 규칙: **C: 나 /** → 절대, **~** → 홈 기준, **그 외**(이름, `.`, `..`) → 상대.'
    },
    {
      type: 'quiz',
      q: '`cd my-app` 이 **성공**하려면 지금 어디에 있어야 해?',
      options: ['아무 데서나 상관없어', 'my-app이 바로 안에 들어 있는 폴더 (예: projects)', 'C: 드라이브 맨 꼭대기'],
      answer: 1,
      explain: '`my-app` 은 **상대경로**라서 "지금 위치 바로 안의 my-app"이라는 뜻이야. 다른 곳에서 치면 "경로를 찾을 수 없음" 에러.',
      hint: 'Documents에서 같은 길 안내를 했다가 헤맨 장면 기억나?',
      back: 1
    },
    {
      type: 'cmds',
      kicker: '개념 2 · 이동 기호',
      title: '점 · 물결 · 슬래시로 이동하는 6가지',
      body: '전부 `cd` 하나로 하는 거야. 줄을 하나씩 눌러서 결과를 봐. 위 버튼으로 윈도우 ↔ 맥 비교도 돼.',
      cmds: [
        {
          win: 'cd ~', mac: 'cd ~', say: '**홈으로 한 번에** (`~` = 홈의 별명)',
          also: { mac: '그냥 `cd` 만 쳐도 홈으로 가' },
          out: { win: 'PS C:\\Users\\me\\projects\\my-app> cd ~\nPS C:\\Users\\me>', mac: 'me@MacBook my-app % cd ~\nme@MacBook ~ %' },
          tip: '어디서 길을 잃든 `cd ~` 면 집으로 돌아와. `~` 는 숫자 1 왼쪽 키를 Shift와 같이 눌러.'
        },
        {
          win: 'cd ..\\..', mac: 'cd ../..', say: '**두 칸 위로** (`..` 를 두 번)',
          also: { win: '`cd ../..` 도 같은 뜻 (PowerShell은 `/` 도 알아들어)' },
          out: { win: 'PS C:\\Users\\me\\projects\\my-app> cd ..\\..\nPS C:\\Users\\me>', mac: 'me@MacBook my-app % cd ../..\nme@MacBook ~ %' },
          tip: '`..` 하나 = 한 칸. 세 칸이면 `../../..`.'
        },
        {
          win: 'cd ..\\buddy-chat', mac: 'cd ../buddy-chat', say: '**옆 폴더로** (나갔다가 바로 들어가기)',
          out: { win: 'PS C:\\Users\\me\\projects\\my-app> cd ..\\buddy-chat\nPS C:\\Users\\me\\projects\\buddy-chat>', mac: 'me@MacBook my-app % cd ../buddy-chat\nme@MacBook buddy-chat %' },
          tip: '"복도로 나가서 옆집" 그대로야.'
        },
        {
          win: 'cd projects\\my-app', mac: 'cd projects/my-app', say: '**여러 칸 한 번에 들어가기**',
          out: { win: 'PS C:\\Users\\me> cd projects\\my-app\nPS C:\\Users\\me\\projects\\my-app>', mac: 'me@MacBook ~ % cd projects/my-app\nme@MacBook my-app %' },
          tip: '칸마다 이름 몇 글자 + **Tab**([[tabcomplete]])을 누르면 오타 없이 끝까지 가.'
        },
        {
          win: 'cd C:\\Users\\me\\projects', mac: 'cd /Users/me/projects', say: '**절대경로로 순간이동** (어디서 쳐도 같은 곳)',
          out: { win: 'PS C:\\Users\\me\\Documents> cd C:\\Users\\me\\projects\nPS C:\\Users\\me\\projects>', mac: 'me@MacBook Documents % cd /Users/me/projects\nme@MacBook projects %' },
          tip: '길지만 확실해. 설명서나 문서에 경로를 적을 때 많이 써. 맨 앞 `C:` 는 [[drive]] 이름이야.'
        },
        {
          win: 'cd \\', mac: 'cd /', say: '**맨 꼭대기로** ([[root]])',
          also: { win: '`cd C:\\` 도 같은 곳' },
          out: { win: 'PS C:\\Users\\me> cd \\\nPS C:\\>', mac: 'me@MacBook ~ % cd /\nme@MacBook / %' },
          tip: '구경만 하고 `cd ~` 로 돌아와. 꼭대기엔 시스템 파일이 있어서 만질 일이 없어.'
        }
      ]
    },
    {
      type: 'quiz',
      q: '지금 `C:\\Users\\me\\projects\\my-app` 에 있어. `cd ..\\..` 를 치면 어디로 가?',
      options: ['C:\\Users\\me\\projects', 'C:\\Users\\me', 'C:\\'],
      answer: 1,
      explain: '`..` 한 번 = projects, 두 번 = **me**(홈). 한 칸씩 바깥으로 나가.',
      hint: '`..` 하나가 한 칸이야. 두 번 세어 봐.',
      back: 4
    },
    {
      type: 'reveal',
      kicker: '개념 3 · 띄어쓰기',
      title: '폴더 이름에 띄어쓰기가 있으면?',
      body: '터미널은 **띄어쓰기로 단어를 나눠.** 그래서 이름 속 띄어쓰기가 말썽이야. 👇 눌러 봐.',
      front: 'cd fx notes 를 치면?',
      back: '터미널 귀엔 이렇게 들려: "**fx** 로 가. 그리고 **notes**…? 이건 뭐지?" → 에러!\n\n✅ **따옴표로 묶기**: `cd "fx notes"` (윈도우·맥 둘 다)\n\n🍎 맥에서 Tab 자동완성을 쓰면 `fx\\ notes` 처럼 띄어쓰기 앞에 `\\` 를 붙여 줘. 같은 뜻이야.\n\n💡 그래서 새 폴더 이름은 띄어쓰기 대신 `-` 를 써 (예: `buddy-chat`).'
    },
    {
      type: 'terminal',
      kicker: '실습 · 가짜 터미널',
      title: '경로로 순간이동하기',
      body: '**projects/buddy-chat** 안에서 시작해. 오른쪽 폴더 그림을 보면서 미션 5개를 깨 봐. 막히면 힌트 버튼!',
      start: 'projects/buddy-chat',
      seed: [
        { p: 'projects/buddy-chat', dir: true },
        { p: 'projects/my-app', dir: true },
        { p: 'Documents/reports', dir: true },
        { p: 'Documents/fx notes', dir: true }
      ],
      missions: ['pa-home', 'pa-abs', 'pa-up2', 'pa-rel', 'pa-space']
    },
    {
      type: 'tiles',
      kicker: '꿀팁 · 경로 쉽게 얻기',
      title: '긴 경로, 손으로 다 치지 마',
      body: '경로를 오타 없이 얻는 방법 3가지야. **세 장 다 눌러서** 열어 봐.',
      tiles: [
        {
          emoji: '⌨️', name: 'Tab 자동완성', ribbon: '제일 많이 씀', rec: true,
          back: '이름 앞 몇 글자만 치고 **Tab** 키.\n\n`cd Doc` + Tab → `cd Documents`\n\n칸마다 Tab을 누르면 긴 경로도 오타 없이 끝까지 가. 띄어쓰기 있는 이름도 알아서 따옴표나 `\\` 를 붙여 줘.'
        },
        {
          emoji: '🖱️', name: '끌어다 놓기',
          back: '탐색기나 Finder에서 폴더를 **터미널 창 위로 끌어다 놓으면** 그 폴더의 전체 경로가 입력돼.\n\n`cd ` (띄어쓰기까지) 먼저 치고 끌어다 놓으면 바로 Enter만 누르면 돼.'
        },
        {
          emoji: '📋', name: '경로 복사',
          back: '🪟 탐색기에서 폴더 **우클릭 → 경로로 복사** (윈도우 11 단축키 `Ctrl+Shift+C`). 따옴표까지 같이 복사돼서 띄어쓰기가 있어도 안전해.\n\n🍎 Finder에서 폴더를 고르고 `Option+Cmd+C` (경로 이름 복사).'
        }
      ],
      after: '복사한 경로는 `cd ` 뒤에 붙여 넣으면 돼. 붙여 넣기는 윈도우 `Ctrl+V`(또는 우클릭), 맥 `Cmd+V`.'
    },
    {
      type: 'typein',
      kicker: '복습 · 직접 쳐보기',
      title: '상황 보고 경로 치기',
      body: '보기 없이 **직접** 쳐 봐. 위 버튼으로 윈도우 ↔ 맥 기준을 바꿀 수 있어.',
      items: [
        { q: '🏡 지금 어디에 있든 **홈 폴더**로 한 번에 돌아가.', win: ['cd ~', 'cd $home'], mac: ['cd ~', 'cd'], hint: '홈의 별명은 물결표!', praise: '길 잃으면 이거 하나면 돼.' },
        { q: '⬆️ `projects\\my-app` 안이야. **두 칸 위**(홈)로 한 줄에 올라가.', win: ['cd ..\\..', 'cd ../..', 'cd ..\\..\\', 'cd ../../'], mac: ['cd ../..', 'cd ../../'], hint: '`..` 두 번, 사이에 구분 기호', praise: '`..` 하나 = 한 칸!' },
        { q: '↔️ `projects\\my-app` 안이야. 옆집 **buddy-chat** 으로 바로 가.', win: ['cd ..\\buddy-chat', 'cd ../buddy-chat', 'cd ..\\buddy-chat\\', 'cd ../buddy-chat/'], mac: ['cd ../buddy-chat', 'cd ../buddy-chat/'], hint: '복도로 나가서(`..`) 옆집으로', praise: '상대경로 마스터!' },
        { q: '🧭 어디서 쳐도 통하게, **홈 아래 projects** 로 가. (홈 별명 사용)', win: ['cd ~\\projects', 'cd ~/projects', 'cd ~\\projects\\', 'cd ~/projects/'], mac: ['cd ~/projects', 'cd ~/projects/'], hint: '`~` 다음에 구분 기호, 그다음 projects', praise: '짧고 어디서나 통해. 제일 실용적인 방법이야.' },
        { q: '📌 **절대경로**로 my-app에 가. (사용자 이름은 me)', win: ['cd c:\\users\\me\\projects\\my-app', 'cd c:/users/me/projects/my-app'], mac: ['cd /Users/me/projects/my-app'], hint: '맨 꼭대기부터 전부. 윈도우는 C:, 맥은 /', praise: '길지만 확실해.' },
        { q: '📂 띄어쓰기 있는 폴더 **fx notes** 로 들어가.', win: ['cd "fx notes"', "cd 'fx notes'", 'cd ".\\fx notes"', "cd '.\\fx notes'"], mac: ['cd "fx notes"', "cd 'fx notes'", 'cd fx\\ notes'], hint: '따옴표로 이름을 묶어!', praise: '띄어쓰기 함정 통과!' }
      ]
    },
    {
      type: 'project',
      title: '버디챗에서 경로 쓰기: 파일을 정확히 가리키기',
      body: '버디챗을 만들다 보면 "어느 파일?"이 계속 나와. 단계를 눌러 가며 **경로로 정확히 말하는 법**을 봐.',
      tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/README.md', 'buddy-chat/docs/', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/server/package.json', 'buddy-chat/server/src/', 'buddy-chat/server/src/index.js'],
      steps: [
        { say: '버디챗 폴더로 이동. **홈 기준 경로**라 어디서 쳐도 통해.', cmd: 'cd ~/projects/buddy-chat', focus: ['buddy-chat/'] },
        { say: 'Claude Code는 **연 폴더(buddy-chat)를 기준**으로 일해. 그래서 Claude에게 파일을 말할 땐 이 폴더 기준 **상대경로**가 제일 정확해.\n\n❌ "서버 파일 고쳐줘" → 어느 파일?\n✅ "`server/src/index.js` 에 메시지 길이 제한 넣어줘"', focus: ['buddy-chat/server/src/index.js'] },
        { say: 'Claude Code 입력창에서 `@` 를 치면 파일 이름 자동완성이 떠. `@server/src/index.js` 처럼 파일을 콕 집어서 대화에 붙일 수 있어 (공식 문서: @로 파일 참조).', focus: ['buddy-chat/server/src/index.js'] },
        { say: '서버를 켤 땐 **package.json이 있는 폴더**에서 쳐야 해. buddy-chat에서 바로 `npm run dev` 를 치면 package.json을 못 찾는다는 에러(ENOENT)가 나. 그래서 먼저 server로 들어가.', cmd: 'cd server', focus: ['buddy-chat/server/package.json'] },
        { say: '이제 `npm run dev` 가 server 폴더의 package.json을 찾아서 서버를 켜.', cmd: 'npm run dev', focus: ['buddy-chat/server/'] },
        { say: '🍎 맥에서 이어서 할 때: 절대경로는 컴퓨터마다 달라 (🪟 `C:\\Users\\내이름\\projects\\buddy-chat` / 🍎 `/Users/내이름/projects/buddy-chat`). 하지만 상대경로 `server/src/index.js` 는 **두 컴퓨터에서 똑같아.** 그래서 CLAUDE.md나 문서엔 상대경로로 적어.', focus: ['buddy-chat/CLAUDE.md'] }
      ],
      done: '이제 어떤 파일이든 주소로 정확히 가리킬 수 있어. 다음 레슨(준비 중) **Claude Code 두 가지 사용법**에서 이 폴더를 Claude로 직접 열어 볼 거야.'
    },
    {
      type: 'boss',
      kicker: '보스 퀴즈',
      title: '보스 퀴즈 👑',
      body: '5문제 중 4개 이상 맞히면 배지 획득!',
      pass: 4,
      questions: [
        { q: '절대경로의 특징은?', options: ['지금 위치에 따라 뜻이 바뀐다', '맨 꼭대기부터 적어서 어디서 봐도 같은 곳이다', '~ 로만 시작한다'], answer: 1, explain: '송장 주소처럼 처음부터 끝까지 다 적어서, 어디서 출발해도 같은 곳에 도착해.' },
        { q: '`~` 의 뜻은?', options: ['한 칸 위 폴더', '지금 폴더', '홈 폴더 (C:\\Users\\내이름 · /Users/내이름)'], answer: 2, explain: '`~` 는 홈 폴더의 별명. 윈도우 PowerShell·맥 둘 다 알아들어.' },
        { q: 'projects 안에 있어. `cd ../Documents` 를 치면?', options: ['projects 안의 Documents로 간다', '홈(me) 안의 Documents로 간다', '무조건 에러가 난다'], answer: 1, explain: '`..` 로 홈(me)에 나간 다음, 거기 있는 Documents로 들어가.' },
        { q: '이름에 띄어쓰기가 있는 폴더 "fx notes" 로 들어가는 올바른 방법은?', options: ['cd fx notes', 'cd "fx notes"', 'cd fx-notes'], answer: 1, explain: '따옴표로 묶어야 한 이름으로 알아들어. `fx-notes` 는 아예 다른 이름이야.' },
        { q: 'Claude Code에게 버디챗 서버 파일 수정을 부탁할 때 가장 정확한 말은?', options: ['"서버 파일 고쳐줘"', '"server/src/index.js 에 메시지 길이 제한 넣어줘"', '"그거 고쳐줘"'], answer: 1, explain: 'buddy-chat 폴더 기준 **상대경로**로 파일을 콕 집으면 Claude가 헷갈리지 않아.' }
      ]
    }
  ]
};
