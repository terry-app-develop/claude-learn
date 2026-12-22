/* =========================================================
   레슨: P4 에러 메시지 읽기
   출처 (2026-12-22 확인):
   - 에러 문구: 이 PC에서 일부러 내 본 진짜 출력 (node 26.13.1, npm, git, Windows PowerShell 5.1). 경로와 node:internal 줄 수는 줄였다
   - code.claude.com/docs/en/common-workflows "Fix bugs efficiently": 에러를 Claude에게 보여 주기, 다시 나게 하는 명령과 순서, 매번인지 가끔인지 말하기
   - code.claude.com/docs/en/best-practices: 파일 이름·증상·"고쳐진 상태"를 말해 주기, 에러 화면 사진 붙여넣기,
     cat error.log | claude -p "..."
   연습용으로 단순하게 만든 것: 가짜 Claude의 대답, 에러 진단표
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p4-errors'] = {
    id: 'p4-errors',
    part: 'p4',
    title: '에러 메시지 읽기',
    subtitle: '빨간 글씨는 어디가 아픈지 적힌 쪽지',
    badge: { id: 'b-errors', emoji: '🩺', name: '에러 의사' },
    next: 'p4-asking',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '빨간 글씨가 쏟아졌다',
        body: '영어로 스무 줄. 일단 창부터 닫고 싶지? 👇',
        front: '내가 컴퓨터를 망가뜨린 걸까?',
        back: '대부분은 아니야. 에러는 혼내는 말이 아니라 **"여기서 막혔어요"** 라는 쪽지야.\n\n쪽지에는 보통 세 가지가 적혀 있어.\n\n1. **무슨 일**인지\n2. **어느 파일, 몇 번째 줄**인지\n3. 어떤 순서로 거기까지 갔는지\n\n초보는 **1번과 2번만** 찾으면 돼. 나머지는 Claude가 읽어 줘.'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 병원 비유',
        title: '의사에게 뭐라고 말할까?',
        body: '배가 아파서 병원에 갔어. ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          me: { e: '🤒', x: 14, y: 76, label: '나', size: 0.9 },
          doc: { e: '🧑‍⚕️', x: 84, y: 76, label: '의사', size: 0.9 },
          note: { e: '📝', x: 48, y: 76, label: '증상 쪽지', size: 0.75, o: 0 },
          pill: { e: '💊', x: 34, y: 30, label: '진통제', size: 0.75, o: 0 },
          cure: { e: '🩹', x: 64, y: 30, label: '제대로 치료', size: 0.75, o: 0 }
        },
        frames: [
          { cap: '"아파요." 이 말만으로는 의사도 **아무것도 몰라.**', set: { me: { say: '아파요', a: 'shake' }, doc: {} } },
          { cap: '그래서 되물어. 시간이 **두 배**로 걸려.', set: { me: {}, doc: { say: '어디가요?', a: 'pop' } } },
          { cap: '이번엔 **어디가, 언제부터** 아픈지 적은 쪽지를 내밀었어.', set: { doc: {}, note: { o: 1, a: 'pop' }, me: { say: '여기요' } } },
          { cap: '진통제만 먹으면 **안 아픈 척**할 뿐이야. 원인은 그대로.', set: { me: {}, note: { o: 0.4 }, pill: { o: 1, a: 'shake' } } },
          { cap: '원인을 찾아 치료하고, **정말 나았는지** 확인하면 끝!', set: { pill: { o: 0.3 }, cure: { o: 1, a: 'pop' }, doc: { say: '찾았어요' }, me: { a: 'hop' } } }
        ],
        map: [
          ['🤒 "아파요"', '"안 돼, 고쳐 줘"'],
          ['📝 증상 쪽지', '에러 글을 그대로 붙여넣기'],
          ['💊 진통제', '에러를 안 보이게 숨기기'],
          ['🩹 제대로 치료', '원인을 고치고 다시 실행해 보기']
        ],
        done: '에러 글은 **증상 쪽지**야. 버리지 말고 의사에게 건네줘.'
      },
      {
        type: 'match',
        kicker: '쪽지 읽는 법',
        title: '에러 한 덩어리를 뜯어보자',
        body: '버디챗 서버가 낸 에러 조각들이야. 각각 무슨 뜻일까?',
        labels: ['에러 조각', '알려 주는 것'],
        pairs: [
          { a: 'ReferenceError', b: '에러의 종류', why: '모르는 이름을 불렀다는 뜻. 종류만 알아도 반은 온 거야.' },
          { a: 'mesage is not defined', b: '무슨 일인지', why: '"mesage 라는 걸 만든 적이 없는데요?" 라는 말이야.' },
          { a: 'index.js:7:15', b: '파일, 줄, 칸', why: 'index.js 의 **7번째 줄, 15번째 글자**.' },
          { a: 'at start (…)', b: '거기까지 간 길', why: '이런 `at` 줄이 여러 개 이어져. 처음엔 넘겨도 괜찮아.' }
        ],
        done: '**종류, 설명, 위치.** 이 세 조각만 찾으면 돼.'
      },
      {
        type: 'spot',
        kicker: '연습 · 중요한 줄 찾기',
        title: '아홉 줄 중에 세 줄만 보면 돼',
        body: '진짜 에러야. **꼭 봐야 할 줄 세 개**를 눌러 봐. 내 파일 이름이 있는지 살피는 게 요령!',
        file: 'npm run dev 를 친 뒤',
        noun: '꼭 볼 줄',
        icon: '📍',
        good: true,
        lines: [
          { t: 'buddy-chat/server/index.js:7', bad: true, why: '**내 파일** 이름과 줄 번호! index.js 의 7번째 줄이야.' },
          { t: '  console.log(mesage)', bad: true, why: '문제가 된 줄을 그대로 보여 줘. 글자를 잘 봐, s가 하나 빠졌지?' },
          { t: '              ^', why: '바로 위 줄에서 **어느 글자**인지 가리키는 화살표야. 위 줄을 볼 때 같이 보면 돼.' },
          { t: '', why: '빈 줄이야.' },
          { t: 'ReferenceError: mesage is not defined', bad: true, why: '**종류: 설명.** 가장 중요한 한 줄! 검색할 때도 이 줄을 써.' },
          { t: '    at start (buddy-chat/server/index.js:7:15)', why: '위치가 한 번 더 나와. 첫 줄에서 이미 봤으니 넘어가도 돼.' },
          { t: '    at Module._compile (node:internal/modules/cjs/loader)', why: '`node:internal` 은 Node 안쪽 코드야. **내가 고칠 곳이 아니야.**' },
          { t: '    at Module.load (node:internal/modules/cjs/loader)', why: '여기도 Node 안쪽. 넘어가자.' },
          { t: 'Node.js v22.12.0', why: 'Node 버전이야. 원인을 찾을 땐 보통 안 봐도 돼.' }
        ],
        done: '스무 줄이 나와도 **내 파일 이름**과 **Error 가 든 줄**부터 찾으면 돼.'
      },
      {
        type: 'match',
        kicker: '자주 만나는 다섯 가지',
        title: '에러 번역기',
        body: '초보가 제일 많이 만나는 것들이야. 쉬운 말과 짝지어 봐.',
        labels: ['화면에 나온 말', '쉬운 말'],
        pairs: [
          { a: 'command not found', b: '그런 명령을 몰라요', why: '오타이거나 아직 설치를 안 한 거야. 윈도우에서는 `is not recognized` 또는 "인식되지 않습니다" 로 나와.' },
          { a: 'ENOENT', b: '그 파일이나 폴더가 없어요', why: '`no such file or directory`. 십중팔구 **다른 폴더**에 서 있는 거야.' },
          { a: "Cannot find module 'express'", b: '필요한 부품이 없어요', why: '`npm install` 을 안 했을 때 나와.' },
          { a: 'EADDRINUSE', b: '그 자리는 이미 쓰는 중이에요', why: '서버를 두 번 켠 거야. 먼저 켠 창에서 **Ctrl+C** 로 끄자.' },
          { a: 'SyntaxError', b: '문법이 안 맞아요', why: '괄호나 따옴표를 안 닫았을 때 자주 나와.' }
        ],
        done: '외울 필요 없어. 기억 안 나면 Claude에게 **"이 에러 쉬운 말로 설명해 줘"**.'
      },
      {
        type: 'terminal',
        kicker: '실습 · 가짜 터미널',
        title: '고장 난 버디챗 서버 고치기',
        body: '이 서버에는 **고장이 세 개** 숨어 있어. 켜 보고, 에러를 읽고, 고치기를 되풀이해 봐. 옆의 **진단표**가 에러를 쉬운 말로 풀어 줘. 여기선 마음껏 에러를 내도 돼!',
        claude: true,
        errDemo: true,
        start: 'projects/buddy-chat',
        pkg: { win: { installed: ['node', 'git'] }, mac: { brew: true, installed: ['node', 'git'] } },
        seed: [
          { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
          { p: 'projects/buddy-chat/ios/LoginView.swift', c: '// 로그인 화면' },
          { p: 'projects/buddy-chat/server/package.json', c: '{\n  "name": "buddy-chat-server",\n  "version": "1.0.0",\n  "scripts": {\n    "dev": "node index.js"\n  },\n  "dependencies": {\n    "express": "^5.0.0"\n  }\n}' },
          { p: 'projects/buddy-chat/server/index.js', c: "const express = require('express')\nconst app = express()\n\nconst message = '버디챗 서버가 켜졌어'\n\nfunction start() {\n  console.log(mesage)\n}\n\napp.listen(3000)\nstart()" }
        ],
        missions: ['er-fail', 'er-folder', 'er-install', 'er-typo', 'er-line', 'er-ask', 'er-ok']
      },
      {
        type: 'quiz',
        q: '실행했더니 에러가 열 개나 쏟아졌어. 어디부터 볼까?',
        options: ['맨 마지막 에러', '맨 처음 나온 에러', '제일 긴 에러'],
        answer: 1,
        explain: '첫 단추가 어긋나면 나머지도 줄줄이 어긋나. **첫 에러 하나를 고치고 다시 실행**하면 여러 개가 같이 사라질 때가 많아.',
        hint: '도미노가 쓰러졌을 때 어느 것부터 봐야 할까?',
        back: 3
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: 'Claude가 바로 알아들을 말은?',
        body: '의사에게 말하듯 골라 봐.',
        buckets: [
          { id: 'good', label: '바로 찾을 수 있어' },
          { id: 'ask', label: '되물을 수밖에 없어' }
        ],
        items: [
          { text: '"안 돼. 고쳐 줘"', bucket: 'ask' },
          { text: '"npm run dev 를 쳤더니 이게 나왔어" + 에러 글', bucket: 'good' },
          { text: '"어제는 됐는데 이상해"', bucket: 'ask' },
          { text: '"로그인 버튼을 누를 때마다 이 화면이 떠" + 화면 사진', bucket: 'good' },
          { text: '"뭔가 빨간 글씨가 나왔어"', bucket: 'ask' },
          { text: '"친구를 두 명 추가하면 가끔 이 에러가 나" + 에러 글', bucket: 'good' }
        ],
        done: '공식: **뭘 했더니 + 에러 글 + 매번인지 가끔인지.** 화면 사진을 붙여도 돼.'
      },
      {
        type: 'reveal',
        kicker: '꼭 알아 둘 것',
        title: '에러 글을 붙이기 전에 한 번만',
        body: '붙여넣기가 제일 좋다고 했지. 그런데 딱 하나만 확인하자. 👇',
        front: '에러 글 안에 뭐가 섞여 있을 수 있을까?',
        back: '**API 키, 비밀번호, 이메일** 같은 것!\n\n- 비밀 값이 보이면 그 부분만 `***` 로 바꾸고 붙이기\n- 인터넷 게시판에 올릴 땐 더 꼼꼼히\n\n그리고 Claude에게 **"에러 안 나오게 해 줘"** 라고는 하지 말자. 에러를 숨기는 쪽으로 고칠 수도 있거든.\n\n대신 이렇게 말해 줘.\n\n> 원인을 찾아서 고치고, 다시 실행해서 확인까지 해 줘'
      },
      {
        type: 'project',
        title: '버디챗에서 메시지가 안 간다',
        body: '친구에게 보낸 메시지가 도착을 안 해. 에러 읽는 순서대로 가 보자.',
        tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/server/index.js'],
        steps: [
          { say: '🔁 **다시 나게** 해 보기. 매번 그런지, 가끔 그런지.', focus: ['buddy-chat/ios/'] },
          { say: '👀 서버를 켜 둔 창에서 **Error 가 든 줄**과 **내 파일 이름** 찾기.', focus: ['buddy-chat/server/index.js'] },
          { say: '🔒 비밀 값이 없는지 보고 복사해서 Claude에게 붙이기.', cmd: '메시지를 보내면 매번 이 에러가 나. 원인을 찾아서 고쳐 줘: (에러 글)', focus: ['buddy-chat/server/index.js'] },
          { say: '✅ 고쳤다고 하면 **똑같이 다시 해 보기.** 말만 믿지 않기!', cmd: 'npm run dev', focus: ['buddy-chat/server/'] },
          { say: '💾 정말 고쳐졌으면 바로 세이브.', cmd: 'git commit -m "메시지 안 가던 문제 고침"', focus: ['buddy-chat/'] }
        ],
        done: '**다시 나게 하기, 읽기, 붙이기, 확인, 세이브.** 어떤 에러든 이 순서야.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '`index.js:7:15` 는 무슨 뜻일까?', options: ['7월 15일에 생긴 에러', 'index.js 의 7번째 줄, 15번째 글자', '에러가 7개, 경고가 15개'], answer: 1, explain: '파일, 줄, 칸 순서야.' },
          { q: "`Cannot find module 'express'` 가 나왔어. 제일 먼저 해 볼 것은?", options: ['컴퓨터 다시 켜기', '`npm install`', 'index.js 지우기'], answer: 1, explain: '부품이 안 깔렸다는 뜻이니까 목록대로 채우면 돼.' },
          { q: '`ENOENT` 와 `package.json` 이 같이 보여. 무엇을 의심할까?', options: ['다른 폴더에 서 있다', '인터넷이 끊겼다', '비밀번호가 틀렸다'], answer: 0, explain: '그 파일이 여기 없다는 뜻. `ls` 로 확인하고 `cd` 로 옮기자.' },
          { q: 'Claude에게 가장 좋은 부탁은?', options: ['에러 좀 안 보이게 해 줘', '안 돼, 고쳐 줘', '이 명령을 쳤더니 이 에러가 나와. 원인을 고쳐 줘 (에러 글 붙임)'], answer: 2, explain: '뭘 했는지와 에러 글. 두 개면 충분해.' },
          { q: 'Claude가 "고쳤어요" 라고 했어. 다음은?', options: ['바로 끝', '아까와 똑같이 다시 실행해 본다', '에러 글을 지운다'], answer: 1, explain: '같은 방법으로 다시 해 봐야 정말 고쳐졌는지 알 수 있어.' }
        ]
      }
    ]
  };
})();
