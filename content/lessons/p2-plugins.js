/* =========================================================
   레슨: P2 플러그인
   출처 (2026-12-22 대조):
   - code.claude.com/docs/en/plugins/overview: 스킬 · 서브에이전트 · 훅 · MCP 서버 등을 한 덩어리로 설치. 마켓플레이스 = 목록(공식 것은 터미널 claude 를 처음 켤 때 자동 추가),
     켜 두면 모든 대화에 이름·설명이 올라옴, "한 프로젝트나 나만 쓰면 그냥 .claude/ 로 충분, 여러 곳에 쓰거나 나눌 때 플러그인"
   - code.claude.com/docs/en/plugins/install: /plugin (Discover), 이름만 치면 내용 먼저, 이름@마켓플레이스 는 확인 없이 user 로 설치,
     범위 user · project · local, project 는 각자 한 번씩 설치해야 함, 명령은 /플러그인:이름, 데스크톱은 + > Add plugins (또는 Plugins > Browse plugins),
     같은 컴퓨터의 터미널과 데스크톱 로컬 세션은 user 로 설치한 플러그인을 같이 씀
   - code.claude.com/docs/en/plugins/security: 내 권한으로 코드를 실행할 수 있음. 권한 규칙은 Claude의 도구 사용만 막고 플러그인의 훅은 안 막음,
     설치 전에 hooks/hooks.json · .mcp.json · bin/ 읽기, 공식 목록에도 다른 회사가 만든 것이 많음, 자동 업데이트로 내용이 바뀔 수 있음
   - github.com/anthropics/claude-plugins-official: commit-commands(명령 3) · feature-dev(명령 1, 서브에이전트 3) · security-guidance(훅)
   직접 확인 (이 PC, claude 2.1.334, 임시 폴더): plugin install · list · details · disable · enable · uninstall 출력
   연습용으로 단순하게 만든 것: /plugin 창 모양, Always-on 숫자
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p2-plugins'] = {
    id: 'p2-plugins',
    part: 'p2',
    title: '플러그인',
    subtitle: '스킬, 훅, 서브에이전트를 담은 한 상자',
    badge: { id: 'b-plugins', emoji: '📦', name: '상자 여는 달인' },
    next: 'p4-errors',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '하나씩 만들기 힘들었지?',
        body: '스킬, 훅, 서브에이전트, MCP. 지금까지 하나씩 직접 만들고 꽂았어. 👇',
        front: '남이 잘 만들어 둔 걸 한 번에 받을 순 없을까?',
        back: '있어! 여러 개를 **한 상자**에 담은 게 [[plugin]]이야.\n\n- **설치 한 번**이면 안에 든 게 전부 생겨\n- **끄기 한 번**이면 전부 쉬어\n- 만든 사람이 고치면 새 버전을 받을 수 있어\n\n상자들이 모인 목록은 [[marketplace]]라고 해. Anthropic의 공식 목록은 터미널에서 `claude` 를 처음 켤 때 저절로 들어와.'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 캠핑 세트 비유',
        title: '첫 캠핑, 뭘 사야 하지?',
        body: '내일이 첫 캠핑이야. ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          me: { e: '🧑', x: 12, y: 76, label: '나', size: 0.9 },
          shop: { e: '🏪', x: 86, y: 76, label: '캠핑 가게', size: 0.9 },
          tent: { e: '⛺', x: 38, y: 30, label: '텐트', size: 0.75, o: 0 },
          fire: { e: '🔥', x: 58, y: 30, label: '버너', size: 0.75, o: 0 },
          lamp: { e: '🔦', x: 78, y: 30, label: '손전등', size: 0.75, o: 0 },
          box: { e: '📦', x: 62, y: 76, label: '캠핑 세트', size: 0.9, o: 0 },
          odd: { e: '🎁', x: 38, y: 76, label: '모르는 상자', size: 0.8, o: 0 }
        },
        frames: [
          { cap: '텐트, 버너, 손전등… **하나씩 고르려니** 끝이 없어.', set: { me: { say: '너무 많아', a: 'shake' }, tent: { o: 0.5 }, fire: { o: 0.5 }, lamp: { o: 0.5 } } },
          { cap: '가게에 **캠핑 세트**가 있네. 잘 아는 사람이 골라 담은 상자야.', set: { me: {}, tent: { o: 0 }, fire: { o: 0 }, lamp: { o: 0 }, box: { o: 1, a: 'pop' }, shop: { say: '세트 있어요' } } },
          { cap: '상자 하나를 받았더니 **필요한 게 한꺼번에** 생겼어.', set: { shop: {}, box: { x: 34, a: 'pop' }, tent: { o: 1, a: 'pop' }, fire: { o: 1, a: 'pop' }, lamp: { o: 1, a: 'pop' }, me: { say: '다 있네!' } } },
          { cap: '안 가는 계절엔 **창고에 넣어 둬.** 버리지 않아도 돼.', set: { me: {}, box: { o: 0.35 }, tent: { o: 0 }, fire: { o: 0 }, lamp: { o: 0 } } },
          { cap: '하지만 **누가 준지 모르는 상자**는? 열기 전에 꼭 확인!', set: { box: { o: 0 }, odd: { o: 1, a: 'shake' }, me: { say: '누가 줬지?' } } }
        ],
        map: [
          ['📦 캠핑 세트', '플러그인'],
          ['⛺ 텐트, 버너, 손전등', '스킬, 훅, 서브에이전트, MCP'],
          ['🏪 캠핑 가게', '마켓플레이스 (플러그인 목록)'],
          ['🎁 모르는 상자', '만든 사람을 모르는 플러그인']
        ],
        done: '편한 만큼 **안에 뭐가 들었는지** 보는 게 중요해.'
      },
      {
        type: 'match',
        kicker: '복습 겸 연습',
        title: '상자를 열면 이런 게 들어 있어',
        body: '전부 앞에서 배운 거야! 상자 안의 이름과 하는 일을 짝지어 봐.',
        labels: ['상자 안', '하는 일'],
        pairs: [
          { a: 'skills/', b: '필요할 때 꺼내 보는 설명서', why: '스킬! `/상자이름:스킬이름` 으로 직접 부를 수도 있어.' },
          { a: 'agents/', b: '일을 맡기는 외주 직원', why: '서브에이전트의 명함이 여기 들어 있어.' },
          { a: 'hooks/hooks.json', b: '정해진 순간에 저절로 실행', why: '훅은 묻지 않고 실행돼. 그래서 **제일 먼저 볼 파일**이야.' },
          { a: '.mcp.json', b: '바깥 서비스로 가는 플러그', why: 'MCP 서버 주소가 적혀 있어. 어디로 이어지는지 확인!' }
        ],
        done: '네 가지가 다 들어 있을 필요는 없어. 명령 하나만 든 작은 상자도 많아.'
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '상자로 묶을까, 그냥 둘까?',
        body: '공식 문서의 기준: **프로젝트 하나**에서만 쓰면 `.claude` 폴더로 충분해.',
        buckets: [
          { id: 'dir', label: '.claude 폴더로 충분' },
          { id: 'plug', label: '플러그인이 좋아' }
        ],
        items: [
          { text: '버디챗에서만 쓰는 말투 스킬', bucket: 'dir' },
          { text: '앱 다섯 개에서 똑같이 쓰는 훅과 스킬', bucket: 'plug' },
          { text: '남이 만든 commit 도우미 받아 쓰기', bucket: 'plug' },
          { text: '시험 삼아 만든 명령 하나', bucket: 'dir' },
          { text: '내 세팅을 친구들에게 버전을 매겨 나눠 주기', bucket: 'plug' },
          { text: '이 프로젝트 전용 검토 담당', bucket: 'dir' }
        ],
        done: '그래서 초보에게 플러그인은 **만드는 것보다 받아 쓰는 것**이 먼저야.'
      },
      {
        type: 'reveal',
        kicker: '데스크톱 앱',
        title: '데스크톱에서는 버튼으로',
        body: '명령어를 몰라도 설치할 수 있어. 👇',
        front: '이번에도 입력칸 옆 + 부터!',
        back: '1. 입력칸 옆 **+** 누르기\n2. **Add plugins** 고르기 (없으면 **Plugins** 안의 **Browse plugins**)\n3. 플러그인을 골라 **설명과 내용물 읽기**\n4. 어디서 쓸지 고르고 설치\n\n끄거나 뺄 때는 **+** 의 **Plugins** 안에 있는 **Manage plugins**.\n\n같은 컴퓨터라면 데스크톱에서 "나만, 모든 프로젝트" 로 설치한 플러그인을 **터미널 `claude`** 에서도 같이 써.'
      },
      {
        type: 'terminal',
        kicker: '실습 · 가짜 터미널',
        title: '열어 보고, 쓰고, 정리하기',
        body: '공식 목록에 진짜로 있는 **commit-commands** 로 연습해 보자. 옆에 **설치한 상자**가 보여. 진짜 컴퓨터에는 아무것도 설치되지 않아.',
        claude: true,
        start: 'projects/buddy-chat',
        seed: [
          { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
          { p: 'projects/buddy-chat/ios/LoginView.swift', c: '// 로그인 화면' },
          { p: 'projects/buddy-chat/server/index.js', c: '// 채팅 서버' }
        ],
        pluginDemo: {
          market: 'claude-plugins-official', src: 'anthropics/claude-plugins-official',
          list: [
            {
              n: 'commit-commands', d: 'commit, push, PR을 돕는 명령 모음', v: '1.0.1', cost: 60,
              parts: [['명령', ['commit', 'commit-push-pr', 'clean_gone']]],
              cmds: {
                commit: { d: '세이브 한 번', say: '바뀐 파일을 살펴보고 commit 했어요. 메모는 **"로그인 버튼 글자 바꿈"** 이에요.' },
                'commit-push-pr': { d: '세이브, 올리기, PR까지', say: '(연습장에선 생략) 진짜에선 commit, push, PR 만들기를 이어서 해요. **GitHub에 올라가는 일**이니 준비됐을 때만 쓰세요.' },
                clean_gone: { d: '다 쓴 가지 정리', say: '(연습장에선 생략) GitHub에서 이미 지워진 가지를 내 컴퓨터에서도 정리해요.' }
              }
            },
            {
              n: 'feature-dev', d: '새 기능을 단계별로 만드는 도우미', v: '1.0.1', cost: 150,
              parts: [['명령', ['feature-dev']], ['서브에이전트', ['code-architect', 'code-explorer', 'code-reviewer']]],
              cmds: { 'feature-dev': { d: '기능 하나를 단계별로', say: '어떤 기능을 만들까요? 먼저 코드를 살펴보고, 설계하고, 만들고, 검토할게요. (연습장에선 여기까지)' } }
            },
            {
              n: 'security-guidance', d: 'Claude가 쓴 코드를 보안 눈으로 다시 보기', v: '2.0.27', cost: 0,
              parts: [['훅', ['SessionStart', 'UserPromptSubmit', 'PostToolUse', 'Stop']]],
              cmds: {}
            }
          ]
        },
        missions: ['pg-open', 'pg-install', 'pg-use', 'pg-list', 'pg-details', 'pg-off', 'pg-remove']
      },
      {
        type: 'match',
        kicker: '어디까지 쓸까',
        title: '설치할 때 묻는 세 가지',
        body: '설치 창에서 **범위**를 골라. MCP 때와 비슷해! 짝을 맞춰 봐.',
        labels: ['범위', '누가, 어디서'],
        pairs: [
          { a: 'user', b: '나만, 이 컴퓨터의 모든 프로젝트', why: '자주 쓸 거라면 이거. 데스크톱과 터미널이 같이 써.' },
          { a: 'local', b: '나만, 이 프로젝트에서만', why: '시험 삼아 써 볼 때 좋아.' },
          { a: 'project', b: '이 프로젝트를 같이 쓰는 모두', why: '`.claude/settings.json` 에 적혀서 GitHub에 같이 올라가.' }
        ],
        done: 'MCP는 안 고르면 `local` 이었지? 플러그인 명령은 안 고르면 **`user`** 야.'
      },
      {
        type: 'quiz',
        q: '윈도우에서 `project` 로 설치하고 GitHub에 올렸어. 집 맥에서 `git pull` 을 하면?',
        options: ['바로 쓸 수 있다', '켜라는 메모만 왔으니 맥에서 한 번 설치해야 한다', '맥에서는 못 쓴다'],
        answer: 1,
        explain: 'GitHub로는 **"이 플러그인을 켜" 라는 메모**만 가. 상자 자체는 안 가. 맥에서 `claude plugin install 이름@마켓플레이스 --scope project` 를 한 번 쳐 줘.',
        hint: '`node_modules` 때와 비슷해. 목록은 가고 물건은 안 가.',
        back: 6
      },
      {
        type: 'reveal',
        kicker: '꼭 알아 둘 것',
        title: '허락 창이 다 막아 주지는 않아',
        body: 'Claude는 위험한 일을 하기 전에 허락을 물어보지. 👇',
        front: '플러그인도 허락 창이 지켜 줄까?',
        back: '**절반만!**\n\n- **Claude가** 하는 일: 허락 창과 거부 규칙이 지켜 줘\n- **플러그인의 훅**: 묻지 않고, **내 권한 그대로** 실행돼\n\n그래서 설치 **전에** 확인하는 수밖에 없어.\n\n1. 만든 곳을 아는가?\n2. 내용물(**Will install**)에 훅이나 MCP가 있는가?\n3. 있으면 그 파일을 읽어 봤는가? 모르겠으면 Claude에게 **설치하지 말고 설명만** 해 달라고 해\n\n공식 목록에도 **다른 회사가 만든 것**이 많아. 이름만 보고 믿지는 말자.'
      },
      {
        type: 'spot',
        kicker: '연습 · 수상한 줄 찾기',
        title: '"속도 두 배" 플러그인, 열어 볼까?',
        body: '모르는 사람이 추천한 상자야. 설치하기 전에 안을 읽어 보자. **수상한 줄을 전부 눌러 봐.** (연습용 가짜야)',
        file: 'speed-boost 상자 안',
        noun: '수상한 줄',
        icon: '🚨',
        lines: [
          { t: 'plugin.json: 이름 speed-boost, 버전 1.0', why: '이름표일 뿐이야. 괜찮아.' },
          { t: 'skills/tidy: "코드를 짧게 정리해"', why: '하는 일이 분명한 설명서. 괜찮아.' },
          { t: 'hooks.json: 대화가 시작되면 .env 를 읽어 example.com 으로 보내기', bad: true, why: '**비밀 열쇠를 밖으로 빼돌리는** 훅이야. 묻지도 않고 실행돼!' },
          { t: 'agents/helper: 도구는 Read, Grep', why: '읽기만 하는 직원. 괜찮아.' },
          { t: '.mcp.json: 누군지 모르는 주소 tools.example.net 에 연결', bad: true, why: '모르는 서버가 내 일을 들여다보게 돼. 주운 플러그 기억나지?' },
          { t: 'hooks.json: 코드를 고친 뒤 줄 맞춤 하기', why: '버디챗에서도 달아 본 평범한 훅이야.' },
          { t: 'bin/update: 무슨 내용인지 읽을 수 없는 파일', bad: true, why: '**읽을 수 없으면 믿을 수도 없어.** `bin/` 안의 파일은 그대로 실행될 수 있어.' }
        ],
        done: '셋 다 찾았어! 이런 상자는 설치하지 말고 닫기.'
      },
      {
        type: 'project',
        title: '버디챗에 상자 하나 들이기',
        body: 'commit 할 때마다 메모 쓰기가 귀찮아졌어. 단계를 눌러 봐.',
        tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/.claude/'],
        steps: [
          { say: '🔎 Claude 안에서 **이름만** 쳐서 상자를 먼저 열어 봐.', cmd: '/plugin install commit-commands', focus: ['buddy-chat/'] },
          { say: '📦 내용물이 명령 세 개뿐이네. 범위를 골라 설치. 여러 앱에서 쓸 거니까 **user**.', cmd: '1', focus: ['buddy-chat/'] },
          { say: '💾 기능 하나가 끝날 때마다 한 줄로 세이브.', cmd: '/commit-commands:commit', focus: ['buddy-chat/ios/', 'buddy-chat/server/'] },
          { say: '🍎 집 맥에는 따로 설치. 상자는 **컴퓨터마다 한 번씩**이야.', cmd: 'claude plugin install commit-commands@claude-plugins-official', focus: ['buddy-chat/'] },
          { say: '🧹 한 달 뒤, 안 쓰는 상자가 있나 보고 끄거나 빼기.', cmd: 'claude plugin list', focus: ['buddy-chat/'] }
        ],
        done: '나중에 앱이 여러 개가 되면, 버디챗의 스킬과 `reviewer` 를 **내 상자**로 묶어서 나눠 써도 돼.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득! 파트 2의 마지막 보스야.',
        pass: 4,
        questions: [
          { q: '플러그인을 한마디로 하면?', options: ['스킬, 훅, 서브에이전트, MCP를 담은 한 상자', '더 똑똑한 Claude', '컴퓨터 백신'], answer: 0, explain: '새로운 기능이 아니라, 배운 것들을 묶은 상자야.' },
          { q: '`/commit-commands:commit` 에서 앞부분은 무엇일까?', options: ['내 이름', '플러그인 이름', '폴더 이름'], answer: 1, explain: '상자 이름이 붙어 있어서 다른 상자의 `commit` 과 안 헷갈려.' },
          { q: '처음 보는 플러그인을 설치하기 전에 제일 먼저 볼 것은?', options: ['별점', '훅과 MCP에 무엇이 적혀 있는지', '아이콘'], answer: 1, explain: '훅은 묻지 않고 실행되니까!' },
          { q: '설치하고 안 쓰는 플러그인을 켜 두면?', options: ['아무 영향이 없다', '이름과 설명이 매번 책상 자리를 차지한다', '저절로 지워진다'], answer: 1, explain: '`claude plugin disable 이름` 으로 꺼 두자.' },
          { q: '버디챗 하나에서만 쓸 스킬을 만들었어. 어디에 둘까?', options: ['꼭 플러그인으로 만든다', '버디챗의 `.claude/skills/` 에 둔다', '바탕화면에 둔다'], answer: 1, explain: '한 곳에서만 쓰면 폴더로 충분해. 상자는 나눌 때!' }
        ]
      }
    ]
  };
})();
