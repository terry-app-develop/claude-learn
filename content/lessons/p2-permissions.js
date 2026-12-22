/* =========================================================
   레슨: P2 권한 모드
   출처: code.claude.com/docs/en/permission-modes · permissions · desktop (2026-12-21 대조)
   카드: reveal · scene · modes · quiz · sort · reveal · reveal · cmds · terminal · quiz · tiles · project · boss
   ========================================================= */
window.LESSONS = window.LESSONS || {};
window.LESSONS['p2-permissions'] = {
  id: 'p2-permissions',
  part: 'p2',
  title: '권한 모드',
  subtitle: 'Claude에게 열쇠를 몇 개 줄까',
  badge: { id: 'b-permissions', emoji: '🔑', name: '열쇠 관리자' },
  next: 'p4-git',
  cards: [
    {
      type: 'reveal',
      kicker: '개념 1 · 결재 규칙',
      title: 'Claude는 일하기 전에 물어봐',
      body: 'Claude는 내 컴퓨터에서 파일을 고치고 명령도 쳐. 그래서 기본으로 **중요한 일은 먼저 나한테 물어봐.** 이 "물어보기 규칙"이 [[permissionmode]]야. 👇 눌러서 기본 규칙을 확인해.',
      front: '기본으로 뭘 물어볼까?',
      back: '👀 **안 물어봐**\n작업 폴더 안의 파일 **읽기**, `ls` 처럼 **보기만 하는 명령**\n\n✋ **물어봐**\n파일 **고치기**, 그 밖의 **명령 실행**, **인터넷** 페이지 읽기 (일부 공식 문서 사이트는 예외)\n\n권한 모드는 이 "물어봐"를 **얼마나 줄일지** 정하는 스위치야. 줄일수록 빠르지만, 내가 못 보는 사이에 일이 벌어져.'
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 신입사원 비유',
      title: '신입사원에게 열쇠 몇 개? 🔑',
      body: 'Claude를 내 사무실에 온 **신입사원**이라고 생각해 봐. ▶ 를 눌러.',
      ratio: 50,
      actors: {
        office: { box: true, e: '사무실 = 내 프로젝트 폴더', x: 50, y: 55, w: 96, h: 84 },
        boss: { e: '🧑‍💼', x: 13, y: 62, label: '나 (팀장)' },
        hire: { e: '🧑‍💻', x: 45, y: 62, label: 'Claude (신입)' },
        k1: { e: '🔑', x: 37, y: 30, size: 0.6, o: 0 },
        k2: { e: '🔑', x: 42, y: 30, size: 0.6, o: 0 },
        k3: { e: '🔑', x: 47, y: 30, size: 0.6, o: 0 },
        k4: { e: '🔑', x: 52, y: 30, size: 0.6, o: 0 },
        k5: { e: '🔑', x: 57, y: 30, size: 0.6, o: 0 },
        doc: { e: '📄', x: 30, y: 80, size: 0.7, o: 0 },
        plan: { e: '📝', x: 30, y: 62, label: '계획서', size: 0.7, o: 0 },
        guard: { e: '💂', x: 68, y: 62, label: '안전 검사', size: 0.8, o: 0 },
        lab: { e: '🧪', x: 87, y: 62, label: '격리 연습실', size: 0.8, o: 0 }
      },
      frames: [
        { cap: 'Claude는 내 사무실(프로젝트 폴더)에 온 **신입사원**이야. 고민은 하나: **열쇠를 몇 개 줄까?**', set: { hire: { a: 'bounce' } } },
        { cap: '**Manual**: 열쇠 1개. 파일을 고치거나 명령을 칠 때마다 **결재**를 받으러 와. 제일 안전, 대신 자주 불려가.', set: { k1: { o: 1, a: 'pop' }, hire: { say: '이거 고쳐도 돼요?' }, boss: { say: '응, 해' } } },
        { cap: '**Plan**: 일 시작 전에 사무실을 둘러보고 **계획서부터** 내. 내가 승인해야 고치기 시작해.', set: { hire: { say: '' }, boss: { say: '' }, plan: { o: 1, a: 'pop', x: 22 } } },
        { cap: '**Accept edits**: 열쇠 2개. **서류 고치기**랑 폴더 만들기·옮기기 같은 정리는 알아서. 다른 명령은 아직 물어봐.', set: { plan: { o: 0 }, k2: { o: 1, a: 'pop' }, doc: { o: 1, a: 'pop' }, hire: { say: '서류 정리 끝!' } } },
        { cap: '**Auto**: 열쇠 4개 + **안전 검사 요원**. 묻지 않고 일하는데, 위험해 보이는 일은 요원이 먼저 막아.', set: { doc: { o: 0 }, hire: { say: '' }, k3: { o: 1, a: 'pop' }, k4: { o: 1, a: 'pop' }, guard: { o: 1, a: 'pop' } } },
        { cap: '단, 요원도 **완벽하진 않아** (공식 문서: 안전을 보장하진 않는다). 그래도 결재가 확 줄어.', set: { guard: { a: 'pulse', say: '이건 위험!' } } },
        { cap: '**Bypass permissions**: 열쇠 전부. 거의 **아무것도 안 묻고** 다 해. 누가 이상한 지시를 몰래 넣어도 막을 사람이 없어.', set: { guard: { o: 0, say: '' }, k5: { o: 1, a: 'pop' }, hire: { a: 'hop', say: '다 알아서 할게요!' }, boss: { say: '😨' } } },
        { cap: '그래서 Bypass는 인터넷이 끊긴 **격리 연습실**([[container]])에서만. 초보는 안 써도 돼.', set: { boss: { say: '' }, hire: { x: 80, say: '' }, lab: { o: 1, a: 'pop' } } },
        { cap: '정리: 열쇠는 **일의 크기와 믿음만큼.** 처음엔 적게, 익숙해지면 하나씩 늘려.', set: { lab: { o: 0.35 }, hire: { x: 45, a: 'hop' }, boss: { say: '오늘은 2개!' } } }
      ],
      map: [
        ['🧑‍💻 신입사원', '🤖 Claude'],
        ['🔑 열쇠 개수', '권한 모드'],
        ['✍️ 매번 결재', '**Manual**'],
        ['📝 계획서 먼저', '**Plan**'],
        ['📄 서류 정리는 알아서', '**Accept edits**'],
        ['💂 안전 검사 요원 동행', '**Auto**'],
        ['🧪 격리 연습실 전용', '**Bypass permissions**']
      ],
      done: '다음 카드에서 모드를 직접 돌려 봐.'
    },
    {
      type: 'modes',
      kicker: '체험 · 모드 다이얼',
      title: '모드를 바꾸면 뭐가 달라질까?',
      body: '위에서 **모드를 하나씩 눌러 봐.** 같은 일인데 Claude의 반응이 바뀌어. (공식 문서 기준, 다섯 개 다 눌러야 다음으로)',
      modes: [
        { id: 'default', name: 'Manual', keys: 1, sub: '고치기·명령 전에 **매번 결재**. 처음 보는 프로젝트에 딱.' },
        { id: 'plan', name: 'Plan', keys: 1, sub: '**둘러보고 계획서부터**. 승인 전엔 파일 수정을 보통 막아.' },
        { id: 'acceptEdits', name: 'Accept edits', keys: 2, sub: '**파일 고치기와 간단한 정리**는 알아서. 다른 명령은 물어봐.' },
        { id: 'auto', name: 'Auto', keys: 4, sub: '안 묻고 일하되 **안전 검사**가 위험한 일을 걸러. 완벽하진 않아.' },
        { id: 'bypassPermissions', name: 'Bypass', keys: 5, sub: '거의 **전부 안 묻고** 해. 격리된 컨테이너·가상 머신 전용.' }
      ],
      actions: [
        { text: '작업 폴더 안 **파일 읽기**', s: { default: 'ok', plan: 'ok', acceptEdits: 'ok', auto: 'ok', bypassPermissions: 'ok' } },
        { text: '**파일 고치기**', s: { default: 'ask', plan: 'wait', acceptEdits: 'ok', auto: 'ok', bypassPermissions: 'ok' } },
        { text: '폴더 만들기·옮기기 (`mkdir`, `mv`)', s: { default: 'ask', plan: 'guard', acceptEdits: 'ok', auto: 'ok', bypassPermissions: 'ok' }, note: { plan: 'Auto를 못 쓰는 환경이면 물어봐' } },
        { text: '설치 같은 **명령** (`npm install`)', s: { default: 'ask', plan: 'guard', acceptEdits: 'ask', auto: 'guard', bypassPermissions: 'warn' }, note: { plan: 'Auto를 못 쓰는 환경이면 물어봐' } },
        { text: '**위험한 명령** (인터넷에서 받은 코드 바로 실행, 강제 push)', s: { default: 'ask', plan: 'guard', acceptEdits: 'ask', auto: 'block', bypassPermissions: 'warn' }, note: { plan: 'Auto를 못 쓰는 환경이면 물어봐', auto: '기본으로 막는 목록에 있어' } },
        { text: '**보호 구역** 고치기 (`.git`, `.claude` 폴더 등)', s: { default: 'ask', plan: 'wait', acceptEdits: 'ask', auto: 'guard', bypassPermissions: 'warn' } }
      ]
    },
    {
      type: 'quiz',
      q: '**Accept edits** 모드에서 Claude가 `npm install` 명령을 치려고 해. 어떻게 될까?',
      options: ['그냥 알아서 친다', '나한테 먼저 물어본다', '아예 못 친다'],
      answer: 1,
      explain: 'Accept edits가 알아서 하는 건 **파일 고치기**와 `mkdir`·`mv` 같은 간단한 파일 정리뿐이야. 설치 같은 다른 명령은 **여전히 물어봐.**',
      hint: '다이얼에서 Accept edits의 "설치 같은 명령" 줄을 다시 봐.',
      back: 2
    },
    {
      type: 'sort',
      kicker: '연습 · 분류 게임',
      title: '이럴 땐 어떤 모드?',
      body: '상황 카드를 알맞은 모드로 **끌어다 놓아 봐**. (폰에서는 카드 탭 → 상자 탭)',
      buckets: [
        { id: 'manual', label: 'Manual' },
        { id: 'plan', label: 'Plan' },
        { id: 'accept', label: 'Accept edits' },
        { id: 'auto', label: 'Auto' }
      ],
      items: [
        { text: '처음 받은 남의 프로젝트. Claude가 뭘 하는지 하나하나 보고 싶어', bucket: 'manual' },
        { text: 'Claude가 칠 명령을 전부 내 눈으로 확인하고 싶어', bucket: 'manual' },
        { text: '버디챗에 로그인 기능 추가. 크게 바뀌니까 방향부터 맞추고 싶어', bucket: 'plan' },
        { text: '어디를 어떻게 고칠지 먼저 정리해서 받고 싶어', bucket: 'plan' },
        { text: '여러 파일의 글자색만 바꾸는 단순 작업. 매번 "예" 누르기 귀찮아', bucket: 'accept' },
        { text: '오래 걸리는 일을 맡기고, 위험한 일만 걸러 줬으면 해', bucket: 'auto' }
      ],
      done: '모르겠으면 **Manual**에서 시작해. 익숙해지면 열쇠를 하나씩 늘리면 돼.'
    },
    {
      type: 'reveal',
      kicker: '결재 창 읽는 법',
      title: 'Claude가 물어보면 뭐라고 답해?',
      body: '물어볼 땐 보통 이런 선택지가 떠. 👇 눌러서 각각 뭘 뜻하는지 봐.',
      front: '결재 창의 선택지',
      back: '✅ **예**\n이번 한 번만 허락.\n\n🔁 **예, 다시 묻지 마**\n명령이면 비슷한 명령을 앞으로도 안 물어봐 (규칙으로 저장돼). 파일 고치기면 **이번 세션 동안만** 안 물어봐.\n\n🙅 **아니오**\n안 해. 그다음 "이렇게 해 줘"라고 다르게 말해 주면 돼.\n\n💡 무슨 명령인지 모르겠으면? 누르기 전에 Claude에게 **"이 명령이 뭐 하는 거야?"** 라고 물어봐.'
    },
    {
      type: 'reveal',
      kicker: '데스크톱 앱에서',
      title: 'Code 탭에서 모드 바꾸는 법',
      body: '네가 쓰는 데스크톱 앱 기준이야. 👇 눌러서 확인해.',
      front: '모드 바꾸는 3가지 방법',
      back: '1. 입력창 **아래 줄의 모드 선택기** 누르기\n2. 입력창의 **+ 메뉴** → Permission mode\n3. 단축키: 윈도우 `Ctrl+Shift+M`, 맥 `Cmd+Shift+M`\n\n⚠️ 데스크톱에선 터미널처럼 `Shift+Tab` 으로 안 바뀌어.\n\n🔒 **Bypass**는 설정(Settings > Code)에서 "Allow bypass permissions mode"를 켜야 메뉴에 나와. **안 켜도 돼.**\n\n📝 Plan으로 계획을 받고 승인하면, Accept edits나 Manual로 바꿔서 실행해 (공식 문서 추천 흐름).'
    },
    {
      type: 'cmds',
      kicker: '터미널에서',
      title: '터미널에서 쓰는 방법 4가지',
      body: '터미널 Claude Code 기준이야. 줄을 하나씩 눌러서 확인해. 윈도우·맥 똑같아.',
      cmds: [
        {
          win: 'Shift+Tab', mac: 'Shift+Tab', say: '**모드 바꾸기** (Claude Code 안에서 키보드로)',
          out: { win: '⏸ manual mode on\n⏵⏵ accept edits on\n⏸ plan mode on\n⏵⏵ auto mode on', mac: '⏸ manual mode on\n⏵⏵ accept edits on\n⏸ plan mode on\n⏵⏵ auto mode on' },
          tip: '누를 때마다 화면 아래 상태 줄이 이 순서로 바뀌어 (Auto는 쓸 수 있는 모델일 때만). 최신 버전은 **Auto로 시작**할 수도 있으니 켜면 상태 줄부터 확인!'
        },
        {
          win: 'claude --permission-mode plan', mac: 'claude --permission-mode plan', say: '**처음부터 Plan 모드로** 켜기',
          also: { win: '`plan` 대신 `default` · `acceptEdits` · `auto` 도 돼', mac: '`plan` 대신 `default` · `acceptEdits` · `auto` 도 돼' },
          out: { win: 'PS C:\\Users\\me\\projects\\buddy-chat> claude --permission-mode plan\n⏸ plan mode on', mac: 'me@MacBook buddy-chat % claude --permission-mode plan\n⏸ plan mode on' },
          tip: '`default` 가 Manual이야. 이름이 달라서 헷갈리니 주의.'
        },
        {
          win: '/permissions', mac: '/permissions', say: '**허용·거부 규칙** 보기 (Claude Code 안에서)',
          out: { win: '> /permissions\n(지금 저장된 허용·물어봄·거부 규칙 목록이 나와)', mac: '> /permissions\n(지금 저장된 허용·물어봄·거부 규칙 목록이 나와)' },
          tip: '"예, 다시 묻지 마"로 저장된 규칙도 여기 보여. 규칙은 **거부 → 물어봄 → 허용** 순서로 따져서, 거부가 항상 이겨.'
        },
        {
          win: 'claude --dangerously-skip-permissions', mac: 'claude --dangerously-skip-permissions', say: '⚠️ **Bypass 모드로 켜기** (쓰지 마!)',
          out: { win: '(거의 아무것도 묻지 않는 Bypass permissions 모드로 켜져)', mac: '(거의 아무것도 묻지 않는 Bypass permissions 모드로 켜져)' },
          tip: '이름부터 "위험하게(dangerously)". 공식 문서도 **인터넷이 끊긴 격리 환경**에서만 쓰라고 해. 인터넷 영상에서 "이거 켜면 편하다"고 해도 따라 하지 마.'
        }
      ]
    },
    {
      type: 'terminal',
      kicker: '실습 · 가짜 터미널',
      title: '열쇠를 직접 바꿔 보기',
      body: '버디챗 폴더에서 시작해. Claude를 켜고, 결재하고, 모드를 바꿔 봐. 터미널 **아래 상태 줄**에 지금 모드가 보여. (진짜 화면과는 조금 달라)',
      claude: true,
      start: 'projects/buddy-chat',
      seed: [
        { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
        { p: 'projects/buddy-chat/README.md', c: '# 버디챗' },
        { p: 'projects/buddy-chat/ios', dir: true },
        { p: 'projects/buddy-chat/server/package.json', c: '{ "name": "buddy-chat-server" }' },
        { p: 'projects/buddy-chat/docs', dir: true }
      ],
      missions: ['pm-start', 'pm-approve', 'pm-accept', 'pm-plan', 'pm-flag']
    },
    {
      type: 'quiz',
      q: '`--dangerously-skip-permissions` (Bypass permissions)는 언제 쓰는 게 맞을까?',
      options: ['"예" 누르기 귀찮을 때', '인터넷이 끊긴 격리된 컨테이너·가상 머신에서만', '중요한 프로젝트일수록'],
      answer: 1,
      explain: '공식 문서: 거의 모든 일을 검사 없이 실행해서, 이상한 지시가 섞여도 막을 수 없어. **격리된 환경에서만** 쓰라고 해. 우리는 안 써도 돼.',
      hint: '이름에 붙은 단어 "dangerously"의 뜻은?',
      back: 7
    },
    {
      type: 'tiles',
      kicker: '정리 · 안전장치 3개',
      title: '열쇠를 줘도 남는 안전장치',
      body: '모드와 상관없이 나를 지켜 주는 장치들이야. **세 장 다 눌러서** 열어 봐.',
      tiles: [
        {
          emoji: '💂', name: 'Auto의 안전 검사',
          back: '실행 전에 위험해 보이는 일을 걸러. 기본으로 막는 예:\n- 인터넷에서 받은 코드 바로 실행 (`curl … | bash`)\n- 강제 push, 실제 서비스 배포\n- 원래 있던 파일을 되돌릴 수 없게 지우기\n\n연속 3번(또는 모두 20번) 막히면 멈추고 나한테 물어봐.'
        },
        {
          emoji: '🚫', name: '거부 규칙', rec: true, ribbon: '꼭 알아 두기',
          back: '`/permissions` 에서 **절대 하지 마** 규칙을 만들 수 있어.\n\n예) `Read(./.env)` → 비밀번호가 든 `.env` 파일을 못 읽게.\n\n거부는 허용보다 **항상 먼저**, Bypass 모드에서도 지켜져.'
        },
        {
          emoji: '🔒', name: '보호 구역',
          back: '`.git`, `.claude` 폴더, `.bashrc` 같은 **설정 파일**은 특별 취급.\n\nManual·Accept edits에서는 고치기 전에 **꼭 물어보고**, Auto에서는 안전 검사를 거쳐.'
        }
      ],
      after: '💡 비밀 파일 지키기(.env)는 파트 3 보안 레슨에서 더 자세히!'
    },
    {
      type: 'project',
      title: '버디챗 로그인 기능, 모드 골라 가며 만들기',
      body: '큰 기능을 추가할 때 모드를 어떻게 바꿔 가는지 따라와. 단계를 눌러 봐.',
      tree: ['buddy-chat/', 'buddy-chat/server/.env', 'buddy-chat/CLAUDE.md', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/server/package.json'],
      steps: [
        { say: '📝 **Plan으로 시작.** 데스크톱은 모드 선택기에서 Plan, 터미널은 아래 명령.', cmd: 'claude --permission-mode plan', focus: ['buddy-chat/'] },
        { say: '"로그인 기능 추가해줘" → Claude가 `server` 와 `ios` 를 둘러보고 **계획서**를 내. 아직 아무것도 안 고쳐.', focus: ['buddy-chat/server/', 'buddy-chat/ios/'] },
        { say: '계획 검토! 비밀번호 같은 비밀 값을 코드에 **직접 적는** 계획이면 승인하지 말고 "`.env` 로 빼 줘"라고 고쳐 달라고 해.', focus: ['buddy-chat/server/.env'] },
        { say: '✅ 계획 승인 → **Accept edits**로 바꿔서 실행. 파일 고치기는 알아서 척척.', focus: ['buddy-chat/server/'] },
        { say: '✋ Claude가 패키지 설치 명령을 치려고 물어봐. 비밀번호를 안전하게 저장해 주는 패키지야. 확인하고 **예**.', cmd: 'npm install bcrypt', focus: ['buddy-chat/server/package.json'] },
        { say: '🚫 마지막으로 `/permissions` 에서 거부 규칙 `Read(./server/.env)` 추가. 이제 Claude는 비밀 파일을 못 읽어.', cmd: '/permissions', focus: ['buddy-chat/server/.env'] }
      ],
      done: '큰 일은 **Plan → 승인 → Accept edits**, 비밀은 **거부 규칙**. 다음은 망쳐도 되돌릴 수 있는 세이브 포인트, **Git**!'
    },
    {
      type: 'boss',
      kicker: '보스 퀴즈',
      title: '보스 퀴즈 👑',
      body: '5문제 중 4개 이상 맞히면 배지 획득!',
      pass: 4,
      questions: [
        { q: '기본 상태(Manual)에서 Claude가 **안 물어보고** 하는 일은?', options: ['파일 고치기', '작업 폴더 안 파일 읽기', 'npm install'], answer: 1, explain: '읽기와 `ls` 같은 보기만 하는 명령은 안 물어봐. 고치기와 다른 명령은 물어봐.' },
        { q: '고치기 전에 **계획서부터** 받는 모드는?', options: ['Accept edits', 'Plan', 'Auto'], answer: 1, explain: 'Plan은 둘러보고 계획을 내. 승인해야 고치기 시작해.' },
        { q: '데스크톱 앱(윈도우)에서 권한 모드 메뉴를 여는 단축키는?', options: ['Shift+Tab', 'Ctrl+Shift+M', 'Ctrl+P'], answer: 1, explain: '맥은 `Cmd+Shift+M`, 윈도우는 `Ctrl+Shift+M`. `Shift+Tab` 은 터미널에서만 돼.' },
        { q: 'Auto 모드에 대한 설명으로 맞는 것은?', options: ['안전 검사가 있으니 100% 안전하다', '묻지 않고 일하지만 위험해 보이는 일은 검사로 걸러진다', 'Bypass와 똑같다'], answer: 1, explain: '공식 문서: 결재는 줄여 주지만 안전을 보장하진 않아.' },
        { q: '`.env` 파일을 Claude가 **절대 못 읽게** 하려면?', options: ['Bypass 모드로 켠다', '/permissions 에서 거부 규칙 Read(./.env) 를 만든다', '파일 이름을 바꾼다'], answer: 1, explain: '거부 규칙은 허용보다 먼저, Bypass에서도 지켜져.' }
      ]
    }
  ]
};
