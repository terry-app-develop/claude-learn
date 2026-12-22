/* =========================================================
   레슨: P2 Plan 모드
   출처 (2026-12-22 대조):
   - code.claude.com/docs/en/permission-modes: Plan = 먼저 조사하고 제안. 파일 수정 도구는 승인 전까지 보통 막힘,
     하지만 계획 중 실행한 터미널 명령은 파일을 바꿀 수 있음. 승인 선택지 3개(Auto / 하나씩 확인 / 계속 다듬기),
     Ctrl+G = 계획서를 편집기로 열기, Shift+Tab = 승인 없이 나가기(승인 창이 떠 있으면 Esc 먼저), defaultMode
   - code.claude.com/docs/en/desktop: 모드 선택기의 Plan, "복잡한 일은 Plan으로 시작, 승인 뒤 Accept edits나 Manual로 실행"
   - code.claude.com/docs/en/commands: /plan [open|description]
   확인 필요: 데스크톱 앱의 승인 버튼 글자 (문서에서 못 찾음)
   "한 문장 기준"(카드 sort)과 "질문 4개"는 공식 문서가 아니라 이 앱의 요령
   ========================================================= */
window.LESSONS = window.LESSONS || {};
window.LESSONS['p2-plan'] = {
  id: 'p2-plan',
  part: 'p2',
  title: 'Plan 모드',
  subtitle: '먼저 계획 받고, 고치고, 승인하기',
  badge: { id: 'b-plan', emoji: '📐', name: '도면 검토관' },
  next: 'p2-context',
  cards: [
    {
      type: 'reveal',
      kicker: '개념 1',
      title: '왜 계획부터 받을까?',
      body: '"채팅방 화면 만들어줘"라고만 했는데 Claude가 파일 10개를 고쳤어. 그런데 내가 생각한 거랑 달라. 👇',
      front: '계획 없이 시키면?',
      back: '다 만든 **뒤에** 방향이 틀린 걸 알면, 되돌리고 다시 시켜야 해.\n\n[[planmode]]는 순서를 바꿔:\n1. Claude가 파일을 읽으며 **둘러봐**\n2. **계획서**를 내\n3. 내가 읽고 **고쳐 달라고** 해\n4. **승인**하면 그때 만들기 시작\n\n글 몇 줄 고치는 게, 만든 코드를 뒤엎는 것보다 훨씬 싸.'
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 집 공사 비유',
      title: '도면 없이 벽부터 부수면',
      body: '부엌을 넓히려고 공사 업자를 불렀어. ▶ 를 눌러 봐.',
      ratio: 52,
      actors: {
        house: { box: true, e: '우리 집', x: 72, y: 50, w: 50, h: 84 },
        kitchen: { e: '🧱', x: 58, y: 40, label: '부엌 벽', size: 0.85 },
        bath: { e: '🧱', x: 84, y: 40, label: '욕실 벽', size: 0.85 },
        table: { e: '🍳', x: 58, y: 74, label: '부엌', size: 0.75 },
        tub: { e: '🛁', x: 84, y: 74, label: '욕실', size: 0.75 },
        me: { e: '🧑', x: 10, y: 74, label: '나', size: 0.85 },
        pro: { e: '👷', x: 32, y: 74, label: '업자', size: 0.85 },
        plan: { e: '📐', x: 21, y: 32, label: '도면', size: 0.85, o: 0 },
        stamp: { e: '✅', x: 30, y: 24, size: 0.6, o: 0 }
      },
      frames: [
        { cap: '"부엌 좀 넓혀 주세요." 부탁은 이 한마디뿐.', set: { me: { say: '부엌 넓혀 주세요' } } },
        { cap: '**도면 없이** 바로 망치를 들었어. 열심히는 하는데…', set: { pro: { x: 71, y: 62, a: 'bounce', say: '시작!' } } },
        { cap: '욕실 벽까지 부쉈어! 다시 쌓으려면 **시간도 돈도 두 배.**', set: { kitchen: { o: 0 }, bath: { o: 0 }, me: { a: 'shake', say: '욕실은 왜요?' } } },
        { cap: '처음으로 돌아가서, 이번엔 **둘러보고 도면부터.** 벽은 아직 그대로야.', set: { kitchen: { o: 1 }, bath: { o: 1 }, pro: { x: 32, y: 74, say: '도면부터 볼게요' }, plan: { o: 1, a: 'pop' } } },
        { cap: '도면을 보니 욕실 벽도 허문다고 적혀 있네? **빨간 펜으로 고쳐.**', set: { me: { say: '욕실은 빼 주세요' }, plan: { a: 'shake' } } },
        { cap: '고친 도면에 **승인 도장.** 이제 공사 시작이야.', set: { stamp: { o: 1, a: 'pop' }, me: { say: '이대로 해 주세요' } } },
        { cap: '부엌 벽만 딱 허물었어. 욕실은 멀쩡!', set: { pro: { x: 72, y: 60 }, kitchen: { o: 0 }, table: { a: 'bounce' }, me: { a: 'hop', say: '완벽해요' } } }
      ],
      map: [
        ['👷 집 둘러보기', 'Claude가 파일을 읽으며 조사'],
        ['📐 도면', '**계획서** (plan)'],
        ['🖍️ 빨간 펜', '"이건 빼 줘"라고 말해서 **다듬기**'],
        ['✅ 승인 도장', '계획 **승인** → 만들기 시작'],
        ['🧱 잘못 부순 벽', '되돌려야 하는 코드']
      ],
      done: '도면 고치기는 공짜, 벽 다시 쌓기는 비싸. Plan 모드는 도면 단계야.'
    },
    {
      type: 'quiz',
      q: 'Plan 모드로 바꾸고 "채팅방 화면 만들어줘"라고 했어. Claude가 **제일 먼저** 내놓는 건?',
      options: ['완성된 화면 파일', '어떻게 만들지 적은 계획서', '설치 명령어'],
      answer: 1,
      explain: '먼저 파일을 읽으며 조사하고 **계획서**를 내. 승인하면 그때 만들기 시작해.',
      hint: '공사 업자가 두 번째에 먼저 꺼낸 것.',
      back: 1
    },
    {
      type: 'cmds',
      kicker: '켜는 법',
      title: '터미널에서 Plan 모드 쓰기',
      body: '줄을 하나씩 눌러 봐. 데스크톱 앱에서는 **입력창 아래 모드 선택기에서 Plan**을 고르면 돼.',
      cmds: [
        {
          win: '/plan 채팅방 화면 만들어줘', mac: '/plan 채팅방 화면 만들어줘', say: '**이번 일만** 계획부터 (Claude Code 안에서)',
          out: { win: '⏸ plan mode on\n(둘러본 뒤 계획서를 내)', mac: '⏸ plan mode on\n(둘러본 뒤 계획서를 내)' },
          tip: '제일 쉬운 방법. 하려던 말 앞에 `/plan` 만 붙이면 돼.'
        },
        {
          win: 'Shift+Tab', mac: 'Shift+Tab', say: '**모드를 돌려서** Plan으로 (키보드)',
          out: { win: '⏸ plan mode on', mac: '⏸ plan mode on' },
          tip: '아래 상태 줄에 `plan mode on` 이 나올 때까지 눌러. 승인 없이 **나갈 때도** Shift+Tab. 승인 창이 떠 있으면 `Esc` 를 먼저 눌러.'
        },
        {
          win: 'claude --permission-mode plan', mac: 'claude --permission-mode plan', say: '**처음부터** Plan 모드로 켜기',
          out: { win: 'PS C:\\Users\\me\\projects\\buddy-chat> claude --permission-mode plan\n⏸ plan mode on', mac: 'me@MacBook buddy-chat % claude --permission-mode plan\n⏸ plan mode on' },
          tip: '처음 보는 프로젝트를 열 때 좋아. 고치기 전에 둘러보기부터 하니까.'
        },
        {
          win: 'Ctrl+G', mac: 'Ctrl+G', say: '계획서를 **편집기로 열어서 직접 고치기**',
          out: { win: '(기본 편집기에 계획서가 열려. 고치고 저장하면 그대로 반영)', mac: '(기본 편집기에 계획서가 열려. 고치고 저장하면 그대로 반영)' },
          tip: '말로 설명하기 귀찮은 작은 수정은 직접 지우고 쓰는 게 빨라. 맥도 Cmd가 아니라 `Ctrl` 이야.'
        }
      ]
    },
    {
      type: 'spot',
      kicker: '연습 · 빨간 펜 들기',
      title: '이 계획서, 승인해도 될까?',
      body: '"**채팅방 화면 만들어줘**"라고만 부탁했더니 온 계획서야. **문제가 있는 줄을 전부 눌러 봐.**',
      file: '계획서',
      noun: '문제',
      icon: '🖍️',
      lines: [
        { t: '목표: 친구와 1:1로 대화하는 채팅방 화면', why: '부탁한 것과 같아. 목표부터 확인하는 거 좋아!' },
        { t: '1. Models/Message.swift 만들기 (보낸 사람, 내용, 시간)', why: '메시지 한 개의 모양을 정하는 파일. 채팅방에 필요해.' },
        { t: '2. Views/ChatRoomView.swift 만들기 (말풍선 목록 + 입력창)', why: '부탁한 화면이 바로 이거야. 어느 파일인지도 적혀 있어.' },
        { t: '3. 로그인 화면도 새로 디자인하기', bad: true, why: '**부탁하지 않은 일**이야. 멀쩡한 화면이 바뀌고, 확인할 것도 늘어나.' },
        { t: '4. 서버 비밀번호를 ChatRoomView.swift 에 적기', bad: true, why: '**비밀이 코드에** 들어가. 보안 레슨에서 배운 그 실수야.' },
        { t: '5. 기존 server 폴더를 지우고 새로 만들기', bad: true, why: '**지우는 단계**는 무조건 멈추고 물어봐. 화면 하나 만드는데 왜 서버를 지워?' },
        { t: '6. 시뮬레이터에서 메시지를 보내 확인하기', why: '다 만든 뒤 어떻게 확인할지 적혀 있어. 좋은 계획의 특징!' }
      ],
      done: '세 줄 다 찾았어. 코드를 몰라도 이 정도는 보이지?'
    },
    {
      type: 'reveal',
      kicker: '계획서 읽는 법',
      title: '코드를 몰라도 되는 질문 4개',
      body: '계획서가 오면 이것만 물어봐. 👇 (공식 규칙이 아니라 이 앱이 정리한 요령이야)',
      front: '질문 4개',
      back: '1. **범위**: 내가 부탁한 것만 있어?\n2. **위험**: 지우기, 비밀번호, 결제 같은 게 끼어 있어?\n3. **장소**: 어느 파일을 고치는지 적혀 있어?\n4. **확인**: 다 되면 어떻게 확인해?\n\n이해 안 되는 줄은 그냥 물어봐:\n"3번이 무슨 뜻이야? 초보도 알게 설명해 줘."\n\n계획 단계에선 **몇 번을 물어봐도** 만들어 둔 코드가 망가질 일이 거의 없어.'
    },
    {
      type: 'terminal',
      kicker: '실습 · 가짜 터미널',
      title: '계획서를 말로 다듬어 봐',
      body: '이번 Claude는 **허점이 3개 있는 계획서**를 내. 빨간 펜으로 다 고친 다음 승인해 봐. (진짜 화면과는 조금 달라)',
      claude: true,
      start: 'projects/buddy-chat',
      seed: [
        { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
        { p: 'projects/buddy-chat/ios/BuddyChat/Views/LoginView.swift', c: '// 로그인 화면 (잘 되는 중)' },
        { p: 'projects/buddy-chat/server/package.json', c: '{ "name": "buddy-chat-server" }' }
      ],
      planDemo: {
        match: /채팅/,
        steps: [
          { id: 'model', t: '`Models/Message.swift` 만들기 (메시지 모양)' },
          { id: 'room', t: '`Views/ChatRoomView.swift` 만들기 (말풍선 + 입력창)' },
          { id: 'login', t: '로그인 화면도 새로 디자인하기' },
          { id: 'secret', t: '서버 비밀번호를 `ChatRoomView.swift` 에 적기' }
        ],
        fixes: [
          { id: 'scope', re: /로그인/, say: '로그인 화면은 건드리지 않을게요.', drop: 'login' },
          { id: 'secret', re: /비밀|\.env|서버/, say: '비밀번호는 앱 코드에 안 적고 `server/.env` 에만 둘게요.', set: { secret: '비밀번호는 `server/.env` 에만 두기 (앱 코드엔 안 적기)' } },
          { id: 'verify', re: /확인|테스트|시험|검사/, say: '마지막에 확인하는 단계를 넣을게요.', add: { id: 'verify', t: '시뮬레이터에서 메시지를 보내 **확인하기**' } }
        ],
        writes: [
          { p: 'ios/BuddyChat/Models/Message.swift', c: '// 메시지 모양: 보낸 사람, 내용, 시간 (연습용 가짜 파일)' },
          { p: 'ios/BuddyChat/Views/ChatRoomView.swift', c: '// 채팅방 화면: 말풍선 + 입력창 (연습용 가짜 파일)', bad: { fix: 'secret', c: '// 채팅방 화면 (연습용 가짜 파일)\nlet password = "가짜비밀번호"  // 앗, 비밀이 코드에!' } },
          { p: 'ios/BuddyChat/Views/LoginView.swift', bad: { fix: 'scope', c: '// 부탁 안 했는데 새로 디자인된 로그인 화면' } }
        ]
      },
      missions: ['pl-mode', 'pl-ask', 'pl-scope', 'pl-secret', 'pl-verify', 'pl-approve']
    },
    {
      type: 'quiz',
      q: '계획은 마음에 들어. 그런데 파일을 고칠 때마다 **하나씩 보고 허락**하고 싶어. 터미널에서 뭘 고를까?',
      options: ['Yes, and use auto mode', 'Yes, manually approve edits', 'No, keep planning'],
      answer: 1,
      explain: '**manually approve edits** = 수정을 하나씩 직접 승인. Auto는 묻는 횟수를 줄이고, keep planning은 계획을 더 다듬는 거야. 데스크톱 앱의 버튼 글자는 다를 수 있어 (확인 필요).',
      hint: 'manually = 손으로 직접.',
      back: 6
    },
    {
      type: 'sort',
      kicker: '연습 · 분류 게임',
      title: '계획부터? 바로?',
      body: '요령: **바꿀 내용을 한 문장으로 말할 수 있으면 바로**, 아니면 계획부터. 알맞은 상자로 옮겨 봐.',
      buckets: [
        { id: 'plan', label: 'Plan 먼저' },
        { id: 'go', label: '바로 시키기' }
      ],
      items: [
        { text: '채팅방 화면 새로 만들기', bucket: 'plan' },
        { text: '버튼 글자 "전송"을 "보내기"로', bucket: 'go' },
        { text: '사진 보내기 기능 추가 (앱과 서버 둘 다)', bucket: 'plan' },
        { text: 'README 오타 고치기', bucket: 'go' },
        { text: '남이 만든 프로젝트를 처음 손보기', bucket: 'plan' },
        { text: '말풍선 색을 회색으로', bucket: 'go' }
      ],
      done: '공식 문서도 "방법부터 검토하고 싶은 **복잡한 일**"에 Plan을 권해. 작은 일까지 계획받으면 오히려 느려.'
    },
    {
      type: 'quiz',
      q: '"Plan 모드니까 내 파일은 **절대** 안 바뀌어." 맞을까?',
      options: ['맞다. 완전히 안전하다', '아니다. 계획 중에 실행한 터미널 명령은 파일을 바꿀 수 있다'],
      answer: 1,
      explain: 'Plan 모드는 Claude의 **파일 수정 도구**를 보통 막아. 하지만 공식 문서에 따르면 조사하느라 실행한 **명령**은 파일을 바꿀 수 있어. 그래서 시작 전에 [[commit]] 한 번, 물어보는 명령은 읽고 허락!',
      hint: '"절대"라는 말이 나오면 의심해 봐.',
      back: 0
    },
    {
      type: 'project',
      title: '버디챗 채팅방 화면, 계획부터',
      body: '진짜로 만들 때의 순서야. 단계를 눌러 봐.',
      tree: ['buddy-chat/', 'buddy-chat/docs/', 'buddy-chat/docs/PLAN.md', 'buddy-chat/ios/', 'buddy-chat/ios/BuddyChat/Views/ChatRoomView.swift', 'buddy-chat/ios/BuddyChat/Models/Message.swift', 'buddy-chat/server/'],
      steps: [
        { say: '💾 시작 전에 세이브. 혹시 몰라서!', cmd: 'git commit -m "채팅방 화면 만들기 전"', focus: ['buddy-chat/'] },
        { say: '📐 계획부터 부탁해. **목표와 하지 말 것**을 같이 적으면 계획이 좋아져.', code: { name: 'Claude에게 (Plan 모드에서)', text: '채팅방 화면을 만들고 싶어.\n- 말풍선 목록 + 아래에 입력창\n- 로그인 화면이랑 서버는 건드리지 마\n- 다 되면 내가 어떻게 확인하는지도 계획에 넣어 줘' }, focus: ['buddy-chat/ios/'] },
        { say: '🔍 Claude가 `ios` 폴더를 둘러보고 계획서를 내. **질문 4개**로 검토: 범위, 위험, 장소, 확인.', focus: ['buddy-chat/ios/BuddyChat/Views/ChatRoomView.swift', 'buddy-chat/ios/BuddyChat/Models/Message.swift'] },
        { say: '🖍️ 이상한 줄은 말로 고쳐. 모르는 말은 물어보고.', code: { name: 'Claude에게', text: '2번은 빼 줘. 그리고 3번이 무슨 뜻인지 초보도 알게 설명해 줘.' }, focus: ['buddy-chat/ios/'] },
        { say: '📄 며칠 걸릴 큰 계획이면 파일로 남겨 달라고 해. 내일 새 대화에서도 이어 갈 수 있어.', code: { name: 'Claude에게', text: '이 계획을 docs/PLAN.md 로 저장해 줘' }, focus: ['buddy-chat/docs/PLAN.md'] },
        { say: '✅ 승인하고 만들기. 데스크톱 공식 안내는 "승인한 뒤 **Accept edits**나 **Manual**로 바꿔서 실행". 끝나면 직접 확인하고 다시 세이브!', cmd: 'git commit -m "채팅방 화면 완성"', focus: ['buddy-chat/ios/BuddyChat/Views/ChatRoomView.swift'] }
      ],
      done: '세이브 → 계획 → 빨간 펜 → 승인 → 확인 → 세이브. 큰 기능은 늘 이 순서야.'
    },
    {
      type: 'boss',
      kicker: '보스 퀴즈',
      title: '보스 퀴즈 👑',
      body: '5문제 중 4개 이상 맞히면 배지 획득!',
      pass: 4,
      questions: [
        { q: 'Plan 모드의 순서로 맞는 것은?', options: ['만들기 → 계획 → 승인', '둘러보기 → 계획서 → 다듬기 → 승인 → 만들기', '승인 → 계획서 → 둘러보기'], answer: 1, explain: '만들기는 승인 다음이야. 도면 먼저, 공사는 나중.' },
        { q: '이번 일만 계획부터 받고 싶어. 제일 쉬운 방법은?', options: ['/plan 뒤에 할 일을 적는다', '/exit 를 친다', '컴퓨터를 다시 켠다'], answer: 0, explain: '`/plan 채팅방 화면 만들어줘` 처럼 앞에 붙이면 돼.' },
        { q: '계획서에 부탁하지 않은 일이 들어 있어. 어떻게 할까?', options: ['일단 승인한다', '"그건 빼 줘"라고 말해 계획을 다듬는다', 'Claude Code를 지운다'], answer: 1, explain: '계획은 몇 번이든 다시 고칠 수 있어. 승인은 마음에 들 때만.' },
        { q: '계획 없이 바로 시켜도 되는 일은?', options: ['버튼 글자 하나 바꾸기', '앱과 서버를 같이 고치는 새 기능', '처음 보는 프로젝트 크게 바꾸기'], answer: 0, explain: '한 문장으로 설명되는 작은 일은 바로 시키는 게 빨라.' },
        { q: 'Plan 모드를 써도 시작 전에 git commit 을 하면 좋은 이유는?', options: ['Plan 모드에 꼭 필요해서', '계획 중 실행한 명령이 파일을 바꿀 수도 있어서', 'Claude가 빨라져서'], answer: 1, explain: 'Plan 모드가 100% 막아 주는 건 아니야. 세이브가 있으면 언제든 되돌릴 수 있어.' }
      ]
    }
  ]
};
