/* =========================================================
   레슨: P3 프로젝트 폴더 규칙
   출처 (2026-12-22 확인):
   - learn.microsoft.com "Naming Files, Paths, and Namespaces": 이름에 못 쓰는 기호 < > : " / \ | ? *, 대소문자를 다르게 본다고 믿지 말 것
   - docs.npmjs.com package.json: 이름에 대문자 불가(새 패키지), 주소에 쓸 수 없는 글자 불가
   - git-scm.com core.ignoreCase: 윈도우·맥의 파일 시스템은 보통 대소문자를 구분하지 않음
   - code.claude.com/docs/en/security: Manual 모드에서 파일 도구가 시작한 폴더 밖을 읽거나 고치려면 먼저 물어봄
   - code.claude.com/docs/en/memory: 시작한 폴더와 그 위 폴더의 CLAUDE.md는 바로, 아래 폴더 것은 그 폴더 파일을 만질 때 읽음
   - code.claude.com/docs/en/sessions: 대화는 프로젝트 폴더별로 저장됨
   - code.claude.com/docs/en/desktop: 첫 메시지 전에 Project folder를 고름
   - 직접 확인(이 PC): PowerShell에서 cd my app 은 에러, 한글 폴더에서 npm init -y 는 "npm error Invalid name"
     (빈칸과 대문자는 npm이 알아서 my-app 처럼 바꿔 줌)
   폴더 나누는 법(ios, server, docs)과 projects 폴더 하나에 모으기는 정해진 법이 아니라 흔한 습관
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p3-folders'] = {
    id: 'p3-folders',
    part: 'p3',
    title: '프로젝트 폴더 규칙',
    subtitle: '앱 하나에 폴더 하나, 이름은 쉽게',
    badge: { id: 'b-folders', emoji: '🗄️', name: '정리의 달인' },
    next: 'p3-onedrive',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '앱 하나 = 폴더 하나',
        body: '버디챗을 만들다가 환율 알림 앱도 만들고 싶어졌어. 이미 열려 있는 `buddy-chat` 폴더에서 그냥 시작하면? 👇',
        front: '두 앱이 한 폴더에 섞이면 무슨 일이 생길까?',
        back: '**Claude도, git도 헷갈려.**\n\n- **Claude**: 채팅앱 규칙(`CLAUDE.md`)을 환율 앱에도 적용해\n- **git**: 환율 앱을 되돌리면 채팅앱까지 같이 되돌아가\n- **나**: 석 달 뒤에 어느 파일이 어느 앱 건지 몰라\n\n새 앱을 시작할 땐 **새 폴더부터** 만들자.'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 서랍장 비유',
        title: '이름표 붙인 서랍장',
        body: '도우미에게 물건을 찾아 달라고 해 볼게. ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          me: { e: '🧑', x: 14, y: 76, label: '나', size: 0.85 },
          bot: { e: '🤖', x: 50, y: 76, label: '도우미', size: 0.85 },
          box: { e: '🧺', x: 38, y: 30, label: '다 넣은 바구니', size: 0.95 },
          cab: { e: '🗄️', x: 84, y: 30, label: '서랍장', size: 0.95, o: 0 }
        },
        frames: [
          { cap: '양말, 영수증, 충전기를 **바구니 하나**에 다 던져 넣었어.', set: { me: { say: '편하다!' }, box: { a: 'shake' } } },
          { cap: '"영수증 버려 줘" 했더니, 섞여 있던 **보증서까지** 버려 버렸어.', set: { me: { say: '영수증 버려' }, bot: { x: 50, say: '다 종이네?', a: 'shake' }, box: {} } },
          { cap: '그래서 **서랍장**을 들이고 종류마다 **한 칸**씩 나눴어.', set: { me: {}, bot: {}, box: { o: 0.25 }, cab: { o: 1, a: 'pop' } } },
          { cap: '이름표가 "기타2" 면? 도우미도 나도 **열어 봐야** 알아.', set: { cab: { say: '기타2', a: 'shake' }, bot: { x: 64, say: '이게 뭐지?' } } },
          { cap: '"영수증" 이라고 적으니 **한 번에** 찾아. 다른 칸은 건드리지도 않아.', set: { cab: { say: '영수증', a: 'pulse' }, bot: { x: 64, say: '찾았다!', a: 'hop' }, me: {} } }
        ],
        map: [
          ['🗄️ 서랍장', 'projects 폴더 (앱을 모아 두는 곳)'],
          ['서랍 한 칸', '프로젝트 폴더 하나 (앱 하나)'],
          ['이름표', '폴더 이름'],
          ['🤖 도우미', 'Claude (열어 준 칸에서 일함)']
        ],
        done: '한 칸에 앱 하나, 이름표는 누가 봐도 알게.'
      },
      {
        type: 'tiles',
        kicker: '개념 2',
        title: '이름 짓는 규칙 네 가지',
        body: '왜 그런지 전부 눌러 봐. 이유를 알면 안 외워도 돼.',
        tiles: [
          { emoji: '➖', name: '띄어쓰기 대신 -', back: '`cd my app` 은 "my로 가, app…?" 으로 들려서 **에러**가 나.\n\n`my-app` 이면 한 단어야.' },
          { emoji: '🔤', name: '영어로', back: '한글 폴더에서 새 프로젝트를 시작하면 [[npm]]이 **Invalid name** 이라며 거절해.' },
          { emoji: '🔡', name: '전부 소문자', back: '윈도우와 맥은 `App` 과 `app` 을 보통 **같게** 봐.\n\n그런데 배포할 서버는 다르게 보는 곳이 많아.' },
          { emoji: '🏷️', name: '뭔지 알게', back: '`test2`, `final-final` 은 나중에 아무도 몰라.\n\n`fx-alert` 처럼 **하는 일**을 적어.' }
        ],
        after: '**앱 이름은 한글이어도 돼!** 화면에 보이는 이름은 "버디챗", 폴더 이름만 `buddy-chat`. 둘은 따로야.'
      },
      {
        type: 'namelab',
        kicker: '실습 · 이름표 쓰기',
        title: '폴더 이름을 고쳐 보자',
        body: '칸에 적힌 이름을 **직접 고쳐 봐.** 글자를 칠 때마다 바로 검사해 줘. 정답은 하나가 아니야.',
        rounds: [
          { say: '원하는 환율이 되면 알려 주는 앱', start: '환율 알림', ok: '빈칸 대신 - 를 넣은 영어 이름.' },
          { say: '한 달 쓴 돈을 적는 가계부 앱', start: 'My Budget App!!', ok: '대문자와 느낌표를 빼니 깔끔하네.' },
          { say: '운동한 날을 기록하는 앱', start: '진짜최종 (2)', ok: '"최종" 은 git에게 맡기면 돼. 세이브 포인트가 있으니까!' },
          { say: '**네가 만들고 싶은 앱**은? 아무거나 지어 봐', start: '', ok: '진짜로 만들 날이 기대된다.' }
        ],
        done: '영어 이름이 안 떠오르면 Claude에게 "**이런 앱인데 폴더 이름 세 개만 추천해 줘**" 라고 해.'
      },
      {
        type: 'quiz',
        q: '`버디챗` 이라는 한글 폴더에서 Node 프로젝트를 시작했더니 `npm error Invalid name: "버디챗"` 이 나왔어. 어떻게 할까?',
        options: ['npm을 지웠다가 다시 깐다', '폴더 이름을 buddy-chat 으로 바꾼다', '앱 이름을 포기한다'],
        answer: 1,
        explain: 'npm은 **폴더 이름을 그대로 프로젝트 이름으로** 쓰려고 해. 그래서 폴더만 영어로 바꾸면 돼. 화면에 보이는 앱 이름은 계속 "버디챗" 이어도 괜찮아.',
        hint: '에러가 이름이 잘못됐다고(Invalid name) 알려 주고 있어.',
        back: 2
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '버디챗 폴더 안도 정리하자',
        body: '큰 폴더 안에도 칸이 있어. 어디에 넣을까?',
        buckets: [
          { id: 'root', label: '맨 위 (buddy-chat/)' },
          { id: 'ios', label: 'ios/' },
          { id: 'server', label: 'server/' },
          { id: 'docs', label: 'docs/' }
        ],
        items: [
          { text: 'CLAUDE.md (전체 규칙)', bucket: 'root' },
          { text: '.gitignore', bucket: 'root' },
          { text: '아이폰 채팅방 화면 코드', bucket: 'ios' },
          { text: '메시지를 배달하는 코드', bucket: 'server' },
          { text: 'PLAN.md (큰 계획)', bucket: 'docs' },
          { text: '회의하며 적은 메모', bucket: 'docs' }
        ],
        done: '**전체에 해당하는 것**은 맨 위, 나머지는 종류별로. 이건 법이 아니라 습관이라 앱마다 조금씩 달라. 작은 앱이면 나누지 않아도 돼.'
      },
      {
        type: 'terminal',
        kicker: '실습 · 가짜 터미널',
        title: '환율 알림 앱의 서랍 만들기',
        body: '**projects** 안에서 시작해. 옆 칸에는 버디챗이 있어. 새 칸을 만들고 Claude까지 불러 보자.',
        claude: true,
        start: 'projects',
        seed: [
          { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 앱' },
          { p: 'projects/buddy-chat/ios', dir: true },
          { p: 'projects/buddy-chat/server', dir: true }
        ],
        missions: ['fd-new', 'fd-in', 'fd-ribs', 'fd-readme', 'fd-claude']
      },
      {
        type: 'quiz',
        q: '버디챗의 버그를 고치려고 데스크톱 앱에서 폴더를 고르는 중이야. 어디를 열까?',
        options: ['projects (앱이 전부 들어 있는 폴더)', 'buddy-chat', '사용자 폴더 전체'],
        answer: 1,
        explain: 'Claude는 **열어 준 폴더**에서 일해. 딱 그 앱만 열어야 다른 앱을 건드릴 걱정이 없고 규칙도 안 섞여. Manual 모드에서는 그 폴더 밖의 파일을 건드리기 전에 먼저 물어봐.',
        hint: '도우미에게 서랍장 전체를 맡길까, 한 칸만 맡길까?',
        back: 1
      },
      {
        type: 'spot',
        kicker: '연습 · 서랍장 점검',
        title: '문제 있는 서랍을 찾아봐',
        body: '친구의 projects 폴더야. **고쳐야 할 줄을 전부 눌러 봐.**',
        file: '친구의 projects',
        noun: '고칠 서랍',
        icon: '🏷️',
        lines: [
          { t: 'buddy-chat/', why: '소문자, -, 뜻까지 완벽해.' },
          { t: 'My Travel App/', bad: true, why: '**띄어쓰기와 대문자.** `travel-log` 처럼 바꾸자.' },
          { t: 'fx-alert/', why: '환율 알림이구나. 한눈에 보여.' },
          { t: 'buddy-chat-복사본(3)/', bad: true, why: '복사본으로 백업하면 **어느 게 진짜인지** 몰라. 백업은 git으로!' },
          { t: 'login.swift (폴더 밖에 혼자 있는 파일)', bad: true, why: '**어느 앱 것인지** 알 수 없어. 주인 폴더로 옮겨 주자.' },
          { t: 'workout-log/', why: '운동 기록 앱. 좋아.' },
          { t: 'test2/', bad: true, why: '**뭔지 모르겠는 이름.** 안 쓰면 치우고, 쓰면 하는 일을 이름으로.' }
        ],
        done: '넷 다 찾았어! 네 컴퓨터의 projects 폴더도 한번 열어 봐.'
      },
      {
        type: 'reveal',
        kicker: '이미 만들었다면',
        title: '이름을 잘못 지었을 때',
        body: '괜찮아, 나중에 바꿔도 돼. 순서만 지키면 안전해. 👇',
        front: '그냥 이름 바꾸기를 누르면 끝일까?',
        back: '**바꾸기 전에 세 가지, 바꾼 뒤에 하나.**\n\n1. **세이브**: `git commit` 먼저\n2. **닫기**: 서버, VS Code, Claude 대화를 닫아. 쓰는 중이면 윈도우가 못 바꾸게 막아\n3. **이름 바꾸기**: 탐색기나 Finder에서 평소처럼\n4. **다시 열기**: Claude에서 **새 이름의 폴더**를 골라\n\n⚠️ Claude 대화는 **폴더별로** 저장돼. 이름을 바꾸면 예전 대화가 목록에 안 보일 수 있어. 그래서 중요한 결정은 `CLAUDE.md` 나 `docs/` 에 적어 두는 게 좋아.'
      },
      {
        type: 'project',
        title: '버디챗 옆에 새 서랍 놓기',
        body: '버디챗이 잘 돌아가서 두 번째 앱을 시작해. 단계를 눌러 봐.',
        tree: ['projects/', 'projects/buddy-chat/', 'projects/buddy-chat/CLAUDE.md', 'projects/buddy-chat/ios/', 'projects/buddy-chat/server/'],
        steps: [
          { say: '💾 하던 버디챗부터 **세이브.**', cmd: 'git add -A\ngit commit -m "채팅방 화면 완성"', focus: ['projects/buddy-chat/'] },
          { say: '📁 버디챗 **안이 아니라 옆에** 새 폴더 만들기.', cmd: 'cd ..\nmkdir fx-alert', add: ['projects/fx-alert/'], focus: ['projects/fx-alert/'] },
          { say: '🚪 데스크톱 앱에서 **새 대화**를 열고 폴더를 `fx-alert` 로 고르기.', focus: ['projects/fx-alert/'] },
          { say: '🧱 첫 부탁은 뼈대부터.', cmd: '환율 알림 앱을 새로 시작할 거야. 폴더 구조를 먼저 제안해 줘. 아직 만들지는 마.', focus: ['projects/fx-alert/'] },
          { say: '📝 이 앱만의 규칙은 **이 앱의 CLAUDE.md** 에.', add: ['projects/fx-alert/CLAUDE.md'], focus: ['projects/fx-alert/CLAUDE.md'] }
        ],
        done: '이제 채팅앱 규칙과 환율 앱 규칙이 섞일 일이 없어.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '폴더 이름으로 가장 좋은 것은?', options: ['My Budget App', 'budget-book', '가계부 최종'], answer: 1, explain: '소문자 영어, 빈칸 대신 -, 그리고 하는 일이 보여.' },
          { q: '새 앱을 시작할 때 제일 먼저 할 일은?', options: ['쓰던 앱 폴더에 파일을 추가한다', '새 폴더를 만든다', '바탕화면에 파일을 만든다'], answer: 1, explain: '앱 하나에 폴더 하나!' },
          { q: '화면에 보이는 앱 이름도 영어여야 할까?', options: ['꼭 영어여야 한다', '한글이어도 된다. 폴더 이름과 따로다', '이름이 없어야 한다'], answer: 1, explain: '화면엔 "버디챗", 폴더는 buddy-chat.' },
          { q: '큰 변경 전에 백업하고 싶어. 가장 좋은 방법은?', options: ['폴더를 복사해서 복사본(3)을 만든다', 'git commit 으로 세이브한다', '화면을 사진으로 찍는다'], answer: 1, explain: '복사본이 쌓이면 어느 게 진짜인지 몰라. 세이브 포인트는 git에게.' },
          { q: 'Claude에게 버디챗을 맡길 때 열어 줄 폴더는?', options: ['projects 전체', 'buddy-chat', '사용자 폴더 전체'], answer: 1, explain: '서랍장 전체 말고 필요한 한 칸만.' }
        ]
      }
    ]
  };
})();
