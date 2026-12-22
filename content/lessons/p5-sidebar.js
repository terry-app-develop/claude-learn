/* =========================================================
   레슨: P5 사이드바 정리
   출처 (2026-12-22 대조):
   - code.claude.com/docs/en/desktop (Organize and find sessions, Archive a session, Work in parallel, Work across sessions, side chat, 알림):
     제목 줄의 이름을 눌러 바꾸기, 목록 제목에 마우스를 올리면 Group and sort 아이콘, 메뉴에서 Archive, View all 안의 Archived 탭, Unarchive,
     worktree 세션은 commit 안 한 작업을 잃을 수 있음(Archive anyway 는 버리기), Ctrl+N / Cmd+N, Ctrl+Tab, Alt(맥 Option)+클릭으로 나란히 보기, Ctrl+; / Cmd+;
   - code.claude.com/docs/en/sessions (Name your sessions): 알아볼 수 있는 이름 붙이기, /rename
   - 데스크톱 앱의 사이드바 도구 설명: Group by = Date · Status · Folder · Environment · None, Sort by = Last updated · created · Name, 섹션 만들기, 고정(pin)
     고정한 세션은 자동 보관에서 빠짐
   화면의 한국어 글자와 메뉴 자리는 앱 버전에 따라 다를 수 있음 (확인 필요)
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p5-sidebar'] = {
    id: 'p5-sidebar',
    part: 'p5',
    title: '사이드바 정리',
    subtitle: '대화방이 많아져도 바로 찾기',
    badge: { id: 'b-sidebar', emoji: '🗃️', name: '정리의 달인' },
    next: 'p5-pm',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '"새 대화"가 여섯 개',
        body: '어제 하던 로그인 화면, 어느 방이었지? 하나씩 다 눌러 보고 있어. 👇',
        front: '왜 못 찾을까?',
        back: '방은 많은데 **이름표가 없어서**야. 정리는 딱 세 가지면 돼.\n\n1. **이름 붙이기**: 앱 이름 + 하는 일\n2. **묶기**: 같은 폴더끼리\n3. **[[archive|보관하기]]**: 끝난 방은 치우기\n\n방 하나가 [[session]] 하나야. 정직원 자리에 명패를 달아 주는 셈이지.'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 서류철 비유',
        title: '거래처 서류가 책상에 산더미',
        body: '거래처에서 전화가 왔어! ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          me: { e: '🧑‍💼', x: 14, y: 76, label: '나', size: 0.9 },
          tel: { e: '☎️', x: 14, y: 30, label: '거래처 전화', size: 0.8 },
          pile: { e: '📚', x: 50, y: 30, label: '이름 없는 서류', size: 0.95 },
          file: { e: '🗂️', x: 50, y: 76, label: '거래처별 서류철', size: 0.9, o: 0 },
          box: { e: '🗄️', x: 86, y: 76, label: '보관함', size: 0.9, o: 0 }
        },
        frames: [
          { cap: '"지난주 그 건, 어떻게 됐어요?" 전화가 왔는데', set: { tel: { a: 'shake' }, me: { say: '잠시만요' } } },
          { cap: '서류 더미에 **이름이 없어.** 한 장씩 다 넘겨 보는 중.', set: { pile: { a: 'shake' }, me: { say: '어디 있더라' } } },
          { cap: '그래서 **이름표**를 붙이고 거래처별로 **묶었어.**', set: { tel: { o: 0.25 }, pile: { o: 0 }, file: { o: 1, a: 'pop' }, me: { say: '이게 낫네' } } },
          { cap: '끝난 건은 버리지 않고 **보관함**으로.', set: { box: { o: 1, a: 'pop' }, file: { a: 'pulse' }, me: {} } },
          { cap: '다시 전화가 와도 **3초 만에** 답할 수 있어.', set: { tel: { o: 1, a: 'shake' }, file: { a: 'hop' }, me: { say: '바로 드릴게요' } } }
        ],
        map: [
          ['📚 서류 한 묶음', '세션 하나'],
          ['🏷️ 이름표', '세션 이름'],
          ['🗂️ 거래처별 서류철', 'Group and sort 에서 Folder 로 묶기'],
          ['🗄️ 보관함', 'Archive. 지우는 게 아니라 치우기']
        ],
        done: '정리는 깔끔해 보이려는 게 아니라 **빨리 찾으려고** 하는 거야.'
      },
      {
        type: 'sort',
        kicker: '이름 짓기',
        title: '일주일 뒤에도 알아볼 이름은?',
        body: '방 이름만 보고 무슨 방인지 알 수 있어? 나눠 봐.',
        buckets: [
          { id: 'good', label: '바로 알겠어' },
          { id: 'bad', label: '눌러 봐야 알아' }
        ],
        items: [
          { text: '버디챗 로그인 화면', bucket: 'good' },
          { text: '새 대화', bucket: 'bad' },
          { text: '환율 알림 시간 버그', bucket: 'good' },
          { text: '이거 왜 안 돼?', bucket: 'bad' },
          { text: '버디챗 서버 채팅 저장', bucket: 'good' },
          { text: '최종 진짜 최종', bucket: 'bad', hint: '무슨 앱의 무슨 일인지 안 나와.' }
        ],
        done: '공식은 하나. **앱 이름 + 하는 일.** 방 하나에 일 하나면 이름 짓기도 쉬워.'
      },
      {
        type: 'sidelab',
        kicker: '실습 · 사이드바 대청소',
        title: '어질러진 방 여섯 개 정리하기',
        body: '연습용 사이드바야. 방을 **눌러서** 무슨 방인지 보고 정리해 봐. 초록 점은 아직 하는 중이라는 뜻이야.',
        rows: [
          { id: 'login', title: '새 대화', app: 'buddy-chat', day: '오늘', busy: true, what: '**버디챗** 앱의 **로그인 화면**을 만드는 중이야.', need: [[/버디|buddy/i, '어느 앱인지 안 보여. **버디챗**을 넣어 봐.'], [/로그인|login/i, '무슨 일을 하는 방이지? **로그인** 이야기를 넣어 봐.']] },
          { id: 'server', title: '안녕', app: 'buddy-chat', day: '오늘', busy: true, what: '**버디챗 서버**가 채팅을 저장하는 부분을 고치는 중이야.', need: [[/버디|buddy/i, '어느 앱인지 안 보여. **버디챗**을 넣어 봐.'], [/서버|저장|server/i, '로그인 방과 헷갈리겠어. **서버**나 **저장**을 넣어 봐.']] },
          { id: 'rate', title: '이거 왜 안 돼?', app: 'rate-alert', day: '어제', busy: true, what: '**환율 알림** 앱에서 알림 **시간**이 틀리는 버그를 찾는 중이야.', need: [[/환율|rate/i, '어느 앱인지 안 보여. **환율**을 넣어 봐.'], [/시간|버그|오류|time|bug/i, '무슨 일인지도 넣어 봐. **시간 버그** 어때?']] },
          { id: 'test', title: 'test', app: 'buddy-chat', day: '어제', what: '인사만 하고 끝난 방이야. 한 일이 없어.' },
          { id: 'friend', title: '버디챗 친구 추가', app: 'buddy-chat', day: '지난주', what: '친구 추가 기능을 다 만들었어. commit 하고 push까지 끝!' },
          { id: 'logo', title: '버디챗 로고 색', app: 'buddy-chat', day: '지난주', dirty: true, what: '작업 폴더를 따로 나눠서 로고 색을 바꾼 방이야. 다 했는데 **아직 commit을 안 했어.**' }
        ],
        done: '이름표 세 개, 폴더별 묶음, 보관함까지. 이제 목록만 봐도 **지금 하는 일**이 보여.'
      },
      {
        type: 'quiz',
        q: '세션을 Archive 하면 나눈 대화는 어떻게 될까?',
        options: ['바로 지워진다', '목록에서 치워질 뿐, 다시 꺼낼 수 있다', '다른 사람에게 보인다'],
        answer: 1,
        explain: '서류를 보관함에 넣는 거야. **View all** 안의 **Archived** 에서 찾아서 **Unarchive** 하면 돌아와.',
        hint: '방금 친구 추가 방을 다시 꺼냈지?',
        back: 3
      },
      {
        type: 'reveal',
        kicker: '조심할 것',
        title: '보관하기 전에 딱 하나만',
        body: '대화는 남아. 그런데 **파일**은? 👇',
        front: '보관하다가 작업을 잃을 수도 있을까?',
        back: '**있어.** [[worktree]] 스위치를 켜고 연 방, 그러니까 작업 폴더를 따로 나눈 방이 그래.\n\n- 앱이 "저장 안 한 변경이 있다" 고 물으면 멈춰. **Archive anyway** 는 **그 작업을 버린다**는 뜻이야\n- 취소하고 "**지금까지 한 걸 commit 해 줘**" 라고 부탁한 다음 보관해\n\n그냥 프로젝트 폴더에서 하던 방이라면, 바뀐 파일은 폴더에 그대로 남아.\n\n그래도 습관은 하나로. **끝났으면 commit, 그다음 보관.**'
      },
      {
        type: 'tiles',
        kicker: '앱에서 해 보기',
        title: '진짜 사이드바에서는 이렇게',
        body: '전부 눌러 보고, 앱에서 하나씩 해 봐.',
        tiles: [
          { emoji: '🏷️', name: '이름 바꾸기', back: '방을 열고 **맨 위 제목**을 눌러.\n\n귀찮으면 "이 세션 이름을 버디챗 로그인으로 바꿔 줘".' },
          { emoji: '🗂️', name: '폴더별로 묶기', back: '목록 제목에 마우스를 올리면 **Group and sort** 아이콘이 나와.\n\n**Folder** 를 골라.' },
          { emoji: '📌', name: '고정하기', back: '매일 여는 방은 **고정(pin)** 해.\n\n고정한 방은 따로 모여서 눈에 잘 띄어.' },
          { emoji: '🗄️', name: '보관하기', back: '방에 마우스를 올리고 메뉴를 열어서 **Archive.**\n\n끝난 방만!' }
        ],
        after: '글자나 자리는 앱 버전에 따라 조금 다를 수 있어. 안 보이면 Claude에게 "**사이드바를 폴더별로 묶어 줘**" 라고 해 봐.'
      },
      {
        type: 'match',
        kicker: '빨리 오가기',
        title: '방 사이를 뛰어다니는 단축키',
        body: '괄호 안은 맥이야. 짝지어 봐.',
        labels: ['단축키', '하는 일'],
        pairs: [
          { a: 'Ctrl+N (Cmd+N)', b: '새 방 열기', why: '일이 바뀌면 방도 새로.' },
          { a: 'Ctrl+Tab', b: '다음 방으로 넘어가기', why: '맥도 똑같이 Ctrl+Tab이야.' },
          { a: 'Alt+클릭 (Option+클릭)', b: '두 방을 나란히 보기', why: '사이드바의 방을 눌러. 서버 방과 화면 방을 같이 볼 때 좋아.' },
          { a: 'Ctrl+; (Cmd+;)', b: '곁다리 질문 창 열기', why: '방을 새로 안 만들고 잠깐 물어보는 자리야. 원래 대화에 안 섞여.' }
        ],
        done: '단축키는 외우지 말고 **Ctrl+N 하나**부터 써 봐.'
      },
      {
        type: 'quiz',
        q: '버튼 색을 정한 방이 어디였는지 도무지 모르겠어. 가장 쉬운 방법은?',
        options: ['방을 처음부터 하나씩 다 읽는다', '"버튼 색을 정한 세션이 어디야?" 라고 Claude에게 묻는다', '포기하고 색을 다시 정한다'],
        answer: 1,
        explain: '데스크톱 앱의 Claude는 Code 탭의 **다른 방들을 살펴볼 수 있어.** 단, 터미널에서 따로 연 방은 여기서 못 봐.',
        hint: '찾는 일도 부탁할 수 있어.',
        back: 2
      },
      {
        type: 'project',
        title: '버디챗 방에 명패 달기',
        body: '오늘 네 앱에서 5분이면 끝나. 단계를 눌러 봐.',
        tree: ['buddy-chat/', 'buddy-chat/ios/', 'buddy-chat/server/', 'rate-alert/'],
        steps: [
          { say: '🏷️ 지금 여는 방부터 이름표.', cmd: '이 세션 이름을 "버디챗 로그인 화면" 으로 바꿔 줘', focus: ['buddy-chat/ios/'] },
          { say: '🗂️ 사이드바를 폴더별로 묶기. 버디챗 방과 환율 방이 저절로 나뉘어.', cmd: '사이드바를 폴더별로 묶어 줘', focus: ['buddy-chat/', 'rate-alert/'] },
          { say: '💾 끝난 방이 있으면 먼저 세이브 확인.', cmd: '이 방에서 한 일 중에 commit 안 한 게 있는지 봐 줘', focus: ['buddy-chat/'] },
          { say: '🗄️ 다 됐으면 그 방에 마우스를 올리고 메뉴에서 **Archive.**', focus: ['buddy-chat/'] }
        ],
        done: '일주일에 한 번, **끝난 방 보관하기.** 이거 하나면 사이드바가 다시 어질러지지 않아.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '가장 좋은 세션 이름은?', options: ['새 대화 3', '버디챗 알림 소리', '이것 좀 봐줘'], answer: 1, explain: '앱 이름 + 하는 일.' },
          { q: '같은 프로젝트의 방끼리 모으려면?', options: ['Group and sort 에서 Folder', '방을 전부 지운다', '이름을 똑같이 짓는다'], answer: 0, explain: '폴더가 곧 프로젝트니까 폴더별로 묶으면 돼.' },
          { q: 'Archive 는 무슨 뜻일까?', options: ['영원히 지우기', '보관함으로 치우기', '친구에게 보내기'], answer: 1, explain: 'Archived 에서 다시 꺼낼 수 있어.' },
          { q: '저장 안 한 작업이 있다고 앱이 물으면?', options: ['Archive anyway 를 누른다', '취소하고 commit부터 한다', '앱을 끈다'], answer: 1, explain: 'Archive anyway 는 그 작업을 버리는 버튼이야.' },
          { q: '하던 이야기에 안 섞이게 잠깐 물어보려면?', options: ['곁다리 질문 창을 연다', '같은 방에 그냥 묻는다', '새 폴더를 만든다'], answer: 0, explain: '윈도우는 Ctrl+; 맥은 Cmd+; 야.' }
        ]
      }
    ]
  };
})();
