/* =========================================================
   레슨: P1-1 터미널 첫걸음
   카드 종류(type): reveal · scene · twin · quiz · sort · tiles · terminal · path · project · boss
   글 안에서: **굵게**, `코드`, [[용어키]], 빈 줄 = 문단, "- " = 목록, ``` = 복사 가능한 코드
   ========================================================= */
window.LESSONS = window.LESSONS || {};
window.LESSONS['p1-first-steps'] = {
  id: 'p1-first-steps',
  part: 'p1',
  title: '터미널 첫걸음',
  subtitle: '검은 창이랑 친해지기',
  badge: { id: 'b-first-steps', emoji: '🐣', name: '터미널 첫걸음' },
  next: 'p1-commands',
  cards: [
    {
      type: 'reveal',
      kicker: '개념 1 · 터미널',
      title: '터미널이 뭐야?',
      body: '[[terminal]]은 컴퓨터한테 **글자로** 일을 시키는 창이야.\n\n엑셀로 비유하면 딱 와닿아. 👇 카드를 눌러서 뒤집어 봐.',
      front: '엑셀로 비유하면?',
      back: '🖱️ 리본 메뉴에서 **[합계] 버튼 누르기** = [[gui]]\n\n⌨️ 수식 입력줄에 **=SUM(A1:A9) 치기** = [[cli]]\n\n결과는 똑같아. 터미널은 "수식 입력줄만 있는 엑셀"이라고 생각하면 돼.'
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 식당 비유',
      title: '터미널은 "말로 하는 주문"이야 🍜',
      body: '식당에서 밥 시키는 장면으로 보자. ▶ 를 눌러 봐.',
      ratio: 44,
      actors: {
        hall: { box: true, e: '🍽️ 식당 홀', x: 35, y: 50, w: 66, h: 90 },
        kitchen: { box: true, e: '🔥 주방 = 컴퓨터', x: 84, y: 50, w: 28, h: 90 },
        you: { e: '🧑', x: 10, y: 66, label: '나' },
        kiosk: { e: '📱', x: 30, y: 36, label: '키오스크', size: 0.9 },
        counter: { e: '🛎️', x: 54, y: 74, label: '주문 카운터', size: 0.7, o: 0 },
        staff: { e: '🤵', x: 54, y: 42, label: '직원', o: 0 },
        order: { chip: true, e: '짜장면 곱빼기 1', x: 54, y: 22, o: 0 },
        chef: { e: '👨‍🍳', x: 84, y: 64, label: '요리사' },
        dish: { e: '🍜', x: 84, y: 36, o: 0 }
      },
      frames: [
        { cap: '여기는 식당이야. 음식을 시키는 방법이 **두 가지** 있어.', set: { you: { a: 'hop' } } },
        { cap: '① **키오스크**: 화면을 눌러서 주문해. 메뉴 → 면류 → 짜장면 → 곱빼기 → 결제…', set: { you: { x: 20, y: 58 }, kiosk: { a: 'pulse', say: '메뉴 › 면류 › 짜장면' } } },
        { cap: '그림 보고 따라 누르면 되니까 처음 와도 쉬워. 대신 누를 게 많아. 이게 **GUI**(눌러서 쓰는 화면)야.', set: { kiosk: { a: 'shake', say: '곱빼기? 결제할까요?' } } },
        { cap: '주문이 주방(=컴퓨터)으로 가고… 요리 완성!', set: { chef: { a: 'bounce' }, dish: { o: 1, a: 'pop' } } },
        { cap: '결과물이 내 앞으로 와.', set: { dish: { x: 14, y: 40 }, you: { a: 'hop' } } },
        { cap: '② 이번엔 **직원에게 말로** 주문해 볼게.', set: { dish: { o: 0, x: 84, y: 36 }, you: { x: 10, y: 66 }, staff: { o: 1, a: 'pop' }, counter: { o: 1 }, kiosk: { o: 0.3, x: 16, y: 26 } } },
        { cap: '메뉴 이름만 알면 **한 문장**으로 끝! 이렇게 글자로 시키는 게 **CLI**야. 이 주문 카운터가 바로 **터미널** 창이고.', set: { you: { x: 32, y: 66, say: '짜장면 곱빼기 하나요!' } } },
        { cap: '말을 알아듣고 주방에 전해 주는 직원 = **셸**. 윈도우에선 PowerShell, 맥에선 zsh라는 직원이 일해.', set: { staff: { a: 'bounce', say: '네! 주방에 전할게요' }, order: { o: 1 } } },
        { cap: '주문 쪽지가 주방으로 날아가고…', set: { order: { x: 84, y: 22 }, chef: { a: 'bounce' } } },
        { cap: '똑같은 짜장면 완성! **결과는 같고, 시키는 방법만 달라.**', set: { order: { o: 0 }, dish: { o: 1, x: 40, y: 50, a: 'pop' }, you: { a: 'hop' } } },
        { cap: '그런데 메뉴에 **없는 걸** 말하면?', set: { dish: { o: 0 }, you: { say: '짬뽕피자 주세요!' } } },
        { cap: '직원이 "그런 메뉴 없어요" 하고 알려 줘. 터미널의 빨간 **에러** 글씨가 바로 이거야. 혼나는 게 아니라 **안내**일 뿐!', set: { staff: { a: 'shake', say: '그런 메뉴는 없는데요? 🙅' } } }
      ],
      map: [
        ['📱 키오스크 화면 누르기', '🖱️ **GUI** — 마우스로 클릭'],
        ['🗣️ 말로 한 문장 주문', '⌨️ **CLI** — 명령어 입력'],
        ['🛎️ 주문 카운터', '🪟 **터미널** 창'],
        ['🤵 말 알아듣는 직원', '🐚 **셸** (PowerShell · zsh)'],
        ['🔥 주방', '💻 **컴퓨터**'],
        ['🙅 "그런 메뉴 없어요"', '🟥 **에러 메시지** (안내일 뿐!)']
      ],
      done: '다음 카드에서 "키오스크 방식"과 "말로 주문 방식"을 진짜로 나란히 해 볼 거야.'
    },
    {
      type: 'twin',
      kicker: '개념 2 · GUI vs CLI',
      title: '같은 일, 두 가지 방법',
      body: '두 창은 **같은 projects 폴더**를 보고 있어. 왼쪽은 마우스로, 오른쪽은 글자로 폴더를 하나씩 만들어 봐.'
    },
    {
      type: 'quiz',
      q: 'CLI로 폴더를 만들 때 필요한 건?',
      options: ['마우스 우클릭 메뉴', '명령어 한 줄 (예: mkdir report)', '파일을 드래그 앤 드롭'],
      answer: 1,
      explain: 'CLI = Command Line Interface. **글자 명령어 한 줄**이면 끝! 마우스는 필요 없어.',
      hint: 'CLI의 L은 Line(줄)이야. 마우스를 쓰는 건 GUI 쪽이었지?',
      back: 2
    },
    {
      type: 'sort',
      kicker: '연습 · 분류 게임',
      title: 'GUI일까, CLI일까?',
      body: '카드를 알맞은 상자로 **끌어다 놓아 봐**. (폰에서는 카드 탭 → 상자 탭)',
      buckets: [
        { id: 'gui', label: '🖱️ GUI — 눌러서' },
        { id: 'cli', label: '⌨️ CLI — 쳐서' }
      ],
      items: [
        { text: '바탕화면 아이콘 더블클릭', bucket: 'gui' },
        { text: '터미널에 claude 입력', bucket: 'cli' },
        { text: '파일을 휴지통으로 드래그', bucket: 'gui' },
        { text: 'cd projects 입력', bucket: 'cli' },
        { text: 'Claude 데스크톱 앱에서 버튼 클릭', bucket: 'gui' },
        { text: 'git commit 입력', bucket: 'cli' }
      ],
      done: '완벽해! 참고로 Claude Code는 **둘 다** 있어: 데스크톱 앱(GUI)과 터미널 버전(CLI).'
    },
    {
      type: 'tiles',
      kicker: '개념 3 · 셸',
      title: '윈도우의 터미널 3형제',
      body: '터미널 창 안에서 명령을 알아듣는 프로그램을 [[shell]]이라고 해. 식당 비유로 치면 **말투가 조금씩 다른 직원 3명**이야. 윈도우엔 셋이나 있어. **세 장 다 눌러서** 열어 봐.',
      tiles: [
        {
          emoji: '💙', name: 'PowerShell', ribbon: '너는 이거!', rec: true,
          back: '윈도우 기본 · 현역.\n\n화면에 `PS C:\\Users\\이름>` 처럼 **PS**가 보여.\n\nClaude Code 공식 설치 명령도 PowerShell용이 있어. 이 앱의 윈도우 명령어도 전부 PowerShell 기준.'
        },
        {
          emoji: '⬛', name: 'CMD', ribbon: '',
          back: '예전부터 있던 "명령 프롬프트".\n\n`C:\\Users\\이름>` 처럼 **PS가 없어**.\n\n오래된 설명서에 자주 나와. 지금은 몰라도 괜찮아.'
        },
        {
          emoji: '🧡', name: 'Git Bash', ribbon: '',
          back: 'Git을 설치하면 같이 오는 **맥 스타일** 셸.\n\n네가 직접 칠 일은 적어. 대신 깔려 있으면 Claude Code가 명령을 실행할 때 이걸 쓸 수 있어 (공식 문서: 설치는 선택).\n\n네 PC에는 이미 깔려 있어!'
        }
      ],
      after: '🍎 **맥은?** 기본 "터미널" 앱 하나면 돼. 안에서 [[zsh]]라는 셸이 돌아가.'
    },
    {
      type: 'quiz',
      q: '화면에 `PS C:\\Users\\me>` 가 보여. 지금 어떤 셸이야?',
      options: ['CMD', 'PowerShell', 'Git Bash'],
      answer: 1,
      explain: '앞에 **PS**가 붙으면 PowerShell! (공식 설치 문서도 이렇게 구분하라고 알려줘.)',
      hint: '맨 앞 두 글자 PS가 힌트야. 3형제 카드를 다시 열어 봐.',
      back: 5
    },
    {
      type: 'terminal',
      kicker: '실습 · 가짜 터미널',
      title: '진짜처럼 쳐보기 🎮',
      body: '이건 [[sandbox]]야. 뭘 쳐도 네 컴퓨터는 안전해. 오른쪽 폴더 그림이 실시간으로 바뀌는 걸 봐. 위쪽 버튼으로 **윈도우 ↔ 맥**을 바꿀 수 있어.',
      missions: ['m-pwd', 'm-ls', 'm-myapp']
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 택배 비유',
      title: '경로는 폴더의 "택배 주소" 📮',
      body: '택배 주소 쓰는 법을 알면 경로는 끝이야. ▶ 를 눌러 봐.',
      ratio: 48,
      actors: {
        addr: { chip: true, e: '📮 주소:', x: 50, y: 7, size: 1.2 },
        city: { box: true, e: 'C: — 도시 (드라이브)', x: 50, y: 57, w: 96, h: 82, o: 0 },
        gu: { box: true, e: 'Users — 구', x: 55, y: 61, w: 85, h: 68, o: 0 },
        dong: { box: true, e: 'me — 동 (네 이름)', x: 60, y: 65, w: 74, h: 55, o: 0 },
        apt: { box: true, e: 'projects — 아파트', x: 65, y: 69, w: 62, h: 42, o: 0 },
        ho: { box: true, e: 'my-app — 호실', x: 70, y: 74, w: 48, h: 24, o: 0 },
        truck: { e: '🚚', x: 8, y: 40, size: 0.8 },
        pkg: { e: '📦', x: 84, y: 76, size: 0.7, o: 0 },
        pin: { e: '📍', x: 70, y: 72, size: 0.7, o: 0 },
        walker: { e: '🚶', x: 60, y: 77, size: 0.7, o: 0 }
      },
      frames: [
        { cap: '택배 보낼 때 주소를 **큰 곳 → 작은 곳** 순서로 쓰지? 컴퓨터 폴더도 똑같아.', set: { truck: { a: 'hop' } } },
        { cap: '**C:** = 도시. 컴퓨터에서 제일 큰 단위(드라이브)야.', set: { city: { o: 1, a: 'pop' }, addr: { e: '📮 C:' }, truck: { x: 8, y: 54 } } },
        { cap: '**Users** = 구. 이 컴퓨터를 쓰는 사람들이 모여 사는 동네.', set: { gu: { o: 1, a: 'pop' }, addr: { e: '📮 C:\\Users' }, truck: { x: 19, y: 60 } } },
        { cap: '**me** = 동. **너의** 동네야. 실제론 네 사용자 이름이 들어가.', set: { dong: { o: 1, a: 'pop' }, addr: { e: '📮 C:\\Users\\me' }, truck: { x: 30, y: 65 } } },
        { cap: '**projects** = 아파트. 앱 폴더들을 모아 두는 곳.', set: { apt: { o: 1, a: 'pop' }, addr: { e: '📮 C:\\Users\\me\\projects' }, truck: { x: 41, y: 70 } } },
        { cap: '도착! 📦 이 한 줄 주소가 바로 **경로**야. 윈도우는 칸 사이를 `\\`(역슬래시)로 나눠.', set: { ho: { o: 1, a: 'pop' }, addr: { e: '📮 C:\\Users\\me\\projects\\my-app' }, truck: { x: 56, y: 77, a: 'bounce' }, pkg: { o: 1, a: 'pop' } } },
        { cap: '🍎 맥은 도시 이름(C:) 없이 `/` 하나로 시작하고, 칸 구분도 `/`. 방향만 반대야!', set: { addr: { e: '🍎 /Users/me/projects/my-app' }, city: { e: '/ — 맥은 여기서 시작', a: 'pulse' } } },
        { cap: '`pwd` = 지도앱의 📍**내 위치** 버튼. "나 지금 어느 주소에 있어?"를 알려 줘.', set: { truck: { o: 0 }, pkg: { o: 0 }, pin: { o: 1, a: 'bounce', say: '지금 여기!' }, walker: { o: 1 } } },
        { cap: '`cd ..` = 한 칸 **바깥**(큰 쪽)으로 나가기. 호실에서 나와 아파트 복도로!', set: { pin: { o: 0 }, walker: { x: 82, y: 54, a: 'hop', say: 'cd ..' }, addr: { e: '🍎 /Users/me/projects' }, ho: { a: 'pulse' } } },
        { cap: '`cd my-app` = 그 이름의 방으로 **걸어 들어가기**. 움직일 때마다 주소가 바뀌는 것 봤지?', set: { walker: { x: 60, y: 77, a: 'hop', say: 'cd my-app' }, addr: { e: '🍎 /Users/me/projects/my-app' } } }
      ],
      map: [
        ['🏙️ 도시 › 구 › 동 › 아파트 › 호실', '📁 C: › Users › me › projects › my-app'],
        ['📮 택배 주소 한 줄', '🧭 **경로** `C:\\Users\\me\\projects\\my-app`'],
        ['📍 지도앱 "내 위치"', '`pwd`'],
        ['🚶 방으로 걸어 들어가기', '`cd 폴더이름`'],
        ['🚪 한 칸 밖으로 나가기', '`cd ..`']
      ],
      done: '이제 네 손으로 주소를 만들어 볼 차례야. 👇 다음 카드!'
    },
    {
      type: 'path',
      kicker: '개념 4 · 경로',
      title: '폴더의 주소 = 경로',
      body: '폴더마다 주소가 있어. 이걸 [[path]]라고 해. 왼쪽 폴더를 눌러서 **my-app의 주소**를 만들어 봐. 윈도우와 맥이 어떻게 다른지 비교해 봐.'
    },
    {
      type: 'project',
      title: '버디챗 1단계: 프로젝트 폴더 만들기',
      body: '지금까지 배운 걸로 **채팅앱 "버디챗"**의 첫 단추를 끼워 보자. 버튼을 눌러 한 단계씩 진행해. 왼쪽 폴더 그림이 같이 바뀌어.',
      tree: [],
      steps: [
        { say: '버디챗을 만들기로 했어! 어떤 앱이든 첫 단계는 **폴더 만들기**야. **앱 하나 = 폴더 하나.** 먼저 터미널을 열고 지금 어디인지 확인.', cmd: 'pwd' },
        { say: '모든 앱을 모아둘 **projects** 폴더로 이동.', cmd: 'cd projects' },
        { say: '버디챗 폴더 만들기. 이름엔 띄어쓰기 대신 **-** 를 써.', cmd: 'mkdir buddy-chat', add: ['buddy-chat/'] },
        { say: '들어가기. 이제 이 폴더의 **경로**가 버디챗의 주소야.\n\n🪟 `C:\\Users\\me\\projects\\buddy-chat`\n🍎 `/Users/me/projects/buddy-chat`', cmd: 'cd buddy-chat', focus: ['buddy-chat/'] },
        { say: '🤖 나중에 Claude Code를 쓸 때도 **이 폴더를 골라서** 열어야 해. Claude는 연 폴더 안의 파일을 보고 일하거든. 엉뚱한 폴더(예: 바탕화면)에서 열면 버디챗 파일을 못 찾아.', focus: ['buddy-chat/'] }
      ],
      done: '다음 레슨 **기본 명령어 10개**에서 버디챗의 뼈대(ios · server · docs)를 세울 거야.'
    },
    {
      type: 'boss',
      kicker: '보스 퀴즈',
      title: '보스 퀴즈 👑',
      body: '4문제 중 3개 이상 맞히면 배지 획득!',
      pass: 3,
      questions: [
        {
          q: '터미널을 한 문장으로 설명하면?',
          options: ['컴퓨터에게 글자로 일을 시키는 창', '인터넷 브라우저의 한 종류', '파일 압축 프로그램'],
          answer: 0,
          explain: '마우스 대신 **글자 명령어**로 컴퓨터를 다루는 창이야.'
        },
        {
          q: '"나 지금 어느 폴더야?" 를 확인하는 명령어는?',
          options: ['ls', 'pwd', 'cd'],
          answer: 1,
          explain: 'pwd = print working directory. ls는 "안에 뭐 있어?", cd는 "이동해".'
        },
        {
          q: '윈도우 경로에서 폴더를 구분하는 기호는?',
          options: ['/ (슬래시)', '\\ (역슬래시)', '| (세로줄)'],
          answer: 1,
          explain: '윈도우는 `C:\\Users\\me`, 맥은 `/Users/me`. 방향이 반대야!'
        },
        {
          q: 'projects 폴더 안에서 my-app 폴더로 **들어가는** 명령은?',
          options: ['mkdir my-app', 'cd my-app', 'open my-app'],
          answer: 1,
          explain: 'cd = change directory(폴더 이동). mkdir은 "만들기"야.'
        }
      ]
    }
  ]
};
