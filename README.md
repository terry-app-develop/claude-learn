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

## 지금 상태: 시제품
- ✅ 학습 지도 (5개 파트 · 34개 모듈 목차)
- ✅ 첫 레슨 "터미널 첫걸음" (가짜 터미널 미션 3개, 중간 퀴즈, 보스 퀴즈)
- ✅ 조사 결과 페이지, 용어 사전, 출처
- 🔒 나머지 모듈은 시제품 확인 후 제작

## 폴더 구조
```
index.html          ← 이걸 더블클릭
css/style.css       ← 색·모양 (다크/라이트)
content/            ← 내용 (레슨·퀴즈·용어·미션) — 내용 추가는 여기만!
js/                 ← 화면 코드
reference/          ← 교재 원본 (git에 안 올림 → 맥에는 없음, 필요하면 다시 clone)
```

## 출처
[claude-howto](https://github.com/luongnv89/claude-howto) (MIT License, © 2024 luongnv89) 를 참고해 초보용으로 새로 썼어. 자세한 건 앱의 "출처" 페이지 참고.
