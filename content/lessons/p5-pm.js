/* =========================================================
   레슨: P5 총괄 세션 운영법
   출처 (2026-12-22 대조):
   - 사용자가 처음 정한 구성: 총괄 1 + 작업 세션, 이름 00-총괄 / 01- / 02- / 99-리뷰, 인수인계 파일 CLAUDE.md · PLAN.md · TODO.md · HANDOFF.md
     (파일 이름과 총괄이라는 역할은 우리가 정한 방식이고 Claude Code 의 공식 기능 이름이 아님. 저절로 읽히는 건 CLAUDE.md 뿐)
   - code.claude.com/docs/en/worktrees: 작업 폴더와 브랜치를 따로, --worktree / -w, .claude/worktrees/, .gitignore 에 넣기, .env 는 안 따라옴(.worktreeinclude)
   - code.claude.com/docs/en/desktop: Worktree 스위치(기본 꺼짐), 다른 세션 살펴보기와 메시지 보내기, 하는 중이면 끝난 뒤에 읽음
   - code.claude.com/docs/en/best-practices: 글로 된 계획 파일을 두고 새 세션에서 시작하기, 새 눈으로 검토하기
   - 충돌 결과와 문구: 이 컴퓨터의 git 으로 직접 확인
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p5-pm'] = {
    id: 'p5-pm',
    part: 'p5',
    title: '총괄 세션 운영법',
    subtitle: '방 여러 개를 파일로 이어 주기',
    badge: { id: 'b-pm', emoji: '📋', name: '든든한 총괄' },
    next: 'p5-reels',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '방이 세 개, 머릿속은 엉망',
        body: '화면 방, 서버 방, 버그 방. 어디까지 했는지 기억하는 사람이 너뿐이야. 👇',
        front: '이걸 누가 대신 기억해 줄까?',
        back: '**총괄 방** 하나를 따로 두면 돼. 이름은 `00-총괄`.\n\n- **하는 일**: 계획 세우기, 일 쪼개기, 진행 확인, 결과 모으기\n- **안 하는 일**: 직접 코딩까지 다 하기\n\n총괄이 코딩을 시작하면 책상이 코드로 꽉 차서 **전체 그림을 잊어버려.**\n\n"총괄"은 앱에 있는 버튼이 아니야. 평범한 [[session]]에 우리가 **역할을 정해 준 것**뿐이야.'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 병원 교대 비유',
        title: '간호사 교대 시간, 말로만 하면?',
        body: '낮 근무가 끝나고 밤 근무가 와. ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          day: { e: '👩‍⚕️', x: 14, y: 76, label: '낮 근무', size: 0.9 },
          night: { e: '🧑‍⚕️', x: 86, y: 76, label: '밤 근무', size: 0.9, o: 0 },
          bed: { e: '🛏️', x: 50, y: 30, label: '302호', size: 0.9 },
          note: { e: '📒', x: 50, y: 76, label: '인수인계 노트', size: 0.85, o: 0 },
          boss: { e: '🧑‍💼', x: 14, y: 30, label: '수간호사', size: 0.85, o: 0 }
        },
        frames: [
          { cap: '낮 근무가 302호를 하루 종일 돌봤어. 전부 **머릿속에만** 있어.', set: { day: { say: '약은 드렸고' }, bed: { a: 'pulse' } } },
          { cap: '그대로 퇴근! 밤 근무는 **아무것도 몰라.**', set: { day: { o: 0.25 }, night: { o: 1, a: 'pop', say: '약 드렸나요?' }, bed: { a: 'shake' } } },
          { cap: '그래서 퇴근 전에 **노트**를 써. 한 일, 남은 일, 조심할 것.', set: { day: { o: 1, say: '적어 둘게요' }, night: { o: 0 }, note: { o: 1, a: 'pop' } } },
          { cap: '밤 근무는 노트만 읽고 **바로 이어서** 일해.', set: { day: { o: 0.25 }, night: { o: 1, say: '아하, 9시 약!' }, note: { a: 'pulse' } } },
          { cap: '수간호사는 노트를 보고 **전체를 챙겨.** 환자를 직접 다 보지는 않아.', set: { boss: { o: 1, a: 'pop', say: '좋아요' }, night: {}, note: { a: 'hop' } } }
        ],
        map: [
          ['👩‍⚕️ 낮 근무, 밤 근무', '작업 방 01, 02'],
          ['📒 인수인계 노트', 'HANDOFF.md'],
          ['🧑‍💼 수간호사', '00-총괄 방'],
          ['🛏️ 302호', '버디챗 프로젝트']
        ],
        done: '사람이 바뀌어도 일이 안 끊기는 비결은 기억력이 아니라 **노트**야.'
      },
      {
        type: 'match',
        kicker: '인수인계 파일 네 개',
        title: '어떤 말은 어느 파일에?',
        body: '넷 다 평범한 글 파일이야. 짝지어 봐.',
        labels: ['파일', '적는 내용'],
        pairs: [
          { a: 'CLAUDE.md', b: '늘 지킬 규칙', why: '이 파일만 새 방이 **저절로** 읽어.' },
          { a: 'PLAN.md', b: '무엇을 왜 만드는지', why: '총괄이 써. 큰 그림이라 자주 안 바뀌어.' },
          { a: 'TODO.md', b: '할 일 목록과 맡은 방', why: '끝나면 체크. 진행 상황이 한눈에 보여.' },
          { a: 'HANDOFF.md', b: '지금 어디까지 했는지', why: '방을 끝낼 때 써. 한 일, 남은 일, 조심할 것.' }
        ],
        done: '뒤의 세 개는 이름을 우리가 정한 거야. 그래서 새 방에 "**docs/HANDOFF.md 먼저 읽어 줘**" 라고 말해 줘야 해.'
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '총괄에게? 작업 방에게?',
        body: '이 부탁은 어느 방에 하는 게 좋을까?',
        buckets: [
          { id: 'pm', label: '00-총괄' },
          { id: 'work', label: '작업 방' }
        ],
        items: [
          { text: '알림 기능을 작은 일 세 개로 나눠 줘', bucket: 'pm' },
          { text: '로그인 버튼을 눌러도 안 넘어가. 고쳐 줘', bucket: 'work' },
          { text: 'TODO.md 를 보고 남은 일을 알려 줘', bucket: 'pm' },
          { text: '채팅 저장 코드를 만들어 줘', bucket: 'work' },
          { text: '다음에는 뭐부터 하는 게 좋을까?', bucket: 'pm' },
          { text: '알림 소리를 바꾸고 시험해 줘', bucket: 'work', hint: '코드를 직접 만지는 일이야.' }
        ],
        done: '총괄은 **글 파일**만 고치고, 작업 방은 **코드**를 고쳐.'
      },
      {
        type: 'promptlab',
        kicker: '실습 · 일 맡기는 글 쓰기',
        title: '작업 방에 보낼 첫 부탁',
        body: '새 작업 방은 아무것도 몰라. 빠진 조각을 채워서 **택시를 목적지까지** 보내 봐. (연습용이라 낱말만 보고 판단해)',
        rounds: [
          {
            scene: '`01-알림서버` 방을 새로 열었어. **계획은 docs/PLAN.md** 에 있고, 이 방은 **할 일 1번만** 하면 돼. **server 폴더**만 고치고, 새 메시지가 왔을 때 알림이 가는 걸 **시험해서 보여 주면** 끝이야.',
            start: '알림 만들어 줘',
            ok: '계획을 읽고 1번만 했어요. server 폴더만 고쳤고, 메시지를 보내서 알림이 오는 것까지 시험했어요.',
            checks: [
              { label: '먼저 읽을 것', re: /plan|계획|todo|handoff|docs/i, miss: '계획을 몰라서 **이메일 알림**을 만들기 시작했어요.', add: '먼저 docs/PLAN.md 를 읽어 줘.' },
              { label: '맡을 일 하나', re: /1\s*번|첫\s*번째|하나만|한\s*가지만|번만/, miss: '할 일 **다섯 개를 한꺼번에** 건드렸어요.', add: '할 일 1번만 해 줘.' },
              { label: '손댈 곳', re: /server|서버\s*(폴더|쪽|만|코드)/i, miss: '하는 김에 **아이폰 화면까지** 고쳐서 다른 방과 부딪혔어요.', add: 'server 폴더만 고쳐.' },
              { label: '끝나는 조건', re: /시험|테스트|확인|보여\s*주|되면\s*끝|까지\s*(하면|되면)/, miss: '"다 됐어요" 라는데 **정말 되는지는 아무도 안 봤어요.**', add: '알림이 가는 걸 시험해서 보여 주면 끝이야.' }
            ]
          }
        ],
        done: '읽을 것, 맡을 일, 손댈 곳, 끝나는 조건. **이 네 조각**이면 어떤 작업 방이든 바로 일을 시작해.'
      },
      {
        type: 'crashlab',
        kicker: '실습 · 충돌 체험',
        title: '두 방이 같은 파일을 고치면?',
        body: '01 방과 02 방이 `settings.js` 를 **동시에** 고칠 거야. 자리와 부탁을 바꿔 가며 돌려 봐.',
        done: '같은 폴더는 **소리 없이** 사라질 수 있고, worktree 는 부딪히면 **멈춰서 물어봐.**'
      },
      {
        type: 'reveal',
        kicker: '개념 2',
        title: 'worktree, 어떻게 켜?',
        body: '같은 보고서를 사본으로 떠서 각자 쓰고, 나중에 합치는 거야. 👇',
        front: '스위치 하나면 될까?',
        back: '**데스크톱 앱**: 새 방을 시작하기 전에 입력칸 근처의 **Worktree** 스위치를 켜. 처음엔 꺼져 있어.\n\n**터미널**: `claude --worktree alert`\n\n방마다 **자기 폴더와 [[branch]]** 가 생겨. 다 되면 "**이 작업을 main 에 합쳐 줘**" 라고 해.\n\n⚠️ 알아 둘 것\n- git을 쓰는 프로젝트에서만 돼\n- `.env` 처럼 git이 무시하는 파일은 **따라오지 않아.** 새 자리에서 앱이 안 켜지면 이것부터 봐\n- 보관하기 전에 **commit!**'
      },
      {
        type: 'quiz',
        q: '`01-로그인` 방의 일이 끝났어. 다음 방이 바로 이어받게 하려면?',
        options: ['방 이름을 길게 짓는다', 'HANDOFF.md 에 한 일과 남은 일을 적게 한다', '대화를 전부 복사해서 붙인다'],
        answer: 1,
        explain: '"**HANDOFF.md 에 한 일, 남은 일, 조심할 것을 열 줄 안으로 적어 줘**" 면 충분해. 데스크톱 앱에서는 방끼리 메시지도 보낼 수 있지만, 파일은 **나중에도 남고 집 맥에도 따라가.**',
        hint: '병원 교대 시간을 떠올려 봐.',
        back: 1
      },
      {
        type: 'project',
        title: '버디챗 팀 꾸리기',
        body: '알림 기능을 총괄 하나, 작업 방 하나, 리뷰 하나로 만들어 보자. 단계를 눌러 봐.',
        tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/ios/', 'buddy-chat/server/'],
        steps: [
          { say: '📋 `00-총괄` 방을 열고 역할부터 말해 줘.', cmd: '너는 총괄이야. 코드는 고치지 말고 docs 폴더의 글만 써. 알림 기능 계획을 docs/PLAN.md 에, 할 일을 docs/TODO.md 에 적어 줘.', add: ['buddy-chat/docs/', 'buddy-chat/docs/PLAN.md', 'buddy-chat/docs/TODO.md'], focus: ['buddy-chat/docs/'] },
          { say: '🔧 `01-알림서버` 방을 열고 **한 가지만** 맡겨. 끝나는 조건도 같이!', cmd: 'docs/PLAN.md 를 읽고 TODO 1번만 해 줘. server 폴더만 고쳐. 새 메시지가 오면 알림이 가는 걸 시험해서 보여 주면 끝이야.', focus: ['buddy-chat/server/'] },
          { say: '📒 끝나면 노트를 쓰고 세이브.', cmd: 'docs/HANDOFF.md 에 한 일, 남은 일, 조심할 것을 적고 commit 해 줘', add: ['buddy-chat/docs/HANDOFF.md'], focus: ['buddy-chat/docs/HANDOFF.md'] },
          { say: '🔎 `99-리뷰` 방에서 새 눈으로 보기. 만든 방은 자기 실수를 지나치기 쉬워.', cmd: 'docs/PLAN.md 와 방금 commit 을 비교해서 빠진 것만 알려 줘. 고치지는 마.', focus: ['buddy-chat/server/'] },
          { say: '✅ 다시 `00-총괄` 로. 노트를 읽고 다음 일을 정해.', cmd: 'docs/HANDOFF.md 를 읽고 TODO.md 를 고쳐 줘. 다음에 할 일 하나만 골라 줘.', focus: ['buddy-chat/docs/TODO.md'] }
        ],
        done: '한 번에 **작업 방 하나씩** 돌렸으니 부딪힐 일도 없어. 동시에 두 개는 이게 편해진 다음에!'
      },
      {
        type: 'quiz',
        q: '버디챗에 버튼 하나만 추가하면 돼. 총괄 방을 만들어야 할까?',
        options: ['당연히, 회사니까', '아니, 방 하나에서 바로 하면 된다', '방을 다섯 개 만든다'],
        answer: 1,
        explain: '총괄은 **며칠 걸리고 여러 조각으로 나뉘는 일**에만 필요해. 작은 일에 총괄을 두면 노트 쓰는 시간이 더 걸려.',
        hint: '김밥 한 줄은 혼자 마는 게 빨랐지.',
        back: 0
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '총괄 방이 하지 말아야 할 일은?', options: ['할 일 쪼개기', '코딩까지 직접 다 하기', '진행 상황 확인'], answer: 1, explain: '코드로 책상이 차면 전체 그림을 잊어.' },
          { q: '새 방이 저절로 읽는 파일은?', options: ['HANDOFF.md', 'CLAUDE.md', 'TODO.md'], answer: 1, explain: '나머지는 "읽어 줘" 라고 말해 줘야 해.' },
          { q: '작업 방에 일을 맡길 때 꼭 넣을 말은?', options: ['어디까지 하면 끝인지', '최대한 멋지게', '알아서 다 해 줘'], answer: 0, explain: '범위는 좁게, 끝나는 조건은 분명하게.' },
          { q: 'worktree 두 개가 같은 줄을 다르게 고쳤어. 합치면?', options: ['git이 멈추고 어느 쪽인지 묻는다', '아무 말 없이 하나가 사라진다', '파일이 지워진다'], answer: 0, explain: '이게 충돌(conflict)이야. 고장이 아니라 질문!' },
          { q: 'worktree 새 폴더에서 앱이 안 켜져. 먼저 볼 것은?', options: ['.env 가 있는지', '컴퓨터 색깔', '방 이름'], answer: 0, explain: 'git이 무시하는 파일은 새 폴더로 안 따라와.' }
        ]
      }
    ]
  };
})();
