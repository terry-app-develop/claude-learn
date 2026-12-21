/* =========================================================
   레슨: P1-4 Claude Code 두 가지 사용법
   출처: code.claude.com/docs/en/desktop · desktop-quickstart · setup · quickstart · interactive-mode (2026-12-21 대조)
   카드: reveal · scene · sort · quiz · reveal · cmds · quiz · terminal · typein · tiles · project · boss
   ========================================================= */
window.LESSONS = window.LESSONS || {};
window.LESSONS['p1-two-ways'] = {
  id: 'p1-two-ways',
  part: 'p1',
  title: 'Claude Code 두 가지 사용법',
  subtitle: '데스크톱 앱과 터미널, 같은 Claude 다른 문',
  badge: { id: 'b-two-ways', emoji: '🚪', name: '두 문 열쇠' },
  next: 'p2-permissions',
  cards: [
    {
      type: 'reveal',
      kicker: '개념 1 · 두 가지 문',
      title: 'Claude Code는 하나, 쓰는 방법은 둘',
      body: '[[claudecode]]를 쓰는 길은 크게 두 가지야. 사실 너는 **이미 하나를 쓰고 있어.** 👇 눌러서 확인해 봐.',
      front: '두 가지 방법은?',
      back: '🖥️ **데스크톱 앱의 Code 탭** ([[desktopapp]])\n지금 이 학습 앱을 만들고 있는 바로 그 화면! 버튼과 창으로 써.\n\n⌨️ **터미널(CLI)**\n검은 창에서 프로젝트 폴더로 들어가 `claude` 라고 치면 시작해.\n\n둘 다 **같은 Claude Code**야. 들어가는 문만 달라.'
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 식당 비유',
      title: '같은 식당, 정문과 뒷문 🚪',
      body: '주방은 하나인데 문이 두 개인 식당이야. ▶ 를 눌러 봐.',
      ratio: 50,
      actors: {
        shop: { box: true, e: 'Claude Code 식당', x: 50, y: 55, w: 96, h: 84 },
        hall: { box: true, e: '손님 홀', x: 38, y: 60, w: 40, h: 66 },
        kitchen: { box: true, e: '주방 = Claude Code', x: 78, y: 60, w: 36, h: 66 },
        front: { e: '🚪', x: 9, y: 40, label: '정문', size: 0.9 },
        back: { e: '🚪', x: 9, y: 80, label: '뒷문', size: 0.9 },
        you: { e: '🧑', x: 3, y: 22, size: 0.7, o: 0 },
        pro: { e: '🧑‍💻', x: 3, y: 66, size: 0.7, o: 0 },
        menu: { e: '📋', x: 40, y: 46, label: '변경 비교 화면', size: 0.8, o: 0 },
        chef: { e: '👩‍🍳', x: 78, y: 70, label: '요리사', size: 0.9 },
        book: { e: '📒', x: 87, y: 42, label: 'CLAUDE.md', size: 0.7 },
        ticket: { chip: true, e: '주문서', x: 40, y: 72, o: 0 }
      },
      frames: [
        { cap: '여기는 **Claude Code 식당**이야. 요리하는 주방은 **하나**, 들어오는 문은 **두 개**.', set: { chef: { a: 'bounce' } } },
        { cap: '**정문 = 데스크톱 앱의 Code 탭.** 버튼과 메뉴판이 있어서 처음 온 손님도 편해.', set: { you: { o: 1, x: 18, y: 40, a: 'hop', say: '+ New, 폴더 고르기' }, front: { a: 'pulse' } } },
        { cap: '홀에서는 Claude가 바꾼 걸 **눈으로 비교**하고 클릭으로 의견을 달 수 있어. 여러 창을 나란히 띄워 놓고 일하기도 좋아.', set: { you: { x: 27, y: 52 }, menu: { o: 1, a: 'pop' } } },
        { cap: '주문서가 주방으로 들어가면…', set: { ticket: { o: 1, a: 'pop' } } },
        { cap: '요리사(Claude)가 요리 시작!', set: { ticket: { x: 70, y: 52 }, chef: { a: 'bounce' } } },
        { cap: '**뒷문 = 터미널.** 검은 창에서 `cd` 로 폴더에 들어가 `claude` 한 마디면 입장.', set: { ticket: { o: 0, x: 40, y: 72 }, menu: { o: 0.35 }, pro: { o: 1, x: 18, y: 80, a: 'hop', say: 'claude' }, back: { a: 'pulse' } } },
        { cap: '단골·전문가용 문이야. 한 번만 묻고 끝내기(`claude -p`)처럼 **다른 명령과 이어 붙이기** 좋아.', set: { pro: { x: 40, y: 80 } } },
        { cap: '어느 문으로 와도 **같은 주방, 같은 요리사.** 레시피 노트(`CLAUDE.md`)와 설정도 **같이** 써.', set: { pro: { x: 60, y: 80, a: 'hop' }, you: { x: 50, y: 40, a: 'hop' }, book: { a: 'pulse' }, chef: { a: 'bounce' } } },
        { cap: '그러니까 고르는 기준은 **"어떤 문이 편하냐"**뿐이야. 섞어 써도 돼.', set: { you: { say: '나는 정문!' }, pro: { say: '난 뒷문!' } } }
      ],
      map: [
        ['🚪 정문 (메뉴판·버튼)', '🖥️ **데스크톱 앱 Code 탭**'],
        ['🚪 뒷문 (말 한 마디로 입장)', '⌨️ **터미널**에서 `claude`'],
        ['👩‍🍳 주방·요리사', '🤖 **Claude Code** (둘 다 같은 것)'],
        ['📒 레시피 노트', '`CLAUDE.md` · 설정 (둘이 같이 씀)'],
        ['📋 접시 비교해 보기', '[[diff]] 화면 (데스크톱 앱)']
      ],
      done: '다음 카드에서 "어느 문에서 되는 일인지" 골라 봐.'
    },
    {
      type: 'sort',
      kicker: '연습 · 분류 게임',
      title: '어느 문에서 되는 일일까?',
      body: '카드를 알맞은 상자로 **끌어다 놓아 봐**. 공식 문서의 비교표 기준이야. (폰에서는 카드 탭 → 상자 탭)',
      buckets: [
        { id: 'desk', label: '데스크톱 앱만' },
        { id: 'both', label: '둘 다 돼' },
        { id: 'cli', label: '터미널만' }
      ],
      items: [
        { text: 'Claude가 바꾼 줄을 화면에서 비교하고 댓글 달기', bucket: 'desk' },
        { text: '브라우저·터미널 창을 옆에 나란히 띄우기', bucket: 'desk' },
        { text: 'CLAUDE.md 읽고 따르기', bucket: 'both' },
        { text: '파일 고치기·명령 실행 맡기기', bucket: 'both' },
        { text: '권한 모드 고르기 (Plan 등)', bucket: 'both' },
        { text: 'claude -p 로 한 번 묻고 바로 끝내기', bucket: 'cli' }
      ],
      done: '대부분은 **둘 다** 돼. 차이는 주로 "어떻게 보여 주느냐"야.'
    },
    {
      type: 'quiz',
      q: '데스크톱 앱 Code 탭을 쓰려면, 터미널용 Claude Code를 **먼저 따로 설치**해야 할까?',
      options: ['응, 꼭 먼저 깔아야 해', '아니, 데스크톱 앱 안에 들어 있어', 'Node.js만 깔면 돼'],
      answer: 1,
      explain: '공식 문서: 데스크톱 앱에 Claude Code가 들어 있어서 **Code 탭엔 CLI도 Node.js도 필요 없어.** 터미널에서 `claude` 를 쓰고 싶을 때만 따로 설치해.',
      hint: '정문으로 들어가는데 뒷문 열쇠가 필요할까?',
      back: 0
    },
    {
      type: 'reveal',
      kicker: '정문 · 데스크톱 앱',
      title: 'Code 탭에서 새 세션 여는 법',
      body: '네가 매일 하는 그 동작을 순서대로 정리해 볼게. 👇 눌러서 확인해 봐.',
      front: '새 세션 열기 4단계',
      back: '1. 왼쪽 사이드바에서 **Code** 탭\n2. **+ New** (단축키 윈도우 `Ctrl+N`, 맥 `Cmd+N`)\n3. 입력창 아래 환경에서 **Local** → 폴더 칸 → **Open folder…** 로 프로젝트 폴더 선택\n4. 입력창에 하고 싶은 일을 적기\n\n같은 줄에 **권한 모드**와 **모델** 고르는 칸도 있어. 권한 모드는 다음 레슨에서 자세히!\n\n💳 Code 탭은 Pro·Max·Team·Enterprise 같은 **유료 구독**이 필요해 (공식 문서).'
    },
    {
      type: 'cmds',
      kicker: '뒷문 · 터미널',
      title: '터미널에서 쓰는 명령 6개',
      body: '설치부터 끄기까지. 줄을 하나씩 눌러서 확인해. 위 버튼으로 윈도우 ↔ 맥 비교도 돼.',
      cmds: [
        {
          win: 'irm https://claude.ai/install.ps1 | iex', mac: 'curl -fsSL https://claude.ai/install.sh | bash',
          say: '**설치** (공식 추천 방법, 자동 업데이트 돼)',
          also: { win: '패키지 관리자로: `winget install Anthropic.ClaudeCode` (자동 업데이트 안 됨)', mac: '패키지 관리자로: `brew install --cask claude-code` (자동 업데이트 안 됨)' },
          out: { win: 'PS C:\\Users\\me> irm https://claude.ai/install.ps1 | iex\n(내려받는 동안엔 진행 표시가 없어. 잠깐 기다리면 끝나)', mac: 'me@MacBook ~ % curl -fsSL https://claude.ai/install.sh | bash\n(내려받는 동안엔 진행 표시가 없어. 잠깐 기다리면 끝나)' },
          tip: '끝나면 터미널 창을 **새로 열어**. 관리자 권한은 필요 없어. ⚠️ 인터넷에서 받은 걸 바로 실행하는 명령이니까 주소가 **claude.ai** 인지 꼭 확인!'
        },
        {
          win: 'claude --version', mac: 'claude --version', say: '**설치 확인** (버전 번호 보기)',
          out: { win: 'PS C:\\Users\\me> claude --version\n2.x.x (Claude Code)', mac: 'me@MacBook ~ % claude --version\n2.x.x (Claude Code)' },
          tip: '숫자가 나오면 성공. 뭔가 이상하면 `claude doctor` 가 설치 상태를 점검해 줘.'
        },
        {
          win: 'claude', mac: 'claude', say: '**켜기** (지금 있는 폴더에서)',
          out: { win: 'PS C:\\Users\\me\\projects\\buddy-chat> claude\n(처음엔 브라우저가 열려서 로그인해. 그다음 > 입력칸이 생겨)', mac: 'me@MacBook buddy-chat % claude\n(처음엔 브라우저가 열려서 로그인해. 그다음 > 입력칸이 생겨)' },
          tip: '꼭 **프로젝트 폴더에 들어가서** 켜. Claude는 켠 폴더를 기준으로 일해. 무료 플랜엔 Claude Code가 없어서 Pro·Max 같은 유료 계정이 필요해.'
        },
        {
          win: '/exit', mac: '/exit', say: '**끄기** (Claude Code 안에서)',
          out: { win: '> /exit\nPS C:\\Users\\me\\projects\\buddy-chat>', mac: '> /exit\nme@MacBook buddy-chat %' },
          tip: '`Ctrl+C` 를 두 번 눌러도 꺼져. 입력칸에 글이 있으면 첫 번째는 글을 지우고, 두 번째에 꺼져.'
        },
        {
          win: 'claude -c', mac: 'claude -c', say: '**이어서 켜기** (이 폴더의 가장 최근 대화)',
          also: { win: '`claude --continue` 와 같아 · `claude -r` 은 목록에서 골라 이어가기', mac: '`claude --continue` 와 같아 · `claude -r` 은 목록에서 골라 이어가기' },
          out: { win: 'PS C:\\Users\\me\\projects\\buddy-chat> claude -c\n(어제 하던 대화가 그대로 이어져)', mac: 'me@MacBook buddy-chat % claude -c\n(어제 하던 대화가 그대로 이어져)' },
          tip: 'Claude Code 안에서는 `/resume` 으로 지난 대화를 골라 이어갈 수 있어.'
        },
        {
          win: 'claude -p "이 프로젝트 뭐야?"', mac: 'claude -p "이 프로젝트 뭐야?"', say: '**한 번만 묻고 바로 끝내기**',
          out: { win: 'PS C:\\Users\\me\\projects\\buddy-chat> claude -p "이 프로젝트 뭐야?"\n(답만 출력하고 바로 터미널로 돌아와)', mac: 'me@MacBook buddy-chat % claude -p "이 프로젝트 뭐야?"\n(답만 출력하고 바로 터미널로 돌아와)' },
          tip: '대화창에 들어가지 않아. 나중에 자동화할 때 쓰는 방식이야.'
        }
      ]
    },
    {
      type: 'quiz',
      q: '터미널에서 Claude Code를 켜기 **전에** 꼭 할 일은?',
      options: ['바탕화면으로 가기', '프로젝트 폴더로 cd 해서 들어가기', '컴퓨터 다시 켜기'],
      answer: 1,
      explain: 'Claude는 **켠 폴더를 기준**으로 파일을 보고 고쳐. 그래서 `cd ~/projects/buddy-chat` 처럼 먼저 들어가고 `claude`.',
      hint: '"켜기" 줄의 팁을 다시 봐.',
      back: 5
    },
    {
      type: 'terminal',
      kicker: '실습 · 가짜 터미널',
      title: '뒷문으로 들어갔다 나오기',
      body: '연습장에 **Claude Code 흉내**를 넣어 뒀어. 홈 폴더에서 시작해. 켜고, 말 걸고, 끄고, 이어서 켜 봐. (진짜 화면과는 조금 달라)',
      claude: true,
      seed: [
        { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
        { p: 'projects/buddy-chat/README.md', c: '# 버디챗' },
        { p: 'projects/buddy-chat/ios', dir: true },
        { p: 'projects/buddy-chat/server/package.json', c: '{ "name": "buddy-chat-server" }' },
        { p: 'projects/buddy-chat/docs', dir: true }
      ],
      missions: ['tw-cd', 'tw-start', 'tw-ask', 'tw-exit', 'tw-continue']
    },
    {
      type: 'typein',
      kicker: '복습 · 직접 쳐보기',
      title: '상황 보고 명령 치기',
      body: '보기 없이 **직접** 쳐 봐. 이번 명령들은 윈도우·맥이 똑같아.',
      items: [
        { q: '🔍 Claude Code가 잘 설치됐는지 **버전**을 확인해.', win: ['claude --version', 'claude -v'], mac: ['claude --version', 'claude -v'], hint: 'claude 뒤에 "버전" 옵션', praise: '숫자가 나오면 설치 성공!' },
        { q: '▶️ (buddy-chat 폴더 안에서) Claude Code를 **켜**.', win: ['claude'], mac: ['claude'], hint: '프로그램 이름 그대로!', praise: '뒷문 입장!' },
        { q: '⏹️ Claude Code **안에서** 대화를 끝내고 나가.', win: ['/exit'], mac: ['/exit'], hint: '슬래시로 시작해', praise: 'Ctrl+C 두 번도 기억해 둬.' },
        { q: '↺ 이 폴더에서 하던 **가장 최근 대화를 이어서** 켜.', win: ['claude -c', 'claude --continue'], mac: ['claude -c', 'claude --continue'], hint: 'continue 의 첫 글자', praise: '어제 하던 일, 그대로 이어서!' },
        { q: '💬 대화창에 안 들어가고 **한 번만** "hello" 라고 묻고 끝내.', win: ['claude -p "hello"', "claude -p 'hello'", 'claude -p hello'], mac: ['claude -p "hello"', "claude -p 'hello'", 'claude -p hello'], hint: 'print 의 첫 글자 옵션 + 질문', praise: '자동화의 첫걸음.' }
      ]
    },
    {
      type: 'tiles',
      kicker: '정리 · 언제 어느 문?',
      title: '나한테 맞는 문 고르기',
      body: '정답은 없어. 상황마다 편한 문을 쓰면 돼. **세 장 다 눌러서** 열어 봐.',
      tiles: [
        {
          emoji: '🖥️', name: '데스크톱 앱', ribbon: '지금 쓰는 곳', rec: true,
          back: '- Claude가 뭘 바꿨는지 **눈으로 비교**하고 싶을 때\n- 브라우저·터미널·파일 창을 **옆에 띄워 놓고** 일할 때\n- 세션 여러 개를 사이드바에서 오갈 때\n\n처음 배울 땐 이쪽이 편해.'
        },
        {
          emoji: '⌨️', name: '터미널',
          back: '- VS Code 같은 편집기의 **터미널 안에서** 바로 쓰고 싶을 때\n- `claude -p` 로 **자동화**할 때\n- 데스크톱 앱이 없는 컴퓨터에서\n\n터미널에 익숙해질수록 손이 빨라져.'
        },
        {
          emoji: '🔁', name: '섞어 쓰기',
          back: '`CLAUDE.md`·설정·스킬을 **둘이 같이** 써서 섞어 써도 문제없어.\n\n터미널에서 하던 대화는 Claude Code 안에서 `/desktop` 을 치면 데스크톱 앱으로 넘어가 (공식 문서). 단, 데스크톱 앱의 Claude Code는 **자기 버전**을 따로 가지고 있어서 터미널 `claude` 와 버전이 다를 수 있어.'
        }
      ],
      after: '💡 이 학습 앱도 데스크톱 앱 Code 탭에서 만들고 있어. 터미널 쪽은 익숙해지면 천천히!'
    },
    {
      type: 'project',
      title: '버디챗을 두 문으로 열어 보기',
      body: '같은 buddy-chat 폴더를 정문(데스크톱 앱)과 뒷문(터미널)으로 열어 볼게. 단계를 눌러 가며 따라와.',
      tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/README.md', 'buddy-chat/docs/', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/server/package.json'],
      steps: [
        { say: '🖥️ **정문**: 데스크톱 앱 → **Code** 탭 → **+ New** → 환경 **Local** → **Open folder…** → `buddy-chat` 선택. 이제 Claude가 이 폴더를 기준으로 일해.', focus: ['buddy-chat/'] },
        { say: '첫 질문은 공식 빠른 시작 문서가 추천하는 이거: **"이 프로젝트는 뭘 하는 거야?"** Claude가 `CLAUDE.md` 와 파일들을 읽고 요약해 줘.', focus: ['buddy-chat/CLAUDE.md'] },
        { say: '⌨️ **뒷문**: 이번엔 같은 폴더를 터미널로. 홈 기준 경로로 들어가.', cmd: 'cd ~/projects/buddy-chat', focus: ['buddy-chat/'] },
        { say: '켜기. 데스크톱에서 쓰던 것과 **같은 CLAUDE.md** 를 읽어.', cmd: 'claude', focus: ['buddy-chat/CLAUDE.md'] },
        { say: '💡 서버만 고칠 거라고 `server` 폴더에서 켜면? Claude는 **켠 폴더 안에서만** 파일을 고칠 수 있어서 `ios` 쪽은 기본으로 못 고쳐. 앱·서버를 같이 다룰 땐 **맨 위 buddy-chat** 에서 켜.', focus: ['buddy-chat/server/', 'buddy-chat/ios/'] },
        { say: '오늘 일 끝! 끄기. 내일은 `claude -c` 로 이어서 시작하면 돼.', cmd: '/exit', focus: ['buddy-chat/'] }
      ],
      done: '두 문 다 열어 봤어! 다음 레슨(준비 중) **권한 모드**에서 Claude에게 얼마나 맡길지 정하는 법을 배워.'
    },
    {
      type: 'boss',
      kicker: '보스 퀴즈',
      title: '보스 퀴즈 👑',
      body: '5문제 중 4개 이상 맞히면 배지 획득!',
      pass: 4,
      questions: [
        { q: '데스크톱 앱 Code 탭과 터미널의 Claude Code는?', options: ['완전히 다른 AI다', '같은 Claude Code를 다른 문으로 쓰는 것', '터미널 쪽이 더 똑똑하다'], answer: 1, explain: '주방(Claude Code)은 하나, 문만 두 개. CLAUDE.md와 설정도 같이 써.' },
        { q: '터미널에서 Claude Code를 켜는 명령은?', options: ['start claude', 'claude', 'open claude'], answer: 1, explain: '프로젝트 폴더에서 `claude` 한 단어면 돼.' },
        { q: 'Claude Code를 **끄는 방법이 아닌** 것은?', options: ['/exit', 'Ctrl+C 두 번', '창 크기 줄이기'], answer: 2, explain: '`/exit` 또는 `Ctrl+C` 두 번(또는 `Ctrl+D` 두 번)으로 꺼.' },
        { q: 'Claude가 바꾼 줄을 화면에서 비교하며 댓글을 다는 기능이 있는 쪽은?', options: ['데스크톱 앱', '터미널', '둘 다 없음'], answer: 0, explain: '공식 문서 비교표: 데스크톱 앱은 diff 화면에서 줄별로 보고 댓글을 달 수 있어.' },
        { q: 'Claude Code를 쓰려면 필요한 계정은?', options: ['무료 claude.ai 계정이면 충분', 'Pro·Max 같은 유료 플랜 (또는 Console) 계정', '계정은 필요 없다'], answer: 1, explain: '공식 문서: 무료 플랜엔 Claude Code가 포함돼 있지 않아.' }
      ]
    }
  ]
};
