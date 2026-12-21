/* =========================================================
   레슨: P4 설치 도구 — winget · Homebrew
   공식 확인(2026-12-17):
   - Homebrew 설치 명령: brew.sh 첫 화면
   - 설치 끝 "Next steps"(PATH 등록) 문구: Homebrew/install 의 install.sh
   - Claude Code 설치: code.claude.com/docs/en/setup (winget install Anthropic.ClaudeCode,
     brew install --cask claude-code, 이 방식은 자동 업데이트 안 됨)
   ========================================================= */
window.LESSONS = window.LESSONS || {};
window.LESSONS['p4-tools'] = {
  id: 'p4-tools',
  part: 'p4',
  title: '설치 도구: winget · Homebrew',
  subtitle: '터미널 속 앱스토어',
  badge: { id: 'b-tools', emoji: '📦', name: '설치 도구 마스터' },
  next: 'p4-node',
  cards: [
    {
      type: 'reveal',
      kicker: '개념 1 · 패키지 관리자',
      title: '터미널 속 앱스토어',
      body: '코딩 도구는 대부분 앱스토어에 없어. 대신 [[pkgmgr]]라는 **"터미널용 앱스토어"**로 설치해. 👇',
      front: '웹사이트에서 받기 vs 패키지 관리자?',
      back: '🌐 **웹사이트에서 받기**: 검색 → 진짜 사이트인지 확인 → 다운로드 → 설치 마법사 다음, 다음… → 업데이트도 하나하나 따로\n\n📦 **패키지 관리자**: `install 이름` 한 줄. 업데이트도 `upgrade` 한 줄로 전부.\n\n🏦 은행으로 치면: 창구마다 서류 쓰기 vs **모바일뱅킹 한 화면**.'
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 배달 비유',
      title: '패키지 관리자 = 주문하면 설치까지 해 주는 배달 🛵',
      body: '▶ 를 눌러 봐. 위쪽 검은 줄이 내가 친 명령이야.',
      ratio: 46,
      actors: {
        cmd: { chip: true, e: '>_', x: 50, y: 8, size: 1.1 },
        shop: { box: true, e: '🏪 공개 창고 (패키지 목록)', x: 21, y: 58, w: 38, h: 80 },
        pc: { box: true, e: '💻 내 컴퓨터', x: 78, y: 58, w: 40, h: 80 },
        pGit: { e: '📦', x: 10, y: 42, label: 'Git', size: 0.7 },
        pNode: { e: '📦', x: 26, y: 42, label: 'Node', size: 0.7 },
        pClaude: { e: '📦', x: 13, y: 74, label: 'Claude Code', size: 0.7 },
        pMore: { e: '📦', x: 28, y: 74, label: '…수천 개', size: 0.7 },
        bike: { e: '🛵', x: 40, y: 30, size: 0.8, o: 0 },
        tGit: { e: '🔧', x: 70, y: 40, label: 'git', size: 0.7, o: 0 },
        tNode: { e: '🟩', x: 86, y: 40, label: 'node', size: 0.7, o: 0 },
        me: { e: '🧑', x: 78, y: 76, label: '나' },
        web: { e: '🌐', x: 50, y: 78, label: '아무 사이트', size: 0.8, o: 0 }
      },
      frames: [
        { cap: '코딩 도구는 앱스토어에 없어. 대신 **터미널용 앱스토어**(패키지 관리자)가 있어. 왼쪽이 그 창고야.', set: { shop: { a: 'pulse' } } },
        { cap: '윈도우는 **winget**, 맥은 **Homebrew**(`brew`)한테 **이름 한 줄**로 주문해.', set: { cmd: { e: '> winget install --id Git.Git -e' }, me: { say: 'Git 하나 주세요!' } } },
        { cap: '창고에서 **정확히 그 이름**의 상자를 찾아서…', set: { bike: { o: 1, x: 40, y: 30 }, pGit: { a: 'bounce' } } },
        { cap: '배달!', set: { pGit: { x: 70, y: 40 }, bike: { x: 60, y: 30 } } },
        { cap: '상자를 풀고 **설치까지** 알아서 해. "다음, 다음…" 누를 일이 없어.', set: { pGit: { o: 0 }, tGit: { o: 1, a: 'pop' }, bike: { o: 0, x: 40 } } },
        { cap: 'Node도 한 줄. 이름이 비슷한 게 여러 개면 `--id … -e`로 **정확한 이름**을 콕 집어.', set: { cmd: { e: '> winget install --id OpenJS.NodeJS.LTS -e' }, pNode: { x: 86, y: 40, a: 'bounce' } } },
        { cap: '설치 완료!', set: { pNode: { o: 0 }, tNode: { o: 1, a: 'pop' }, me: { a: 'hop' } } },
        { cap: '`upgrade` 한 줄이면 깔아 둔 도구를 **한꺼번에 최신으로**. 은행으로 치면 창구 대신 **모바일뱅킹 한 화면**.', set: { cmd: { e: '> winget upgrade --all' }, tGit: { a: 'spin' }, tNode: { a: 'spin' } } },
        { cap: '반대로 검색해서 **아무 사이트**에서 받으면? 가짜일 수도 있어. 많은 사람이 같이 쓰는 창고에서 **정확한 이름**으로 받는 게 더 안전해.', set: { web: { o: 1, a: 'shake', say: '무료! 지금 클릭!' } } }
      ],
      map: [
        ['🏪 공개 창고', '📦 패키지 목록 (winget · Homebrew)'],
        ['🗣️ "이거 하나 주세요"', '`winget install` · `brew install`'],
        ['🏷️ 정확한 상품 코드', '`--id Git.Git -e`'],
        ['🛵 배달 + 설치 기사', '패키지 관리자가 받아서 설치까지'],
        ['🔄 한 번에 새것으로', '`winget upgrade --all` · `brew upgrade`']
      ],
      done: '다음 카드에서 윈도우 담당(winget)과 맥 담당(Homebrew)을 만나 보자.'
    },
    {
      type: 'tiles',
      kicker: '개념 2 · 윈도우 담당, 맥 담당',
      title: 'winget과 Homebrew',
      body: '윈도우와 맥은 담당자가 달라. **두 장 다 눌러서** 열어 봐.',
      tiles: [
        {
          emoji: '💙', name: 'winget (윈도우)', ribbon: '이미 있음', rec: true,
          back: '마이크로소프트가 만든 윈도우용 [[pkgmgr]].\n\n윈도우 10/11에는 **보통 이미 깔려 있어** ("앱 설치 관리자"에 포함).\n\n오늘 이 PC에 yt-dlp랑 GitHub CLI를 깔 때 쓴 게 바로 이거야!'
        },
        {
          emoji: '🍺', name: 'Homebrew (맥)', ribbon: '한 번 설치 필요',
          back: '맥에서 제일 많이 쓰는 무료 [[pkgmgr]] (오픈소스). 명령어는 `brew`.\n\n맥엔 기본으로 **없어서** brew.sh 공식 사이트의 설치 명령을 한 번 붙여넣어야 해.\n\n설치 중에 **맥 로그인 비밀번호**를 물어. 쳐도 화면에 안 보이는 게 정상!'
        }
      ],
      after: '🤖 **Claude Code도 이 둘로 설치할 수 있어** (공식 문서): 윈도우 `winget install Anthropic.ClaudeCode` · 맥 `brew install --cask claude-code`.\n\n단, 이렇게 깔면 **자동 업데이트가 안 돼서** 가끔 `upgrade` 를 직접 쳐줘야 해.'
    },
    {
      type: 'cmds',
      kicker: '개념 3 · 동사 6개',
      title: '패키지 관리자에게 하는 말',
      body: '찾고 → 깔고 → 확인하고 → 업데이트하고 → 지우기. 줄을 눌러서 열어 봐. 윈도우 ↔ 맥 비교도!',
      cmds: [
        {
          win: 'winget search node', mac: 'brew search node', say: '**찾기** — 정확한 이름(ID) 확인',
          out: {
            win: 'PS C:\\Users\\me> winget search node\n이름              ID                   버전\n---------------------------------------------\nNode.js (LTS)     OpenJS.NodeJS.LTS    (예시)\nNode.js           OpenJS.NodeJS        (예시)',
            mac: 'me@MacBook ~ % brew search node\n==> Formulae\nnode\n...'
          },
          tip: { win: '결과 표의 **ID** 칸이 핵심이야. 이름이 비슷한 다른 패키지를 피하는 법!', mac: 'Formulae = 터미널용 도구, Casks = 창이 있는 앱 (VS Code 같은).' }
        },
        {
          win: 'winget install --id OpenJS.NodeJS.LTS -e', mac: 'brew install node', say: '**설치**',
          tip: { win: '`--id` = 이 ID로, `-e` = 정확히(exact) 일치하는 것만. 엉뚱한 게 깔리는 걸 막아줘.', mac: '창이 있는 앱은 `brew install --cask 이름` 으로 콕 집을 수 있어.' }
        },
        {
          win: 'node -v', mac: 'node -v', say: '**설치 확인** — 버전이 나오면 성공',
          out: { win: 'PS C:\\Users\\me> node -v\nv22.12.0  ← (숫자는 예시)', mac: 'me@MacBook ~ % node -v\nv22.12.0  ← (숫자는 예시)' },
          tip: '`프로그램이름 -v` 또는 `--version`. "인식되지 않습니다 / command not found" 가 나오면 아직 없거나, **창을 새로 열어야** 하는 상태야.'
        },
        { win: 'winget list', mac: 'brew list', say: '**설치된 목록 보기**' },
        {
          win: 'winget upgrade --all', mac: 'brew upgrade', say: '**전부 업데이트**',
          tip: { win: '`winget upgrade` 만 치면 "업데이트할 수 있는 목록"만 보여줘. `--all` 을 붙여야 실제로 전부 업데이트.', mac: '`brew update` = 가게 메뉴판(목록) 새로고침, `brew upgrade` = 내 프로그램 실제 업데이트. 헷갈리기 쉬워!' }
        },
        { win: 'winget uninstall --id OpenJS.NodeJS.LTS', mac: 'brew uninstall node', say: '**삭제**' }
      ]
    },
    {
      type: 'quiz',
      q: '`winget install node` 를 쳤더니 "여러 개 찾았습니다"라며 멈췄어. 어떻게 해?',
      options: ['컴퓨터를 재부팅한다', '`winget search node` 로 ID를 확인하고 `--id ID -e` 로 설치한다', '`sudo` 를 붙여서 다시 친다'],
      answer: 1,
      explain: '이름이 비슷한 후보가 여럿이면 winget이 멈춰서 물어봐. **ID로 콕 집으면** 해결!',
      hint: '"찾기" 줄과 "설치" 줄의 팁을 다시 봐.',
      back: 3
    },
    {
      type: 'terminal',
      kicker: '실습 1 · 🪟 윈도우',
      title: 'winget으로 Node.js 깔기',
      body: '오른쪽 **설치된 도구** 패널이 실시간으로 바뀌어. [[nodejs]]는 웹 개발 도구들이 돌아가는 엔진이야 (다음 모듈에서 자세히). 막히면 💡 힌트, 힌트 속 명령은 **눌러서 입력**할 수 있어.',
      os: 'win', panel: 'pkgs',
      pkg: { win: { installed: ['git'] } },
      missions: ['t-w-search', 't-w-install', 't-w-check', 't-w-upcheck', 't-w-upall']
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 직원 명단 비유',
      title: '설치했는데 왜 못 알아들어? 📋',
      body: '첫 레슨의 식당 직원(셸) 기억나? 그 직원 이야기야. ▶ 를 눌러 봐.',
      ratio: 44,
      actors: {
        cmd: { chip: true, e: '>_', x: 34, y: 8, size: 1.1 },
        counter: { box: true, e: '🪟 열어 둔 터미널 창', x: 30, y: 58, w: 56, h: 78 },
        progs: { box: true, e: '💻 설치된 프로그램', x: 80, y: 58, w: 36, h: 78 },
        staff: { e: '🤵', x: 36, y: 62, label: '셸 (PowerShell)' },
        list: { e: '📋', x: 18, y: 42, label: '창 열 때 받은 명단: git', size: 0.7 },
        me: { e: '🧑', x: 10, y: 78, label: '나', size: 0.9 },
        git: { e: '🔧', x: 72, y: 44, label: 'git', size: 0.7 },
        node: { e: '🟩', x: 88, y: 44, label: 'node', size: 0.7, o: 0 },
        fresh: { e: '✨', x: 30, y: 28, size: 0.8, o: 0 }
      },
      frames: [
        { cap: '직원(셸)은 터미널 창을 **열 때 한 번** "부를 수 있는 프로그램 명단"을 받아 둬. 이 명단이 [[envpath]]야.', set: { list: { a: 'pulse' }, staff: { say: '오늘 명단: git' } } },
        { cap: '그런데 창을 열어 둔 채로 **Node를 새로 설치**했어.', set: { node: { o: 1, a: 'pop' } } },
        { cap: '같은 창에서 `node -v` 를 치면…', set: { cmd: { e: '> node -v' }, me: { say: 'node 불러 주세요!' } } },
        { cap: '"인식할 수 없습니다" 에러! 고장이 아니라, 직원이 **창 열 때 받은 옛 명단**을 보고 있어서야.', set: { staff: { a: 'shake', say: 'node? 명단에 없는데요 🙅' } } },
        { cap: '해결: 터미널(또는 VS Code)을 **닫고 새로 열기**. 새 창은 **새 명단**을 받아.', set: { fresh: { o: 1, a: 'pop' }, counter: { e: '🪟 새로 연 터미널 창', a: 'pop' }, list: { label: '새 명단: git, node', a: 'pop' } } },
        { cap: '이제 잘 알아들어. 설치 후 못 알아들으면 → **창 새로 열기**. 이것만 기억해!', set: { fresh: { o: 0 }, cmd: { e: '> node -v  →  버전 번호' }, staff: { a: 'bounce', say: '네, node 바로 부를게요!' }, node: { a: 'bounce' } } }
      ],
      map: [
        ['📋 창 열 때 받은 명단', '**PATH** (프로그램이 있는 폴더 목록)'],
        ['🆕 그 뒤에 온 신입', '방금 설치한 프로그램'],
        ['🙅 "명단에 없는데요"', '"인식할 수 없습니다" 에러'],
        ['✨ 새 창 = 새 명단', '터미널 **닫고 새로 열기**']
      ],
      done: '다음 카드에서 한 번 더 정리해 줄게.'
    },
    {
      type: 'reveal',
      kicker: '개념 4 · PATH',
      title: '왜 창을 새로 열어야 했을까?',
      body: '설치는 성공했는데 `node` 를 못 알아들었지? 비밀은 [[envpath]]야. 👇',
      front: 'PATH가 뭐야?',
      back: '터미널은 명령어를 받으면 **"프로그램이 있는 폴더 목록"(PATH)**을 뒤져.\n\n그런데 이 목록은 **창을 열 때 한 번만** 읽어. 그래서 설치 전에 열어둔 창은 새 프로그램을 몰라.\n\n🏦 비유: 아침에 받은 **직원 명단**. 오후에 입사한 신입은 내일 명단에 올라가.\n\n👉 해결: 터미널(또는 VS Code)을 **닫고 새로 열기**. 오늘 내가 yt-dlp를 깔았을 때도 똑같은 일이 있었어!'
    },
    {
      type: 'terminal',
      kicker: '실습 2 · 🍎 맥',
      title: 'Homebrew 설치부터 Node.js까지',
      body: '맥은 Homebrew부터 깔아야 해. 아래가 **brew.sh 공식 사이트**의 설치 명령이야 (2026-12 확인). 복사해서 붙여넣거나, 힌트 속 명령을 눌러.\n\n```\n/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"\n```\n\n설치가 끝나면 나오는 **Next steps**를 놓치지 마. 제일 흔한 실수 포인트야!',
      os: 'mac', panel: 'pkgs',
      pkg: { mac: { brew: false } },
      missions: ['t-m-try', 't-m-install', 't-m-path', 't-m-node', 't-m-check']
    },
    {
      type: 'project',
      title: '버디챗에 필요한 도구 장보기',
      body: '버디챗을 만들려면 뭘 깔아야 할까? **폴더별로** 필요한 도구를 보자. 단계마다 왼쪽에서 그 도구를 쓰는 폴더가 강조돼.',
      tree: ['buddy-chat/', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/docs/', 'buddy-chat/README.md'],
      steps: [
        { say: '💾 **Git** — 버디챗 전체의 세이브 포인트 + GitHub 백업. 윈도우에서 만들다가 맥에서 이어서 하려면 필수!', cmd: { win: 'winget install --id Git.Git -e', mac: 'brew install git' }, focus: ['buddy-chat/'] },
        { say: '🟩 **Node.js** — `server/` 의 채팅 서버가 돌아가는 엔진. (npm도 같이 와)', cmd: { win: 'winget install --id OpenJS.NodeJS.LTS -e', mac: 'brew install node' }, focus: ['buddy-chat/server/'] },
        { say: '🦅 **Xcode** — `ios/` 의 아이폰 앱을 만드는 도구. **맥 전용**이고 Homebrew가 아니라 **Mac App Store**에서 받아. 그래서 아이폰 화면 작업은 맥에서 해야 해.', focus: ['buddy-chat/ios/'] },
        { say: '🤖 **Claude Code** — 같이 만들 동료. 공식 문서의 패키지 관리자 설치 명령이야 (공식 추천은 네이티브 설치).', cmd: { win: 'winget install Anthropic.ClaudeCode', mac: 'brew install --cask claude-code' }, focus: ['buddy-chat/'] },
        { say: '✅ 확인! 버전이 나오면 성공. 윈도우는 **터미널을 새로 열고** 확인해 (PATH 직원 명단!).', cmd: { win: 'node -v; git --version', mac: 'node -v; git --version' } }
      ],
      done: '장보기 끝! 다음은 **CLAUDE.md 세팅**, 그리고 server 폴더에서 **Node·npm**으로 서버 시작.'
    },
    {
      type: 'sort',
      kicker: '연습 · 안전한 설치 습관',
      title: '괜찮아? 멈춰?',
      body: '설치 명령은 **내 컴퓨터 열쇠를 건네는 일**이야. 카드를 알맞은 상자로 옮겨 봐.',
      buckets: [
        { id: 'ok', label: '✅ 괜찮아' },
        { id: 'stop', label: '🚫 멈춰!' }
      ],
      items: [
        { text: 'brew.sh 공식 사이트의 설치 명령 붙여넣기', bucket: 'ok' },
        { text: '유튜브 댓글에 있던 "curl … | bash" 명령 붙여넣기', bucket: 'stop' },
        { text: 'winget search 로 ID·게시자 확인 후 설치', bucket: 'ok' },
        { text: 'sudo brew install node', bucket: 'stop' },
        { text: 'Homebrew 설치 중 맥 비밀번호 입력 (화면에 안 보임)', bucket: 'ok' },
        { text: '처음 보는 사이트의 "이 명령 하나면 다 됨"', bucket: 'stop' },
        { text: 'winget upgrade --all 로 한 번에 업데이트', bucket: 'ok' }
      ],
      done: '완벽해! 핵심은 **출처가 공식인지**. Claude가 설치 명령을 실행하려 할 때도 똑같이 확인해. (파트 3 보안 체크리스트에서 더 깊게)'
    },
    {
      type: 'typein',
      kicker: '복습 · 직접 쳐보기',
      title: 'Claude Code를 패키지 관리자로 ⌨️',
      body: '공식 문서에 나온 명령이야. 위 버튼으로 윈도우 ↔ 맥 기준을 바꿔 둘 다 쳐봐도 좋아.',
      items: [
        {
          q: '🤖 Claude Code를 설치해.',
          win: ['winget install anthropic.claudecode', 'winget install --id anthropic.claudecode', 'winget install --id anthropic.claudecode -e', 'winget install -e --id anthropic.claudecode', 'winget install --id=anthropic.claudecode -e'],
          mac: ['brew install --cask claude-code', 'brew install claude-code'],
          hint: '윈도우 ID는 `Anthropic.ClaudeCode` / 맥은 `--cask claude-code`',
          praise: '공식 문서 그대로! 진짜 설치는 파트 1 "Claude Code 두 가지 사용법"에서.'
        },
        {
          q: '🔄 그 Claude Code를 최신 버전으로 업데이트해. (이 방식은 자동 업데이트가 안 돼!)',
          win: ['winget upgrade anthropic.claudecode', 'winget upgrade --id anthropic.claudecode', 'winget upgrade --id anthropic.claudecode -e'],
          mac: ['brew upgrade claude-code', 'brew upgrade --cask claude-code'],
          hint: 'install 자리에 업데이트 동사!',
          praise: '가끔 한 번씩 쳐주면 새 기능과 보안 수정을 받아.'
        },
        {
          q: '✅ Node.js가 잘 깔렸는지 확인해.',
          win: ['node -v', 'node --version'], mac: ['node -v', 'node --version'],
          hint: '프로그램 이름 + 버전 옵션',
          praise: '버전 숫자 = 설치 성공 증명서.'
        }
      ]
    },
    {
      type: 'boss',
      kicker: '보스 퀴즈',
      title: '보스 퀴즈 👑',
      body: '4문제 중 3개 이상 맞히면 배지 획득!',
      pass: 3,
      questions: [
        { q: '패키지 관리자를 한마디로?', options: ['터미널용 앱스토어', '바이러스 검사기', '파일 압축 프로그램'], answer: 0, explain: '찾기·설치·업데이트·삭제를 명령어 한 줄로!' },
        { q: '맥에 Homebrew를 깔았는데 `brew` 가 command not found. 뭘 빠뜨렸을까?', options: ['설치 끝에 나온 Next steps (PATH 등록)', '맥 운영체제 재설치', '명령 앞에 sudo 붙이기'], answer: 0, explain: 'Next steps 3줄을 실행해야 터미널이 brew 위치를 알아.' },
        { q: '윈도우에서 winget 설치 성공 직후 `node` 가 "인식되지 않습니다". 해결은?', options: ['한 번 더 설치한다', '터미널 창을 닫고 새로 연다', '파일 탐색기에서 node를 찾는다'], answer: 1, explain: 'PATH(직원 명단)는 창을 열 때 읽어. 새 창 = 새 명단!' },
        { q: 'Homebrew 명령 앞에 `sudo` 를?', options: ['항상 붙인다', '붙이지 않는다', '설치할 때만 붙인다'], answer: 1, explain: 'Homebrew는 sudo로 실행하는 걸 위험하다며 막아둬. 그냥 `brew` 로!' }
      ]
    }
  ]
};
