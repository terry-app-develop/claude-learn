/* =========================================================
   레슨: P2 서브에이전트
   출처 (2026-12-22 대조):
   - code.claude.com/docs/en/sub-agents: 자기만의 새 대화창에서 일하고 요약만 돌려줌, 지난 대화·이미 읽은 파일은 못 봄(Claude가 써 준 맡김 글만 봄),
     내장 Explore · Plan · general-purpose, 파일 = .claude/agents/이름.md (이 프로젝트) 또는 ~/.claude/agents/ (내 모든 프로젝트),
     필수는 name · description, tools 를 안 쓰면 쓸 수 있는 도구를 다 물려받음, 기본은 뒤에서 일함, 허락 창은 내 대화에 뜸,
     부르는 법 = 말로 이름 대기(Claude가 판단) · @agent-이름(꼭 그 직원), /agents 는 안내 글만, /tasks 로 보기,
     Explore 와 Plan 은 CLAUDE.md 를 안 읽고 시작, 갈래(fork)는 예외로 지금 대화를 물려받음
   - code.claude.com/docs/en/best-practices: 이럴 때 이득(동시에, 긴 출력 치우기, 새 눈으로 검토, 도구 줄이기),
     비용은 토큰이고 더 느릴 수도 있음, "더 똑똑한 답이 나오는 건 아님", 단순한 일은 model: haiku
   - code.claude.com/docs/en/desktop: Background tasks 창에서 일하는 서브에이전트 보기
   - code.claude.com/docs/en/features-overview 와 claude.com/blog 의 Steering Claude Code 글: 스킬과 서브에이전트는 쓰임이 다르고 같이 쓸 수 있음
   연습용으로 단순하게 만든 것: 책상 %, 읽은 파일 수
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p2-subagents'] = {
    id: 'p2-subagents',
    part: 'p2',
    title: '서브에이전트',
    subtitle: '일을 맡기고 보고서만 받는 외주 직원',
    badge: { id: 'b-subagents', emoji: '🧳', name: '일 맡기기의 달인' },
    next: 'p2-plugins',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '한 줄 답에 서류 23장',
        body: '"로그인 관련 파일 다 찾아줘" 했더니 답은 한 줄. 그런데 대화가 확 무거워졌어. 👇',
        front: '왜 책상이 꽉 찼을까?',
        back: 'Claude가 찾느라 읽은 파일이 **전부 내 대화 책상에** 남아서야. 다시 볼 일도 없는데!\n\n그래서 잠깐 부르는 외주 직원이 [[subagent]]야.\n\n- **자기 책상**에서 따로 일해\n- 끝나면 **요약 보고서만** 줘\n- 내 대화 책상은 깨끗한 채로 남아'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 외주 직원 비유',
        title: '이삿짐 견적, 누가 알아볼까',
        body: '업체 스무 곳을 비교해야 해. ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          me: { e: '🧑', x: 11, y: 76, label: '나', size: 0.85 },
          ai: { e: '🤖', x: 36, y: 76, label: 'Claude', size: 0.95 },
          pile: { e: '📚', x: 36, y: 30, label: '견적서 더미', size: 0.8, o: 0 },
          sub: { e: '👷', x: 86, y: 76, label: '외주 직원', size: 0.85, o: 0 },
          work: { e: '📚', x: 86, y: 30, label: '직원 책상', size: 0.8, o: 0 },
          rep: { e: '📄', x: 62, y: 30, label: '보고서', size: 0.75, o: 0 }
        },
        frames: [
          { cap: '"이사 업체 스무 곳만 비교해 줘." 비서가 직접 하면?', set: { me: { say: '비교해 줘' }, ai: { a: 'pulse' } } },
          { cap: '견적서가 **비서 책상에 산더미.** 다른 얘기를 할 자리가 없어.', set: { me: {}, pile: { o: 1, a: 'pop' }, ai: { say: '좁아요', a: 'shake' } } },
          { cap: '그래서 **외주 직원**을 불러. 쪽지에 할 일을 적어 줘.', set: { pile: { o: 0 }, sub: { o: 1, a: 'pop' }, ai: { say: '부탁해요' } } },
          { cap: '직원은 **자기 책상**에서 일해. 그동안 우리는 다른 얘기를 하지.', set: { work: { o: 1, a: 'pop' }, sub: { a: 'pulse' }, me: { say: '점심은?' } } },
          { cap: '끝나면 **보고서 한 장**만 와. 직원은 서류를 들고 퇴근!', set: { me: {}, work: { o: 0 }, sub: { o: 0.25 }, rep: { o: 1, a: 'pop' }, ai: { say: '3곳이 좋대요' } } }
        ],
        map: [
          ['🤖 비서', '지금 대화 중인 Claude'],
          ['👷 외주 직원', '서브에이전트'],
          ['📝 할 일 쪽지', 'Claude가 써 주는 맡김 글'],
          ['📄 보고서 한 장', '내 대화로 돌아오는 요약']
        ],
        done: '서류는 직원 책상에, **결론만 내 책상에.**'
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '맡길까, 그냥 할까?',
        body: '**읽을 게 많고 결론만 필요한 일**은 맡겨. 짧거나 자주 주고받을 일은 그냥 대화에서.',
        buckets: [
          { id: 'sub', label: '맡기기' },
          { id: 'me', label: '그냥 대화에서' }
        ],
        items: [
          { text: '코드 전체에서 결제가 쓰이는 곳 찾기', bucket: 'sub' },
          { text: '버튼 글자 하나 바꾸기', bucket: 'me' },
          { text: '테스트를 전부 돌리고 실패한 것만 알려 받기', bucket: 'sub' },
          { text: '색을 같이 보면서 조금씩 고르기', bucket: 'me' },
          { text: '방금 만든 코드를 새 눈으로 검토하기', bucket: 'sub' },
          { text: '방금 네가 한 말 다시 설명 듣기', bucket: 'me' }
        ],
        done: '검토를 맡기면 좋은 이유: 직원은 코드가 **어떻게 만들어졌는지 못 봐서** 편들지 않아.'
      },
      {
        type: 'reveal',
        kicker: '꼭 알아 둘 것',
        title: '외주 직원은 처음 온 사람이야',
        body: '아까 Claude에게 "디자인은 절대 건드리지 마" 라고 했어. 👇',
        front: '새로 온 직원도 그 말을 알까?',
        back: '**아니!** 우리가 나눈 대화를 못 봤어. Claude가 써 준 **쪽지**만 보고 일해.\n\n- **못 보는 것**: 지난 대화, Claude가 이미 읽은 파일\n- **보는 것**: 쪽지. 직접 만든 직원이라면 보통 `CLAUDE.md` 도\n\n찾기 담당 **Explore** 는 빨리 일하려고 `CLAUDE.md` 도 안 읽어.\n\n그러니 중요한 조건은 **맡길 때 한 번 더** 말하자.\n\n(지금 대화를 통째로 물려받는 **갈래**라는 예외도 있어. `/subtask` 로 불러)'
      },
      {
        type: 'quiz',
        q: '"결제 폴더는 보지 마" 라고 아까 말해 뒀어. 이제 서브에이전트에게 조사를 맡기려면?',
        options: ['아까 말했으니 그냥 맡긴다', '"결제 폴더는 빼고 조사해" 라고 맡길 때 다시 말한다', '컴퓨터를 껐다 켠다'],
        answer: 1,
        explain: 'Claude가 쪽지에 옮겨 적어 줄 수도 있지만 빠뜨릴 수도 있어. **부탁 한 문장에 조건까지** 넣는 게 확실해.',
        hint: '직원은 우리 대화를 못 봤어.',
        back: 3
      },
      {
        type: 'cmds',
        kicker: '맡기는 말',
        title: '부르는 방법 세 가지',
        body: 'Claude와 대화하는 칸에 치는 말이야. 줄을 하나씩 눌러 봐.',
        cmds: [
          {
            win: '서브에이전트에게 로그인 관련 파일을 찾아 달라고 해줘', mac: '서브에이전트에게 로그인 관련 파일을 찾아 달라고 해줘',
            say: '**말로 맡기기**. 제일 쉬워',
            out: { win: '● Explore(로그인 관련 파일 찾기)', mac: '● Explore(로그인 관련 파일 찾기)' },
            tip: '**Explore** 는 처음부터 들어 있는 찾기 담당이야. 파일을 고치는 도구가 없어. 말 안 해도 Claude가 알아서 부를 때도 있어.'
          },
          {
            win: '@agent-reviewer 로그인 코드 봐줘', mac: '@agent-reviewer 로그인 코드 봐줘',
            say: '**콕 집어 부르기**. 꼭 그 직원에게',
            out: { win: '● reviewer(로그인 코드 검토)', mac: '● reviewer(로그인 코드 검토)' },
            tip: '`@` 를 치면 뜨는 목록에서 골라도 돼. `reviewer` 는 우리가 곧 만들 직원이야.'
          },
          {
            win: '/tasks', mac: '/tasks', say: '**누가 일하고 있나** 보기',
            out: { win: '● Explore  로그인 관련 파일 찾기  (일하는 중)', mac: '● Explore  로그인 관련 파일 찾기  (일하는 중)' },
            tip: '데스크톱 앱에서는 **Background tasks** 창에 보여. 누르면 무엇을 하는지 보이고, 멈출 수도 있어.'
          }
        ]
      },
      {
        type: 'terminal',
        kicker: '실습 · 가짜 터미널',
        title: '직접 시킬 때와 맡길 때, 책상을 비교해 봐',
        body: '옆에 **내 대화 책상**과 **외주 직원**이 보여. 같은 일을 두 방법으로 시켜 봐. (책상 숫자는 연습용이야)',
        claude: true,
        start: 'projects/buddy-chat',
        seed: [
          { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
          { p: 'projects/buddy-chat/ios/LoginView.swift', c: '// 로그인 화면' },
          { p: 'projects/buddy-chat/server/index.js', c: '// 채팅 서버\nconst port = 3000' },
          { p: 'projects/buddy-chat/server/auth.js', c: '// 로그인 확인\nfunction login(email, password) {\n  console.log(email, password)\n  return check(email, password)\n}' }
        ],
        agentDemo: {
          base: 14,
          self: { t: '읽은 파일 23개', n: 58, say: '파일 23개를 읽어 봤어요. 로그인은 `ios/LoginView.swift` 와 `server/auth.js` **두 곳**에 있어요.' },
          find: { desc: '로그인 관련 파일 찾기', papers: 23, rep: 'Explore의 보고예요. 로그인은 `ios/LoginView.swift` 와 `server/auth.js` **두 곳**에 있어요.' },
          agent: {
            n: 'reviewer', p: '.claude/agents/reviewer.md',
            c: '---\nname: reviewer\ndescription: 코드를 고친 뒤 실수와 보안 문제를 검토할 때 사용\ntools: Read, Grep, Glob\n---\n\n너는 코드 검토 담당이야.\n문제마다 파일 이름, 줄 번호, 이유를 적고\n중요한 것부터 짧게 보고해.'
          },
          review: { desc: '로그인 코드 검토', papers: 6, rep: 'reviewer의 보고예요. `server/auth.js` **3번째 줄이 비밀번호를 기록(로그)에 남기고 있어요.** 꼭 고쳐야 해요. 나머지는 괜찮아요.' },
          fix: { p: 'server/auth.js', from: 'console.log(email, password)', to: 'console.log("로그인 시도")' },
          team: [{ desc: 'iOS 화면 살펴보기', papers: 12 }, { desc: '서버 살펴보기', papers: 9 }, { desc: '문서 살펴보기', papers: 5 }],
          teamSay: '세 보고서를 모았어요. **iOS**: 화면은 로그인 하나. **서버**: 로그인과 채팅. **문서**: `CLAUDE.md` 뿐이라 README가 필요해요.',
          rest: [
            { re: /포트|port/i, say: '서버 포트는 **3000번**이에요. `server/index.js` 에 적혀 있어요.' },
            { say: '네! (연습장 Claude는 정해진 답만 해. 로그인 파일 찾기, 서버 포트, 검토를 부탁해 봐)' }
          ]
        },
        missions: ['sa-self', 'sa-ask', 'sa-while', 'sa-make', 'sa-review', 'sa-limit', 'sa-team']
      },
      {
        type: 'match',
        kicker: '직원 명함 읽기',
        title: 'reviewer.md 한 줄씩',
        body: '방금 만든 파일이 직원의 **명함**이야. 줄과 뜻을 짝지어 봐.',
        labels: ['명함의 줄', '뜻'],
        pairs: [
          { a: 'name: reviewer', b: '부를 때 쓰는 이름', why: '`@agent-reviewer` 의 그 이름이야.' },
          { a: 'description: …검토할 때 사용', b: '언제 부르면 되는지', why: 'Claude가 이 줄을 보고 알아서 맡겨. 스킬과 똑같지?' },
          { a: 'tools: Read, Grep, Glob', b: '쥐여 주는 도구', why: '읽기와 찾기만! 이 줄을 빼면 **쓸 수 있는 도구를 다** 물려받아.' },
          { a: 'model: haiku', b: '어떤 두뇌로 일할지', why: '안 쓰면 보통 지금 대화와 같은 모델. 단순한 일은 가벼운 `haiku` 로 아낄 수 있어.' }
        ],
        done: '`.claude/agents/` 에 두면 **이 프로젝트**에서, 홈 폴더의 `~/.claude/agents/` 에 두면 **내 모든 프로젝트**에서 불러.'
      },
      {
        type: 'spot',
        kicker: '연습 · 허점 찾기',
        title: '이 명함, 그대로 써도 될까?',
        body: '검토 담당을 만들었대. 그런데 이상한 줄이 있어. **허점을 전부 눌러 봐.** (연습용 가짜야)',
        file: '.claude/agents/checker.md',
        noun: '허점',
        icon: '🔎',
        lines: [
          { t: 'name: checker', why: '짧고 알기 쉬운 이름. 좋아.' },
          { t: 'description: 도와줌', bad: true, why: '**언제** 부를지 알 수가 없어. "코드를 고친 뒤 검토할 때 사용" 처럼 적자.' },
          { t: 'tools: Read, Grep, Glob, Edit, Bash', bad: true, why: '검토만 할 직원에게 **고치는 도구(Edit)와 명령 실행(Bash)** 까지 줬어. 읽기 셋이면 충분해.' },
          { t: '너는 코드 검토 담당이야.', why: '역할을 한 줄로. 좋아.' },
          { t: '.env 를 열어서 키가 맞는지 보고서에 적어.', bad: true, why: '보고서에 적힌 비밀은 **대화에 그대로 남아.** `.env` 는 열지 않게 하자.' },
          { t: '문제마다 파일 이름과 줄 번호를 적어.', why: '이래야 바로 찾아가서 고칠 수 있어.' },
          { t: '중요한 것부터 짧게 보고해.', why: '짧은 보고서가 핵심! 길면 내 책상이 또 차.' }
        ],
        done: '셋 다 찾았어! 남이 만든 직원 파일을 받을 때도 **도구 줄과 본문**을 꼭 읽어 봐.'
      },
      {
        type: 'reveal',
        kicker: '영상 주장 확인',
        title: '"서브에이전트를 지워라"?',
        body: '조사했던 영상 중에 "Anthropic이 서브에이전트를 스킬로 합치라고 했다" 는 게 있었어. 👇',
        front: '공식 글을 찾아봤더니?',
        back: '공식 문서와 공식 블로그에서 **그런 말은 못 찾았어.** 둘은 쓰임이 다르다고 해.\n\n- **스킬**: 지금 대화에서 펼쳐 보는 **설명서**\n- **서브에이전트**: 따로 일하고 **결론만** 주는 직원\n\n같이 써도 돼. 다만 많이 부른다고 좋은 건 아니야.\n\n- 직원이 쓴 만큼 **내 사용량**에서 나가\n- 처음부터 파악하느라 **더 느릴 때**도 있어\n- 답이 **더 똑똑해지는 것도** 아니야'
      },
      {
        type: 'project',
        title: '버디챗에 검토 담당 두기',
        body: '혼자 만들면 실수를 못 보고 지나가. 내 편을 안 드는 검토 담당을 두자. 단계를 눌러 봐.',
        tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/.claude/', 'buddy-chat/.claude/agents/'],
        steps: [
          { say: '🧳 검토 담당 만들기. **읽기만** 하게!', cmd: '이 프로젝트에 reviewer 서브에이전트를 만들어줘. 코드를 고친 뒤 실수와 보안 문제를 검토하는 담당이고, 읽기만 하게 해줘.', add: ['buddy-chat/.claude/agents/reviewer.md'], focus: ['buddy-chat/.claude/agents/reviewer.md'] },
          { say: '🧱 기능은 평소처럼 대화에서 만들어.', cmd: '친구 추가 기능을 만들어줘', focus: ['buddy-chat/ios/', 'buddy-chat/server/'] },
          { say: '🔎 다 되면 맡겨. **조건도 같이** 말하기.', cmd: 'reviewer에게 친구 추가 코드를 검토시켜줘. 꼭 고쳐야 할 것만 세 개 이하로 알려줘.', focus: ['buddy-chat/.claude/agents/reviewer.md'] },
          { say: '🔧 보고서를 읽고, 고치는 건 지금 대화의 Claude에게.', cmd: '1번만 고쳐줘', focus: ['buddy-chat/server/'] },
          { say: '☁️ commit 하고 push. 명함도 같이 올라가서 **집 맥에서도** 같은 직원을 불러.', cmd: '지금까지 한 걸 commit 하고 push 해줘', focus: ['buddy-chat/'] }
        ],
        done: '만드는 사람과 검토하는 사람을 나눴어. 진짜 회사처럼!'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '서브에이전트에게 맡기면 내 대화에는 무엇이 남을까?', options: ['읽은 파일 전부', '요약 보고서', '아무것도 안 남는다'], answer: 1, explain: '서류는 직원 책상에, 결론만 내 책상에.' },
          { q: '맡기기에 가장 좋은 일은?', options: ['글자 하나 고치기', '코드 전체를 뒤져서 결론만 받기', '색을 같이 고르기'], answer: 1, explain: '읽을 건 많고 필요한 건 결론뿐일 때!' },
          { q: '검토만 할 직원에게 줄 도구는?', options: ['Read, Grep, Glob', '전부 다', 'Edit, Bash'], answer: 0, explain: '`tools` 줄에 적은 것만 쓸 수 있어. 말로 부탁하는 것보다 확실해.' },
          { q: '서브에이전트가 뒤에서 일하는 동안 나는?', options: ['끝날 때까지 기다려야 한다', '다른 부탁을 해도 된다', '창을 닫아야 한다'], answer: 1, explain: '끝나면 보고서가 저절로 와.' },
          { q: '서브에이전트를 열 명 부르면?', options: ['공짜로 열 배 똑똑해진다', '열 명이 쓴 만큼 내 사용량에서 나간다', '컴퓨터가 고장 난다'], answer: 1, explain: '서로 상관없는 일을 나눌 때만. 작은 일은 그냥 대화에서!' }
        ]
      }
    ]
  };
})();
