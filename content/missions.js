/* =========================================================
   가짜 터미널 미션
   check(s): s.cwd = 지금 폴더(배열), s.fs = 가상 폴더, s.last = 방금 친 명령
     s.last.canon 은 윈도우/맥 공통 이름: pwd, ls, cd, mkdir, touch, cat, open, clear, rm, echo
   hints: 순서대로 하나씩 공개되는 힌트 (win / mac 따로)
   ========================================================= */
window.MISSIONS = {
  'm-pwd': {
    goal: '지금 내가 어느 폴더에 있는지 확인해 봐',
    why: '길을 잃으면 제일 먼저 하는 일. "나 지금 어디야?"',
    check: function (s) { return s.last && s.last.ok && s.last.canon === 'pwd'; },
    hints: {
      win: ['"print working directory"(작업 중인 폴더 출력)의 줄임말이야.', 'pwd 라고 치고 Enter!'],
      mac: ['"print working directory"(작업 중인 폴더 출력)의 줄임말이야.', 'pwd 라고 치고 Enter!']
    }
  },
  'm-ls': {
    goal: '지금 폴더 안에 뭐가 들어 있는지 봐',
    why: '서랍을 열어서 안을 들여다보는 것.',
    check: function (s) { return s.last && s.last.ok && s.last.canon === 'ls'; },
    hints: {
      win: ['"list"(목록)의 줄임말 두 글자, 또는 "directory"의 앞 세 글자.', 'ls 또는 dir 를 쳐봐. PowerShell은 둘 다 알아들어.'],
      mac: ['"list"(목록)의 줄임말, 두 글자야.', 'ls 를 쳐봐.']
    }
  },
  'm-myapp': {
    goal: 'projects 폴더 안에 my-app 폴더를 만들고, 그 안으로 들어가기',
    why: '앞으로 앱을 만들 때마다 하게 될 첫 동작!',
    check: function (s) {
      var target = ['Users', 'me', 'projects', 'my-app'];
      var n = s.fs.find(target);
      return !!n && n.type === 'dir' && s.cwdIs(target);
    },
    hints: {
      win: ['3단계야: ① projects로 들어가기 ② my-app 만들기 ③ my-app으로 들어가기', '① cd projects', '② mkdir my-app', '③ cd my-app'],
      mac: ['3단계야: ① projects로 들어가기 ② my-app 만들기 ③ my-app으로 들어가기', '① cd projects', '② mkdir my-app', '③ cd my-app']
    }
  },

  /* ===== P1-2 기본 명령어 10개 (12개) =====
     s.at('홈 기준 경로') = 그 파일/폴더 (없으면 null), s.inHome('경로') = 지금 거기 있나? */
  // 1단계 · 둘러보기
  'c-pwd': {
    goal: '지금 위치부터 확인해',
    why: '모든 일의 시작. 지도 앱의 📍 내 위치 버튼.',
    check: function (s) { return s.last && s.last.ok && s.last.canon === 'pwd'; },
    hints: { win: ['세 글자: p·w·d', '`pwd`'], mac: ['세 글자: p·w·d', '`pwd`'] }
  },
  'c-cd-docs': {
    goal: 'Documents 폴더로 들어가',
    why: '폴더 이동 = 서랍 열고 들어가기.',
    check: function (s) { return s.inHome('Documents'); },
    hints: {
      win: ['"폴더 이동" 명령 + 띄어쓰기 + 폴더 이름', '`Doc` 까지만 치고 **Tab** 키를 눌러봐 (자동완성)', '`cd Documents`'],
      mac: ['"폴더 이동" 명령 + 띄어쓰기 + 폴더 이름', '`Doc` 까지만 치고 **Tab** 키를 눌러봐 (자동완성)', '`cd Documents`']
    }
  },
  'c-ls-docs': {
    goal: 'Documents 안에 뭐가 있는지 봐',
    why: '들어왔으면 둘러봐야지!',
    check: function (s) { return s.last && s.last.ok && s.last.canon === 'ls' && s.inHome('Documents'); },
    hints: { win: ['목록 보기 명령 (두 개 다 돼)', '`dir` 또는 `ls`'], mac: ['목록 보기 명령, 두 글자', '`ls`'] }
  },
  'c-up': {
    goal: '한 칸 위(me 폴더)로 돌아와',
    why: '들어갔으면 나올 줄도 알아야 해.',
    check: function (s) { return s.last && s.last.canon === 'cd' && s.inHome(''); },
    hints: { win: ['"한 칸 위" = 점 두 개', '`cd ..` (띄어쓰기 주의)'], mac: ['"한 칸 위" = 점 두 개', '`cd ..` (cd 와 .. 사이 띄어쓰기 필수!)'] }
  },
  // 2단계 · 만들기와 보기
  'c-cat': {
    goal: 'hello.txt 파일 내용을 읽어 봐',
    why: '파일을 열지 않고 터미널에서 바로 보기.',
    check: function (s) { return s.last && s.last.ok && s.last.canon === 'cat'; },
    hints: { win: ['고양이(cat) 같은 명령 + 파일 이름', '`cat hello.txt` (또는 `type hello.txt`)'], mac: ['고양이(cat) 같은 명령 + 파일 이름', '`cat hello.txt`'] }
  },
  'c-mk-study': {
    goal: 'projects 폴더 안에 study 폴더를 만들어',
    why: '공부 자료를 모을 방 만들기.',
    check: function (s) { var n = s.at('projects/study'); return !!n && n.type === 'dir'; },
    hints: {
      win: ['먼저 projects 로 들어가고, 거기서 폴더를 만들어', '`cd projects`', '`mkdir study`'],
      mac: ['먼저 projects 로 들어가고, 거기서 폴더를 만들어', '`cd projects`', '`mkdir study`']
    }
  },
  'c-in-study': {
    goal: '방금 만든 study 폴더로 들어가',
    why: '만들었으면 들어가서 일해야지.',
    check: function (s) { return s.inHome('projects/study'); },
    hints: { win: ['폴더 이동 명령!', '`cd study` (projects 안에 있다면)'], mac: ['폴더 이동 명령!', '`cd study` (projects 안에 있다면)'] }
  },
  'c-touch': {
    goal: 'study 안에 notes.txt 빈 파일을 만들어',
    why: '빈 메모지 한 장 꺼내기.',
    check: function (s) { var n = s.at('projects/study/notes.txt'); return !!n && n.type === 'file'; },
    hints: {
      win: ['윈도우엔 touch 가 없어! PowerShell식 이름은 "새 항목"', '`New-Item notes.txt`'],
      mac: ['"톡 건드리기"라는 뜻의 명령', '`touch notes.txt`']
    }
  },
  'c-open': {
    goal: 'study 폴더를 탐색기/Finder 창으로 열어',
    why: '터미널 ↔ 마우스 세상을 오가는 다리.',
    check: function (s) { return s.last && s.last.ok && s.last.canon === 'open' && s.inHome('projects/study'); },
    hints: { win: ['점(.) = 지금 이 폴더', '`explorer .`'], mac: ['점(.) = 지금 이 폴더', '`open .`'] }
  },
  // 3단계 · 치우기 (시작: projects 폴더, 연습용 파일이 깔려 있음)
  'c-clear': {
    goal: '화면 글씨를 싹 지워',
    why: '화이트보드 지우개. 파일은 안 지워져!',
    check: function (s) { return s.last && s.last.canon === 'clear'; },
    hints: { win: ['세 글자, c로 시작', '`cls` (또는 `clear`)'], mac: ['다섯 글자, "깨끗한"', '`clear`'] }
  },
  'c-rm-file': {
    goal: 'old-test.txt 만 지워 (report-final.txt 는 절대 지우면 안 돼!)',
    why: '진짜 터미널에선 휴지통이 없어. 이름을 두 번 확인!',
    check: function (s) { return !s.at('projects/old-test.txt') && !!s.at('projects/report-final.txt'); },
    hints: {
      win: ['먼저 `ls` 로 이름을 정확히 확인', '`rm old-test.txt`', '실수로 보고서를 지웠다면 위의 ↺ 버튼으로 처음 상태로!'],
      mac: ['먼저 `ls` 로 이름을 정확히 확인', '`rm old-test.txt`', '실수로 보고서를 지웠다면 위의 ↺ 버튼으로 처음 상태로!']
    }
  },
  'c-rm-dir': {
    goal: 'temp 폴더를 안에 든 것까지 통째로 지워',
    why: '폴더 삭제는 한 단계 더 확인하게 되어 있어.',
    check: function (s) { return !s.at('projects/temp') && !!s.at('projects/report-final.txt'); },
    hints: {
      win: ['그냥 `rm temp` 를 치면 어떻게 되는지 먼저 봐도 좋아', '"안쪽까지 전부" 옵션: -Recurse', '`rm temp -Recurse`'],
      mac: ['그냥 `rm temp` 를 치면 어떻게 되는지 먼저 봐도 좋아', '"안쪽까지 전부" 옵션: -r', '`rm -r temp`']
    }
  },

  /* ===== P4 설치 도구: winget (윈도우 고정) ===== */
  't-w-search': {
    goal: 'winget으로 Node.js를 찾아봐',
    why: '설치 전에 정확한 이름(ID)부터 확인.',
    check: function (s) { return s.last && s.last.ok && s.last.canon === 'winget' && /^(search|find)$/i.test(s.last.args[0] || ''); },
    hints: { win: ['winget + 찾기(search) + 이름', '`winget search node`'] }
  },
  't-w-install': {
    goal: 'Node.js LTS를 설치해',
    why: 'LTS = 오래 지원하는 안정판. 초보는 늘 LTS!',
    check: function (s) { return !!(s.pkg.installed.node || s.pkg.installed.nodecur); },
    hints: { win: ['`winget install node` 만 치면 후보가 여러 개라 멈출 거야. 한번 쳐봐도 좋아', 'ID로 콕 집기: --id ID -e', '`winget install --id OpenJS.NodeJS.LTS -e`'] }
  },
  't-w-check': {
    goal: '잘 깔렸는지 버전을 확인해',
    why: '버전 숫자가 나오면 = 설치 성공 증명서.',
    check: function (s) { return s.last && s.last.ok && s.last.cmd.toLowerCase() === 'node' && /^(-v|--version)$/i.test(s.last.args[0] || ''); },
    hints: { win: ['`node -v` (v = version)', '"인식되지 않습니다"가 나오면? 이 창은 설치 전에 열린 창이야', '`exit` 로 창을 새로 연 다음 `node -v`'] }
  },
  't-w-upcheck': {
    goal: '업데이트할 프로그램이 있는지 확인해',
    why: '은행 앱 업데이트처럼, 개발 도구도 가끔 챙겨줘야 해.',
    check: function (s) { return s.last && s.last.ok && s.last.canon === 'winget' && /^upgrade$/i.test(s.last.args[0] || ''); },
    hints: { win: ['winget + 업그레이드', '`winget upgrade`'] }
  },
  't-w-upall': {
    goal: '업데이트 가능한 걸 전부 업데이트해',
    why: '한 줄로 전부. 이게 패키지 관리자의 힘!',
    check: function (s) { return !!s.pkg.upgraded; },
    hints: { win: ['"전부"는 영어로 all', '`winget upgrade --all`'] }
  },

  /* ===== P4 설치 도구: Homebrew (맥 고정) ===== */
  't-m-try': {
    goal: '먼저 brew 를 쳐봐 (아직 없을 거야!)',
    why: '"command not found" = 아직 안 깔렸다는 신호. 겁먹지 않기 연습.',
    check: function (s) { return s.last && s.last.cmd === 'brew'; },
    hints: { mac: ['그냥 `brew` 네 글자만 치고 Enter'] }
  },
  't-m-install': {
    goal: 'Homebrew를 설치해 (brew.sh 공식 명령)',
    why: '맥은 패키지 관리자를 직접 한 번 깔아야 해.',
    check: function (s) { return !!s.pkg.brew; },
    hints: { mac: ['위 카드 설명의 명령을 복사해서 붙여넣어 (아래 명령을 눌러도 입력돼)', '`/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`'] }
  },
  't-m-path': {
    goal: 'Next steps 3줄로 brew를 등록해',
    why: '설치만 하고 이걸 빼먹으면 "command not found"가 계속 떠. 제일 흔한 실수!',
    check: function (s) { return !!(s.pkg.brewPath && s.pkg.brewProfile); },
    hints: { mac: ['설치 끝에 나온 Next steps 3줄을 순서대로 (아래를 눌러 입력)', '① `echo >> /Users/me/.zprofile`', '② `echo \'eval "$(/opt/homebrew/bin/brew shellenv zsh)"\' >> /Users/me/.zprofile`', '③ `eval "$(/opt/homebrew/bin/brew shellenv zsh)"`'] }
  },
  't-m-node': {
    goal: 'brew로 Node.js를 설치해',
    why: '이제 한 줄이면 끝.',
    check: function (s) { return !!s.pkg.installed.node; },
    hints: { mac: ['brew + install + 이름', '`brew install node`'] }
  },
  't-m-check': {
    goal: '잘 깔렸는지 버전을 확인해',
    why: '버전 숫자가 나오면 = 설치 성공 증명서.',
    check: function (s) { return s.last && s.last.ok && s.last.cmd === 'node' && /^(-v|--version)$/.test(s.last.args[0] || ''); },
    hints: { mac: ['`node -v` (v = version)'] }
  },

  /* ===== P4 Node · npm ===== */
  // 실습 1: 새 프로젝트 (시작: projects)
  'n-ver': {
    goal: 'Node.js와 npm이 있는지 버전부터 확인해',
    why: 'npm은 Node.js를 깔면 같이 따라와.',
    check: function (s) { return s.last && s.last.ok && /^npm(\.cmd)?$/i.test(s.last.cmd) && /^(-v|--version)$/.test(s.last.args[0] || ''); },
    hints: { win: ['이번엔 node 말고 npm 의 버전!', '`npm -v`'], mac: ['이번엔 node 말고 npm 의 버전!', '`npm -v`'] }
  },
  'n-mk': {
    goal: 'hello-node 폴더를 만들고 그 안으로 들어가',
    why: '앱 하나 = 폴더 하나. 기본 명령어 레슨 기억나지?',
    check: function (s) { return s.inHome('projects/hello-node'); },
    hints: { win: ['`mkdir hello-node`', '`cd hello-node`'], mac: ['`mkdir hello-node`', '`cd hello-node`'] }
  },
  'n-init': {
    goal: '이 폴더를 Node 프로젝트로 만들어 (package.json 생성)',
    why: 'package.json = 이 프로젝트의 "장보기 목록 + 메모장".',
    check: function (s) { var n = s.at('projects/hello-node/package.json'); return !!n && n.type === 'file'; },
    hints: { win: ['npm + 시작하다(init) + 전부 예(-y)', '`npm init -y`'], mac: ['npm + 시작하다(init) + 전부 예(-y)', '`npm init -y`'] }
  },
  'n-dayjs': {
    goal: '날짜 계산 부품 dayjs 를 설치해',
    why: '날짜 계산을 직접 짜지 않고 남이 만든 부품을 빌려 쓰기.',
    check: function (s) { var n = s.at('projects/hello-node/node_modules/dayjs'); return !!n; },
    hints: { win: ['npm + install + 부품 이름', '`npm install dayjs` (철자 주의! d·a·y·j·s)'], mac: ['npm + install + 부품 이름', '`npm install dayjs` (철자 주의! d·a·y·j·s)'] }
  },
  'n-cat': {
    goal: 'package.json 을 열어서 dayjs 가 적혔는지 봐',
    why: '설치하면 장보기 목록(dependencies)에 자동으로 적혀.',
    check: function (s) { return s.last && s.last.ok && s.last.canon === 'cat' && /package\.json$/i.test(s.last.args.join(' ')); },
    hints: { win: ['파일 읽기 명령, 기억나?', '`cat package.json`'], mac: ['파일 읽기 명령, 기억나?', '`cat package.json`'] }
  },
  // 실습 2: GitHub에서 받은 프로젝트 (시작: projects, fx-site 가 깔려 있음)
  'n-fail': {
    goal: 'fx-site 폴더로 들어가서 npm run dev 를 쳐봐 (에러가 날 거야!)',
    why: '남의 프로젝트를 받으면 제일 먼저 만나는 에러. 미리 겪어보기.',
    check: function (s) { return s.last && /^npm/i.test(s.last.cmd) && /^run$/i.test(s.last.args[0] || '') && s.last.args[1] === 'dev' && s.inHome('projects/fx-site'); },
    hints: { win: ['`cd fx-site`', '`npm run dev`'], mac: ['`cd fx-site`', '`npm run dev`'] }
  },
  'n-restore': {
    goal: 'package.json 목록대로 부품을 전부 설치해',
    why: 'node_modules 는 GitHub에 안 올라가. 받은 쪽에서 다시 채워야 해.',
    check: function (s) { return !!s.at('projects/fx-site/node_modules/vite'); },
    hints: { win: ['이름 없이 install 만!', '`npm install`'], mac: ['이름 없이 install 만!', '`npm install`'] }
  },
  'n-dev': {
    goal: '다시 npm run dev 로 사이트를 켜',
    why: 'localhost 주소가 나오면 성공. 내 컴퓨터 안에 웹사이트가 열린 거야.',
    check: function (s) { return s.last && s.last.ok && /^npm/i.test(s.last.cmd) && s.last.args[1] === 'dev'; },
    hints: { win: ['↑ 키를 누르면 아까 친 명령이 다시 나와!', '`npm run dev`'], mac: ['↑ 키를 누르면 아까 친 명령이 다시 나와!', '`npm run dev`'] }
  },

  /* ===== P1-3 경로 완전 정복 (5개) — 시작: projects/buddy-chat ===== */
  'pa-home': {
    goal: '어디에 있든 **홈 폴더**(me)로 한 번에 돌아가',
    why: '길을 잃었을 때 "집으로!" 한 마디.',
    check: function (s) {
      if (!s.last || s.last.canon !== 'cd' || !s.inHome('')) return false;
      var a = s.last.args[0];
      return a ? /^~[\\\/]?$/.test(a) : s.os === 'mac';
    },
    hints: {
      win: ['홈 폴더의 별명은 물결 모양 기호야 (숫자 1 왼쪽 키 + Shift)', '`cd ~`'],
      mac: ['홈 폴더의 별명은 물결 모양 기호야 (숫자 1 왼쪽 키 + Shift)', '`cd ~` (맥은 그냥 `cd` 만 쳐도 홈으로 가)']
    }
  },
  'pa-abs': {
    goal: '**절대경로**로 my-app 폴더에 한 번에 들어가',
    why: '맨 꼭대기부터 다 쓰면 지금 어디 있든 상관없이 도착해.',
    check: function (s) { return s.last && s.last.canon === 'cd' && s.inHome('projects/my-app') && /^([a-z]:|[\\\/])/i.test(s.last.args[0] || ''); },
    hints: {
      win: ['맨 꼭대기 **C:** 부터 시작해서 칸마다 `\\`', 'C: › Users › me › projects › my-app', '`cd C:\\Users\\me\\projects\\my-app`'],
      mac: ['맨 꼭대기 **/** 부터 시작해서 칸마다 `/`', '/ › Users › me › projects › my-app', '`cd /Users/me/projects/my-app`']
    }
  },
  'pa-up2': {
    goal: '한 줄로 **두 칸 위**(me 폴더)까지 올라가',
    why: '`cd ..` 를 두 번 치는 대신 한 번에.',
    check: function (s) { return s.last && s.last.canon === 'cd' && s.inHome('') && /^\.\.[\\\/]\.\.[\\\/]?$/.test(s.last.args[0] || ''); },
    hints: {
      win: ['`..` 를 두 번 이어 붙여. 사이엔 칸 구분 기호', '`cd ..\\..` (PowerShell은 `cd ../..` 도 알아들어)'],
      mac: ['`..` 를 두 번 이어 붙여. 사이엔 `/`', '`cd ../..`']
    }
  },
  'pa-rel': {
    goal: '**상대경로**로 Documents 안의 reports 폴더까지 한 줄로 들어가',
    why: '여러 칸도 한 번에. 지금 위치(me)부터 차례로 적으면 돼.',
    check: function (s) {
      var a = s.last && s.last.args[0] || '';
      return !!s.last && s.last.canon === 'cd' && s.inHome('Documents/reports') && !/^([a-z]:|[\\\/~])/i.test(a) && /[\\\/]/.test(a);
    },
    hints: {
      win: ['지금 me 안이야. Documents › reports 순서로, 사이엔 `\\`', '`Doc` + Tab, `\\`, `rep` + Tab 으로 치면 편해', '`cd Documents\\reports`'],
      mac: ['지금 me 안이야. Documents › reports 순서로, 사이엔 `/`', '`Doc` + Tab, `rep` + Tab 으로 치면 편해', '`cd Documents/reports`']
    }
  },
  'pa-space': {
    goal: '옆 폴더 **fx notes**(띄어쓰기 있음!)로 들어가',
    why: '띄어쓰기 있는 이름은 터미널이 두 단어로 착각해.',
    check: function (s) { return s.inHome('Documents/fx notes'); },
    hints: {
      win: ['먼저 한 칸 위(Documents)로 나가', '이름을 **따옴표**로 감싸: `"fx notes"`', '`cd ..` 다음에 `cd "fx notes"`'],
      mac: ['먼저 한 칸 위(Documents)로 나가', '이름을 **따옴표**로 감싸: `"fx notes"`', '`cd ..` 다음에 `cd "fx notes"` (`fx` + Tab 을 누르면 `fx\\ notes` 로 자동완성돼)']
    }
  },

  /* ===== P1-4 Claude Code 두 가지 사용법 (5개) — 시작: 홈, card.claude = true ===== */
  'tw-cd': {
    goal: '먼저 **버디챗 폴더**(projects/buddy-chat)로 들어가',
    why: 'Claude는 켠 폴더를 기준으로 일해. 그래서 켜기 전에 폴더부터.',
    check: function (s) { return !s.claude && s.inHome('projects/buddy-chat'); },
    hints: {
      win: ['지난 레슨의 경로 실력 발휘! 홈 기준으로 가면 한 줄', '`cd ~\\projects\\buddy-chat` (또는 `cd projects\\buddy-chat`)'],
      mac: ['지난 레슨의 경로 실력 발휘! 홈 기준으로 가면 한 줄', '`cd ~/projects/buddy-chat` (또는 `cd projects/buddy-chat`)']
    }
  },
  'tw-start': {
    goal: '여기서 **Claude Code를 켜**',
    why: '뒷문 입장! 명령은 딱 한 단어야.',
    check: function (s) { return s.claude && s.last && s.last.canon === 'claude' && s.inHome('projects/buddy-chat'); },
    hints: { win: ['프로그램 이름 그대로 쳐', '`claude`'], mac: ['프로그램 이름 그대로 쳐', '`claude`'] }
  },
  'tw-ask': {
    goal: 'Claude에게 **이 프로젝트가 뭔지** 물어봐',
    why: '공식 빠른 시작 문서가 추천하는 첫 질문이야.',
    check: function (s) { return s.last && s.last.canon === 'claude-ask'; },
    hints: { win: ['그냥 한국어로 물어보면 돼', '`이 프로젝트는 뭐야?`'], mac: ['그냥 한국어로 물어보면 돼', '`이 프로젝트는 뭐야?`'] }
  },
  'tw-exit': {
    goal: 'Claude Code를 **끄고** 터미널로 돌아와',
    why: '들어갔으면 나올 줄도 알아야지.',
    check: function (s) { return !s.claude && s.last && s.last.canon === 'claude-exit'; },
    hints: { win: ['슬래시(/)로 시작하는 명령이야', '`/exit` (또는 Ctrl+C 두 번)'], mac: ['슬래시(/)로 시작하는 명령이야', '`/exit` (또는 Ctrl+C 두 번)'] }
  },
  'tw-continue': {
    goal: '방금 대화를 **이어서** 다시 켜',
    why: '내일 다시 와서 "어제 하던 거 계속"할 때.',
    check: function (s) { return s.claude && s.last && s.last.canon === 'claude' && /^(-c|--continue)$/.test(s.last.args && s.last.args[0] || ''); },
    hints: { win: ['claude 뒤에 "continue(계속)"의 첫 글자 옵션', '`claude -c`'], mac: ['claude 뒤에 "continue(계속)"의 첫 글자 옵션', '`claude -c`'] }
  },

  /* ===== P2 권한 모드 (5개) — 시작: projects/buddy-chat, card.claude = true ===== */
  'pm-start': {
    goal: '버디챗 폴더에서 **Claude Code를 켜**',
    why: '켜면 아래 상태 줄에 지금 권한 모드가 보여.',
    check: function (s) { return s.claude && s.last && s.last.canon === 'claude'; },
    hints: { win: ['지난 레슨에서 배운 한 단어', '`claude`'], mac: ['지난 레슨에서 배운 한 단어', '`claude`'] }
  },
  'pm-approve': {
    goal: 'Claude에게 **로그인 기능을 만들어 달라고** 하고, 결재 요청에 **예**라고 답해',
    why: 'Manual 모드에선 파일을 고치기 전에 꼭 물어봐. 결재 도장 찍어 보기!',
    check: function (s) { return s.last && s.last.canon === 'claude-approve'; },
    hints: { win: ['한국어로 일을 시켜 봐: `로그인 기능 만들어줘`', '허락할지 물어보면 `1` (예)'], mac: ['한국어로 일을 시켜 봐: `로그인 기능 만들어줘`', '허락할지 물어보면 `1` (예)'] }
  },
  'pm-accept': {
    goal: '**Shift+Tab**으로 모드를 **Accept edits**로 바꿔',
    why: '파일 수정은 알아서 하게 열쇠 하나 더 주기.',
    check: function (s) { return s.claude && s.claudeMode === 'acceptEdits'; },
    hints: { win: ['Shift 키를 누른 채로 Tab (폰이면 터미널 아래 Shift+Tab 버튼)', '한 번 누르면 manual → accept edits'], mac: ['Shift 키를 누른 채로 Tab (폰이면 터미널 아래 Shift+Tab 버튼)', '한 번 누르면 manual → accept edits'] }
  },
  'pm-plan': {
    goal: '**Plan** 모드로 바꾸고 일을 시켜서 **계획서**를 받아 봐',
    why: '큰 일은 고치기 전에 계획부터 보는 게 안전해.',
    check: function (s) { return s.last && s.last.canon === 'claude-plan'; },
    hints: { win: ['Shift+Tab 한 번 더 → 상태 줄이 ⏸ plan mode on', '그다음 `로그인 기능 추가해줘`'], mac: ['Shift+Tab 한 번 더 → 상태 줄이 ⏸ plan mode on', '그다음 `로그인 기능 추가해줘`'] }
  },
  'pm-flag': {
    goal: 'Claude를 끄고, **처음부터 Plan 모드로** 다시 켜',
    why: '켤 때부터 모드를 정할 수도 있어.',
    check: function (s) { return s.claude && s.claudeMode === 'plan' && s.last && s.last.canon === 'claude'; },
    hints: { win: ['먼저 `/exit` 로 끄고, claude 뒤에 --permission-mode 옵션', '`claude --permission-mode plan`'], mac: ['먼저 `/exit` 로 끄고, claude 뒤에 --permission-mode 옵션', '`claude --permission-mode plan`'] }
  },

  /* ===== P4 Git 세이브 포인트 ① 첫 세이브 (5개) — 시작: projects/buddy-chat, card.git = true ===== */
  'gi-init': {
    goal: '버디챗 폴더에서 **Git을 시작**해 (세이브 시스템 켜기)',
    why: '폴더마다 딱 한 번. 이 폴더를 Git이 지켜보기 시작해.',
    check: function (s) { return !!s.git && s.inHome('projects/buddy-chat'); },
    hints: { win: ['git 뒤에 "시작하다(initialize)"의 앞 네 글자', '`git init`'], mac: ['git 뒤에 "시작하다(initialize)"의 앞 네 글자', '`git init`'] }
  },
  'gi-status': {
    goal: '지금 **상태**를 확인해',
    why: '빨간 파일 = 아직 한 번도 세이브 안 한 파일. 제일 많이 칠 명령이야.',
    check: function (s) { return !!s.git && s.last && s.last.sub === 'status'; },
    hints: { win: ['"상태"를 영어로', '`git status`'], mac: ['"상태"를 영어로', '`git status`'] }
  },
  'gi-add': {
    goal: '세이브할 파일을 **전부 골라** (상자에 담기)',
    why: '점(.)은 "지금 폴더 전부"라는 뜻. 경로 레슨에서 배웠지?',
    check: function (s) { return !!s.git && s.git.state.staged.length > 0 && !s.git.state.untracked.length; },
    hints: { win: ['git add 뒤에 "지금 폴더"를 뜻하는 기호 하나', '`git add .`'], mac: ['git add 뒤에 "지금 폴더"를 뜻하는 기호 하나', '`git add .`'] }
  },
  'gi-commit': {
    goal: '메모를 붙여서 **첫 세이브**를 해',
    why: '이제 언제든 이 순간으로 돌아올 수 있어.',
    check: function (s) { return !!s.git && s.git.commits.length >= 1; },
    hints: { win: ['git commit 뒤에 -m 과 따옴표 메모', '`git commit -m "첫 세이브"`'], mac: ['git commit 뒤에 -m 과 따옴표 메모', '`git commit -m "첫 세이브"`'] }
  },
  'gi-log': {
    goal: '**세이브 목록**을 한 줄씩 봐',
    why: '세이브마다 7글자 번호와 메모가 붙어 있어.',
    check: function (s) { return !!s.git && s.last && s.last.sub === 'log' && s.last.ok; },
    hints: { win: ['"기록"을 영어로 + 한 줄 옵션', '`git log --oneline`'], mac: ['"기록"을 영어로 + 한 줄 옵션', '`git log --oneline`'] }
  },

  /* ===== P4 Git 세이브 포인트 ② 망친 걸 되돌리기 (5개) — gitSeed + card.claude ===== */
  'gr-log': {
    goal: '어떤 **세이브**가 있는지 목록부터 봐',
    why: '돌아갈 곳이 있는지 먼저 확인.',
    check: function (s) { return !!s.git && s.last && s.last.sub === 'log' && s.last.ok; },
    hints: { win: ['세이브 목록 = git log, 한 줄씩은 --oneline', '`git log --oneline`'], mac: ['세이브 목록 = git log, 한 줄씩은 --oneline', '`git log --oneline`'] }
  },
  'gr-claude': {
    goal: 'Claude에게 **로그인 코드를 고쳐 달라고** 하고, 끝나면 나와',
    why: '이번엔 Claude가 고친 뒤로 앱이 망가졌다고 쳐 보자.',
    check: function (s) { return !s.claude && !!s.git && s.git.state.modified.length > 0; },
    hints: { win: ['`claude` → `로그인 고쳐줘` → 물어보면 `1` → `/exit`', '순서: `claude`, `로그인 고쳐줘`, `1`, `/exit`'], mac: ['`claude` → `로그인 고쳐줘` → 물어보면 `1` → `/exit`', '순서: `claude`, `로그인 고쳐줘`, `1`, `/exit`'] }
  },
  'gr-diff': {
    goal: '마지막 세이브와 **뭐가 달라졌는지** 줄 단위로 봐',
    why: '빨강 = 없어진 줄, 초록 = 새로 생긴 줄.',
    check: function (s) { return !!s.git && s.last && s.last.sub === 'diff' && s.git.state.modified.length > 0; },
    hints: { win: ['"차이(difference)"의 앞 네 글자', '`git diff`'], mac: ['"차이(difference)"의 앞 네 글자', '`git diff`'] }
  },
  'gr-restore': {
    goal: '망가진 파일을 **마지막 세이브 모습으로** 되돌려',
    why: '이게 Git을 쓰는 진짜 이유!',
    check: function (s) { return !!s.git && s.last && s.last.sub === 'restore' && !s.git.state.modified.length; },
    hints: { win: ['git restore 뒤에 파일 경로', '`git restore server\\login.js` (전부면 `git restore .`)'], mac: ['git restore 뒤에 파일 경로', '`git restore server/login.js` (전부면 `git restore .`)'] }
  },
  'gr-clean': {
    goal: '상태를 확인해서 **깨끗해졌는지** 봐',
    why: '"working tree clean" = 마지막 세이브와 똑같다는 뜻.',
    check: function (s) { return !!s.git && s.last && s.last.sub === 'status' && s.git.state.clean; },
    hints: { win: ['상태 보기 명령', '`git status`'], mac: ['상태 보기 명령', '`git status`'] }
  },

  /* ===== P4 GitHub 클라우드 백업 (5개) — card.machines: 윈도우 PC ↔ 맥, GitHub 흉내 me/buddy-chat ===== */
  'hb-remote': {
    goal: '윈도우 PC의 버디챗이 **GitHub와 연결돼 있는지** 확인해',
    why: 'GitHub에 빈 저장소를 만들고 연결까지는 해 둔 상태야.',
    check: function (s) { return s.os === 'win' && s.last && s.last.sub === 'remote' && s.last.ok; },
    hints: { win: ['git remote 뒤에 -v (자세히 보기)', '`git remote -v`'], mac: ['위쪽 🪟 회사 PC 버튼으로 윈도우 PC에 먼저 가', '윈도우에서 `git remote -v`'] }
  },
  'hb-push': {
    goal: '세이브를 GitHub 금고에 **처음으로 올려**',
    why: '처음 한 번은 "어디로 올릴지"까지 같이 알려 줘야 해.',
    check: function (s) { return s.os === 'win' && s.cloud >= 2; },
    hints: { win: ['git push 뒤에 -u origin main (처음 한 번만)', '`git push -u origin main`'], mac: ['위쪽 🪟 회사 PC 버튼으로 윈도우 PC에 가', '윈도우에서 `git push -u origin main`'] }
  },
  'hb-clone': {
    goal: '이제 **맥으로 이동**해서, GitHub에서 버디챗을 projects 폴더에 **통째로 받아 와**',
    why: '맥엔 버디챗이 아직 없어. 처음 한 번은 clone(복제)으로 받아.',
    check: function (s) { return s.os === 'mac' && !!s.at('projects/buddy-chat/.git'); },
    hints: { win: ['위쪽 🍎 집 맥 버튼을 눌러서 맥으로 옮겨 가', '맥에서 `cd projects` → `git clone https://github.com/me/buddy-chat.git`'], mac: ['먼저 `cd projects` 로 들어가서 git clone + 저장소 주소', '`git clone https://github.com/me/buddy-chat.git`'] }
  },
  'hb-mac-push': {
    goal: '맥에서 README를 고치고 **세이브해서 올려**',
    why: '집에서 한 일도 금고에 넣어 둬야 회사에서 이어서 할 수 있어.',
    check: function (s) { return s.os === 'mac' && s.cloud >= 3; },
    hints: { win: ['위쪽 🍎 집 맥 버튼으로 맥에 가', '맥의 buddy-chat 폴더에서 수정 → add → commit → push'], mac: ['`cd buddy-chat` → `echo 맥에서 추가 >> README.md` → `git add .`', '이어서 `git commit -m "맥에서 수정"` → `git push`'] }
  },
  'hb-pull': {
    goal: '다시 **윈도우 PC**로 가서 맥에서 올린 세이브를 **받아 와**',
    why: '다음 날 회사에 와서 제일 먼저 하는 일!',
    check: function (s) { return s.os === 'win' && !!s.git && s.cloud >= 3 && s.git.commits.length === s.cloud; },
    hints: { win: ['"당겨 오다"를 영어로', '`git pull`'], mac: ['위쪽 🪟 회사 PC 버튼으로 윈도우 PC에 돌아가', '윈도우에서 `git pull`'] }
  },

  /* ===== P3 보안 체크리스트 (7개) — ① 새 프로젝트에서 .env 숨기기 ② 이미 세이브해 버린 .env 빼기 ===== */
  'sc-status': {
    goal: '세이브 전에 **git status** 로 뭐가 올라갈지 먼저 봐',
    why: '빨간 목록에 비밀 파일(.env)이 끼어 있는지 확인하는 게 첫 습관이야.',
    check: function (s) { return !!s.git && s.last && s.last.sub === 'status'; },
    hints: { win: ['git 상태 보기', '`git status`'], mac: ['git 상태 보기', '`git status`'] }
  },
  'sc-ignore': {
    goal: '`.gitignore` 파일을 만들고 **.env 한 줄**을 적어',
    why: '그러면 git이 .env를 못 본 척해. 다 하면 git status 로 .env가 사라졌는지 확인!',
    check: function (s) {
      if (!s.git || !s.at('projects/buddy-chat/.gitignore') || !s.at('projects/buddy-chat/server/.env')) return false;
      var st = s.git.state; return st.untracked.indexOf('server/.env') < 0 && !st.staged.some(function (x) { return x.p === 'server/.env'; });
    },
    hints: { win: ['윈도우는 Add-Content 파일이름 내용 (echo > 는 글자 방식 문제로 비추천)', '`Add-Content .gitignore .env`'], mac: ['echo 내용 >> 파일이름', '`echo .env >> .gitignore`'] }
  },
  'sc-try': {
    goal: '시험 삼아 `.env` 를 **억지로 세이브 목록에 넣어 봐** (git이 막는지 확인)',
    why: '.gitignore가 제대로 일하는지 눈으로 보는 거야.',
    check: function (s) { return s.last && s.last.sub === 'add' && !s.last.ok && /\.env/.test((s.last.args || []).join(' ')); },
    hints: { win: ['git add 뒤에 .env 경로', '`git add server/.env`'], mac: ['git add 뒤에 .env 경로', '`git add server/.env`'] }
  },
  'sc-commit': {
    goal: '이제 안심하고 **전부 골라서 첫 세이브** 해',
    why: '`git add .` 은 .gitignore에 적힌 파일을 알아서 건너뛰어.',
    check: function (s) { if (!s.git || !s.git.commits.length) return false; var h = s.git.head; return h['.gitignore'] !== undefined && h['server/.env'] === undefined; },
    hints: { win: ['git add . 다음에 git commit -m', '`git add .` → `git commit -m "첫 세이브"`'], mac: ['git add . 다음에 git commit -m', '`git add .` → `git commit -m "첫 세이브"`'] }
  },
  'sc2-ignore': {
    goal: '사고 수습 1: `.gitignore` 에 **.env** 를 적어',
    why: '그런데 이미 세이브된 파일은 .gitignore만으론 안 빠져. 적고 나서 git status 를 쳐 봐.',
    check: function (s) { var n = s.at('projects/buddy-chat/.gitignore'); return !!n && /\.env/.test(n.content || ''); },
    hints: { win: ['윈도우는 Add-Content', '`Add-Content .gitignore .env`'], mac: ['echo 내용 >> 파일이름', '`echo .env >> .gitignore`'] }
  },
  'sc2-rm': {
    goal: '사고 수습 2: `.env` 를 **세이브 목록에서만** 빼 (내 컴퓨터 파일은 남기고)',
    why: '--cached = "git 기록에서만". 이게 없으면 진짜 파일까지 지워져.',
    check: function (s) { return !!s.git && s.git.state.staged.some(function (x) { return x.p === 'server/.env' && x.kind === 'deleted'; }) && !!s.at('projects/buddy-chat/server/.env'); },
    hints: { win: ['git rm --cached 뒤에 경로', '`git rm --cached server/.env`'], mac: ['git rm --cached 뒤에 경로', '`git rm --cached server/.env`'] }
  },
  'sc2-commit': {
    goal: '사고 수습 3: 고친 상태를 **세이브** 해',
    why: '이제 다음 세이브부터는 .env가 안 들어가.',
    check: function (s) { return !!s.git && s.git.commits.length >= 2 && s.git.head['server/.env'] === undefined && !!s.at('projects/buddy-chat/server/.env'); },
    hints: { win: ['add 하고 commit', '`git add .` → `git commit -m ".env 빼기"`'], mac: ['add 하고 commit', '`git add .` → `git commit -m ".env 빼기"`'] }
  },

  /* ===== P2 Plan 모드 (6개) — card.planDemo: 허점 3개 있는 계획서를 말로 다듬기 ===== */
  'pl-mode': {
    goal: 'Claude Code를 **Plan 모드로** 켜',
    why: '켠 다음 Shift+Tab으로 바꿔도 되고, 처음부터 Plan으로 켜도 돼.',
    check: function (s) { return s.claudeMode === 'plan'; },
    hints: { win: ['claude 뒤에 --permission-mode 옵션', '`claude --permission-mode plan`'], mac: ['claude 뒤에 --permission-mode 옵션', '`claude --permission-mode plan`'] }
  },
  'pl-ask': {
    goal: '**채팅방 화면**을 만들어 달라고 해',
    why: 'Plan 모드라서 파일 대신 계획서가 올 거야.',
    check: function (s) { return s.plan.shown > 0; },
    hints: { win: ['한국어로 그냥 부탁해', '`채팅방 화면 만들어줘`'], mac: ['한국어로 그냥 부탁해', '`채팅방 화면 만들어줘`'] }
  },
  'pl-scope': {
    goal: '계획서에서 **부탁하지 않은 일**을 찾아 빼 달라고 해',
    why: '난 채팅방 화면만 부탁했어. 고칠 점은 그냥 말로 하면 돼.',
    check: function (s) { return !!s.plan.fixed.scope; },
    hints: { win: ['채팅방이랑 상관없는 화면이 끼어 있어', '`로그인 화면은 빼 줘`'], mac: ['채팅방이랑 상관없는 화면이 끼어 있어', '`로그인 화면은 빼 줘`'] }
  },
  'pl-secret': {
    goal: '이번엔 **비밀이 새는 줄**을 고쳐 달라고 해',
    why: '비밀은 코드가 아니라 .env 서랍에. 지난 레슨 기억나지?',
    check: function (s) { return !!s.plan.fixed.secret; },
    hints: { win: ['비밀번호를 어디에 적는다고 했지?', '`비밀번호는 코드에 적지 말고 .env에 둬`'], mac: ['비밀번호를 어디에 적는다고 했지?', '`비밀번호는 코드에 적지 말고 .env에 둬`'] }
  },
  'pl-verify': {
    goal: '빠진 게 하나 있어. **확인하는 단계**를 넣어 달라고 해',
    why: '다 만든 뒤 뭘 보고 "됐다"고 할지 미리 정하는 거야.',
    check: function (s) { return !!s.plan.fixed.verify; },
    hints: { win: ['만든 다음 잘 되는지 어떻게 알지?', '`마지막에 확인하는 단계도 넣어줘`'], mac: ['만든 다음 잘 되는지 어떻게 알지?', '`마지막에 확인하는 단계도 넣어줘`'] }
  },
  'pl-approve': {
    goal: '이제 마음에 들어. 계획을 **승인**해',
    why: '1은 Auto로 쭉, 2는 파일마다 하나씩 확인. 아무거나 골라 봐.',
    check: function (s) { return s.last && s.last.canon === 'claude-plan-ok' && s.plan.left === 0; },
    hints: { win: ['번호 1이나 2', '`2` (계획서가 안 보이면 `/plan 채팅방 화면 만들어줘` 로 다시 받기)'], mac: ['번호 1이나 2', '`2` (계획서가 안 보이면 `/plan 채팅방 화면 만들어줘` 로 다시 받기)'] }
  },

  /* ===== P2 대화 정리 (7개) — card.deskDemo: 책상에 쌓인 대화를 요약하고, 비우고, 꺼내기 ===== */
  'cx-look': {
    goal: '책상이 **얼마나 찼는지** 확인해',
    why: '정리하기 전에 먼저 보는 거야.',
    check: function (s) { return s.last && s.last.canon === 'claude-context'; },
    hints: { win: ['슬래시(/)로 시작. 컨텍스트를 영어로', '`/context`'], mac: ['슬래시(/)로 시작. 컨텍스트를 영어로', '`/context`'] }
  },
  'cx-compact': {
    goal: '아직 로그인 일이 남았어. **정한 것은 남기고 요약**해',
    why: '그냥 요약하면 세세한 게 빠질 수 있어. 뒤에 남길 것을 적어.',
    check: function (s) { return !!s.desk && s.desk.memo === 'kept' && s.last && s.last.canon === 'claude-compact'; },
    hints: { win: ['/compact 뒤에 남길 것을 한국어로', '`/compact 로그인 화면에서 정한 것 남겨줘`'], mac: ['/compact 뒤에 남길 것을 한국어로', '`/compact 로그인 화면에서 정한 것 남겨줘`'] }
  },
  'cx-check': {
    goal: '요약한 뒤에도 기억하는지, **버튼 색**을 물어봐',
    why: '서류는 치웠지만 메모 한 장이 남아 있어.',
    check: function (s) { return s.last && s.last.canon === 'claude-remember'; },
    hints: { win: ['한국어로 그냥 물어봐', '`버튼 색 뭐로 하기로 했지?`'], mac: ['한국어로 그냥 물어봐', '`버튼 색 뭐로 하기로 했지?`'] }
  },
  'cx-clear': {
    goal: '로그인 끝! 이제 **전혀 다른 일**을 할 거야. 빈 책상에서 시작해',
    why: '하던 대화는 서랍으로 들어가. 이름을 붙이면 찾기 쉬워.',
    check: function (s) { return s.last && s.last.canon === 'claude-clear' && !!s.desk && s.desk.memo === 'none'; },
    hints: { win: ['영어로 "치우다"', '`/clear 로그인-화면`'], mac: ['영어로 "치우다"', '`/clear 로그인-화면`'] }
  },
  'cx-gone': {
    goal: '**버튼 색**을 다시 물어봐',
    why: '아까랑 똑같은 질문이야. 대답이 어떻게 달라질까?',
    check: function (s) { return s.last && s.last.canon === 'claude-forgot'; },
    hints: { win: ['아까 한 질문 그대로 (처음 상태로 돌렸다면 /clear 먼저)', '`버튼 색 뭐로 하기로 했지?`'], mac: ['아까 한 질문 그대로 (처음 상태로 돌렸다면 /clear 먼저)', '`버튼 색 뭐로 하기로 했지?`'] }
  },
  'cx-rule': {
    goal: '이번엔 CLAUDE.md에 있는 걸 물어봐. **세이브 메모는 무슨 말로 써?**',
    why: '책상을 비웠는데 이건 알까?',
    check: function (s) { return s.last && s.last.canon === 'claude-rule'; },
    hints: { win: ['세이브 메모(커밋) 규칙을 물어봐', '`세이브 메모는 무슨 말로 써?`'], mac: ['세이브 메모(커밋) 규칙을 물어봐', '`세이브 메모는 무슨 말로 써?`'] }
  },
  'cx-resume': {
    goal: '서랍에서 **로그인 대화를 다시 꺼내**',
    why: '목록이 뜨면 번호를 골라.',
    check: function (s) { return s.last && s.last.canon === 'claude-resumed' && !!s.desk && s.desk.memo !== 'none'; },
    hints: { win: ['영어로 "이어서 하다"', '`/resume` 치고 → `1`'], mac: ['영어로 "이어서 하다"', '`/resume` 치고 → `1`'] }
  },

  /* ===== P2 되돌리기 (7개) — card.rewindDemo + card.git: /rewind 로 살리고, 못 살리는 건 git으로 ===== */
  'rw-ask': {
    goal: 'Claude에게 **로그인 화면을 더 예쁘게** 해 달라고 해',
    why: '일부러 애매하게 부탁하는 거야. 미리보기를 잘 봐!',
    check: function (s) { return s.last && s.last.canon === 'claude-edit' && /노란/.test((s.at('projects/buddy-chat/ios/LoginView.swift') || {}).content || ''); },
    hints: { win: ['한국어로 그냥 부탁해', '`로그인 화면 더 예쁘게 해줘`'], mac: ['한국어로 그냥 부탁해', '`로그인 화면 더 예쁘게 해줘`'] }
  },
  'rw-open': {
    goal: '으악, 이게 뭐야. **되감기 메뉴**를 열어',
    why: '부탁하기 직전의 모습이 자동으로 남아 있어.',
    check: function (s) { return s.last && s.last.canon === 'claude-rw-open'; },
    hints: { win: ['/ 로 시작. "되감다"를 영어로', '`/rewind` (또는 빈 입력칸에서 Esc 두 번)'], mac: ['/ 로 시작. "되감다"를 영어로', '`/rewind` (또는 빈 입력칸에서 Esc 두 번)'] }
  },
  'rw-both': {
    goal: '방금 부탁을 고르고 **코드와 대화 둘 다** 되돌려',
    why: '번호를 두 번 골라. 어느 부탁인지, 그다음 뭘 되돌릴지.',
    check: function (s) { return !!s.rw && !s.rw.list.length && !!s.last && /^claude-rewound/.test(s.last.canon) && !/노란/.test((s.at('projects/buddy-chat/ios/LoginView.swift') || {}).content || ''); },
    hints: { win: ['목록에서 1번, 그다음 "둘 다"', '`1` 을 두 번 (메뉴가 안 보이면 /rewind 부터)'], mac: ['목록에서 1번, 그다음 "둘 다"', '`1` 을 두 번 (메뉴가 안 보이면 /rewind 부터)'] }
  },
  'rw-again': {
    goal: '아까 부탁이 입력칸에 돌아왔지? 지우고 **콕 집어서** 다시 부탁해. 버튼만 초록색으로!',
    why: '애매한 부탁은 애매한 결과. 바꿀 것과 그대로 둘 것을 말해.',
    check: function (s) { return /초록/.test((s.at('projects/buddy-chat/ios/LoginView.swift') || {}).content || ''); },
    hints: { win: ['색깔을 정확히 말해', '`버튼만 초록색으로 바꾸고 나머지는 그대로 둬`'], mac: ['색깔을 정확히 말해', '`버튼만 초록색으로 바꾸고 나머지는 그대로 둬`'] }
  },
  'rw-cmd': {
    goal: '이번엔 사고를 쳐 보자. **안 쓰는 파일을 정리**해 달라고 하고 허락해',
    why: '허락 창에 나온 게 "명령"이라는 걸 봐 둬. 폴더 그림에서 docs 를 지켜봐.',
    check: function (s) { return !!s.last && s.last.canon === 'claude-cmd-ran' && !s.at('projects/buddy-chat/docs/ideas.md'); },
    hints: { win: ['정리해 달라고 한 다음 1', '`안 쓰는 파일 정리해줘` 치고 → `1`'], mac: ['정리해 달라고 한 다음 1', '`안 쓰는 파일 정리해줘` 치고 → `1`'] }
  },
  'rw-limit': {
    goal: '앗, 내 아이디어 메모였는데! **/rewind** 를 열고 방금 부탁(파일 정리)을 골라 봐',
    why: '메뉴에 "코드 되돌리기"가 있는지 잘 봐.',
    check: function (s) { return !!s.last && s.last.canon === 'claude-rw-nocode'; },
    hints: { win: ['/rewind 치고 파일 정리 부탁의 번호', '`/rewind` 치고 → `2` ("바뀐 파일 없음"이라고 적힌 번호)'], mac: ['/rewind 치고 파일 정리 부탁의 번호', '`/rewind` 치고 → `2` ("바뀐 파일 없음"이라고 적힌 번호)'] }
  },
  'rw-git': {
    goal: '되돌릴 코드가 없대. 그럼 Git! Claude를 끄고 **docs/ideas.md 를 세이브에서** 꺼내',
    why: '먼저 /exit 로 나가야 터미널 명령을 칠 수 있어.',
    check: function (s) { return !!s.last && s.last.sub === 'restore' && !!s.at('projects/buddy-chat/docs/ideas.md'); },
    hints: { win: ['/exit 다음에 git restore', '`/exit` 치고 → `git restore docs\\ideas.md`'], mac: ['/exit 다음에 git restore', '`/exit` 치고 → `git restore docs/ideas.md`'] }
  },

  /* ===== P2 슬래시 커맨드 (6개) — card.slashDemo: / 메뉴에서 고르고, 나만의 명령 만들기 ===== */
  'sl-menu': {
    goal: '입력칸에 **/** 한 글자만 쳐 봐 (Enter 없이)',
    why: '명령 목록이 떠. 쭉 훑어봐.',
    check: function (s) { return !!s.last && s.last.canon === 'claude-menu'; },
    hints: { win: ['물음표 키에 같이 있는 글자', '`/`'], mac: ['물음표 키에 같이 있는 글자', '`/`'] }
  },
  'sl-pick': {
    goal: '**/us** 까지만 치고 Enter! 사용량 명령을 불러',
    why: '끝까지 안 쳐도 맨 위에 강조된 명령이 실행돼.',
    check: function (s) { return !!s.last && s.last.canon === 'claude-usage'; },
    hints: { win: ['세 글자만: / u s', '`/us`'], mac: ['세 글자만: / u s', '`/us`'] }
  },
  'sl-typo': {
    goal: '이번엔 일부러 틀려 봐. **/halp** 치고 Enter',
    why: '틀려도 괜찮다는 걸 몸으로 확인하기.',
    check: function (s) { return !!s.last && s.last.canon === 'claude-unknown'; },
    hints: { win: ['help 를 틀리게', '`/halp`'], mac: ['help 를 틀리게', '`/halp`'] }
  },
  'sl-make': {
    goal: 'Claude에게 **쉽게 설명해 주는 /easy 명령을 만들어** 달라고 하고 허락해',
    why: '허락하기 전에 파일 내용을 읽어 봐. 그냥 부탁하는 글이야.',
    check: function (s) { return !!s.at('projects/buddy-chat/.claude/skills/easy/SKILL.md'); },
    hints: { win: ['말로 부탁한 다음 1', '`쉽게 설명해 주는 easy 명령 만들어줘` 치고 → `1`'], mac: ['말로 부탁한 다음 1', '`쉽게 설명해 주는 easy 명령 만들어줘` 치고 → `1`'] }
  },
  'sl-use': {
    goal: '새 버튼을 써 보자! /easy 뒤에 **궁금한 말**을 붙여',
    why: '로그인, git, 서버, API 중에 골라 봐.',
    check: function (s) { return !!s.last && s.last.canon === 'claude-mine' && s.last.ok; },
    hints: { win: ['/easy 한 칸 띄고 단어', '`/easy 로그인`'], mac: ['/easy 한 칸 띄고 단어', '`/easy 로그인`'] }
  },
  'sl-file': {
    goal: '버튼의 정체를 확인해. Claude를 끄고 **SKILL.md 를 열어 봐**',
    why: '먼저 /exit. 그다음 파일 보는 명령은 cat 이었지?',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'cat' && /skill\.md$/i.test(s.last.args[0] || ''); },
    hints: { win: ['/exit 다음에 cat 과 경로', '`/exit` 치고 → `cat .claude\\skills\\easy\\SKILL.md`'], mac: ['/exit 다음에 cat 과 경로', '`/exit` 치고 → `cat .claude/skills/easy/SKILL.md`'] }
  },

  /* ===== P2 스킬 (7개) — card.skillDemo: 설명 한 줄을 고쳐서 스킬이 스스로 켜지게 만들기 ===== */
  'sk-list': {
    goal: 'Claude에게 **무슨 스킬이 있는지** 물어봐',
    why: '설명 한 줄을 잘 봐. 이것만 보고 언제 쓰는지 알 수 있을까?',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'skill-list'; },
    hints: { win: ['말로 물어보면 돼', '`무슨 스킬 있어?`'], mac: ['말로 물어보면 돼', '`무슨 스킬 있어?`'] }
  },
  'sk-miss': {
    goal: '**로그인 실패했을 때 보여 줄 문구**를 써 달라고 해',
    why: '스킬 이름은 말하지 말고 평소처럼 부탁해 봐.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'skill-miss'; },
    hints: { win: ['문구를 써 줘, 라고 부탁', '`로그인 실패했을 때 보여줄 문구 써줘`'], mac: ['문구를 써 줘, 라고 부탁', '`로그인 실패했을 때 보여줄 문구 써줘`'] }
  },
  'sk-fix': {
    goal: '안 꺼냈네! **스킬 설명을 구체적으로 고쳐** 달라고 하고 허락해',
    why: '빨간 줄이 초록 줄로 바뀌어. 뭐가 달라졌는지 읽어 봐.',
    check: function (s) { return /^description: 버디챗/m.test((s.at('projects/buddy-chat/.claude/skills/buddy-copy/SKILL.md') || {}).content || ''); },
    hints: { win: ['부탁한 다음 1', '`스킬 설명을 구체적으로 고쳐줘` 치고 → `1`'], mac: ['부탁한 다음 1', '`스킬 설명을 구체적으로 고쳐줘` 치고 → `1`'] }
  },
  'sk-off': {
    goal: '이번엔 상관없는 걸 물어봐. **서버 켜는 법!**',
    why: '스킬이 필요 없을 땐 책상에 안 올라와야 정상이야.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'claude-noskill'; },
    hints: { win: ['서버를 어떻게 켜는지 물어봐', '`서버 켜는 법 알려줘`'], mac: ['서버를 어떻게 켜는지 물어봐', '`서버 켜는 법 알려줘`'] }
  },
  'sk-auto': {
    goal: '아까 그 부탁을 **똑같이 다시** 해 봐',
    why: '이번엔 말투가 달라질 거야. 책상도 봐!',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'skill-auto'; },
    hints: { win: ['로그인 실패 문구를 다시 부탁', '`로그인 실패했을 때 보여줄 문구 써줘`'], mac: ['로그인 실패 문구를 다시 부탁', '`로그인 실패했을 때 보여줄 문구 써줘`'] }
  },
  'sk-split': {
    goal: '좋은 예시를 **examples.md 파일로 따로** 만들어 달라고 해',
    why: 'SKILL.md 는 짧게, 긴 예시는 옆 파일로.',
    check: function (s) { return !!s.at('projects/buddy-chat/.claude/skills/buddy-copy/examples.md'); },
    hints: { win: ['부탁한 다음 1', '`좋은 예시를 examples.md 파일로 따로 빼줘` 치고 → `1`'], mac: ['부탁한 다음 1', '`좋은 예시를 examples.md 파일로 따로 빼줘` 치고 → `1`'] }
  },
  'sk-direct': {
    goal: '마지막! 스킬을 **/ 로 직접** 불러서 친구가 없을 때 문구를 받아',
    why: 'Claude가 놓칠 때 쓰는 확실한 방법이야.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'skill-direct'; },
    hints: { win: ['/buddy-copy 한 칸 띄고 할 말', '`/buddy-copy 친구가 없을 때`'], mac: ['/buddy-copy 한 칸 띄고 할 말', '`/buddy-copy 친구가 없을 때`'] }
  },

  /* ===== P2 훅 (7개) — card.hookDemo: 센서 없이 사고를 겪고, 막는 훅과 알림 훅 달기 ===== */
  'hk-list': {
    goal: '지금 달려 있는 훅을 확인해. **/hooks**',
    why: '아직 하나도 없을 거야.',
    check: function (s) { return !!s.last && s.last.ok && ['hook-list', 'hook-list2'].indexOf(s.last.canon) >= 0; },
    hints: { win: ['훅은 영어로 hook, 여러 개니까 s', '`/hooks`'], mac: ['훅은 영어로 hook, 여러 개니까 s', '`/hooks`'] }
  },
  'hk-forget': {
    goal: '센서 없이 맡겨 보자. **서버 포트를 4000으로** 바꿔 달라고 해',
    why: '포트는 서버의 방 번호야. 어떤 파일이 바뀌는지 잘 봐.',
    check: function (s) { return !!s.last && s.last.ok && ['hook-forget', 'hook-block'].indexOf(s.last.canon) >= 0; },
    hints: { win: ['포트 번호를 바꿔 달라고 말해', '`서버 포트를 4000으로 바꿔줘`'], mac: ['포트 번호를 바꿔 달라고 말해', '`서버 포트를 4000으로 바꿔줘`'] }
  },
  'hk-guard': {
    goal: '사고 났다! **.env를 고치려고 하면 막는 훅**을 만들어 달라고 하고 허락해',
    why: '허락하기 전에 언제, 무엇일 때, 무엇을 하는지 찾아봐.',
    check: function (s) { return /PreToolUse/.test((s.at('projects/buddy-chat/.claude/settings.json') || {}).content || ''); },
    hints: { win: ['부탁한 다음 1', '`.env를 고치려고 하면 막는 훅 만들어줘` 치고 → `1`'], mac: ['부탁한 다음 1', '`.env를 고치려고 하면 막는 훅 만들어줘` 치고 → `1`'] }
  },
  'hk-block': {
    goal: '같은 부탁을 다시! 이번엔 **포트를 5000으로**',
    why: '센서 현황판이 초록색으로 켜질 거야.',
    check: function (s) { return !!s.last && s.last.ok && ['hook-block'].indexOf(s.last.canon) >= 0; },
    hints: { win: ['번호만 바꿔서 다시 부탁', '`서버 포트를 5000으로 바꿔줘`'], mac: ['번호만 바꿔서 다시 부탁', '`서버 포트를 5000으로 바꿔줘`'] }
  },
  'hk-alarm': {
    goal: '이번엔 **허락을 기다릴 때 알림을 띄우는 훅**을 만들어 줘',
    why: '윈도우와 맥은 알림을 띄우는 command가 서로 달라. 그래서 컴퓨터마다 따로 달아.',
    check: function (s) { return /Notification/.test((s.at('.claude/settings.json') || {}).content || ''); },
    hints: { win: ['부탁한 다음 1', '`허락을 기다릴 때 알림 띄우는 훅 만들어줘` 치고 → `1`'], mac: ['부탁한 다음 1', '`허락을 기다릴 때 알림 띄우는 훅 만들어줘` 치고 → `1`'] }
  },
  'hk-ring': {
    goal: '알림을 울려 보자. **서버를 켜 달라**고 해',
    why: '명령을 실행하려면 허락이 필요하니까, 기다리게 될 거야.',
    check: function (s) { return !!s.last && s.last.ok && ['hook-ring'].indexOf(s.last.canon) >= 0; },
    hints: { win: ['서버를 켜 달라고 부탁', '`서버 켜줘`'], mac: ['서버를 켜 달라고 부탁', '`서버 켜줘`'] }
  },
  'hk-list2': {
    goal: '마지막으로 **훅 목록**을 다시 확인해',
    why: '두 개가 보이면 설치 끝!',
    check: function (s) { return !!s.last && s.last.ok && ['hook-list2'].indexOf(s.last.canon) >= 0; },
    hints: { win: ['처음에 친 명령', '`/hooks`'], mac: ['처음에 친 명령', '`/hooks`'] }
  },

  /* ===== P2 CLI 활용 (7개) — card.cliDemo: 옵션 붙여 켜기, -p, | 와 > ===== */
  'cl-name': {
    goal: '새 대화를 **로그인** 이라는 이름표를 달고 켜 봐',
    why: '서랍에 이름 없는 대화가 두 개나 있지? 이름이 없으면 나중에 못 찾아.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'cli-open' && !!s.last.sub && s.last.sub.name === '로그인'; },
    hints: { win: ['name의 첫 글자 옵션', '`claude -n 로그인`'], mac: ['name의 첫 글자 옵션', '`claude -n 로그인`'] }
  },
  'cl-resume': {
    goal: '껐다가, **로그인** 대화를 이름으로 불러서 이어 켜 봐',
    why: '먼저 /exit 로 나와야 터미널 명령을 칠 수 있어.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'cli-open' && !!s.last.sub && s.last.sub.resumed === '로그인'; },
    hints: { win: ['/exit 다음에 resume의 첫 글자', '`/exit` 치고 → `claude -r 로그인`'], mac: ['/exit 다음에 resume의 첫 글자', '`/exit` 치고 → `claude -r 로그인`'] }
  },
  'cl-mix': {
    goal: '옵션 두 개를 같이! **채팅방** 이름표를 달고 **Plan 모드**로 켜',
    why: '순서는 상관없어. 끄고 나서 쳐 봐.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'cli-open' && !!s.last.sub && s.last.sub.name === '채팅방' && s.last.sub.mode === 'plan'; },
    hints: { win: ['-n 과 --permission-mode 를 나란히', '`/exit` 치고 → `claude -n 채팅방 --permission-mode plan`'], mac: ['-n 과 --permission-mode 를 나란히', '`/exit` 치고 → `claude -n 채팅방 --permission-mode plan`'] }
  },
  'cl-ask': {
    goal: '이번엔 포장! 대화창을 열지 말고 **memo.txt 를 읽고 정리해 달라고** 해',
    why: '한글 파일은 이렇게 이름을 말로 알려 주면 안 깨져.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'claude-print' && !!s.last.sub && s.last.sub.file === 'memo.txt'; },
    hints: { win: ['/exit 다음에 -p 와 따옴표 질문', '`/exit` 치고 → `claude -p "memo.txt 읽고 정리해줘"`'], mac: ['/exit 다음에 -p 와 따옴표 질문', '`/exit` 치고 → `claude -p "memo.txt 읽고 정리해줘"`'] }
  },
  'cl-model': {
    goal: '가벼운 질문은 가벼운 모델로. **haiku** 로 켜 봐',
    why: '이번 대화만 바뀌고, 다음엔 원래대로 돌아와.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'cli-open' && !!s.last.sub && /haiku/i.test(s.last.sub.model || ''); },
    hints: { win: ['model 은 긴 이름이라 - 가 두 개', '`claude --model haiku`'], mac: ['model 은 긴 이름이라 - 가 두 개', '`claude --model haiku`'] }
  },
  'cl-pipe': {
    goal: '**error.txt 내용을 넘겨서** 원인을 물어봐',
    why: 'cat 으로 꺼내고, | 로 넘기고, claude -p 로 묻기. | 는 보통 Enter 근처 \\ 키에 있어 (Shift와 같이).',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'claude-print' && !!s.last.sub && s.last.sub.piped && !s.last.sub.broken; },
    hints: { win: ['/exit 다음에 cat 파일 | claude -p', '`/exit` 치고 → `cat error.txt | claude -p "원인 알려줘"`'], mac: ['/exit 다음에 cat 파일 | claude -p', '`/exit` 치고 → `cat error.txt | claude -p "원인 알려줘"`'] }
  },
  'cl-save': {
    goal: '마지막! 물어본 답을 **원인.md 파일로 저장**해',
    why: '화면에 안 나와도 놀라지 마. 윈도우는 한글이 깨질 수 있는데, 그러면 연습장이 알려 주는 한 줄을 먼저 치고 다시 저장해.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'claude-print' && !!s.last.sub && !!s.last.sub.saved && !s.last.sub.garbled && /\.md$/i.test(s.last.sub.saved); },
    hints: { win: ['맨 뒤에 > 파일이름. 깨지면 알려 준 한 줄부터', '`[Console]::OutputEncoding=[Text.Encoding]::UTF8` 치고 → `claude -p "error.txt 원인 알려줘" > 원인.md`'], mac: ['맨 뒤에 > 파일이름', '`claude -p "error.txt 원인 알려줘" > 원인.md`'] }
  },

  /* ===== P2 MCP (7개) — card.mcpDemo: 꽂기, 상태 보기, 로그인, 허락, 뽑기 ===== */
  'mc-add': {
    goal: '**claude-code-docs** 서버를 꽂아 봐',
    why: 'Claude Code 공식 설명서야. 로그인이 없어서 첫 연습에 좋아. 주소는 옆의 주소 메모에!',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'mcp-add' && s.last.sub.known === 'claude-code-docs'; },
    hints: { win: ['claude mcp add --transport http 이름 주소', '`claude mcp add --transport http claude-code-docs https://code.claude.com/docs/mcp`'], mac: ['claude mcp add --transport http 이름 주소', '`claude mcp add --transport http claude-code-docs https://code.claude.com/docs/mcp`'] }
  },
  'mc-list': {
    goal: '잘 꽂혔는지 **목록**을 봐',
    why: '꽂았다는 말만 믿지 말고 상태를 확인하는 습관.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'mcp-list' && s.last.sub.good > 0; },
    hints: { win: ['add 자리에 list', '`claude mcp list`'], mac: ['add 자리에 list', '`claude mcp list`'] }
  },
  'mc-ask': {
    goal: 'Claude를 켜고 **공식 문서에서 MCP가 뭔지 찾아 달라고** 한 다음 허락해',
    why: '답 위에 서버 이름이 나와. 기억으로 한 말이 아니라 진짜 찾아본 거라는 표시야.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'mcp-use' && s.last.sub.n === 'claude-code-docs'; },
    hints: { win: ['claude 로 켜고, 말에 "문서"를 넣어 봐', '`claude` → `문서에서 MCP가 뭔지 찾아줘` → `1`'], mac: ['claude 로 켜고, 말에 "문서"를 넣어 봐', '`claude` → `문서에서 MCP가 뭔지 찾아줘` → `1`'] }
  },
  'mc-notion': {
    goal: '나가서 **notion** 도 꽂아 봐',
    why: '대화 중에는 못 꽂아. 먼저 /exit!',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'mcp-add' && s.last.sub.known === 'notion'; },
    hints: { win: ['/exit 다음에 아까와 똑같이. 이름과 주소만 바꿔', '`/exit` → `claude mcp add --transport http notion https://mcp.notion.com/mcp`'], mac: ['/exit 다음에 아까와 똑같이. 이름과 주소만 바꿔', '`/exit` → `claude mcp add --transport http notion https://mcp.notion.com/mcp`'] }
  },
  'mc-login': {
    goal: '다시 켜고 **notion 에 로그인**해',
    why: '노션은 내 계정이 필요해. 열린 주소가 진짜 노션인지 꼭 보고.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'mcp-login' && !!s.last.sub && s.last.sub.n === 'notion'; },
    hints: { win: ['Claude 안에서 /mcp, 그다음 번호', '`claude` → `/mcp` → `2` → `1`'], mac: ['Claude 안에서 /mcp, 그다음 번호', '`claude` → `/mcp` → `2` → `1`'] }
  },
  'mc-read': {
    goal: '**노션에서 할 일을 읽어 오라고** 하고 허락해',
    why: '복사해서 붙여 넣던 일이 말 한마디로!',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'mcp-use' && s.last.sub.n === 'notion'; },
    hints: { win: ['말에 "노션"을 넣어 부탁해', '`노션에서 할 일 읽어줘` → `1`'], mac: ['말에 "노션"을 넣어 부탁해', '`노션에서 할 일 읽어줘` → `1`'] }
  },
  'mc-remove': {
    goal: '다 썼으면 정리! 서버를 **하나 뽑아** 봐',
    why: '안 쓰는 플러그는 뽑아 두는 게 안전해.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'mcp-remove'; },
    hints: { win: ['/exit 다음에 claude mcp remove 이름', '`/exit` → `claude mcp remove claude-code-docs`'], mac: ['/exit 다음에 claude mcp remove 이름', '`/exit` → `claude mcp remove claude-code-docs`'] }
  },

  /* ===== P2 서브에이전트 (7개) — card.agentDemo: 직접 시키기와 맡기기, 직원 만들기, 동시에 ===== */
  'sa-self': {
    goal: 'Claude를 켜고 **로그인 관련 파일을 찾아 달라고** 해 봐',
    why: '먼저 직접 시켜 보자. 옆의 책상이 얼마나 차는지 잘 봐.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'agent-self'; },
    hints: { win: ['claude 로 켜고, 평소처럼 말로 부탁해', '`claude` → `로그인 관련 파일 전부 찾아줘`'], mac: ['claude 로 켜고, 평소처럼 말로 부탁해', '`claude` → `로그인 관련 파일 전부 찾아줘`'] }
  },
  'sa-ask': {
    goal: '책상을 비우고, 같은 일을 **서브에이전트에게** 맡겨',
    why: '이번엔 서류가 직원 책상에 쌓여.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'agent-start' && s.last.sub.n === 'Explore'; },
    hints: { win: ['/clear 다음에, 말에 "서브에이전트에게"를 넣어', '`/clear` → `서브에이전트에게 로그인 관련 파일을 찾아 달라고 해줘`'], mac: ['/clear 다음에, 말에 "서브에이전트에게"를 넣어', '`/clear` → `서브에이전트에게 로그인 관련 파일을 찾아 달라고 해줘`'] }
  },
  'sa-while': {
    goal: '직원이 일하는 동안 **서버 포트가 몇 번인지** 물어봐',
    why: '기다릴 필요 없어. 대답을 듣고 있으면 보고서가 와.',
    check: function (s) { return !!s.last && s.last.ok && !!s.last.sub && !!s.last.sub.meanwhile; },
    hints: { win: ['직원이 "일하는 중"일 때 다른 걸 물어. 아무도 없으면 다시 맡기고', '`서버 포트가 몇 번이야?`'], mac: ['직원이 "일하는 중"일 때 다른 걸 물어. 아무도 없으면 다시 맡기고', '`서버 포트가 몇 번이야?`'] }
  },
  'sa-make': {
    goal: '**읽기만 하는 검토 담당** 서브에이전트를 만들어 달라고 해',
    why: '자주 맡길 일이면 전용 직원을 두는 게 편해. 창에서 tools 줄을 꼭 읽어 봐.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'agent-made'; },
    hints: { win: ['"검토 담당 서브에이전트 만들어줘", 그다음 번호로 승인', '`읽기만 하는 검토 담당 서브에이전트 만들어줘` → `1`'], mac: ['"검토 담당 서브에이전트 만들어줘", 그다음 번호로 승인', '`읽기만 하는 검토 담당 서브에이전트 만들어줘` → `1`'] }
  },
  'sa-review': {
    goal: '**reviewer** 에게 로그인 코드를 검토시켜',
    why: '코드를 만든 과정을 못 본 새 눈이라 실수를 잘 찾아.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'agent-start' && s.last.sub.n === 'reviewer'; },
    hints: { win: ['이름을 말하면서 검토를 부탁해', '`reviewer에게 로그인 코드 검토시켜줘`'], mac: ['이름을 말하면서 검토를 부탁해', '`reviewer에게 로그인 코드 검토시켜줘`'] }
  },
  'sa-limit': {
    goal: '보고서를 읽고, **reviewer 에게 고쳐 달라고** 해 봐',
    why: '읽는 도구만 준 직원에게 고치라고 하면 어떻게 될까?',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'agent-fixed' && s.last.sub.limit; },
    hints: { win: ['이름을 넣어서 "고쳐 달라고 해줘", 그다음 번호', '`reviewer에게 고쳐 달라고 해줘` → `1`'], mac: ['이름을 넣어서 "고쳐 달라고 해줘", 그다음 번호', '`reviewer에게 고쳐 달라고 해줘` → `1`'] }
  },
  'sa-team': {
    goal: 'iOS, 서버, 문서를 **세 명이 동시에** 살펴보게 해',
    why: '서로 상관없는 일은 나누면 빨리 끝나.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'agent-team'; },
    hints: { win: ['"세 명이 나눠서 동시에"를 넣어 봐', '`iOS, 서버, 문서를 서브에이전트 세 명이 나눠서 동시에 살펴봐줘`'], mac: ['"세 명이 나눠서 동시에"를 넣어 봐', '`iOS, 서버, 문서를 서브에이전트 세 명이 나눠서 동시에 살펴봐줘`'] }
  },

  /* ===== P2 플러그인 (7개) — card.pluginDemo: 열어 보기, 설치, 쓰기, 목록, 끄기, 빼기 ===== */
  'pg-open': {
    goal: 'Claude를 켜고 `/plugin` 목록에서 **commit-commands** 상자를 열어 봐',
    why: '고르기만 해서는 설치되지 않아. 안에 뭐가 들었는지 먼저 보는 거야.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'plug-detail' && s.last.sub.n === 'commit-commands'; },
    hints: { win: ['claude 로 켜고 /plugin, 그다음 번호', '`claude` → `/plugin` → `1`'], mac: ['claude 로 켜고 /plugin, 그다음 번호', '`claude` → `/plugin` → `1`'] }
  },
  'pg-install': {
    goal: '내용물을 읽었으면 **나만, 모든 프로젝트에서** 쓰게 설치해',
    why: '명령 세 개뿐이고 훅은 없네. 만든 곳도 Anthropic이야.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'plug-install' && s.last.sub.n === 'commit-commands' && s.last.sub.scope === 'user'; },
    hints: { win: ['설치 창이 떠 있으면 번호만. 닫혔으면 이름만 쳐서 다시 열어. 다른 범위로 설치했다면 빼고 다시', '`/plugin install commit-commands` → `1`'], mac: ['설치 창이 떠 있으면 번호만. 닫혔으면 이름만 쳐서 다시 열어', '`/plugin install commit-commands` → `1`'] }
  },
  'pg-use': {
    goal: '새로 생긴 **commit 명령**을 써 봐',
    why: '상자에 든 명령은 앞에 상자 이름이 붙어. 옆의 그림에 적혀 있어.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'plug-use' && s.last.sub.n === 'commit-commands'; },
    hints: { win: ['/상자이름:명령이름', '`/commit-commands:commit`'], mac: ['/상자이름:명령이름', '`/commit-commands:commit`'] }
  },
  'pg-list': {
    goal: '나가서 **설치한 플러그인 목록**을 봐',
    why: '뭐가 깔려 있는지 가끔 확인하는 습관!',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'plug-list' && s.last.sub.n > 0; },
    hints: { win: ['/exit 다음에 claude plugin 으로 시작하는 명령', '`/exit` → `claude plugin list`'], mac: ['/exit 다음에 claude plugin 으로 시작하는 명령', '`/exit` → `claude plugin list`'] }
  },
  'pg-details': {
    goal: '상자의 **내용물과 차지하는 자리**를 자세히 봐',
    why: 'Always-on 은 안 써도 매번 책상에 올라오는 양이야.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'plug-details'; },
    hints: { win: ['list 자리에 details, 그 뒤에 이름', '`claude plugin details commit-commands`'], mac: ['list 자리에 details, 그 뒤에 이름', '`claude plugin details commit-commands`'] }
  },
  'pg-off': {
    goal: '당분간 안 쓸 거야. 빼지 말고 **꺼 둬**',
    why: '꺼 두면 책상 자리도 안 차지해.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'plug-off'; },
    hints: { win: ['끄기는 disable', '`claude plugin disable commit-commands`'], mac: ['끄기는 disable', '`claude plugin disable commit-commands`'] }
  },
  'pg-remove': {
    goal: '이제 필요 없어. **완전히 빼** 봐',
    why: '안 쓰는 상자는 치우는 게 안전해.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'plug-rm'; },
    hints: { win: ['빼기는 uninstall', '`claude plugin uninstall commit-commands`'], mac: ['빼기는 uninstall', '`claude plugin uninstall commit-commands`'] }
  },

  /* ===== P4 에러 메시지 읽기 (7개) — card.errDemo: 고장 셋을 읽고 고치기 ===== */
  'er-fail': {
    goal: '버디챗 서버를 켜 봐. **에러가 날 거야!**',
    why: '겁먹지 말고 path 라고 적힌 줄을 찾아 봐. 어느 폴더를 보고 있지?',
    check: function (s) { return !!s.last && s.last.canon === 'er-run' && s.last.sub.e !== 'ok'; },
    hints: { win: ['서버를 켜는 명령은 npm run 으로 시작해', '`npm run dev`'], mac: ['서버를 켜는 명령은 npm run 으로 시작해', '`npm run dev`'] }
  },
  'er-folder': {
    goal: 'package.json 이 있는 **server 폴더로 들어가서** 다시 켜 봐',
    why: '첫 고장: 다른 폴더에 서 있었어. 고치면 다음 에러가 나오는데, 그건 **한 걸음 나아갔다**는 뜻이야.',
    check: function (s) { return !!s.last && s.last.canon === 'er-run' && /^(mod|ref|ok)$/.test(s.last.sub.e); },
    hints: { win: ['폴더 이동은 cd', '`cd server` → `npm run dev`'], mac: ['폴더 이동은 cd', '`cd server` → `npm run dev`'] }
  },
  'er-install': {
    goal: '없다고 한 **부품을 설치**해',
    why: '둘째 고장: express 라는 부품이 없대. package.json 목록대로 채우면 돼.',
    check: function (s) { return !!s.at('projects/buddy-chat/server/node_modules/express'); },
    hints: { win: ['이름 없이 install 만 치면 목록대로 다 깔려', '`npm install`'], mac: ['이름 없이 install 만 치면 목록대로 다 깔려', '`npm install`'] }
  },
  'er-typo': {
    goal: '다시 켜서 **셋째 에러**를 읽어 봐',
    why: '이번엔 내 파일 이름과 줄 번호가 나와. 몇 번째 줄인지 찾아 봐.',
    check: function (s) { return !!s.last && s.last.canon === 'er-run' && /^(ref|ok)$/.test(s.last.sub.e); },
    hints: { win: ['↑ 키를 누르면 아까 친 명령이 다시 나와', '`npm run dev`'], mac: ['↑ 키를 누르면 아까 친 명령이 다시 나와', '`npm run dev`'] }
  },
  'er-line': {
    goal: 'index.js 를 열어서 **7번째 줄**을 눈으로 봐',
    why: '4번째 줄에서 만든 이름과 7번째 줄의 이름을 견줘 봐.',
    check: function (s) { return !!s.last && s.last.ok && s.last.canon === 'cat' && /index\.js$/i.test(s.last.args.join(' ')); },
    hints: { win: ['파일 내용을 보는 명령은 cat', '`cat index.js`'], mac: ['파일 내용을 보는 명령은 cat', '`cat index.js`'] }
  },
  'er-ask': {
    goal: 'Claude를 켜고 **에러 글을 붙여서** 물어봐. 고쳐 준다고 하면 허락해',
    why: '먼저 "안 돼" 라고만 해 봐도 재밌어. 뭐라고 되묻는지 봐.',
    check: function (s) { var f = s.at('projects/buddy-chat/server/index.js'); return !!f && !!f.content && f.content.indexOf('(mesage)') < 0; },
    hints: { win: ['ReferenceError 가 든 줄을 그대로 옮겨 적으면 돼. 그다음 1', '`claude` → `ReferenceError: mesage is not defined` → `1`'], mac: ['ReferenceError 가 든 줄을 그대로 옮겨 적으면 돼. 그다음 1', '`claude` → `ReferenceError: mesage is not defined` → `1`'] }
  },
  'er-ok': {
    goal: '나가서 **정말 고쳐졌는지** 다시 켜 봐',
    why: '"고쳤어요" 는 끝이 아니야. 내 눈으로 확인하면 끝!',
    check: function (s) { return !!s.last && s.last.canon === 'er-run' && /^(ok)$/.test(s.last.sub.e); },
    hints: { win: ['/exit 다음에 아까 그 명령', '`/exit` → `npm run dev`'], mac: ['/exit 다음에 아까 그 명령', '`/exit` → `npm run dev`'] }
  },

  /* ===== P3 폴더 규칙 (5개) — 시작: projects, card.claude = true ===== */
  'fd-new': {
    goal: '버디챗 **옆에** `fx-alert` 폴더를 만들어',
    why: '새 앱은 새 폴더부터. 지금 projects 안에 있으니 바로 만들면 옆자리야.',
    check: function (s) { return !!s.at('projects/fx-alert'); },
    hints: { win: ['폴더 만들기 명령 + 이름', '`mkdir fx-alert`'], mac: ['폴더 만들기 명령 + 이름', '`mkdir fx-alert`'] }
  },
  'fd-in': {
    goal: '새 폴더 **안으로 들어가**',
    why: '안 들어가고 만들면 파일이 서랍 밖에 쌓여.',
    check: function (s) { return s.inHome('projects/fx-alert'); },
    hints: { win: ['폴더 이동 명령 + 이름', '`cd fx-alert`'], mac: ['폴더 이동 명령 + 이름', '`cd fx-alert`'] }
  },
  'fd-ribs': {
    goal: '안에 `ios` 와 `docs` 칸을 만들어',
    why: '앱 코드와 문서를 나눠 두는 칸이야.',
    check: function (s) { return !!s.at('projects/fx-alert/ios') && !!s.at('projects/fx-alert/docs'); },
    hints: { win: ['하나씩 만들어도 되고, 쉼표로 한 번에 만들어도 돼', '`mkdir ios, docs`'], mac: ['하나씩 만들어도 되고, 띄어서 한 번에 만들어도 돼', '`mkdir ios docs`'] }
  },
  'fd-readme': {
    goal: '맨 위에 `README.md` 파일을 만들어',
    why: '이 서랍이 뭔지 알려 주는 안내판. 전체에 해당하니까 맨 위에 둬.',
    check: function (s) { return !!s.at('projects/fx-alert/README.md'); },
    hints: { win: ['빈 파일을 만드는 명령은 New-Item', '`New-Item README.md`'], mac: ['빈 파일을 만드는 명령은 touch', '`touch README.md`'] }
  },
  'fd-claude': {
    goal: '**이 폴더에서** Claude를 켜',
    why: 'Claude는 켠 자리의 폴더에서 일해. 버디챗은 안 건드려.',
    check: function (s) { return s.claude && s.inHome('projects/fx-alert'); },
    hints: { win: ['fx-alert 안에 있는지 보고, 한 단어만', '`claude`'], mac: ['fx-alert 안에 있는지 보고, 한 단어만', '`claude`'] }
  }
};
