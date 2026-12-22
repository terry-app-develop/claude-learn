/* =========================================================
   레슨: P3 CLAUDE.md 템플릿 (개념은 p2-memory, 여기는 "내 앱 것을 진짜로 만들기")
   출처 (2026-12-22 확인):
   - code.claude.com/docs/en/memory: 매 대화 시작 때 읽음, 언제 한 줄 추가하나(같은 실수 두 번째 등), 200줄 아래 권장,
     확인할 수 있게 구체적으로, 서로 어긋나면 아무거나 고를 수 있음, 강제가 아니라 참고, /init 은 이미 있으면 덮어쓰지 않고 개선안 제안,
     ~/.claude/CLAUDE.md(모든 프로젝트), CLAUDE.local.md(나만, .gitignore에 추가), /doctor prompt-audit(2.1.283 이상)
   - code.claude.com/docs/en/best-practices: 코드에서 알 수 없는 것만 적기, 예외가 없어야 하는 규칙은 훅이나 거부 규칙으로, 긴 절차는 스킬로
     확인은 새 대화에서 /context all 의 Memory files
   템플릿의 칸 구성(이름, 설명, 켜는 법, 규칙)은 위 내용을 초보용으로 줄인 것. 정해진 양식은 없음
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p3-claudemd'] = {
    id: 'p3-claudemd',
    part: 'p3',
    title: 'CLAUDE.md 템플릿',
    subtitle: '칸만 채우면 완성되는 내 앱 안내문',
    badge: { id: 'b-claudemd', emoji: '📋', name: '안내문 작가' },
    next: 'p3-recommend',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '빈 파일 앞에서 막혔다면',
        body: 'CLAUDE.md가 뭔지는 배웠어. 그런데 막상 내 앱 것을 쓰려니 첫 줄부터 막막해. 👇',
        front: '처음에는 얼마나 써야 할까?',
        back: '**열 줄 정도면 충분해. 네 칸만 채우자.**\n\n1. 앱 **이름**\n2. **한 줄 설명**\n3. **켜는 법**\n4. **일하는 규칙** 두세 개\n\n처음부터 완벽하게 쓰는 파일이 아니야. 쓰다가 **같은 말을 두 번 하게 되면** 그때 한 줄씩 늘려.'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 냉장고 쪽지 비유',
        title: '매일 새로 오는 도우미',
        body: '우리 집에는 날마다 **다른** 도우미가 와. 어제 일은 하나도 몰라. ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          me: { e: '🧑', x: 14, y: 76, label: '나', size: 0.85 },
          fr: { e: '🧊', x: 14, y: 30, label: '냉장고', size: 0.9 },
          memo: { e: '📝', x: 48, y: 30, label: '쪽지', size: 0.8, o: 0 },
          bot: { e: '🤖', x: 84, y: 76, label: '오늘의 도우미', size: 0.85 }
        },
        frames: [
          { cap: '월요일. "우리 고양이는 우유 먹으면 안 돼." **말로** 알려 줬어.', set: { me: { say: '우유 안 돼' }, bot: { say: '네!', a: 'pop' } } },
          { cap: '화요일. **새 도우미**가 왔어. 어제 이야기는 전혀 몰라.', set: { me: { say: '또 말해야 해?', a: 'shake' }, bot: { say: '우유 줄까요?' } } },
          { cap: '그래서 냉장고에 **쪽지**를 붙였어. 누가 와도 먼저 읽어.', set: { me: {}, memo: { o: 1, a: 'pop' }, bot: { x: 78, say: '우유 금지, 확인!' } } },
          { cap: '신나서 백 가지를 적었더니? 정작 중요한 **우유 줄을 놓쳐.**', set: { memo: { say: '빽빽빽빽', a: 'shake' }, bot: { say: '어디 있더라' } } },
          { cap: '**꼭 필요한 줄만** 남기니 한눈에 보여. 이게 좋은 CLAUDE.md야.', set: { memo: { say: '우유 금지', a: 'pulse' }, bot: { say: '좋아요!', a: 'hop' }, me: { say: '편하다' } } }
        ],
        map: [
          ['매일 새로 오는 도우미', '새로 여는 Claude 대화'],
          ['📝 냉장고 쪽지', 'CLAUDE.md'],
          ['빽빽한 쪽지', '너무 긴 CLAUDE.md (200줄 넘게)'],
          ['또 말해야 해?', '한 줄 추가할 때라는 신호']
        ],
        done: '두 번 말했으면 쪽지에 적고, 안 봐도 되는 줄은 떼어 내기.'
      },
      {
        type: 'mdbuilder',
        kicker: '실습 · 내 앱 안내문',
        title: '칸을 채우면 CLAUDE.md가 돼',
        body: '버디챗도 좋고 **네가 진짜 만들고 싶은 앱**도 좋아. 채우는 대로 파일이 만들어져. 쓴 내용은 이 브라우저에만 저장돼.',
        kinds: [
          { id: 'ios', label: '아이폰 앱', run: '맥의 Xcode에서 실행 버튼 누르기' },
          { id: 'web', label: '웹사이트', run: '`npm run dev`' },
          { id: 'both', label: '앱과 서버', run: '서버는 `cd server` 후 `npm run dev`, 앱은 맥의 Xcode에서 실행' },
          { id: 'file', label: '더블클릭하는 페이지', run: '`index.html` 더블클릭 (설치할 것 없음)' }
        ],
        rules: [
          { id: 'easy', t: '쉬운 말로 설명', md: '나는 코딩 초보야. 설명은 쉬운 한국어로, 새 용어는 한 줄로 풀어 주기', on: true },
          { id: 'why', t: '명령 전에 이유 한 줄', md: '명령어를 실행하기 전에 무엇을 왜 하는지 한 줄로 말하기' },
          { id: 'scope', t: '부탁한 것만 고치기', md: '부탁한 것만 고치기. 다른 곳도 고치고 싶으면 먼저 물어보기' },
          { id: 'dep', t: '새 부품은 물어보고', md: '새 패키지를 설치하기 전에 이름과 이유를 말하고 허락받기' },
          { id: 'env', t: '.env 는 손대지 않기', md: '`.env` 는 읽거나 고치거나 commit하지 않기' },
          { id: 'check', t: '끝나면 확인법 알려 주기', md: '일이 끝나면 내가 직접 확인할 방법을 세 줄 안으로 알려 주기' },
          { id: 'unsure', t: '모르면 모른다고', md: '확실하지 않으면 "확인 필요" 라고 적기. 지어내지 않기' }
        ]
      },
      {
        type: 'quiz',
        q: '다음 중 CLAUDE.md에 한 줄 추가하기 **가장 좋은 때**는?',
        options: ['Claude가 같은 실수를 두 번째 했을 때', '파일이 짧아 보여서 심심할 때', '새 대화를 열 때마다'],
        answer: 0,
        explain: '공식 문서가 알려 주는 신호야. **지난 대화에서 고쳐 준 걸 또 고쳐 주고 있다면** 그 말을 그대로 한 줄로 적으면 돼.',
        hint: '"또 말해야 해?" 기억나지?',
        back: 2
      },
      {
        type: 'spot',
        kicker: '연습 · 쪽지 다이어트',
        title: '떼어 내도 되는 줄은?',
        body: 'CLAUDE.md는 대화마다 전부 읽혀. **없어도 되는 줄을 전부 눌러 봐.**',
        file: 'buddy-chat/CLAUDE.md',
        noun: '지울 줄',
        icon: '✂️',
        lines: [
          { t: '친구랑 1:1로 대화하는 채팅앱', why: '무슨 앱인지 알려 주는 한 줄. 꼭 있어야 해.' },
          { t: '좋은 코드를 멋지게 작성할 것', bad: true, why: '**뭘 하라는 건지 확인할 수 없어.** 하나 마나 한 말이야.' },
          { t: '서버 켜기: cd server 후 npm run dev', why: 'Claude가 스스로 시험해 볼 때 쓰는 줄. 아주 중요해.' },
          { t: 'server/index.js 는 자바스크립트 파일이다', bad: true, why: '**파일을 열면 바로 아는 것**은 안 적어도 돼.' },
          { t: '채팅방 화면은 디자인이 확정됨. 바꾸기 전에 물어보기', why: '코드만 봐선 **알 수 없는 결정**이야. 이런 줄이 보물!' },
          { t: '말투는 존댓말 (맨 아래에는 "말투는 반말" 도 있음)', bad: true, why: '**서로 어긋나는 규칙**이야. 둘 중 아무거나 고를 수 있으니 하나만 남겨.' },
          { t: '어제 고친 버그 이야기 40줄', bad: true, why: '**지난 일기**는 git 기록에 있어. 배운 점이 있으면 한 줄로만.' }
        ],
        done: '넷을 떼어 냈더니 진짜 중요한 세 줄이 보여.'
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '이 말은 어디에 적을까?',
        body: 'CLAUDE.md가 만능은 아니야. 어울리는 자리에 넣어 봐.',
        buckets: [
          { id: 'proj', label: '이 앱의 CLAUDE.md' },
          { id: 'me', label: '내 모든 앱의 CLAUDE.md' },
          { id: 'hook', label: '훅이나 거부 규칙' },
          { id: 'skill', label: '스킬' }
        ],
        items: [
          { text: '버디챗은 파란색 하나만 쓴다', bucket: 'proj', hint: '다른 앱은 다른 색일 수 있어.' },
          { text: '서버는 npm run dev 로 켠다', bucket: 'proj', hint: '이 앱에만 맞는 명령이야.' },
          { text: '나는 초보니까 쉬운 말로 설명해 줘', bucket: 'me', hint: '어떤 앱을 만들든 똑같이 필요한 말이지?' },
          { text: '무슨 일이 있어도 .env 는 못 고치게', bucket: 'hook', hint: '**무슨 일이 있어도** 라면 부탁이 아니라 자물쇠가 필요해.' },
          { text: '새 화면을 만드는 열두 단계 순서', bucket: 'skill', hint: '길고, 그 일을 할 때만 필요해.' }
        ],
        done: 'CLAUDE.md는 **부탁**이라 거의 지키지만 100%는 아니야. 절대 안 되는 일은 훅이나 거부 규칙으로 잠가.'
      },
      {
        type: 'tiles',
        kicker: '진짜로 할 때',
        title: '쓰고, 확인하고, 다듬기',
        body: '대화창에 이렇게 치거나 말하면 돼. 전부 눌러 봐.',
        tiles: [
          { emoji: '🌱', name: '초안 받기', back: '`/init`\n\n이미 만들던 앱이라면 Claude가 코드를 보고 초안을 써 줘. 있던 파일은 **덮어쓰지 않고** 고칠 점을 제안해.' },
          { emoji: '👀', name: '읽었는지 확인', back: '새 대화에서 `/context all`\n\n**Memory files** 목록에 CLAUDE.md가 있으면 성공.' },
          { emoji: '➕', name: '한 줄 추가', back: '"**방금 그 실수, 다시 안 하게 CLAUDE.md에 한 줄로 적어 줘.**"' },
          { emoji: '✂️', name: '다이어트', back: '"**CLAUDE.md에서 코드만 봐도 아는 줄과 서로 어긋나는 줄을 찾아 줘. 아직 지우지는 마.**"' }
        ],
        after: '모든 앱에 쓰는 내 안내문은 `~/.claude/CLAUDE.md` 야. "**내 모든 프로젝트에 적용되는 CLAUDE.md에 적어 줘**" 라고 하면 돼.'
      },
      {
        type: 'quiz',
        q: 'CLAUDE.md에 "`.env` 는 고치지 말 것" 이라고 적었는데 Claude가 한 번 고치려고 했어. 가장 확실한 방법은?',
        options: ['"매우 중요!!!" 라고 크게 적는다', '같은 줄을 다섯 번 적는다', '훅이나 거부 규칙으로 막는다'],
        answer: 2,
        explain: '크게 적어도 **부탁은 부탁**이야. 예외가 없어야 하는 일은 훅이나 거부 규칙이 대신 막아 줘. 훅 레슨에서 만들어 본 그 자물쇠!',
        hint: '쪽지를 크게 쓰는 것과 문을 잠그는 것의 차이.',
        back: 2
      },
      {
        type: 'project',
        title: '버디챗 안내문, 한 달 동안 키우기',
        body: '처음부터 길게 쓰지 않아. 겪으면서 한 줄씩! 단계를 눌러 봐.',
        tree: ['buddy-chat/', 'buddy-chat/ios/', 'buddy-chat/server/'],
        steps: [
          { say: '🌱 첫날. 템플릿 **열 줄**로 시작.', add: ['buddy-chat/CLAUDE.md'], focus: ['buddy-chat/CLAUDE.md'] },
          { say: '👀 새 대화를 열고 읽혔는지 확인.', cmd: '/context all', focus: ['buddy-chat/CLAUDE.md'] },
          { say: '🔁 셋째 날. 말풍선 색을 **두 번째로** 고쳐 줬어. 한 줄 추가!', cmd: '내 말풍선은 파란색, 친구 말풍선은 회색이야. 다시 안 헷갈리게 CLAUDE.md에 한 줄로 적어 줘.', focus: ['buddy-chat/CLAUDE.md'] },
          { say: '📖 둘째 주. 새 화면 만드는 순서가 길어졌네? **스킬**로 옮기기.', add: ['buddy-chat/.claude/skills/new-screen/SKILL.md'], focus: ['buddy-chat/.claude/skills/new-screen/SKILL.md'] },
          { say: '✂️ 한 달째. 안 맞는 줄 정리하고 세이브.', cmd: 'git add CLAUDE.md\ngit commit -m "안내문 정리"', focus: ['buddy-chat/CLAUDE.md'] }
        ],
        done: 'git에 같이 올라가니까 집 맥의 Claude도 **똑같은 안내문**을 읽어.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '새 앱의 첫 CLAUDE.md로 가장 좋은 것은?', options: ['200줄을 꽉 채운다', '이름, 설명, 켜는 법, 규칙 몇 개', '비워 둔다'], answer: 1, explain: '열 줄로 시작해서 겪으면서 키우기.' },
          { q: 'CLAUDE.md에 적기 가장 좋은 줄은?', options: ['예쁘게 만들기', '버튼은 한 화면에 세 개까지', '열심히 하기'], answer: 1, explain: '지켰는지 눈으로 확인할 수 있어야 해.' },
          { q: '"나는 초보야" 처럼 모든 앱에 똑같이 필요한 말은?', options: ['~/.claude/CLAUDE.md', '.env', 'README.md'], answer: 0, explain: '내 컴퓨터의 모든 프로젝트에서 읽혀.' },
          { q: 'CLAUDE.md에 절대 적으면 안 되는 것은?', options: ['앱 이름', 'API 키와 비밀번호', '켜는 법'], answer: 1, explain: 'GitHub에 같이 올라가는 파일이야.' },
          { q: 'CLAUDE.md가 너무 길어지면?', options: ['Claude가 더 똑똑해진다', '중요한 줄을 놓치기 쉬워진다', '아무 차이 없다'], answer: 1, explain: '빽빽한 쪽지처럼! 200줄 아래로 유지하자.' }
        ]
      }
    ]
  };
})();
