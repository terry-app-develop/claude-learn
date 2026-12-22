/* =========================================================
   조사 결과 (2026-12-17 조사)
   - 영상: yt-dlp로 제목·설명·자막만 받아 분석, 분석 후 삭제 (영상 파일은 받지 않음)
   - 문서: code.claude.com 공식 문서와 대조
   ========================================================= */
window.RESEARCH = {
  method: [
    'yt-dlp로 YouTube 검색 → 영상 파일은 받지 않고 **제목·설명·자막만** 받아서 읽었어. 분석 끝나고 전부 지웠어.',
    'TikTok: yt-dlp의 TikTok 기능이 "고장(broken)" 상태로 표시돼서 건너뛰었어. 인스타 릴스는 로그인이 필요해서 시도하지 않았어. 비밀번호·쿠키는 쓰지 않았어.',
    '자막이 없는 영상은 설명란만 보고 판단했고, 그런 건 "확인 필요"로 표시했어.'
  ],

  patterns: [
    {
      n: 1, emoji: '🛟', title: '겁 없는 연습장',
      seen: 'WebTerm(브라우저 터미널 연습장) 소개 영상: "초보는 뭔가 망가뜨릴까 봐 터미널을 못 연다" → 가입 없이, 끄면 사라지는 안전한 연습 공간을 줌.',
      applied: '진짜 PC에 영향 없는 **가짜 터미널**. 틀리면 혼내는 대신 힌트.',
      link: '#/lesson/p1-first-steps/6', linkLabel: '가짜 터미널 해보기'
    },
    {
      n: 2, emoji: '🍙', title: '한입 크기 + 바로 실습',
      seen: 'Mimo(코딩 학습 앱) 광고·설명: 짧은 레슨 + 바로 쳐보는 연습을 묶어서 "제로 경험"도 시작하게 함.',
      applied: '**카드 1장 = 개념 1개 = 행동 1개**. 직접 해봐야 [다음] 버튼이 열려.',
      link: '#/lesson/p1-first-steps/0', linkLabel: '첫 카드 보기'
    },
    {
      n: 3, emoji: '✨', title: '즉각적인 감정 피드백',
      seen: '"중독적인 앱의 비밀" 영상: 듀오링고는 캐릭터 애니메이션 같은 "감정적 피드백"으로 반응하는 느낌을 줌. (영상은 이후 사용자 수가 크게 늘었다고 주장 — 인과관계는 영상의 해석)',
      applied: '정답이면 초록 + 축하 효과, 오답이면 흔들림 + 해설 + "관련 카드 다시 보기".',
      link: '#/lesson/p1-first-steps/2', linkLabel: '중간 퀴즈 풀어보기'
    },
    {
      n: 4, emoji: '⚖️', title: '장치는 적게, 압박은 없게',
      seen: '"게임화 앱 500개 분석" 영상: 포인트·배지·리더보드를 덕지덕지 붙이면 오히려 역효과. [[streak]]은 오래갈수록 "하고 싶다"가 "빠지면 안 돼"로 바뀐다는 연구를 인용.',
      applied: '리더보드·스트릭 **없음**. 배지는 모듈을 끝냈을 때만. 진도는 "지도"로 보여줌.',
      link: '#/', linkLabel: '진도 지도 보기'
    },
    {
      n: 5, emoji: '🎁', title: '"다음이 궁금하게"',
      seen: '같은 영상: 잃을까 봐 두려운 마음(스트릭)보다 "다음에 뭐가 나올까" 하는 기대감이 더 건강하고 강한 동기.',
      applied: '🔒 잠긴 모듈에 미리보기 한 줄, 레슨 끝에 다음 모듈 티저, 마지막엔 보스 퀴즈.',
      link: '#/lesson/p1-first-steps/8', linkLabel: '보스 퀴즈 가기'
    }
  ],

  // 파트 5용: "AI 회사" 영상 분해
  videos: [
    {
      title: "Claude Code's Agent Teams Are Insane", channel: 'Cole Medin', id: '-1K_ZWDKpU0', subs: true,
      how: ['Agent teams', '터미널 여러 개(tmux)'],
      useful: '리더 세션이 일을 보고 팀을 꾸리고, 팀원들이 **공용 할 일 목록**을 같이 보며 서로 메시지를 주고받음. "서브에이전트 = 격리, Agent teams = 협업"이라는 구분이 명확.',
      hype: '본인도 "토큰을 매우 많이 쓴다", "완벽하지 않다"고 인정. 실험 기능이라 설정으로 켜야 함. 분할 화면을 보려면 tmux(맥은 iTerm2도) 필요.'
    },
    {
      title: 'Parallel Claude Code + Git Worktrees', channel: 'Cole Medin', id: 'rFGlJ4oIlhw', subs: true,
      how: ['worktree', '이슈 = 업무 지시서'],
      useful: '작업마다 **worktree(사본 폴더)**를 따로 써서 서로 덮어쓰지 않게 함. "그냥 Claude 5개 띄우면 서로 발을 밟는다"는 현실 지적. 포트 충돌·설치 중복·토큰 폭증 같은 실제 문제를 다룸.',
      hype: '"10배" 프레이밍. 본인이 만든 오픈소스 도구 홍보가 섞여 있음.'
    },
    {
      title: 'Multi-Agent Orchestration with Tmux and Agent Sandboxes', channel: 'IndyDevDan', id: 'RpUTF_U4kiw', subs: true,
      how: ['터미널 여러 개(tmux)', '훅으로 관찰', '샌드박스'],
      useful: '에이전트들이 뭘 하는지 **보이게 만드는 것(관찰)**이 중요하다는 포인트. 세션 시작/종료를 훅으로 기록해 대시보드에 띄움.',
      hype: '초보에게는 세팅이 과함. 고급 개발자용 실험에 가까움.'
    },
    {
      title: 'Claude Subagents vs Agent Teams', channel: 'Shaw Talebi', id: 'jT1rg3TBf-I', subs: true,
      how: ['서브에이전트', 'Agent teams'],
      useful: '컨텍스트 창이 50~70% 차면 성능이 떨어지는 현상을 설명 → "책상이 꽉 차면 일이 흐려진다" 비유의 근거.',
      hype: '영상 속 숫자(컨텍스트 크기 등)는 영상 시점 기준. 현재 값은 공식 문서로 확인해야 함.'
    },
    {
      title: 'How the Claude Code team uses Claude Code', channel: 'Claude (공식)', id: 'S-sYlFiGFv8', subs: true,
      how: ['리뷰 분담'],
      useful: 'Claude가 리뷰를 먼저 훑어서 사람은 **중요한 곳에 집중**. 여러 갈래로 동시에 버그를 찾는 "펼쳐서(fan-out)" 리뷰.',
      hype: '거대 팀의 사례라 개인이 그대로 따라 할 규모는 아님.'
    },
    {
      title: 'Anthropic Says Delete Your Subagents', channel: 'Rob Shocks', id: 'KwmrSON2n-g', subs: false,
      how: ['서브에이전트 → 스킬'],
      useful: '설명란 주장: "Anthropic 팀 가이드가 서브에이전트를 스킬로 합치라고 권한다." 공식 문서와 공식 블로그를 찾아봤지만 **그런 권고는 못 찾음** (2026-12-22). 스킬은 지금 대화에서 펼치는 설명서, 서브에이전트는 따로 일하고 결과만 주는 직원으로 쓰임이 다르다고 설명함.',
      hype: '자극적인 제목 + 유료 강의 링크.'
    },
    {
      title: 'How to Build a One Person AI Business', channel: 'Nate Herk', id: 'LVAHYV4Xrto', subs: false,
      how: ['확인 필요'],
      useful: '자막을 못 받아서 실제 구현 방식은 **확인하지 못함**.',
      hype: '설명란이 매출 주장($100k/월)·커뮤니티·할인 링크 위주 → 마케팅 비중이 큼.'
    }
  ],

  // 과장 vs 쓸모 분류 게임
  hypeSort: {
    buckets: [
      { id: 'hype', label: '📣 과장·마케팅' },
      { id: 'useful', label: '🛠️ 실제로 쓸모' }
    ],
    items: [
      { text: '"생산성 10배!" 같은 숫자', bucket: 'hype' },
      { text: '작업마다 worktree로 폴더를 나눠 덮어쓰기 방지', bucket: 'useful' },
      { text: '"99%보다 잘 쓰는 법" 제목', bucket: 'hype' },
      { text: '총괄 1명 + 작업자 여럿, 결과는 요약으로 받기', bucket: 'useful' },
      { text: 'AI 직원들이 24시간 알아서 회사를 굴린다', bucket: 'hype' },
      { text: '시키기 전에 업무 내용(스펙)을 글로 먼저 적기', bucket: 'useful' },
      { text: '설명란 가득한 강의·커뮤니티 결제 링크', bucket: 'hype' },
      { text: '"Agent teams는 실험 기능, 토큰 많이 씀" 현실 체크', bucket: 'useful' }
    ],
    done: '정확해! 영상 속 "AI 회사"의 실체는 대부분 **터미널 여러 개 + worktree + 서브에이전트/Agent teams** 조합이야. 파트 5에서 직접 만들어 볼 거야.'
  },

  // 공식 문서와 대조 (예전에 알려진 것 → 지금 공식 문서)
  compare: [
    {
      old: '데스크톱 권한 모드 = Ask permissions / Auto accept edits / Plan mode',
      now: '지금 이름은 **Manual / Accept edits / Plan / Auto / Bypass permissions**. 예전 이름은 공식 문서에서 빠졌어. 레슨 "권한 모드"에서 다섯 개를 직접 돌려 볼 수 있어.',
      src: 'code.claude.com/docs/en/desktop'
    },
    {
      old: '세션끼리는 절대 대화를 못 한다',
      now: '데스크톱 Code 탭에서는 Claude가 **다른 세션 목록을 보고 메시지를 보낼 수 있어**(공식: Work across sessions). 그래도 기록이 남는 "파일 인수인계"가 기본기야.',
      src: 'code.claude.com/docs/en/desktop'
    },
    {
      old: 'Shift+Tab 누르면 권한 모드가 바뀐다',
      now: '그건 **터미널(CLI)** 얘기. 데스크톱 앱에서는 Shift+Tab이 안 먹고, 모드 선택기나 + 메뉴를 써 (맥 `Cmd+Shift+M`, 윈도우 `Ctrl+Shift+M`: 공식 문서의 "윈도우에선 Cmd 대신 Ctrl" 규칙).',
      src: 'code.claude.com/docs/en/desktop'
    },
    {
      old: '/rewind(되돌리기)면 다 되돌아간다',
      now: 'Claude가 **터미널 명령으로 바꾼 파일은 추적이 안 돼**. 공식 문서도 "버전 관리(git)를 대신하지 않는다"고 해.',
      src: 'code.claude.com/docs/en/checkpointing'
    },
    {
      old: '여러 세션 협업 = Agent teams 켜면 끝',
      now: 'Agent teams는 **실험 기능·기본 꺼짐**. 공식 선택지는 서브에이전트, Agent view(프리뷰), Projects(베타), Dynamic workflows, worktree.',
      src: 'code.claude.com/docs/en/agents'
    }
  ],

  // "재밌게 만든 패턴" 조사에 쓴 영상 (출처 페이지에 표시)
  patternSources: [
    { title: 'WebTerm - A browser terminal sandbox for learning CLI without fear', channel: 'DaiAoki', id: '86YJMMJRBMw', note: '설명란만 (자막 없음)' },
    { title: 'You Can Code, Too: Learn Coding with Mimo!', channel: 'Mimo', id: 'sA7liNyzhvQ', note: '설명란 위주 (자막은 음악뿐)' },
    { title: 'The Secret Behind Weirdly Addictive Apps', channel: 'Tim Gabe', id: 'Du2lkZ_cux8', note: '자막' },
    { title: "I Studied 500+ Gamified Apps (Here's What Actually Works)", channel: 'Tim Gabe', id: 'LXX_qOA5D8E', note: '자막' }
  ],

  quiz: [
    {
      q: 'Claude Code 101의 파트는 모두 몇 개?',
      options: ['3개', '4개', '5개', '6개'],
      answer: 2,
      explain: '터미널 → Claude Code → 세팅 → 필수 지식 → AI 회사, **5개**!'
    },
    {
      q: '조사 결과에 따라, 이 앱이 일부러 **안 넣은** 장치는?',
      options: ['진도 지도', '강제 연속 출석(스트릭)', '정답/오답 즉시 피드백'],
      answer: 1,
      explain: '스트릭은 오래갈수록 압박이 되기 쉬워서 뺐어. 대신 "다음이 궁금하게" 만들었지.'
    },
    {
      q: '두 세션이 같은 파일을 동시에 고칠 때 충돌을 막는 공식 방법은?',
      options: ['세션 이름 바꾸기', 'worktree로 작업 공간 나누기', '/clear 하기'],
      answer: 1,
      explain: 'worktree = 프로젝트 사본 폴더. 각자 자기 사본에서 일하니까 안 부딪혀. 파트 5에서 직접 체험해!'
    }
  ]
};
