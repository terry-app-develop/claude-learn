# Claude Code 101 🎮

눌러보고 쳐보면서 배우는 Claude Code 교실 (개인용).

---

## 🍎 맥에서 처음 받는 법 (한 번만)

### 방법 A — 맥의 Claude Code에게 맡기기 (제일 쉬움)
맥에서 Claude Code를 열고 이렇게 말하면 돼:

```text
GitHub 비공개 저장소 terry-app-develop/claude-learn 을 ~/projects/claude-learn 에 clone 해줘.
gh가 없으면 설치부터 도와줘. 명령어를 실행하기 전에 뭘 왜 하는지 한 줄씩 설명해줘.
```

로그인 단계에서는 브라우저가 열려. GitHub에 로그인하고, 터미널에 나온 일회용 코드를 입력하면 돼. (비밀번호는 브라우저에만!)

### 방법 B — 터미널에서 직접 (한 줄씩)
| 순서 | 명령어 | 뜻 |
|---|---|---|
| 1 | `brew install gh` | GitHub 도구 설치 (Homebrew 필요) |
| 2 | `gh auth login --web --git-protocol https` | GitHub 로그인 (브라우저에서 코드 입력) |
| 3 | `gh repo clone terry-app-develop/claude-learn ~/projects/claude-learn` | 내려받기 |
| 4 | `open ~/projects/claude-learn` | Finder로 폴더 열기 |

`brew: command not found` 가 나오면 Homebrew가 없는 거야 → 방법 A로.

## ▶ 실행 방법 (윈도우·맥 공통)
폴더 안의 **`index.html` 을 더블클릭**하면 브라우저에서 열려. 인터넷이 없어도 돼.

맥 터미널에서 바로 열기:
```bash
open ~/projects/claude-learn/index.html
```

## 🔄 최신 버전 받기 (윈도우에서 새 모듈을 만든 뒤)
```bash
cd ~/projects/claude-learn && git pull
```
그다음 브라우저를 새로고침(⌘R).

> 💡 진도·XP·배지는 **브라우저마다 따로** 저장돼. 맥에서는 0%부터 시작해.

---

## 들어 있는 것
- 5개 파트, 레슨 35개 (레슨마다 비유 애니메이션, 직접 해 보는 연습, 퀴즈, 예시 앱 "버디챗")
- 가짜 터미널 미션 (윈도우와 맥)
- 버디챗 개발 일지, 용어 사전, 조사 결과, 출처 페이지

## 폴더 구조
```
index.html              ← 이걸 더블클릭
css/style.css           ← 색과 모양 (다크/라이트)
content/                ← 내용은 전부 여기
  curriculum.js         ← 전체 목차와 학습 길 순서
  lessons/<이름>.js      ← 레슨 하나 = 파일 하나
  glossary.js           ← 용어 사전
  missions.js           ← 가짜 터미널 미션
  project.js            ← 예시 앱 버디챗
  research.js           ← 영상과 문서 조사 결과
js/                     ← 화면 코드 (core 공통, widgets 연습 카드)
CLAUDE.md               ← Claude가 읽는 안내문
reference/              ← 교재 원본 (GitHub에는 안 올림)
```

## 내용 추가하는 법
제일 쉬운 방법은 이 폴더를 연 Claude Code에게 말하는 거야. 규칙은 CLAUDE.md 에 다 적혀 있어.

```text
"단축키 모음" 레슨을 하나 추가해 줘. 기존 레슨 형식을 그대로 따르고, 학습 길 맨 뒤에 넣어 줘.
```

직접 고친다면:
- **글자만 고치기**: `content/lessons/` 에서 그 레슨 파일을 열어 고치고 새로고침
- **용어 추가**: `content/glossary.js` 에 한 묶음 추가하고, 레슨 글에서 `[[키]]` 로 부르기
- **레슨 추가**: ① `content/lessons/새이름.js` 만들기 (비슷한 레슨을 복사) ② `content/curriculum.js` 의 목차와 `LEARN_PATH` 에 추가 ③ `index.html` 에 `<script>` 한 줄 추가

## 출처
[claude-howto](https://github.com/luongnv89/claude-howto) (MIT License, © 2024 luongnv89) 를 참고해 초보용으로 새로 썼어. 자세한 건 앱의 "출처" 페이지 참고.
