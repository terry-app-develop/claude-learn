/* =========================================================
   레슨: P1-2 기본 명령어 10개
   새 카드 종류: cmds(줄 눌러 펼치기) · match(짝맞추기) · typein(직접 쳐보기)
   ========================================================= */
window.LESSONS = window.LESSONS || {};
window.LESSONS['p1-commands'] = {
  id: 'p1-commands',
  part: 'p1',
  title: '기본 명령어 10개',
  subtitle: '둘러보기 · 만들기 · 치우기',
  badge: { id: 'b-commands', emoji: '⌨️', name: '명령어 10개 마스터' },
  next: 'p1-paths',
  cards: [
    {
      type: 'reveal',
      kicker: '지도',
      title: '명령어 10개 = 집 안에서 하는 행동',
      body: '터미널 명령어는 외울 단어가 아니라 **행동**이야. 3묶음으로 나누면 금방 손에 붙어. 👇 눌러서 지도를 펼쳐 봐.',
      front: '10개를 3묶음으로?',
      back: '🧭 **둘러보기** — 어디야? `pwd` · 뭐 있어? `ls` · 들어가 `cd` · 나와 `cd ..`\n\n🛠️ **만들기·보기** — 방 만들기 `mkdir` · 메모지 `touch` · 읽기 `cat` · 창 열기 `open .`\n\n🧹 **치우기** — 화면 지우개 `clear` · ⚠️ 버리기 `rm`\n\n(윈도우 이름이 다른 건 다음 카드들에서 나란히 보여줄게)'
    },

    /* ---------- 1묶음: 둘러보기 ---------- */
    {
      type: 'scene',
      kicker: '애니메이션 · 집 비유',
      title: '명령어 10개 = 집 안에서 하는 행동 🏠',
      body: '폴더 = 방, 파일 = 메모지라고 생각해. 위쪽 검은 줄이 내가 친 명령이야. ▶ 를 눌러 봐.',
      ratio: 46,
      actors: {
        board: { chip: true, e: '>_', x: 50, y: 8, size: 1.2 },
        house: { box: true, e: '🏠 me 폴더 (집)', x: 50, y: 58, w: 96, h: 80 },
        docs: { box: true, e: 'Documents 방', x: 21, y: 62, w: 30, h: 56, o: 0.25 },
        proj: { box: true, e: 'projects 방', x: 58, y: 62, w: 38, h: 56, o: 0.25 },
        room: { box: true, e: 'buddy-chat 방', x: 62, y: 74, w: 24, h: 26, o: 0 },
        me: { e: '🧑', x: 88, y: 62, label: '나' },
        memo: { e: '📝', x: 46, y: 46, label: 'notes.txt', size: 0.6, o: 0 },
        win: { e: '🪟', x: 50, y: 52, size: 2.2, o: 0 },
        sponge: { e: '🧽', x: 24, y: 8, size: 0.6, o: 0 },
        poof: { e: '💨', x: 46, y: 46, size: 0.8, o: 0 },
        trash: { e: '🗑️', x: 88, y: 86, label: '휴지통', size: 0.6, o: 0 }
      },
      frames: [
        { cap: '명령어는 외울 단어가 아니라 **집 안에서 하는 행동**이야. 하나씩 해 보자.', set: { me: { a: 'hop' } } },
        { cap: '`pwd` = "나 지금 어느 방이야?" 지도앱의 📍내 위치 버튼. 윈도우·맥 둘 다 `pwd`.', set: { board: { e: '> pwd' }, me: { say: '여기는 me 집 현관!' }, house: { a: 'pulse' } } },
        { cap: '`ls` (윈도우는 `dir`도 OK) = 방 안 **둘러보기**. Documents 방, projects 방이 보이네.', set: { board: { e: '> ls' }, docs: { o: 1, a: 'pulse' }, proj: { o: 1, a: 'pulse' }, me: { say: '👀 뭐 있나…' } } },
        { cap: '`cd projects` = 그 방으로 **걸어 들어가기**.', set: { board: { e: '> cd projects' }, me: { x: 70, y: 46, a: 'hop' } } },
        { cap: '`mkdir buddy-chat` = 새 방 **짓기**. 이름엔 띄어쓰기 대신 `-`.', set: { board: { e: '> mkdir buddy-chat' }, room: { o: 1, a: 'pop' }, me: { a: 'bounce' } } },
        { cap: '`touch` (윈도우는 `New-Item`) = 빈 **메모지** 한 장 꺼내 놓기.', set: { board: { e: '> touch notes.txt' }, memo: { o: 1, a: 'pop' } } },
        { cap: '`cat` = 메모지 **읽기**. 내용이 화면에 그대로 나와.', set: { board: { e: '> cat notes.txt' }, memo: { a: 'pulse' }, me: { say: '"할 일: 버디챗 만들기"' } } },
        { cap: '`open .` (윈도우는 `explorer .`) = 이 방을 **창문으로** 보기. 익숙한 폴더 창(GUI)이 떠. 점(.)은 "지금 이 방"이란 뜻.', set: { board: { e: '> open .' }, win: { o: 1, a: 'pop' } } },
        { cap: '`clear` (윈도우는 `cls`) = 칠판 **지우개**. 화면 글자만 지울 뿐, 방과 메모지는 그대로야.', set: { win: { o: 0 }, board: { e: '>_', a: 'shake' }, sponge: { o: 1, a: 'shake' } } },
        { cap: '⚠️ `rm` = 버리기. 그런데 **휴지통을 안 거치고** 바로 사라져! 되살릴 수 없으니 이름을 꼭 두 번 확인.', set: { sponge: { o: 0 }, board: { e: '> rm notes.txt' }, memo: { o: 0, s: 0.3 }, poof: { o: 1, a: 'pop' }, trash: { o: 1, a: 'shake', say: '난 못 봤어…' } } },
        { cap: '`cd ..` = 방에서 나와 **한 칸 바깥**으로. 점 두 개(..)는 "바깥 방"이란 뜻.', set: { poof: { o: 0 }, trash: { o: 0 }, board: { e: '> cd ..' }, me: { x: 88, y: 62, a: 'hop' } } }
      ],
      map: [
        ['📍 내 위치 확인', '`pwd`'],
        ['👀 방 둘러보기', '`ls` · `dir`'],
        ['🚶 방으로 들어가기 / 🚪 나오기', '`cd 이름` · `cd ..`'],
        ['🧱 새 방 짓기', '`mkdir`'],
        ['📝 메모지 꺼내기 / 📖 읽기', '`touch`·`New-Item` / `cat`'],
        ['🪟 창문으로 보기', '`open .` · `explorer .`'],
        ['🧽 칠판 지우기', '`clear` · `cls`'],
        ['💨 휴지통 없이 버리기', '`rm` ⚠️ 되돌릴 수 없음']
      ],
      done: '이제 묶음별로 하나씩 **진짜로** 쳐 보자. 👇'
    },
    {
      type: 'cmds',
      kicker: '1묶음 · 🧭 둘러보기',
      title: '어디야? 뭐 있어? 들어가! 나와!',
      body: '네 줄을 하나씩 눌러서 **실제 화면**이 어떻게 나오는지 봐. 위 버튼으로 윈도우 ↔ 맥 비교도 돼.',
      cmds: [
        {
          win: 'pwd', mac: 'pwd', say: '**나 지금 어디야?** (현재 폴더 위치)',
          also: { win: '`Get-Location` (PowerShell 정식 이름)' },
          out: { win: 'PS C:\\Users\\me> pwd\n\nPath\n----\nC:\\Users\\me', mac: 'me@MacBook ~ % pwd\n/Users/me' },
          tip: '길을 잃으면 무조건 `pwd` 부터. 지도 앱의 📍 "내 위치" 버튼이야.'
        },
        {
          win: 'dir', mac: 'ls', say: '**여기 안에 뭐 있어?** (목록 보기)',
          also: { win: '`ls` · `gci` · `Get-ChildItem` — PowerShell은 전부 알아들어' },
          out: {
            win: 'PS C:\\Users\\me> dir\n\n    디렉터리: C:\\Users\\me\n\nMode     Name\n----     ----\nd-----   Desktop\nd-----   Documents\n-a----   hello.txt',
            mac: 'me@MacBook ~ % ls\nDesktop    Documents    hello.txt'
          },
          tip: { win: 'Mode 칸이 **d**로 시작하면 폴더(directory), **-a**면 파일이야.', mac: '맥 터미널은 보통 폴더를 다른 색으로 보여줘.' }
        },
        {
          win: 'cd Documents', mac: 'cd Documents', say: '**그 폴더로 들어가** (change directory)',
          also: { win: '`chdir` · `sl` · `Set-Location`' },
          out: { win: 'PS C:\\Users\\me> cd Documents\nPS C:\\Users\\me\\Documents>', mac: 'me@MacBook ~ % cd Documents\nme@MacBook Documents %' },
          tip: '아무 말이 없는 게 **성공**이야. 대신 맨 앞 [[prompt]]의 위치가 바뀌어. 이름 앞 몇 글자 + **Tab** 키 = 자동완성!'
        },
        {
          win: 'cd ..', mac: 'cd ..', say: '**한 칸 위로** (바깥 폴더로 나가기)',
          also: { mac: '그냥 `cd` 만 치면 = 홈(~)으로 한 번에' },
          out: { win: 'PS C:\\Users\\me\\Documents> cd ..\nPS C:\\Users\\me>', mac: 'me@MacBook Documents % cd ..\nme@MacBook ~ %' },
          tip: { win: '[[dot|점 두 개(..)]] = 한 칸 위. `cd` 와 `..` 사이 **띄어쓰기**가 정석이야. PowerShell은 `cd..` 붙여 써도 봐주지만 맥은 안 돼.', mac: '[[dot|점 두 개(..)]] = 한 칸 위. `cd` 와 `..` 사이 **띄어쓰기 필수!** `cd..` 은 에러야.' }
        }
      ]
    },
    {
      type: 'terminal',
      kicker: '실습 1 · 둘러보기',
      title: '집 구경하기 🏠',
      body: '오른쪽 폴더 그림의 **📍 지금 여기**가 어떻게 움직이는지 봐. 막히면 💡 힌트!',
      missions: ['c-pwd', 'c-cd-docs', 'c-ls-docs', 'c-up']
    },
    {
      type: 'quiz',
      q: 'Documents 폴더 안에 있어. 바깥(me 폴더)으로 나가려면?',
      options: ['cd Documents', 'cd ..', 'pwd'],
      answer: 1,
      explain: '`..` = 한 칸 위 폴더. `cd ..` 는 터미널에서 제일 많이 치는 명령 중 하나야.',
      hint: '"한 칸 위"를 뜻하는 기호가 있었지? 둘러보기 카드의 마지막 줄!',
      back: 2
    },

    /* ---------- 2묶음: 만들기·보기 ---------- */
    {
      type: 'cmds',
      kicker: '2묶음 · 🛠️ 만들기·보기',
      title: '방 만들고, 메모지 꺼내고, 읽고, 창 열기',
      body: '이번엔 **윈도우와 맥 이름이 다른 게** 섞여 있어. OS 버튼을 바꿔가며 봐.',
      cmds: [
        {
          win: 'mkdir study', mac: 'mkdir study', say: '**폴더(방) 만들기** (make directory)',
          also: { win: '`md study`' },
          out: {
            win: 'PS C:\\Users\\me\\projects> mkdir study\n\n    디렉터리: C:\\Users\\me\\projects\n\nMode     Name\n----     ----\nd-----   study',
            mac: 'me@MacBook projects % mkdir study\nme@MacBook projects %'
          },
          tip: {
            win: '이름에 **띄어쓰기 금지!** PowerShell에서 `mkdir my app` 은 **에러**가 나. `my-app` 처럼 - 를 써. 여러 개를 한 번에 만들 땐 쉼표: `mkdir ios, server`',
            mac: '이름에 **띄어쓰기 금지!** `mkdir my app` 을 치면 my, app **폴더 2개**가 생겨. `my-app` 처럼 - 를 써. (여러 개를 일부러 만들 땐 이게 편해: `mkdir ios server`)'
          }
        },
        {
          win: 'New-Item notes.txt', mac: 'touch notes.txt', say: '**빈 파일(메모지) 만들기**',
          also: { win: '`ni notes.txt` (줄임말)' },
          out: {
            win: 'PS C:\\Users\\me\\projects\\study> New-Item notes.txt\n\nMode     Length Name\n----     ------ ----\n-a----        0 notes.txt',
            mac: 'me@MacBook study % touch notes.txt\nme@MacBook study %'
          },
          tip: { win: '윈도우 PowerShell엔 **touch가 없어.** 인터넷 설명서에 touch가 나오면 `New-Item` 으로 바꿔 쳐.', mac: 'touch = "톡 건드리기". 파일이 없으면 빈 파일을 만들고, 있으면 내용은 그대로 두고 수정 시간만 바꿔.' }
        },
        {
          win: 'cat hello.txt', mac: 'cat hello.txt', say: '**파일 내용 읽기** (보기만 해, 안 바뀜)',
          also: { win: '`type hello.txt` · `Get-Content hello.txt`' },
          out: {
            win: 'PS C:\\Users\\me> cat hello.txt\n안녕! 나는 텍스트 파일이야.',
            mac: 'me@MacBook ~ % cat hello.txt\n안녕! 나는 텍스트 파일이야.'
          },
          tip: 'cat 은 고양이가 아니라 concatenate(이어 붙이기)의 줄임말 🐱 짧은 글 파일 확인할 때 딱이야.'
        },
        {
          win: 'explorer .', mac: 'open .', say: '**지금 폴더를 창으로 열기** (탐색기 / Finder)',
          also: { win: '`ii .` · `start .`' },
          out: {
            win: 'PS C:\\Users\\me\\projects> explorer .\n(📂 파일 탐색기 창이 짠!)',
            mac: 'me@MacBook projects % open .\n(📂 Finder 창이 짠!)'
          },
          tip: '[[dot|점 하나(.)]] = **지금 이 폴더.** 터미널 ↔ 마우스 세상을 오가는 다리야.'
        }
      ]
    },
    {
      type: 'terminal',
      kicker: '실습 2 · 만들기·보기',
      title: '공부방 꾸미기 📚',
      body: '파일 읽기 → 폴더 만들기 → 들어가기 → 파일 만들기 → 창으로 열기. 오른쪽 그림에 **초록색으로 새로 생기는 것**을 봐.',
      missions: ['c-cat', 'c-mk-study', 'c-in-study', 'c-touch', 'c-open']
    },
    {
      type: 'quiz',
      q: '`mkdir my app` 을 치면 어떻게 될까?',
      options: ['"my app" 폴더 1개가 생긴다', '맥은 폴더 2개(my, app), 윈도우 PowerShell은 에러 — 어느 쪽이든 원한 결과가 아니다', '윈도우·맥 모두 아무 문제 없다'],
      answer: 1,
      explain: '터미널에서 **띄어쓰기 = 구분선**이야. 맥은 "이름 2개"로 알아들어 폴더를 2개 만들고, PowerShell은 "뭔지 모를 값"이라며 에러를 내. 그래서 폴더 이름은 `my-app` 처럼!',
      hint: 'mkdir 줄을 펼쳤을 때 나온 팁을 윈도우·맥 둘 다 봐.',
      back: 5
    },

    /* ---------- 3묶음: 치우기 ---------- */
    {
      type: 'cmds',
      kicker: '3묶음 · 🧹 치우기',
      title: '지우개와 쓰레기통 (없는 쓰레기통!)',
      body: '`clear` 는 안전한 지우개, `rm` 은 **진짜로 지우는** 명령이야. 빨간 줄은 특히 꼼꼼히!',
      cmds: [
        {
          win: 'cls', mac: 'clear', say: '**화면 글씨 싹 지우기** (파일은 그대로!)',
          also: { win: '`clear` 도 돼' },
          out: { win: 'PS C:\\Users\\me> cls\n(화면이 깨끗해짐 ✨)', mac: 'me@MacBook ~ % clear\n(화면이 깨끗해짐 ✨)' },
          tip: '화이트보드 지우개야. 지우는 건 **화면에 쓰인 글씨뿐**, 파일은 1도 안 건드려. 단축키 **Ctrl+L** 도 같은 일.'
        },
        {
          win: 'rm old-test.txt', mac: 'rm old-test.txt', say: '**⚠️ 파일 삭제 — 휴지통을 안 거쳐!**', danger: true,
          also: { win: '`del` · `Remove-Item`' },
          out: { win: 'PS C:\\Users\\me\\projects> rm old-test.txt\nPS C:\\Users\\me\\projects>', mac: 'me@MacBook projects % rm old-test.txt\nme@MacBook projects %' },
          tip: '조용하면 이미 지워진 거야. **되돌리기 버튼이 없어** (엑셀 Ctrl+Z가 안 통하는 세계). 지울 이름을 **두 번** 확인하고 Enter.'
        },
        {
          win: 'rm temp -Recurse', mac: 'rm -r temp', say: '**⚠️⚠️ 폴더를 통째로 삭제** (안에 든 것까지 전부)', danger: true,
          also: { win: '`Remove-Item temp -Recurse`' },
          out: { win: 'PS C:\\Users\\me\\projects> rm temp -Recurse\nPS C:\\Users\\me\\projects>', mac: 'me@MacBook projects % rm -r temp\nme@MacBook projects %' },
          tip: {
            win: '`-Recurse` 같은 [[flag|옵션]] = "안쪽까지 전부". 일부러 이걸 붙여야만 지워지게 한 단계 더 둔 거야.',
            mac: '`-r` [[flag|옵션]] = "안쪽까지 전부". 인터넷에서 자주 보이는 `rm -rf` 의 f는 "묻지 말고 강제로"야. **초보는 절대 따라 치지 마.**'
          }
        }
      ],
      after: '🤖 나중에 Claude Code가 `rm` 이 들어간 명령을 실행해도 되냐고 물으면, **무엇을 지우는지 꼭 읽고** 승인해. (파트 3 보안 체크리스트에서 자세히)'
    },
    {
      type: 'terminal',
      kicker: '실습 3 · 치우기',
      title: '정리 정돈 🧹',
      body: 'projects 폴더에 연습용 파일이 깔려 있어. **report-final.txt 는 절대 지우면 안 되는 보고서**야. 실수하면 ↺ 버튼으로 처음 상태로 돌아갈 수 있어 (진짜 터미널엔 이런 버튼 없음!).',
      start: 'projects',
      seed: [
        { p: 'projects/report-final.txt', c: '4분기 FX 고객 보고서 최종본\n⚠️ 지우면 큰일 나는 파일' },
        { p: 'projects/old-test.txt', c: '연습용 파일. 지워도 돼.' },
        { p: 'projects/temp/a.txt', c: '임시 파일 A' },
        { p: 'projects/temp/b.txt', c: '임시 파일 B' }
      ],
      missions: ['c-clear', 'c-rm-file', 'c-rm-dir']
    },

    /* ---------- 마무리 ---------- */
    {
      type: 'project',
      title: '버디챗 2단계: 뼈대 세우기',
      body: '방금 배운 명령으로 **버디챗의 기본 구조**를 만들어 보자. 단계마다 왼쪽 폴더 그림에 새 폴더·파일이 생겨.',
      tree: ['buddy-chat/'],
      steps: [
        { say: '지난번에 만든 버디챗 폴더로 이동. `~` 는 홈 폴더라는 뜻이야 (윈도우 PowerShell·맥 둘 다 OK).', cmd: 'cd ~/projects/buddy-chat', focus: ['buddy-chat/'] },
        { say: '채팅앱은 **앱 + 서버** 두 덩어리야. 폴더 세 개를 한 번에 만들자.\n\n- `ios` — 아이폰 앱 (내 폰에 보이는 화면)\n- `server` — 메시지를 받아서 상대에게 배달하는 컴퓨터\n- `docs` — 계획·할 일 문서\n\n윈도우는 **쉼표**, 맥은 **띄어쓰기**로 나열해.', cmd: { win: 'mkdir ios, server, docs', mac: 'mkdir ios server docs' }, add: ['buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/docs/'] },
        { say: '사람용 안내판 **README.md** 빈 파일. 내용은 "CLAUDE.md와 마크다운" 레슨에서 채울 거야.', cmd: { win: 'New-Item README.md', mac: 'touch README.md' }, add: ['buddy-chat/README.md'] },
        { say: '잘 만들어졌는지 목록 확인.', cmd: { win: 'dir', mac: 'ls' }, focus: ['buddy-chat/ios/', 'buddy-chat/server/', 'buddy-chat/docs/', 'buddy-chat/README.md'] },
        { say: '마우스로도 보고 싶으면 창으로 열기.', cmd: { win: 'explorer .', mac: 'open .' } },
        { say: '⚠️ **실전 상황:** 나중에 Claude가 "`rm -r server` 를 실행해도 될까요?" 라고 물으면? **서버 코드가 통째로 사라지는 명령**이야. 왜 지우는지 이해될 때만 승인!', focus: ['buddy-chat/server/'] }
      ],
      done: '뼈대 완성! 다음은 **도구 장보기**(winget·Homebrew)와 **CLAUDE.md 세팅**.'
    },
    {
      type: 'match',
      kicker: '복습 · 짝맞추기',
      title: '윈도우 ↔ 맥 통역하기',
      body: '같은 일을 하는 명령끼리 짝지어 봐. **왼쪽 하나 → 오른쪽 하나** 순서로 눌러.',
      labels: ['🪟 윈도우 PowerShell', '🍎 맥 터미널'],
      pairs: [
        { a: 'dir', b: 'ls', why: '목록 보기! (PowerShell은 `ls` 도 알아들어)' },
        { a: 'cls', b: 'clear', why: '화면 지우개!' },
        { a: 'explorer .', b: 'open .', why: '지금 폴더를 창으로 열기!' },
        { a: 'New-Item a.txt', b: 'touch a.txt', why: '빈 파일 만들기!' },
        { a: 'type a.txt', b: 'cat a.txt', why: '파일 읽기! (PowerShell은 `cat` 도 돼)' },
        { a: 'rm temp -Recurse', b: 'rm -r temp', why: '폴더 통째로 삭제! ⚠️' }
      ],
      done: '통역 완료! 이제 맥 설명서를 보고 윈도우에서 따라 할 수 있어 (반대도!).'
    },
    {
      type: 'typein',
      kicker: '복습 · 직접 쳐보기',
      title: '상황 보고 명령어 치기 ⌨️',
      body: '보기 없이 **직접** 쳐봐. 위 버튼으로 윈도우 ↔ 맥 기준을 바꿀 수 있어.',
      items: [
        { q: '📂 지금 폴더에 뭐가 있는지 보고 싶어.', win: ['ls', 'dir', 'gci', 'get-childitem'], mac: ['ls'], hint: '목록 = list 의 줄임말!', praise: '매일 쓰게 될 명령이야.' },
        { q: '🏗️ 새 앱용 폴더 **fx-app** 을 만들어.', win: ['mkdir fx-app', 'md fx-app'], mac: ['mkdir fx-app'], hint: '폴더 만들기 명령 + 띄어쓰기 + 이름', praise: '앱 하나 = 폴더 하나. 모든 프로젝트의 시작!' },
        { q: '📝 빈 파일 **notes.txt** 를 만들어.', win: ['new-item notes.txt', 'ni notes.txt'], mac: ['touch notes.txt'], hint: '빈 파일: 윈도우는 "새 항목", 맥은 "톡 건드리기"', praise: '빈 메모지 완성.' },
        { q: '🪟 지금 폴더를 탐색기/Finder 창으로 열어.', win: ['explorer .', 'ii .', 'invoke-item .', 'start .'], mac: ['open .'], hint: '점(.) = 지금 이 폴더', praise: '마우스 세상으로 순간이동!' },
        { q: '⬆️ 한 칸 위 폴더로 나가.', win: ['cd ..', 'cd..', 'set-location ..', 'sl ..', 'chdir ..'], mac: ['cd ..'], hint: '점 두 개!', praise: '제일 많이 치게 될 명령 TOP 3.' },
        { q: '🗑️ temp 폴더를 안에 든 것까지 통째로 지워. (연습이니까 안전해!)', win: ['rm temp -recurse', 'rm -recurse temp', 'remove-item temp -recurse', 'remove-item -recurse temp', 'rm temp -r', 'rm -r temp', 'del temp -recurse'], mac: ['rm -r temp'], hint: 'rm + "안쪽까지 전부" 옵션 (-f 는 초보 금지!)', praise: '정답! 진짜에선 이름을 두 번 확인하고 Enter.' }
      ]
    },
    {
      type: 'boss',
      kicker: '보스 퀴즈',
      title: '보스 퀴즈 👑',
      body: '5문제 중 4개 이상 맞히면 배지 획득!',
      pass: 4,
      questions: [
        { q: '터미널에서 길을 잃었어. 제일 먼저 칠 명령은?', options: ['pwd', 'rm', 'cls'], answer: 0, explain: '`pwd` = 지금 위치 확인. 길 잃으면 무조건 이것부터!' },
        { q: '맥 설명서의 `touch notes.txt` 를 윈도우 PowerShell에서 하려면?', options: ['touch notes.txt', 'New-Item notes.txt', 'open notes.txt'], answer: 1, explain: 'PowerShell엔 touch가 없어서 `New-Item` (줄여서 `ni`) 을 써.' },
        { q: '`cls` / `clear` 를 치면?', options: ['화면 글씨만 지워진다', '지금 폴더의 파일이 지워진다', '터미널이 꺼진다'], answer: 0, explain: '화이트보드 지우개! 파일은 안전해.' },
        { q: '터미널의 `rm` 으로 지운 파일은?', options: ['휴지통에 들어간다', '휴지통을 거치지 않고 바로 사라진다', '30일 뒤에 지워진다'], answer: 1, explain: '되돌리기가 없어. 그래서 지울 이름을 두 번 확인!' },
        { q: '`explorer .` / `open .` 에서 점(.)의 뜻은?', options: ['한 칸 위 폴더', '지금 이 폴더', '홈 폴더'], answer: 1, explain: '점 하나 = 지금 여기, 점 두 개 = 한 칸 위.' }
      ]
    }
  ]
};
