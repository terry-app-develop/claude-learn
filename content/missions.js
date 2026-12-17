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
  }
};
