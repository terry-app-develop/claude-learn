/* =========================================================
   레슨: P2 CLAUDE.md와 마크다운
   공식 확인(2026-12-17, code.claude.com/docs/en/memory):
   - CLAUDE.md = 세션 시작마다 읽는 지시 파일. "매번 다시 설명할 것을 적어 두는 곳"
   - 위치: 사용자 ~/.claude/CLAUDE.md · 프로젝트 ./CLAUDE.md 또는 ./.claude/CLAUDE.md · 개인 ./CLAUDE.local.md(.gitignore에 추가)
     + 회사 관리용(managed policy)
   - 작업 폴더와 그 위 폴더의 파일은 시작할 때, 하위 폴더 파일은 그 폴더 파일을 만질 때 로드. 서로 덮어쓰지 않고 합쳐짐
   - /init 으로 초안 생성(이미 있으면 개선 제안), /memory 로 목록 보기·열기
   - @경로 로 다른 파일 불러오기(import). 백틱으로 감싸면 불러오지 않음. 윈도우도 / 사용
   - 파일당 200줄 이하 권장, 구체적으로("2칸 들여쓰기" vs "깔끔하게"), 서로 모순 금지, 제목+목록으로 정리
   - 강제 설정이 아님(context). 무조건 막으려면 hooks/permissions
   ========================================================= */
(function () {
  var BUDDY_CLAUDE = [
    '# 버디챗 (BuddyChat)',
    '',
    '친구와 1:1로 대화하는 아이폰 채팅앱. 앱(ios/) + 서버(server/) 두 부분.',
    '',
    '## 기술 스택',
    '- 아이폰 앱: SwiftUI, Xcode로 연다 (맥 전용)',
    '- 서버: Node.js + express + socket.io',
    '- 작업 컴퓨터: 윈도우(서버) + 맥(앱). GitHub로 맞춘다',
    '',
    '## 폴더 구조',
    '- `ios/BuddyChat/Views/` 화면 파일. 화면 하나 = 파일 하나',
    '- `ios/BuddyChat/Models/` 데이터 모양 (Message 등)',
    '- `server/src/index.js` 채팅 서버 본체',
    '- `docs/PLAN.md` 큰 계획, `docs/TODO.md` 할 일',
    '',
    '## 자주 쓰는 명령',
    '- 서버 부품 설치: `cd server` 후 `npm install`',
    '- 서버 켜기: `npm run dev` → http://localhost:3000',
    '- 앱 실행: 맥에서 Xcode로 ios 프로젝트 열고 ⌘R',
    '',
    '## 코딩 규칙',
    '- 들여쓰기 2칸',
    '- 화면 파일 이름은 View로 끝내기 (예: ChatRoomView.swift)',
    '- 기능 하나 끝날 때마다 commit. 메시지는 한국어로 "무엇을 했는지"',
    '',
    '## 하지 말 것',
    '- `.env` 커밋 금지 (API 키가 들어 있음)',
    '- 새 패키지 설치 전에 이름과 이유를 먼저 물어보기',
    '- 서버 포트 3000 바꾸지 않기 (앱이 이 주소로 연결함)',
    '',
    '## 작업 방식',
    '- 나는 코딩 초보야. 명령 실행 전에 "뭘, 왜" 한 줄로 설명해줘',
    '- 큰 작업은 Plan 모드로 계획부터 보여줘',
    '- 작업이 끝나면 docs/TODO.md 체크박스 업데이트',
    '',
    '## 참고',
    '- 서버 명령 전체: @server/package.json'
  ].join('\n');

  window.LESSONS = window.LESSONS || {};
  window.LESSONS['p2-memory'] = {
    id: 'p2-memory',
    part: 'p2',
    title: 'CLAUDE.md와 마크다운',
    subtitle: 'Claude에게 주는 업무 매뉴얼',
    badge: { id: 'b-memory', emoji: '📝', name: '매뉴얼 작가' },
    next: 'p2-cli',
    cards: [
      /* ---------- 1. 마크다운 ---------- */
      {
        type: 'reveal',
        kicker: '개념 1 · 마크다운',
        title: 'README.md, CLAUDE.md… 끝의 .md 는 뭐야?',
        body: '[[markdown]]이야. **기호 몇 개로 제목·목록을 표시하는 글**이지. 왜 하필 이걸 쓸까? 👇',
        front: '왜 워드(.docx)가 아니라 .md 야?',
        back: '📄 **그냥 글자 파일이야.** 메모장·터미널(`cat`)·VS Code 어디서든 열려.\n\n🌐 **GitHub에선 예쁘게 보여.** `# 제목` 이 진짜 큰 제목으로 바뀌어.\n\n🤖 **AI가 읽기 좋아.** 제목과 목록으로 나뉘어 있으면 Claude가 "어디에 뭐가 있는지" 바로 알아. 공식 문서도 "제목과 목록으로 묶어라"라고 해.\n\n💾 **Git이 한 줄씩 비교해 줘.** 뭐가 바뀌었는지 기록이 남아.'
      },
      {
        type: 'mdlab',
        kicker: '실습 · 마크다운 문법',
        title: '버디챗 README 꾸미기 ✏️',
        body: '왼쪽은 **메모장에 보이는 원본 글자**, 오른쪽은 **GitHub에서 보이는 모습**이야. 왼쪽을 고쳐서 미션을 깨 봐. 힌트를 열면 정답 모양이 있어.',
        file: 'buddy-chat/README.md',
        start: '버디챗\n\n친구와 1:1로 대화하는 아이폰 채팅앱이야.\n\n구성\n아이폰 앱 (ios 폴더)\n채팅 서버 (server 폴더)\n',
        missions: [
          { say: '첫 줄 "버디챗"을 **큰 제목**으로 (맨 앞에 `#` + 띄어쓰기)', test: function (t) { return /^#\s+\S/m.test(t); }, hint: '`# 버디챗`' },
          { say: '"구성"을 **소제목**으로 (`##`)', test: function (t) { return /^##\s+\S/m.test(t); }, hint: '`## 구성`' },
          { say: '아래 두 줄을 **목록**으로 (줄 맨 앞에 `- `)', test: function (t) { return (t.match(/^\s*[-*]\s+(?!\[)\S/gm) || []).length >= 2; }, hint: '`- 아이폰 앱 (ios 폴더)`\n\n`- 채팅 서버 (server 폴더)`' },
          { say: '"1:1" 같은 중요한 단어를 **굵게** (`**` 로 감싸기)', test: function (t) { return /\*\*[^*\n]+\*\*/.test(t); }, hint: '`**1:1**`' },
          { say: '`## 실행 방법` 을 만들고, 명령 `npm run dev` 를 **코드 모양**으로 (백틱 ` 로 감싸기)', test: function (t) { return /`[^`\n]*npm run dev[^`\n]*`/.test(t) || /```[\s\S]*npm run dev[\s\S]*```/.test(t); }, hint: '```\n## 실행 방법\n`npm run dev`\n```\n백틱(`)은 키보드 숫자 1 왼쪽 키야.' },
          { say: '`## 할 일` 을 만들고 **체크박스** 2개 (하나는 체크된 것)', test: function (t) { return /^\s*[-*]\s+\[ \]/m.test(t) && /^\s*[-*]\s+\[[xX]\]/m.test(t); }, hint: '```\n## 할 일\n- [x] 폴더 만들기\n- [ ] 채팅방 화면\n```' }
        ],
        done: '이게 마크다운의 **90%**야! `#` 제목 · `-` 목록 · `**굵게**` · `` `코드` `` · `- [ ]` 체크박스. CLAUDE.md도 똑같은 문법으로 써.'
      },
      /* ---------- 2. 파일 종류 ---------- */
      {
        type: 'tiles',
        kicker: '개념 2 · 누가 읽는 파일?',
        title: '프로젝트 속 .md 파일 4종',
        body: '파일 이름마다 **읽는 사람**이 달라. 네 장 다 열어 봐.',
        tiles: [
          { emoji: '📖', name: 'README.md', ribbon: '사람용',
            back: '**사람**이 읽는 안내판. GitHub 저장소 첫 화면에 자동으로 보여.\n\n버디챗: "이게 뭐고, 어떻게 실행해?"' },
          { emoji: '🤖', name: 'CLAUDE.md', ribbon: 'Claude용', rec: true,
            back: '**Claude**가 세션 시작할 때마다 **자동으로** 읽는 업무 매뉴얼.\n\n버디챗: 폴더 구조 · 명령어 · 규칙 · 하지 말 것.\n\nGit으로 공유돼서 윈도우·맥 둘 다 같은 매뉴얼!' },
          { emoji: '🙈', name: 'CLAUDE.local.md', ribbon: '나만',
            back: '**나만** 쓰는 개인 메모. CLAUDE.md처럼 자동으로 읽혀.\n\n공식 문서: [[gitignore]]에 넣어서 **GitHub엔 안 올려.**\n\n버디챗: "테스트용 대화 상대 이름은 버디1, 버디2"' },
          { emoji: '🗂️', name: 'docs/PLAN·TODO.md', ribbon: '작업 문서',
            back: '계획서·할 일 목록. **자동으로 읽히진 않아.** "docs/TODO.md 보고 다음 거 해줘"처럼 부탁할 때 써.\n\n파트 5에서 세션 여러 개가 **공용 게시판**으로 쓸 거야.' }
        ],
        after: '💡 한 줄 정리: **README = 사람에게, CLAUDE.md = Claude에게.** 둘 다 마크다운이야.'
      },
      {
        type: 'quiz',
        kicker: '중간 퀴즈',
        q: 'Claude Code가 **시키지 않아도** 세션을 시작할 때 읽는 파일은?',
        options: ['README.md', 'CLAUDE.md', 'docs/TODO.md'],
        answer: 1,
        explain: 'CLAUDE.md(와 CLAUDE.local.md)는 자동으로 읽혀. README나 TODO는 Claude가 필요할 때 열어보거나, 네가 "읽어줘"라고 할 때 읽어.',
        hint: '타일에서 "자동으로"라는 말이 붙은 파일!',
        back: 2
      },
      /* ---------- 3. 왜 쓰나 ---------- */
    {
      type: 'scene',
      kicker: '애니메이션 · 신입사원 비유',
      title: 'CLAUDE.md = 신입의 업무 매뉴얼 📒',
      body: '일은 잘하는데 매일 아침 기억이 리셋되는 신입이 있다면? ▶ 를 눌러 봐.',
      ratio: 46,
      actors: {
        office: { box: true, e: '🏢 버디챗 사무실 (프로젝트 폴더)', x: 50, y: 58, w: 96, h: 80 },
        ios: { box: true, e: '📱 ios 방', x: 82, y: 62, w: 28, h: 60, o: 0 },
        sky: { e: '☀️', x: 6, y: 9, label: '1일차', size: 0.7 },
        me: { e: '🧑', x: 14, y: 66, label: '나' },
        bot: { e: '🤖', x: 46, y: 64, label: 'Claude' },
        book: { e: '📒', x: 62, y: 66, label: 'CLAUDE.md', size: 0.7, o: 0 },
        book2: { e: '📗', x: 82, y: 44, label: 'ios/CLAUDE.md', size: 0.6, o: 0 },
        zzz: { e: '💭', x: 56, y: 44, size: 0.8, o: 0 }
      },
      frames: [
        { cap: 'Claude는 일 잘하는 신입이야. 그런데 비밀이 하나 있어…', set: { bot: { a: 'hop' } } },
        { cap: '1일차: 버디챗 규칙을 **말로** 알려 줬어.', set: { me: { say: 'npm run dev로 켜고, .env는 건드리지 마!' } } },
        { cap: '그 대화(세션) 안에서는 잘 기억하고, 일도 잘해.', set: { bot: { a: 'bounce', say: '넵, 알겠습니다!' } } },
        { cap: '그런데 대화를 닫고 **새 세션**을 열면… 지난 대화는 이어지지 않아.', set: { sky: { e: '🌙', label: '퇴근' }, zzz: { o: 1, a: 'pop' }, bot: { o: 0.5 } } },
        { cap: '2일차: 처음부터 다시 물어봐.', set: { sky: { e: '☀️', label: '2일차' }, zzz: { o: 0 }, bot: { o: 1, a: 'hop', say: '서버는 어떻게 켜요?' } } },
        { cap: '같은 말을 또 해야 해… 이럴 때 필요한 게 **업무 매뉴얼**이야.', set: { me: { a: 'shake', say: '어제 말했잖아… 😩' } } },
        { cap: '규칙을 `CLAUDE.md`에 적어서 책상에 두면, Claude는 **세션을 시작할 때마다 자동으로** 읽어.', set: { book: { o: 1, a: 'pop' }, me: { say: '매뉴얼 두고 갈게!' } } },
        { cap: '3일차: 출근하자마자 매뉴얼부터 펼쳐.', set: { sky: { label: '3일차' }, book: { a: 'pulse' }, bot: { say: '매뉴얼 읽는 중… 📖' } } },
        { cap: '말 안 해도 알아! **같은 말을 두 번 하게 되면** → CLAUDE.md에 한 줄 추가. 공식 문서가 추천하는 타이밍이야.', set: { bot: { a: 'bounce', say: 'npm run dev로 켤게요. .env는 안 건드려요!' }, me: { a: 'hop' } } },
        { cap: '하위 폴더의 `ios/CLAUDE.md`는 Claude가 **그 폴더 파일을 만질 때** 추가로 읽어. 덮어쓰지 않고 **합쳐서** 읽어.', set: { ios: { o: 1, a: 'pop' }, book2: { o: 1, a: 'pop' }, bot: { x: 82, y: 76, say: 'ios 매뉴얼도 볼게요' } } }
      ],
      map: [
        ['🧑‍💼 기억이 매일 리셋되는 신입', '🤖 새 세션의 Claude'],
        ['🗣️ 매번 말로 설명', '채팅에 같은 지시 반복 😩'],
        ['📒 책상 위 업무 매뉴얼', '`CLAUDE.md` — 세션 시작할 때 자동으로 읽음'],
        ['📗 부서별 추가 매뉴얼', '`ios/CLAUDE.md` — 그 폴더 작업할 때 추가로'],
        ['✍️ 같은 말 두 번 → 매뉴얼에 추가', '"이거 CLAUDE.md에 추가해줘"']
      ],
      done: '다음 카드에서 "언제 한 줄 추가하나"를 공식 문서 기준으로 정리해 줄게.'
    },
      {
        type: 'reveal',
        kicker: '개념 3 · 왜 쓰나',
        title: '매번 같은 말 하기 지겹지 않아?',
        body: 'Claude는 새 세션을 열면 **지난 대화를 기억하지 못해.** 그래서 [[claudemd]]가 필요해.',
        front: '언제 CLAUDE.md에 한 줄 추가할까?',
        back: '공식 문서 기준, 이럴 때야:\n\n- Claude가 **같은 실수를 두 번** 했을 때\n- 지난 세션에 한 설명을 **또** 치고 있을 때\n- **새 팀원**이 와도 알아야 할 내용일 때\n\n🏦 **비유:** 새로 온 직원 책상에 놓는 **업무 매뉴얼**. "환율 고시는 9시, 결재는 팀장님 먼저" 같은 걸 매일 말로 하지 않잖아.\n\n✍️ 추가하는 법: 채팅에 **"이거 CLAUDE.md에 추가해줘"** 또는 `/memory` 로 파일을 직접 열기.'
      },
      /* ---------- 4. 버디챗 세팅 ---------- */
      {
        type: 'project',
        title: '버디챗 CLAUDE.md 세팅하기',
        body: '버디챗 폴더에서 CLAUDE.md를 **처음부터 완성까지** 만들어 보자. 섹션 하나씩 채울 때마다 **왜 넣는지**도 같이 봐.',
        tree: ['buddy-chat/', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/docs/', 'buddy-chat/README.md', 'buddy-chat/.gitignore'],
        steps: [
          { say: '버디챗 폴더에서 Claude Code를 열고 `/init` 을 쳐. 공식 기능이야: Claude가 폴더를 훑어보고 **CLAUDE.md 초안**을 써 줘. (이미 있으면 덮어쓰지 않고 개선점을 제안해)\n\n데스크톱 앱이면 buddy-chat 폴더를 고르고 입력창에 `/init`.', cmd: { win: 'cd ~/projects/buddy-chat; claude', mac: 'cd ~/projects/buddy-chat && claude' }, add: ['buddy-chat/CLAUDE.md'] },
          { say: '**① 한 줄 소개 + 기술 스택.** Claude가 "이게 무슨 앱이고 뭘로 만드는지" 알면 엉뚱한 언어로 코드를 안 써.', focus: ['buddy-chat/CLAUDE.md'],
            code: { name: 'CLAUDE.md (일부)', text: '# 버디챗 (BuddyChat)\n\n친구와 1:1로 대화하는 아이폰 채팅앱. 앱(ios/) + 서버(server/) 두 부분.\n\n## 기술 스택\n- 아이폰 앱: SwiftUI, Xcode로 연다 (맥 전용)\n- 서버: Node.js + express + socket.io' } },
          { say: '**② 폴더 구조.** "새 화면 파일은 어디에?" 같은 걸 매번 안 물어봐도 돼. 공식 예시도 "API는 `src/api/` 에" 처럼 **구체적인 경로**를 쓰라고 해.', focus: ['buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/docs/'],
            code: { name: 'CLAUDE.md (일부)', text: '## 폴더 구조\n- `ios/BuddyChat/Views/` 화면 파일. 화면 하나 = 파일 하나\n- `server/src/index.js` 채팅 서버 본체\n- `docs/TODO.md` 할 일' } },
          { say: '**③ 자주 쓰는 명령.** Claude가 서버를 켜거나 테스트할 때 **정확한 명령**을 써. 공식 문서가 꼭 넣으라는 것 1순위!', focus: ['buddy-chat/server/'],
            code: { name: 'CLAUDE.md (일부)', text: '## 자주 쓰는 명령\n- 서버 부품 설치: `cd server` 후 `npm install`\n- 서버 켜기: `npm run dev` → http://localhost:3000' } },
          { say: '**④ 규칙 + 하지 말 것.** "깔끔하게 짜줘" 말고 **확인할 수 있게** 써. ⚠️ 단, CLAUDE.md는 **부탁**이지 **자물쇠**가 아니야. .env 를 진짜로 못 건드리게 막으려면 권한 설정(파트 3)을 써야 해.', focus: ['buddy-chat/CLAUDE.md'],
            code: { name: 'CLAUDE.md (일부)', text: '## 코딩 규칙\n- 들여쓰기 2칸\n- 화면 파일 이름은 View로 끝내기 (예: ChatRoomView.swift)\n\n## 하지 말 것\n- `.env` 커밋 금지 (API 키가 들어 있음)\n- 새 패키지 설치 전에 이름과 이유를 먼저 물어보기' } },
          { say: '**⑤ 작업 방식.** 나에 대한 정보! "초보니까 설명해줘", "계획부터 보여줘". (모든 프로젝트에 통하는 내 습관은 `~/.claude/CLAUDE.md` 사용자용 파일에 넣으면 프로젝트마다 안 써도 돼)', focus: ['buddy-chat/CLAUDE.md'],
            code: { name: 'CLAUDE.md (일부)', text: '## 작업 방식\n- 나는 코딩 초보야. 명령 실행 전에 "뭘, 왜" 한 줄로 설명해줘\n- 큰 작업은 Plan 모드로 계획부터 보여줘' } },
          { say: '**⑥ ios 폴더 전용 규칙.** 서버 작업할 땐 필요 없는 SwiftUI 규칙은 `ios/CLAUDE.md` 로 분리해. 공식 문서: 하위 폴더의 CLAUDE.md는 Claude가 **그 폴더 파일을 만질 때** 읽혀. 메인 파일이 짧게 유지돼!', add: ['buddy-chat/ios/CLAUDE.md'],
            code: { name: 'ios/CLAUDE.md', text: '# ios 폴더 규칙\n- SwiftUI만 사용\n- 화면 파일마다 미리보기(Preview) 넣기\n- 색은 Assets 에 이름 붙인 색만 사용' } },
          { say: '**⑦ 나만 보는 메모.** `CLAUDE.local.md` 를 만들고 `.gitignore` 에 한 줄 추가. GitHub엔 안 올라가지만 Claude는 읽어.', add: ['buddy-chat/CLAUDE.local.md'], focus: ['buddy-chat/CLAUDE.local.md', 'buddy-chat/.gitignore'],
            code: { name: '.gitignore', text: 'node_modules/\n.env\nCLAUDE.local.md' } },
          { say: '🎉 **완성본!** 40줄 정도야 (공식 권장: 파일당 **200줄 이하**). 복사해서 네 프로젝트에 맞게 고쳐 써. 마지막 줄 `@server/package.json` 은 그 파일을 **같이 불러오라**는 공식 문법이야.', focus: ['buddy-chat/CLAUDE.md'],
            code: { name: 'buddy-chat/CLAUDE.md', text: BUDDY_CLAUDE } },
          { say: '✅ **잘 읽히는지 확인:** Claude Code에서 `/memory` 를 치면 지금 읽히는 CLAUDE.md 목록이 나와. 눌러서 바로 고칠 수도 있어.', cmd: '/memory' }
        ],
        done: 'CLAUDE.md 세팅 끝! 다음 단계는 `server/` 에서 진짜 서버를 켜는 **Node·npm** 레슨이야.'
      },
      {
        type: 'sort',
        kicker: '연습 · 좋은 지시 vs 애매한 지시',
        title: 'Claude가 따라 하기 쉬운 줄은?',
        body: '공식 문서: "**확인할 수 있을 만큼 구체적으로**" 써야 잘 지켜. 각 줄을 상자로!',
        buckets: [
          { id: 'good', label: '👍 구체적 (확인 가능)' },
          { id: 'vague', label: '😶 애매함' }
        ],
        items: [
          { text: '들여쓰기는 2칸', bucket: 'good', hint: '2칸인지 아닌지 **바로 확인**할 수 있지?' },
          { text: '코드를 깔끔하게 짜줘', bucket: 'vague', hint: '"깔끔"의 기준이 사람마다 달라.' },
          { text: 'commit 전에 `npm test` 실행', bucket: 'good', hint: '실행했는지 안 했는지 분명해.' },
          { text: '테스트 잘 해줘', bucket: 'vague', hint: '뭘, 어떻게? 알 수가 없어.' },
          { text: '화면 파일은 `ios/BuddyChat/Views/` 에', bucket: 'good', hint: '경로가 딱 정해져 있어.' },
          { text: '파일 정리 잘 해줘', bucket: 'vague', hint: '어디에 둬야 "잘"인지 몰라.' }
        ],
        done: '공식 문서의 예시 그대로야: "2칸 들여쓰기" > "깔끔하게", "`npm test` 실행" > "테스트 잘".'
      },
      {
        type: 'sort',
        kicker: '연습 · 어느 파일에 쓸까?',
        title: 'README.md vs CLAUDE.md',
        body: '버디챗에 쓸 문장들이야. **사람용**일까, **Claude용**일까?',
        buckets: [
          { id: 'readme', label: '📖 README.md (사람)' },
          { id: 'claude', label: '🤖 CLAUDE.md (Claude)' }
        ],
        items: [
          { text: '버디챗을 소개합니다! 스크린샷 ↓', bucket: 'readme', hint: '스크린샷은 **사람**이 구경하는 거지.' },
          { text: '명령 실행 전에 "뭘, 왜" 한 줄 설명할 것', bucket: 'claude', hint: 'Claude에게 하는 **업무 지시**야.' },
          { text: '설치 방법: 1. 저장소를 받는다 2. …', bucket: 'readme', hint: '처음 보는 **사람**을 위한 안내.' },
          { text: '`.env` 커밋 금지', bucket: 'claude', hint: '작업할 때 지킬 **규칙**.' },
          { text: '만든 사람: Terry · 라이선스: MIT', bucket: 'readme', hint: 'GitHub 방문자용 정보야.' },
          { text: '새 패키지 설치 전에 먼저 물어볼 것', bucket: 'claude', hint: '작업 방식 **규칙**!' }
        ],
        done: '감 잡았어! 겹치는 내용(예: 실행 명령)은 CLAUDE.md에 `@README.md` 로 불러와도 돼.'
      },
      /* ---------- 5. 공식 규칙 ---------- */
      {
        type: 'reveal',
        kicker: '개념 4 · 어디에 두면 누가 읽나',
        title: 'CLAUDE.md는 여러 군데 둘 수 있어',
        body: '위치에 따라 **적용 범위**가 달라. (공식 문서 기준)',
        front: '내 컴퓨터 속 CLAUDE.md 지도 보기',
        back: '🧑 **사용자용** `~/.claude/CLAUDE.md` → **내 모든 프로젝트**에 적용. "나는 초보야" 같은 습관.\n\n💬 **프로젝트용** `buddy-chat/CLAUDE.md` → 이 프로젝트. GitHub로 **공유**.\n\n🙈 **개인용** `buddy-chat/CLAUDE.local.md` → 이 프로젝트, **나만**.\n\n📁 **하위 폴더** `buddy-chat/ios/CLAUDE.md` → 그 폴더 파일을 만질 때 추가로.\n\n➕ 서로 **덮어쓰지 않고 전부 합쳐서** 읽어. 그러니 **서로 모순되게 쓰지 마!** (공식: 모순되면 Claude가 아무거나 고를 수 있어)'
      },
      {
        type: 'quiz',
        kicker: '중간 퀴즈',
        q: '`buddy-chat/ios/CLAUDE.md` 는 언제 읽힐까?',
        options: ['Claude Code를 켜자마자 항상', 'Claude가 ios 폴더 안의 파일을 읽거나 고칠 때', '절대 안 읽힌다 (맨 위 폴더 것만 읽음)'],
        answer: 1,
        explain: '공식 문서: 하위 폴더의 CLAUDE.md는 **필요할 때** 로드돼. 그래서 서버 작업 중엔 SwiftUI 규칙이 끼어들지 않아.',
        hint: '버디챗 세팅 ⑥단계를 떠올려 봐.',
        back: 6
      },
      {
        type: 'reveal',
        kicker: '진짜 예시 · 이 앱의 CLAUDE.md',
        title: '지금 이 학습 앱도 CLAUDE.md로 만들고 있어',
        body: '이 앱 폴더(claude-learn)에 있는 **실제 CLAUDE.md**의 일부야. 앞에서 배운 구조가 보이지?',
        front: '이 앱의 CLAUDE.md 열어보기',
        back: '```\n# Claude Code 101 — 프로젝트 안내 (Claude용)\n\n## 절대 규칙\n- 순수 HTML/CSS/JS. 빌드 없음.\n- 용어는 전부 content/glossary.js 한 곳에서.\n- 모르면 "확인 필요" 표시. 지어내지 않기.\n\n## 작업 방식\n- 명령어 실행 전에 "뭘, 왜" 한 줄 설명\n\n## 사용자 & 기기\n- 코딩 완전 초보, 본업 은행 FX 세일즈.\n```\n👀 그래서 Claude가 매번 명령 전에 설명하고, 모르는 건 "확인 필요"라고 표시하는 거야. **네가 정한 규칙이 이 파일에 적혀 있어서!**'
      },
      {
        type: 'mdlab',
        kicker: '실습 · 직접 써보기',
        title: '버디챗 CLAUDE.md 이어서 쓰기 🤖',
        body: '이번엔 CLAUDE.md를 직접 채워 봐. 섹션을 추가하면 미션이 체크돼.',
        file: 'buddy-chat/CLAUDE.md',
        start: '# 버디챗\n\n친구와 1:1로 대화하는 아이폰 채팅앱.\n\n## 폴더 구조\n- `ios/` 아이폰 앱 (SwiftUI)\n- `server/` 채팅 서버 (Node.js)\n',
        missions: [
          { say: '`## 자주 쓰는 명령` 섹션에 서버 켜는 명령 `npm run dev` 넣기', test: function (t) { return /^##\s.*명령/m.test(t) && /npm run dev/.test(t); }, hint: '```\n## 자주 쓰는 명령\n- 서버 켜기: `npm run dev`\n```' },
          { say: '`## 하지 말 것` 섹션에 `.env` 관련 규칙 넣기', test: function (t) { return /^##\s.*하지\s*말/m.test(t) && /\.env/.test(t.split(/^##\s.*하지\s*말.*$/m)[1] || ''); }, hint: '```\n## 하지 말 것\n- `.env` 커밋 금지\n```' },
          { say: '`## 작업 방식` 섹션에 **나에 대한 정보** 한 줄 (예: 초보라서 설명 부탁)', test: function (t) { var s = t.split(/^##\s.*작업\s*방식.*$/m)[1]; return !!s && /^\s*[-*]\s+\S/m.test(s); }, hint: '```\n## 작업 방식\n- 코딩 초보야. 명령 전에 한 줄 설명해줘\n```' },
          { say: '맨 아래에 서버 package.json 을 **불러오는(import)** 줄 넣기 → `@server/package.json` (백틱 없이!)', test: function (t) { return /(^|\s)@server\/package\.json/m.test(t) && !/`@server\/package\.json/.test(t); }, hint: '`- 서버 명령 전체: @server/package.json`\n\n공식 문서: 백틱으로 감싸면 그냥 글자로 취급되고 **불러오지 않아.** 오른쪽 미리보기에서 주황색으로 보이면 성공.' }
        ],
        done: '이게 진짜 쓸 수 있는 CLAUDE.md야! 실전에선 `/init` 초안을 받고 → 이렇게 **네 규칙을 덧붙이는** 식으로 해.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '마크다운에서 `## 할 일` 은?', options: ['굵은 글씨', '소제목', '주석(안 보이는 글)'], answer: 1, explain: '`#` 하나 = 큰 제목, `##` = 소제목, `###` = 더 작은 제목.' },
          { q: 'CLAUDE.md 초안을 Claude가 써 주는 명령은?', options: ['/init', '/clear', '/start'], answer: 0, explain: '`/init` — 폴더를 분석해서 초안을 만들어 줘. 이미 있으면 개선점을 제안해.' },
          { q: 'GitHub엔 안 올리고 나만 쓰는 지시 파일은?', options: ['README.md', 'CLAUDE.local.md', 'docs/PLAN.md'], answer: 1, explain: 'CLAUDE.local.md + .gitignore 에 한 줄. Claude는 읽지만 GitHub엔 안 올라가.' },
          { q: 'CLAUDE.md에 "`.env` 읽지 마"라고 썼어. 이걸로 **완벽히** 막힐까?', options: ['응, 절대 못 읽어', '아니, 부탁일 뿐. 확실히 막으려면 권한 설정·훅을 써야 해', '컴퓨터를 재시작해야 적용돼'], answer: 1, explain: '공식 문서: CLAUDE.md는 **맥락(context)**이지 강제 설정이 아니야. 진짜 차단은 permissions·hooks (파트 3에서!).' },
          { q: 'CLAUDE.md를 잘 쓰는 방법이 **아닌** 것은?', options: ['200줄 이하로 짧게', '제목과 목록으로 정리', '생각나는 건 전부 길게 문단으로'], answer: 2, explain: '길면 덜 지켜져. 짧게, 구체적으로, 제목+목록으로!' }
        ]
      }
    ]
  };
})();
