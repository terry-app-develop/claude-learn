/* =========================================================
   레슨: P4 VS Code vs 데스크톱 앱
   출처 (2026-12-22 확인):
   - code.claude.com/docs/en/desktop: 창(pane) = 채팅·바뀐 곳(Changes)·브라우저·터미널·파일, 터미널은 작업 폴더에서 열림(Ctrl+`),
     파일 창은 기본이 자동 저장, 채팅의 파일 경로 오른쪽 클릭 > Open in > VS Code, "file changed on disk" 경고,
     CLI와 설정·CLAUDE.md를 같이 씀, 데스크톱의 Claude는 VS Code 확장이나 터미널에서 시작한 세션을 못 봄
   - code.claude.com/docs/en/vs-code (·vs-code-guide·vs-code-settings): 확장 "Claude Code"(Anthropic), VS Code 1.94 이상, 유료 플랜이나 Console 계정,
     오른쪽 위 Claude 아이콘으로 채팅 열기, 열린 파일과 고른 줄이 Claude에게 보임, 2.1.283부터 기본이 auto 모드라 묻지 않고 고침(Manual로 바꾸기),
     확장과 CLI는 대화 기록과 설정을 같이 씀
   - VS Code 문서(github.com/microsoft/vscode-docs): 저장 안 된 파일은 탭에 점, File > Auto Save, View > Terminal,
     낯선 폴더는 Restricted Mode, 단 나쁜 확장은 못 막음
   연습용으로 단순하게 만든 것: 가짜 VS Code 화면(js/widgets/vscode.js)과 그 안의 Claude 답
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p4-vscode'] = {
    id: 'p4-vscode',
    part: 'p4',
    title: 'VS Code vs 데스크톱 앱',
    subtitle: '부탁하는 곳과 직접 만지는 곳',
    badge: { id: 'b-vscode', emoji: '🛠️', name: '작업실 열쇠' },
    next: 'p4-web',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '다들 VS Code를 쓰던데',
        body: '유튜브를 보면 까만 화면에 코드가 가득한 [[vscode]]를 켜 놓고 있어. 👇',
        front: '나도 꼭 깔아야 할까?',
        back: '**아니, 지금은 데스크톱 앱만으로 충분해.**\n\n- **데스크톱 앱**: Claude에게 부탁하고 결과를 확인하는 곳. 터미널, 파일 보기, 바뀐 곳 보기도 들어 있어\n- **VS Code**: 코드를 **내 손으로** 읽고 고치는 편집기. 무료야\n\n코드를 직접 만지고 싶어질 때 VS Code를 열면 돼. 둘을 같이 써도 되고!'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 집 고치기 비유',
        title: '상담 창구와 작업실',
        body: '우리 집을 고치려고 해. ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          me: { e: '🧑', x: 50, y: 76, label: '나', size: 0.85 },
          desk: { e: '💁', x: 14, y: 76, label: '상담 창구', size: 0.85 },
          shop: { e: '🧰', x: 86, y: 76, label: '작업실', size: 0.85 },
          home: { e: '🏠', x: 50, y: 30, label: '우리 집', size: 0.95 }
        },
        frames: [
          { cap: '**상담 창구**에서 "부엌을 넓혀 주세요" 하면 알아서 고쳐 줘.', set: { me: { x: 34 }, desk: { say: '맡겨 주세요', a: 'pop' }, home: { a: 'pulse' } } },
          { cap: '**작업실**에서는 연장을 들고 **내 손으로** 고쳐.', set: { desk: {}, me: { x: 64 }, shop: { say: '연장 있어요', a: 'pop' }, home: { a: 'pulse' } } },
          { cap: '어디로 가든 고치는 집은 **하나**야. 이사할 필요 없어.', set: { shop: {}, me: { x: 50 }, home: { say: '나는 그대로', a: 'pop' } } },
          { cap: '대신 **같은 벽을 둘이 동시에** 칠하면? 서로 덮어써 버려!', set: { home: { a: 'shake' }, desk: { say: '하양!' }, shop: { say: '파랑!' } } },
          { cap: '큰 공사는 창구에, 작은 손질은 작업실에서. **한 번에 한 곳씩.**', set: { home: { a: 'hop' }, desk: {}, shop: {}, me: { say: '알겠어!' } } }
        ],
        map: [
          ['💁 상담 창구', '데스크톱 앱 (말로 부탁)'],
          ['🧰 작업실', 'VS Code (직접 고치기)'],
          ['🏠 우리 집', '내 컴퓨터의 프로젝트 폴더'],
          ['같은 벽을 둘이 칠하기', '같은 파일을 양쪽에서 동시에 고치기']
        ],
        done: '앱은 두 개여도 **폴더는 하나.** 파일을 옮기거나 복사할 필요가 없어.'
      },
      {
        type: 'match',
        kicker: '작업실 둘러보기',
        title: 'VS Code 화면 이름표',
        body: '왼쪽 아이콘 줄과 아래쪽 이름이야. 하는 일과 짝지어 봐.',
        labels: ['이름', '하는 일'],
        pairs: [
          { a: 'Explorer (탐색기)', b: '폴더 안 파일 보고 열기', why: '윈도우 파일 탐색기가 앱 안에 들어온 것과 같아.' },
          { a: 'Source Control (소스 제어)', b: '마지막 세이브 뒤로 바뀐 파일 보기', why: 'git을 그림으로 보여 주는 곳. 숫자는 바뀐 파일 개수야.' },
          { a: 'Extensions (확장)', b: '기능 더 깔기', why: 'Claude Code도 여기서 설치해. 만든 곳 이름을 꼭 보자.' },
          { a: 'Terminal (터미널)', b: '명령어 치는 창', why: '아래쪽에 열려. 이미 그 프로젝트 폴더에 서 있어서 편해.' }
        ],
        done: '네 개만 알면 돼. 나머지 아이콘은 나중에!'
      },
      {
        type: 'vscode',
        kicker: '실습 · 가짜 VS Code',
        title: '작업실에 들어가 보자',
        body: '진짜처럼 눌러 보는 연습용 VS Code야. **할 일**을 하나씩 해 봐. 실수해도 진짜 파일은 안 바뀌어.',
        files: [
          { p: 'CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 앱\n\n## 규칙\n- 말투: 존댓말\n- 색: 파랑만' },
          { p: 'README.md', c: '# buddy-chat\n친구와 이야기하는 앱' },
          { p: 'server/index.js', c: "const express = require('express')\nconst app = express()\n\n// 3000번 문을 열고 기다린다\napp.listen(3000)" }
        ],
        chat: { file: 'server/index.js', q: '이 파일이 무슨 일을 하는지 쉽게 설명해 줘', a: '**채팅 서버를 켜는 파일**이에요. 마지막 줄 `app.listen(3000)` 은 "3000번 문을 열고 손님을 기다려" 라는 뜻이에요.' },
        tasks: [
          { on: 'open:CLAUDE.md', t: '탐색기에서 **CLAUDE.md** 를 열어 봐', why: '왼쪽에 폴더 안 파일이 보여.', tip: '왼쪽 목록에서 CLAUDE.md 글자를 누르면 돼.' },
          { on: 'edit', t: '**존댓말**을 **반말**로 고쳐 봐', why: '고치는 순간 파일 이름 옆의 표시가 바뀌어. 잘 봐!', tip: '글자 사이를 눌러서 지우고 새로 쓰면 돼. 메모장이랑 똑같아.' },
          { on: 'save', t: '탭에 **● 점**이 생겼지? **저장**해서 없애 봐', why: '점은 "아직 저장 안 했어" 라는 뜻이야. 저장 전에는 Claude도 옛날 내용을 봐.', tip: '`{KEY}+S` 를 누르거나, 위쪽 **File** 메뉴의 **Save**.' },
          { on: 'diff', t: '**소스 제어**에서 바뀐 파일을 눌러 봐', why: '빨강은 지워진 줄, 초록은 새 줄. Claude가 고친 것도 이렇게 확인해.', tip: '왼쪽 아이콘 줄의 두 번째(숫자 1이 붙은 것)를 누르고, CLAUDE.md 를 눌러.' },
          { on: 'term', t: '**터미널**을 열어 봐', why: '앱을 바꾸지 않아도 여기서 명령어를 칠 수 있어.', tip: '위쪽 **View** 메뉴의 **Terminal**. 단축키는 맥도 윈도우도 Ctrl+` (숫자 1 왼쪽 키).' },
          { on: 'claude', t: '오른쪽 위 **주황색 별**을 눌러 Claude를 불러 봐', why: 'VS Code 안에서도 Claude와 이야기할 수 있어.', tip: '파일 이름 탭과 같은 줄, 맨 오른쪽에 있어.' },
          { on: 'ask', t: '**server/index.js** 를 열고 Claude에게 **보내기**', why: '열어 둔 파일과 드래그로 고른 줄을 Claude가 같이 봐. 그래서 "이거 뭐야?" 가 통해.', tip: '탐색기 아이콘을 눌러 index.js 를 연 다음, Claude 칸의 보내기 버튼을 눌러.' }
        ],
        done: '열기, 고치기, 저장, 바뀐 곳 보기, 터미널, Claude. 이 여섯 가지면 충분해.'
      },
      {
        type: 'quiz',
        q: 'VS Code에서 CLAUDE.md 를 고쳤는데 Claude가 옛날 규칙대로 해. 탭에는 ● 점이 있어. 왜 그럴까?',
        options: ['Claude가 고장 났다', '아직 저장을 안 했다', 'VS Code를 다시 깔아야 한다'],
        answer: 1,
        explain: '저장해야 진짜 파일이 바뀌어. 자꾸 잊으면 **File** 메뉴에서 **Auto Save**(자동 저장)를 켜 두자. 저장했는데도 그대로면 새 대화를 열어 봐.',
        hint: '점이 무슨 뜻이었지?',
        back: 3
      },
      {
        type: 'tiles',
        kicker: '데스크톱 앱에도 있어',
        title: '작업실 연장, 여기에도 있네',
        body: '지금 쓰는 데스크톱 앱에서 찾아보자. 전부 눌러 봐.',
        tiles: [
          { emoji: '⌨️', name: '터미널', back: '위쪽 **Terminal** 버튼이나 Ctrl+` .\n\n작업 폴더에서 바로 열려.' },
          { emoji: '📄', name: '파일 창', back: '**Files** 버튼, 또는 대화에 나온 파일 이름 누르기.\n\n직접 고칠 수도 있고 **자동 저장**이야.' },
          { emoji: '🔍', name: '바뀐 곳', back: '**Changes** 버튼.\n\nClaude가 고친 줄을 초록과 빨강으로 보여 줘.' },
          { emoji: '🚪', name: 'VS Code로 열기', back: '파일 이름을 **오른쪽 클릭**하고 **Open in**.\n\n깔려 있으면 VS Code가 목록에 나와.' }
        ],
        after: '버튼이 안 보이면 제목 옆 **⋯** 메뉴의 **View options** 를 봐. 앱 버전에 따라 자리가 조금 달라.'
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '창구로 갈까, 작업실로 갈까?',
        body: '둘 다 되는 일도 있어. **더 편한 쪽**을 골라 봐.',
        buckets: [
          { id: 'app', label: '데스크톱 앱' },
          { id: 'code', label: 'VS Code' }
        ],
        items: [
          { text: '"친구 목록 화면 만들어 줘" 부탁하기', bucket: 'app' },
          { text: '파일 열 개를 나란히 열어 놓고 직접 읽기', bucket: 'code' },
          { text: '여러 대화를 동시에 돌리며 지켜보기', bucket: 'app' },
          { text: '코드를 한 줄씩 직접 쳐 보며 공부하기', bucket: 'code' },
          { text: '만든 화면을 앱 안 브라우저로 바로 보기', bucket: 'app' },
          { text: '코드 색과 글꼴을 취향대로 꾸미며 고치기', bucket: 'code' }
        ],
        done: '초보는 **창구 9, 작업실 1** 정도로 시작해도 좋아. 정답은 없어.'
      },
      {
        type: 'reveal',
        kicker: 'VS Code에 Claude 넣기',
        title: '깔고 나면 달라지는 것',
        body: '확장(Extensions)에서 **Claude Code**를 찾아 설치하면 돼. 👇',
        front: '데스크톱 앱에서 하던 대화도 보일까?',
        back: '**설정은 같이 쓰고, 대화 목록은 따로야.**\n\n- `CLAUDE.md`, 스킬, 훅 같은 설정: 어디서나 **같이** 써\n- VS Code 확장과 터미널 `claude`: 대화도 **이어서** 할 수 있어\n- 데스크톱 앱: 대화 목록이 **따로**\n\n그래서 다른 앱에서 이어 가려면 할 일을 **파일로 정리**해 두는 게 제일 편해.\n\n그리고 하나 더! VS Code의 Claude는 처음에 **묻지 않고 고치는 Auto 모드**일 수 있어. 하나씩 허락하고 싶으면 **Manual** 로 바꿔 줘.'
      },
      {
        type: 'quiz',
        q: '인터넷에서 받은 폴더를 VS Code로 열었더니 "이 폴더를 만든 사람을 믿나요?" 라고 물어봐. 누가 만들었는지 몰라.',
        options: ['귀찮으니 믿는다고 한다', '안 믿는다고 하고 읽어만 본다', 'VS Code를 지운다'],
        answer: 1,
        explain: '안 믿는다고 하면 **제한 모드**(Restricted Mode)로 열려서 코드가 저절로 실행되는 걸 막아 줘. 읽는 건 다 돼. 다만 **나쁜 확장**은 이걸로 못 막으니, 확장은 아는 곳이 만든 것만 깔자.',
        hint: '모르는 상자를 열 때랑 같아.',
        back: 2
      },
      {
        type: 'project',
        title: '버디챗, 두 곳을 오가며 만들기',
        body: '하루 작업이 이렇게 흘러가. 단계를 눌러 봐.',
        tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/server/index.js'],
        steps: [
          { say: '💁 큰 일은 **데스크톱 앱**에 부탁.', cmd: '친구 목록 화면을 만들어 줘. 채팅방 화면은 건드리지 마.', focus: ['buddy-chat/ios/'] },
          { say: '🔍 **Changes** 로 어떤 줄이 바뀌었는지 훑어보기.', focus: ['buddy-chat/ios/'] },
          { say: '🧰 글자 하나만 바꾸고 싶네? 파일 이름을 오른쪽 클릭하고 **Open in**, VS Code. 고치고 **저장!**', focus: ['buddy-chat/CLAUDE.md'] },
          { say: '⚠️ Claude가 일하는 동안에는 **같은 파일을 만지지 않기.** 끝난 다음에!', focus: ['buddy-chat/server/index.js'] },
          { say: '💾 양쪽에서 고친 걸 한 번에 세이브. 폴더가 하나라서 가능해.', cmd: 'git add -A\ngit commit -m "친구 목록 화면 추가"', focus: ['buddy-chat/'] }
        ],
        done: '아이폰 화면을 실제로 켜 보는 건 맥의 **Xcode** 몫이야. 셋 다 같은 폴더를 봐.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '코딩을 막 시작했어. VS Code를 꼭 깔아야 할까?', options: ['없으면 앱을 못 만든다', '데스크톱 앱만으로 시작해도 된다', '유료라서 돈을 모아야 한다'], answer: 1, explain: '직접 코드를 만지고 싶어질 때 깔면 돼. VS Code는 무료야.' },
          { q: 'VS Code 탭에 있는 ● 점은?', options: ['아직 저장 안 했다', '에러가 있다', '새 메시지가 왔다'], answer: 0, explain: '`Ctrl+S` (맥은 `Cmd+S`) 로 저장하면 사라져.' },
          { q: '마지막 세이브 뒤로 바뀐 파일은 VS Code 어디서 볼까?', options: ['확장', '소스 제어', '탐색기 맨 위'], answer: 1, explain: '누르면 빨강과 초록으로 바뀐 줄이 보여.' },
          { q: '데스크톱 앱과 VS Code를 같이 쓰려면?', options: ['프로젝트를 두 벌로 복사한다', '같은 폴더를 양쪽에서 연다', '하나를 지운다'], answer: 1, explain: '폴더는 하나! 복사하면 어느 게 진짜인지 헷갈려.' },
          { q: 'Claude가 index.js 를 고치는 중인데 나도 거기를 고치고 싶어.', options: ['동시에 고친다', '끝나기를 기다렸다가 고친다', '컴퓨터를 끈다'], answer: 1, explain: '같은 벽을 둘이 칠하면 덮어써져. 한 번에 한 곳씩!' }
        ]
      }
    ]
  };
})();
