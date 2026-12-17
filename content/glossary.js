/* =========================================================
   용어 사전 — 앱 전체의 어려운 단어는 전부 여기서 관리
   레슨 글에서 [[키]] 또는 [[키|보여줄 글자]] 로 쓰면 점선 툴팁이 된다.
   새 용어 추가: 아래에 같은 모양으로 한 덩어리 복사해서 붙이면 끝.
   ========================================================= */
window.GLOSSARY = {
  terminal: {
    term: '터미널',
    def: '컴퓨터에게 마우스 대신 글자(명령어)로 일을 시키는 창.',
    analogy: '엑셀의 수식 입력줄만 크게 떼어 놓은 창. =SUM()처럼 정확히 쳐야 일이 된다.',
    example: '윈도우의 PowerShell 창, 맥의 "터미널" 앱.'
  },
  cli: {
    term: 'CLI',
    def: 'Command Line Interface. 글자 명령어로 컴퓨터를 다루는 방식.',
    analogy: '은행 전산 단말에 거래코드를 직접 입력하는 것.',
    example: 'mkdir report 라고 쳐서 폴더 만들기.'
  },
  gui: {
    term: 'GUI',
    def: 'Graphical User Interface. 아이콘·버튼을 마우스로 눌러 쓰는 방식.',
    analogy: '인터넷뱅킹 화면에서 버튼을 눌러 이체하는 것.',
    example: '바탕화면에서 우클릭 → 새 폴더.'
  },
  shell: {
    term: '셸(Shell)',
    def: '터미널 안에서 내 명령어를 알아듣고 실행해 주는 프로그램.',
    analogy: '창구(터미널) 뒤에 앉아 요청서를 처리하는 직원. 직원마다 쓰는 말투가 조금씩 다르다.',
    example: 'PowerShell, CMD, Git Bash, 맥의 zsh.'
  },
  powershell: {
    term: 'PowerShell',
    def: '윈도우에 기본으로 들어 있는 현역 셸. 화면에 "PS C:\\…>" 가 보인다.',
    analogy: '윈도우 본점의 베테랑 창구 직원.',
    example: '시작 메뉴에서 "PowerShell" 검색 → 실행.'
  },
  cmd: {
    term: 'CMD (명령 프롬프트)',
    def: '윈도우에 예전부터 있던 오래된 셸. "PS" 없이 "C:\\…>" 만 보인다.',
    analogy: '오래 근무한 직원. 아직 일은 하지만 새 업무는 PowerShell 담당.',
    example: '옛날 설명서의 dir, cd 명령.'
  },
  gitbash: {
    term: 'Git Bash',
    def: 'Git for Windows를 설치하면 같이 오는, 맥/리눅스 스타일 명령어를 쓰는 셸.',
    analogy: '외국 지점 말투(맥 명령어)를 쓰는 직원을 윈도우 사무실에 데려온 것.',
    example: '공식 문서: 깔려 있으면 Claude Code가 Bash 도구로 이걸 쓴다 (설치는 선택).'
  },
  zsh: {
    term: 'zsh',
    def: '요즘 맥의 기본 셸. 프롬프트 끝에 % 가 보인다.',
    analogy: '맥 지점의 기본 창구 직원.',
    example: 'me@MacBook ~ %'
  },
  command: {
    term: '명령어',
    def: '셸에게 시키는 일 한 줄. 보통 "명령 + 대상" 모양.',
    analogy: '"환전해 주세요(명령) / 100달러(대상)".',
    example: 'cd projects → "projects로 이동해".'
  },
  prompt: {
    term: '프롬프트',
    def: '터미널에서 "명령 입력하세요" 하고 깜빡이는 앞부분. 지금 위치를 알려준다.',
    analogy: '창구 번호표 화면 "3번 창구에서 대기 중".',
    example: 'PS C:\\Users\\me>  /  me@MacBook ~ %'
  },
  folder: {
    term: '폴더(디렉터리)',
    def: '파일을 담는 상자. 개발자들은 디렉터리(directory)라고도 부른다.',
    analogy: '서랍장의 서랍. 서랍 안에 또 작은 서랍이 들어갈 수 있다.',
    example: 'Documents, projects, my-app'
  },
  path: {
    term: '경로',
    def: '파일이나 폴더가 어디 있는지 적은 주소.',
    analogy: '"본점 3층 > 외환팀 > 두 번째 책상 > 맨 위 서랍".',
    example: 'C:\\Users\\me\\projects  /  /Users/me/projects'
  },
  abspath: {
    term: '절대경로',
    def: '맨 꼭대기(드라이브나 /)부터 끝까지 전부 적은 주소. 어디서 봐도 같은 곳.',
    analogy: '도로명 주소 전체. 누가 어디서 읽어도 같은 집.',
    example: 'C:\\Users\\me\\projects\\my-app'
  },
  relpath: {
    term: '상대경로',
    def: '"지금 있는 곳"을 기준으로 적은 짧은 주소.',
    analogy: '"여기서 옆방". 내가 어디 서 있느냐에 따라 뜻이 바뀐다.',
    example: 'projects 안에 있을 때 my-app'
  },
  home: {
    term: '홈 폴더 (~)',
    def: '내 계정의 기본 폴더. 물결표 ~ 는 홈 폴더의 별명.',
    analogy: '회사에서 내 자리. "내 자리로 와"라고만 해도 다들 안다.',
    example: '윈도우 C:\\Users\\me  /  맥 /Users/me  →  둘 다 ~'
  },
  dot: {
    term: '. 과 ..',
    def: '. 은 "지금 폴더", .. 은 "한 칸 위(바깥) 폴더".',
    analogy: '. = 내 자리, .. = 우리 팀 사무실(한 단계 위).',
    example: 'cd .. → 한 칸 위로 / explorer . → 지금 폴더를 탐색기로 열기'
  },
  cwd: {
    term: '현재 폴더',
    def: '터미널이 "지금 서 있는" 폴더. 명령은 기본적으로 여기서 실행된다.',
    analogy: '지금 내가 앉아 있는 책상. 서류를 꺼내면 이 책상 서랍에서 꺼낸다.',
    example: 'pwd 로 확인.'
  },
  claudecode: {
    term: 'Claude Code',
    def: '내 컴퓨터의 파일을 읽고, 고치고, 명령어까지 실행해 주는 AI 코딩 도우미.',
    analogy: '내 PC에 앉아서 일하는 똑똑한 신입 개발자. 권한을 준 만큼만 일한다.',
    example: '데스크톱 앱 Code 탭, 또는 터미널에서 claude 입력.'
  },
  desktopapp: {
    term: '데스크톱 앱 Code 탭',
    def: 'Claude 데스크톱 앱 안에서 터미널 없이 Claude Code를 쓰는 화면.',
    analogy: '인터넷뱅킹 앱(GUI) 버전의 Claude Code.',
    example: '지금 이 앱을 만들고 있는 바로 그 화면.'
  },
  session: {
    term: '세션',
    def: 'Claude와 나누는 대화방 하나. 세션마다 자기 기억만 갖고 있다.',
    analogy: '카톡 대화방 하나. 다른 방에서 한 얘기는 이 방에서 모른다.',
    example: '사이드바의 대화 목록 한 줄 = 세션 하나.'
  },
  context: {
    term: '컨텍스트',
    def: 'Claude가 지금 대화에서 "기억하고 보고 있는" 모든 내용. 크기에 한계가 있다.',
    analogy: '책상 위 서류. 책상이 꽉 차면 오래된 서류부터 요약되거나 밀려난다.',
    example: '대화가 길어지면 자동 요약(압축)이 일어난다.'
  },
  subagent: {
    term: '서브에이전트',
    def: '한 세션 안에서 잠깐 불러 쓰는 보조 AI. 따로 일하고 요약만 돌려준다.',
    analogy: '외주 직원. 일을 맡기면 결과 보고서만 받는다.',
    example: '"코드 전체에서 로그인 관련 파일 찾아줘"를 맡기기.'
  },
  worktree: {
    term: 'worktree(워크트리)',
    def: '같은 프로젝트를 폴더째 하나 더 복사한 작업 공간. 서로 안 부딪히게 따로 고친다.',
    analogy: '같은 엑셀 보고서를 사본으로 떠서 각자 작업한 뒤 나중에 합치기.',
    example: '데스크톱 앱의 Worktree 스위치, CLI의 claude --worktree'
  },
  git: {
    term: 'git',
    def: '파일의 변경 기록을 저장하는 프로그램. 언제든 예전 상태로 돌아갈 수 있다.',
    analogy: '게임 세이브 포인트.',
    example: 'git commit = 세이브 한 번.'
  },
  commit: {
    term: 'commit(커밋)',
    def: '지금 파일 상태를 메모와 함께 저장한 세이브 포인트 하나.',
    analogy: '게임에서 "저장" 누르고 슬롯 이름 적기.',
    example: 'git commit -m "첫 레슨 완성"'
  },
  opensource: {
    term: '오픈소스',
    def: '프로그램의 설계도(소스코드)를 누구나 보고 쓸 수 있게 공개한 것.',
    analogy: '레시피를 공개한 식당.',
    example: 'yt-dlp, claude-howto'
  },
  mit: {
    term: 'MIT 라이선스',
    def: '"출처(저작권 표시)만 남기면 자유롭게 써도 된다"는 아주 너그러운 사용 허락.',
    analogy: '"출처만 밝히면 퍼가도 OK" 게시물.',
    example: '이 앱의 출처 페이지에 claude-howto의 MIT 표시를 넣었다.'
  },
  sandbox: {
    term: '샌드박스',
    def: '진짜 컴퓨터에 영향이 없는 안전한 연습 공간.',
    analogy: '모의 트레이딩 계좌. 아무리 틀려도 진짜 돈은 안 나간다.',
    example: '이 앱의 가짜 터미널.'
  },
  ytdlp: {
    term: 'yt-dlp',
    def: '영상 사이트에서 제목·설명·자막 같은 정보를 명령어로 뽑아오는 오픈소스 프로그램.',
    analogy: '영상 대본만 쏙 뽑아 주는 비서.',
    example: '이번 조사에서는 영상 파일은 받지 않고 자막만 받았다.'
  },
  agentteams: {
    term: 'Agent teams',
    def: '여러 Claude Code 세션이 할 일 목록을 공유하고 서로 메시지를 주고받는 기능. 공식 문서상 실험 기능이고 기본은 꺼져 있다.',
    analogy: '팀장 한 명과 팀원들이 단톡방 + 공용 업무표로 일하는 팀.',
    example: '설정으로 켜야 쓸 수 있다.'
  },
  permissionmode: {
    term: '권한 모드',
    def: 'Claude가 파일 수정·명령 실행 전에 나한테 물어볼지 정하는 설정.',
    analogy: '신입에게 "결재 받고 해" vs "이 정도는 알아서 해" 정해주기.',
    example: '데스크톱: Manual / Accept edits / Plan / Auto / Bypass permissions'
  },
  streak: {
    term: '스트릭(연속 기록)',
    def: '며칠 연속으로 했는지 세는 장치. 동기 부여도 되지만 의무감·압박이 되기도 한다.',
    analogy: '"연속 출석 30일" 도장. 하루 빠지면 0으로 돌아가는 압박.',
    example: '이 앱은 조사 결과에 따라 일부러 넣지 않았다.'
  }
};
