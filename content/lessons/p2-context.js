/* =========================================================
   레슨: P2 대화 정리 (/clear · /compact)
   출처 (2026-12-22 대조):
   - code.claude.com/docs/en/how-claude-code-works, context-window: 컨텍스트에 들어가는 것, 꽉 차면 자동 요약,
     초반의 자세한 지시는 사라질 수 있음 → 계속 지킬 규칙은 CLAUDE.md, 요약 뒤에도 프로젝트 CLAUDE.md는 디스크에서 다시 읽음
   - code.claude.com/docs/en/commands, sessions: /context, /compact [지시], /clear [이름](별칭 /reset /new), /resume, /btw
   - code.claude.com/docs/en/best-practices, costs: 요즘 모델은 대부분 1M 토큰 창이라 꽉 차는 일은 드묾. 그래도 상관없는 일 사이엔 /clear
     (답이 좋아지고 사용량이 줄어듦). 같은 걸 두 번 고쳐도 틀리면 /clear 후 더 좋은 부탁. 큰 대화의 /compact 는 그 자체로 큰 요청
   - code.claude.com/docs/en/desktop: 입력창 아래 컨텍스트 미터, /context·/compact 입력 가능, 새 세션 = Ctrl+N / Cmd+N
   카드 속 % 숫자는 전부 연습용
   ========================================================= */
window.LESSONS = window.LESSONS || {};
window.LESSONS['p2-context'] = {
  id: 'p2-context',
  part: 'p2',
  title: '대화 정리',
  subtitle: '/compact 로 줄이고, /clear 로 새로 시작하기',
  badge: { id: 'b-context', emoji: '🗂️', name: '책상 정리의 달인' },
  next: 'p2-rewind',
  cards: [
    {
      type: 'reveal',
      kicker: '개념 1',
      title: 'Claude에게는 책상이 하나 있어',
      body: '아까 정한 버튼 색을 Claude가 갑자기 헷갈려 해. 왜 그럴까? 👇',
      front: '책상 위에 뭐가 있길래?',
      back: '대화하는 동안 **책상**에 서류가 계속 쌓여:\n\n- 내가 한 말, Claude의 대답\n- Claude가 읽은 **파일**\n- 실행한 명령의 **결과**(에러 포함)\n- `CLAUDE.md` 규칙\n\n이 책상이 [[context]]야. 말을 한 번 걸 때마다 Claude는 **책상 전체**를 다시 봐. 상관없는 서류가 많으면 답도 흐려지고 사용량도 더 들어.'
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 책상 비유',
      title: '서류가 산더미가 되면',
      body: 'Claude의 책상을 구경해 보자. ▶ 를 눌러 봐.',
      ratio: 54,
      actors: {
        desk: { box: true, e: '책상', x: 60, y: 57, w: 46, h: 62 },
        rule: { e: '📌', x: 60, y: 12, label: 'CLAUDE.md', size: 0.65 },
        me: { e: '🧑', x: 10, y: 74, label: '나', size: 0.85 },
        bot: { e: '🤖', x: 27, y: 74, label: 'Claude', size: 0.85 },
        talk: { e: '💬', x: 46, y: 46, label: '로그인 대화', size: 0.75, o: 0 },
        files: { e: '📚', x: 60, y: 72, label: '읽은 파일', size: 0.75, o: 0 },
        bug: { e: '🐞', x: 74, y: 46, label: '에러 기록', size: 0.75, o: 0 },
        memo: { e: '📝', x: 60, y: 56, label: '요약 메모', size: 0.85, o: 0 },
        drawer: { e: '🗄️', x: 91, y: 74, label: '서랍', size: 0.85 }
      },
      frames: [
        { cap: '새 대화를 켜면 책상은 비어 있어. 벽에는 늘 **CLAUDE.md** 메모가 붙어 있고.', set: { rule: { a: 'pop' }, me: { say: '로그인 만들자' } } },
        { cap: '일을 하면 대화, 읽은 파일, 에러 기록이 **차곡차곡 쌓여.**', set: { talk: { o: 1, a: 'pop' }, files: { o: 1, a: 'pop' }, bug: { o: 1, a: 'pop' } } },
        { cap: '"버튼 색 뭐였지?" 산더미가 되면 **중요한 서류를 찾기 어려워.**', set: { bot: { a: 'shake', say: '어… 어디 있지' } } },
        { cap: '`/compact` = 서류 더미를 **메모 한 장으로 요약.** 같은 일을 계속할 때 써.', set: { talk: { o: 0 }, files: { o: 0 }, bug: { o: 0 }, memo: { o: 1, a: 'pop' }, bot: { say: '한 장이면 충분!' } } },
        { cap: '이제 다른 일을 할 거야. `/clear` = 하던 걸 **서랍에 넣고 빈 책상**에서 시작.', set: { memo: { x: 91, y: 52, o: 0 }, drawer: { a: 'bounce' }, me: { say: '서버 하자' } } },
        { cap: '빈 책상이라 버튼 색은 몰라. 하지만 **벽에 붙은 CLAUDE.md는 그대로** 보여.', set: { rule: { a: 'bounce' }, bot: { say: '규칙은 알아요' } } },
        { cap: '`/resume` = 서랍에서 지난 대화를 **다시 꺼내기.** 버린 게 아니었어!', set: { memo: { x: 60, y: 56, o: 1, a: 'pop' }, drawer: { a: 'bounce' }, me: { a: 'hop' } } }
      ],
      map: [
        ['🗂️ 책상', '[[context]] (Claude가 지금 보고 있는 전부)'],
        ['📝 메모 한 장', '`/compact` 요약하고 **계속**'],
        ['🧹 빈 책상', '`/clear` **새로** 시작'],
        ['🗄️ 서랍', '`/resume` 지난 대화 꺼내기'],
        ['📌 벽에 붙은 메모', '`CLAUDE.md` 새 대화에서도 읽음']
      ],
      done: '같은 일이면 요약, 다른 일이면 새 책상. 오늘은 이것만 기억하면 돼.'
    },
    {
      type: 'quiz',
      q: '책상이 정말로 **꽉 차면** 어떻게 될까?',
      options: ['Claude Code가 꺼지고 대화가 사라진다', 'Claude가 알아서 대화를 요약하고 계속한다', '내 파일이 지워진다'],
      answer: 1,
      explain: '자동으로 요약하고 이어 가. 요즘 모델은 책상이 아주 커서 꽉 차는 일 자체가 드물어. 다만 자동 요약은 **뭘 남길지 Claude가 짐작**해서 정해. 그래서 직접 정리하는 법을 배우는 거야.',
      hint: '서류 더미가 메모 한 장이 됐던 장면을 떠올려 봐.',
      back: 1
    },
    {
      type: 'cmds',
      kicker: '정리 도구',
      title: '책상 정리 명령 5개',
      body: 'Claude Code 안에서 치는 명령이야. 줄을 하나씩 눌러 봐.',
      cmds: [
        {
          win: '/context', mac: '/context', say: '책상이 **얼마나 찼는지** 보기',
          out: { win: '(종류별로 얼마나 차지하는지 색깔 칸으로 보여 줘)', mac: '(종류별로 얼마나 차지하는지 색깔 칸으로 보여 줘)' },
          tip: '데스크톱 앱은 **입력창 아래 표시**를 눌러도 보여. `/context` 도 똑같이 쳐도 돼.'
        },
        {
          win: '/compact 로그인 화면에서 정한 것 남겨줘', mac: '/compact 로그인 화면에서 정한 것 남겨줘', say: '**요약하고 계속** 하기',
          out: { win: '(긴 대화가 요약으로 바뀌고, 하던 일을 이어 가)', mac: '(긴 대화가 요약으로 바뀌고, 하던 일을 이어 가)' },
          tip: '`/compact` 만 쳐도 되지만, 뒤에 **남길 것**을 적으면 중요한 게 안 빠져.'
        },
        {
          win: '/clear 로그인-화면', mac: '/clear 로그인-화면', say: '**빈 책상**에서 새 대화',
          out: { win: '(새 대화 시작. 하던 대화는 「로그인-화면」으로 저장)', mac: '(새 대화 시작. 하던 대화는 「로그인-화면」으로 저장)' },
          tip: '뒤의 이름은 안 적어도 돼. 터미널에서 적어 두면 나중에 찾기 쉬워. 데스크톱 앱은 **새 세션**(윈도우 Ctrl+N, 맥 Cmd+N)을 열면 똑같이 빈 책상이야.'
        },
        {
          win: '/resume', mac: '/resume', say: '서랍에서 **지난 대화** 꺼내기',
          out: { win: '(지난 대화 목록이 떠. 골라서 Enter)', mac: '(지난 대화 목록이 떠. 골라서 Enter)' },
          tip: '데스크톱 앱은 왼쪽 사이드바에서 예전 대화를 누르면 돼.'
        },
        {
          win: '/btw 이 파일 이름 뭐였지?', mac: '/btw 이 파일 이름 뭐였지?', say: '**안 쌓이게** 잠깐 묻기',
          out: { win: '(답만 보여 주고, 질문과 답은 대화에 안 남아)', mac: '(답만 보여 주고, 질문과 답은 대화에 안 남아)' },
          tip: 'by the way = "아 참, 그런데". Claude가 일하는 중에도 물어볼 수 있어.'
        }
      ]
    },
    {
      type: 'reveal',
      kicker: '고르는 법',
      title: '둘 중에 뭘 쓰지?',
      body: '헷갈리면 질문 하나만 해 봐. **"다음 일에 지금 대화가 필요해?"** 👇',
      front: '필요하면? 필요 없으면?',
      back: '**필요해** (같은 일 계속): `/compact 남길 것`\n\n**필요 없어** (다른 일 시작): `/clear`\n\n**같은 걸 두 번 고쳐 달라고 했는데 또 틀렸어:** 이것도 `/clear`! 공식 문서의 조언이야. 책상에 실패한 시도가 쌓여 있으니, 새로 시작해서 **알게 된 걸 넣어 한 번에** 부탁하는 게 나아.\n\n참고로 긴 대화를 요약하는 일도 사용량이 들어. 필요 없는 대화라면 `/clear` 가 더 가벼워.'
    },
    {
      type: 'terminal',
      kicker: '실습 · 가짜 터미널',
      title: 'Claude의 책상을 정리해 봐',
      body: '로그인 화면을 한참 만들던 대화야. **정한 것은 지키면서** 책상을 치워 봐. (숫자는 연습용이고, 진짜 화면과는 조금 달라)',
      claude: true,
      start: 'projects/buddy-chat',
      seed: [
        { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n- 세이브 메모(커밋 메시지)는 한국어로' }
      ],
      deskDemo: {
        name: '로그인 화면 만들기',
        base: [{ e: '📌', t: 'CLAUDE.md 규칙', n: 5 }],
        talk: [
          { e: '💬', t: '로그인 화면 대화', n: 24 },
          { e: '📄', t: '읽은 파일 12개', n: 31 },
          { e: '🐞', t: '에러 기록', n: 18 }
        ],
        focus: /로그인|버튼|색|정한|결정/,
        kept: '로그인 화면을 만드는 중.\n정한 것: 버튼은 **초록색**, 비밀번호는 **8자 이상**',
        lost: '로그인 화면을 만드는 중. 파일을 읽고 에러를 고쳤음.',
        ask: {
          re: /색|버튼/,
          yes: '로그인 버튼은 **초록색**으로 하기로 했어요.',
          lost: '로그인 화면을 만든 건 아는데, 버튼 색은 **요약에 안 남아 있어요.** 다시 알려 주시겠어요?',
          no: '이 대화에서는 버튼 색을 정한 적이 없어요. (새 책상이라 지난 대화가 안 보여요)'
        },
        rule: { re: /메모|커밋|commit|규칙|언어|claude\.md/i, say: '세이브 메모는 **한국어로** 써요. `CLAUDE.md` 에 적혀 있어요.' }
      },
      missions: ['cx-look', 'cx-compact', 'cx-check', 'cx-clear', 'cx-gone', 'cx-rule', 'cx-resume']
    },
    {
      type: 'quiz',
      q: '`/clear` 를 쳤어. Claude가 만들어 둔 **코드 파일**은 어떻게 될까?',
      options: ['같이 지워진다', '그대로 있다. 비워지는 건 대화뿐이다', '하루 전으로 돌아간다'],
      answer: 1,
      explain: '`/clear` 는 **대화만** 새로 시작해. 파일은 폴더에 그대로 있고, 지난 대화도 `/resume` 으로 다시 열 수 있어.',
      hint: '치운 건 책상 위야. 집이 아니라.',
      back: 5
    },
    {
      type: 'sort',
      kicker: '연습 · 분류 게임',
      title: '요약할까, 새로 시작할까?',
      body: '"다음 일에 지금 대화가 필요해?"를 떠올리면서 알맞은 상자로 옮겨 봐.',
      buckets: [
        { id: 'compact', label: '/compact 요약하고 계속' },
        { id: 'clear', label: '/clear 새로 시작' }
      ],
      items: [
        { text: '로그인 화면을 만들다가 대화가 길어졌어. 아직 더 만들 거야', bucket: 'compact' },
        { text: '로그인은 끝. 이제 서버 에러를 잡을 거야', bucket: 'clear' },
        { text: '같은 버그를 두 번 고쳐 달라 했는데 또 틀렸어', bucket: 'clear' },
        { text: '채팅방 화면 절반쯤 왔어. 정한 색과 글꼴은 계속 필요해', bucket: 'compact' },
        { text: '버디챗 말고 엑셀 정리를 부탁하려고', bucket: 'clear' },
        { text: '긴 계획을 다 세웠고, 이어서 그대로 만들 거야', bucket: 'compact' }
      ],
      done: '기준은 하나야. 지금 대화가 **다음 일에 필요한가?**'
    },
    {
      type: 'quiz',
      q: '"커밋 메시지는 한국어로 써 줘"를 **대화할 때마다** 다시 말하고 있어. 제일 좋은 방법은?',
      options: ['/clear 를 안 하고 대화 하나를 평생 쓴다', 'CLAUDE.md 에 한 줄 적어 둔다', '더 크게 말한다'],
      answer: 1,
      explain: '대화 초반에 한 자세한 부탁은 요약되면서 사라질 수 있어. **계속 지킬 규칙은 CLAUDE.md에.** 새 대화를 열어도, 요약을 해도 다시 읽어.',
      hint: '책상을 비워도 벽에 남아 있던 것.',
      back: 1
    },
    {
      type: 'project',
      title: '버디챗 하루, 책상 정리하면서',
      body: '기능 두 개를 만드는 하루야. 단계를 눌러 봐.',
      tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/docs/', 'buddy-chat/ios/', 'buddy-chat/ios/BuddyChat/Views/LoginView.swift', 'buddy-chat/server/', 'buddy-chat/server/src/index.js'],
      steps: [
        { say: '🌅 아침. 새 대화에서 **로그인 화면만** 시작해. 대화 하나에 일 하나!', code: { name: 'Claude에게', text: '로그인 화면을 만들자. 버튼은 초록색, 비밀번호는 8자 이상.' }, focus: ['buddy-chat/ios/BuddyChat/Views/LoginView.swift'] },
        { say: '📝 한참 했더니 길어졌어. 아직 로그인 일이 남았으니 **요약하고 계속.**', cmd: '/compact 로그인 화면에서 정한 색과 규칙 남겨줘', focus: ['buddy-chat/ios/'] },
        { say: '📌 "버튼은 늘 초록색"은 다른 화면에서도 지킬 규칙이네? 그럼 벽에 붙여.', code: { name: 'Claude에게', text: '버튼은 늘 초록색이라는 규칙을 CLAUDE.md 에 한 줄 추가해 줘' }, focus: ['buddy-chat/CLAUDE.md'] },
        { say: '💾 로그인 완성! 책상을 치우기 전에 **세이브**부터.', cmd: 'git commit -m "로그인 화면 완성"', focus: ['buddy-chat/'] },
        { say: '📄 내일 이어 할 일이 있으면 파일로 남겨. 새 대화에서 그 파일을 읽으라고 하면 돼.', code: { name: 'Claude에게', text: '남은 일을 docs/TODO.md 에 정리해 줘' }, add: ['buddy-chat/docs/TODO.md'], focus: ['buddy-chat/docs/TODO.md'] },
        { say: '🧹 이제 서버 차례. 로그인 대화는 필요 없으니 **빈 책상**으로! 데스크톱 앱이면 새 세션을 열어.', cmd: '/clear 로그인-화면', focus: ['buddy-chat/server/src/index.js'] }
      ],
      done: '일 하나 끝 → 세이브 → 남길 건 파일로 → 새 책상. 이 순서면 대화를 치워도 잃는 게 없어.'
    },
    {
      type: 'boss',
      kicker: '보스 퀴즈',
      title: '보스 퀴즈 👑',
      body: '5문제 중 4개 이상 맞히면 배지 획득!',
      pass: 4,
      questions: [
        { q: '컨텍스트(책상)에 **안** 들어가는 것은?', options: ['Claude가 읽은 파일 내용', '실행한 명령의 결과', '다른 대화방에서 나눈 이야기'], answer: 2, explain: '대화마다 책상이 따로야. 새 대화는 지난 대화 기록 없이 시작해.' },
        { q: '같은 기능을 계속 만들 건데 대화가 너무 길어. 뭘 쓸까?', options: ['/compact 남길 것', '/clear', '/exit'], answer: 0, explain: '같은 일이면 요약하고 계속. 남길 것을 적으면 더 좋아.' },
        { q: '/clear 로 치운 대화를 다시 보고 싶어.', options: ['영영 못 본다', '/resume 으로 고른다', 'git restore 를 친다'], answer: 1, explain: '서랍에 들어가 있을 뿐이야. `/resume` 으로 꺼내.' },
        { q: '같은 부분을 두 번 고쳐 달라고 했는데 또 틀렸어. 공식 문서의 조언은?', options: ['세 번째도 같은 말로 부탁한다', '/clear 하고, 알게 된 걸 넣어 새로 부탁한다', 'Claude Code를 다시 설치한다'], answer: 1, explain: '책상에 쌓인 실패한 시도를 치우고, 더 좋은 부탁 한 번이 나아.' },
        { q: '새 대화에서도 Claude가 늘 지켰으면 하는 규칙은 어디에?', options: ['첫 메시지에 매번', 'CLAUDE.md', '바탕화면 메모장'], answer: 1, explain: 'CLAUDE.md는 벽에 붙은 메모. 책상을 비워도 그대로야.' }
      ]
    }
  ]
};
