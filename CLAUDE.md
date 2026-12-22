# Claude Code 101 — 프로젝트 안내 (Claude용)

코딩 초보(본업 FX 세일즈, 윈도우+맥 사용)를 위한 개인용 인터랙티브 학습 웹앱.

## 절대 규칙
- 순수 HTML/CSS/JS. 빌드 없음. `index.html` 더블클릭(file://)으로 동작해야 함.
  - `type="module"`, `fetch`, 외부 CDN·폰트 금지. 데이터는 `.js` 파일에 `window.XXX = ...` 로.
  - 화면 이동은 해시 주소(`#/lesson/id/3`)만.
- 콘텐츠와 화면 코드 분리: 내용은 `content/`, 화면은 `js/`.
- 용어는 전부 `content/glossary.js` 한 곳에서. 본문에서는 `[[키]]` 로 툴팁.
- Claude Code 기능 설명은 공식 문서(code.claude.com)와 대조. 모르면 "확인 필요" 표시. 지어내지 않기.
- 톤: 한국어 반말, 친근하게. 한 카드 = 개념 1개 = 행동 1개 이상. 긴 문단 금지.
- 리더보드·스트릭(연속 출석) 넣지 않기 (조사 결과 반영).
- **모든 레슨에 예시 프로젝트 "버디챗"(채팅앱) 카드(type `project`)를 1장 이상.** "이건 이거다"로 끝내지 말고 "버디챗 만들 때 이렇게 쓴다"까지 (사용자 요청). 프로젝트 정의는 `content/project.js` 한 곳에서.
- **모든 레슨에 움직이는 비유 애니메이션 카드(type `scene`)를 1장 이상.** 일상 사물(식당·택배·집·장보기·신입사원 등)로 개념을 보여주고 "비유 → 실제" 정리표로 끝낸다 (사용자: "지루하다, 일반 사물로 비유해서 머리에 쏙쏙").
- 홈의 "학습 길"(`LEARN_PATH`)이 진도 순서. 새 레슨을 열면 여기 순서도 확인.
- `reference/` 는 교재 원본(별도 git). 수정·커밋하지 않음.

## 디자인 원칙 (애플풍 미니멀, 사용자: "AI스럽지 않게, 강조할 곳만 확실히")
- 회색 바탕(#f5f5f7) + 흰 면. 파란색(`--accent`)은 "지금 누를 것·지금 위치"에만. 빨강=위험, 초록=성공. 보라·그라데이션 금지.
- 시스템 글꼴만. 위계는 크기·굵기로. 제목·메뉴·버튼 글자에 이모지·화살표(→, ▶) 붙이지 않기 (이모지는 비유 장면·아이콘 타일 안에서만).
- 대문자 라벨, 모든 걸 똑같은 그림자 카드로 감싸기, 가운뎃점(·)으로 이어 붙인 메타 문구 피하기.
- 홈의 큰 순간은 하나: "오늘 할 것"(큰 제목 + 파란 버튼 1개). 학습 길은 지하철 노선, 목록은 iOS식 묶음 행(`.glist`/`.grow`).
- 다음 버튼은 카드를 해냈을 때만 파랗게.

## 구조
- `content/curriculum.js` 전체 목차(지도). 모듈 열기 = status `'ready'`. 홈의 "학습 길" 순서 = 같은 파일의 `LEARN_PATH`
- `content/lessons/<id>.js` 레슨 카드. 카드 type: reveal, scene(움직이는 비유 애니메이션), twin, quiz, sort, tiles, terminal, path, boss, cmds, match, typein, project(버디챗 단계), mdlab(마크다운 실습), modes(권한 모드 다이얼), spot(줄 눌러서 비밀·허점 찾기, `noun`·`icon`으로 이름 바꾸기), promptlab(부탁을 직접 써서 조각 채우기, `rounds`·`checks`), vscode(가짜 VS Code, `files`·`tasks`), weblab(localhost와 배포 연습판, `tasks`), namelab(폴더 이름 짓고 바로 검사, `rounds`), synclab(동기화 폴더 안팎 비교, `events`), pathcheck(폴더 주소 감별, `rounds`), mdbuilder(CLAUDE.md 만들기, `kinds`·`rules`), kitlab(필요할 때 담는 공구함, `tools`·`have`·`rounds`), splitlab(누구에게 맡길지 고르기, `who`·`meters`·`rounds`), sidelab(사이드바 대청소, `rows`), crashlab(두 방이 같은 파일을 고치면), reellab(릴스 장면 뜯어보기, `scenes`), simlab(조직도 시뮬레이터, `staff`·`jobs`), desklab(한 방과 세 방 비교, `jobs`), tplkit(실전 템플릿 상자, `rooms`·`files`). quiz의 `back`은 **0부터 세는** 카드 번호
- `content/missions.js` 가짜 터미널 미션 (`check(s)` 함수)
- `content/project.js` 예시 프로젝트 버디챗(폴더 구조 + 개발 일지). 페이지 `#/project`
- `content/research.js` 조사 결과 (레슨 카드로 바로 가는 링크가 있으니, `p1-first-steps` 카드 순서를 바꾸면 여기 번호도 고치기)
- `js/core/` 공통(글 변환, 진도 저장, 툴팁, 퀴즈) / `js/widgets/` 터미널·분류게임·카드 / `js/pages.js` 화면 / `js/app.js` 라우터

## 작업 방식
- 모듈 하나 끝날 때마다 브라우저로 확인 → 사용자 확인 → git commit → **바로 git push** (사용자가 "매번 올려줘"라고 정함. 다시 묻지 않기).
- 명령어 실행 전에 "뭘, 왜" 한 줄 설명 (사용자에게 공부가 됨).
- 긴 글 계획서 대신 눌러볼 수 있는 시제품으로 보여주기 (사용자가 글 계획은 "딱딱하다"고 함).

## 사용자 & 기기
- 코딩 완전 초보, 본업 은행 FX 세일즈. 개발 용어 모름 → 쉬운 말 + 일상 비유.
- 윈도우 PC(Claude 데스크톱 앱 Code 탭)와 맥(아이폰 앱 개발) 둘 다 사용. 이 저장소로 두 기기를 맞춘다.
  - 저장소: GitHub 비공개 `terry-app-develop/claude-learn`, 브랜치 `main`
  - 다른 기기에서 작업 시작 전 `git pull`, 끝나면 commit + push → 충돌 방지
- 실행: `index.html` 더블클릭 (맥: `open index.html`). 진도는 브라우저마다 따로 저장.

## 진행 상황 (2026-12-22)
- 완료: 지도, 레슨 `p1-first-steps` · `p1-commands`(미션 12개) · `p4-tools`(winget·Homebrew) · `p4-node`(Node·npm) · `p2-memory`(CLAUDE.md와 마크다운) · `p1-paths`(경로, 미션 5개) · `p1-two-ways`(데스크톱 vs 터미널, 가짜 터미널에 Claude 흉내 `card.claude`) · `p2-permissions`(권한 모드 5개, 모드 다이얼 카드 type `modes`, Claude 흉내에 Shift+Tab·결재·계획서) · `p4-git`(세이브 포인트, 가짜 터미널 git 흉내 `card.git`·`card.gitSeed`, 미션 10개) · `p4-github`(클라우드 백업, 가짜 터미널 '컴퓨터 2대' `card.machines`·GitHub 흉내 `card.cloud`, push·pull·clone) · `p3-security`(API 키·.env·.gitignore·승인 버튼·확장 도구, 가짜 git이 .gitignore와 `git rm --cached` 지원, 비밀 찾기 카드 type `spot`) · `p2-plan`(계획서 검토·다듬기·승인, 허점 있는 계획서를 말로 고치는 `card.planDemo`, `/plan` 흉내, 미션 6개) · `p2-context`(/context·/compact·/clear·/resume, 가짜 Claude의 책상을 치우는 `card.deskDemo`, 미션 7개) · `p2-rewind`(체크포인트와 한계, 앱 미리보기가 붙은 `card.rewindDemo` + git으로 구하기, 미션 7개) · `p2-slash`(/ 메뉴, 나만의 명령 = `.claude/skills/이름/SKILL.md`, 진짜처럼 뜨는 목록 `card.slashDemo`, 미션 6개) · `p2-skills`(description을 보고 스스로 켜지는 스킬, 책상 그림이 붙은 `card.skillDemo`, 수상한 스킬 찾기, 미션 7개) · `p2-hooks`(.env 막는 훅과 알림 훅, 센서 현황판이 붙은 `card.hookDemo`, 미션 7개) · `p2-cli`(-n·-r·--model·-p와 `|`·`>`, 대화 서랍이 붙은 `card.cliDemo`, 윈도우에서 `|`·`>`로 한글이 깨지는 것과 고치는 한 줄까지 흉내, 미션 7개) · `p2-mcp`(플러그 꽂기·로그인·허락·뽑기, 멀티탭 그림이 붙은 `card.mcpDemo`, 수상한 안내 글 찾기, 미션 7개) · `p2-subagents`(직접 시키기와 맡기기 비교, 읽기만 하는 reviewer 만들기, 내 책상과 외주 직원 그림이 붙은 `card.agentDemo`, 미션 7개) · `p2-plugins`(/plugin 으로 열어 보고 설치·끄기·빼기, 설치한 상자 그림이 붙은 `card.pluginDemo`, 수상한 상자 찾기, 미션 7개. **파트 2 끝**) · `p4-errors`(에러에서 볼 줄만 고르기, 진짜 node·npm 에러 문구로 고장 셋을 고치는 `card.errDemo`와 에러 진단표, spot 카드 `good: true` = 초록으로 찾기, 미션 7개) · `p4-asking`(내 머릿속에만 있는 것 말해 주기, 부탁을 직접 쓰면 택시가 움직이는 카드 type `promptlab`, Claude에게 거꾸로 질문 받기) · `p4-vscode`(데스크톱 앱이 기본, 눌러 보는 가짜 VS Code 카드 type `vscode` = `js/widgets/vscode.js`, 할 일 7개) · `p4-web`(내 컴퓨터와 친구 폰에서 번갈아 열어 보고 배포하는 연습판 카드 type `weblab` = `js/widgets/weblab.js`, 할 일 7개, 배포 전 위험한 줄 찾기. **파트 4 끝**) · `p3-folders`(앱 하나에 폴더 하나, 이름을 직접 지으면 바로 검사하는 카드 type `namelab` = `js/widgets/namelab.js`, 미션 5개) · `p3-onedrive`(OneDrive와 iCloud 안팎 비교 카드 type `synclab`, 폴더 주소를 붙여 넣으면 검사하는 카드 type `pathcheck`, 둘 다 `js/widgets/synclab.js`) · `p3-claudemd`(칸을 채우면 CLAUDE.md가 완성되고 복사되는 카드 type `mdbuilder` = `js/widgets/mdbuilder.js`, 쓴 내용은 localStorage `cc101.mdb`, 쪽지 다이어트) · `p3-recommend`(공식 문서로 확인한 iOS 도구만, 할 일이 생길 때마다 담는 카드 type `kitlab` = `js/widgets/kitlab.js`, 윈도우와 맥 일 나누기. **파트 3 끝**) · `p5-concepts`(지금 대화·서브에이전트·새 세션 중 고르고 대가를 막대로 비교하는 카드 type `splitlab` = `js/widgets/splitlab.js`, 나누면 손해인 계획 찾기) · `p5-sidebar`(어질러진 연습용 사이드바를 이름 붙이고 묶고 보관하는 카드 type `sidelab` = `js/widgets/sidelab.js`, 보관 전 commit) · `p5-pm`(00-총괄·01-작업·99-리뷰 방, 인수인계 파일 네 개, 같은 폴더와 worktree 를 비교하는 충돌 체험 카드 type `crashlab` = `js/widgets/crashlab.js`) · `p5-reels`(지어낸 연습용 릴스를 장면마다 뜯어보는 카드 type `reellab` = `js/widgets/reellab.js`, 실제 영상 기록은 `content/research.js`) · `p5-simulator`(조직도에 업무 카드를 끌어다 놓고 실행하는 카드 type `simlab`, 한 방과 세 방의 책상을 나란히 비교하는 카드 type `desklab`, 둘 다 `js/widgets/simlab.js`) · `p5-templates`(앱 이름과 첫 기능을 넣으면 세션 구성표, 방마다 첫 부탁, HANDOFF.md 틀이 완성되고 복사되는 카드 type `tplkit` = `js/widgets/tplkit.js`, 쓴 내용은 localStorage `cc101.tpl`. **파트 5 끝, 모든 레슨 완성**), 애플풍 리디자인, 버디챗 페이지, 조사 결과, 용어 사전, 출처.
- 학습 길 35개가 모두 열림. 다음은 사용자가 써 보고 말하는 것부터 고치기. 새 레슨을 만들면 LEARN_PATH와 README의 레슨 개수도 고치기.
- 확인 필요: 데스크톱 앱의 계획 승인 버튼 글자, 데스크톱 앱에서 `/rewind` 메뉴와 `/hooks` 목록이 뜨는지, 데스크톱 앱 커넥터 메뉴의 한국어 글자, 데스크톱 앱에서 `swift-lsp` 플러그인이 되는지, Apple 개발자 멤버십의 한국 결제 금액, 데스크톱 사이드바 "Group and sort" 메뉴의 한국어 글자(영어 옵션은 앱 도구 설명으로 확인: Date, Status, Folder, Environment, None).
