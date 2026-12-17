/* =========================================================
   레슨: P1-1 터미널 첫걸음
   카드 종류(type): reveal · twin · quiz · sort · tiles · terminal · path · boss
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
      back: 1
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
      body: '터미널 창 안에서 명령을 알아듣는 프로그램을 [[shell]]이라고 해. 윈도우엔 셋이나 있어. **세 장 다 눌러서** 열어 봐.',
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
      back: 4
    },
    {
      type: 'terminal',
      kicker: '실습 · 가짜 터미널',
      title: '진짜처럼 쳐보기 🎮',
      body: '이건 [[sandbox]]야. 뭘 쳐도 네 컴퓨터는 안전해. 오른쪽 폴더 그림이 실시간으로 바뀌는 걸 봐. 위쪽 버튼으로 **윈도우 ↔ 맥**을 바꿀 수 있어.',
      missions: ['m-pwd', 'm-ls', 'm-myapp']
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
