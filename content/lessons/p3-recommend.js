/* =========================================================
   레슨: P3 iOS 바이브코더 추천 도구 (공식 문서에서 확인된 것만)
   출처 (2026-12-22 확인):
   - code.claude.com/docs/en/desktop-ios-simulator: iOS Simulator 창(공개 베타, 맥 전용), macOS 15 이상, Xcode 26.x 또는 27 권장, iOS 플랫폼 필요,
     로컬 세션, 처음 쓸 때 허락, 직접 누르기, Select element, Claude is using this device 표시, 유료 플랜
   - developer.apple.com/documentation/xcode/giving-external-agents-access-to-xcode: Xcode > Settings > Intelligence >
     "Allow External Agents to Use Xcode Tools", claude mcp add --transport stdio xcode -- xcrun mcpbridge, 프로젝트를 Xcode에 열어 두기, Never로 끄기
   - developer.apple.com/support/compare-memberships: 무료 계정은 내 기기에 설치 가능, App ID 10개, 기기 3대, 기기마다 앱 3개, 7일 뒤 만료.
     유료 멤버십 연 99달러, TestFlight와 App Store 배포
   - developer.apple.com/testflight: 외부 테스터 10,000명, 내부 100명
   - developer.apple.com/sf-symbols: 7,000개가 넘는 심볼
   - code.claude.com/docs/en/mcp: claude mcp add 의 기본은 local, 명령을 친 프로젝트에서만 연결됨
   - github.com/anthropics/claude-plugins-official plugins/swift-lsp: Swift 코드 분석 플러그인 (데스크톱 앱에서 되는지는 확인 필요)
   한국 결제 금액과 데스크톱 앱에서 Xcode 연결(MCP)이 뜨는 모양은 확인 필요
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p3-recommend'] = {
    id: 'p3-recommend',
    part: 'p3',
    title: 'iOS 바이브코더 추천 도구',
    subtitle: '필요할 때 하나씩 담는 공구함',
    badge: { id: 'b-tools-ios', emoji: '🧰', name: '알뜰한 공구함' },
    next: 'p5-concepts',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '아이폰 앱, 뭐부터 깔아야 해?',
        body: '추천 목록을 검색하면 도구가 서른 개쯤 나와. 다 깔아야 할 것 같지? 👇',
        front: '첫날 꼭 필요한 건 몇 개일까?',
        back: '**맥에 두 개면 시작할 수 있어.**\n\n1. **Claude 데스크톱 앱**: 부탁하는 곳. 이미 쓰고 있지!\n2. **[[xcode]]**: Apple이 주는 무료 도구. 아이폰 앱을 진짜로 조립해\n\n나머지는 **필요해진 날** 담으면 돼. 여기 나오는 도구는 전부 Apple이나 Anthropic 공식 문서에서 확인한 것만 골랐어.\n\n⚠️ Xcode는 **맥 전용**이야. 윈도우에서는 화면을 켜 볼 수 없어.'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 공구 비유',
        title: '100개짜리 공구 세트의 진실',
        body: '벽에 그림 하나를 걸고 싶어. ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          me: { e: '🧑', x: 14, y: 76, label: '나', size: 0.85 },
          big: { e: '🗃️', x: 48, y: 30, label: '100개 세트', size: 0.95 },
          ham: { e: '🔨', x: 50, y: 76, label: '망치 하나', size: 0.8, o: 0 },
          pic: { e: '🖼️', x: 84, y: 30, label: '걸고 싶은 그림', size: 0.9, o: 0.35 }
        },
        frames: [
          { cap: '"전문가 추천!" 이라길래 **공구 100개 세트**부터 샀어.', set: { me: { say: '다 있어야지' }, big: { a: 'pop' } } },
          { cap: '이름도 모르는 공구를 하루 종일 **정리만** 했어. 그림은 아직 바닥에.', set: { me: { say: '이건 뭐지?' }, big: { a: 'shake' }, pic: { say: '나는?' } } },
          { cap: '다시 생각해 보니 오늘 필요한 건 **망치 하나.**', set: { me: { say: '아하' }, big: { o: 0.25 }, pic: {}, ham: { o: 1, a: 'pop' } } },
          { cap: '뚝딱! 그림이 걸렸어. 하고 싶은 일이 먼저, 공구는 **그다음.**', set: { me: { x: 30, say: '됐다!' }, ham: { x: 64, a: 'shake' }, pic: { o: 1, a: 'hop' } } },
          { cap: '다음에 선반을 달 때 **그날** 드라이버를 사면 돼.', set: { me: { x: 14, say: '필요할 때 하나씩' }, ham: { x: 50 }, pic: { a: 'pulse' } } }
        ],
        map: [
          ['🗃️ 100개 세트', '인터넷의 추천 도구 서른 개'],
          ['🖼️ 걸고 싶은 그림', '내가 만들고 싶은 화면'],
          ['🔨 망치 하나', 'Xcode'],
          ['그날 사는 드라이버', '친구에게 나눠 줄 때 TestFlight']
        ],
        done: '도구를 고르는 질문은 하나야. "**지금 뭘 하고 싶지?**"'
      },
      {
        type: 'kitlab',
        kicker: '실습 · 공구함 채우기',
        title: '하고 싶은 일이 생길 때마다 하나씩',
        body: '버디챗을 만드는 몇 달을 빨리 감아 볼게. 그때그때 **새로 필요한 것만** 담아 봐.',
        have: ['claude'],
        tools: [
          { id: 'claude', e: '💬', name: 'Claude 데스크톱 앱', cost: '쓰는 중', d: '부탁하고 확인하는 곳', no: '' },
          { id: 'xcode', e: '🔨', name: 'Xcode', cost: '무료', d: '아이폰 앱을 조립하는 Apple 도구', no: '' },
          { id: 'sim', e: '📱', name: '시뮬레이터', cost: '무료', d: '맥 화면 속 가짜 아이폰', no: '' },
          { id: 'sf', e: '⭐', name: 'SF Symbols', cost: '무료', d: 'Apple이 주는 아이콘 7,000여 개', no: '아이콘이 필요해지면 그때.' },
          { id: 'acct', e: '🪪', name: '무료 Apple 계정', cost: '무료', d: '내 아이폰에 직접 설치', no: '진짜 폰에 넣어 볼 때 쓰면 돼.' },
          { id: 'mcp', e: '🔌', name: 'Xcode 연결', cost: '무료', d: 'Claude가 열린 Xcode를 직접 다룸', no: '있으면 편하지만 없어도 만들 수 있어.' },
          { id: 'paid', e: '🎫', name: 'Apple 개발자 멤버십', cost: '연 99달러', d: '앱을 남에게 나눠 줄 자격', no: '돈이 드는 거니까 남에게 나눠 줄 때까지 기다려.' },
          { id: 'tf', e: '✉️', name: 'TestFlight', cost: '멤버십 필요', d: '친구에게 시험판 보내기', no: '나눠 줄 친구가 생긴 다음에.' }
        ],
        rounds: [
          { say: '첫날. **채팅방 화면**을 만들어서 맥에서 보고 싶어', need: ['xcode', 'sim'], ok: '시뮬레이터는 Xcode와 같이 받는 도구야. 처음엔 내려받는 데 시간이 꽤 걸리니 먼저 걸어 둬.' },
          { say: '일주일 뒤. 전송 버튼에 **종이비행기 아이콘**을 넣고 싶어', need: ['sf'], ok: 'Apple 기기에 딱 맞는 아이콘이야. Claude에게 "SF Symbols에서 골라 줘" 라고 하면 돼.' },
          { say: '한 달 뒤. **내 아이폰**에서 켜 보고 싶어', need: ['acct'], ok: '무료로 돼! 대신 **7일마다** 맥에 연결해서 다시 설치해야 해.' },
          { say: '두 달 뒤. Claude가 **열려 있는 Xcode**를 직접 다루게 하고 싶어', need: ['mcp'], ok: 'Apple이 공식으로 만들어 둔 연결이야. 뒤 카드에서 켜는 법을 보자.' },
          { say: '석 달 뒤. **친구 열 명**의 아이폰에 깔아 주고 싶어', need: ['paid', 'tf'], ok: '이제야 돈을 쓸 때야. TestFlight와 App Store 모두 이 멤버십이 있어야 해.' }
        ],
        done: '석 달 동안 돈 드는 도구는 **맨 마지막에 하나**였어.'
      },
      {
        type: 'match',
        kicker: '이름표 붙이기',
        title: '처음 듣는 이름 다섯 개',
        body: 'Claude가 아이폰 앱 이야기를 할 때 자주 나와. 짝지어 봐.',
        labels: ['이름', '하는 일'],
        pairs: [
          { a: 'Xcode', b: '코드를 진짜 아이폰 앱으로 조립', why: '이 조립을 "빌드" 라고 불러.' },
          { a: 'Swift', b: '아이폰 앱을 쓰는 프로그래밍 언어', why: '파일 이름이 .swift 로 끝나.' },
          { a: 'SwiftUI', b: '화면을 그리는 Apple의 도구 상자', why: '버튼, 목록 같은 부품이 들어 있어.' },
          { a: 'TestFlight', b: '출시 전에 시험판 나눠 주기', why: '친구는 TestFlight 앱을 깔고 초대를 받아.' },
          { a: 'App Store Connect', b: '앱 정보와 심사를 관리하는 웹사이트', why: '출시할 때 들어가는 곳. 지금은 이름만 알아 둬.' }
        ],
        done: 'Swift를 외울 필요는 없어. Claude가 쓰고, 너는 **화면을 보고 판단**하면 돼.'
      },
      {
        type: 'tiles',
        kicker: '맥의 데스크톱 앱',
        title: 'Claude 옆에 가짜 아이폰이 떠',
        body: '맥에서는 대화 옆에 **iOS Simulator** 창이 열려. 전부 눌러 봐.',
        tiles: [
          { emoji: '🗣️', name: '이렇게 부탁해', back: '"**앱을 빌드해서 시뮬레이터로 켜고, 채팅방 화면이 잘 나오는지 확인해 줘.**"' },
          { emoji: '🤝', name: '처음엔 허락', back: 'Claude가 가짜 아이폰을 처음 만질 때 **허락을 구해.**\n\n읽어 보고 허락하면 돼.' },
          { emoji: '👆', name: '나도 만지기', back: '마우스로 누르고 밀 수 있어.\n\n**Claude is using this device** 가 떠 있을 땐 잠깐 손을 떼.' },
          { emoji: '🎯', name: '콕 집어 말하기', back: '**Select element** 를 누르고 버튼을 골라 대화에 넣어.\n\n"이거 더 크게" 가 통해.' }
        ],
        after: '아직 **공개 베타** 기능이야. macOS 15 이상, Xcode 26이나 27, 유료 Claude 플랜이 필요해. 윈도우에는 이 창이 없어.'
      },
      {
        type: 'quiz',
        q: '무료 Apple 계정으로 내 아이폰에 버디챗을 깔았어. 잘 쓰다가 일주일쯤 지나니 앱이 안 열려. 왜 그럴까?',
        options: ['아이폰이 고장 났다', '무료 계정으로 깐 앱은 7일이면 만료된다', 'Claude 구독이 끝났다'],
        answer: 1,
        explain: '맥에 연결해서 **다시 설치**하면 또 7일 동안 쓸 수 있어. 코드가 망가진 게 아니니까 고치려고 애쓰지 마!',
        hint: '공구함에서 "한 달 뒤" 카드에 나온 말이야.',
        back: 3
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '회사 윈도우에서 할까, 집 맥에서 할까?',
        body: '두 컴퓨터를 다 쓰는 너에게 제일 중요한 카드! 나눠 봐.',
        buckets: [
          { id: 'any', label: '윈도우에서도 돼' },
          { id: 'mac', label: '맥에서만 돼' }
        ],
        items: [
          { text: '기능 계획 세우고 다듬기', bucket: 'any' },
          { text: '채팅 서버 만들고 켜 보기', bucket: 'any' },
          { text: '화면 코드 초안 쓰고 push하기', bucket: 'any', hint: '코드는 글자라서 어디서든 쓸 수 있어. 켜 보는 건 다른 문제!' },
          { text: '시뮬레이터로 화면 켜 보기', bucket: 'mac' },
          { text: '내 아이폰에 설치하기', bucket: 'mac' },
          { text: 'App Store에 올릴 앱 조립하기', bucket: 'mac' }
        ],
        done: '낮에 윈도우에서 **계획과 서버**, 밤에 맥에서 **화면 확인.** 이어 주는 건 GitHub. 단, 윈도우에서 쓴 화면 코드는 맥에서 켜 보기 전까지 **확인 안 된 코드**야.'
      },
      {
        type: 'reveal',
        kicker: '나중에 더하기',
        title: 'Claude와 Xcode를 줄로 잇기',
        body: 'Claude가 열려 있는 Xcode에 직접 부탁하게 하는 연결이야. 익숙해진 다음에 해도 돼. 👇',
        front: '맥에서 어떻게 켤까?',
        back: '**1. Xcode에서 문 열기**\n**Xcode** 메뉴, **Settings**, **Intelligence** 에서 **Allow External Agents to Use Xcode Tools** 를 **While Xcode is Open** 으로.\n\n**2. 맥 터미널에서 버디챗 폴더로 간 다음 한 줄**\n`claude mcp add --transport stdio xcode -- xcrun mcpbridge`\n\n**3. 확인**\n`claude mcp list` 에 xcode가 보이면 성공. 이 연결은 **그 폴더에서만** 통해. 쓸 때는 **Xcode에 프로젝트를 열어 둬.**\n\nMCP 레슨의 그 [[mcp|플러그]]야. 끄고 싶으면 1번에서 **Never.** Claude가 앱을 고치고 조립할 수 있게 되니까, commit부터 해 두자.'
      },
      {
        type: 'spot',
        kicker: '연습 · 추천 글 걸러 듣기',
        title: '"필수 도구 총정리", 믿어도 될까?',
        body: '인터넷에서 본 추천 글이야. **따라 하면 안 되는 줄을 전부 눌러 봐.** (연습용 가짜야)',
        file: 'iOS 개발 필수 도구 총정리',
        noun: '위험한 줄',
        icon: '🚨',
        lines: [
          { t: 'Xcode는 Mac App Store에서 받으세요', why: '공식 자리에서 받는 게 맞아.' },
          { t: '용량이 작은 "Xcode 라이트" 를 여기서 받으세요', bad: true, why: '**Apple이 주지 않는 Xcode**는 절대 받지 마. 예전에 가짜 Xcode로 앱에 나쁜 코드를 심은 사건도 있었어.' },
          { t: '아이콘은 SF Symbols에서 찾아 보세요', why: 'Apple이 무료로 주는 공식 아이콘이야.' },
          { t: 'Apple 계정과 비밀번호를 주시면 대신 등록해 드려요', bad: true, why: '**계정은 누구에게도 주지 마.** Claude에게도 비밀번호는 적지 않기.' },
          { t: '일단 MCP 서버 스무 개를 한 번에 붙이세요', bad: true, why: '모르는 플러그를 한꺼번에 꽂는 셈이야. **필요한 것 하나씩**, 만든 곳을 보고.' },
          { t: '남에게 나눠 줄 때 개발자 멤버십을 신청하세요', why: '순서가 딱 맞아. 그 전에는 무료로 충분해.' }
        ],
        done: '셋 다 걸러 냈어. 추천은 **공식 자리에서 받을 수 있는지**부터 확인!'
      },
      {
        type: 'project',
        title: '집 맥에서 버디챗 첫날',
        body: '오늘 밤 맥 앞에 앉으면 이렇게 하면 돼. 단계를 눌러 봐.',
        tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/server/'],
        steps: [
          { say: '🔨 Mac App Store에서 **Xcode** 받기. 크니까 먼저 걸어 두고 저녁 먹기.', focus: ['buddy-chat/'] },
          { say: '📱 Xcode를 처음 켜고 **iOS** 를 골라서 받기. 이게 있어야 시뮬레이터가 생겨.', focus: ['buddy-chat/'] },
          { say: '☁️ 윈도우에서 올려 둔 코드 받기.', cmd: 'cd ~/projects/buddy-chat\ngit pull', focus: ['buddy-chat/server/'] },
          { say: '💬 데스크톱 앱에서 이 폴더를 열고 첫 부탁.', cmd: 'ios 폴더에 SwiftUI 앱을 새로 만들어 줘. 화면에 "안녕, 버디챗" 만 나오면 돼. 시뮬레이터로 켜서 보여 줘.', add: ['buddy-chat/ios/'], focus: ['buddy-chat/ios/'] },
          { say: '💾 글자가 보이면 바로 세이브!', cmd: 'git add -A\ngit commit -m "아이폰 앱 첫 화면"\ngit push', focus: ['buddy-chat/'] }
        ],
        done: '첫날 목표는 **글자 하나 띄우기.** 그게 되면 도구 준비는 끝난 거야.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '아이폰 앱을 시작하는 첫날, 새로 꼭 필요한 도구는?', options: ['Apple 개발자 멤버십', 'Xcode', 'MCP 서버 스무 개'], answer: 1, explain: '무료이고, 시뮬레이터도 같이 준비할 수 있어.' },
          { q: '윈도우에서 할 수 없는 일은?', options: ['서버 만들기', '시뮬레이터로 아이폰 화면 켜 보기', '계획 세우기'], answer: 1, explain: 'Xcode와 시뮬레이터는 맥 전용이야.' },
          { q: '연 99달러 멤버십은 언제 신청할까?', options: ['첫날', '친구들에게 나눠 주거나 출시할 때', '아이콘이 필요할 때'], answer: 1, explain: '내 아이폰에 넣어 보는 것까지는 무료로 돼.' },
          { q: '새 도구를 추천받으면 제일 먼저?', options: ['바로 깐다', '지금 필요한지, 공식 자리에서 받는지 본다', '비밀번호를 준비한다'], answer: 1, explain: '하고 싶은 일이 먼저, 도구는 그다음.' },
          { q: 'Claude의 Xcode 연결을 끄고 싶으면?', options: ['맥을 초기화한다', 'Xcode 설정의 Intelligence에서 Never', '끌 수 없다'], answer: 1, explain: '문을 연 자리에서 닫으면 돼.' }
        ]
      }
    ]
  };
})();
