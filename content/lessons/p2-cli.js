/* =========================================================
   레슨: P2 CLI 활용
   출처 (2026-12-22 대조):
   - code.claude.com/docs/en/cli-reference: -n/--name(이름, --resume 이름 으로 이어 가기), -r, -c(이 폴더의 최근 대화, -p 대화는 제외),
     --model(이번 대화만: haiku · sonnet · opus · fable), --effort, --permission-mode, -p(답하고 끝)
   - code.claude.com/docs/en/headless: cat 파일 | claude -p "질문" > 결과, 넘기는 글은 10MB까지,
     Manual 모드의 -p 에서는 허락이 필요한 일이 거절됨, 읽기 전용 명령은 그대로 실행,
     -p 는 처음 보는 폴더에서도 신뢰 확인 없이 그 폴더의 훅을 실행 → 남의 폴더에서 조심
   - code.claude.com/docs/en/desktop#cli-flag-equivalents: 데스크톱에서 같은 버튼, --print 는 데스크톱에 없음
   - code.claude.com/docs/en/model-config: haiku = 빠르고 가벼움, sonnet = 가벼운 일, opus = 대부분의 코딩, fable = 가장 어렵고 긴 일
   직접 확인 (이 PC, claude 2.1.334): 옵션 에러 문구, 윈도우 PowerShell 5.1 에서 | 로 넘긴 한글이 ? 로 바뀜 ($OutputEncoding = us-ascii),
     > 로 저장한 한글이 깨짐 (코드 페이지 949) → [Console]::OutputEncoding 을 UTF8 로 바꾸면 정상
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  window.LESSONS['p2-cli'] = {
    id: 'p2-cli',
    part: 'p2',
    title: 'CLI 활용',
    subtitle: 'claude 뒤에 한마디 붙여서 원하는 대로 켜기',
    badge: { id: 'b-cli', emoji: '🍜', name: '주문의 달인' },
    next: 'p2-mcp',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '주문은 같은데 방식만 다르게',
        body: '`claude` 만 쳐도 켜져. 그런데 뒤에 말을 붙이면 **켜지는 모습**이 달라져. 👇',
        front: 'claude --model haiku -n 로그인',
        back: '이 한 줄을 뜯어보면:\n\n- `claude`: 켤 프로그램\n- `--model haiku`: 가벼운 모델로\n- `-n 로그인`: "로그인"이라는 이름표를 달고\n\n이렇게 `-` 로 시작하는 말이 [[flag]]이야. **순서는 상관없고, 여러 개를 같이** 붙일 수 있어.\n\n`-n` 은 짧은 이름, `--name` 은 긴 이름. 뜻은 같아. 짧으면 `-` 하나, 길면 `--` 두 개.'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 국밥집 비유',
        title: '"국밥 하나요" 뒤에 붙는 말',
        body: '국밥집에서 주문해 보자. ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          me: { e: '🧑', x: 11, y: 74, label: '나', size: 0.85 },
          chef: { e: '👨‍🍳', x: 50, y: 74, label: '주방', size: 0.95 },
          bowl: { e: '🍜', x: 30, y: 74, label: '', size: 0.7, o: 0 },
          tag: { e: '🏷️', x: 30, y: 32, label: '이름표', size: 0.7, o: 0 },
          bag: { e: '🛍️', x: 88, y: 74, label: '포장 창구', size: 0.85, o: 0 },
          belt: { e: '🥬', x: 72, y: 40, label: '재료', size: 0.75, o: 0 }
        },
        frames: [
          { cap: '"국밥 하나요." 기본 주문이야. `claude` 만 친 것과 같아.', set: { me: { say: '국밥 하나요' }, bowl: { o: 1, a: 'pop' } } },
          { cap: '"**곱빼기, 덜 맵게요.**" 메뉴는 같고 방식만 바뀌어. 이게 옵션!', set: { me: { say: '덜 맵게요' }, bowl: { a: 'bounce', label: '덜 맵게' } } },
          { cap: '그릇에 **이름표**를 붙이면, 나중에 내 걸 바로 찾아.', set: { tag: { o: 1, a: 'pop' }, bowl: { a: 'pulse' } } },
          { cap: '앉지 않고 **포장 창구**에서 하나만 받아 갈 수도 있어. 이게 `-p`.', set: { bag: { o: 1, a: 'pop' }, bowl: { o: 0 }, tag: { o: 0 }, me: { x: 72, a: 'hop', say: '포장이요' } } },
          { cap: '재료를 **건네주면서** "이걸로 해 주세요" 도 돼. 이게 `|` (파이프).', set: { belt: { o: 1, x: 60, y: 46 }, chef: { a: 'bounce' } } }
        ],
        map: [
          ['🌶️ 덜 맵게, 곱빼기', '`--model` · `--permission-mode`'],
          ['🏷️ 이름표', '`-n 이름` 과 `-r 이름`'],
          ['🛍️ 포장 창구', '`-p "질문"` (답만 받고 끝)'],
          ['🥬 재료 건네기', '`|` (앞의 결과를 넘기기)']
        ],
        done: '기본 주문은 하나. 뒤에 붙는 말만 골라 쓰면 돼.'
      },
      {
        type: 'quiz',
        q: '`claude --permission-mode plan` 에서 `plan` 은 뭘까?',
        options: ['또 다른 프로그램', '--permission-mode 라는 옵션에 넣은 값', 'Claude에게 하는 질문'],
        answer: 1,
        explain: '"맵기: 덜 맵게"처럼 **옵션 이름 다음에 값**이 와. 값이 필요 없는 옵션(`-c`, `-p`)도 있어.',
        hint: '"맵기는 어떻게?" 에 대한 대답이야.',
        back: 0
      },
      {
        type: 'cmds',
        kicker: '옵션 모음',
        title: '자주 쓰는 옵션 6개',
        body: '줄을 하나씩 눌러 봐. 다 외우지 말고 "이런 게 있구나"면 충분해.',
        cmds: [
          {
            win: 'claude -n 로그인', mac: 'claude -n 로그인', say: '대화에 **이름표** 달고 켜기',
            out: { win: '(대화 이름이 "로그인"으로 저장돼)', mac: '(대화 이름이 "로그인"으로 저장돼)' },
            tip: '이미 켠 대화는 안에서 `/rename 이름`.'
          },
          {
            win: 'claude -r 로그인', mac: 'claude -r 로그인', say: '그 이름의 대화를 **이어서** 켜기',
            out: { win: '(그때 하던 대화가 이어져)', mac: '(그때 하던 대화가 이어져)' },
            tip: '이름 없이 `claude -r` 만 치면 목록에서 골라. 바로 전 대화면 `claude -c` 가 더 빨라.'
          },
          {
            win: 'claude --model haiku', mac: 'claude --model haiku', say: '**이번만** 다른 모델로',
            out: { win: '(이 대화만 haiku로 켜져)', mac: '(이 대화만 haiku로 켜져)' },
            tip: '`haiku` 는 빠르고 가벼운 일, `opus` 는 대부분의 코딩에 추천이야.'
          },
          {
            win: 'claude --effort high', mac: 'claude --effort high', say: '**더 깊이 생각**하게 켜기',
            out: { win: '(어려운 문제에. 대신 더 오래 걸려)', mac: '(어려운 문제에. 대신 더 오래 걸려)' },
            tip: '`low` · `medium` · `high` … 쓸 수 있는 단계는 모델마다 달라.'
          },
          {
            win: 'claude -n 채팅방 --permission-mode plan', mac: 'claude -n 채팅방 --permission-mode plan', say: '**두 개 같이**: 이름표 + 계획부터',
            out: { win: '⏸ plan mode on', mac: '⏸ plan mode on' },
            tip: '순서를 바꿔 써도 똑같아.'
          },
          {
            win: 'claude -p "이 프로젝트 뭐야?"', mac: 'claude -p "이 프로젝트 뭐야?"', say: '**답만 받고** 바로 끝내기',
            out: { win: '(답이 나오고 터미널로 돌아와)', mac: '(답이 나오고 터미널로 돌아와)' },
            tip: 'p는 print(출력). 질문은 꼭 **따옴표**로 감싸.'
          }
        ]
      },
      {
        type: 'match',
        kicker: '데스크톱에서는',
        title: '같은 일을 하는 버튼 찾기',
        body: '너는 데스크톱 앱을 자주 쓰지? 거의 다 **버튼**으로도 있어. 짝을 맞춰 봐.',
        labels: ['터미널 옵션', '데스크톱 앱'],
        pairs: [
          { a: '--model', b: '입력칸 아래 모델 고르기', why: '같은 모델 목록이야.' },
          { a: '-r · -c', b: '사이드바에서 대화 누르기', why: '터미널에서 하던 대화는 입력칸에 `/resume` 을 쳐서 가져와.' },
          { a: '--permission-mode', b: '권한 모드 고르기', why: 'Manual, Plan 같은 그 메뉴.' },
          { a: '-p', b: '없음 (터미널에서만)', why: '데스크톱은 대화용이라 "답만 받고 끝내기"가 없어. **터미널을 배우는 이유**가 바로 이거야.' }
        ],
        done: '대화는 데스크톱에서 편하게, **한 번에 끝내고 이어 붙이는 일**은 터미널에서.'
      },
      {
        type: 'reveal',
        kicker: '개념 2',
        title: '| 와 > 로 이어 붙이기',
        body: '`-p` 의 진짜 힘은 다른 명령과 **이어질 때** 나와. 👇',
        front: 'cat error.txt | claude -p "원인 알려줘" > 원인.md',
        back: '왼쪽에서 오른쪽으로 흘러가.\n\n1. `cat error.txt`: 파일 내용을 꺼내서\n2. `|` ([[pipe]]): 옆으로 **넘기면**\n3. `claude -p "…"`: Claude가 읽고 답하고\n4. `> 원인.md`: 답을 화면 대신 **파일에 담아**\n\n**윈도우에서만 조심** (기본 PowerShell)\n\n- `|` 로 넘긴 **한글**은 `???` 가 돼. 대신 이름을 말로 알려 줘: `claude -p "memo.txt 읽고 정리해줘"`\n- `>` 로 저장한 **한글 답**도 깨져. 저장하기 전에 아래 한 줄을 먼저 쳐. 그 창에서만 통하니까 새 창이면 다시.\n\n```\n[Console]::OutputEncoding=[Text.Encoding]::UTF8\n```'
      },
      {
        type: 'terminal',
        kicker: '실습 · 가짜 터미널',
        title: '주문하듯 Claude를 켜 봐',
        body: '이름표를 달고, 이어서 켜고, 답만 받아서 파일로 저장해 봐. 옆의 **대화 서랍**에 대화가 쌓여. 한글이 든 `memo.txt` 도 있으니 마음껏 실험해.',
        claude: true,
        start: 'projects/buddy-chat',
        seed: [
          { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
          { p: 'projects/buddy-chat/error.txt', c: 'Error: listen EADDRINUSE: address already in use :::3000\n    at Server.setupListenHandle [as _listen2] (node:net)' },
          { p: 'projects/buddy-chat/memo.txt', c: '할 일: 로그인 화면 끝내기, 알림 문구 정하기' },
          { p: 'projects/buddy-chat/ios/LoginView.swift', c: '// 로그인 화면' },
          { p: 'projects/buddy-chat/server/index.js', c: '// 채팅 서버' }
        ],
        cliDemo: {
          sessions: [{ n: '첫 화면', when: '어제' }, { n: '', when: '3일 전' }, { n: '', when: '3일 전' }],
          files: [
            { p: 'error.txt', re: /EADDRINUSE/, say: '**3000번 포트를 다른 서버가 이미 쓰고 있어요.** 먼저 켜 둔 서버를 끄거나, 포트 번호를 바꾸면 돼요.' },
            { p: 'memo.txt', re: /할 일/, say: '할 일은 두 가지예요. **로그인 화면 끝내기**, **알림 문구 정하기**.' }
          ],
          about: '버디챗은 친구랑 1:1로 채팅하는 앱이에요. **아이폰 앱(ios)**과 **서버(server)**로 되어 있어요.'
        },
        missions: ['cl-name', 'cl-resume', 'cl-mix', 'cl-ask', 'cl-model', 'cl-pipe', 'cl-save']
      },
      {
        type: 'quiz',
        q: '`claude -p "로그인 버튼 색을 고쳐줘"` 라고 쳤어. 권한은 기본(Manual)이야. 어떻게 될까?',
        options: ['물어보지 않고 바로 고친다', '허락을 물어볼 사람이 없어서 고치기는 거절된다', '컴퓨터가 꺼진다'],
        answer: 1,
        explain: '`-p` 는 대화창이 없어서 **결재를 받을 수가 없어.** 그래서 읽고 답하는 일에 딱이야. 고치는 일은 그냥 `claude` 로 켜서 하나씩 확인해.\n\n"안 물어보게" 하는 옵션도 있지만, 지금은 쓰지 말자.',
        hint: '포장 창구에는 물어볼 직원이 없어.',
        back: 1
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '앉아서 먹을까, 포장할까?',
        body: '대화가 오가야 하면 그냥 `claude`, 답 하나면 되면 `claude -p`.',
        buckets: [
          { id: 'chat', label: 'claude (대화하기)' },
          { id: 'print', label: 'claude -p (답만 받기)' }
        ],
        items: [
          { text: '채팅방 화면을 같이 만들기', bucket: 'chat' },
          { text: 'error.txt 원인을 한 줄로 듣기', bucket: 'print' },
          { text: '계획서를 보고 여러 번 다듬기', bucket: 'chat' },
          { text: '이번 주에 한 일을 요약해서 파일로 저장', bucket: 'print' },
          { text: '버튼 색을 보면서 조금씩 고치기', bucket: 'chat' },
          { text: '처음 보는 폴더가 뭔지 한 번 물어보기', bucket: 'print' }
        ],
        done: '하나 조심! `-p` 는 **"이 폴더를 믿나요?"를 안 물어보고** 그 폴더의 훅도 실행해. 인터넷에서 받은 폴더에서는 쓰지 마.'
      },
      {
        type: 'quiz',
        q: '윈도우에서 `cat 회의록.txt | claude -p "요약해줘"` 를 쳤더니 "글이 ????로 보여요"래. 어떻게 할까?',
        options: ['Claude를 다시 설치한다', 'claude -p "회의록.txt 읽고 요약해줘" 로 바꾼다', '회의록을 지운다'],
        answer: 1,
        explain: '파일은 멀쩡해. **넘기는 길**에서 한글이 깨진 거야. 파일 이름을 말로 알려 주면 Claude가 직접 열어 봐서 안 깨져.',
        hint: '재료를 건네지 말고, 어디 있는지만 말해 주면?',
        back: 5
      },
      {
        type: 'project',
        title: '버디챗 기능마다 이름표 달기',
        body: '버디챗은 기능이 여러 개야. 대화도 기능별로 나누고, 주말엔 한 일을 정리하자. 단계를 눌러 봐.',
        tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/docs/'],
        steps: [
          { say: '🏷️ 월요일. **로그인**부터. 새 기능이니까 계획 모드로 켜.', cmd: 'claude -n 로그인 --permission-mode plan', focus: ['buddy-chat/ios/'] },
          { say: '🏷️ 화요일. **알림**은 다른 일이니까 새 이름표로.', cmd: 'claude -n 알림', focus: ['buddy-chat/server/'] },
          { say: '↺ 수요일. 로그인에 고칠 게 생겼어. 이름만 부르면 그 대화로 돌아가.', cmd: 'claude -r 로그인', focus: ['buddy-chat/ios/'] },
          { say: '📝 금요일. 커밋 기록을 읽고 **한 주를 정리**해서 파일로. 읽기만 하는 일이라 `-p` 로 충분해. (윈도우는 6번째 카드의 한 줄 먼저!)', cmd: 'claude -p "최근 일주일 git 커밋을 보고 한 일을 세 줄로 정리해줘" > docs/week.md', add: ['buddy-chat/docs/week.md'], focus: ['buddy-chat/docs/week.md'] },
          { say: '👀 저장된 글은 **꼭 읽어 봐.** 틀린 말이 있을 수도 있으니까. 괜찮으면 `git add docs/week.md` 로 담고 세이브!', cmd: 'git commit -m "이번 주 한 일 정리"', focus: ['buddy-chat/docs/week.md'] }
        ],
        done: '데스크톱 앱에서는 사이드바의 대화 이름을 바꾸면 똑같은 이름표가 돼.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '"알림"이라는 이름표를 단 대화를 이어 가려면?', options: ['claude -r 알림', 'claude -p 알림', 'claude 알림 지우기'], answer: 0, explain: 'r은 resume(이어서 하기). 이름을 달 때는 `-n`.' },
          { q: '답 하나만 받고 바로 끝내는 옵션은?', options: ['-c', '-p', '-n'], answer: 1, explain: 'p는 print. 포장 창구!' },
          { q: '명령 사이의 | 는 무슨 뜻일까?', options: ['앞의 결과를 뒤로 넘긴다', '둘 중 하나만 고른다', '명령을 멈춘다'], answer: 0, explain: '재료를 건네주는 파이프.' },
          { q: '맨 끝의 > 결과.md 는?', options: ['결과.md 를 지운다', '답을 결과.md 파일에 담는다', '결과.md 를 Claude에게 보여 준다'], answer: 1, explain: '이미 있는 파일이면 **덮어쓰니까** 이름을 잘 봐.' },
          { q: 'claude -model haiku 라고 쳤더니 이상해. 뭐가 틀렸을까?', options: ['haiku 는 없는 모델이다', '긴 이름의 옵션은 - 를 두 개 붙여야 한다', 'claude 를 대문자로 써야 한다'], answer: 1, explain: '`--model`. 짧으면 하나, 길면 두 개.' }
        ]
      }
    ]
  };
})();
