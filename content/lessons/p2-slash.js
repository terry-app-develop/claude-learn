/* =========================================================
   레슨: P2 슬래시 커맨드
   출처 (2026-12-22 대조):
   - code.claude.com/docs/en/commands: / 로 목록, 글자로 좁히기, 메시지 맨 앞에서만 인식, 뒤 글자는 인자,
     맞으면 맨 위 강조 → Enter 실행, 오타면 Unknown command, 요금제·환경에 따라 목록이 다름, 각 명령 설명
   - code.claude.com/docs/en/skills: 나만의 명령은 스킬로 합쳐짐. .claude/skills/<이름>/SKILL.md → /<이름>
     (.claude/commands/ 는 예전 방식, 아직 동작), ~/.claude/skills 는 내 모든 프로젝트, $ARGUMENTS,
     disable-model-invocation: true = Claude가 알아서 실행 못 하게, 세션 중에 추가해도 바로 인식(안 보이면 /reload-skills)
   - code.claude.com/docs/en/desktop: 입력칸에 / 또는 + 버튼의 Slash commands
   "세 번 이상 반복하면 명령으로"는 공식 규칙이 아니라 이 앱의 요령
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  var EASY = '---\ndescription: 코드나 용어를 초보 눈높이로 설명\ndisable-model-invocation: true\n---\n\n$ARGUMENTS 을(를) 코딩 초보에게 설명해 줘.\n- 어려운 말 쓰지 않기\n- 일상 물건에 비유하기\n- 세 줄로 끝내기';
  var SCREEN = '---\ndescription: 버디챗에 새 화면 추가\ndisable-model-invocation: true\n---\n\n버디챗에 $ARGUMENTS 화면을 추가해 줘.\n1. 계획을 먼저 보여 주고 내 승인을 기다리기\n2. 파일은 ios/BuddyChat/Views/ 에, 이름은 View 로 끝내기\n3. 버튼 색은 CLAUDE.md 규칙대로\n4. 끝나면 내가 확인하는 방법을 세 줄로 알려 주기';

  window.LESSONS['p2-slash'] = {
    id: 'p2-slash',
    part: 'p2',
    title: '슬래시 커맨드',
    subtitle: '/ 하나로 부르고, 나만의 명령도 만들기',
    badge: { id: 'b-slash', emoji: '🎛️', name: '리모컨 주인' },
    next: 'p2-skills',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '말로 할 일, 버튼으로 할 일',
        body: '`/clear`, `/plan`, `/rewind`. 지금까지 배운 명령은 왜 다 `/` 로 시작할까? 👇',
        front: '/ 의 정체',
        back: '`/` 는 **"이건 부탁이 아니라 버튼이야"** 라는 표시야. 이런 걸 [[slashcmd]]라고 해.\n\n- **그냥 말하기**: Claude가 읽고 생각해서 대답해\n- **`/` 로 시작**: Claude Code에 미리 만들어 둔 기능이 바로 켜져\n\n외울 필요는 없어. 입력칸에 `/` 만 쳐도 **전체 목록**이 떠. 데스크톱 앱에서는 `+` 버튼의 **Slash commands**로도 볼 수 있어.'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 리모컨 비유',
        title: '매번 말하기 vs 버튼 하나',
        body: '영화를 보려고 해. ▶ 를 눌러 봐.',
        ratio: 52,
        actors: {
          room: { box: true, e: '거실', x: 72, y: 46, w: 48, h: 72 },
          tv: { e: '📺', x: 72, y: 36, label: 'TV', size: 1 },
          lamp: { e: '💡', x: 56, y: 64, label: '불 켜짐', size: 0.75 },
          win: { e: '☀️', x: 88, y: 64, label: '커튼 열림', size: 0.75 },
          me: { e: '🧑', x: 10, y: 76, label: '나', size: 0.85 },
          remote: { e: '🎛️', x: 32, y: 76, label: '리모컨', size: 0.85, o: 0 },
          star: { e: '⭐', x: 32, y: 34, label: '영화 버튼', size: 0.8, o: 0 }
        },
        frames: [
          { cap: '영화 볼 때마다 이렇게 말해. "불 끄고, 커튼 닫고, 소리 키워 줘." **매번 길어.**', set: { me: { say: '불 끄고, 또…' } } },
          { cap: '리모컨에는 **미리 만들어 둔 버튼**이 있어. 이게 `/` 명령이야.', set: { remote: { o: 1, a: 'pop' } } },
          { cap: '버튼 하나면 바로 켜져. 설명할 필요가 없어.', set: { remote: { a: 'bounce' }, tv: { a: 'pulse', label: 'TV 켜짐' }, me: { say: '딸깍' } } },
          { cap: '그런데 자주 하는 일을 **내 버튼**으로 만들 수도 있어!', set: { star: { o: 1, a: 'pop' }, me: { say: '영화 버튼!' } } },
          { cap: '한 번 만들어 두면, 누를 때마다 **적어 둔 순서대로** 다 해 줘.', set: { star: { a: 'bounce' }, lamp: { e: '🌑', label: '불 꺼짐', a: 'pop' }, win: { e: '🌙', label: '커튼 닫힘', a: 'pop' }, tv: { e: '🎬', label: '영화 시작', a: 'pop' }, me: { a: 'hop' } } }
        ],
        map: [
          ['🎛️ 리모컨', '`/` 를 치면 뜨는 **목록**'],
          ['🔘 원래 있던 버튼', '`/clear` · `/plan` · `/rewind` …'],
          ['⭐ 내가 만든 버튼', '내가 쓴 **`SKILL.md` 파일**'],
          ['📋 버튼에 적힌 순서', '파일 안의 부탁 글']
        ],
        done: '자주 하는 긴 부탁은 버튼으로. 오늘 하나 직접 만들어 볼 거야.'
      },
      {
        type: 'quiz',
        q: '셋 중에 **명령으로 인식되는** 건 뭘까?',
        options: ['이제 /clear 해 줘', '/clear', 'clear'],
        answer: 1,
        explain: '`/` 명령은 **메시지 맨 앞**에 있을 때만 버튼으로 인식돼. 문장 중간에 넣으면 그냥 말이 돼.',
        hint: '버튼 표시는 제일 앞에.',
        back: 0
      },
      {
        type: 'cmds',
        kicker: '새 버튼 소개',
        title: '알아 두면 든든한 명령 6개',
        body: '줄을 하나씩 눌러 봐. 요금제나 환경에 따라 목록이 조금 다를 수 있어.',
        cmds: [
          {
            win: '/', mac: '/', say: '**전체 목록** 보기',
            out: { win: '(쓸 수 있는 명령이 쭉 떠. 글자를 더 치면 좁혀져)', mac: '(쓸 수 있는 명령이 쭉 떠. 글자를 더 치면 좁혀져)' },
            tip: '`/us` 까지만 쳐도 `/usage` 가 맨 위에 떠. 그대로 Enter를 누르면 실행돼.'
          },
          {
            win: '/usage', mac: '/usage', say: '**얼마나 썼는지**, 한도는 얼마인지',
            also: { win: '`/cost` 도 똑같아', mac: '`/cost` 도 똑같아' },
            out: { win: '(이번 대화 비용과 요금제 한도 화면)', mac: '(이번 대화 비용과 요금제 한도 화면)' },
            tip: 'Claude가 일하는 중에 쳐도 바로 열려.'
          },
          {
            win: '/diff', mac: '/diff', say: '지금까지 **바뀐 내용** 보기',
            out: { win: '(바뀐 줄이 빨강·초록으로 보여)', mac: '(바뀐 줄이 빨강·초록으로 보여)' },
            tip: 'commit 하기 전에 한 번 훑어보는 습관!'
          },
          {
            win: '/model', mac: '/model', say: '**모델** 바꾸기',
            out: { win: '(모델 목록이 떠. 골라서 Enter)', mac: '(모델 목록이 떠. 골라서 Enter)' },
            tip: '고르면 앞으로 새 대화도 그 모델로 시작해. 이번 대화만 바꾸려면 목록에서 `s`.'
          },
          {
            win: '/init', mac: '/init', say: '**CLAUDE.md 초안** 만들기',
            out: { win: '(폴더를 훑어보고 CLAUDE.md를 써 줘)', mac: '(폴더를 훑어보고 CLAUDE.md를 써 줘)' },
            tip: '새 프로젝트 첫날에 한 번. 고칠 땐 `/memory`.'
          },
          {
            win: '/doctor', mac: '/doctor', say: '뭔가 이상할 때 **건강검진**',
            out: { win: '(설치와 설정을 점검하고, 고칠 방법을 제안해)', mac: '(설치와 설정을 점검하고, 고칠 방법을 제안해)' },
            tip: '고치기 전에 먼저 물어봐. 읽고 허락하면 돼.'
          }
        ]
      },
      {
        type: 'match',
        kicker: '복습 · 짝맞추기',
        title: '상황에 맞는 버튼은?',
        body: '왼쪽 상황을 누르고, 오른쪽에서 알맞은 명령을 골라.',
        labels: ['상황', '명령'],
        pairs: [
          { a: '큰일이라 계획부터', b: '/plan', why: '도면 먼저, 공사는 나중.' },
          { a: '다른 일을 시작', b: '/clear', why: '빈 책상에서 새 대화.' },
          { a: '같은 일, 대화가 길어', b: '/compact', why: '메모 한 장으로 요약.' },
          { a: '방금 고친 게 별로', b: '/rewind', why: '부탁 직전으로.' },
          { a: '한도가 궁금해', b: '/usage', why: '얼마나 썼는지 한눈에.' }
        ],
        done: '다섯 개 다 네 거야. 헷갈리면 그냥 `/` 를 쳐.'
      },
      {
        type: 'reveal',
        kicker: '나만의 명령',
        title: '버튼 만들기 = 파일 하나 쓰기',
        body: '프로그래밍이 아니야. **자주 하는 부탁을 글로 적어 둔 파일**이면 끝. 👇',
        front: '어디에, 뭐라고?',
        back: '**어디에**: `.claude/skills/easy/SKILL.md`\n**폴더 이름**이 곧 명령 이름이야. 그래서 `/easy`.\n\n**뭐라고**: Claude에게 할 부탁을 그대로. `$ARGUMENTS` 라고 쓴 자리에는 명령 **뒤에 친 말**이 들어가.\n`/easy 로그인` 이면 `$ARGUMENTS` 가 "로그인"으로 바뀌어.\n\n**프로젝트 안**에 두면 그 프로젝트에서만, 내 홈 폴더의 `~/.claude/skills/` 에 두면 **내 모든 프로젝트**에서 쓸 수 있어.\n\n직접 안 써도 돼. "이런 명령 만들어 줘"라고 Claude에게 부탁하면 파일을 써 줘.'
      },
      {
        type: 'terminal',
        kicker: '실습 · 가짜 터미널',
        title: '/easy 명령을 만들어 봐',
        body: '어려운 말을 **쉽게 풀어 주는 버튼**을 만들 거야. 진짜로도 쓸모 있어! 목록은 화살표, Tab, 마우스로 골라도 돼.',
        claude: true,
        start: 'projects/buddy-chat',
        seed: [
          { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
          { p: 'projects/buddy-chat/ios/LoginView.swift', c: '// 로그인 화면' }
        ],
        slashDemo: {
          name: 'easy',
          desc: '초보 눈높이로 설명',
          p: '.claude/skills/easy/SKILL.md',
          c: EASY,
          make: /명령|커맨드|스킬|easy/i,
          answers: [
            { re: /로그인|login/i, say: '**로그인**은 건물 입구의 출입증 검사예요. 아이디는 이름표, 비밀번호는 나만 아는 암호. 둘이 맞으면 문이 열려요.' },
            { re: /commit|커밋|git|깃/i, say: '**git commit**은 게임 세이브예요. 지금 모습을 메모와 함께 저장해요. 망가져도 그 지점으로 돌아올 수 있어요.' },
            { re: /서버|server/i, say: '**서버**는 식당 주방이에요. 앱(손님)이 주문하면 주방이 준비해서 내줘요. 손님 눈엔 안 보이지만 늘 일하고 있어요.' },
            { re: /api/i, say: '**API**는 식당 메뉴판이에요. 적힌 대로 주문하면 정해진 음식이 나와요. 주방 안은 몰라도 돼요.' }
          ],
          other: '(연습장 Claude는 로그인, git, 서버, API만 설명할 줄 알아요. 진짜 Claude는 뭐든 이 세 줄 규칙대로 설명해 줘요)'
        },
        missions: ['sl-menu', 'sl-pick', 'sl-typo', 'sl-make', 'sl-use', 'sl-file']
      },
      {
        type: 'quiz',
        q: '`.claude/skills/new-screen/SKILL.md` 파일을 만들었어. 명령 이름은?',
        options: ['/SKILL', '/skills', '/new-screen'],
        answer: 2,
        explain: '**폴더 이름**이 명령 이름이 돼. 파일 이름은 언제나 `SKILL.md` 로 똑같아. 만들었는데 목록에 안 보이면 `/reload-skills` 를 쳐 봐.',
        hint: '/easy 를 만들 때 easy 는 어디에 있었지?',
        back: 5
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '버튼으로 만들까, 그냥 말할까?',
        body: '요령: **같은 부탁을 세 번 넘게 했으면** 버튼으로. 알맞은 상자로 옮겨 봐.',
        buckets: [
          { id: 'btn', label: '명령으로 만들기' },
          { id: 'say', label: '그냥 말하기' }
        ],
        items: [
          { text: '매일 저녁 "오늘 한 일을 정리해 줘"', bucket: 'btn' },
          { text: '이 버튼만 초록색으로', bucket: 'say' },
          { text: '새 화면을 만들 때마다 똑같이 붙이는 규칙 다섯 줄', bucket: 'btn' },
          { text: '방금 나온 에러가 무슨 뜻이야?', bucket: 'say' },
          { text: '설명은 늘 비유를 넣어 세 줄로', bucket: 'btn' },
          { text: 'README 오타 하나 고치기', bucket: 'say' }
        ],
        done: '비슷해 보여도 달라. **늘 지킬 규칙**은 CLAUDE.md에, **부를 때만 할 일**은 명령으로.'
      },
      {
        type: 'quiz',
        q: '`/deploy`(앱을 세상에 공개하기) 명령을 만들었어. **내가 직접 칠 때만** 실행되게 하려면?',
        options: ['파일 이름을 비밀로 한다', '파일 맨 위에 disable-model-invocation: true 를 적는다', '명령 이름을 아주 길게 짓는다'],
        answer: 1,
        explain: '내가 만든 명령은 원래 **Claude도 필요하다 싶으면 알아서** 쓸 수 있어. 공개하기, 보내기처럼 되돌리기 힘든 일에는 이 한 줄을 꼭 넣어. "모델이 스스로 부르는 것 끄기"라는 뜻이야.',
        hint: 'disable = 끄다.',
        back: 6
      },
      {
        type: 'project',
        title: '버디챗 전용 버튼 만들기',
        body: '버디챗은 화면이 여러 개야. 만들 때마다 같은 말을 하지 않게 버튼을 만들자. 단계를 눌러 봐.',
        tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/ios/', 'buddy-chat/ios/BuddyChat/Views/LoginView.swift', 'buddy-chat/ios/BuddyChat/Views/ChatRoomView.swift', 'buddy-chat/server/'],
        steps: [
          { say: '🔁 화면을 두 개 만들고 보니, 매번 **같은 부탁 네 줄**을 붙이고 있었어.', focus: ['buddy-chat/ios/BuddyChat/Views/LoginView.swift', 'buddy-chat/ios/BuddyChat/Views/ChatRoomView.swift'] },
          { say: '🗣️ Claude에게 버튼으로 만들어 달라고 해.', code: { name: 'Claude에게', text: '새 화면 만들 때 쓰는 /new-screen 명령을 만들어 줘.\n- 계획 먼저 보여 주기\n- 파일은 ios/BuddyChat/Views/ 에\n- 끝나면 확인하는 방법 알려 주기\n- 내가 직접 칠 때만 실행되게' }, focus: ['buddy-chat/'] },
          { say: '📄 이런 파일이 생겨. **읽어 보고** 이상한 줄은 고쳐 달라고 해.', code: { name: '.claude/skills/new-screen/SKILL.md', text: SCREEN }, add: ['buddy-chat/.claude/', 'buddy-chat/.claude/skills/new-screen/SKILL.md'], focus: ['buddy-chat/.claude/skills/new-screen/SKILL.md'] },
          { say: '🔘 이제 한 줄이면 돼.', cmd: '/new-screen 친구 목록', add: ['buddy-chat/ios/BuddyChat/Views/FriendListView.swift'], focus: ['buddy-chat/ios/BuddyChat/Views/FriendListView.swift'] },
          { say: '💾 세이브해서 GitHub에 올리면 **집 맥에서도** 같은 버튼을 쓸 수 있어. 파일이니까!', cmd: 'git commit -m "새 화면 명령 추가"', focus: ['buddy-chat/.claude/skills/new-screen/SKILL.md'] }
        ],
        done: '남이 만든 명령을 받아 쓸 때는 `SKILL.md` 를 먼저 읽어 봐. 안에 실행할 명령이 숨어 있을 수도 있거든. 보안 레슨의 그 원칙이야.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '명령 이름이 기억 안 나. 제일 쉬운 방법은?', options: ['/ 만 쳐서 목록을 본다', '아무 말이나 친다', '컴퓨터를 다시 켠다'], answer: 0, explain: '목록에 설명도 같이 나와. 외울 필요 없어.' },
          { q: '/halp 라고 잘못 쳤어. 무슨 일이 생길까?', options: ['파일이 지워진다', 'Unknown command 라고 알려 주고 끝', '비슷한 명령이 마음대로 실행된다'], answer: 1, explain: '틀려도 아무 일 없어. 다시 치면 돼.' },
          { q: '나만의 명령은 어디에 만들까?', options: ['.claude/skills/이름/SKILL.md', 'README.md', '바탕화면/명령.txt'], answer: 0, explain: '폴더 이름이 명령 이름. 예전 방식인 `.claude/commands/` 도 아직 되지만 새로 만들 땐 skills 를 권해.' },
          { q: '/easy 서버 라고 쳤어. 파일 속 $ARGUMENTS 자리에는 뭐가 들어갈까?', options: ['easy', '서버', '아무것도 안 들어간다'], answer: 1, explain: '명령 뒤에 친 말이 그대로 들어가.' },
          { q: '"커밋 메시지는 늘 한국어로" 같은 규칙은 어디에?', options: ['CLAUDE.md', '새 슬래시 명령', '매번 말한다'], answer: 0, explain: '늘 지킬 규칙은 CLAUDE.md, 부를 때만 할 일은 명령.' }
        ]
      }
    ]
  };
})();
