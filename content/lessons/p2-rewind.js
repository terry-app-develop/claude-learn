/* =========================================================
   레슨: P2 되돌리기 (/rewind)
   출처 (2026-12-22 대조):
   - code.claude.com/docs/en/checkpointing: 턴을 시작하는 부탁마다 체크포인트, /rewind(별칭 /undo) 또는 빈 입력칸에서 Esc 두 번,
     선택지(코드+대화 / 대화만 / 코드만 / 여기부터·여기까지 요약 / 그만두기), 코드 복원은 추적된 변경이 있을 때만 메뉴에 나옴,
     터미널 명령으로만 바뀐 파일은 추적 안 됨, 내가 직접 고친 내용이 사라질 수 있음, 버전 관리를 대신하지 않음, /resume 뒤에도 사용 가능
   - code.claude.com/docs/en/how-claude-code-works: "Claude에게 되돌려 달라고 해도 된다", 외부 시스템(DB·API·배포)은 체크포인트 불가
   - code.claude.com/docs/en/best-practices: 로컬 터미널 세션 기준 안내
   확인 필요: 데스크톱 앱에서 /rewind 메뉴가 뜨는지 (desktop 문서에 언급 없음)
   ========================================================= */
window.LESSONS = window.LESSONS || {};
window.LESSONS['p2-rewind'] = {
  id: 'p2-rewind',
  part: 'p2',
  title: '되돌리기',
  subtitle: '/rewind 로 방금 전으로, 안 되면 Git으로',
  badge: { id: 'b-rewind', emoji: '⏪', name: '시간 여행자' },
  next: 'p2-slash',
  cards: [
    {
      type: 'reveal',
      kicker: '개념 1',
      title: '부탁할 때마다 자동으로 찰칵',
      body: '"화면 더 예쁘게 해줘" 했더니 엉망이 됐어. 세이브도 안 해 뒀는데 어떡하지? 👇',
      front: '아직 방법이 있어',
      back: 'Claude Code는 내가 **부탁할 때마다** 파일의 모습을 자동으로 남겨 둬. 이걸 [[checkpoint]]라고 해.\n\n`/rewind` 를 치면 지금까지 한 부탁 목록이 나와. 하나를 고르면 **그 부탁을 하기 직전**으로 돌아가.\n\n그래서 과감한 부탁도 편하게 해 볼 수 있어. 마음에 안 들면 되감으면 되니까.'
    },
    {
      type: 'scene',
      kicker: '애니메이션 · 방 꾸미기 비유',
      title: '옮기기 전에 사진 한 장',
      body: '방을 꾸미려고 도우미를 불렀어. ▶ 를 눌러 봐.',
      ratio: 54,
      actors: {
        room: { box: true, e: '내 방', x: 62, y: 42, w: 44, h: 62 },
        sofa: { e: '🛋️', x: 50, y: 34, label: '소파', size: 0.8 },
        plant: { e: '🪴', x: 74, y: 34, label: '화분', size: 0.8 },
        me: { e: '🧑', x: 9, y: 74, label: '나', size: 0.85 },
        bot: { e: '🧑‍🔧', x: 27, y: 74, label: '도우미', size: 0.85 },
        cam: { e: '📸', x: 18, y: 28, label: '자동 사진', size: 0.8, o: 0 },
        vac: { e: '🧹', x: 91, y: 74, label: '빗자루', size: 0.75, o: 0 },
        box: { e: '📦', x: 91, y: 28, label: '창고', size: 0.8, o: 0 }
      },
      frames: [
        { cap: '부탁을 하면, 도우미가 시작하기 전에 **자동으로 사진을 찍어.** 이게 체크포인트.', set: { me: { say: '더 예쁘게요' }, cam: { o: 1, a: 'pop' } } },
        { cap: '도우미가 **손으로** 소파를 옮겼는데… 이건 아니야.', set: { bot: { x: 40, y: 84 }, sofa: { x: 60, y: 60, s: 1.2, a: 'shake' }, me: { say: '으악' } } },
        { cap: '`/rewind` = 사진을 보고 **옮기기 전 그대로** 되돌리기.', set: { bot: { x: 27, y: 74 }, sofa: { x: 50, y: 34, s: 1 }, cam: { a: 'bounce' }, me: { a: 'hop', say: '휴, 살았다' } } },
        { cap: '이번엔 **빗자루로 싹 쓸었어.** 터미널 명령이 이거야. 화분까지 쓸려 나갔네!', set: { vac: { o: 1, x: 80, y: 62, a: 'shake' }, plant: { o: 0 } } },
        { cap: '사진을 뒤져도 화분은 없어. 사진에는 **도우미가 손으로 옮긴 것만** 찍히거든.', set: { vac: { o: 0, x: 91, y: 74 }, cam: { a: 'shake' }, me: { say: '화분은요?' } } },
        { cap: '이럴 때 쓰는 게 **Git.** 미리 통째로 넣어 둔 창고에서 꺼내 와.', set: { box: { o: 1, a: 'pop' }, plant: { o: 1, a: 'pop' }, me: { a: 'hop', say: '창고 최고!' } } }
      ],
      map: [
        ['📸 자동 사진', '[[checkpoint]] (부탁마다 자동)'],
        ['👀 사진 보고 되돌리기', '`/rewind`'],
        ['🖐️ 손으로 옮긴 소파', 'Claude가 **편집 도구**로 고친 파일'],
        ['🧹 빗자루', '**터미널 명령** (사진에 안 찍힘)'],
        ['📦 창고', '**Git** 세이브 (내가 직접)']
      ],
      done: '사진은 자동이지만 빈틈이 있고, 창고는 내가 챙겨야 하지만 든든해. 둘 다 써.'
    },
    {
      type: 'quiz',
      q: '체크포인트는 **언제** 생길까?',
      options: ['내가 저장 버튼을 누를 때', '내가 Claude에게 부탁을 보낼 때마다 자동으로', '하루에 한 번'],
      answer: 1,
      explain: '부탁을 보내서 Claude가 일을 시작할 때마다 하나씩 생겨. 따로 할 일은 없어.',
      hint: '도우미가 움직이기 전에 뭐가 찰칵했지?',
      back: 1
    },
    {
      type: 'cmds',
      kicker: '쓰는 법',
      title: '되돌리는 방법 4가지',
      body: '줄을 하나씩 눌러 봐. 앞의 두 개는 터미널에서 켠 Claude Code 기준이야.',
      cmds: [
        {
          win: '/rewind', mac: '/rewind', say: '**되감기 메뉴** 열기',
          also: { win: '`/undo` 도 똑같아', mac: '`/undo` 도 똑같아' },
          out: { win: '(내가 한 부탁 목록이 나와. 골라서 Enter)', mac: '(내가 한 부탁 목록이 나와. 골라서 Enter)' },
          tip: '껐다가 `claude -c` 로 이어서 켠 대화에서도 쓸 수 있어.'
        },
        {
          win: 'Esc Esc', mac: 'Esc Esc', say: '같은 메뉴를 **키보드로** (Esc 두 번)',
          out: { win: '(입력칸이 비어 있으면 되감기 메뉴)', mac: '(입력칸이 비어 있으면 되감기 메뉴)' },
          tip: '입력칸에 글자가 있으면 메뉴 대신 글자가 지워져. 놀라지 말고 `↑` 를 누르면 다시 나와.'
        },
        {
          win: '방금 고친 거 원래대로 돌려줘', mac: '방금 고친 거 원래대로 돌려줘', say: '**말로** 부탁하기',
          out: { win: '(Claude가 고친 부분을 다시 고쳐서 되돌려)', mac: '(Claude가 고친 부분을 다시 고쳐서 되돌려)' },
          tip: '데스크톱 앱에서도 통하는 방법. 데스크톱에서 `/rewind` 메뉴가 뜨는지는 공식 문서에서 못 찾았어 (확인 필요).'
        },
        {
          win: 'git restore docs\\ideas.md', mac: 'git restore docs/ideas.md', say: '**마지막 세이브**에서 꺼내기 (터미널)',
          out: { win: 'PS C:\\Users\\me\\projects\\buddy-chat> git restore docs\\ideas.md\n(조용하면 성공)', mac: 'me@MacBook buddy-chat % git restore docs/ideas.md\n(조용하면 성공)' },
          tip: '누가 어떻게 바꿨든 세이브해 둔 모습으로 돌아가. 단, **세이브를 해 둔 파일**이어야 해.'
        }
      ]
    },
    {
      type: 'tiles',
      kicker: '메뉴 읽기',
      title: '뭘 되돌릴까? 세 가지',
      body: '부탁을 고르면 또 물어봐. **세 장 다 눌러서** 차이를 봐.',
      tiles: [
        {
          emoji: '⏪', name: '둘 다', rec: true, ribbon: '제일 자주 씀',
          back: '**Restore code and conversation**\n\n파일도 대화도 그때로.\n\n"이 부탁은 없던 일로 하자." 엉뚱한 결과가 나왔을 때 이걸 골라.'
        },
        {
          emoji: '📄', name: '코드만',
          back: '**Restore code**\n\n파일만 그때로. 대화는 남아.\n\n"그 방법은 왜 안 됐는지 기억하고, 다른 방법으로 해 보자" 할 때.'
        },
        {
          emoji: '💬', name: '대화만',
          back: '**Restore conversation**\n\n대화만 그때로. 파일은 바뀐 그대로.\n\n"결과는 좋은데, 그 뒤의 수다는 지우자" 할 때.'
        }
      ],
      after: '💡 대화를 되돌리면 그때 한 부탁이 **입력칸에 다시 들어와.** 더 자세하게 고쳐서 보내면 돼.'
    },
    {
      type: 'terminal',
      kicker: '실습 · 가짜 터미널',
      title: '망치고, 되감고, 구해 내기',
      body: '**앱 미리보기**를 보면서 해 봐. `/rewind` 로 살리는 것과 못 살리는 것을 둘 다 겪게 될 거야.',
      claude: true,
      git: true,
      start: 'projects/buddy-chat',
      seed: [
        { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n친구랑 1:1 채팅하는 아이폰 앱 + 서버' },
        { p: 'projects/buddy-chat/docs/ideas.md', c: '# 버디챗 아이디어\n- 읽음 표시\n- 단체방\n- 이모지 반응' },
        { p: 'projects/buddy-chat/ios/LoginView.swift', c: '// 로그인 화면: 회색 버튼 하나' }
      ],
      gitSeed: { at: 'projects/buddy-chat', commits: ['첫 세이브', '로그인 화면 완성'] },
      rewindDemo: {
        edits: [
          { re: /초록|green/i, p: 'ios/LoginView.swift', c: '// 로그인 화면: 초록 버튼 하나', say: '`ios/LoginView.swift` 에서 **버튼 색만** 초록으로 바꿨어요. 나머지는 그대로예요.' },
          { re: /예쁘|이쁘|꾸며|멋|화려|바꿔|로그인|화면|버튼/, p: 'ios/LoginView.swift', c: '// 로그인 화면: 노란 배경, 기울어진 글자, 버튼 세 개', say: '`ios/LoginView.swift` 를 **화끈하게** 바꿨어요! 노란 배경에 버튼도 세 개로 늘렸어요.' }
        ],
        cmds: [
          { re: /정리|안 쓰는|지워|삭제|필요 ?없는/, p: 'docs/ideas.md', win: 'Remove-Item docs\\ideas.md', mac: 'rm docs/ideas.md', ask: '`docs/ideas.md` 는 코드에서 안 쓰는 파일 같아요. 지울게요.', say: '`docs/ideas.md` 를 지웠어요. 폴더가 깔끔해졌어요!' }
        ],
        screen: { p: 'ios/LoginView.swift', looks: [{ re: /노란/, cls: 'mess' }, { re: /초록/, cls: 'green' }] }
      },
      missions: ['rw-ask', 'rw-open', 'rw-both', 'rw-again', 'rw-cmd', 'rw-limit', 'rw-git']
    },
    {
      type: 'quiz',
      q: '방금 실습에서 `ideas.md` 는 왜 `/rewind` 로 못 살렸을까?',
      options: ['파일 이름이 영어라서', '편집 도구가 아니라 터미널 명령으로 지워서', '너무 오래된 파일이라서'],
      answer: 1,
      explain: '체크포인트는 Claude가 **편집 도구로 고친 파일**을 남겨 둬. 명령으로만 바뀌거나 지워진 파일은 안 남아. 그래서 Git이 필요해.',
      hint: '빗자루에 쓸려 나간 화분!',
      back: 5
    },
    {
      type: 'sort',
      kicker: '연습 · 분류 게임',
      title: '뭘로 되돌릴까?',
      body: '알맞은 상자로 옮겨 봐. Git은 **세이브를 해 뒀다고** 치자.',
      buckets: [
        { id: 'rw', label: '/rewind 로 충분' },
        { id: 'git', label: 'Git이 필요해' },
        { id: 'no', label: '둘 다 못 되돌려' }
      ],
      items: [
        { text: 'Claude가 방금 고친 화면이 마음에 안 들어', bucket: 'rw' },
        { text: 'Claude가 rm 명령으로 파일을 지웠어', bucket: 'git' },
        { text: '이미 보낸 이메일', bucket: 'no' },
        { text: '지난주에 완성한 모습으로 돌아가고 싶어', bucket: 'git' },
        { text: '방금 한 부탁을 없던 일로', bucket: 'rw' },
        { text: '진짜 서버의 데이터를 지웠어', bucket: 'no' }
      ],
      done: '내 컴퓨터 **바깥**에서 일어난 일은 되감기가 없어. 보내기, 공개하기, 서버에서 지우기는 허락 버튼에서 꼭 멈춰서 읽어!'
    },
    {
      type: 'quiz',
      q: 'Claude가 고친 파일을 **내가 직접 조금 더** 손봤어. 이때 코드를 되감으면?',
      options: ['내가 고친 부분은 언제나 안전하다', '내가 고친 부분도 같이 사라질 수 있다', 'Claude Code가 꺼진다'],
      answer: 1,
      explain: '되감기는 파일을 **그때 모습 통째로** 돌려놔. 그 뒤에 내가 고친 줄도 사라질 수 있어. 아까우면 되감기 전에 [[commit]]하거나 복사해 둬.',
      hint: '사진 찍은 뒤에 내가 놓은 물건은 어떻게 될까?',
      back: 1
    },
    {
      type: 'project',
      title: '버디챗, 과감하게 실험하기',
      body: '채팅방 디자인을 이것저것 시도해 보는 날이야. 단계를 눌러 봐.',
      tree: ['buddy-chat/', 'buddy-chat/docs/ideas.md', 'buddy-chat/ios/', 'buddy-chat/ios/BuddyChat/Views/ChatRoomView.swift', 'buddy-chat/server/'],
      steps: [
        { say: '💾 실험 전에 **창고에 넣기.** 이것만 해 두면 무슨 일이 있어도 돌아올 수 있어.', cmd: 'git commit -m "채팅방 디자인 실험 전"', focus: ['buddy-chat/'] },
        { say: '🎨 과감하게 부탁해 봐.', code: { name: 'Claude에게', text: '말풍선을 만화처럼 바꿔 봐. 과감하게!' }, focus: ['buddy-chat/ios/BuddyChat/Views/ChatRoomView.swift'] },
        { say: '😵 이건 아니네. 되감고 **둘 다** 골라. 부탁이 입력칸에 다시 들어와.', cmd: '/rewind', focus: ['buddy-chat/ios/BuddyChat/Views/ChatRoomView.swift'] },
        { say: '✏️ 이번엔 더 자세하게 고쳐서 보내.', code: { name: 'Claude에게', text: '말풍선 모서리만 더 둥글게 해 줘. 색과 글꼴은 그대로 둬.' }, focus: ['buddy-chat/ios/BuddyChat/Views/ChatRoomView.swift'] },
        { say: '🛑 `rm` 이나 `Remove-Item` 이 든 명령을 허락해 달래. 되감기가 안 되는 일이니 **어떤 파일인지 읽고** 결정해.', code: { name: 'Claude에게', text: 'docs/ideas.md 는 내 메모야. 지우지 마.' }, focus: ['buddy-chat/docs/ideas.md'] },
        { say: '✅ 마음에 들면 다시 세이브. 다음 실험의 출발점이 생겼어.', cmd: 'git commit -m "말풍선 둥글게"', focus: ['buddy-chat/'] }
      ],
      done: '큰 실험 앞뒤는 Git, 그 사이의 자잘한 시도는 /rewind. 이렇게 나눠 쓰면 겁날 게 없어.'
    },
    {
      type: 'boss',
      kicker: '보스 퀴즈',
      title: '보스 퀴즈 👑',
      body: '5문제 중 4개 이상 맞히면 배지 획득!',
      pass: 4,
      questions: [
        { q: '터미널의 Claude Code에서 되감기 메뉴를 여는 방법은?', options: ['/rewind 또는 빈 입력칸에서 Esc 두 번', '/exit', 'Ctrl+C 한 번'], answer: 0, explain: '`/undo` 라고 쳐도 똑같은 메뉴야.' },
        { q: '부탁 하나를 완전히 없던 일로 하고 싶어. 메뉴에서 뭘 골라?', options: ['대화만', '코드와 대화 둘 다', '그만두기'], answer: 1, explain: '파일도 대화도 그 부탁 직전으로 돌아가.' },
        { q: '/rewind 로 되돌릴 수 **없는** 것은?', options: ['Claude가 편집 도구로 고친 화면 파일', 'Claude가 명령으로만 지운 파일', 'Claude가 방금 새로 쓴 코드'], answer: 1, explain: '명령으로만 바뀐 파일은 추적이 안 돼. Git 세이브에서 꺼내야 해.' },
        { q: '/rewind 가 있으니 Git은 필요 없을까?', options: ['맞다, 하나면 충분하다', '아니다. 오래 남길 기록과 빈틈은 Git이 맡는다'], answer: 1, explain: '공식 문서도 체크포인트가 버전 관리를 대신하지 않는다고 해.' },
        { q: '되감기 전에 확인하면 좋은 것은?', options: ['인터넷 속도', '그 파일을 내가 직접 고친 부분이 있는지', '바탕화면 색'], answer: 1, explain: '내가 고친 부분도 같이 사라질 수 있어. 아까우면 먼저 세이브!' }
      ]
    }
  ]
};
