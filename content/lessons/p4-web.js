/* =========================================================
   레슨: P4 localhost와 배포
   출처 (2026-12-22 확인):
   - code.claude.com/docs/en/desktop: Claude가 개발 서버를 켜고 Browser 창에서 보여 줌, Dev servers 메뉴에서 끄고 켜기, 기본 주소 http://localhost:<포트>
   - MDN Glossary "Port": 포트 = 번호가 붙은 통신 창구, HTTP 기본 80, HTTPS 기본 443
   - docs.github.com Pages: HTML·CSS·JS를 저장소에서 바로 공개하는 정적 호스팅, 저장소가 비공개여도 사이트는 인터넷에 공개(기업용 요금제만 예외),
     무료 계정은 공개 저장소에서만, 비밀번호나 카드번호를 주고받는 용도로 쓰지 말 것
   - developer.apple.com TestFlight: App Store Connect에 올린 시험판을 테스터가 TestFlight 앱으로 설치
   - learn.microsoft.com "Connect to local web services": iOS 시뮬레이터는 맥의 네트워크를 써서 localhost로 맥의 서버에 연결됨
     진짜 폰은 같은 와이파이에서 컴퓨터의 IP 주소로(개발자 가이드 기준. 방화벽과 서버 설정에 따라 막힐 수 있음)
   - 직접 확인: 서버를 끄고 localhost를 열면 연결 거부, 켜면 바로 열림 (이 PC)
   연습용으로 만든 것: 연습판(js/widgets/weblab.js), buddy-chat.example 주소(.example 은 예시 전용 이름)
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p4-web'] = {
    id: 'p4-web',
    part: 'p4',
    title: 'localhost와 배포',
    subtitle: '나만 보는 사이트와 모두가 보는 사이트',
    badge: { id: 'b-web', emoji: '🏪', name: '개업 준비 끝' },
    next: 'p3-folders',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '친구한테 링크를 보냈는데 안 열린대',
        body: 'Claude가 만들어 준 사이트가 내 화면에선 잘 나와. 신나서 `http://localhost:3000` 을 친구에게 보냈어. 👇',
        front: '친구 화면에는 뭐가 나올까?',
        back: '**"사이트에 연결할 수 없음".**\n\n[[localhost]]는 "**이 기기 자신**" 이라는 뜻이야. 친구가 누르면 **친구 폰 자신**을 찾아가. 거기엔 내 사이트가 없지.\n\n- **localhost**: 내 컴퓨터 안에서 나만 미리 보기\n- **[[deploy]]**: 인터넷에 올려서 누구나 보게 하기'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 식당 비유',
        title: '우리 집 부엌과 진짜 가게',
        body: '새 메뉴를 만들어서 친구에게 먹여 주고 싶어. ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          me: { e: '🧑‍🍳', x: 14, y: 76, label: '나', size: 0.85 },
          home: { e: '🏠', x: 14, y: 30, label: '우리 집 부엌', size: 0.9 },
          fr: { e: '🧑', x: 50, y: 76, label: '친구', size: 0.85 },
          shop: { e: '🏪', x: 84, y: 30, label: '진짜 가게', size: 0.95, o: 0 }
        },
        frames: [
          { cap: '집 부엌에서 새 메뉴를 만들어 **나 혼자** 맛봐. 망쳐도 아무도 몰라.', set: { me: { say: '맛있다!', a: 'hop' }, home: { a: 'pulse' } } },
          { cap: '친구에게 "**우리 집 부엌**으로 와" 했더니, 친구는 **자기 집** 부엌으로 가 버려.', set: { me: {}, home: {}, fr: { say: '여기 없는데?', a: 'shake' } } },
          { cap: '그래서 길가에 **가게**를 열고 메뉴를 옮겨. 이게 **배포**야.', set: { fr: {}, me: { say: '개업!' }, shop: { o: 1, a: 'pop' } } },
          { cap: '이제 **가게 주소**만 있으면 누구나 와. 내가 자고 있어도 열려 있어.', set: { me: { say: '쿨쿨' }, fr: { x: 80, say: '찾았다' }, shop: { a: 'pulse' } } },
          { cap: '집에서 메뉴를 바꿔도 가게는 **옛날 메뉴** 그대로. **다시 옮겨야** 바뀌어.', set: { me: { say: '새 메뉴야' }, home: { a: 'pop' }, fr: { say: '그대론데?' }, shop: {} } }
        ],
        map: [
          ['🏠 우리 집 부엌', 'localhost (내 컴퓨터)'],
          ['🏪 진짜 가게', '배포한 사이트 (항상 켜진 컴퓨터)'],
          ['가게 주소', 'https:// 로 시작하는 공개 주소'],
          ['메뉴 다시 옮기기', '고친 다음 다시 배포하기']
        ],
        done: '집에서 충분히 맛보고, 괜찮을 때만 가게로!'
      },
      {
        type: 'match',
        kicker: '주소 뜯어보기',
        title: 'http://localhost:3000 읽는 법',
        body: '낯선 주소도 조각내면 쉬워. 짝지어 봐.',
        labels: ['조각', '뜻'],
        pairs: [
          { a: 'http://', b: '웹 방식으로 이야기하자', why: '세상에 공개할 때는 잠금이 걸린 https:// 를 써.' },
          { a: 'localhost', b: '지금 이 기기 자신', why: '숫자로는 127.0.0.1. 같은 뜻이라 어느 쪽을 봐도 놀라지 마.' },
          { a: ':3000', b: '몇 번 문으로 들어갈지', why: '이걸 [[port]]라고 해. 한 컴퓨터에 문이 여러 개라서 번호로 구분해.' },
          { a: '서버', b: '문 뒤에서 기다리다 답해 주는 프로그램', why: '서버가 꺼져 있으면 주소가 맞아도 안 열려.' }
        ],
        done: '포트 번호는 프로젝트마다 달라. 3000도 5173도 흔해. 터미널에 뜬 주소를 그대로 열면 돼.'
      },
      {
        type: 'weblab',
        kicker: '실습 · 연습판',
        title: '서버를 켜고, 세상에 열어 보자',
        body: '먼저 **내 컴퓨터** 칸에서 서버와 코드를 다루고, 그 옆이나 아래의 **브라우저**에서 주소를 열어 봐. 전부 흉내라 진짜로 공개되진 않아.',
        tasks: [
          { on: 'refused', t: '서버가 **꺼진 채로** localhost:3000 을 열어 봐', why: '제일 흔한 실수를 먼저 겪어 보자.', tip: '브라우저 칸의 **localhost:3000** 버튼을 누르면 돼.' },
          { on: 'local', t: '**서버를 켜고** 다시 열어 봐', why: '진짜라면 터미널에 `npm run dev` 를 치거나 Claude에게 "서버 켜 줘" 라고 하는 단계야.', tip: '**서버 켜기**를 누른 다음 localhost:3000 을 다시 눌러.' },
          { on: 'friend-local', t: '**친구 폰**에서 같은 localhost:3000 을 열어 봐', why: '내 화면에선 잘 되는데, 친구는 어떨까?', tip: '브라우저 위쪽에서 **친구 폰**을 고르고 localhost:3000 을 눌러.' },
          { on: 'public', t: '**배포하고** 친구 폰에서 공개 주소를 열어 봐', why: '이제 내 컴퓨터가 아니라 인터넷 위의 가게로 가는 거야.', tip: '**배포하기**를 누르고, 친구 폰에서 **buddy-chat.example** 을 눌러.' },
          { on: 'stale', t: '**코드를 고치고** 친구 폰에서 다시 열어 봐', why: '친구에게도 새 인사말이 보일까? 먼저 예상해 봐.', tip: '**코드 고치기**를 누르고, 친구 폰에서 buddy-chat.example 을 눌러. 배포는 아직 하지 마.' },
          { on: 'fresh', t: '**다시 배포해서** 친구에게 새 화면을 보여 줘', why: '고칠 때마다 다시 옮겨야 가게 메뉴가 바뀌어.', tip: '**다시 배포하기**를 누르고 buddy-chat.example 을 열어.' },
          { on: 'alone', t: '**내 서버를 끄고** 공개 주소를 열어 봐', why: '내 컴퓨터를 꺼도 친구가 볼 수 있을까?', tip: '**서버 끄기**를 누르고 buddy-chat.example 을 열어.' }
        ],
        done: '배포한 사이트는 **다른 컴퓨터**에서 돌아가. 그래서 내 컴퓨터를 꺼도 열려 있어.'
      },
      {
        type: 'quiz',
        q: '인사말을 고쳤어. 내 화면(localhost)에는 새 인사말이 나오는데, 공개 주소에는 옛날 인사말이 나와. 왜 그럴까?',
        options: ['친구 폰이 오래돼서', '아직 다시 배포하지 않아서', '포트 번호가 틀려서'],
        answer: 1,
        explain: '집 부엌과 가게는 따로야. 고친 걸 **다시 배포**해야 바뀌어. 배포했는데도 그대로면 브라우저가 옛 화면을 기억하고 있을 수 있으니 **새로고침**해 봐.',
        hint: '메뉴를 바꾸고 가게로 옮겼던가?',
        back: 3
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '이 주소, 누가 볼 수 있을까?',
        body: '주소의 **앞부분**만 보면 돼.',
        buckets: [
          { id: 'me', label: '이 컴퓨터에서만' },
          { id: 'wifi', label: '같은 와이파이에서' },
          { id: 'all', label: '세상 누구나' }
        ],
        items: [
          { text: 'http://localhost:5173', bucket: 'me' },
          { text: 'http://127.0.0.1:3000', bucket: 'me' },
          { text: 'file:///C:/.../index.html', bucket: 'me' },
          { text: 'http://192.168.0.12:3000', bucket: 'wifi' },
          { text: 'https://buddy-chat.example', bucket: 'all' }
        ],
        done: '`192.168.` 은 집 공유기가 나눠 준 주소라 **같은 와이파이** 안에서만 통해. 서버 설정이나 방화벽 때문에 막힐 때도 있어.\n\n지금 이 학습 앱은 `file://` 이야. 서버 없이 파일을 바로 연 거라 더블클릭만으로 열리는 거지.'
      },
      {
        type: 'tiles',
        kicker: '진짜로 할 때',
        title: 'Claude에게 이렇게 말하면 돼',
        body: '명령어를 외울 필요 없어. 전부 눌러 봐.',
        tiles: [
          { emoji: '👀', name: '미리 보기', back: '"**켜서 보여 줘.**"\n\n데스크톱 앱은 앱 안의 **브라우저 창**에 바로 띄워 줘.' },
          { emoji: '🛑', name: '서버 끄기', back: '"**서버 꺼 줘.**"\n\n터미널에서 직접 켰다면 **Ctrl+C**. 맥도 똑같아.' },
          { emoji: '🧭', name: '배포 고르기', back: '"**이 앱은 어디에 배포하는 게 좋아? 비용이랑 같이 비교해 줘.**"' },
          { emoji: '🔎', name: '공개 전 점검', back: '"**배포하기 전에 비밀이 들어 있는지 확인해 줘. 아직 배포는 하지 마.**"' }
        ],
        after: '배포는 **세상에 공개하는 일**이야. Claude가 하겠다고 해도 어디에, 무엇을 올리는지 읽고 허락하자.'
      },
      {
        type: 'reveal',
        kicker: '어디에 올릴까',
        title: '가게 자리도 종류가 있어',
        body: '사이트를 올려 두는 곳을 [[hosting]]이라고 불러. 👇',
        front: '이 학습 앱과 버디챗은 같은 곳에 올려도 될까?',
        back: '**아니, 필요한 자리가 달라.**\n\n- **파일만 보여 주면 되는 사이트** (이 학습 앱): GitHub Pages 같은 곳이면 충분해\n- **계속 일하는 서버가 필요한 것** (버디챗 채팅 서버): Node.js를 켜 둘 수 있는 곳이 필요해\n- **아이폰 앱**: 사이트가 아니라서 **TestFlight**(시험판)나 App Store로 나눠 줘\n\n⚠️ GitHub Pages는 저장소가 비공개여도 **사이트는 누구나** 볼 수 있어. 무료 계정은 공개 저장소에서만 쓸 수 있고.'
      },
      {
        type: 'spot',
        kicker: '연습 · 개업 전 점검',
        title: '이대로 배포해도 될까?',
        body: '버디챗을 공개하기 직전이야. **막아야 할 줄을 전부 눌러 봐.** (연습용 가짜야)',
        file: '배포 전 목록',
        noun: '위험한 줄',
        icon: '🚨',
        lines: [
          { t: 'index.html: 버디챗 소개 화면', why: '보여 주려고 만든 파일이야. 괜찮아.' },
          { t: '.env: API_KEY=sk-연습용-가짜', bad: true, why: '**비밀 열쇠**야. 파일째 올리지 말고, 호스팅 사이트의 **환경 변수** 설정 칸에 직접 넣어.' },
          { t: 'style.css: 화면 색과 크기', why: '모양을 정하는 파일. 괜찮아.' },
          { t: '친구목록.csv: 실제 친구들 이름과 전화번호', bad: true, why: '**남의 개인정보**야. 시험할 때는 가짜 이름을 써.' },
          { t: '관리자 페이지: 비밀번호 없이 열림', bad: true, why: '주소만 알면 **누구나** 들어와. localhost에선 나뿐이라 티가 안 났던 거야.' },
          { t: 'README.md: 앱 소개 글', why: '비밀이 없다면 괜찮아.' }
        ],
        done: '셋 다 막았어! **한 번 공개된 비밀은 지워도 이미 복사됐을 수 있어.** 그럴 땐 열쇠부터 새로 바꾸기.'
      },
      {
        type: 'quiz',
        q: '회사 고객 명단으로 만든 표를 "링크로 보기 편하게" 배포하고 싶어졌어. 주소는 아무한테도 안 알려 줄 거야.',
        options: ['주소를 숨기면 괜찮다', '올리지 않는다. 회사 규칙부터 확인한다', '하루만 올렸다가 지운다'],
        answer: 1,
        explain: '배포한 주소는 **몰라도 찾아올 수 있어.** 숨긴 주소는 자물쇠가 아니야. 고객 정보는 애초에 개인 프로젝트에 넣지 말자.',
        hint: '가게 간판을 안 달아도 문은 열려 있어.',
        back: 1
      },
      {
        type: 'project',
        title: '버디챗, 부엌에서 가게까지',
        body: '집에 있는 맥에서 이어서 만드는 장면이야. 단계를 눌러 봐.',
        tree: ['buddy-chat/', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/server/index.js', 'buddy-chat/server/.env', 'buddy-chat/.gitignore'],
        steps: [
          { say: '🏠 맥에서 채팅 서버 켜기. `localhost:3000` 이 뜨면 성공.', cmd: 'cd server\nnpm run dev', focus: ['buddy-chat/server/index.js'] },
          { say: '📱 맥 안의 **가짜 아이폰(시뮬레이터)** 은 맥의 인터넷을 같이 써. 그래서 `localhost:3000` 으로 통해.', focus: ['buddy-chat/ios/'] },
          { say: '📲 **진짜 아이폰**에선 안 통해. 폰의 localhost는 폰 자신이니까! 같은 와이파이에서 **맥의 주소**로 바꿔야 해.', cmd: '진짜 아이폰에서 맥의 서버에 연결하고 싶어. 바꿔야 할 곳을 알려 줘.', focus: ['buddy-chat/ios/'] },
          { say: '🔐 공개 전 점검. `.env` 가 안 올라가는지 확인하기.', cmd: '배포하기 전에 비밀이 들어 있는지 확인해 줘. 아직 배포는 하지 마.', focus: ['buddy-chat/server/.env', 'buddy-chat/.gitignore'] },
          { say: '🏪 서버는 호스팅에 배포하고, 앱이 바라보는 주소를 **공개 주소**로 바꾸기.', focus: ['buddy-chat/server/', 'buddy-chat/ios/'] },
          { say: '🎉 앱은 **TestFlight** 로 친구에게. 이제 맥을 꺼도 채팅이 돼!', focus: ['buddy-chat/'] }
        ],
        done: '"내 컴퓨터에선 되는데?" 싶으면 앱이 아직 **localhost** 를 보고 있는지부터 확인하기.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: 'localhost는 무슨 뜻일까?', options: ['우리 동네 서버', '지금 이 기기 자신', 'Claude의 컴퓨터'], answer: 1, explain: '그래서 기기마다 가리키는 곳이 달라.' },
          { q: 'localhost:3000 을 열었더니 "연결할 수 없음" 이 나와. 제일 먼저 볼 것은?', options: ['서버가 켜져 있는지', '컴퓨터를 새로 살지', '친구에게 물어볼지'], answer: 0, explain: '대부분 서버가 꺼져 있거나 포트 번호가 달라. 터미널에 뜬 주소를 확인해.' },
          { q: ':3000 같은 숫자는?', options: ['방문자 수', '포트, 몇 번 문인지', '비밀번호'], answer: 1, explain: '한 컴퓨터에 문이 여러 개라 번호로 구분해.' },
          { q: '배포한 사이트를 고치려면?', options: ['내 컴퓨터 파일만 고치면 끝', '고치고 다시 배포한다', '친구에게 새 폰을 사 준다'], answer: 1, explain: '가게로 다시 옮겨야 손님에게 보여.' },
          { q: 'API 키는 배포할 때 어떻게 할까?', options: ['코드에 적어서 같이 올린다', '호스팅의 환경 변수 설정에 넣는다', 'README에 적어 둔다'], answer: 1, explain: '코드와 비밀은 따로! .env 는 올리지 않아.' }
        ]
      }
    ]
  };
})();
