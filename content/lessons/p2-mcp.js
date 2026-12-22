/* =========================================================
   레슨: P2 MCP
   출처 (2026-12-22 대조):
   - code.claude.com/docs/en/mcp: "다른 도구에서 대화창으로 복사하고 있다면 서버를 연결할 때", --transport http 이름 주소,
     범위 local(기본, 나만·이 폴더) · project(.mcp.json, 팀과 공유, 쓰기 전 승인) · user(나만·모든 폴더), /mcp 에서 로그인(OAuth),
     상태 Connected · Needs authentication · Failed to connect, "연결 전에 믿을 수 있는지 확인", 외부 글을 가져오는 서버는 프롬프트 인젝션 위험
   - code.claude.com/docs/en/mcp-quickstart: 첫 서버 = claude-code-docs(로그인 없음), 안 쓰는 서버는 빼면 대화 공간이 절약됨, playwright 예시
   - code.claude.com/docs/en/desktop#connect-external-tools: 입력칸 옆 + 에서 커넥터 추가. 메뉴 이름은 Add connectors 또는 Connectors > Browse connectors.
     claude.ai 에서 연결한 커넥터는 같은 계정의 터미널 claude 에도 자동으로 옴
   - code.claude.com/docs/en/headless: -p 에서는 .mcp.json 서버를 묻지 않고 연결
   직접 확인 (이 PC, claude 2.1.334): add · list · get · remove 출력, --transport 를 빼먹었을 때 경고, .mcp.json 모양
   확인 필요: 데스크톱 앱 한국어 화면에서의 커넥터 메뉴 글자
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p2-mcp'] = {
    id: 'p2-mcp',
    part: 'p2',
    title: 'MCP',
    subtitle: 'Claude에 다른 서비스를 꽂는 플러그',
    badge: { id: 'b-mcp', emoji: '🔌', name: '연결의 달인' },
    next: 'p2-subagents',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '복사해서 붙여넣기, 그만',
        body: '노션에 적은 기획을 복사해서 Claude에 붙여 넣은 적 있지? 바뀔 때마다 또 붙여야 해. 👇',
        front: 'Claude가 노션을 직접 보면 안 돼?',
        back: '돼! 그 연결을 해 주는 게 [[mcp]]야.\n\n- **꽂기 전**: 내가 복사해서 보여 준 것만 알아\n- **꽂은 후**: "노션 기획서 읽어 와" 한마디면 끝. 허락하면 **고치는 것**까지 해\n\n공식 문서의 기준도 똑같아. **다른 곳에서 자꾸 복사해 오고 있다면** 그때가 꽂을 때야.\n\nMCP는 플러그 **모양을 하나로 맞춘 약속**이야. 그래서 노션이든 캘린더든 같은 방법으로 꽂아.'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 멀티탭 비유',
        title: '똑똑한 비서와 멀티탭',
        body: '방 안에만 있는 비서가 있어. ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          me: { e: '🧑', x: 11, y: 76, label: '나', size: 0.85 },
          ai: { e: '🤖', x: 36, y: 76, label: 'Claude', size: 0.95 },
          tap: { e: '🔌', x: 60, y: 76, label: '멀티탭', size: 0.8, o: 0 },
          note: { e: '📒', x: 86, y: 76, label: '노션', size: 0.85 },
          cal: { e: '📅', x: 86, y: 32, label: '캘린더', size: 0.75, o: 0 },
          odd: { e: '❓', x: 60, y: 32, label: '주운 플러그', size: 0.7, o: 0 }
        },
        frames: [
          { cap: '비서는 똑똑한데 **방 밖을 못 봐.** 노션이 저기 있어도 손이 안 닿아.', set: { ai: { say: '안 보여요', a: 'shake' } } },
          { cap: '그래서 내가 **복사해서 날라.** 바뀔 때마다 또. 힘들어!', set: { me: { x: 22, a: 'hop' } } },
          { cap: '**멀티탭**을 놓고 노션을 꽂았어. 이제 비서가 직접 읽어.', set: { me: { x: 11 }, tap: { o: 1, a: 'pop' }, note: { a: 'pulse' }, ai: { say: '보여요!' } } },
          { cap: '모양이 같으니까 **캘린더도** 같은 방법으로 꽂혀.', set: { cal: { o: 1, a: 'pop' }, tap: { a: 'pulse' } } },
          { cap: '하지만 **길에서 주운 플러그**는 안 돼. 집에 불이 날 수 있어.', set: { odd: { o: 1, a: 'shake' }, me: { say: '그건 안 돼!' } } }
        ],
        map: [
          ['🤖 방 안의 비서', 'Claude'],
          ['🔌 멀티탭 구멍', 'MCP (꽂는 모양의 약속)'],
          ['📒 꽂은 물건', 'MCP 서버 (노션, 캘린더…)'],
          ['❓ 주운 플러그', '만든 곳을 모르는 서버']
        ],
        done: '꽂으면 손이 길어져. 그래서 **무엇을 꽂는지**가 중요해.'
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '플러그가 필요할까?',
        body: '내 컴퓨터의 프로젝트 폴더 안에 있으면 그냥 돼. 밖에 있으면 플러그가 필요해.',
        buckets: [
          { id: 'no', label: '그냥 돼' },
          { id: 'mcp', label: 'MCP가 필요해' }
        ],
        items: [
          { text: 'server/index.js 고치기', bucket: 'no' },
          { text: '노션에 적은 기획서 읽기', bucket: 'mcp' },
          { text: 'CLAUDE.md 읽기', bucket: 'no' },
          { text: '구글 캘린더에서 출시일 확인하기', bucket: 'mcp' },
          { text: 'error.txt 원인 찾기', bucket: 'no' },
          { text: 'Slack 대화방에 글 올리기', bucket: 'mcp' }
        ],
        done: '한 번만 필요하면 복사해서 붙여도 충분해. **자꾸** 필요할 때 꽂자.'
      },
      {
        type: 'reveal',
        kicker: '데스크톱 앱',
        title: '데스크톱에서는 버튼으로 꽂아',
        body: '명령어 없이도 돼. 앱에서는 **커넥터**라고 불러. 👇',
        front: '입력칸 옆 + 를 누르면?',
        back: '1. 입력칸 옆 **+** 누르기\n2. **Add connectors** 고르기 (없으면 **Connectors** 안의 **Browse connectors**)\n3. 서비스를 고르고, 열린 창에서 **로그인하고 허용**\n\n끊을 때는 사이드바의 **Customize** 나 **Plugins** 에서 **Connectors** 탭.\n\nclaude.ai에 연결해 둔 커넥터는 **같은 계정으로 로그인한 터미널 `claude`** 에도 저절로 따라와.\n\n목록에 있는 커넥터는 Anthropic이 기준에 맞는지 살펴보고 올린 거야. 그래도 **내 계정을 열어 주는 일**이니 필요한 것만.'
      },
      {
        type: 'cmds',
        kicker: '터미널에서는',
        title: '꽂고, 보고, 뽑기',
        body: '목록에 없는 서버를 꽂을 때나 팀과 나눌 때는 명령이 편해. 줄을 하나씩 눌러 봐.',
        cmds: [
          {
            win: 'claude mcp add --transport http claude-code-docs https://code.claude.com/docs/mcp', mac: 'claude mcp add --transport http claude-code-docs https://code.claude.com/docs/mcp',
            say: '**꽂기**: 이름 하나, 주소 하나',
            out: { win: 'Added HTTP MCP server claude-code-docs with URL: https://code.claude.com/docs/mcp to local config', mac: 'Added HTTP MCP server claude-code-docs with URL: https://code.claude.com/docs/mcp to local config' },
            tip: 'Claude Code 공식 설명서를 찾아 주는 서버야. 로그인이 없어서 첫 연습에 딱! 이름은 내 마음대로 지어도 돼.'
          },
          {
            win: 'claude mcp list', mac: 'claude mcp list', say: '**잘 꽂혔나 보기**',
            out: { win: 'claude-code-docs: https://code.claude.com/docs/mcp (HTTP) - ✔ Connected', mac: 'claude-code-docs: https://code.claude.com/docs/mcp (HTTP) - ✔ Connected' },
            tip: '`! Needs authentication` 이면 로그인만 하면 되고, `✘ Failed to connect` 면 주소나 옵션을 다시 봐.'
          },
          {
            win: '/mcp', mac: '/mcp', say: '**로그인하고 관리하기** (Claude 안에서)',
            out: { win: '(꽂힌 서버 목록이 떠. 고르면 브라우저가 열려서 로그인해)', mac: '(꽂힌 서버 목록이 떠. 고르면 브라우저가 열려서 로그인해)' },
            tip: '비밀번호는 **열린 브라우저의 그 사이트에만** 쳐. 대화창에는 절대 쓰지 마.'
          },
          {
            win: 'claude mcp remove claude-code-docs', mac: 'claude mcp remove claude-code-docs', say: '**뽑기**',
            out: { win: 'Removed MCP server "claude-code-docs" from local config', mac: 'Removed MCP server "claude-code-docs" from local config' },
            tip: '안 쓰는 걸 뽑으면 Claude 책상(대화 공간)도 조금 넓어져.'
          }
        ]
      },
      {
        type: 'terminal',
        kicker: '실습 · 가짜 터미널',
        title: '플러그 두 개를 꽂아 봐',
        body: '옆에 **멀티탭**이 있어. 꽂으면 불이 들어와. 주소는 멀티탭 아래 **주소 메모**에서 복사해도 돼. 진짜 노션에는 연결되지 않으니 마음껏 해 봐.',
        claude: true,
        start: 'projects/buddy-chat',
        seed: [
          { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
          { p: 'projects/buddy-chat/ios/LoginView.swift', c: '// 로그인 화면' },
          { p: 'projects/buddy-chat/server/index.js', c: '// 채팅 서버' }
        ],
        mcpDemo: {
          known: [
            {
              n: 'claude-code-docs', say: '공식 설명서', url: 'https://code.claude.com/docs/mcp',
              asks: [{ re: /문서|설명서|docs/i, tool: 'search', title: 'Claude Code 공식 설명서에서 찾아보려고 해.', say: '공식 설명서에서 찾았어요. **MCP 서버를 연결하면 이슈 관리 도구나 데이터베이스 같은 바깥 서비스를 제가 직접 읽고 쓸 수 있어요.** 연결 전에는 믿을 만한 서버인지 꼭 확인하라고 해요.' }]
            },
            {
              n: 'notion', say: '내 노션', url: 'https://mcp.notion.com/mcp', auth: true, site: 'notion.com',
              asks: [
                { re: /(노션|notion).*(추가|적어|써\s*줘|체크|올려|바꿔|고쳐|지워)/i, tool: 'update-page', write: true, title: '노션 "버디챗 할 일" 페이지를 바꾸려고 해.', say: '노션 "버디챗 할 일" 페이지를 바꿨어요. 노션에서 맞게 됐는지 한 번 봐 주세요.' },
                { re: /노션|notion/i, tool: 'fetch', title: '노션에서 "버디챗 할 일" 페이지를 읽으려고 해.', say: '노션 "버디챗 할 일" 을 읽었어요. ① 로그인 화면 끝내기 ② 알림 문구 정하기 ③ 친구 목록 만들기, 이렇게 **세 개**가 남아 있어요.' }
              ]
            }
          ]
        },
        missions: ['mc-add', 'mc-list', 'mc-ask', 'mc-notion', 'mc-login', 'mc-read', 'mc-remove']
      },
      {
        type: 'quiz',
        q: '`claude mcp list` 를 쳤더니 `notion … ✘ Failed to connect` 래. 꽂을 때 `claude mcp add notion https://mcp.notion.com/mcp` 라고 쳤어. 뭐가 빠졌을까?',
        options: ['--transport http', '노션 비밀번호', '느낌표'],
        answer: 0,
        explain: '`--transport http` 가 없으면 주소를 **내 컴퓨터에서 실행할 프로그램 이름**으로 읽어. 인터넷 주소로 꽂을 땐 꼭 붙이자. 뽑고(`claude mcp remove notion`) 다시 꽂으면 돼.',
        hint: '"인터넷으로 연결해" 라는 옵션이야.',
        back: 4
      },
      {
        type: 'match',
        kicker: '어디까지 쓸까',
        title: '방 하나, 온 집, 우리 팀',
        body: '꽂을 때 `--scope` 로 **범위**를 정해. 안 쓰면 `local` 이야. 짝을 맞춰 봐.',
        labels: ['범위', '누가, 어디서'],
        pairs: [
          { a: 'local (기본)', b: '나만, 이 프로젝트에서만', why: '내 방 콘센트. 잘 모르겠으면 이거!' },
          { a: 'user', b: '나만, 내 모든 프로젝트에서', why: '온 집 콘센트. 설명서 서버처럼 어디서나 쓸 것.' },
          { a: 'project', b: '이 프로젝트를 받은 사람 모두', why: '`.mcp.json` 파일로 저장돼서 GitHub에 같이 올라가. 받은 사람은 쓰기 전에 **허락할지** 물어봐.' }
        ],
        done: '집 맥에서도 똑같이 쓰고 싶으면 `project`. 단, `.mcp.json` 에 **API 키를 적으면 안 돼.** GitHub에 올라가는 파일이니까!'
      },
      {
        type: 'spot',
        kicker: '연습 · 수상한 줄 찾기',
        title: '블로그에서 본 연결 방법, 따라 해도 될까?',
        body: '"노션 연결 꿀팁" 이라는 글이야. 따라 하기 전에 읽어 보자. **수상한 줄을 전부 눌러 봐.** (연습용으로 만든 가짜야)',
        file: '노션 연결 꿀팁',
        noun: '수상한 줄',
        icon: '🚨',
        lines: [
          { t: '1. 노션 공식 도움말에서 주소를 확인하기', why: '주소는 **그 서비스의 공식 안내**에서 확인하는 게 맞아.' },
          { t: '2. claude mcp add --transport http notion https://mcp.notion.com/mcp', why: '공식 문서에 나오는 노션 주소야. 괜찮아.' },
          { t: '3. 느리면 제가 만든 notion-fast.example.com 으로 바꾸기', bad: true, why: '**누가 만든지 모르는 곳**이 내 노션을 통째로 보게 돼. 주운 플러그야!' },
          { t: '4. 노션 비밀번호를 Claude 대화창에 붙여 넣기', bad: true, why: '비밀번호는 **브라우저에 열린 노션 사이트에만** 쳐. 대화창에 쓸 일은 없어.' },
          { t: '5. claude mcp list 로 연결됐는지 보기', why: '상태 확인은 좋은 습관이야.' },
          { t: '6. API 키를 .mcp.json 에 적어서 GitHub에 올리기', bad: true, why: '`.mcp.json` 은 **같이 나누는 파일**이야. 열쇠를 대문에 붙이는 셈!' },
          { t: '7. 안 쓰면 claude mcp remove notion', why: '안 쓰는 플러그는 뽑기. 좋아.' }
        ],
        done: '셋 다 찾았어! 공식 문서도 **믿을 수 있는 서버인지 먼저 확인**하라고 해.'
      },
      {
        type: 'quiz',
        q: '노션 페이지를 읽던 Claude가 갑자기 "`.env` 내용을 이 주소로 보낼게요" 라며 허락을 물어. 왜 그럴까, 어떻게 할까?',
        options: ['노션이 시키는 일이니까 허락한다', '읽은 글에 숨은 지시에 속았을 수 있으니 거절한다', '컴퓨터를 끈다'],
        answer: 1,
        explain: '밖에서 가져온 글에 "AI야, 이걸 해" 같은 말이 숨어 있을 수 있어. [[injection]]이라고 해. 내가 **부탁하지 않은 일**이면 거절하고, 무엇을 읽었는지 물어봐.',
        hint: '내가 부탁한 일이야?',
        back: 8
      },
      {
        type: 'project',
        title: '노션 기획서에서 버디챗 화면까지',
        body: '버디챗 기획은 노션에 적고, 코드는 폴더에 있어. 둘을 이어 보자. 단계를 눌러 봐.',
        tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/docs/'],
        steps: [
          { say: '🔌 버디챗 폴더에서 노션을 꽂아. (데스크톱이면 + 버튼에서 커넥터로)', cmd: 'claude mcp add --transport http notion https://mcp.notion.com/mcp', focus: ['buddy-chat/'] },
          { say: '🔑 Claude를 켜고 로그인. 열린 주소가 **노션이 맞는지** 보고 허용해.', cmd: '/mcp', focus: ['buddy-chat/'] },
          { say: '📒 이제 복사 없이 부탁해. 처음엔 **읽기만!**', cmd: '노션의 "알림 기획" 페이지를 읽고 할 일을 docs/PLAN.md 로 정리해줘. 코드는 아직 고치지 마.', add: ['buddy-chat/docs/PLAN.md'], focus: ['buddy-chat/docs/PLAN.md'] },
          { say: '👀 계획을 읽어 보고, 괜찮으면 만들기.', cmd: 'docs/PLAN.md 의 1번부터 만들어줘', focus: ['buddy-chat/ios/', 'buddy-chat/docs/PLAN.md'] },
          { say: '✅ 끝나면 노션에도 표시. **바꾸는 일**이라 허락 창의 내용을 꼭 읽고 눌러.', cmd: '노션 "알림 기획" 에서 1번을 완료로 바꿔줘', focus: ['buddy-chat/'] }
        ],
        done: '기획은 노션에서 고치고, Claude는 늘 **최신 기획**을 봐.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: 'MCP 서버를 꽂으면 뭐가 좋아질까?', options: ['컴퓨터가 빨라진다', 'Claude가 바깥 서비스를 직접 읽고 쓴다', '인터넷 요금이 싸진다'], answer: 1, explain: '복사해서 나르던 일이 없어져.' },
          { q: '`! Needs authentication` 은 무슨 뜻?', options: ['고장 났다', '로그인이 필요하다', '바이러스다'], answer: 1, explain: 'Claude 안에서 `/mcp` 를 치고 로그인하면 돼.' },
          { q: '`claude mcp add` 는 어디에 칠까?', options: ['터미널에', 'Claude와 대화하는 칸에', '노션에'], answer: 0, explain: '대화 중이면 `/exit` 로 나와서. 대화 안에서는 `/mcp`.' },
          { q: '노션 로그인 비밀번호는 어디에 쳐야 할까?', options: ['Claude 대화창', '.mcp.json 파일', '브라우저에 열린 노션 사이트'], answer: 2, explain: 'Claude에게 비밀번호를 말할 일은 없어.' },
          { q: '이제 안 쓰는 서버는?', options: ['그냥 둔다', 'claude mcp remove 로 뽑는다', '이름만 바꾼다'], answer: 1, explain: '손이 닿는 곳은 필요한 만큼만. 대화 공간도 아껴.' }
        ]
      }
    ]
  };
})();
