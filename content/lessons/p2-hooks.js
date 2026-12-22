/* =========================================================
   레슨: P2 훅
   출처 (2026-12-22 대조):
   - code.claude.com/docs/en/hooks-guide: 훅 = 정해진 순간에 실행되는 명령, Claude의 판단이 아니라 항상 실행,
     PreToolUse(도구 쓰기 전, 막을 수 있음) · PostToolUse(쓴 뒤) · Notification(입력·허락을 기다릴 때) · Stop(대답이 끝날 때) · SessionStart,
     matcher "Edit|Write", exit 2 = 막기(이유는 Claude에게 전달), exit 0 = 이의 없음,
     .claude/settings.json(프로젝트, 공유됨) · ~/.claude/settings.json(내 모든 프로젝트),
     "Claude에게 만들어 달라고 해도 된다", Edit/Write 를 막아도 셸 명령으로는 바꿀 수 있음 → 권한 deny 규칙·샌드박스도 같이
   - code.claude.com/docs/en/hooks: /hooks 는 읽기 전용 목록, disableAllHooks, 훅은 내 권한 그대로 실행(파일 삭제도 가능) → 넣기 전에 검토,
     폴더를 신뢰하기 전에는 실행 안 됨(대화형), 윈도우는 Git Bash에서 실행(없으면 PowerShell)
   - code.claude.com/docs/en/desktop: 설정에 적은 훅은 데스크톱과 CLI 양쪽에 적용
   protect-env.js 는 이 PC에서 직접 실행해 확인함 (윈도우·맥 경로의 .env → 2, 다른 파일 → 0). jq 없이 Node만 있으면 되게 만들었다
   데스크톱 앱에서 /hooks 목록이 뜨는지는 확인 필요
   ========================================================= */
window.LESSONS = window.LESSONS || {};
(function () {
  var SCRIPT = "let text = '';\nprocess.stdin.on('data', d => text += d);\nprocess.stdin.on('end', () => {\n  const path = JSON.parse(text).tool_input.file_path || '';\n  if (path.includes('.env')) {\n    console.error('.env 는 주인만 고칠 수 있어요');\n    process.exit(2);   // 2 = 멈춰!\n  }\n});";
  function settings(event, script) {
    return JSON.stringify({ hooks: (function () { var o = {}; o[event] = [{ matcher: 'Edit|Write', hooks: [{ type: 'command', command: 'node "$CLAUDE_PROJECT_DIR/.claude/hooks/' + script + '"' }] }]; return o; })() }, null, 2);
  }

  window.LESSONS['p2-hooks'] = {
    id: 'p2-hooks',
    part: 'p2',
    title: '훅',
    subtitle: '"~할 때마다 무조건"을 맡기는 자동 센서',
    badge: { id: 'b-hooks', emoji: '💡', name: '센서 설치 기사' },
    next: 'p2-cli',
    cards: [
      {
        type: 'reveal',
        kicker: '개념 1',
        title: '부탁은 잊을 수 있어',
        body: 'CLAUDE.md에 "`.env` 는 고치지 마"라고 적었어. 그럼 **100%** 지켜질까? 👇',
        front: '부탁과 장치의 차이',
        back: '아니야. CLAUDE.md와 스킬은 Claude가 **읽고 판단하는 부탁**이야. 대부분 잘 지키지만, 깜빡할 수도 있어.\n\n[[hook]]은 달라. 정해진 순간이 오면 **Claude Code가 직접** 명령을 실행해. Claude의 기억이나 판단에 기대지 않아.\n\n- **부탁**: "나갈 때 불 꺼 줘"\n- **장치**: 사람이 지나가면 켜지는 센서등'
      },
      {
        type: 'scene',
        kicker: '애니메이션 · 현관 비유',
        title: '쪽지 말고 센서',
        body: '현관에 붙인 쪽지는 왜 자꾸 실패할까? ▶ 를 눌러 봐.',
        ratio: 54,
        actors: {
          home: { box: true, e: '현관', x: 55, y: 50, w: 56, h: 80 },
          note: { e: '📝', x: 38, y: 28, label: '쪽지', size: 0.75 },
          lamp: { e: '💡', x: 72, y: 28, label: '켜진 채', size: 0.8 },
          me: { e: '🏃', x: 55, y: 72, label: '나', size: 0.9 },
          stranger: { e: '🕵️', x: 12, y: 72, label: '낯선 사람', size: 0.85, o: 0 },
          lock: { e: '🚪', x: 34, y: 72, label: '도어락', size: 0.8, o: 0 }
        },
        frames: [
          { cap: '현관에 쪽지를 붙였어. **"나갈 때 불 끄기!"**', set: { note: { a: 'pop' } } },
          { cap: '그런데 바쁘면 못 보고 그냥 나가. 쪽지는 **부탁**이니까.', set: { me: { x: 92, a: 'hop', say: '늦었다!' }, lamp: { a: 'shake' } } },
          { cap: '쪽지를 떼고 **센서**를 달았어. 이제 기억할 필요가 없어.', set: { note: { e: '📡', label: '센서', a: 'pop' }, lamp: { e: '🌑', label: '꺼짐' }, me: { x: 92 } } },
          { cap: '누가 지나가든, 바쁘든 말든, 센서는 **매번 똑같이** 움직여.', set: { me: { x: 55, a: 'hop' }, note: { a: 'pulse' }, lamp: { e: '💡', label: '저절로 켜짐', a: 'pop' } } },
          { cap: '도어락처럼 **들어오기 전에 막는** 센서도 있어.', set: { stranger: { o: 1, a: 'shake' }, lock: { o: 1, a: 'pop', say: '안 돼요' } } }
        ],
        map: [
          ['📝 쪽지', '**CLAUDE.md** (읽고 지켜 주는 부탁)'],
          ['📡 센서', '**훅** (무조건 실행)'],
          ['🏃 사람이 지나갈 때', '**이벤트** (훅이 켜지는 순간)'],
          ['🚪 도어락', '**PreToolUse** (하기 전에 막기)']
        ],
        done: '꼭 지켜져야 하는 일은 쪽지 말고 센서로.'
      },
      {
        type: 'quiz',
        q: '스킬과 훅의 가장 큰 차이는?',
        options: ['스킬은 유료, 훅은 무료', '스킬은 Claude가 판단해서 쓰고, 훅은 그 순간이 오면 무조건 실행된다', '훅은 맥에서만 된다'],
        answer: 1,
        explain: '스킬은 요리사가 골라 읽는 레시피, 훅은 사람이 지나가면 켜지는 센서등이야.',
        hint: '누가 결정하지?',
        back: 1
      },
      {
        type: 'tiles',
        kicker: '센서를 다는 자리',
        title: '언제 켜질까? 네 가지 순간',
        body: '훅은 "언제"부터 골라. 이런 순간이 30개쯤 있는데, 자주 쓰는 것만 볼게. **네 장 다 눌러 봐.**',
        tiles: [
          {
            emoji: '🚪', name: '하기 전', rec: true, ribbon: '막을 수 있음',
            back: '**PreToolUse**\n\nClaude가 파일을 고치거나 명령을 실행하기 **직전**.\n\n예: `.env` 를 고치려고 하면 막기.'
          },
          {
            emoji: '🧹', name: '하고 난 뒤',
            back: '**PostToolUse**\n\n파일을 고친 **직후**. 이미 한 일이라 막지는 못해.\n\n예: 고친 코드의 줄과 간격을 자동으로 정리하기.'
          },
          {
            emoji: '🔔', name: '나를 기다릴 때',
            back: '**Notification**\n\nClaude가 내 허락이나 대답을 기다릴 때.\n\n예: 알림 띄우기. 딴 일을 하다가도 바로 알 수 있어.'
          },
          {
            emoji: '🏁', name: '대답이 끝날 때',
            back: '**Stop**\n\nClaude가 대답을 마쳤을 때.\n\n예: 끝났다는 소리 내기.\n\n대화가 **시작할 때**는 SessionStart.'
          }
        ],
        after: '이름은 외우지 마. "언제"를 말로 하면 Claude가 알맞은 이름을 골라 줘.'
      },
      {
        type: 'match',
        kicker: '설정 읽기',
        title: '훅 설정의 다섯 조각',
        body: 'Claude가 만든 훅을 허락하려면 읽을 줄은 알아야 해. 뜻을 짝지어 봐.',
        labels: ['설정에 적힌 말', '뜻'],
        pairs: [
          { a: 'PreToolUse', b: '언제: 하기 전에', why: 'Pre = 전에, Tool Use = 도구 쓰기.' },
          { a: 'Edit|Write', b: '무엇일 때: 파일 고치기·쓰기', why: '`|` 는 "또는". 이런 칸을 matcher라고 해.' },
          { a: 'command', b: '무엇을: 실행할 명령', why: '이 칸을 제일 꼼꼼히 읽어!' },
          { a: 'exit(2)', b: '멈춰!', why: '2로 끝나면 막아. 0으로 끝나면 이의 없음.' },
          { a: 'settings.json', b: '훅을 적어 두는 파일', why: '프로젝트의 `.claude/` 또는 내 홈의 `~/.claude/` 안에 있어.' }
        ],
        done: '**언제, 무엇일 때, 무엇을.** 이 셋만 찾으면 훅을 읽을 수 있어.'
      },
      {
        type: 'terminal',
        kicker: '실습 · 가짜 터미널',
        title: '센서 두 개를 달아 봐',
        body: '먼저 센서 없이 사고를 겪어 보고, **막는 훅**과 **알림 훅**을 달아 줘. 옆의 **센서 현황판**을 같이 봐.',
        claude: true,
        start: 'projects/buddy-chat',
        seed: [
          { p: 'projects/buddy-chat/CLAUDE.md', c: '# 버디챗\n- .env 는 고치지 말 것. 내가 직접 고친다' },
          { p: 'projects/buddy-chat/server/index.js', c: 'const PORT = 3000;\n// 채팅 서버' },
          { p: 'projects/buddy-chat/server/.env', c: 'PORT=3000\nCHAT_API_KEY=(연습용 가짜)' }
        ],
        hookDemo: {
          guard: { settings: settings('PreToolUse', 'protect-env.js'), script: SCRIPT },
          alarm: {
            win: "powershell.exe -Command \"[System.Reflection.Assembly]::LoadWithPartialName('System.Windows.Forms'); [System.Windows.Forms.MessageBox]::Show('Claude가 기다리고 있어요', 'Claude Code')\"",
            mac: "osascript -e 'display notification \"Claude가 기다리고 있어요\" with title \"Claude Code\"'"
          }
        },
        missions: ['hk-list', 'hk-forget', 'hk-guard', 'hk-block', 'hk-alarm', 'hk-ring', 'hk-list2']
      },
      {
        type: 'quiz',
        q: '`.env` 를 막는 훅을 달았어. 이제 **완벽하게** 안전할까?',
        options: ['응, 이제 신경 안 써도 돼', '아니, 파일 고치기 도구는 막지만 터미널 명령으로 바꾸는 길은 남아 있어', '아니, 훅은 하루가 지나면 꺼져'],
        answer: 1,
        explain: '방금 단 센서는 **Edit·Write 문**만 지켜. 다른 문도 있어. 그래서 공식 문서는 권한의 **거부(deny) 규칙**도 같이 쓰라고 해. 결재할 때 명령을 읽는 습관도 그대로!',
        hint: '설정에 적힌 matcher가 뭐였지?',
        back: 5
      },
      {
        type: 'sort',
        kicker: '연습 · 분류 게임',
        title: '쪽지, 레시피, 센서',
        body: '어디에 맡기면 좋을까? 알맞은 상자로 옮겨 봐.',
        buckets: [
          { id: 'md', label: 'CLAUDE.md (늘 아는 사실)' },
          { id: 'skill', label: '스킬 (필요할 때 방법)' },
          { id: 'hook', label: '훅 (매번 무조건)' }
        ],
        items: [
          { text: '파일을 고칠 때마다 코드 모양 자동 정리', bucket: 'hook' },
          { text: '버디챗 서버는 server 폴더에 있다', bucket: 'md' },
          { text: '화면 문구를 쓸 때 볼 말투 설명서', bucket: 'skill' },
          { text: '허락을 기다릴 때마다 알림 띄우기', bucket: 'hook' },
          { text: '새 화면을 만드는 순서 6단계', bucket: 'skill' },
          { text: '대답은 한국어로', bucket: 'md' },
          { text: '비밀 파일을 고치려 하면 매번 막기', bucket: 'hook' }
        ],
        done: '"**~할 때마다**", "**절대**" 라는 말이 나오면 훅을 떠올려.'
      },
      {
        type: 'cmds',
        kicker: '관리하기',
        title: '훅을 만들고, 보고, 끄기',
        body: '줄을 하나씩 눌러 봐.',
        cmds: [
          {
            win: '허락을 기다릴 때 알림을 띄우는 훅을 만들어 줘', mac: '허락을 기다릴 때 알림을 띄우는 훅을 만들어 줘', say: '**말로** 만들기',
            out: { win: '(설정 파일을 써도 될지 물어봐)', mac: '(설정 파일을 써도 될지 물어봐)' },
            tip: '윈도우와 맥은 알림 명령이 서로 달라. "내 윈도우에서 되게, **시험까지** 해 줘"라고 덧붙여.'
          },
          {
            win: '/hooks', mac: '/hooks', say: '달려 있는 훅 **보기**',
            out: { win: '(순간별로 훅 목록이 떠. 고르면 내용이 보여)', mac: '(순간별로 훅 목록이 떠. 고르면 내용이 보여)' },
            tip: '보기만 하는 화면이야. 고치거나 지우려면 설정 파일을 바꾸거나 Claude에게 부탁해.'
          },
          {
            win: '"disableAllHooks": true', mac: '"disableAllHooks": true', say: '훅을 **전부 잠깐 끄기**',
            out: { win: '(settings.json 에 이 줄을 넣으면 모두 멈춰)', mac: '(settings.json 에 이 줄을 넣으면 모두 멈춰)' },
            tip: '훅 때문에 일이 자꾸 막힐 때. 다시 켜려면 줄을 지워.'
          }
        ]
      },
      {
        type: 'quiz',
        q: '인터넷에서 받은 프로젝트에 훅이 들어 있어. 왜 조심해야 할까?',
        options: ['컴퓨터가 느려져서', '훅의 명령은 내 권한 그대로 실행돼서 파일을 지울 수도 있어서', '훅이 있으면 GitHub에 못 올려서'],
        answer: 1,
        explain: '내가 할 수 있는 일은 훅도 다 할 수 있어. 처음 여는 폴더에서 **"이 폴더를 믿나요?"** 라고 물으면, `.claude/settings.json` 의 command부터 읽어 봐.',
        hint: 'command 칸에는 아무 명령이나 적을 수 있어.',
        back: 4
      },
      {
        type: 'project',
        title: '버디챗에 자동 정리 센서 달기',
        body: '서버 코드가 들쭉날쭉해. 고칠 때마다 저절로 정리되게 하자. 단계를 눌러 봐.',
        tree: ['buddy-chat/', 'buddy-chat/CLAUDE.md', 'buddy-chat/server/', 'buddy-chat/server/package.json', 'buddy-chat/server/index.js', 'buddy-chat/ios/'],
        steps: [
          { say: '😵 어떤 줄은 두 칸, 어떤 줄은 네 칸. CLAUDE.md에 "정리해 줘"라고 써도 가끔 빠져.', focus: ['buddy-chat/server/index.js'] },
          { say: '🗣️ **언제, 무엇을**, 그리고 **두 컴퓨터**에서 쓴다는 것까지 말해.', code: { name: 'Claude에게', text: 'server 폴더 파일을 고칠 때마다 Prettier로 코드 모양을 정리하는 훅을 만들어 줘.\n- 윈도우와 맥 둘 다에서 되게\n- 만들기 전에 어떤 명령이 실행되는지 쉽게 설명해 줘\n- 끝나면 진짜로 되는지 시험해 줘' }, focus: ['buddy-chat/server/'] },
          { say: '📄 이런 설정이 생겨. **PostToolUse**(고친 뒤), **Edit|Write**(파일을), **command**(이걸 실행).', code: { name: '.claude/settings.json', text: settings('PostToolUse', 'format.js') }, add: ['buddy-chat/.claude/settings.json', 'buddy-chat/.claude/hooks/format.js'], focus: ['buddy-chat/.claude/settings.json', 'buddy-chat/.claude/hooks/format.js'] },
          { say: '🧪 시험해 봐. 아무 부탁이나 하고 파일을 열어 보면, 줄이 가지런해져 있어.', code: { name: 'Claude에게', text: '서버가 켜질 때 "버디챗 시작!"이라고 나오게 해 줘' }, focus: ['buddy-chat/server/index.js'] },
          { say: '💾 세이브해서 올리면 집 맥에도 센서가 달려. 맥에도 Node가 있어야 움직여.', cmd: 'git commit -m "코드 자동 정리 훅 추가"', focus: ['buddy-chat/.claude/settings.json'] }
        ],
        done: '**프로젝트 훅**은 GitHub로 같이 다니고, **내 알림 훅**은 `~/.claude/settings.json` 에 있어서 컴퓨터마다 따로 달아야 해.'
      },
      {
        type: 'boss',
        kicker: '보스 퀴즈',
        title: '보스 퀴즈 👑',
        body: '5문제 중 4개 이상 맞히면 배지 획득!',
        pass: 4,
        questions: [
          { q: '훅을 한마디로 하면?', options: ['정해진 순간마다 자동으로 실행되는 명령', 'Claude에게 쓰는 편지', '파일을 되돌리는 버튼'], answer: 0, explain: '사람이 지나가면 켜지는 센서등.' },
          { q: '위험한 일을 막고 싶어. 언제 켜져야 할까?', options: ['하고 난 뒤 (PostToolUse)', '하기 전 (PreToolUse)', '대답이 끝날 때 (Stop)'], answer: 1, explain: '이미 한 뒤에는 막을 수 없어.' },
          { q: '달려 있는 훅을 보는 명령은?', options: ['/hooks', '/clear', '/model'], answer: 0, explain: '보기 전용 목록이야.' },
          { q: '내 모든 프로젝트에서 알림 훅을 쓰려면 어디에?', options: ['버디챗의 README.md', '~/.claude/settings.json', '.env'], answer: 1, explain: '`~` 는 내 홈 폴더. 프로젝트 안의 `.claude/settings.json` 은 그 프로젝트에서만.' },
          { q: 'Claude가 훅을 만들어 줬어. 허락하기 전에 꼭 볼 칸은?', options: ['파일을 만든 시간', 'command', '글자 크기'], answer: 1, explain: '내 권한으로 실행될 명령이 적혀 있어. 모르겠으면 "이 명령 쉽게 설명해 줘"라고 물어봐.' }
        ]
      }
    ]
  };
})();
