/* =========================================================
   레슨: P3 OneDrive 함정
   출처 (2026-12-22 확인):
   - git-scm.com gitfaq "syncing across computers": git 저장소를 클라우드 동기화 서비스로 맞추지 말 것(기록 손상, 빠진 파일 등)
   - support.microsoft.com "OneDrive로 폴더 백업": 바탕 화면·문서·사진 폴더 백업, 설정 > 동기화 및 백업 > 백업 관리에서 끄기,
     이미 백업된 파일은 OneDrive 폴더에 남으므로 직접 옮겨야 함
   - support.microsoft.com "파일 요청 시": 온라인 전용 파일은 인터넷이 없으면 못 엶
   - support.apple.com/ko-kr/109344: iCloud Drive "데스크탑 및 문서 폴더", 켜는 자리, 한 기기에서 지우면 모든 기기에서 지워짐
   - support.apple.com/126628: 끄면 파일은 iCloud Drive에 남고 빈 폴더가 새로 생김
   연습용으로 만든 것: 비교 연습(js/widgets/synclab.js)의 파일 개수와 문구. 충돌 때 사본이 생기는 모양은 상황마다 다름
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p3-onedrive'] = {
    id: 'p3-onedrive',
    part: 'p3',
    title: 'OneDrive 함정',
    subtitle: '코드는 자동 동기화 폴더 밖에',
    badge: { id: 'b-onedrive', emoji: '☂️', name: '함정 탐지기' },
    next: 'p3-claudemd',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '바탕화면이 진짜 바탕화면이 아니라고?',
        body: '바탕화면에 `buddy-chat` 폴더를 만들었어. 그런데 주소를 보니 이상해. 👇\n\n`C:\\Users\\me\\OneDrive\\바탕 화면\\buddy-chat`',
        front: '왜 중간에 OneDrive가 있을까?',
        back: '**윈도우가 바탕화면을 OneDrive 안으로 옮겨 놓은 거야.**\n\nOneDrive 백업을 켜면 **바탕 화면, 문서, 사진** 폴더가 [[cloudsync]] 폴더로 바뀌어. 문서나 사진에는 아주 좋은 기능이야.\n\n그런데 **코드에는 안 맞아.** git 공식 문서도 저장소를 이런 폴더에 두지 말라고 해. 기록이 깨질 수 있거든.\n\n🍎 맥에도 똑같은 기능이 있어. 이름은 **iCloud Drive**.'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 퍼즐 비유',
        title: '너무 부지런한 도우미',
        body: '책상에서 퍼즐을 맞추고 있어. ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          me: { e: '🧑', x: 14, y: 76, label: '나', size: 0.85 },
          pz: { e: '🧩', x: 14, y: 30, label: '맞추는 중인 퍼즐', size: 0.9 },
          bot: { e: '🤖', x: 50, y: 76, label: '복사 도우미', size: 0.85 },
          far: { e: '🏠', x: 84, y: 30, label: '다른 집 책상', size: 0.9 }
        },
        frames: [
          { cap: '도우미가 내 책상을 **그대로 복사**해서 다른 집에도 놓아 준대. 편하겠지?', set: { bot: { say: '맡겨 줘!', a: 'pop' } } },
          { cap: '편지나 사진은 문제없어. **한 장씩** 복사하면 되니까.', set: { bot: { x: 64, say: '사진 완료' }, far: { a: 'pulse' } } },
          { cap: '그런데 퍼즐은 **맞추는 도중에** 복사해 가 버려!', set: { bot: { x: 50, say: '이것도 복사!' }, far: {}, pz: { a: 'shake' }, me: { say: '아직인데?' } } },
          { cap: '다른 집에는 **반쪽짜리 퍼즐**이 놓였어. 이제 아무도 못 맞춰.', set: { bot: {}, me: {}, pz: {}, far: { say: '조각이 없어', a: 'shake' } } },
          { cap: '그래서 퍼즐은 도우미가 **안 보는 책상**에 두고, 다 맞춘 다음 **내가 직접** 보내.', set: { bot: { o: 0.3 }, me: { say: '다 됐다, 보내기!', a: 'hop' }, far: { say: '완벽해' } } }
        ],
        map: [
          ['🤖 복사 도우미', 'OneDrive, iCloud Drive'],
          ['사진, 편지', '문서와 사진 (잘 맞아)'],
          ['🧩 맞추는 중인 퍼즐', 'git 기록과 코드 폴더'],
          ['다 맞추고 직접 보내기', 'git commit 하고 git push']
        ],
        done: '도우미가 나쁜 게 아니야. **퍼즐을 맡기면 안 되는 것**뿐이야.'
      },
      {
        type: 'synclab',
        kicker: '실습 · 나란히 비교',
        title: '같은 버디챗, 다른 자리',
        body: '버디챗을 **OneDrive 안**과 **밖**에 하나씩 뒀어. 버튼을 전부 눌러서 무슨 일이 생기는지 비교해 봐. (숫자는 연습용이야)',
        events: [
          { b: '부품 설치하기', count: 8214, inn: '`npm install` 로 받은 작은 파일을 **하나하나 다 올려.** 컴퓨터가 느려져.', out: '설치 끝. 바로 다음 일을 해.', why: '`node_modules` 는 언제든 다시 받을 수 있어서 **올릴 필요가 없는** 폴더야.' },
          { b: 'commit 하는 순간', inn: 'git이 기록을 쓰는 **도중에** 일부만 올라가. 다른 컴퓨터에서 **기록이 깨질 수** 있어.', out: 'git이 기록을 다 쓰고 조용히 끝나.', why: '동기화 프로그램은 파일을 **하나씩** 옮겨. 여러 파일이 한 묶음이라는 걸 몰라.' },
          { b: '지하철에서 열기', inn: '공간을 아끼려고 **온라인 전용**으로 바뀐 파일이 있어. 인터넷이 없으니 안 열려.', out: '전부 내 컴퓨터에 있어서 그냥 열려.', why: '탐색기에서 파일 옆에 **구름 표시**가 있으면 내용은 아직 인터넷에만 있는 거야.' },
          { b: '두 컴퓨터에서 고치기', inn: '회사 PC와 집에서 같은 파일을 고쳤더니 **사본이 하나 더** 생겼어. 어느 게 진짜지?', out: '`git pull` 할 때 "여기가 서로 달라" 라고 **알려 줘.** 보고 고르면 돼.', why: '두 컴퓨터를 맞추는 일은 **git과 GitHub**이 훨씬 잘해.' }
        ],
        done: '네 가지 다 봤어! 코드는 밖에, 컴퓨터끼리 맞추기는 GitHub으로.'
      },
      {
        type: 'quiz',
        q: 'OneDrive가 자동으로 백업해 주니까 GitHub에는 안 올려도 될까?',
        options: ['된다. 둘 다 백업이니까', '안 된다. 코드 백업은 commit하고 push', '백업은 필요 없다'],
        answer: 1,
        explain: 'OneDrive는 **지금 모습을 맞추는** 도구야. 잘못 지우면 지운 것까지 맞춰 버려. git은 **세이브 포인트마다** 기록이 남아서 원하는 때로 돌아갈 수 있어.',
        hint: '퍼즐을 다 맞춘 다음 누가 보내야 했지?',
        back: 2
      },
      {
        type: 'pathcheck',
        kicker: '실습 · 주소 감별사',
        title: '이 주소, 여기에 코드를 둬도 될까?',
        body: '폴더 주소만 봐도 함정을 알아챌 수 있어. 골라 봐.',
        rounds: [
          { p: 'C:\\Users\\me\\OneDrive\\바탕 화면\\buddy-chat', a: 'bad', hint: '`me` 바로 다음 칸을 봐.', why: '가운데 **OneDrive** 가 있으면 동기화 폴더야. 바탕화면처럼 보여도 속으면 안 돼.' },
          { p: 'C:\\Users\\me\\projects\\buddy-chat', a: 'ok', hint: '클라우드 이름이 있어?', why: '사용자 폴더 바로 아래의 **projects**. 가장 추천하는 자리야.' },
          { p: 'C:\\Users\\me\\Documents\\buddy-chat', a: 'ok', hint: '문서 폴더라고 다 위험한 건 아니야. 주소에 뭐가 없지?', why: '문서 폴더지만 주소에 OneDrive가 **없어.** 지금은 괜찮아. 나중에 OneDrive 백업을 켜면 바뀔 수 있으니 그때만 조심해.' },
          { p: 'C:\\Users\\me\\OneDrive - 우리회사\\buddy-chat', a: 'bad', hint: 'OneDrive 뒤에 뭐가 붙었지?', why: '**회사 계정**의 OneDrive야. 동기화 문제에다 내 개인 앱이 회사 저장소에 올라가는 문제까지 있어.' },
          { p: '/Users/me/Documents/buddy-chat', a: 'ask', hint: '이건 맥 주소야. 맥은 iCloud가 켜져 있어도 주소가 똑같아.', why: '맥의 문서와 데스크탑은 **iCloud가 켜져 있어도 주소가 그대로**라서 설정을 봐야 해. 다음 카드에 나와.' }
        ],
        how: '**윈도우**: 탐색기에서 폴더를 오른쪽 클릭하고 **경로로 복사.** **맥**: 터미널에서 그 폴더로 간 다음 `pwd`.'
      },
      {
        type: 'tiles',
        kicker: '내 컴퓨터 확인하기',
        title: '켜져 있는지 보고, 정하기',
        body: '윈도우와 맥에서 보는 자리야. 전부 눌러 봐.',
        tiles: [
          { emoji: '🪟', name: '윈도우에서 보기', back: '작업 표시줄 오른쪽 **구름 아이콘**, 톱니바퀴, **설정**.\n\n**동기화 및 백업**의 **백업 관리**에서 켜진 폴더를 볼 수 있어.' },
          { emoji: '🍎', name: '맥에서 보기', back: '**시스템 설정**, 내 이름, **iCloud**, **iCloud Drive**.\n\n**데스크탑 및 문서 폴더**가 켜져 있는지 봐.' },
          { emoji: '👍', name: '꼭 꺼야 할까?', back: '**아니!** 문서와 사진 백업은 그대로 둬도 돼.\n\n**프로젝트 폴더만** 밖으로 빼면 충분해.' },
          { emoji: '⚠️', name: '끄기 전에', back: '끄면 파일이 **OneDrive나 iCloud 쪽에 남아서** 바탕화면이 빈 것처럼 보일 수 있어.\n\n사라진 게 아니니까 놀라지 마.' }
        ],
        after: '메뉴 이름은 버전에 따라 조금 다를 수 있어. **회사 컴퓨터**라면 설정을 바꾸기 전에 회사에 먼저 물어봐.'
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '어디에 두는 게 맞을까?',
        body: '셋 다 쓸모가 있어. 어울리는 자리를 골라 봐.',
        buckets: [
          { id: 'cloud', label: 'OneDrive, iCloud' },
          { id: 'local', label: '내 컴퓨터 projects' },
          { id: 'hub', label: 'GitHub (push)' }
        ],
        items: [
          { text: '가족 여행 사진', bucket: 'cloud' },
          { text: '이사 체크리스트 문서', bucket: 'cloud' },
          { text: '지금 만들고 있는 버디챗 폴더', bucket: 'local' },
          { text: '비밀이 든 .env 파일', bucket: 'local' },
          { text: '버디챗 코드의 백업', bucket: 'hub' },
          { text: '집 맥에서 이어서 할 코드', bucket: 'hub' }
        ],
        done: '**만드는 곳**은 내 컴퓨터, **백업과 이어 하기**는 GitHub. `.env` 는 둘 중 어디에도 올리지 않아.'
      },
      {
        type: 'reveal',
        kicker: '이미 안에 있다면',
        title: '안전하게 이사하기',
        body: '벌써 OneDrive 안에 프로젝트를 만들었어도 괜찮아. 👇',
        front: '그냥 끌어다 옮기면 될까?',
        back: '**GitHub에서 새로 받는 게 제일 안전해.**\n\n1. 옛 자리에서 **commit**하고 **push**\n2. 새 자리(`projects`)에서 **git clone**\n3. `.env` 는 GitHub에 없으니 **손으로 복사**\n4. 부품은 `npm install` 로 다시 받기\n5. 새 자리에서 **잘 켜지는지 확인**\n6. 며칠 써 보고 문제없으면 옛 폴더 정리\n\nGitHub에 안 올린 폴더라면, 구름 표시가 있는 파일부터 **항상 이 장치에 유지**로 내려받은 다음 **복사**해. 확인하기 전에는 옛 폴더를 지우지 말고!'
      },
      {
        type: 'quiz',
        q: '컴퓨터 용량이 모자라서 OneDrive 웹사이트에 들어가 옛날 폴더를 지웠어. 내 컴퓨터에서는 어떻게 될까?',
        options: ['내 컴퓨터에는 그대로 남는다', '내 컴퓨터에서도 지워진다', '컴퓨터가 꺼진다'],
        answer: 1,
        explain: '동기화는 **양쪽을 똑같이** 맞추는 거라서 지우는 것도 따라가. 실수했다면 바로 OneDrive의 **휴지통**을 열어 봐. 일정 기간은 되살릴 수 있어.',
        hint: '복사 도우미는 내 책상을 "그대로" 따라 해.',
        back: 1
      },
      {
        type: 'project',
        title: '버디챗, 안전한 자리로 이사',
        body: '버디챗을 바탕화면에 만들었는데 알고 보니 OneDrive였어. 단계를 눌러 봐.',
        tree: ['OneDrive/바탕 화면/buddy-chat/', 'OneDrive/바탕 화면/buddy-chat/server/.env', 'projects/'],
        steps: [
          { say: '🔎 먼저 Claude에게 물어보기.', cmd: '이 프로젝트가 OneDrive나 iCloud 동기화 폴더 안에 있는지 확인해 줘. 아직 아무것도 옮기지 마.', focus: ['OneDrive/바탕 화면/buddy-chat/'] },
          { say: '💾 옛 자리에서 세이브하고 올리기.', cmd: 'git add -A\ngit commit -m "이사 전 세이브"\ngit push', focus: ['OneDrive/바탕 화면/buddy-chat/'] },
          { say: '📁 새 자리에서 받기. 주소는 GitHub 저장소 페이지에서 복사해.', cmd: 'cd ~/projects\ngit clone 저장소주소', add: ['projects/buddy-chat/'], focus: ['projects/buddy-chat/'] },
          { say: '🔐 `.env` 는 GitHub에 없어. **손으로 복사**해 오기.', add: ['projects/buddy-chat/server/.env'], focus: ['projects/buddy-chat/server/.env'] },
          { say: '✅ 부품을 다시 받고 켜 보기. 잘 되면 이제부터 **새 폴더만** Claude로 열기.', cmd: 'cd buddy-chat/server\nnpm install\nnpm run dev', focus: ['projects/buddy-chat/'] }
        ],
        done: '윈도우는 `projects`, 맥도 `projects`. 둘을 이어 주는 건 GitHub 하나면 돼.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '코드 폴더를 두기에 가장 좋은 자리는?', options: ['OneDrive 안의 바탕 화면', 'C:\\Users\\me\\projects', '회사 OneDrive'], answer: 1, explain: '자동 동기화 폴더 밖, 짧고 쉬운 주소.' },
          { q: 'git 저장소를 OneDrive에 두면 안 되는 가장 큰 이유는?', options: ['색이 바뀌어서', '기록이 깨질 수 있어서', '요금이 비싸서'], answer: 1, explain: '기록을 쓰는 도중에 일부만 복사될 수 있어. git 공식 문서의 경고야.' },
          { q: '윈도우와 맥에서 같은 코드를 이어서 하려면?', options: ['OneDrive에 넣는다', 'GitHub에 push하고 pull한다', '메일로 보낸다'], answer: 1, explain: '다 맞춘 퍼즐을 내가 직접 보내는 방법!' },
          { q: 'OneDrive 백업은 무조건 꺼야 할까?', options: ['무조건 꺼야 한다', '아니다. 프로젝트 폴더만 밖에 두면 된다', '윈도우를 다시 깔아야 한다'], answer: 1, explain: '문서와 사진에는 좋은 기능이야.' },
          { q: '맥에서 문서 폴더가 iCloud에 올라가는지 어떻게 알까?', options: ['주소만 보면 안다', '시스템 설정의 iCloud를 본다', '알 수 없다'], answer: 1, explain: '맥은 켜져 있어도 주소가 똑같아서 설정을 봐야 해.' }
        ]
      }
    ]
  };
})();
