/* =========================================================
   가짜 터미널 시뮬레이터
   - VFS: 메모리 속 가상 폴더 (진짜 컴퓨터는 절대 안 건드림)
   - TerminalSim: PowerShell(윈도우) / zsh(맥) 흉내 + 미션 + 폴더 트리
   사용: new CC.TerminalSim(div, { missions:['m-pwd'], os:'win', onAllDone(){} })
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = function (s) { return CC.esc(s); };

  /* ---------------- 가상 폴더 ---------------- */
  function dir(c) { return { type: 'dir', children: c || {} }; }
  function file(t) { return { type: 'file', content: t || '' }; }

  function VFS() {
    this.root = dir({
      Users: dir({
        me: dir({
          Desktop: dir(),
          Documents: dir({ 'memo.txt': file('오늘 할 일\n- 환율 브리핑 준비\n- 터미널 공부 10분') }),
          Downloads: dir(),
          projects: dir(),
          'hello.txt': file('안녕! 나는 텍스트 파일이야.\n방금 너는 터미널로 파일 내용을 읽었어 👏')
        })
      })
    });
    this.home = ['Users', 'me'];
    this.fresh = {};
    this.listeners = [];
  }
  VFS.prototype.keyOf = function (node, name) {
    if (Object.prototype.hasOwnProperty.call(node.children, name)) return name;
    var low = name.toLowerCase(), ks = Object.keys(node.children);
    for (var i = 0; i < ks.length; i++) if (ks[i].toLowerCase() === low) return ks[i];
    return null;
  };
  // 대소문자를 실제 이름으로 맞춘 경로 (없으면 null)
  VFS.prototype.canon = function (segs) {
    var n = this.root, out = [];
    for (var i = 0; i < segs.length; i++) {
      if (!n || n.type !== 'dir') return null;
      var k = this.keyOf(n, segs[i]);
      if (k == null) return null;
      out.push(k); n = n.children[k];
    }
    return out;
  };
  VFS.prototype.find = function (segs) {
    var c = this.canon(segs);
    if (!c) return null;
    var n = this.root;
    c.forEach(function (s) { n = n.children[s]; });
    return n;
  };
  VFS.prototype.add = function (parent, name, node) {
    var p = this.find(parent);
    if (!p || p.type !== 'dir') return false;
    p.children[name] = node;
    this.fresh[this.canon(parent).concat(name).join('/')] = Date.now();
    this.emit();
    return true;
  };
  VFS.prototype.remove = function (parent, name) {
    var p = this.find(parent), k = p && this.keyOf(p, name);
    if (k != null) { delete p.children[k]; this.emit(); }
  };
  // 조용히 넣기 (미리 깔아둘 파일용: 초록 반짝임 없음, 중간 폴더 자동 생성)
  VFS.prototype.put = function (segs, node) {
    var n = this.root;
    for (var i = 0; i < segs.length - 1; i++) {
      var k = this.keyOf(n, segs[i]);
      if (k == null) { n.children[segs[i]] = dir(); k = segs[i]; }
      n = n.children[k];
    }
    n.children[segs[segs.length - 1]] = node;
  };
  VFS.prototype.on = function (fn) { this.listeners.push(fn); };
  VFS.prototype.emit = function () { this.listeners.forEach(function (f) { f(); }); };
  VFS.prototype.isFresh = function (p) { var t = this.fresh[p]; return !!t && Date.now() - t < 2000; };
  CC.VFS = VFS;

  /* ---------------- 경로 ---------------- */
  function resolve(cwd, input, os, home) {
    var s = String(input), segs;
    if (os === 'win') s = s.replace(/\\/g, '/');
    if (os === 'win' && /^[a-zA-Z]:/.test(s)) { s = s.slice(2); segs = s.charAt(0) === '/' ? [] : cwd.slice(); }
    else if (s.charAt(0) === '/') segs = [];
    else if (s === '~' || s.indexOf('~/') === 0) { segs = home.slice(); s = s.slice(1); }
    else segs = cwd.slice();
    s.split('/').forEach(function (p) {
      if (!p || p === '.') return;
      if (p === '..') { segs.pop(); return; }
      segs.push(p);
    });
    return segs;
  }
  function winPath(segs) { return 'C:\\' + segs.join('\\'); }
  function macPath(segs) { return '/' + segs.join('/'); }
  function startsWith(a, b) { if (a.length < b.length) return false; for (var i = 0; i < b.length; i++) if (a[i] !== b[i]) return false; return true; }
  function sameSegs(a, b) { return a.length === b.length && startsWith(a, b); }
  CC.paths = { resolve: resolve, winPath: winPath, macPath: macPath };

  // 맥(zsh)은 "fx\ notes" 처럼 \ 뒤 띄어쓰기를 이름의 일부로 본다. 윈도우에서 \ 는 경로 구분 기호.
  function tokenize(line, os) {
    var out = [], m, re = os === 'mac' ? /"([^"]*)"|'([^']*)'|((?:\\ |\S)+)/g : /"([^"]*)"|'([^']*)'|(\S+)/g;
    while ((m = re.exec(line))) out.push(m[1] != null ? m[1] : m[2] != null ? m[2] : (os === 'mac' ? m[3].replace(/\\ /g, ' ') : m[3]));
    return out;
  }
  function lev(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) d[i] = [i];
    for (j = 0; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  function today() {
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '   오전 9:00';
  }

  /* ---------------- 명령어 표 ---------------- */
  var WIN = {
    pwd: 'pwd', gl: 'pwd', 'get-location': 'pwd',
    ls: 'ls', dir: 'ls', gci: 'ls', 'get-childitem': 'ls',
    cd: 'cd', chdir: 'cd', sl: 'cd', 'set-location': 'cd',
    mkdir: 'mkdir', md: 'mkdir',
    'new-item': 'newitem', ni: 'newitem',
    cat: 'cat', type: 'cat', gc: 'cat', 'get-content': 'cat',
    explorer: 'open', ii: 'open', 'invoke-item': 'open',
    cls: 'clear', clear: 'clear',
    rm: 'rm', del: 'rm', erase: 'rm', rmdir: 'rm', rd: 'rm', ri: 'rm', 'remove-item': 'rm',
    echo: 'echo', 'write-output': 'echo',
    'add-content': 'addcontent', ac: 'addcontent', 'set-content': 'setcontent', sc: 'setcontent',
    help: 'help', '?': 'help', claude: 'claude', whoami: 'whoami',
    winget: 'winget', node: 'bin', npm: 'npm', 'npm.cmd': 'npm', npx: 'npx', git: 'bin', code: 'bin', gh: 'bin', exit: 'exit'
  };
  var MAC = {
    pwd: 'pwd', ls: 'ls', cd: 'cd', mkdir: 'mkdir', touch: 'touch', cat: 'cat',
    open: 'open', clear: 'clear', rm: 'rm', rmdir: 'rmdir', echo: 'echo',
    help: 'help', claude: 'claude', whoami: 'whoami',
    brew: 'brew', sudo: 'sudo', node: 'bin', npm: 'npm', npx: 'npx', git: 'bin', code: 'bin', gh: 'bin', exit: 'exit',
    eval: 'eval', '/bin/bash': 'bash', bash: 'bash', curl: 'bash'
  };

  /* ---------------- 가짜 패키지 저장소 (winget / Homebrew) ----------------
     버전 숫자는 전부 예시. 실제 최신 버전은 설치할 때 화면에 나온다. */
  var PKGS = {
    node: { win: 'OpenJS.NodeJS.LTS', winName: 'Node.js (LTS)', brew: 'node', bins: ['node', 'npm', 'npx'] },
    nodecur: { win: 'OpenJS.NodeJS', winName: 'Node.js', brew: null, bins: ['node', 'npm', 'npx'] },
    git: { win: 'Git.Git', winName: 'Git', brew: 'git', bins: ['git'] },
    vscode: { win: 'Microsoft.VisualStudioCode', winName: 'Microsoft Visual Studio Code', brew: 'visual-studio-code', cask: true, bins: ['code'] },
    gh: { win: 'GitHub.cli', winName: 'GitHub CLI', brew: 'gh', bins: ['gh'] },
    claude: { win: 'Anthropic.ClaudeCode', winName: 'Claude Code', brew: 'claude-code', cask: true, bins: ['claude'] },
    ytdlp: { win: 'yt-dlp.yt-dlp', winName: 'yt-dlp', brew: 'yt-dlp', bins: ['yt-dlp'] }
  };
  var VERS = { node: 'v22.12.0', npm: '10.9.0', npx: '10.9.0', git: 'git version 2.47.1', code: '1.96.0', gh: 'gh version 2.65.0', claude: '2.x.x (Claude Code)', 'yt-dlp': '2026.12.12' };
  var BREW_INSTALL = '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"';
  CC.BREW_INSTALL = BREW_INSTALL;
  // 반대 OS 명령을 쳤을 때 알려줄 힌트
  var ON_MAC_TYPED_WIN = { dir: 'ls', cls: 'clear', explorer: 'open .', 'new-item': 'touch 파일이름', ni: 'touch 파일이름', type: 'cat 파일이름', 'cd..': 'cd ..', del: 'rm', md: 'mkdir', 'get-childitem': 'ls', 'add-content': 'echo 내용 >> 파일이름', 'set-content': 'echo 내용 > 파일이름' };
  var ON_WIN_TYPED_MAC = { touch: 'New-Item 파일이름', open: 'explorer .' };

  /* ---------------- 시뮬레이터 ---------------- */
  function TerminalSim(root, opts) {
    this.opts = opts = opts || {};
    this.root = root;
    this.fs = opts.fs || new VFS();
    this.ownFs = !opts.fs;
    this.os = opts.os || (CC.store && CC.store.get().termOs) || 'win';
    this.cwd = (opts.startCwd || this.fs.home).slice();
    this.history = []; this.hIdx = 0;
    this.missions = (opts.missions || []).map(function (id) { return { id: id, m: window.MISSIONS[id], done: false }; });
    this.mIdx = 0; this.hintLevel = 0; this.fails = 0;
    this.resetPkg();
    this.applySeed();
    if (opts.lockOs) this.os = opts.lockOs;
    if (opts.machines) this.os = 'win';
    this.build();
    var self = this;
    this.fs.on(function () { self.renderTree(); });
    this.initMachines();
  }
  /* 컴퓨터 2대 모드 (card.machines): 윈도우 PC와 맥이 폴더를 따로 갖고, GitHub(this.cloud)만 같이 본다 */
  TerminalSim.prototype.initMachines = function () {
    if (!this.opts.machines) return;
    var self = this, mfs = new VFS(), home = mfs.home;
    (this.opts.seedMac || []).forEach(function (s) { mfs.put(home.concat(s.p.split('/')), s.dir ? dir() : file(s.c || '')); });
    mfs.on(function () { self.renderTree(); });
    this.box = { win: { fs: this.fs, cwd: this.cwd }, mac: { fs: mfs, cwd: home.slice() } };
  };

  TerminalSim.prototype.build = function () {
    var o = this.opts, self = this;
    this.root.innerHTML =
      (o.hideToolbar ? '' :
        '<div class="term-toolbar">' +
        (o.lockOs ? '<span class="chip">' + (o.lockOs === 'win' ? '🪟 윈도우 전용 실습' : '🍎 맥 전용 실습') + '</span>' :
          '<div class="seg" role="group" aria-label="운영체제 선택">' +
          (o.machines ? '<button type="button" data-os="win">🪟 회사 PC</button><button type="button" data-os="mac">🍎 집 맥</button></div>' :
          '<button type="button" data-os="win">🪟 Windows</button><button type="button" data-os="mac">🍎 Mac</button></div>')) +
        (this.ownFs ? '<button type="button" class="btn sm ghost reset">↺ 처음 상태로</button>' : '') + '</div>') +
      (this.missions.length ? '<div class="mission"></div>' : '') +
      '<div class="term-wrap' + (o.hideTree ? ' no-tree' : '') + '">' +
      '<div class="terminal"><div class="term-titlebar"><span class="dots"><i></i><i></i><i></i></span><span class="ttl"></span></div>' +
      '<div class="term-body"><div class="term-out"></div><div class="term-input-row"><span class="p"></span>' +
      '<input class="term-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="명령어 입력"></div>' +
      (o.slashDemo ? '<div class="sl-menu" hidden></div>' : '') +
      (o.claudeSim ? '<div class="cl-status" hidden><span class="cl-mode"></span><button type="button" class="cl-cycle" title="권한 모드 바꾸기">Shift+Tab</button></div>' : '') + '</div></div>' +
      (o.hideTree ? '' : '<div class="tree" aria-label="폴더 트리"></div>') + '</div>';

    this.term = this.root.querySelector('.terminal');
    this.out = this.root.querySelector('.term-out');
    this.body = this.root.querySelector('.term-body');
    this.input = this.root.querySelector('.term-input');
    this.promptEl = this.root.querySelector('.term-input-row .p');
    this.treeEl = this.root.querySelector('.tree');
    this.missionEl = this.root.querySelector('.mission');
    this.clStatus = this.root.querySelector('.cl-status');
    if (this.clStatus) this.clStatus.querySelector('.cl-cycle').addEventListener('click', function (e) { e.stopPropagation(); self.cycleMode(); self.input.focus(); });

    this.root.querySelectorAll('[data-os]').forEach(function (b) {
      b.addEventListener('click', function () { self.setOs(b.getAttribute('data-os')); });
    });
    var rs = this.root.querySelector('.reset');
    if (rs) rs.addEventListener('click', function () {
      if (self.box && self.os !== 'win') { self.os = 'win'; self.applyOs(); }
      self.fs = new VFS(); self.fs.on(function () { self.renderTree(); });
      self.resetPkg(); self.applySeed(); self.initMachines();
      self.claude = null; self.cwd = (o.startCwd || self.fs.home).slice(); self.out.innerHTML = ''; self.welcome(); self.updatePrompt(); self.renderTree(); self.input.focus();
    });
    this.body.addEventListener('click', function () { if (!getSelection().toString()) self.input.focus(); });
    // 힌트 속 `코드`를 누르면 입력창에 넣어준다 (긴 설치 명령 따라 치기용)
    this.root.addEventListener('click', function (e) {
      var c = e.target.closest('.mhint code, .term-hint code');
      if (!c) return;
      self.input.value = c.textContent; self.input.focus();
      if (self.slash) self.slMenu();
    });
    if (o.slashDemo) {
      this.menuEl = this.root.querySelector('.sl-menu');
      this.input.addEventListener('input', function () { self.slMenu(); });
      this.menuEl.addEventListener('mousedown', function (e) {
        var b = e.target.closest('[data-n]');
        if (b) { e.preventDefault(); self.input.value = '/' + b.getAttribute('data-n') + ' '; self.slMenu(); self.input.focus(); }
      });
    }
    this.input.addEventListener('keydown', function (e) { self.onKey(e); });

    this.applyOs();
    this.welcome();
    this.renderTree();
    this.renderMission();
  };

  TerminalSim.prototype.applyOs = function () {
    var win = this.os === 'win';
    this.term.className = 'terminal ' + this.os;
    this.root.querySelector('.ttl').textContent = win ? 'Windows PowerShell' : 'me — zsh';
    this.root.querySelectorAll('[data-os]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-os') === this.os); }, this);
    this.updatePrompt();
  };
  TerminalSim.prototype.promptText = function () {
    if (this.claude) return '> ';
    if (this.os === 'win') return 'PS ' + winPath(this.cwd) + '> ';
    // 맥 기본 프롬프트는 "지금 폴더 이름"만 보여주고, 홈이면 ~
    var base = sameSegs(this.cwd, this.fs.home) ? '~' : (this.cwd.length ? this.cwd[this.cwd.length - 1] : '/');
    return 'me@MacBook ' + base + ' % ';
  };
  TerminalSim.prototype.updatePrompt = function () {
    this.promptEl.textContent = this.promptText();
    if (this.clStatus) {
      this.clStatus.hidden = !this.claude;
      if (this.claude) { var m = CL_MODES[this.claude.mode]; this.clStatus.querySelector('.cl-mode').textContent = m.bar + '  (shift+tab 으로 바꾸기)'; this.clStatus.className = 'cl-status m-' + this.claude.mode; }
    }
  };

  TerminalSim.prototype.setOs = function (os) {
    if (os === this.os) return;
    if (this.box) { this.box[this.os].cwd = this.cwd; this.fs = this.box[os].fs; this.cwd = this.box[os].cwd; }
    this.os = os;
    if (!this.opts.deskDemo && !this.opts.rewindDemo && !this.opts.slashDemo && !this.opts.skillDemo && !this.opts.hookDemo) this.claude = null;
    if (CC.store) CC.store.set('termOs', os);
    this.applyOs();
    if (this.box) this.line(os === 'win' ? '— 🪟 회사 윈도우 PC 앞에 앉았어 (폴더도 이 PC 것) —' : '— 🍎 집 맥 앞에 앉았어. 이 맥엔 아직 버디챗 폴더가 없어! —', 'info');
    else this.line(os === 'win' ? '— 🪟 윈도우(PowerShell) 모드로 바꿨어 —' : '— 🍎 맥(zsh) 모드로 바꿨어. 맥 명령어로 쳐봐! —', 'info');
    this.renderTree(); this.renderMission();
    this.input.focus();
  };

  TerminalSim.prototype.welcome = function () {
    if (this.opts.deskDemo) return this.deskOpen();
    if (this.opts.rewindDemo) return this.rwOpen();
    if (this.opts.slashDemo) return this.slOpen();
    if (this.opts.skillDemo) return this.skOpen();
    if (this.opts.hookDemo) return this.hkOpen();
    if (this.os === 'win') this.line('Windows PowerShell  (연습용 가짜 터미널 · 진짜 PC는 안전해요)', 'dim');
    else this.line('Last login: today on ttys000  (연습용 가짜 터미널 · 진짜 Mac은 안전해요)', 'dim');
    this.line('💡 help 를 치면 쓸 수 있는 명령어 목록이 나와.', 'dim');
  };

  /* 출력 */
  TerminalSim.prototype.line = function (text, cls) {
    var d = document.createElement('div');
    d.className = 'term-line ' + (cls || '');
    d.textContent = text;
    this.out.appendChild(d); this.scroll();
  };
  TerminalSim.prototype.html = function (h, cls) {
    var d = document.createElement('div');
    d.className = 'term-line ' + (cls || '');
    d.innerHTML = h;
    this.out.appendChild(d); this.scroll();
  };
  TerminalSim.prototype.hint = function (text) {
    var d = document.createElement('div');
    d.className = 'term-hint';
    d.innerHTML = '💡 ' + CC.mdInline(text);
    this.out.appendChild(d); this.scroll();
  };
  TerminalSim.prototype.err = function (text) { this.line(text, 'err'); };
  TerminalSim.prototype.scroll = function () { this.body.scrollTop = this.body.scrollHeight; };

  /* 키보드 */
  TerminalSim.prototype.onKey = function (e) {
    var inp = this.input;
    if (this.slash && this.slKey(e)) return;
    if (e.key === 'Enter') { e.preventDefault(); var v = inp.value; inp.value = ''; this.run(v); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (this.hIdx > 0) { this.hIdx--; inp.value = this.history[this.hIdx] || ''; } }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (this.hIdx < this.history.length) { this.hIdx++; inp.value = this.history[this.hIdx] || ''; } }
    else if (e.key === 'Tab' && e.shiftKey) { e.preventDefault(); if (this.claude) this.cycleMode(); }
    else if (e.key === 'Tab') { e.preventDefault(); this.complete(); }
    else if (e.key === 'c' && e.ctrlKey && inp.selectionStart === inp.selectionEnd) {
      // 선택한 글자가 없을 때만 Ctrl+C = 입력 취소 (선택했으면 평소처럼 복사)
      e.preventDefault();
      if (this.claude) { this.claudeCtrlC(); return; }
      this.html('<span class="p">' + esc(this.promptText()) + '</span>' + esc(inp.value) + '^C', 'cmd'); inp.value = '';
    }
    else if (e.key === 'Escape' && this.claude && this.rw) {
      // 진짜처럼: 입력칸이 비었을 때 Esc 두 번 = 되감기 메뉴, 글자가 있으면 지우기만
      e.preventDefault();
      var twice = this.escAt && Date.now() - this.escAt < 900;
      this.escAt = twice ? 0 : Date.now();
      if (twice) { if (inp.value) inp.value = ''; else this.run('/rewind'); }
    }
    else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); this.out.innerHTML = ''; }
  };
  TerminalSim.prototype.complete = function () {
    var v = this.input.value, m = v.match(/^(.*?)(\S*)$/), before = m[1], part = m[2];
    if (!before.trim()) return; // 명령어 자체 자동완성은 생략
    var sep = Math.max(part.lastIndexOf('/'), part.lastIndexOf('\\'));
    var dirPart = sep >= 0 ? part.slice(0, sep + 1) : '', namePart = sep >= 0 ? part.slice(sep + 1) : part;
    var node = this.fs.find(dirPart ? resolve(this.cwd, dirPart, this.os, this.fs.home) : this.cwd);
    if (!node || node.type !== 'dir') return;
    var low = namePart.toLowerCase();
    var hits = Object.keys(node.children).filter(function (k) { return k.toLowerCase().indexOf(low) === 0; });
    if (hits.length === 1) {
      var name = hits[0];
      // 띄어쓰기 있는 이름: PowerShell은 따옴표로 감싸고, zsh는 띄어쓰기 앞에 \ 를 붙인다
      if (name.indexOf(' ') >= 0) this.input.value = before + (this.os === 'win' ? "'" + (dirPart || '.\\') + name + "'" : dirPart + name.replace(/ /g, '\\ '));
      else this.input.value = before + dirPart + name;
    }
    else if (hits.length > 1) this.line(hits.join('   '), 'dim');
  };

  /* 실행 */
  TerminalSim.prototype.run = function (raw) {
    this.html('<span class="p">' + esc(this.promptText()) + '</span>' + esc(raw), 'cmd');
    var line = raw.trim();
    if (!line) return;
    this.history.push(line); this.hIdx = this.history.length;
    if (this.claude) {
      this.claude.ctrlc = false;
      this.last = this.claudeRun(line);
      this.updatePrompt(); this.renderTree();
      if (this.opts.onRun) this.opts.onRun(this, this.last);
      this.checkMission();
      return;
    }

    this.lastRaw = line;
    if (this.cli && this.os === 'win' && /^\[(system\.)?console\]::outputencoding\s*=\s*\[(system\.)?text\.encoding\]::utf-?8$/i.test(line)) {
      this.cli.utf8 = true;
      this.line('(이제 이 창에서는 > 로 저장해도 한글이 안 깨져. 창을 새로 열면 다시 쳐야 해)', 'dim');
      this.last = { cmd: raw.trim(), canon: 'win-utf8', ok: true, args: [] };
      this.checkMission(); return;
    }
    if (this.cli && (line = this.cliPipe(line)) === null) {   // 파이프 왼쪽에서 멈춤
      this.last = { cmd: raw.trim(), canon: 'claude-pipe-fail', ok: false, args: [] };
      this.checkMission(); return;
    }
    var toks = tokenize(line, this.os), redirect = null, gt = toks.indexOf('>'), gtt = toks.indexOf('>>');
    this.append = false;
    if (gtt >= 0) { redirect = toks[gtt + 1]; toks = toks.slice(0, gtt); this.append = true; }
    else if (gt >= 0) { redirect = toks[gt + 1]; toks = toks.slice(0, gt); }
    if (!toks.length) return;
    var name = toks[0], args = toks.slice(1), win = this.os === 'win';
    var key = win ? name.toLowerCase() : name;
    if (win && key === 'cd..') { key = 'cd'; args = ['..']; }
    if (win && key === 'cd\\') { key = 'cd'; args = ['\\']; }

    var canon = (win ? WIN : MAC)[key], res;
    if (!canon) res = this.unknown(name);
    else res = this['c_' + canon](args, redirect, name);
    res = res || { ok: true };
    this.last = { cmd: name, canon: res.canon || canon, ok: res.ok !== false, args: args, sub: res.sub };

    this.updatePrompt();
    this.renderTree();
    if (this.opts.onRun) this.opts.onRun(this, this.last);
    this.checkMission();
  };

  TerminalSim.prototype.notCmd = function (name) {
    if (this.os === 'win') this.err(name + " : '" + name + "' 용어가 cmdlet, 함수, 스크립트 파일 또는 실행할 수 있는 프로그램 이름으로 인식되지 않습니다.");
    else this.err('zsh: command not found: ' + name);
  };
  TerminalSim.prototype.unknown = function (name) {
    var win = this.os === 'win', low = name.toLowerCase();
    this.notCmd(name);
    if (!win && MAC[low]) this.hint('맥 명령어는 **소문자**로 쳐. `' + low + '` 라고 쳐봐.');
    else if (!win && ON_MAC_TYPED_WIN[low]) this.hint('`' + name + '` 은(는) 윈도우 명령이야. 맥에서는 `' + ON_MAC_TYPED_WIN[low] + '` 를 써.');
    else if (win && ON_WIN_TYPED_MAC[low]) this.hint('`' + name + '` 은(는) 맥 명령이야. 윈도우 PowerShell에서는 `' + ON_WIN_TYPED_MAC[low] + '` 를 써.');
    else {
      var names = Object.keys(win ? WIN : MAC), best = null, bd = 3;
      names.forEach(function (n) { var d = lev(low, n); if (d < bd) { bd = d; best = n; } });
      if (best && bd <= 2) this.hint('오타인 것 같아. 혹시 `' + best + '` ?');
      else this.hint('처음 보는 명령어야. `help` 를 치면 쓸 수 있는 명령어가 나와.');
    }
    return { ok: false, canon: null };
  };

  TerminalSim.prototype.notFound = function (cmd, segs, arg) {
    if (this.os === 'win') this.err(cmd + " : '" + winPath(segs) + "' 경로는 존재하지 않으므로 찾을 수 없습니다.");
    else this.err(cmd + ': ' + (cmd === 'cd' ? 'no such file or directory: ' + arg : arg + ': No such file or directory'));
    // 비슷한 이름 찾아주기
    var parent = this.fs.find(segs.slice(0, -1));
    var base = (segs[segs.length - 1] || '').toLowerCase();
    if (parent && parent.type === 'dir') {
      var near = Object.keys(parent.children).filter(function (k) { return lev(k.toLowerCase(), base) <= 2; })[0];
      if (near) { this.hint('비슷한 이름이 있어. 혹시 `' + near + '` ?'); return; }
    }
    this.hint('`' + arg + '` 이(가) 여기 없어. 먼저 `' + (this.os === 'win' ? 'ls` (또는 `dir`)' : 'ls`') + '로 지금 폴더에 뭐가 있는지 봐!');
  };

  TerminalSim.prototype.psTable = function (parentSegs, rows) {
    var h = '\n    디렉터리: ' + winPath(parentSegs) + '\n\n\nMode                 LastWriteTime         Length Name\n----                 -------------         ------ ----\n';
    var html = esc(h);
    rows.forEach(function (r) {
      var mode = r.dir ? 'd-----' : '-a----';
      var len = r.dir ? '' : String(r.len);
      html += esc(mode + '        ' + today() + '  ' + (new Array(14 - len.length + 1).join(' ')) + len + ' ') +
        (r.dir ? '<span class="d">' + esc(r.name) + '</span>' : esc(r.name)) + '\n';
    });
    this.html(html, 'table');
  };

  TerminalSim.prototype.splitFlags = function (args) {
    var flags = [], rest = [];
    args.forEach(function (a) { (a.charAt(0) === '-' && a.length > 1 ? flags : rest).push(a); });
    return { flags: flags.map(function (f) { return f.toLowerCase(); }), rest: rest };
  };

  /* ---- 명령어 하나하나 ---- */
  TerminalSim.prototype.c_pwd = function () {
    if (this.os === 'win') this.line('\nPath\n----\n' + winPath(this.cwd) + '\n');
    else this.line(macPath(this.cwd));
  };

  TerminalSim.prototype.c_ls = function (args, _r, cmd) {
    var a = this.splitFlags(args), target = a.rest[0];
    var segs = target ? resolve(this.cwd, target, this.os, this.fs.home) : this.cwd.slice();
    var node = this.fs.find(segs);
    if (!node) { this.notFound(this.os === 'win' ? cmd : 'ls', segs, target); return { ok: false }; }
    if (node.type === 'file') { this.line(target); return; }
    var names = Object.keys(node.children).sort(function (x, y) { return x.localeCompare(y); });
    // 맥: 점(.)으로 시작하는 숨김 파일은 ls -a 를 붙여야 보인다
    if (this.os === 'mac' && !a.flags.some(function (f) { return /^-[a-z]*a/.test(f); })) names = names.filter(function (n) { return n.charAt(0) !== '.'; });
    // 윈도우: git이 만든 .git 폴더는 '숨김' 속성이라 -Force 를 붙여야 보인다
    if (this.os === 'win' && !a.flags.some(function (f) { return /^-(force|hidden)$/i.test(f); })) names = names.filter(function (n) { return n !== '.git'; });
    if (!names.length) { this.line('(빈 폴더라서 아무것도 안 나와)', 'dim'); return; }
    if (this.os === 'win') {
      var dirs = names.filter(function (n) { return node.children[n].type === 'dir'; });
      var files = names.filter(function (n) { return node.children[n].type === 'file'; });
      this.psTable(this.fs.canon(segs), dirs.map(function (n) { return { name: n, dir: true }; })
        .concat(files.map(function (n) { return { name: n, len: new Blob([node.children[n].content]).size }; })));
    } else {
      this.html(names.map(function (n) { return node.children[n].type === 'dir' ? '<span class="d">' + esc(n) + '</span>' : esc(n); }).join('    '));
    }
  };

  TerminalSim.prototype.c_cd = function (args, _r, cmd) {
    var rest = this.splitFlags(args).rest, target = rest[0];
    if (!target) { if (this.os === 'mac') this.cwd = this.fs.home.slice(); return; }
    if (rest.length > 1) {
      if (this.os === 'win') this.err("Set-Location : '" + rest[1] + "' 인수를 허용하는 위치 매개 변수를 찾을 수 없습니다.");
      else this.err('cd: string not in pwd: ' + rest[0]);
      this.hint('이름에 **띄어쓰기**가 있으면 터미널은 단어 여러 개로 알아들어. 따옴표로 묶어: `cd "' + rest.join(' ') + '"`');
      return { ok: false };
    }
    var segs = resolve(this.cwd, target, this.os, this.fs.home);
    var node = this.fs.find(segs);
    if (!node) { this.notFound(this.os === 'win' ? cmd : 'cd', segs, target); return { ok: false }; }
    if (node.type !== 'dir') {
      if (this.os === 'win') this.err(cmd + " : '" + winPath(segs) + "' 경로는 폴더가 아닙니다.");
      else this.err('cd: not a directory: ' + target);
      this.hint('`' + target + '` 은(는) **파일**이야. cd 로는 폴더에만 들어갈 수 있어.');
      return { ok: false };
    }
    this.cwd = this.fs.canon(segs);
  };

  TerminalSim.prototype.mkOne = function (name, allowParents) {
    var segs = resolve(this.cwd, name, this.os, this.fs.home);
    var parent = segs.slice(0, -1), base = segs[segs.length - 1];
    if (!base) return { ok: false };
    var pnode = this.fs.find(parent);
    if (!pnode) {
      if (!allowParents) { this.err('mkdir: ' + name + ': No such file or directory'); this.hint('중간 폴더가 없어. 맥에서는 `mkdir -p ' + name + '` 처럼 -p 를 붙이면 한 번에 만들어.'); return { ok: false }; }
      for (var i = 1; i <= parent.length; i++) {
        if (!this.fs.find(parent.slice(0, i))) this.fs.add(parent.slice(0, i - 1), parent[i - 1], dir());
      }
      pnode = this.fs.find(parent);
    }
    if (pnode.type !== 'dir') { this.err('mkdir: ' + name + ': Not a directory'); return { ok: false }; }
    if (this.fs.keyOf(pnode, base) != null) {
      if (this.os === 'win') this.err("mkdir : 지정한 이름 " + winPath(this.fs.canon(parent).concat(base)) + "을(를) 가진 항목이 이미 있습니다.");
      else this.err('mkdir: ' + name + ': File exists');
      this.hint('`' + base + '` 은(는) 이미 있어! `cd ' + base + '` 로 들어가면 돼.');
      return { ok: false };
    }
    this.fs.add(parent, base, dir());
    return { ok: true, parent: this.fs.canon(parent), base: base };
  };

  TerminalSim.prototype.c_mkdir = function (args) {
    var a = this.splitFlags(args), self = this;
    if (!a.rest.length) {
      if (this.os === 'win') this.err('mkdir : 폴더 이름이 빠졌습니다.');
      else this.err('usage: mkdir [-pv] [-m mode] directory_name ...');
      this.hint('만들 폴더 이름을 같이 적어야 해. 예) `mkdir my-app`');
      return { ok: false };
    }
    var names = a.rest;
    if (this.os === 'win') {
      // PowerShell: 여러 개는 쉼표로 (mkdir a, b). 띄어쓰기로 나열하면 에러 (직접 확인함)
      var joined = a.rest.join(' ');
      if (joined.indexOf(',') >= 0) names = joined.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      else if (a.rest.length > 1) {
        this.err("mkdir : '" + a.rest[1] + "' 인수를 허용하는 위치 매개 변수를 찾을 수 없습니다.");
        this.hint('PowerShell은 이름에 **띄어쓰기**가 있으면 에러가 나 (맥은 반대로 폴더가 여러 개 생겨). 하나로 만들려면 `my-app` 처럼 - 를, 여러 개를 한 번에 만들려면 쉼표: `mkdir ios, server`');
        return { ok: false };
      }
    }
    var made = [], ok = true;
    names.forEach(function (n) {
      var r = self.mkOne(n, self.os === 'win' || a.flags.indexOf('-p') >= 0);
      if (r.ok) made.push(r); else ok = false;
    });
    if (this.os === 'win' && made.length) {
      var byParent = {};
      made.forEach(function (r) { var k = r.parent.join('/'); (byParent[k] = byParent[k] || { segs: r.parent, rows: [] }).rows.push({ name: r.base, dir: true }); });
      Object.keys(byParent).forEach(function (k) { self.psTable(byParent[k].segs, byParent[k].rows); });
    }
    if (this.os === 'mac' && a.rest.length > 1 && made.length > 1) {
      this.hint('폴더가 **' + made.length + '개** 생겼어! 띄어쓰기는 "이름이 여러 개"라는 뜻이야. 하나로 만들려면 `my-app` 처럼 띄어쓰기 대신 - 를 써.');
    }
    return { ok: ok && made.length > 0 };
  };

  TerminalSim.prototype.c_newitem = function (args) {
    var type = 'file', name = null;
    for (var i = 0; i < args.length; i++) {
      var a = args[i].toLowerCase();
      if (a === '-itemtype' || a === '-type') { type = (args[++i] || '').toLowerCase() === 'directory' ? 'dir' : 'file'; }
      else if (a === '-name' || a === '-path') { name = args[++i]; }
      else if (a.charAt(0) === '-') { /* -Force 등은 무시 */ }
      else if (!name) name = args[i];
    }
    if (!name) { this.err('New-Item : 이름이 빠졌습니다.'); this.hint('예) `New-Item notes.txt` (빈 파일 만들기)'); return { ok: false, canon: 'touch' }; }
    if (type === 'dir') { var r = this.c_mkdir([name]); return { ok: r.ok, canon: 'mkdir' }; }
    var segs = resolve(this.cwd, name, this.os, this.fs.home), parent = segs.slice(0, -1), base = segs[segs.length - 1];
    var p = this.fs.find(parent);
    if (!p || p.type !== 'dir') { this.notFound('New-Item', parent, parent.join('\\')); return { ok: false, canon: 'touch' }; }
    if (this.fs.keyOf(p, base) != null) { this.err("New-Item : '" + winPath(this.fs.canon(parent).concat(base)) + "' 경로의 파일이 이미 있습니다."); return { ok: false, canon: 'touch' }; }
    this.fs.add(parent, base, file(''));
    this.psTable(this.fs.canon(parent), [{ name: base, len: 0 }]);
    return { ok: true, canon: 'touch' };
  };

  TerminalSim.prototype.c_touch = function (args) {
    var a = this.splitFlags(args), self = this, ok = true;
    if (!a.rest.length) { this.err('usage: touch file ...'); this.hint('예) `touch notes.txt` (빈 파일 만들기)'); return { ok: false }; }
    a.rest.forEach(function (n) {
      var segs = resolve(self.cwd, n, self.os, self.fs.home), parent = segs.slice(0, -1), base = segs[segs.length - 1];
      var p = self.fs.find(parent);
      if (!p || p.type !== 'dir') { self.err('touch: ' + n + ': No such file or directory'); ok = false; return; }
      if (self.fs.keyOf(p, base) == null) self.fs.add(parent, base, file(''));
    });
    return { ok: ok };
  };

  TerminalSim.prototype.c_cat = function (args, _r, cmd) {
    var a = this.splitFlags(args), self = this, ok = true;
    if (!a.rest.length) { this.hint('읽을 파일 이름을 같이 적어줘. 예) `cat hello.txt`'); return { ok: false }; }
    a.rest.forEach(function (n) {
      var segs = resolve(self.cwd, n, self.os, self.fs.home), node = self.fs.find(segs);
      if (!node) { self.notFound(self.os === 'win' ? 'Get-Content' : 'cat', segs, n); ok = false; return; }
      if (node.type === 'dir') {
        if (self.os === 'win') self.err("Get-Content : '" + winPath(self.fs.canon(segs)) + "' 경로에 액세스할 수 없습니다. 폴더입니다.");
        else self.err('cat: ' + n + ': Is a directory');
        self.hint('`' + n + '` 은(는) 폴더야. 폴더 안을 보려면 `ls ' + n + '`');
        ok = false; return;
      }
      self.line(node.content || '');
    });
    return { ok: ok };
  };

  TerminalSim.prototype.c_open = function (args) {
    var target = this.splitFlags(args).rest[0];
    if (!target && this.os === 'mac') { this.err('Usage: open [-e] [-t] [-f] [-W] [-R] [-n] [-g] [-h] [-s <partial SDK name>][-b <bundle identifier>] [-a <application>] [filenames]'); this.hint('지금 폴더를 열려면 점을 붙여: `open .`'); return { ok: false }; }
    var segs = target ? resolve(this.cwd, target, this.os, this.fs.home) : this.fs.home.slice();
    var node = this.fs.find(segs);
    if (!node) { this.notFound(this.os === 'win' ? 'explorer' : 'open', segs, target); return { ok: false }; }
    var p = this.os === 'win' ? winPath(this.fs.canon(segs)) : macPath(this.fs.canon(segs));
    this.line('📂 (' + (this.os === 'win' ? '파일 탐색기' : 'Finder') + ' 창이 열렸다고 상상해 봐: ' + p + ')', 'info');
    if (this.treeEl) { this.treeEl.classList.remove('flash'); void this.treeEl.offsetWidth; this.treeEl.classList.add('flash'); }
  };

  TerminalSim.prototype.c_clear = function () { this.out.innerHTML = ''; };

  TerminalSim.prototype.c_rm = function (args, _r, cmd) {
    var a = this.splitFlags(args), self = this, ok = true;
    var rec = a.flags.some(function (f) { return ['-r', '-rf', '-fr', '-recurse'].indexOf(f) >= 0; });
    if (!a.rest.length) { this.hint('지울 이름을 같이 적어야 해. (⚠️ 진짜 터미널에선 휴지통으로 안 가!)'); return { ok: false }; }
    a.rest.forEach(function (n) {
      var segs = resolve(self.cwd, n, self.os, self.fs.home), node = self.fs.find(segs);
      if (!node) { self.notFound(self.os === 'win' ? 'Remove-Item' : 'rm', segs, n); ok = false; return; }
      var c = self.fs.canon(segs);
      if (startsWith(self.cwd, c)) { self.err((self.os === 'win' ? 'Remove-Item' : 'rm') + ': ' + n + ': 지금 사용 중인 폴더입니다.'); self.hint('지금 서 있는 폴더(또는 그 바깥)는 못 지워. `cd ..` 로 먼저 나와.'); ok = false; return; }
      if (node.type === 'dir' && !rec) {
        if (self.os === 'mac') { self.err('rm: ' + n + ': is a directory'); self.hint('폴더는 `rm -r 폴더이름` 이어야 지워져. 그만큼 위험하다는 뜻!'); ok = false; return; }
        if (Object.keys(node.children).length) { self.err("Remove-Item : '" + winPath(c) + "' 항목에 하위 항목이 있으며 Recurse 매개 변수를 지정하지 않았습니다."); self.hint('안에 뭐가 든 폴더는 `-Recurse` 를 붙여야 지워져. 그만큼 위험하다는 뜻!'); ok = false; return; }
      }
      self.fs.remove(c.slice(0, -1), c[c.length - 1]);
      self.line('(삭제됨: ' + n + ')', 'dim');
    });
    if (ok) CC.toast('🗑️ 휴지통을 거치지 않고 바로 지워졌어!', 'warn');
    return { ok: ok };
  };
  TerminalSim.prototype.c_rmdir = function (args) {
    var n = this.splitFlags(args).rest[0];
    if (!n) return { ok: false };
    var segs = resolve(this.cwd, n, this.os, this.fs.home), node = this.fs.find(segs);
    if (!node) { this.notFound('rmdir', segs, n); return { ok: false, canon: 'rm' }; }
    if (node.type !== 'dir' || Object.keys(node.children).length) { this.err('rmdir: ' + n + ': Directory not empty'); return { ok: false, canon: 'rm' }; }
    var c = this.fs.canon(segs); this.fs.remove(c.slice(0, -1), c[c.length - 1]);
    return { ok: true, canon: 'rm' };
  };

  TerminalSim.prototype.c_echo = function (args, redirect, quiet) {
    var text = args.join(' ');
    if (redirect) {
      var segs = resolve(this.cwd, redirect, this.os, this.fs.home), parent = segs.slice(0, -1), base = segs[segs.length - 1];
      var p = this.fs.find(parent);
      if (!p || p.type !== 'dir') { this.err('폴더가 없어서 파일을 못 만들었어: ' + redirect); return { ok: false }; }
      var k = this.fs.keyOf(p, base);
      if (k != null && p.children[k].type === 'file') {
        var f = p.children[k];
        f.content = this.append ? (f.content ? f.content + '\n' : '') + text : text;
        this.fs.emit();
      }
      else this.fs.add(parent, base, file(text));
      if (this.os === 'win' && /^\.gitignore$/i.test(base)) {
        var gf = this.fs.find(parent.concat(base));
        if (quiet !== true) {
          gf.utf16 = true;
          this.line('(⚠️ 윈도우 기본 PowerShell 5.1에선 > 와 >> 가 파일을 UTF-16 글자 방식으로 저장해. 그러면 git이 .gitignore 를 못 읽어! 이 연습장도 똑같이 흉내 냈어. Remove-Item .gitignore 로 지우고 Add-Content .gitignore .env 로 다시 만들어.)', 'dim');
        } else if (!this.append) gf.utf16 = false;
        else if (gf.utf16) this.hint('이 .gitignore 는 이미 UTF-16 으로 저장돼 있어서 덧붙여도 git이 못 읽어. `Remove-Item .gitignore` 로 지우고 `Add-Content .gitignore .env` 로 새로 만들어!');
      }
      if (this.os === 'mac' && /\.zprofile$/.test(base) && /brew shellenv/.test(text)) this.pkg.mac.brewProfile = true;
      return;
    }
    this.line(text);
  };

  // Add-Content 파일 내용 / Set-Content 파일 내용 (-Path, -Value 도 받음)
  TerminalSim.prototype.contentArgs = function (args) {
    var path = null, val = [];
    for (var i = 0; i < args.length; i++) {
      var a = args[i], low = a.toLowerCase();
      if (low === '-path') path = args[++i];
      else if (low === '-value') val.push(args[++i]);
      else if (path === null) path = a; else val.push(a);
    }
    return { path: path, text: val.join(' ') };
  };
  TerminalSim.prototype.c_addcontent = function (args) { return this.writeContent(args, true); };
  TerminalSim.prototype.c_setcontent = function (args) { return this.writeContent(args, false); };
  TerminalSim.prototype.writeContent = function (args, append) {
    var c = this.contentArgs(args);
    if (!c.path || !c.text) { this.err('사용법: ' + (append ? 'Add-Content' : 'Set-Content') + ' 파일이름 내용'); this.hint('예) `Add-Content .gitignore .env` (.gitignore 맨 끝에 .env 한 줄 추가)'); return { ok: false }; }
    var was = this.append; this.append = append;
    var r = this.c_echo([c.text.replace(/^["']|["']$/g, '')], c.path.replace(/^["']|["']$/g, ''), true);
    this.append = was;
    return r;
  };
  TerminalSim.prototype.c_whoami = function () { this.line(this.os === 'win' ? 'my-pc\\me' : 'me'); };
  TerminalSim.prototype.c_claude = function (args, redirect) {
    if (this.cli) return this.cliRun(args, redirect);
    if (this.ag) { if (!/^(-c|--continue)$/.test(args[0] || '')) this.ag.talk = []; this.ag.jobs = []; }
    if (this.plug && /^plugins?$/.test(args[0] || '')) return this.plRun(args.slice(1));
    if (this.mcp) return args[0] === 'mcp' ? this.mcRun(args.slice(1)) : this.mcOpen(args);
    if (this.er) return this.startClaude(args);
    if (this.opts.pkg) return this.c_bin(args, null, 'claude');
    if (this.opts.claudeSim) return this.startClaude(args);
    this.line('(여기는 연습장이라 Claude Code가 없어. 진짜 터미널에서 claude 를 치면 실행돼. 파트 1 "Claude Code 두 가지 사용법"에서 자세히!)', 'info');
  };
  TerminalSim.prototype.c_help = function () {
    var win = this.os === 'win';
    var rows = win ? [
      ['pwd', '지금 어느 폴더인지'], ['ls  또는  dir', '폴더 안 목록 보기'], ['cd 폴더이름', '폴더로 들어가기 (cd .. = 한 칸 위로)'],
      ['mkdir 이름', '폴더 만들기'], ['New-Item 이름', '빈 파일 만들기 (맥의 touch)'], ['cat 파일이름', '파일 내용 보기'],
      ['explorer .', '지금 폴더를 탐색기로 열기 (맥의 open .)'], ['cls', '화면 지우기'], ['rm 이름', '⚠️ 삭제 (휴지통 안 거침)']
    ] : [
      ['pwd', '지금 어느 폴더인지'], ['ls', '폴더 안 목록 보기'], ['cd 폴더이름', '폴더로 들어가기 (cd .. = 한 칸 위로)'],
      ['mkdir 이름', '폴더 만들기'], ['touch 이름', '빈 파일 만들기'], ['cat 파일이름', '파일 내용 보기'],
      ['open .', '지금 폴더를 Finder로 열기'], ['clear', '화면 지우기'], ['rm 이름', '⚠️ 삭제 (휴지통 안 거침)']
    ];
    if (this.opts.claudeSim) rows = rows.slice(0, 3).concat([['claude', 'Claude Code 켜기 (연습장 흉내)'], ['claude -c', '이 폴더의 최근 대화 이어서 켜기'], ['claude -p "질문"', '한 번만 묻고 바로 끝내기'], ['claude --version', '버전 확인']]);
    if (this.opts.pkg) rows = rows.slice(0, 3).concat(win ? [
      ['winget search 이름', '패키지 찾기 (ID 확인)'], ['winget install --id ID -e', '설치'], ['winget list', '설치된 목록'],
      ['winget upgrade', '업데이트 확인 (--all = 전부)'], ['winget uninstall --id ID', '삭제'], ['node -v', '버전 확인 = 설치 확인'], ['exit', '창 닫기 (연습장: 새 창 열기)']
    ] : [
      ['brew install 이름', '설치'], ['brew search 이름', '패키지 찾기'], ['brew list', '설치된 목록'],
      ['brew upgrade', '전부 업데이트'], ['brew uninstall 이름', '삭제'], ['node -v', '버전 확인 = 설치 확인'], ['exit', '창 닫기 (연습장: 새 창 열기)']
    ]);
    this.line((win ? '🪟 PowerShell' : '🍎 맥 zsh') + ' 명령어 (시뮬레이터 도움말)', 'info');
    this.line(rows.map(function (r) { return '  ' + (r[0] + '                    ').slice(0, 18) + r[1]; }).join('\n'));
    this.line('⌨️  ↑ 키 = 이전 명령 다시 · Tab = 이름 자동완성', 'dim');
  };

  /* ---------------- 설치 도구 흉내 (winget / Homebrew) ----------------
     pkg[os].installed[key] = 'ready'(바로 사용) | 'newwin'(설치됐지만 새 창을 열어야 인식)
     맥: brew(설치됨) · brewPath(지금 창이 brew 위치를 앎) · brewProfile(.zprofile에 적어 둠 → 새 창도 앎) */
  TerminalSim.prototype.resetPkg = function () {
    var p = this.opts.pkg || {};
    function mk(o) {
      var s = { installed: {}, brew: false, brewPath: false, brewProfile: false, upgraded: false };
      ((o && o.installed) || []).forEach(function (k) { s.installed[k] = 'ready'; });
      if (o && o.brew) { s.brew = s.brewPath = s.brewProfile = true; }
      return s;
    }
    this.pkg = { win: mk(p.win), mac: mk(p.mac) };
  };
  TerminalSim.prototype.applySeed = function () {
    var fs = this.fs, home = fs.home;
    (this.opts.seed || []).forEach(function (s) { fs.put(home.concat(s.p.split('/')), s.dir ? dir() : file(s.c || '')); });
    var gs = this.opts.gitSeed;   // { at:'projects/buddy-chat', commits:['첫 세이브', ...] } → 이미 세이브가 있는 저장소
    if (gs) {
      var at = home.concat(gs.at.split('/'));
      fs.put(at.concat('.git'), dir());
      var snap = this.gitWork(at);
      fs.repos = {}; fs.repos[at.join('/')] = { staged: {}, remote: gs.remote || null, upstream: false, commits: gs.commits.map(function (m) { return { id: gitId(), msg: m, snap: snap }; }) };
    }
    this.planFixed = {}; this.planShown = 0;   // 계획서 다듬기 연습 (card.planDemo)
    this.desk = this.opts.deskDemo ? { talk: this.opts.deskDemo.talk.map(function (x) { return { e: x.e, t: x.t, n: x.n }; }), memo: 'full', name: this.opts.deskDemo.name, saved: [] } : null;   // 대화 정리 연습 (card.deskDemo)
    this.rw = this.opts.rewindDemo ? { list: [], tracked: {} } : null;   // 되돌리기 연습 (card.rewindDemo)
    this.slash = this.opts.slashDemo ? { sel: -1 } : null;   // 슬래시 메뉴 연습 (card.slashDemo)
    this.skill = this.opts.skillDemo ? { open: false, note: '' } : null;   // 스킬 연습 (card.skillDemo)
    this.hook = this.opts.hookDemo ? { fired: '', note: '' } : null;   // 훅 연습 (card.hookDemo)
    this.cli = this.opts.cliDemo ? { list: this.opts.cliDemo.sessions.map(function (x) { return { n: x.n, when: x.when }; }), cur: null, piped: null } : null;   // claude 옵션 연습 (card.cliDemo)
    this.mcp = this.opts.mcpDemo ? { list: [], always: {} } : null;   // MCP 연결 연습 (card.mcpDemo)
    this.ag = this.opts.agentDemo ? { talk: [], jobs: [], limit: false, fixed: false } : null;   // 서브에이전트 연습 (card.agentDemo)
    this.plug = this.opts.pluginDemo ? { inst: [] } : null;   // 플러그인 연습 (card.pluginDemo)
    this.er = this.opts.errDemo ? { now: null, seen: [] } : null;   // 에러 읽기 연습 (card.errDemo)
    this.cloud = {};   // GitHub 흉내: { 'me/buddy-chat': { commits:[] } }
    (this.opts.cloud || []).forEach(function (k) { this.cloud[k] = { commits: [] }; }, this);
  };
  // 이 실행 파일(bin)을 가진 패키지의 상태
  TerminalSim.prototype.binState = function (bin) {
    var st = this.pkg[this.os], best = null;
    Object.keys(PKGS).forEach(function (k) {
      if (PKGS[k].bins.indexOf(bin) < 0 || !st.installed[k]) return;
      if (st.installed[k] === 'ready' || !best) best = st.installed[k];
    });
    return best;
  };
  function pad(s, n) { s = String(s); return s + new Array(Math.max(1, n - s.length) + 1).join(' '); }
  function verOf(k) { var b = PKGS[k].bins[0], v = VERS[b] || '1.0.0'; return v.replace(/^[^\d]*/, '').replace(/ .*$/, ''); }

  TerminalSim.prototype.c_bin = function (args, _r, name) {
    var bin = name.toLowerCase(), state = this.binState(bin), a = args[0] || '';
    if (bin === 'git' && this.opts.gitSim) return this.c_git(args);
    if (bin === 'gh' && this.opts.gitSim && this.cloud) {
      if (args[0] === 'repo' && args[1] === 'clone' && args[2]) return this.c_git(['clone', 'https://github.com/' + (args[2].indexOf('/') < 0 ? 'me/' + args[2] : args[2]) + '.git'].concat(args.slice(3)));
      if (args[0] === 'auth') { this.line('✓ Logged in to github.com account me (연습장에선 이미 로그인돼 있다고 칠게)'); return { ok: true }; }
    }
    if (state === 'ready') {
      if (this.er && bin === 'node' && a && a.charAt(0) !== '-') return this.erNode(a);
      if (/^(-v|--version|-version|version)$/i.test(a)) this.line(VERS[bin] || '1.0.0');
      else if (!a && bin === 'node') this.line('Welcome to Node.js ' + VERS.node + '.\nType ".help" for more information.\n> (연습장에선 바로 빠져나왔어. 진짜에선 Ctrl+C 두 번으로 나와)');
      else this.line('(' + name + (a ? ' ' + args.join(' ') : '') + ' — 연습장에선 실제 실행은 생략. 설치는 확인됐어 ✅)', 'info');
      return { ok: true };
    }
    this.notCmd(name);
    if (state === 'newwin') this.hint('설치는 됐어! 그런데 **이 창은 설치 전에 열린 창**이라 새 프로그램을 아직 몰라. 터미널 창을 닫고 새로 열어야 해 → 연습장에선 `exit` 를 치면 새 창이 열려.');
    else this.hint('`' + name + '` 이(가) 아직 설치 안 됐다는 뜻이야. ' + (this.os === 'win' ? '`winget install`' : '`brew install`') + ' 로 먼저 설치해!');
    return { ok: false };
  };

  TerminalSim.prototype.c_exit = function () {
    var st = this.pkg[this.os];
    Object.keys(st.installed).forEach(function (k) { if (st.installed[k] === 'newwin') st.installed[k] = 'ready'; });
    if (this.os === 'mac') st.brewPath = st.brew && st.brewProfile;
    this.out.innerHTML = ''; this.claude = null;
    this.cwd = (this.opts.startCwd || this.fs.home).slice();
    this.line('— 창을 닫고 새 ' + (this.os === 'win' ? 'PowerShell' : '터미널') + ' 창을 열었어 —', 'info');
    this.welcome();
  };

  /* winget */
  TerminalSim.prototype.wingetFind = function (q, exact) {
    var low = String(q || '').toLowerCase();
    var ex = Object.keys(PKGS).filter(function (k) { return PKGS[k].win && PKGS[k].win.toLowerCase() === low; });
    if (ex.length || exact) return ex;
    return Object.keys(PKGS).filter(function (k) {
      var p = PKGS[k];
      return p.win && (p.win.toLowerCase().indexOf(low) >= 0 || p.winName.toLowerCase().indexOf(low) >= 0);
    });
  };
  TerminalSim.prototype.wingetTable = function (keys, cols) {
    var self = this, st = this.pkg.win;
    var head = pad('이름', 30) + pad('ID', 30) + pad('버전', 10) + (cols === 'upgrade' ? pad('사용 가능', 11) : '') + '원본';
    var rows = keys.map(function (k) {
      var p = PKGS[k], v = verOf(k);
      if (cols === 'upgrade') return pad(p.winName, 30) + pad(p.win, 30) + pad('2.47.0', 10) + pad(v, 11) + 'winget';
      return pad(p.winName, 30) + pad(p.win, 30) + pad(v, 10) + 'winget';
    });
    self.html(esc(head + '\n' + new Array(head.length + 6).join('-') + '\n' + rows.join('\n')), 'table');
    return st;
  };
  TerminalSim.prototype.c_winget = function (args) {
    var st = this.pkg.win, sub = (args[0] || '').toLowerCase(), q = null, exact = false, all = false;
    for (var i = 1; i < args.length; i++) {
      var a = args[i].toLowerCase();
      if (a === '--id' || a === '-q' || a === '--query' || a === '--name') q = args[++i];
      else if (a === '-e' || a === '--exact') exact = true;
      else if (a === '--all' || a === '-r' || a === '--recurse') all = true;
      else if (a.charAt(0) === '-') { /* --accept-... 같은 옵션은 무시 */ }
      else if (q == null) q = args[i];
    }
    var self = this, keys;
    if (sub === '--version' || sub === '-v') { this.line('v1.x.x (연습용 예시 숫자)'); return; }
    if (!sub || sub === '--help' || sub === '-?' || sub === 'help') {
      this.line('Windows 패키지 관리자 (winget)\n\n  search     패키지 찾기\n  install    설치\n  list       설치된 목록\n  upgrade    업데이트\n  uninstall  삭제\n  show       패키지 정보 보기');
      return;
    }
    if (sub === 'search' || sub === 'find') {
      if (!q) { this.err('찾을 이름이 빠졌습니다.'); this.hint('예) `winget search node`'); return { ok: false }; }
      keys = this.wingetFind(q, exact);
      if (!keys.length) { this.err('입력 조건과 일치하는 패키지를 찾을 수 없습니다.'); this.hint('철자를 확인해 봐. 예) `winget search node`'); return { ok: false }; }
      this.wingetTable(keys);
      this.hint('**ID 칸**을 봐! 설치할 땐 이 ID를 쓰면 정확해. 예) `winget install --id ' + PKGS[keys[0]].win + ' -e`');
      return;
    }
    if (sub === 'install' || sub === 'add' || sub === 'i') {
      if (!q) { this.err('설치할 패키지가 빠졌습니다.'); this.hint('예) `winget install --id OpenJS.NodeJS.LTS -e`'); return { ok: false }; }
      keys = this.wingetFind(q, exact);
      if (!keys.length) { this.err('입력 조건과 일치하는 패키지를 찾을 수 없습니다.'); this.hint('정확한 ID는 `winget search 이름` 으로 먼저 찾아봐.'); return { ok: false }; }
      if (keys.length > 1) {
        this.err('입력 조건과 일치하는 패키지를 여러 개 찾았습니다. 입력 내용을 구체화하세요.');
        this.wingetTable(keys);
        this.hint('후보가 여러 개야! 원하는 걸 **ID로 콕 집어** 설치해: `winget install --id ' + PKGS[keys[0]].win + ' -e` (-e = 정확히 이 이름)');
        return { ok: false };
      }
      var k = keys[0], p = PKGS[k];
      if (st.installed[k]) { this.line('기존 패키지가 이미 설치되어 있습니다. (' + p.winName + ')'); return; }
      this.line('찾음 ' + p.winName + ' [' + p.win + '] 버전 ' + verOf(k) +
        '\n이 응용 프로그램의 라이선스는 그 소유자가 사용자에게 부여했습니다.\nMicrosoft는 타사 패키지에 대한 책임을 지지 않고 라이선스를 부여하지도 않습니다.' +
        '\n다운로드 중 https://... (연습장이라 생략)\n  ██████████████████████████████  100%\n설치 관리자 해시를 확인했습니다.\n패키지 설치를 시작하는 중...');
      this.line('(진짜 PC에선 여기서 "이 앱이 디바이스를 변경하도록 허용하시겠어요?" 확인 창이 뜰 수 있어. 내가 설치하려던 프로그램이 맞는지 보고 [예])', 'dim');
      this.line('설치 성공', 'ok');
      st.installed[k] = 'newwin';
      return { ok: true };
    }
    if (sub === 'list' || sub === 'ls') {
      keys = Object.keys(st.installed);
      if (!keys.length) { this.line('(이 연습장 PC엔 아직 winget으로 설치한 게 없어)', 'dim'); return; }
      this.wingetTable(keys);
      return;
    }
    if (sub === 'upgrade' || sub === 'update') {
      var up = st.installed.git && !st.upgraded ? ['git'] : [];
      if (!q && !all) {
        if (!up.length) { this.line('사용 가능한 업그레이드가 없어. 전부 최신이야 ✨'); return; }
        this.wingetTable(up, 'upgrade');
        this.line(up.length + '개 업그레이드를 사용할 수 있습니다.');
        this.hint('하나만: `winget upgrade --id Git.Git` · 전부: `winget upgrade --all`');
        return;
      }
      if (!up.length || (q && this.wingetFind(q).indexOf('git') < 0)) { this.line('사용 가능한 업그레이드가 없어. 이미 최신이야 ✨'); return; }
      this.line('찾음 Git [Git.Git] 버전 ' + verOf('git') + '\n다운로드 중 https://... (연습장이라 생략)\n설치 관리자 해시를 확인했습니다.\n패키지 설치를 시작하는 중...');
      this.line('설치 성공', 'ok');
      st.upgraded = true;
      return { ok: true };
    }
    if (sub === 'uninstall' || sub === 'remove' || sub === 'rm') {
      keys = q ? this.wingetFind(q, exact).filter(function (k) { return st.installed[k]; }) : [];
      if (!keys.length) { this.err('입력 조건과 일치하는 설치된 패키지를 찾을 수 없습니다.'); this.hint('`winget list` 로 설치된 목록부터 봐.'); return { ok: false }; }
      keys.forEach(function (k) { delete st.installed[k]; self.line('찾음 ' + PKGS[k].winName + ' [' + PKGS[k].win + ']\n패키지 제거를 시작하는 중...'); self.line('제거 성공', 'ok'); });
      return { ok: true };
    }
    if (sub === 'show') {
      keys = q ? this.wingetFind(q, exact) : [];
      if (keys.length !== 1) { this.err(keys.length ? '여러 개가 일치합니다. --id 로 하나만 골라주세요.' : '입력 조건과 일치하는 패키지를 찾을 수 없습니다.'); return { ok: false }; }
      var s = PKGS[keys[0]];
      this.line('찾음 ' + s.winName + ' [' + s.win + ']\n버전: ' + verOf(keys[0]) + ' (연습용 예시)\n설치 관리자 종류: msi/exe\n💡 게시자와 홈페이지를 보고 "진짜"인지 확인하는 습관!');
      return;
    }
    this.err("인식할 수 없는 명령: '" + args[0] + "'");
    this.hint('winget 뒤에는 `search` · `install` · `list` · `upgrade` · `uninstall` 같은 동사가 와.');
    return { ok: false };
  };

  /* Homebrew */
  TerminalSim.prototype.brewKey = function (name) {
    return Object.keys(PKGS).filter(function (k) { return PKGS[k].brew === name; })[0] || null;
  };
  TerminalSim.prototype.c_brew = function (args) {
    var st = this.pkg.mac, self = this;
    if (!st.brew) { this.notCmd('brew'); this.hint('"그런 명령 없어" = 아직 **Homebrew가 설치 안 됐다**는 뜻이야. 맥은 Homebrew를 직접 한 번 설치해야 해.'); return { ok: false }; }
    if (!st.brewPath) { this.notCmd('brew'); this.hint('Homebrew는 설치됐는데, 이 창이 brew가 **어디 있는지(PATH)** 아직 몰라. 설치 끝에 나온 **Next steps** 명령을 실행해!'); return { ok: false }; }
    var sub = args[0], names = args.slice(1).filter(function (a) { return a.charAt(0) !== '-'; });
    if (!sub || sub === 'help' || sub === '--help') {
      this.line('Example usage:\n  brew search 이름\n  brew install 이름\n  brew list\n  brew upgrade\n  brew uninstall 이름\n  brew doctor');
      return;
    }
    if (sub === '--version' || sub === '-v') { this.line('Homebrew x.y.z (연습용 예시 숫자)'); return; }
    if (sub === 'install') {
      if (!names.length) { this.err('Error: Invalid usage: This command requires at least 1 formula or cask argument.'); this.hint('예) `brew install node`'); return { ok: false }; }
      var ok = true;
      names.forEach(function (n) {
        var k = self.brewKey(n);
        if (!k) {
          self.err('Warning: No available formula or cask with the name "' + n + '".');
          var near = Object.keys(PKGS).map(function (x) { return PKGS[x].brew; }).filter(function (b) { return b && lev(b, n) <= 2; })[0];
          self.hint(near ? '오타 같아. 혹시 `brew install ' + near + '` ?' : '정확한 이름은 `brew search 이름` 으로 찾아봐.');
          ok = false; return;
        }
        if (st.installed[k]) { self.line('Warning: ' + n + ' is already installed and up-to-date.'); return; }
        if (PKGS[k].cask) self.line('==> Downloading ' + n + ' (연습장이라 생략)\n==> Installing Cask ' + n + '\n==> Moving App to \'/Applications\'');
        else self.line('==> Fetching downloads for: ' + n + '\n==> Pouring ' + n + '--' + verOf(k) + '.bottle.tar.gz');
        self.line('🍺  ' + (PKGS[k].cask ? n + ' was successfully installed!' : '/opt/homebrew/Cellar/' + n + '/' + verOf(k) + ': 설치 완료'), 'ok');
        st.installed[k] = 'ready';
      });
      return { ok: ok };
    }
    if (sub === 'uninstall' || sub === 'remove' || sub === 'rm') {
      if (!names.length) { this.err('Error: Invalid usage: This command requires at least 1 installed formula or cask argument.'); return { ok: false }; }
      var ok2 = true;
      names.forEach(function (n) {
        var k = self.brewKey(n);
        if (!k || !st.installed[k]) { self.err('Error: No such keg: /opt/homebrew/Cellar/' + n); ok2 = false; return; }
        delete st.installed[k]; self.line('Uninstalling ' + n + '... (삭제 완료)');
      });
      return { ok: ok2 };
    }
    if (sub === 'list' || sub === 'ls') {
      var f = [], c = [];
      Object.keys(st.installed).forEach(function (k) { if (PKGS[k].brew) (PKGS[k].cask ? c : f).push(PKGS[k].brew); });
      if (!f.length && !c.length) { this.line('(아직 brew로 설치한 게 없어)', 'dim'); return; }
      this.line((f.length ? '==> Formulae\n' + f.join('    ') + '\n' : '') + (c.length ? '\n==> Casks\n' + c.join('    ') : ''));
      return;
    }
    if (sub === 'search') {
      var q = (names[0] || '').toLowerCase();
      if (!q) { this.err('Error: This command requires at least 1 text or regex argument.'); return { ok: false }; }
      var hit = Object.keys(PKGS).filter(function (k) { return PKGS[k].brew && PKGS[k].brew.indexOf(q) >= 0; });
      if (!hit.length) { this.err('Error: No formulae or casks found for "' + q + '".'); return { ok: false }; }
      var hf = hit.filter(function (k) { return !PKGS[k].cask; }), hc = hit.filter(function (k) { return PKGS[k].cask; });
      this.line((hf.length ? '==> Formulae\n' + hf.map(function (k) { return PKGS[k].brew; }).join('\n') + '\n' : '') + (hc.length ? '\n==> Casks\n' + hc.map(function (k) { return PKGS[k].brew; }).join('\n') : ''));
      return;
    }
    if (sub === 'upgrade') { this.line('==> Upgrading outdated packages...\n(연습장에선 전부 이미 최신이야 ✨)'); return; }
    if (sub === 'update') { this.line('Already up-to-date.'); return; }
    if (sub === 'doctor') { this.line('Your system is ready to brew.', 'ok'); return; }
    this.err('Error: Unknown command: brew ' + sub);
    this.hint('brew 뒤에는 `install` · `search` · `list` · `upgrade` · `uninstall` 같은 동사가 와.');
    return { ok: false };
  };

  /* npm (Node.js와 같이 설치됨) — 가짜 패키지 가게
     실제 npm 출력 모양을 따라 하되, 숫자·버전은 예시 */
  var NPM_REG = {
    dayjs: { v: '1.11.13', deps: [] },
    lodash: { v: '4.17.21', deps: [] },
    vite: { v: '6.0.0', deps: ['esbuild', 'rollup', 'postcss', 'nanoid'], bin: 'vite' },
    express: { v: '5.0.0', deps: ['body-parser', 'cookie', 'debug', 'send'] },
    prettier: { v: '3.4.0', deps: [], bin: 'prettier' },
    cowsay: { v: '1.6.0', deps: ['yargs'], bin: 'cowsay' },
    '@anthropic-ai/claude-code': { v: '2.x.x', deps: [], global: 'claude' }
  };
  TerminalSim.prototype.readPJ = function () {
    var n = this.fs.find(this.cwd.concat('package.json'));
    if (!n || n.type !== 'file') return null;
    try { return JSON.parse(n.content); } catch (e) { return {}; }
  };
  TerminalSim.prototype.writePJ = function (pj) {
    var p = this.fs.find(this.cwd), txt = JSON.stringify(pj, null, 2);
    if (p.children['package.json']) { p.children['package.json'].content = txt; this.fs.emit(); }
    else this.fs.add(this.cwd, 'package.json', file(txt));
  };
  TerminalSim.prototype.npmNoPJ = function () {
    var p = (this.os === 'win' ? winPath(this.cwd) + '\\' : macPath(this.cwd) + '/') + 'package.json';
    this.err('npm error code ENOENT\nnpm error syscall open\nnpm error path ' + p + '\nnpm error errno -' + (this.os === 'win' ? '4058' : '2') + '\nnpm error enoent Could not read package.json');
    this.hint('여긴 **package.json 이 없는 폴더**야. 프로젝트 폴더 안으로 `cd` 했는지 확인해 봐 (`ls` 로 package.json 이 보여야 해).');
  };
  // node_modules 안에 패키지 폴더 넣기 (fresh 반짝임 없이 한 번에)
  TerminalSim.prototype.npmPut = function (name) {
    var self = this, r = NPM_REG[name], count = 0;
    [name].concat(r ? r.deps : []).forEach(function (d) {
      var segs = self.cwd.concat(['node_modules'].concat(d.split('/')));
      if (!self.fs.find(segs)) { self.fs.put(segs, dir({ 'package.json': file('{ "name": "' + d + '" }') })); count++; }
    });
    return count;
  };
  TerminalSim.prototype.c_npm = function (args, _r, name) {
    if (this.binState('npm') !== 'ready') return this.c_bin(args, null, 'npm');
    var self = this, sub = (args[0] || '').toLowerCase(), rest = args.slice(1);
    var flags = rest.filter(function (a) { return a.charAt(0) === '-'; }).map(function (f) { return f.toLowerCase(); });
    var names = rest.filter(function (a) { return a.charAt(0) !== '-'; });
    var global = flags.indexOf('-g') >= 0 || flags.indexOf('--global') >= 0;
    var dev = flags.indexOf('-d') >= 0 || flags.indexOf('--save-dev') >= 0;
    if (!sub || sub === 'help') { this.line('npm <명령>\n\n  npm init -y        package.json 만들기\n  npm install        package.json 목록대로 전부 설치\n  npm install 이름    부품 하나 설치\n  npm run 스크립트    package.json 의 scripts 실행 (예: npm run dev)\n  npm list           설치된 부품 목록'); return; }
    if (sub === '-v' || sub === '--version' || sub === 'version') { this.line(VERS.npm); return; }

    if (sub === 'init') {
      if (this.readPJ()) { this.line('(이미 package.json 이 있어! cat package.json 으로 봐)', 'info'); return; }
      var pj = { name: (this.cwd[this.cwd.length - 1] || 'my-app').toLowerCase(), version: '1.0.0', description: '', main: 'index.js',
        scripts: { test: 'echo "Error: no test specified" && exit 1' }, keywords: [], author: '', license: 'ISC' };
      if (flags.indexOf('-y') < 0 && flags.indexOf('--yes') < 0) this.line('(진짜에선 이름·버전 등 질문을 여러 개 해. 전부 Enter 쳐도 돼. 연습장에선 -y 처럼 기본값으로 만들게)', 'dim');
      this.writePJ(pj);
      this.line('Wrote to ' + (this.os === 'win' ? winPath(this.cwd) + '\\' : macPath(this.cwd) + '/') + 'package.json:\n\n' + JSON.stringify(pj, null, 2));
      return;
    }

    if (sub === 'install' || sub === 'i' || sub === 'add') {
      if (global) {
        if (!names.length) { this.err('npm error -g 뒤에 설치할 이름이 필요해요.'); return { ok: false }; }
        var g = names[0].replace(/@latest$/, ''), gr = NPM_REG[g];
        if (!gr) { this.err('npm error code E404\nnpm error 404 Not Found - GET https://registry.npmjs.org/' + g + ' - Not found'); return { ok: false }; }
        if (gr.global) this.pkg[this.os].installed[gr.global] = 'ready';
        this.line('\nadded 1 package in 3s');
        this.hint('`-g` = 이 컴퓨터 **전체**에 설치 (프로젝트 폴더가 아니라). 명령어로 쓰는 도구를 깔 때 써.');
        return;
      }
      var pj2 = this.readPJ();
      if (!names.length) {
        if (!pj2) { this.npmNoPJ(); return { ok: false }; }
        var all = Object.keys(pj2.dependencies || {}).concat(Object.keys(pj2.devDependencies || {}));
        var added = 0; all.forEach(function (n) { added += self.npmPut(n); });
        this.fs.emit();
        if (!this.fs.find(this.cwd.concat('package-lock.json'))) this.fs.add(this.cwd, 'package-lock.json', file('{ "lockfileVersion": 3 }'));
        this.line(added ? '\nadded ' + added + ' packages, and audited ' + (added + 1) + ' packages in 4s\n\nfound 0 vulnerabilities' : '\nup to date, audited ' + (all.length + 1) + ' packages in 1s\n\nfound 0 vulnerabilities');
        if (added) this.hint('package.json 의 **장보기 목록**대로 node_modules(냉장고)를 다시 채웠어!');
        return;
      }
      var ok = true, total = 0;
      names.forEach(function (n) {
        var base = n.replace(/@[^@/]*$/, '') || n, r = NPM_REG[base];
        if (!r || r.global) {
          self.err('npm error code E404\nnpm error 404 Not Found - GET https://registry.npmjs.org/' + base + ' - Not found');
          var near = Object.keys(NPM_REG).filter(function (k) { return lev(k, base) <= 2; })[0];
          self.hint(near ? '혹시 `' + near + '` ? ⚠️ 이름 한 글자 다른 **가짜 패키지**도 실제로 있어. 철자를 꼭 확인!' : '그런 이름의 패키지가 없어. 철자를 확인해 봐.');
          ok = false; return;
        }
        if (!pj2) { pj2 = { name: (self.cwd[self.cwd.length - 1] || 'my-app').toLowerCase(), version: '1.0.0' }; self.hint('package.json 이 없어서 npm이 새로 만들었어. 보통은 `npm init -y` 를 먼저 해.'); }
        var key = dev ? 'devDependencies' : 'dependencies';
        pj2[key] = pj2[key] || {}; pj2[key][base] = '^' + r.v;
        total += self.npmPut(base);
      });
      if (!total && !ok) return { ok: false };
      this.writePJ(pj2);
      if (!this.fs.find(this.cwd.concat('package-lock.json'))) this.fs.add(this.cwd, 'package-lock.json', file('{ "lockfileVersion": 3 }'));
      this.fs.emit();
      this.line(total ? '\nadded ' + total + ' package' + (total > 1 ? 's' : '') + ', and audited ' + (total + 1) + ' packages in 2s\n\nfound 0 vulnerabilities' : '\nup to date, audited 1 package in 1s');
      return { ok: ok };
    }

    if (sub === 'uninstall' || sub === 'remove' || sub === 'rm' || sub === 'un') {
      var pj3 = this.readPJ(), nm = this.fs.find(this.cwd.concat('node_modules'));
      if (!pj3) { this.npmNoPJ(); return { ok: false }; }
      names.forEach(function (n) {
        ['dependencies', 'devDependencies'].forEach(function (k) { if (pj3[k]) delete pj3[k][n]; });
        if (nm && nm.children[n]) delete nm.children[n];
      });
      this.writePJ(pj3);
      this.line('\nremoved ' + names.length + ' package' + (names.length > 1 ? 's' : '') + ', and audited 1 package in 1s');
      return;
    }

    if (sub === 'list' || sub === 'ls') {
      var pj4 = this.readPJ();
      if (!pj4) { this.line('(empty)'); return; }
      var deps = Object.assign({}, pj4.dependencies || {}, pj4.devDependencies || {}), nm2 = this.fs.find(this.cwd.concat('node_modules'));
      var ks = Object.keys(deps);
      this.line(pj4.name + '@' + pj4.version + ' ' + (this.os === 'win' ? winPath(this.cwd) : macPath(this.cwd)) +
        (ks.length ? '\n' + ks.map(function (k, i) { return (i === ks.length - 1 ? '└── ' : '├── ') + (nm2 && nm2.children[k] ? k + '@' + (NPM_REG[k] ? NPM_REG[k].v : '?') : 'UNMET DEPENDENCY ' + k); }).join('\n') : '\n└── (empty)'));
      return;
    }

    if (sub === 'run' || sub === 'start' || sub === 'test' || sub === 'run-script') {
      var script = sub === 'start' || sub === 'test' ? sub : names[0];
      var pj5 = this.readPJ();
      if (!pj5) { if (this.er) return this.erNoPJ(); this.npmNoPJ(); return { ok: false }; }
      var sc = pj5.scripts || {};
      if (!script) { this.line('Scripts available in ' + pj5.name + ' via `npm run-script`:\n' + Object.keys(sc).map(function (k) { return '  ' + k + '\n    ' + sc[k]; }).join('\n')); return; }
      if (!sc[script]) {
        this.err('npm error Missing script: "' + script + '"\nnpm error\nnpm error To see a list of scripts, run:\nnpm error   npm run');
        this.hint('package.json 의 **scripts** 에 "' + script + '" 가 없어. `cat package.json` 으로 어떤 이름이 있는지 봐.');
        return { ok: false };
      }
      var cmd = sc[script], prog = cmd.split(' ')[0];
      this.line('\n> ' + pj5.name + '@' + pj5.version + ' ' + script + '\n> ' + cmd + '\n');
      if (prog === 'echo') { this.line(cmd.replace(/^echo\s+"?([^"]*)"?.*$/, '$1')); return { ok: !/exit 1/.test(cmd) }; }
      if (this.er && prog === 'node') return this.erNode(cmd.split(' ')[1]);
      var nmBin = this.fs.find(this.cwd.concat(['node_modules', prog]));
      if (!nmBin) {
        if (this.os === 'win') this.err("'" + prog + "'은(는) 내부 또는 외부 명령, 실행할 수 있는 프로그램, 또는\n배치 파일이 아닙니다.");
        else this.err('sh: ' + prog + ': command not found');
        this.hint('`' + prog + '` 부품이 아직 node_modules 에 없어! GitHub에서 받은 프로젝트는 node_modules 가 빠져 있어서, **`npm install` 을 먼저** 해야 해.');
        return { ok: false };
      }
      if (prog === 'vite') {
        this.line('  VITE  ready in 312 ms\n\n  ➜  Local:   http://localhost:5173/\n  ➜  Network: use --host to expose', 'ok');
        this.line('(진짜라면 이 주소를 브라우저에서 열면 내 사이트가 보여. 서버는 계속 켜져 있고, 끄려면 Ctrl+C. 연습장에선 바로 끝낼게)', 'dim');
        return;
      }
      this.line('(' + prog + ' 실행 완료 — 연습장이라 결과는 생략)', 'info');
      return;
    }

    this.err('Unknown command: "' + args[0] + '"');
    this.hint('npm 뒤에는 `init` · `install` · `run` · `list` 같은 말이 와. `npm help` 로 목록을 봐.');
    return { ok: false };
  };
  TerminalSim.prototype.c_npx = function (args) {
    if (this.binState('npx') !== 'ready') return this.c_bin(args, null, 'npx');
    var n = (args[0] || '').replace(/@latest$/, ''), r = NPM_REG[n];
    if (!n) { this.err('npm error npx 뒤에 실행할 패키지 이름이 필요해요.'); return { ok: false }; }
    if (!r || !r.bin) { this.err('npm error code E404\nnpm error 404 Not Found - GET https://registry.npmjs.org/' + n + ' - Not found'); return { ok: false }; }
    if (!this.fs.find(this.cwd.concat(['node_modules', n]))) this.line('Need to install the following packages:\n' + n + '@' + r.v + '\nOk to proceed? (y) y   ← (연습장: 자동으로 y)');
    if (n === 'cowsay') this.line(' ' + new Array(args.slice(1).join(' ').length + 3).join('_') + '\n< ' + (args.slice(1).join(' ') || 'moo') + ' >\n ' + new Array(args.slice(1).join(' ').length + 3).join('-') + '\n        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\\n                ||----w |\n                ||     ||');
    else this.line('(' + n + ' 한 번 실행 완료 — 설치는 안 남아)', 'info');
  };

  TerminalSim.prototype.c_sudo = function (args) {
    if (args[0] === 'npm') {
      this.err('(멈춤!) sudo npm 은 쓰지 마.');
      this.hint('Claude Code 공식 문서도 `sudo npm install -g` 를 **하지 말라**고 해 (권한 문제·보안 위험). sudo 없이 쳐!');
      return { ok: false };
    }
    if (args[0] === 'brew') {
      this.err('Error: Running Homebrew as root is extremely dangerous and no longer supported.');
      this.hint('Homebrew는 **sudo 없이** 써! sudo = "관리자 권한으로 실행"인데, brew는 위험해서 일부러 막아놨어.');
      return { ok: false };
    }
    this.line('Password: (진짜 맥이라면 여기서 맥 로그인 비밀번호를 물어. 연습장에선 실행 안 할게)', 'dim');
    this.hint('sudo = 관리자 권한으로 실행. **뭘 하는 명령인지 알 때만** 써야 해.');
  };

  TerminalSim.prototype.c_bash = function () {
    var raw = this.lastRaw || '', st = this.pkg.mac;
    if (!/Homebrew\/install/.test(raw) || !/install\.sh/.test(raw)) {
      this.line('(연습장에선 인터넷에서 스크립트를 받아 실행하는 건 Homebrew 공식 설치 명령만 흉내 내)', 'dim');
      this.hint('⚠️ `curl ... | bash` 처럼 **인터넷에서 받은 걸 바로 실행**하는 명령은 출처가 확실할 때만! (brew.sh 같은 공식 사이트)');
      return { ok: false };
    }
    if (st.brew) { this.line('(이미 Homebrew가 설치돼 있어!)', 'info'); return; }
    this.line('==> Checking for `sudo` access (which may request your password)...\nPassword:');
    this.hint('진짜 맥에선 여기서 **맥 로그인 비밀번호**를 쳐. 쳐도 화면에 아무것도 안 보이는 게 정상이야(보안). 연습장에선 건너뛸게.');
    this.line('==> This script will install:\n/opt/homebrew/bin/brew\n/opt/homebrew/share/doc/homebrew\n...\n==> The Xcode Command Line Tools will be installed.\n\nPress RETURN/ENTER to continue or any other key to abort:  (연습장: 자동으로 Enter)\n==> Downloading and installing Homebrew...\n...');
    this.line('==> Installation successful!', 'ok');
    this.line('==> Next steps:\n- Run these commands in your terminal to add Homebrew to your PATH:\n    echo >> /Users/me/.zprofile\n    echo \'eval "$(/opt/homebrew/bin/brew shellenv zsh)"\' >> /Users/me/.zprofile\n    eval "$(/opt/homebrew/bin/brew shellenv zsh)"');
    this.hint('**Next steps 3줄**이 핵심이야! 앞의 두 줄 = "다음에 여는 창도 brew 위치를 기억해(.zprofile에 적기)", 마지막 줄 = "지금 이 창에 바로 적용". 한 줄씩 차례로 쳐.');
    st.brew = true;
    return { ok: true };
  };

  TerminalSim.prototype.c_eval = function (args) {
    var st = this.pkg.mac, j = args.join(' ');
    if (!/brew shellenv/.test(j)) { this.line('(연습장에선 eval 은 Homebrew 설정만 흉내 내)', 'dim'); return; }
    if (!st.brew) { this.err('zsh: no such file or directory: /opt/homebrew/bin/brew'); this.hint('Homebrew가 아직 없어. 설치 명령부터!'); return { ok: false }; }
    st.brewPath = true;
    this.line('(아무 말 없으면 성공이야! 이제 이 창에서 brew 를 쓸 수 있어)', 'dim');
  };

  /* 설치된 도구 패널 */
  TerminalSim.prototype.renderPkgs = function () {
    var st = this.pkg[this.os], win = this.os === 'win', self = this, prev = this._pkgPrev || {}, now = {};
    function row(key, label, state) {
      now[key] = state;
      var txt = state === 'ready' ? '✅ 사용 가능' : state === 'newwin' ? '🔄 설치됨 · 새 창 필요' : state === 'nopath' ? '⚠️ 설치됨 · 길(PATH) 등록 전' : '⬜ 없음';
      var fresh = prev[key] !== undefined && prev[key] !== state;
      return '<li class="pk ' + (state || 'none') + (fresh ? ' fresh' : '') + '"><span>' + label + '</span><span class="st">' + txt + '</span></li>';
    }
    var h = '<div class="thead">📦 이 ' + (win ? 'PC' : '맥') + '에 설치된 도구</div><ul class="pkgs">';
    if (!win) h += row('brew', '🍺 Homebrew', st.brew ? (st.brewPath ? 'ready' : 'nopath') : null);
    [['node', '🟩 Node.js'], ['git', '🌿 Git'], ['vscode', '📝 VS Code'], ['gh', '🐙 GitHub CLI'], ['claude', '🤖 Claude Code']].forEach(function (r) {
      var s = st.installed[r[0]] || (r[0] === 'node' ? st.installed.nodecur : null) || null;
      h += row(r[0], r[1], s);
    });
    h += '</ul><div class="small muted" style="margin-top:8px">버전 숫자는 전부 연습용 예시야.</div>';
    this.treeEl.innerHTML = h;
    this._pkgPrev = now;
    void self;
  };

  /* ---------------- 폴더 트리 ---------------- */
  TerminalSim.prototype.renderTree = function () {
    if (!this.treeEl) return;
    if (this.opts.panel === 'pkgs') { this.renderPkgs(); return; }
    if (this.opts.deskDemo) { this.renderDesk(); return; }
    var self = this, win = this.os === 'win';
    var proj = this.rw || this.slash || this.skill || this.hook || this.cli || this.mcp || this.ag || this.plug || this.er ? this.fs.home.concat(this.opts.startCwd.slice(2)) : null;   // 되돌리기·슬래시·스킬·훅·CLI·MCP 연습은 프로젝트 폴더만 보여 준다 (미리보기 자리 확보)
    function walk(node, segs, label) {
      var p = segs.join('/');
      var here = sameSegs(segs, self.cwd);
      var cls = 'node' + (here ? ' here' : '') + (self.fs.isFresh(p) ? ' fresh' : '');
      var h = '<li><span class="' + cls + '">' + (node.type === 'dir' ? '📁' : '📄') + ' ' + esc(label) + '</span>';
      if (node.type === 'dir') {
        var ks = Object.keys(node.children).sort(function (a, b) {
          var da = node.children[a].type === 'dir', db = node.children[b].type === 'dir';
          return da === db ? a.localeCompare(b) : (da ? -1 : 1);
        });
        if (proj) ks = ks.filter(function (k) { return k !== '.git'; });
        if (ks.length) h += '<ul>' + ks.map(function (k) { return walk(node.children[k], segs.concat(k), k); }).join('') + '</ul>';
      }
      return h + '</li>';
    }
    this.treeEl.innerHTML = (this.rw ? this.rwPhone() : '') + (this.skill ? this.skDesk() : '') + (this.hook ? this.hkDesk() : '') + (this.cli ? this.cliDesk() : '') + (this.mcp ? this.mcDesk() : '') + (this.ag ? this.agDesk() : '') + (this.plug ? this.plDesk() : '') + (this.er ? this.erDesk() : '') + '<div class="thead">📂 폴더 그림 (실시간)</div><ul>' + (proj ? walk(this.fs.find(proj), proj, proj[proj.length - 1]) : walk(this.fs.root, [], win ? 'C:\\' : '/ (맨 꼭대기)')) + '</ul>';
    this.treeEl.classList.toggle('rw-tree', !!proj);
  };

  /* ---------------- 미션 ---------------- */
  TerminalSim.prototype.renderMission = function () {
    if (!this.missionEl) return;
    var self = this, all = this.missions.length;
    var chips = '<div class="mchips">' + this.missions.map(function (x, i) {
      return '<span class="mchip ' + (x.done ? 'done' : i === self.mIdx ? 'now' : '') + '">' + (x.done ? '✓' : i + 1) + '</span>';
    }).join('') + '</div>';
    if (this.mIdx >= all) {
      this.missionEl.className = 'mission success';
      this.missionEl.innerHTML = '<div class="mhead"><div><div class="mlabel">미션 완료</div><div class="mgoal">🎉 ' + all + '개 전부 성공!' + (this.opts.lockOs ? ' 더 해보고 싶으면 <code>help</code> 로 다른 명령도 시험해 봐.' : ' 윈도우↔맥을 바꿔서 한 번 더 쳐봐도 좋아.') + '</div></div>' + chips + '</div>';
      return;
    }
    var cur = this.missions[this.mIdx].m, hints = cur.hints[this.os] || cur.hints.win;
    this.missionEl.className = 'mission';
    this.missionEl.innerHTML =
      '<div class="mhead"><div><div class="mlabel">미션 ' + (this.mIdx + 1) + ' / ' + all + '</div>' +
      '<div class="mgoal">' + CC.mdInline(cur.goal) + '</div><div class="small muted">' + CC.mdInline(cur.why || '') + '</div></div>' + chips + '</div>' +
      hints.slice(0, this.hintLevel).map(function (h) { return '<div class="mhint">💡 ' + CC.mdInline(h) + '</div>'; }).join('') +
      (this.hintLevel < hints.length ? '<div style="margin-top:8px"><button type="button" class="btn sm hint-btn">💡 힌트 보기 (' + (this.hintLevel + 1) + '/' + hints.length + ')</button></div>' : '');
    var hb = this.missionEl.querySelector('.hint-btn');
    if (hb) hb.addEventListener('click', function () { self.hintLevel++; self.renderMission(); self.input.focus(); });
  };

  TerminalSim.prototype.checkMission = function () {
    if (!this.missions.length || this.mIdx >= this.missions.length) return;
    var self = this, cur = this.missions[this.mIdx];
    var s = {
      fs: this.fs, cwd: this.cwd, last: this.last, os: this.os, git: this.gitInfo(), cloud: this.cloudCount(), plan: { shown: this.planShown, fixed: this.planFixed, left: this.planLeft() }, desk: this.desk, rw: this.rw, claude: !!this.claude, claudeMode: this.claude ? this.claude.mode : null, pkg: this.pkg[this.os], home: this.fs.home,
      cwdIs: function (segs) { var c = self.fs.canon(segs); return !!c && sameSegs(c, self.cwd); },
      at: function (p) { return self.fs.find(self.fs.home.concat(p.split('/'))); },  // 홈 기준 경로로 찾기
      inHome: function (p) { return s.cwdIs(self.fs.home.concat(p ? p.split('/') : [])); }
    };
    if (cur.m.check(s)) {
      cur.done = true;
      if (CC.store) { CC.store.markMission(cur.id); CC.store.addXp(5); }
      this.line('✅ 미션 성공! +5 XP', 'ok');
      this.mIdx++; this.hintLevel = 0; this.fails = 0;
      this.renderMission();
      CC.confetti(this.missionEl);
      if (this.mIdx >= this.missions.length && this.opts.onAllDone) this.opts.onAllDone();
    } else if (this.last && !this.last.ok) {
      this.fails++;
      var hints = cur.m.hints[this.os] || cur.m.hints.win;
      if (this.fails >= 2 && this.hintLevel < hints.length) { this.hintLevel++; this.fails = 0; this.renderMission(); }
    }
  };

  /* ---------------- git 흉내 (card.git = true 일 때) ----------------
     저장소 = 폴더 안의 .git 폴더. 세이브 기록은 fs.repos[경로] 에 { commits:[{id,msg,snap}], staged:{} } 로 둔다.
     snap/staged 는 { '상대경로': 내용 } (staged 에서 null = 지우기로 고름) */
  function gitId() { return (Math.random().toString(16) + '0000000').slice(2, 9); }
  function headSnap(repo) { var c = repo.commits[repo.commits.length - 1]; return c ? c.snap : {}; }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  TerminalSim.prototype.gitPath = function (segs) { return this.os === 'win' ? 'C:/' + segs.join('/') : '/' + segs.join('/'); };
  TerminalSim.prototype.gitRoot = function () {
    for (var i = this.cwd.length; i >= 0; i--) {
      var segs = this.cwd.slice(0, i), n = this.fs.find(segs.concat('.git'));
      if (n && n.type === 'dir') {
        var repos = this.fs.repos || (this.fs.repos = {}), key = segs.join('/');
        if (!repos[key]) repos[key] = { commits: [], staged: {} };
        return { segs: segs, repo: repos[key] };
      }
    }
    return null;
  };
  TerminalSim.prototype.gitWork = function (segs) {
    var out = {}, node = this.fs.find(segs);
    (function walk(n, pre) {
      Object.keys(n.children).forEach(function (k) {
        if (!pre && k === '.git') return;
        var c = n.children[k];
        if (c.type === 'dir') walk(c, pre + k + '/'); else out[pre + k] = c.content;
      });
    })(node, '');
    return out;
  };
  /* .gitignore 흉내: 저장소 맨 위 .gitignore 한 장만 읽음. 이름 / 폴더/ / *.확장자 / 앞에 / 붙인 고정 경로 / # 주석 */
  function ignoreRules(text) {
    return String(text || '').split('\n').map(function (l) { return l.trim(); }).filter(function (l) { return l && l.charAt(0) !== '#' && l.charAt(0) !== '!'; }).map(function (l) {
      var dirOnly = /\/$/.test(l); l = l.replace(/\/+$/, '');
      var anchored = l.indexOf('/') >= 0; l = l.replace(/^\//, '');
      var re = new RegExp('^' + l.split('*').map(function (x) { return x.replace(/[.+?^${}()|[\]\\]/g, '\\$&'); }).join('[^/]*') + '$');
      return { re: re, dirOnly: dirOnly, anchored: anchored };
    });
  }
  function isIgnored(rules, k) {
    var parts = k.split('/');
    return rules.some(function (r) {
      for (var i = 0; i < parts.length; i++) {
        var isDir = i < parts.length - 1;
        if (r.dirOnly && !isDir) continue;
        if (r.anchored ? r.re.test(parts.slice(0, i + 1).join('/')) : r.re.test(parts[i])) return true;
      }
      return false;
    });
  }
  // 작업 폴더에서 git 눈에 보이는 파일만 (무시 목록에 있는데 아직 세이브된 적 없는 파일은 빠짐)
  TerminalSim.prototype.gitVisible = function (g) {
    var work = this.gitWork(g.segs), head = headSnap(g.repo), st = g.repo.staged, rules = ignoreRules(this.ignoreText(g));
    if (!rules.length) return work;
    Object.keys(work).forEach(function (k) { var untracked = has(st, k) ? st[k] === null : head[k] === undefined; if (untracked && isIgnored(rules, k)) delete work[k]; });
    return work;
  };
  TerminalSim.prototype.gitIgnores = function (g, k) { return isIgnored(ignoreRules(this.ignoreText(g)), k); };
  // 윈도우 PowerShell 5.1의 > 로 만든 .gitignore 는 UTF-16 이라 git이 규칙을 못 읽음 (utf16 표시)
  TerminalSim.prototype.ignoreText = function (g) { var n = this.fs.find(g.segs.concat('.gitignore')); return n && n.type === 'file' && !n.utf16 ? n.content : ''; };
  TerminalSim.prototype.gitState = function (g) {
    var work = this.gitVisible(g), head = headSnap(g.repo), st = g.repo.staged, all = {};
    [work, head, st].forEach(function (m) { Object.keys(m).forEach(function (k) { all[k] = 1; }); });
    var r = { staged: [], modified: [], deleted: [], untracked: [] };
    Object.keys(all).sort().forEach(function (k) {
      var idx = has(st, k) ? st[k] : head[k];
      if (has(st, k) && st[k] !== head[k]) r.staged.push({ p: k, kind: head[k] === undefined ? 'new file' : st[k] === null ? 'deleted' : 'modified' });
      if (idx === undefined || idx === null) { if (work[k] !== undefined) r.untracked.push(k); }
      else if (work[k] === undefined) r.deleted.push(k);
      else if (work[k] !== idx) r.modified.push(k);
    });
    r.clean = !r.staged.length && !r.modified.length && !r.deleted.length && !r.untracked.length;
    return r;
  };
  TerminalSim.prototype.gitInfo = function () {
    if (!this.opts.gitSim) return null;
    var g = this.gitRoot();
    return g ? { commits: g.repo.commits.slice(), state: this.gitState(g), head: headSnap(g.repo) } : null;
  };
  // 'server/login.js', '.', 'server' → 저장소 기준 경로 앞부분 ('' = 전부)
  TerminalSim.prototype.gitRel = function (g, p) {
    var segs = resolve(this.cwd, p, this.os, this.fs.home), c = this.fs.canon(segs) || segs;
    if (c.length < g.segs.length || !sameSegs(c.slice(0, g.segs.length), g.segs)) return null;
    return c.slice(g.segs.length).join('/');
  };
  function underRel(k, rel) { return rel === '' || k === rel || k.indexOf(rel + '/') === 0; }
  TerminalSim.prototype.gitLines = function (rows) { var self = this; rows.forEach(function (r) { self.html(r[1] ? '<span class="g-' + r[1] + '">' + esc(r[0]) + '</span>' : esc(r[0]), 'git'); }); };

  TerminalSim.prototype.c_git = function (args) {
    var sub = (args[0] || '').toLowerCase(), rest = args.slice(1), ok = { ok: true, canon: 'git' }, bad = { ok: false, canon: 'git' }, self = this;
    if (!sub || sub === 'help' || sub === '--help') {
      this.line('usage: git <command>\n  init      세이브 시작하기 (폴더에 .git 만들기)\n  status    지금 상태 보기\n  add       세이브할 파일 고르기\n  commit    세이브하기\n  log       세이브 목록\n  diff      마지막 세이브와 뭐가 다른지\n  restore   마지막 세이브로 되돌리기');
      return ok;
    }
    if (/^(-v|--version|version)$/.test(sub)) { this.line(VERS.git); return ok; }
    if (sub === 'init') {
      if (this.fs.find(this.cwd.concat('.git'))) { this.line('Reinitialized existing Git repository in ' + this.gitPath(this.cwd) + '/.git/'); return ok; }
      this.fs.add(this.cwd, '.git', dir()); this.gitRoot();
      this.line('Initialized empty Git repository in ' + this.gitPath(this.cwd) + '/.git/');
      this.hint('이 폴더에 **.git** 이라는 숨은 폴더가 생겼어. 세이브가 전부 여기 저장돼. (오른쪽 폴더 그림!)');
      return ok;
    }
    if (sub === 'clone') return this.gitClone(rest);
    if (sub === 'config') { this.line('(설정 저장됨. 연습장에선 이름·이메일이 이미 설정돼 있다고 칠게)', 'dim'); return ok; }
    var g = this.gitRoot();
    if (!g) {
      this.err('fatal: not a git repository (or any of the parent directories): .git');
      this.hint('여긴 git이 시작 안 된 폴더야. 프로젝트 폴더로 `cd` 했는지 확인하고, 처음이면 `git init` 부터.');
      return bad;
    }
    var repo = g.repo, st = this.gitState(g);
    if (sub === 'status') {
      var rows = [['On branch main']];
      if (!repo.commits.length) rows.push([''], ['No commits yet']);
      if (st.staged.length) { rows.push([''], ['Changes to be committed:'], ['  (use "git restore --staged <file>..." to unstage)']); st.staged.forEach(function (x) { rows.push(['        ' + (x.kind + ':').padEnd(12) + x.p, 'green']); }); }
      if (st.modified.length || st.deleted.length) {
        rows.push([''], ['Changes not staged for commit:'], ['  (use "git add <file>..." to update what will be committed)'], ['  (use "git restore <file>..." to discard changes in working directory)']);
        st.modified.forEach(function (p) { rows.push(['        modified:   ' + p, 'red']); });
        st.deleted.forEach(function (p) { rows.push(['        deleted:    ' + p, 'red']); });
      }
      if (st.untracked.length) { rows.push([''], ['Untracked files:'], ['  (use "git add <file>..." to include in what will be committed)']); st.untracked.forEach(function (p) { rows.push(['        ' + p, 'red']); }); }
      rows.push(['']);
      if (st.clean) rows.push([repo.commits.length ? 'nothing to commit, working tree clean' : 'nothing to commit (create/copy files and use "git add" to track)']);
      else if (!st.staged.length) rows.push([st.untracked.length && !st.modified.length && !st.deleted.length ? 'nothing added to commit but untracked files present (use "git add" to track)' : 'no changes added to commit (use "git add" and/or "git commit -a")']);
      this.gitLines(rows);
      if (!st.clean) this.line('(초록 = 세이브할 준비 완료 · 빨강 = 바뀌었지만 아직 안 고름)', 'dim');
      else if (repo.commits.length) this.line('(깨끗해! 마지막 세이브와 똑같다는 뜻)', 'dim');
      return { ok: true, canon: 'git', sub: 'status' };
    }
    if (sub === 'add') {
      if (!rest.length) { this.line('Nothing specified, nothing added.\nhint: Maybe you wanted to say \'git add .\'?'); return bad; }
      var force = rest.indexOf('-f') >= 0 || rest.indexOf('--force') >= 0;
      rest = rest.filter(function (a) { return a !== '-f' && a !== '--force'; });
      var work = force ? this.gitWork(g.segs) : this.gitVisible(g), allWork = this.gitWork(g.segs), head = headSnap(repo), n = 0;
      for (var i = 0; i < rest.length; i++) {
        var rel = rest[i] === '-A' || rest[i] === '--all' ? '' : this.gitRel(g, rest[i]);
        var keys = Object.keys(work).concat(Object.keys(head)).filter(function (k) { return rel !== null && underRel(k, rel); });
        if (!keys.length && rel && Object.keys(allWork).some(function (k) { return underRel(k, rel); })) {
          this.gitLines([['The following paths are ignored by one of your .gitignore files:'], [rest[i]], ['hint: Use -f if you really want to add them.']]);
          this.hint('.gitignore 에 적힌 파일이라 git이 **일부러 안 받아**. 비밀 파일이면 이게 정상이야! (-f 로 억지로 넣지 마)');
          return { ok: false, canon: 'git', sub: 'add' };
        }
        if (!keys.length) { this.err("fatal: pathspec '" + rest[i] + "' did not match any files"); return { ok: false, canon: 'git', sub: 'add' }; }
        keys.forEach(function (k) { var v = work[k] === undefined ? null : work[k]; if (v !== (has(repo.staged, k) ? repo.staged[k] : head[k])) n++; repo.staged[k] = v; if (v === (head[k] === undefined ? null : head[k])) delete repo.staged[k]; });
      }
      this.line('(조용하면 성공. ' + (n ? 'git status 로 초록색이 됐는지 확인해 봐)' : '바뀐 게 없어서 고를 것도 없었어)'), 'dim');
      return { ok: true, canon: 'git', sub: 'add' };
    }
    if (sub === 'rm') {
      var cached = rest.indexOf('--cached') >= 0, paths = rest.filter(function (a) { return a.charAt(0) !== '-'; }), hd = headSnap(repo), wk = this.gitWork(g.segs);
      if (!paths.length) { this.err('usage: git rm [--cached] <file>'); return bad; }
      for (var j = 0; j < paths.length; j++) {
        var rl = this.gitRel(g, paths[j]);
        var ks = Object.keys(hd).concat(Object.keys(repo.staged)).filter(function (k) { return rl !== null && underRel(k, rl) && (has(repo.staged, k) ? repo.staged[k] !== null : true); });
        if (!ks.length) { this.err("fatal: pathspec '" + paths[j] + "' did not match any files"); return bad; }
        ks.forEach(function (k) {
          if (hd[k] === undefined) delete repo.staged[k]; else repo.staged[k] = null;
          self.line("rm '" + k + "'");
          if (!cached && wk[k] !== undefined) { var parts = k.split('/'); self.fs.remove(g.segs.concat(parts.slice(0, -1)), parts[parts.length - 1]); }
        });
      }
      if (cached) this.line('(세이브 목록에서만 뺐어. 파일은 내 컴퓨터에 그대로 있어. 이제 commit 하면 다음 세이브부터 안 들어가)', 'dim');
      return { ok: true, canon: 'git', sub: 'rm', cached: cached };
    }
    if (sub === 'commit') {
      var mi = rest.indexOf('-m'), msg = mi >= 0 ? rest[mi + 1] : null;
      if (mi < 0) { this.hint('연습장에선 `-m "메모"` 로 세이브 메모를 같이 적어 줘. 예) `git commit -m "첫 세이브"` (진짜 git은 메모를 쓰라고 편집기 창이 열려)'); return bad; }
      if (!msg) { this.err("error: switch `m' requires a value"); return bad; }
      if (!st.staged.length) {
        this.gitLines([['On branch main'], [st.clean ? 'nothing to commit, working tree clean' : st.untracked.length && !st.modified.length ? 'nothing added to commit but untracked files present (use "git add" to track)' : 'no changes added to commit (use "git add" and/or "git commit -a")']]);
        if (!st.clean) this.hint('세이브할 파일을 아직 안 골랐어. 먼저 `git add .` 로 고르고 commit!');
        return bad;
      }
      var snap = {}, h = headSnap(repo);
      Object.keys(h).forEach(function (k) { snap[k] = h[k]; });
      Object.keys(repo.staged).forEach(function (k) { if (repo.staged[k] === null) delete snap[k]; else snap[k] = repo.staged[k]; });
      var id = gitId(), first = !repo.commits.length, cnt = st.staged.length;
      repo.commits.push({ id: id, msg: msg, snap: snap }); repo.staged = {};
      this.line('[main ' + (first ? '(root-commit) ' : '') + id + '] ' + msg + '\n ' + cnt + ' file' + (cnt > 1 ? 's' : '') + ' changed');
      this.line('💾 세이브 완료! git log --oneline 으로 세이브 목록을 볼 수 있어.', 'info');
      return { ok: true, canon: 'git', sub: 'commit' };
    }
    if (sub === 'log') {
      if (!repo.commits.length) { this.err("fatal: your current branch 'main' does not have any commits yet"); this.hint('아직 세이브가 하나도 없어. `git add .` → `git commit -m "메모"` 부터!'); return bad; }
      var list = repo.commits.slice().reverse(), oneline = rest.indexOf('--oneline') >= 0;
      this.gitLines(oneline ? list.map(function (c, i) { return [c.id + (i === 0 ? ' (HEAD -> main) ' : ' ') + c.msg, null]; }) :
        [].concat.apply([], list.map(function (c, i) { return [['commit ' + c.id + (i === 0 ? ' (HEAD -> main)' : ''), 'yellow'], ['Author: me <me@example.com>'], [''], ['    ' + c.msg], ['']]; })));
      this.line('(위가 최신 세이브. 왼쪽 7글자가 세이브 번호야)', 'dim');
      return { ok: true, canon: 'git', sub: 'log' };
    }
    if (sub === 'diff') {
      var staged = rest.indexOf('--staged') >= 0 || rest.indexOf('--cached') >= 0, hd = headSnap(repo), wk = this.gitWork(g.segs), shown = 0;
      var pairs = staged ? st.staged.map(function (x) { return [x.p, hd[x.p], repo.staged[x.p]]; })
        : st.modified.concat(st.deleted).map(function (p) { return [p, has(repo.staged, p) ? repo.staged[p] : hd[p], wk[p]]; });
      pairs.forEach(function (pr) {
        var a = (pr[1] || '').split('\n'), b = (pr[2] || '').split('\n'), rows = [['diff --git a/' + pr[0] + ' b/' + pr[0], 'bold']];
        a.forEach(function (l) { if (b.indexOf(l) < 0) rows.push(['-' + l, 'red']); });
        b.forEach(function (l) { if (a.indexOf(l) < 0) rows.push(['+' + l, 'green']); });
        self.gitLines(rows); shown++;
      });
      this.line(shown ? '(빨강 - = 없어진 줄 · 초록 + = 새로 생긴 줄)' : '(마지막 세이브와 다른 게 없어서 아무것도 안 나와)', 'dim');
      return { ok: true, canon: 'git', sub: 'diff' };
    }
    if (sub === 'restore' || (sub === 'checkout' && rest[0] === '--')) {
      var paths = rest.filter(function (x) { return x !== '--' && x !== '--staged'; }), unstage = rest.indexOf('--staged') >= 0;
      if (!paths.length) { this.err('fatal: you must specify path(s) to restore'); this.hint('어떤 파일을 되돌릴지 적어 줘. 예) `git restore server/login.js` (전부면 `git restore .`)'); return bad; }
      var hd2 = headSnap(repo), touched = 0;
      for (var j = 0; j < paths.length; j++) {
        var rl = this.gitRel(g, paths[j]);
        if (unstage) { Object.keys(repo.staged).forEach(function (k) { if (rl !== null && underRel(k, rl)) { delete repo.staged[k]; touched++; } }); continue; }
        var targets = st.modified.concat(st.deleted).filter(function (k) { return rl !== null && underRel(k, rl); });
        var known = Object.keys(hd2).concat(Object.keys(repo.staged)).some(function (k) { return rl !== null && underRel(k, rl); });
        if (!known) { this.err("error: pathspec '" + paths[j] + "' did not match any file(s) known to git"); this.hint('한 번도 세이브한 적 없는 파일은 되돌릴 "예전 모습"이 없어.'); return bad; }
        targets.forEach(function (k) {
          var v = has(repo.staged, k) ? repo.staged[k] : hd2[k];
          self.fs.put(g.segs.concat(k.split('/')), file(v)); touched++;
        });
      }
      this.line(touched ? '(조용하면 성공. 마지막 세이브 모습으로 돌아왔어 ↺)' : '(되돌릴 변경이 없었어)', 'dim');
      return { ok: true, canon: 'git', sub: 'restore' };
    }
    if (/^(branch|switch|checkout|merge)$/.test(sub)) { this.line('(연습장에선 생략. 브랜치는 이 레슨의 애니메이션 카드에서 봐!)', 'dim'); return { ok: true, canon: 'git', sub: sub }; }
    if (/^(push|pull|remote|fetch)$/.test(sub)) {
      if (!this.cloud || !Object.keys(this.cloud).length) { this.line('(연습장에선 생략. 레슨 "GitHub = 클라우드 백업"에서 해 봐!)', 'dim'); return { ok: true, canon: 'git', sub: sub }; }
      return this.gitRemoteCmd(g, sub, rest);
    }
    this.err("git: '" + sub + "' is not a git command. See 'git --help'.");
    return bad;
  };

  /* ---- GitHub 흉내: remote · push · pull · clone ---- */
  function repoKey(url) { var m = String(url || '').match(/github\.com[\/:]([^\/\s]+)\/([^\/\s]+?)(\.git)?\/?$/); return m ? m[1] + '/' + m[2] : null; }
  function isPrefix(a, b) { if (a.length > b.length) return false; for (var i = 0; i < a.length; i++) if (a[i].id !== b[i].id) return false; return true; }
  TerminalSim.prototype.cloudCount = function () { if (!this.cloud) return null; var k = Object.keys(this.cloud)[0]; return k ? this.cloud[k].commits.length : null; };
  TerminalSim.prototype.gitCheckout = function (segs, oldSnap, newSnap) {
    var fs = this.fs;
    Object.keys(oldSnap || {}).forEach(function (k) { if (!has(newSnap, k)) { var parts = k.split('/'); fs.remove(segs.concat(parts.slice(0, -1)), parts[parts.length - 1]); } });
    Object.keys(newSnap).forEach(function (k) { fs.put(segs.concat(k.split('/')), file(newSnap[k])); });
    fs.emit();
  };
  TerminalSim.prototype.gitLogin = function () {
    var b = this.loggedIn || (this.loggedIn = {});
    if (b[this.os]) return;
    b[this.os] = true;
    this.line('(이 컴퓨터에서 처음 GitHub에 접속해서 로그인 창이 떴다고 칠게. 진짜로는 GitHub 비밀번호가 아니라 브라우저 로그인이나 토큰으로 들어가)', 'dim');
  };
  TerminalSim.prototype.gitRemoteCmd = function (g, sub, rest) {
    var repo = g.repo, ok = { ok: true, canon: 'git', sub: sub }, bad = { ok: false, canon: 'git', sub: sub };
    if (sub === 'remote') {
      if (rest[0] === 'add') {
        if (rest[1] !== 'origin' || !rest[2]) { this.err('usage: git remote add <name> <url>'); this.hint('예) `git remote add origin https://github.com/me/buddy-chat.git`'); return bad; }
        if (repo.remote) { this.err('error: remote origin already exists.'); this.hint('이미 연결돼 있어. `git remote -v` 로 주소를 확인해 봐.'); return bad; }
        repo.remote = rest[2]; this.line('(조용하면 성공. 이 폴더가 GitHub 저장소와 연결됐어)', 'dim'); return ok;
      }
      if (!repo.remote) { this.line('(연결된 GitHub 저장소가 없어서 아무것도 안 나와)', 'dim'); return ok; }
      if (rest[0] === '-v') this.line('origin\t' + repo.remote + ' (fetch)\norigin\t' + repo.remote + ' (push)'); else this.line('origin');
      this.line('(origin = "원래 저장소"라는 별명. 이 폴더가 GitHub의 이 주소와 연결돼 있다는 뜻)', 'dim');
      return ok;
    }
    if (!repo.remote) { this.err(sub === 'push' ? "fatal: No configured push destination." : "fatal: 'origin' does not appear to be a git repository"); this.hint('먼저 GitHub 저장소와 연결해야 해: `git remote add origin 주소`'); return bad; }
    var key = repoKey(repo.remote), cl = key && this.cloud[key];
    if (!cl) { this.gitLogin(); this.err("remote: Repository not found.\nfatal: repository '" + repo.remote + "' not found"); this.hint('주소에 오타가 있거나, GitHub에 그 저장소가 아직 없어. 주소를 다시 확인해!'); return bad; }
    var url = repo.remote.replace(/\.git$/, '') + '.git';
    if (sub === 'push') {
      var hasU = rest.indexOf('-u') >= 0 || rest.indexOf('--set-upstream') >= 0, named = rest.indexOf('origin') >= 0;
      if (!repo.upstream && !hasU && !named) {
        this.err('fatal: The current branch main has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push --set-upstream origin main');
        this.hint('처음 올릴 땐 "어디로 올릴지"를 한 번 정해 줘야 해: `git push -u origin main`. 그다음부턴 `git push` 만 쳐도 돼.');
        return bad;
      }
      if (!repo.commits.length) { this.err("error: src refspec main does not match any\nerror: failed to push some refs to '" + url + "'"); this.hint('올릴 세이브가 아직 없어. commit 부터!'); return bad; }
      this.gitLogin();
      if (isPrefix(repo.commits, cl.commits) && repo.commits.length === cl.commits.length) { this.line('Everything up-to-date'); if (hasU) repo.upstream = true; return ok; }
      if (!isPrefix(cl.commits, repo.commits)) {
        this.gitLines([['To ' + url], [' ! [rejected]        main -> main (fetch first)', 'red'], ["error: failed to push some refs to '" + url + "'"], ['hint: Updates were rejected because the remote contains work that you do not'], ['hint: have locally. ... use \'git pull\' before pushing again.']]);
        this.hint('GitHub에 **다른 컴퓨터가 올린 세이브**가 있어. 먼저 `git pull` 로 받아 온 다음 다시 push!');
        return bad;
      }
      var was = cl.commits.length, before = was ? cl.commits[was - 1].id : null, after = repo.commits[repo.commits.length - 1].id;
      cl.commits = repo.commits.slice();
      if (hasU) repo.upstream = true;
      this.line('Enumerating objects: done.\nWriting objects: 100% done.\nTo ' + url + '\n' + (before ? '   ' + before + '..' + after + '  main -> main' : ' * [new branch]      main -> main') + (hasU ? "\nbranch 'main' set up to track 'origin/main'." : ''));
      this.line('☁️ GitHub 금고에 올렸어! (세이브 ' + (repo.commits.length - was) + '개)', 'info');
      return ok;
    }
    if (sub === 'pull' || sub === 'fetch') {
      this.gitLogin();
      if (sub === 'fetch') { this.line('(fetch = 받아만 오고 합치진 않아. 초보는 git pull 하나면 충분)', 'dim'); return ok; }
      if (isPrefix(cl.commits, repo.commits)) { this.line('Already up to date.'); return ok; }
      if (!isPrefix(repo.commits, cl.commits)) { this.line('(양쪽에서 따로 세이브해서 기록이 갈라졌어. 진짜에선 합치기(merge)를 해야 해. 연습장에선 생략)', 'dim'); return bad; }
      var st = this.gitState(g);
      if (st.staged.length || st.modified.length || st.deleted.length) {
        this.err('error: Your local changes to the following files would be overwritten by merge:\n\t' + st.modified.concat(st.deleted).join('\n\t') + '\nPlease commit your changes or stash them before you merge.\nAborting');
        this.hint('세이브 안 한 변경이 있어서 멈췄어. 먼저 commit 하고 다시 pull!');
        return bad;
      }
      var oldHead = headSnap(repo), from = repo.commits.length ? repo.commits[repo.commits.length - 1].id : '0000000', n = cl.commits.length - repo.commits.length;
      repo.commits = cl.commits.slice(); repo.upstream = true;
      this.gitCheckout(g.segs, oldHead, headSnap(repo));
      this.line('From ' + url + '\nUpdating ' + from + '..' + repo.commits[repo.commits.length - 1].id + '\nFast-forward');
      this.line('☁️ 다른 컴퓨터에서 올린 세이브 ' + n + '개를 받아 왔어!', 'info');
      return ok;
    }
    return ok;
  };
  TerminalSim.prototype.gitClone = function (rest) {
    var url = rest[0], key = repoKey(url), ok = { ok: true, canon: 'git', sub: 'clone' }, bad = { ok: false, canon: 'git', sub: 'clone' };
    if (!url) { this.err('fatal: You must specify a repository to clone.'); this.hint('예) `git clone https://github.com/me/buddy-chat.git`'); return bad; }
    if (!this.cloud || !key || !this.cloud[key]) { this.err("remote: Repository not found.\nfatal: repository '" + url + "' not found"); this.hint('주소를 다시 확인해 봐. GitHub 저장소 페이지의 초록색 **Code** 버튼에서 복사할 수 있어.'); return bad; }
    var cl = this.cloud[key], name = rest[1] || key.split('/')[1], target = this.cwd.concat(name);
    if (this.fs.find(target)) { this.err("fatal: destination path '" + name + "' already exists and is not an empty directory."); return bad; }
    this.gitLogin();
    this.line("Cloning into '" + name + "'...");
    if (!cl.commits.length) { this.line('warning: You appear to have cloned an empty repository.'); this.hint('GitHub 저장소가 아직 비어 있어. 다른 컴퓨터에서 먼저 push 해야 받을 게 생겨.'); }
    this.fs.add(this.cwd, name, dir());
    this.fs.put(target.concat('.git'), dir());
    var repos = this.fs.repos || (this.fs.repos = {});
    repos[target.join('/')] = { staged: {}, remote: 'https://github.com/' + key + '.git', upstream: true, commits: cl.commits.slice() };
    if (cl.commits.length) this.gitCheckout(target, {}, headSnap(repos[target.join('/')]));
    this.fs.emit();
    this.line('☁️ GitHub에서 통째로 복사해 왔어. 이제 cd ' + name + ' 로 들어가 봐!', 'info');
    return ok;
  };

  /* ---------------- Claude Code 흉내 (card.claude = true 일 때) ----------------
     진짜 화면을 그대로 베끼지 않고, "켜기 · 말 걸기 · 끄기 · 이어 켜기" 흐름만 연습한다. */
  TerminalSim.prototype.herePath = function () { return this.os === 'win' ? winPath(this.cwd) : macPath(this.cwd); };
  TerminalSim.prototype.startClaude = function (args) {
    var a = args[0] || '';
    if (/^(-v|--version)$/.test(a)) { this.line(VERS.claude); return { ok: true, canon: 'claude' }; }
    if (a === '-p' || a === '--print') {
      var q = args.slice(1).join(' ');
      if (!q) { this.err('(질문이 없어. 예: claude -p "이 프로젝트 뭐야?")'); return { ok: false, canon: 'claude' }; }
      this.claudeAnswer(q);
      this.line('(-p 는 한 번 답하고 바로 끝나. 그래서 프롬프트가 터미널로 돌아왔어)', 'dim');
      return { ok: true, canon: 'claude-print' };
    }
    var mode = 'default', pm = args.indexOf('--permission-mode');
    if (args.indexOf('--dangerously-skip-permissions') >= 0) mode = 'bypassPermissions';
    if (pm >= 0) {
      var want = args[pm + 1] || '';
      mode = want === 'manual' ? 'default' : want;
      if (!CL_MODES[mode] && mode !== 'bypassPermissions') {
        this.err('(모르는 모드: ' + (want || '없음') + ')');
        this.hint('`--permission-mode` 뒤에는 `default` · `acceptEdits` · `plan` · `auto` 중 하나를 적어. 예) `claude --permission-mode plan`');
        return { ok: false, canon: 'claude' };
      }
    }
    if (mode === 'bypassPermissions') {
      this.html('<span class="cl-warn">⚠️ Bypass permissions = 거의 묻지 않고 전부 실행하는 모드</span>', 'err');
      this.line('공식 문서: 인터넷이 끊긴 격리된 컨테이너·가상 머신에서만 쓰라고 해. 이상한 지시에 속아도 막을 사람이 없거든.', 'dim');
      this.hint('연습장에서도 안 켤게. 그냥 `claude` 로 켜자.');
      return { ok: false, canon: 'claude-danger' };
    }
    this.claude = { ctrlc: false, mode: mode, pending: null, editsOk: false };
    if (this.desk && a !== '-c' && a !== '--continue') this.deskFresh();
    if (this.rw) { this.claude.editsOk = true; if (a !== '-c' && a !== '--continue') this.rw = { list: [], tracked: {} }; }
    this.html('<span class="cl-badge">✻ Claude Code</span> <span class="dim">(연습장 흉내 · 진짜 화면과 조금 달라)</span>', 'info');
    this.line('작업 폴더: ' + this.herePath(), 'dim');
    if (a === '-c' || a === '--continue') this.line('↺ 이 폴더의 가장 최근 대화를 이어서 시작했어.', 'info');
    if (sameSegs(this.cwd, this.fs.home)) this.hint('지금 **홈 폴더**에서 켰어. 보통은 프로젝트 폴더로 먼저 들어가서 켜. Claude는 켠 폴더를 기준으로 일하거든.');
    this.line('Claude에게 말을 걸어 봐. 끝낼 땐 /exit (도움말 /help)', 'dim');
    if (mode !== 'default') this.line(CL_MODES[mode].bar, 'cl-modeline');
    return { ok: true, canon: 'claude', args: args };
  };
  TerminalSim.prototype.claudeSay = function (text) { this.html('<span class="cl-dot">●</span> ' + CC.mdInline(text), 'cl-say'); };
  TerminalSim.prototype.claudeAnswer = function (q) {
    var node = this.fs.find(this.cwd), names = node && node.type === 'dir' ? Object.keys(node.children).sort() : [];
    if (/뭐|무슨|무엇|what|설명|구조|소개|요약|프로젝트/i.test(q)) {
      if (!names.length) { this.claudeSay('이 폴더는 비어 있어요. 무엇을 만들고 싶은지 알려 주세요.'); return 'claude-ask'; }
      var shown = names.map(function (n) { return '`' + n + (node.children[n].type === 'dir' ? '/' : '') + '`'; }).join(', ');
      var lower = names.map(function (n) { return n.toLowerCase(); });
      var guess = lower.indexOf('ios') >= 0 && lower.indexOf('server') >= 0 ? ' 아이폰 앱(`ios/`)과 서버(`server/`)로 나뉜 **채팅앱 프로젝트**로 보여요.' + (lower.indexOf('claude.md') >= 0 ? ' `CLAUDE.md` 에 규칙이 적혀 있네요.' : '') : '';
      this.claudeSay('이 폴더에는 ' + shown + ' 가 있어요.' + guess);
      this.line('(연습장 Claude는 폴더 목록만 보고 정해진 답을 해. 진짜 Claude는 파일 내용까지 읽고 대답해)', 'dim');
      return 'claude-ask';
    }
    this.claudeSay('알겠어요! (연습장 Claude는 여기까지만 흉내 내. 진짜 Claude는 파일을 읽고, 고치기 전에 허락을 물어봐)');
    return 'claude-say';
  };
  TerminalSim.prototype.claudeRun = function (line) {
    var low = line.toLowerCase(), first = low.split(/\s+/)[0];
    if (this.claude.pending && low.charAt(0) !== '/') return this.claudeChoose(low);
    if (this.desk) { var dr = this.deskRun(line, low, first); if (dr) return dr; }
    if (this.rw) { var rr = this.rwRun(line, low, first); if (rr) return rr; }
    if (this.slash) { var sr = this.slRun(line, low, first); if (sr) return sr; }
    if (this.skill) { var kr = this.skRun(line, low, first); if (kr) return kr; }
    if (this.hook) { var hr = this.hkRun(line, low, first); if (hr) return hr; }
    if (this.mcp) { var mr = this.mcAsk(line, low, first); if (mr) return mr; }
    if (this.ag) { var ar = this.agRun(line, low, first); if (ar) return ar; }
    if (this.plug) { var pr = this.plAsk(line, low, first); if (pr) return pr; }
    if (this.er) { var er = this.erAsk(line, low); if (er) return er; }
    if (low === '/permissions') {
      this.line(['(연습장 흉내) 권한 규칙', '  허용(allow): Bash(npm run *)   ← 이런 명령은 안 묻고 실행', '  거부(deny):  Read(./.env)      ← 비밀 파일은 절대 못 읽게', '거부가 항상 먼저 적용돼. 진짜에선 여기서 규칙을 추가·삭제할 수 있어.'].join('\n'));
      return { cmd: line, canon: 'claude-permissions', ok: true, args: [] };
    }
    if (low === '/exit') { this.exitClaude(); return { cmd: '/exit', canon: 'claude-exit', ok: true, args: [] }; }
    if (low === '/help') {
      this.line(['/help         도움말', '/exit         Claude Code 끝내기 (Ctrl+C 두 번도 돼)', '/clear        대화 비우고 새로 시작', '/resume       이전 대화 골라서 이어가기', '/permissions  허용·거부 규칙 보기', '/plan 할 일   Plan 모드로 바꾸고 계획부터 받기', 'Shift+Tab     권한 모드 바꾸기', '(연습장에선 이것만 흉내 내)'].join('\n'));
      return { cmd: line, canon: 'claude-help', ok: true, args: [] };
    }
    if (first === '/clear') { this.line('(대화를 비웠어. 새 대화 시작)', 'info'); return { cmd: line, canon: 'claude-clear', ok: true, args: [] }; }
    if (low === '/resume') { this.line('(연습장엔 저장된 이전 대화가 없어. 진짜에선 목록이 떠서 고를 수 있어)', 'info'); return { cmd: line, canon: 'claude-resume', ok: true, args: [] }; }
    if (first === '/plan') {
      var want = line.slice(5).trim();
      if (want.toLowerCase() === 'open') { this.line('(연습장에선 생략. 진짜에선 지금 계획서를 사이드바나 편집기로 열어 줘)', 'dim'); return { cmd: line, canon: 'claude-slash', ok: true, args: [] }; }
      this.claude.mode = 'plan'; this.claude.pending = null; this.claude.refine = false;
      this.line(CL_MODES.plan.bar, 'cl-modeline');
      if (want) return this.claudeRequest(want);
      return { cmd: line, canon: 'claude-mode', ok: true, args: [] };
    }
    if (low.charAt(0) === '/') { this.line('(연습장에선 /help · /exit · /clear · /resume · /permissions · /plan 만 흉내 내)', 'dim'); return { cmd: line, canon: 'claude-slash', ok: false, args: [] }; }
    if (low.charAt(0) === '!') { this.line('(연습장에선 생략. 진짜 Claude Code에선 ! git status 처럼 앞에 ! 를 붙이면 터미널 명령이 바로 실행돼)', 'dim'); return { cmd: line, canon: 'claude-bang', ok: true, args: [] }; }
    if (this.claude.refine && this.claude.mode === 'plan') return this.demoRefine(line);
    if ((this.os === 'win' ? WIN : MAC)[first] && first !== 'claude' && first !== 'help') {
      this.claudeSay('지금은 **Claude랑 대화하는 칸**이에요. 터미널 명령을 치려면 먼저 `/exit` 로 나가 주세요.');
      return { cmd: line, canon: 'claude-say', ok: false, args: [] };
    }
    if (/만들|추가|고쳐|수정|바꿔|구현|작성|짜\s*줘|넣어|create|add|fix|make|build/i.test(line) && !/뭐|무슨|무엇|what/i.test(line)) return this.claudeRequest(line);
    return { cmd: line, canon: this.claudeAnswer(line), ok: true, args: [] };
  };

  /* 권한 모드 흉내: 순서는 공식 문서 Shift+Tab 순환 (default → acceptEdits → plan → auto) */
  var CL_MODES = {
    default: { name: 'Manual', bar: '⏸ manual mode on', next: 'acceptEdits' },
    acceptEdits: { name: 'Accept edits', bar: '⏵⏵ accept edits on', next: 'plan' },
    plan: { name: 'Plan', bar: '⏸ plan mode on', next: 'auto' },
    auto: { name: 'Auto', bar: '⏵⏵ auto mode on', next: 'default' }
  };
  TerminalSim.prototype.cycleMode = function () {
    if (!this.claude) return;
    this.claude.mode = CL_MODES[this.claude.mode].next;
    this.claude.pending = null; this.claude.refine = false;
    this.line(CL_MODES[this.claude.mode].bar, 'cl-modeline');
    this.last = { cmd: 'shift+tab', canon: 'claude-mode', ok: true, args: [] };
    this.updatePrompt(); this.checkMission();
  };
  TerminalSim.prototype.clTarget = function () {
    var node = this.fs.find(this.cwd), hasServer = node && node.children && node.children.server && node.children.server.type === 'dir';
    return hasServer ? ['server', 'login.js'] : ['login.js'];
  };
  TerminalSim.prototype.clWrite = function (rel) {
    var parent = this.cwd.concat(rel.slice(0, -1)), base = rel[rel.length - 1], p = this.fs.find(parent);
    var txt = '// 로그인 처리 (연습장에서 Claude가 만든 가짜 파일)\n', old = p.children[base];
    if (old) {
      // 이미 있으면 한 줄만 바꾼다 (비밀번호 검사를 지워 버리는 "실수")
      old.content = /if \(pw === saved\) return ok;/.test(old.content) ? old.content.replace(/^(\s*)if \(pw === saved\) return ok;/m, '$1return ok;') : old.content + '\n// Claude가 고친 줄';
      this.fs.emit(); return '고쳤어요';
    }
    this.fs.add(parent, base, file(txt)); return '만들었어요';
  };
  TerminalSim.prototype.clAskEdit = function (rel) {
    var exists = !!this.fs.find(this.cwd.concat(rel));
    this.claudeSay('`' + rel.join('/') + '` 파일을 ' + (exists ? '고치려고' : '새로 만들려고') + ' 해요.');
    this.html('<div class="cl-ask"><b>허락할까요?</b>\n 1. 예\n 2. 예, 이번 세션 동안 파일 수정은 묻지 마\n 3. 아니오 (다르게 하라고 말하기)</div>', 'cl-askwrap');
    this.line('(번호 1 · 2 · 3 중에 골라서 쳐 봐)', 'dim');
    this.claude.pending = { kind: 'edit', rel: rel };
  };
  /* 대화 정리 연습 (card.deskDemo): Claude가 이미 켜져 있고 대화가 길어진 상태에서 시작. 폴더 그림 자리에 "책상"이 보인다
     { name:'대화 이름', base:[{ e, t, n }] (항상 있는 것), talk:[{ e, t, n }] (쌓인 대화, n = 차지하는 %, 연습용 숫자),
       focus:/남길 것/, kept:'제대로 남긴 요약', lost:'대충 남은 요약',
       ask:{ re, yes, lost, no } (대화에서만 정한 것), rule:{ re, say } (CLAUDE.md에 있어서 늘 아는 것) }
     desk.memo = 'full'(전부 기억) | 'kept'(요약에 남음) | 'lost'(요약에서 빠짐) | 'none'(새 대화) */
  TerminalSim.prototype.deskOpen = function () {
    this.claude = { ctrlc: false, mode: 'default', pending: null, editsOk: false };
    this.html('<span class="cl-badge">✻ Claude Code</span> <span class="dim">(연습장 흉내 · 숫자는 연습용)</span>', 'info');
    this.line('「' + this.desk.name + '」 대화를 한참 하던 중이야. 책상 그림을 봐. 서류가 꽤 쌓였지?', 'dim');
    this.line('쓸 수 있는 명령은 /help', 'dim');
    this.updatePrompt();
  };
  TerminalSim.prototype.deskUsed = function () {
    return this.opts.deskDemo.base.concat(this.desk.talk).reduce(function (a, x) { return a + x.n; }, 0);
  };
  TerminalSim.prototype.renderDesk = function () {
    var used = this.deskUsed(), d = this.opts.deskDemo;
    function row(x, cls) { return '<li class="' + cls + '"><span>' + x.e + ' ' + esc(x.t) + '</span><span class="st">' + x.n + '%</span></li>'; }
    this.treeEl.setAttribute('aria-label', 'Claude의 책상');
    this.treeEl.innerHTML = '<div class="desk"><div class="desk-top"><b>Claude의 책상</b><span>' + used + '% 참</span></div>' +
      '<div class="desk-bar' + (used >= 70 ? ' full' : '') + '" role="img" aria-label="책상 사용량 ' + used + '%"><i style="width:' + used + '%"></i></div>' +
      '<ul>' + d.base.map(function (x) { return row(x, 'base'); }).join('') + this.desk.talk.map(function (x) { return row(x, ''); }).join('') + '</ul>' +
      (this.desk.talk.length ? '' : '<p>대화 서류가 하나도 없어. 깨끗!</p>') +
      (this.desk.saved.length ? '<div class="desk-saved"><div>서랍 (<code>/resume</code>)</div>' + this.desk.saved.map(function (s) { return '<span>🗄️ ' + esc(s.name) + '</span>'; }).join('') + '</div>' : '') + '</div>';
  };
  TerminalSim.prototype.deskFresh = function (name) {
    var k = this.desk;
    if (k.talk.length) k.saved.unshift({ name: name || k.name, talk: k.talk, memo: k.memo });
    k.talk = []; k.memo = 'none'; k.name = '새 대화';
    this.renderDesk();
  };
  TerminalSim.prototype.deskAdd = function () {
    var t = this.desk.talk, last = t[t.length - 1];
    if (last && last.fresh) last.n = Math.min(12, last.n + 1);
    else t.push({ e: '💬', t: '방금 나눈 대화', n: 1, fresh: true });
    this.renderDesk();
  };
  TerminalSim.prototype.deskAnswer = function (line) {
    var d = this.opts.deskDemo, m = this.desk.memo;
    if (d.rule.re.test(line)) { this.claudeSay(d.rule.say); return 'claude-rule'; }
    if (!d.ask.re.test(line)) return null;
    this.claudeSay(m === 'none' ? d.ask.no : m === 'lost' ? d.ask.lost : d.ask.yes);
    return m === 'none' ? 'claude-forgot' : m === 'lost' ? 'claude-lost' : 'claude-remember';
  };
  TerminalSim.prototype.deskRun = function (line, low, first) {
    var self = this, d = this.opts.deskDemo, k = this.desk, arg = line.slice(first.length).trim();
    function ret(canon, ok) { return { cmd: line, canon: canon, ok: ok !== false, args: [] }; }
    if (low.charAt(0) === '/') this.claude.pending = null;
    if (low === '/help') {
      this.line(['/context        책상에 뭐가 얼마나 쌓였는지 보기', '/compact 남길것  대화를 요약해서 자리 만들기 (같은 일 계속)', '/clear 이름      서랍에 넣고 빈 책상에서 새 대화 (다른 일)', '/resume         서랍에서 지난 대화 꺼내기', '/btw 질문        대화에 안 남기고 잠깐 묻기', '/exit           Claude Code 끝내기'].join('\n'));
      return ret('claude-help');
    }
    if (first === '/context') {
      this.line('책상 사용량 ' + this.deskUsed() + '%  (연습용 숫자)', 'info');
      d.base.concat(k.talk).forEach(function (x) { self.line('  ' + x.e + ' ' + pad(x.n + '%', 5) + x.t); });
      this.line('  ⬜ ' + pad((100 - this.deskUsed()) + '%', 5) + '빈자리', 'dim');
      return ret('claude-context');
    }
    if (first === '/compact') {
      if (k.memo === 'none') { this.line('(새 대화라 아직 요약할 게 없어)', 'dim'); return ret('claude-compact-none', false); }
      if (k.memo === 'kept') { this.line('(이미 요약해 뒀어. 자리도 넉넉해!)', 'dim'); return ret('claude-compact-again'); }
      var good = d.focus.test(arg);
      if (k.memo === 'lost' && good) this.line('(연습장 찬스! 요약하기 전으로 돌려서 다시 정리할게)', 'dim');
      k.memo = good ? 'kept' : 'lost';
      k.talk = [{ e: '📝', t: '요약 메모 한 장', n: 6 }];
      this.renderDesk();
      this.line('(대화를 요약했어. 책상이 ' + this.deskUsed() + '%로 줄었어)', 'info');
      this.html('<div class="cl-ask"><b>📝 요약 메모</b>\n' + CC.mdInline(good ? d.kept : d.lost) + '</div>', 'cl-askwrap');
      if (!good) this.hint('요약은 됐는데 **세세한 결정이 빠졌어.** 남길 것을 콕 집어서 다시 해 봐: `/compact 로그인 화면에서 정한 것 남겨줘`');
      return ret(good ? 'claude-compact' : 'claude-compact-lost', good);
    }
    if (first === '/clear' || first === '/new' || first === '/reset') {
      var had = k.talk.length;
      this.deskFresh(arg);
      this.line(had ? '(하던 대화는 서랍에 넣고, 빈 책상에서 새 대화를 시작했어)' : '(이미 빈 책상이야. 새 대화 시작)', 'info');
      return ret('claude-clear');
    }
    if (first === '/resume' || first === '/continue') {
      if (!k.saved.length) { this.line('(서랍이 비어 있어. /clear 를 한 번 하면 여기에 들어가)', 'dim'); return ret('claude-resume', false); }
      this.html('<div class="cl-ask"><b>어느 대화로 돌아갈까요?</b>\n' + k.saved.map(function (s, i) { return ' ' + (i + 1) + '. ' + esc(s.name); }).join('\n') + '</div>', 'cl-askwrap');
      this.line('(번호를 쳐. 진짜에선 화살표로 골라)', 'dim');
      this.claude.pending = { kind: 'resume' };
      return ret('claude-resume');
    }
    if (first === '/btw') {
      if (!arg) { this.hint('뒤에 질문을 붙여. 예) `/btw 버튼 색 뭐였지?`'); return ret('claude-btw', false); }
      if (!this.deskAnswer(arg)) this.claudeSay('짧게 답할게요! (연습장 Claude는 여기까지만 흉내 내)');
      this.line('(이 질문과 답은 책상에 안 쌓였어)', 'dim');
      return ret('claude-btw');
    }
    if (low.charAt(0) === '/' || low.charAt(0) === '!') return null;
    if ((this.os === 'win' ? WIN : MAC)[first]) return null;
    this.deskAdd();
    var c = this.deskAnswer(line);
    return c ? ret(c) : null;
  };
  TerminalSim.prototype.deskPick = function (low) {
    var k = this.desk, i = parseInt(low, 10) - 1, s = k.saved[i];
    if (!s) { this.line('(목록에 있는 번호를 골라 줘. 그만두려면 다른 / 명령을 쳐)', 'dim'); return { cmd: low, canon: 'claude-pending', ok: false, args: [] }; }
    this.claude.pending = null;
    k.saved.splice(i, 1);
    this.deskFresh();
    k.talk = s.talk; k.memo = s.memo; k.name = s.name;
    this.renderDesk();
    this.line('(서랍에서 「' + s.name + '」 대화를 꺼냈어. 이어서 말하면 돼)', 'info');
    return { cmd: low, canon: 'claude-resumed', ok: true, args: [] };
  };

  /* 되돌리기 연습 (card.rewindDemo): 말을 걸 때마다 체크포인트가 생기고 /rewind 로 돌아간다. card.git 과 같이 쓰면 "/rewind로 못 살리는 파일"을 git으로 살리는 데까지 연습
     { edits:[{ re, p:'파일', c:'바뀐 내용', say }]  (편집 도구 = 추적됨),
       cmds:[{ re, p:'지울 파일', win:'명령', mac:'명령', ask, say }] (터미널 명령 = 추적 안 됨),
       screen:{ p:'파일', looks:[{ re, cls:'mess'|'green' }] } (앱 미리보기) }
     rw = { list:[{ t:부탁, snap:{파일:내용|null} }], tracked:{ 편집 도구로 고친 파일 } } */
  TerminalSim.prototype.rwOpen = function () {
    this.claude = { ctrlc: false, mode: 'default', pending: null, editsOk: true };
    this.html('<span class="cl-badge">✻ Claude Code</span> <span class="dim">(연습장 흉내 · 진짜 화면과 조금 달라)</span>', 'info');
    this.line('버디챗 폴더에서 Claude를 켜 둔 상태야. 파일 수정은 안 묻게 해 뒀어.', 'dim');
    this.line('쓸 수 있는 명령은 /help', 'dim');
    this.updatePrompt();
  };
  TerminalSim.prototype.rwAt = function (p) { return this.cwd.concat(p.split('/')); };
  TerminalSim.prototype.rwRead = function (p) { var n = this.fs.find(this.rwAt(p)); return n ? n.content : null; };
  TerminalSim.prototype.rwWrite = function (p, c) {
    var segs = this.rwAt(p), par = segs.slice(0, -1), base = segs[segs.length - 1], old = this.fs.find(segs);
    if (c == null) { if (old) this.fs.remove(par, base); return; }
    if (old) { old.content = c; this.fs.emit(); } else { if (!this.fs.find(par)) this.fs.put(par, dir()); this.fs.add(par, base, file(c)); }
  };
  TerminalSim.prototype.rwPhone = function () {
    var sc = this.opts.rewindDemo.screen, n = this.fs.find(this.fs.home.concat(this.opts.startCwd.slice(2), sc.p.split('/'))), c = n ? n.content : '';
    var hit = sc.looks.filter(function (l) { return l.re.test(c); })[0], cls = hit ? hit.cls : 'plain', mess = cls === 'mess';
    return '<div class="rw-wrap"><div class="thead">📱 앱 미리보기</div><div class="rw-phone ' + cls + '" role="img" aria-label="로그인 화면: ' + (mess ? '어수선하게 바뀜' : cls === 'green' ? '버튼만 초록색' : '원래 모습') + '"><b>' + (mess ? '🎉버디챗🎉' : '버디챗') + '</b><i>아이디</i><i>비밀번호</i>' +
      (mess ? '<u>로그인!!</u><u>이벤트</u><u>친구 초대</u>' : '<u>로그인</u>') + '</div></div>';
  };
  TerminalSim.prototype.rwSnap = function () {
    var self = this, d = this.opts.rewindDemo, out = {};
    d.edits.concat(d.cmds).forEach(function (x) { out[x.p] = self.rwRead(x.p); });
    return out;
  };
  // k번째 부탁 직전과 비교해서 달라진 "추적된" 파일들 (now=true 면 지금과, 아니면 다음 부탁 직전과 비교)
  TerminalSim.prototype.rwDiff = function (k, now) {
    var r = this.rw, a = r.list[k].snap, b = !now && r.list[k + 1] ? r.list[k + 1].snap : this.rwSnap();
    return Object.keys(r.tracked).filter(function (p) { return a[p] !== b[p]; });
  };
  TerminalSim.prototype.rwRun = function (line, low, first) {
    var self = this, d = this.opts.rewindDemo, r = this.rw;
    function ret(canon, ok) { return { cmd: line, canon: canon, ok: ok !== false, args: [] }; }
    if (low.charAt(0) === '/') this.claude.pending = null;
    if (low === '/help') {
      this.line(['/rewind       되감기 메뉴 열기 (/undo 도 같아)', 'Esc 두 번     입력칸이 비었을 때, 같은 메뉴', '/exit         Claude Code 끝내기', 'claude -c     (끝낸 뒤) 하던 대화 이어서 켜기'].join('\n'));
      return ret('claude-help');
    }
    if (first === '/rewind' || first === '/undo' || first === '/checkpoint') {
      if (!r.list.length) { this.line('(아직 돌아갈 곳이 없어. Claude에게 뭔가 부탁하면 저장점이 생겨)', 'dim'); return ret('claude-rw-empty', false); }
      this.html('<div class="cl-ask"><b>⏪ 어느 부탁 직전으로 돌아갈까요?</b>\n' + r.list.map(function (x, i) {
        var n = self.rwDiff(i).length;
        return ' ' + (i + 1) + '. ' + esc(x.t) + '  <span class="dim">' + (n ? '파일 ' + n + '개 바뀜' : '바뀐 파일 없음') + '</span>';
      }).join('\n') + '</div>', 'cl-askwrap');
      this.line('(번호를 쳐. 진짜에선 화살표로 골라)', 'dim');
      this.claude.pending = { kind: 'rw-list' };
      return ret('claude-rw-open');
    }
    if (low.charAt(0) === '/' || low.charAt(0) === '!') return null;
    if ((this.os === 'win' ? WIN : MAC)[first]) return null;
    r.list.push({ t: line, snap: this.rwSnap() });
    if (/되돌려|취소해|원래대로/.test(line)) {
      r.list.pop();
      this.claudeSay('말로 부탁해도 되돌려 볼 수 있어요. 오늘은 **확실한 방법**인 `/rewind` 를 연습해 봐요.');
      return ret('claude-say', false);
    }
    var cm = d.cmds.filter(function (x) { return x.re.test(line); })[0], e = d.edits.filter(function (x) { return x.re.test(line); })[0];
    if (cm) {
      if (this.rwRead(cm.p) == null) { this.claudeSay('정리할 파일이 더 없어요.'); return ret('claude-say'); }
      this.claudeSay(cm.ask);
      this.html('<div class="cl-ask"><b>이 터미널 명령을 실행할까요?</b>\n <code>' + esc(cm[this.os]) + '</code>\n 1. 예\n 2. 아니오</div>', 'cl-askwrap');
      this.claude.pending = { kind: 'rw-cmd', cm: cm };
      return ret('claude-asked');
    }
    if (e) {
      this.rwWrite(e.p, e.c); r.tracked[e.p] = true;
      this.claudeSay(e.say);
      return ret('claude-edit');
    }
    this.claudeSay('이번 연습에서는 **로그인 화면**과 **파일 정리**만 도와줄 수 있어요.');
    return ret('claude-say');
  };
  TerminalSim.prototype.rwChoose = function (low) {
    var self = this, c = this.claude, pd = c.pending, r = this.rw, n = /^(예|네|y|yes)$/.test(low) ? 1 : /^(아니오|아니|n|no)$/.test(low) ? 2 : parseInt(low, 10);
    function ret(canon, ok) { return { cmd: low, canon: canon, ok: ok !== false, args: [] }; }
    function again() { self.line('(목록에 있는 번호를 골라 줘)', 'dim'); return ret('claude-pending', false); }
    if (pd.kind === 'rw-cmd') {
      if (n !== 1 && n !== 2) return again();
      c.pending = null;
      if (n === 2) { this.claudeSay('알겠어요, 실행하지 않을게요.'); this.hint('실제라면 잘 막은 거야! 이번엔 **사고를 겪어 보는 연습**이니까, 다시 부탁하고 `1` 로 허락해 봐.'); return ret('claude-deny'); }
      this.rwWrite(pd.cm.p, null);
      this.claudeSay(pd.cm.say);
      return ret('claude-cmd-ran');
    }
    if (pd.kind === 'rw-list') {
      if (!r.list[n - 1]) return again();
      var code = this.rwDiff(n - 1, true).length > 0;
      var acts = (code ? [['both', '코드와 대화 둘 다 되돌리기']] : []).concat([['conv', '대화만 되돌리기']], code ? [['code', '코드만 되돌리기']] : [], [['sum', '여기부터 요약하기'], ['sum', '여기까지 요약하기'], ['none', '그만두기']]);
      this.html('<div class="cl-ask"><b>「' + esc(r.list[n - 1].t) + '」 직전으로</b>\n' + acts.map(function (a, i) { return ' ' + (i + 1) + '. ' + a[1]; }).join('\n') + '</div>', 'cl-askwrap');
      if (!code) this.line('(되돌릴 파일이 없어서 "코드 되돌리기"가 메뉴에 없어)', 'dim');
      c.pending = { kind: 'rw-act', k: n - 1, acts: acts };
      return ret(code ? 'claude-rw-pick' : 'claude-rw-nocode');
    }
    var act = pd.acts[n - 1];
    if (!act) return again();
    c.pending = null;
    if (act[0] === 'none') { this.line('(아무것도 안 바꿨어)', 'dim'); return ret('claude-rw-none'); }
    if (act[0] === 'sum') { this.line('(연습장에선 생략. 대화 정리 레슨의 /compact 를 대화 일부에만 하는 기능이야)', 'dim'); return ret('claude-rw-none'); }
    var cp = r.list[pd.k], files = this.rwDiff(pd.k, true);
    if (act[0] !== 'conv') {
      files.forEach(function (p) { self.rwWrite(p, cp.snap[p]); });
      this.line('(⏪ 파일 ' + files.length + '개를 「' + cp.t + '」 직전 모습으로 되돌렸어)', 'info');
    }
    if (act[0] !== 'code') {
      r.list = r.list.slice(0, pd.k);
      this.line('(⏪ 대화도 그때로 돌아갔어. 그때 한 부탁이 입력칸에 다시 들어왔으니 고쳐서 보내면 돼)', 'info');
      this.input.value = cp.t;
      if (act[0] === 'conv' && files.length) this.hint('대화만 되돌려서 **화면은 바뀐 그대로**야. 다시 해 보려면 `↺ 처음 상태로` 버튼을 눌러.');
    } else this.line('(대화는 그대로야. Claude는 뭘 했었는지 계속 기억해)', 'dim');
    return ret('claude-rewound-' + act[0]);
  };

  /* 슬래시 메뉴 연습 (card.slashDemo): / 를 치면 목록이 뜨고, 글자로 좁히고, 나만의 명령을 만든다
     { name:'easy', desc:'메뉴 설명', p:'.claude/skills/easy/SKILL.md', c:'파일 내용', make:/만들어 달라는 말/, answers:[{ re, say }], other:'그 밖의 대답' }
     규칙은 공식 문서 "How the command menu matches what you type": 이름·별칭의 단어 앞부분과 맞으면 맨 위를 강조하고 Enter로 실행,
     오타면 비슷한 것만 보여 주고 강조하지 않음 → Enter는 친 그대로 보내서 Unknown command */
  var SLASH = [
    ['clear', '빈 책상에서 새 대화 시작', ['new', 'reset']], ['compact', '대화를 요약해서 자리 만들기'], ['context', '책상이 얼마나 찼는지 보기'],
    ['diff', '지금까지 바뀐 내용 보기'], ['doctor', '설치와 설정 건강검진'], ['exit', 'Claude Code 끝내기', ['quit']], ['help', '도움말'],
    ['init', 'CLAUDE.md 초안 만들기'], ['memory', 'CLAUDE.md 열어서 고치기'], ['model', '모델 바꾸기'], ['permissions', '허용·거부 규칙 보기'],
    ['plan', '계획부터 받기'], ['resume', '지난 대화 이어 가기', ['continue']], ['rewind', '방금 전으로 되돌리기', ['undo']], ['usage', '사용량과 한도 보기', ['cost']]
  ];
  TerminalSim.prototype.slOpen = function () {
    this.claude = { ctrlc: false, mode: 'default', pending: null, editsOk: false };
    this.html('<span class="cl-badge">✻ Claude Code</span> <span class="dim">(연습장 흉내 · 명령은 자주 쓰는 것만 넣었어)</span>', 'info');
    this.line('버디챗 폴더에서 Claude를 켜 둔 상태야. 입력칸에 / 를 쳐 봐.', 'dim');
    this.updatePrompt(); this.slMenu();
  };
  TerminalSim.prototype.slMine = function () { var d = this.opts.slashDemo; return !!this.fs.find(this.fs.home.concat(this.opts.startCwd.slice(2), d.p.split('/'))); };
  TerminalSim.prototype.slList = function () {
    var d = this.opts.slashDemo, l = SLASH.map(function (x) { return { n: x[0], d: x[1], a: x[2] || [] }; });
    if (this.slMine()) l.push({ n: d.name, d: d.desc, a: [], mine: true });
    return l.sort(function (a, b) { return a.n < b.n ? -1 : 1; });
  };
  TerminalSim.prototype.slFind = function (name) { return this.slList().filter(function (x) { return x.n === name || x.a.indexOf(name) >= 0; })[0]; };
  // 입력칸 글자에 맞는 목록. hit = 진짜로 맞는 것(강조), 아니면 오타로 보고 비슷한 것만
  TerminalSim.prototype.slMatch = function (v) {
    if (!this.claude || this.claude.pending || !/^\/[^\s\/]*$/.test(v)) return null;
    var q = v.slice(1).toLowerCase(), all = this.slList();
    if (!q) return { q: q, items: all, hit: false };
    var rank = function (x) { return x.n.indexOf(q) === 0 ? 0 : x.a.some(function (a) { return a.indexOf(q) === 0; }) ? 1 : 9; };
    var hits = all.filter(function (x) { return rank(x) < 9; }).sort(function (a, b) { return rank(a) - rank(b) || a.n.length - b.n.length; });
    if (hits.length) return { q: q, items: hits, hit: true };
    return { q: q, items: q.length > 2 ? all.filter(function (x) { return lev(x.n, q) <= 2; }) : [], hit: false };
  };
  TerminalSim.prototype.slMenu = function (keep) {
    if (!this.menuEl) return;
    var m = this.slMatch(this.input.value), s = this.slash;
    this.menuEl.hidden = !m;
    if (!m) { s.sel = -1; return; }
    if (!keep) s.sel = m.hit ? 0 : -1;
    this.menuEl.innerHTML = m.items.length ? m.items.map(function (x, i) {
      return '<div class="sl-row' + (i === s.sel ? ' on' : '') + '" data-n="' + x.n + '"><b>/' + x.n + '</b><span>' + esc(x.d) + (x.mine ? ' <em>내가 만든 것</em>' : '') + '</span></div>';
    }).join('') : '<div class="sl-none">No commands match "/' + esc(m.q) + '"</div>';
    var on = this.menuEl.querySelector('.on');
    this.menuEl.scrollTop = on ? Math.max(0, on.offsetTop - this.menuEl.offsetTop - 60) : 0;
    this.scroll();
    if (this.input.value === '/' && !(this.last && this.last.canon === 'claude-menu')) {
      this.last = { cmd: '/', canon: 'claude-menu', ok: true, args: [] };
      this.checkMission();
    }
  };
  // 메뉴가 떠 있을 때의 키보드. 처리했으면 true
  TerminalSim.prototype.slKey = function (e) {
    var m = this.slMatch(this.input.value), s = this.slash, n = m ? m.items.length : 0;
    if (!m) return false;
    if (this.menuEl.hidden && e.key !== 'Enter') return false;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (n) { s.sel = s.sel < 0 ? (e.key === 'ArrowDown' ? 0 : n - 1) : (s.sel + (e.key === 'ArrowDown' ? 1 : n - 1)) % n; this.slMenu(true); }
      return true;
    }
    if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();
      if (n) { this.input.value = '/' + m.items[Math.max(0, s.sel)].n + ' '; this.slMenu(); }
      return true;
    }
    if (e.key === 'Escape') { e.preventDefault(); this.menuEl.hidden = true; return true; }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (this.menuEl.hidden) s.sel = m.hit ? 0 : -1;   // 메뉴를 거치지 않고 바로 붙여 넣은 경우
      var pick = m.items[s.sel], v = pick ? '/' + pick.n : this.input.value;
      this.input.value = ''; this.menuEl.hidden = true; s.sel = -1;
      if (v === '/') { this.line('(목록만 연 상태야. 글자를 더 치거나 화살표로 골라 봐)', 'dim'); return true; }
      this.run(v);
      return true;
    }
    return false;
  };
  TerminalSim.prototype.slRun = function (line, low, first) {
    var d = this.opts.slashDemo, self = this;
    function ret(canon, ok, arg) { return { cmd: line, canon: canon, ok: ok !== false, args: arg ? [arg] : [] }; }
    if (this.menuEl) this.menuEl.hidden = true;
    if (low.charAt(0) === '/') {
      this.claude.pending = null;
      var c = this.slFind(first.slice(1)), arg = line.slice(first.length).trim();
      if (!c) {
        this.err('Unknown command: ' + first);
        var near = this.slList().filter(function (x) { return lev(x.n, first.slice(1)) <= 2; })[0];
        this.hint(near ? '그런 명령은 없대. 혹시 `/' + near.n + '`? 틀려도 아무 일 안 일어나니까 편하게 쳐 봐.' : '그런 명령은 없대. `/` 만 쳐서 목록을 보면 돼.');
        return ret('claude-unknown', false);
      }
      if (c.n === 'plan' || c.n === 'permissions') return null;
      if (c.n === 'exit') { this.exitClaude(); return ret('claude-exit'); }
      if (c.mine) {
        if (!arg) { this.claudeSay('무엇을 설명할까요? `/' + d.name + ' 로그인` 처럼 뒤에 붙여 주세요.'); return ret('claude-mine', false); }
        var a = d.answers.filter(function (x) { return x.re.test(arg); })[0];
        this.line('(' + d.p + ' 를 읽고, $ARGUMENTS 자리에 "' + arg + '" 를 넣었어)', 'dim');
        this.claudeSay(a ? a.say : d.other);
        return ret('claude-mine', true, arg);
      }
      if (c.n === 'help') { this.line('/ 를 치면 쓸 수 있는 명령이 전부 나와. 글자를 더 치면 좁혀져.', 'info'); return ret('claude-help'); }
      this.line('/' + c.n + ' = ' + c.d + '  (연습장에선 여기까지. 진짜에선 바로 실행돼)', 'info');
      return ret('claude-' + c.n);
    }
    if (d.make.test(line) && /만들|추가|저장/.test(line)) {
      if (this.slMine()) { this.claudeSay('`/' + d.name + '` 는 이미 만들어 뒀어요. 바로 써 보세요.'); return ret('claude-say'); }
      this.claudeSay('`/' + d.name + '` 명령을 만들게요. 파일 하나면 돼요.');
      this.html('<div class="cl-ask"><b>📄 ' + esc(d.p) + '</b>\n<span class="dim">' + esc(d.c) + '</span>\n\n<b>이 파일을 만들까요?</b>\n 1. 예\n 2. 아니오</div>', 'cl-askwrap');
      this.claude.pending = { kind: 'sl-make' };
      return ret('claude-asked');
    }
    return null;
  };
  TerminalSim.prototype.slChoose = function (low) {
    var d = this.opts.slashDemo, n = /^(1|예|네|y|yes)$/.test(low) ? 1 : /^(2|아니오|아니|n|no)$/.test(low) ? 2 : 0;
    if (!n) { this.line('(1 또는 2 를 골라 줘)', 'dim'); return { cmd: low, canon: 'claude-pending', ok: false, args: [] }; }
    this.claude.pending = null;
    if (n === 2) { this.claudeSay('알겠어요, 안 만들게요.'); return { cmd: low, canon: 'claude-deny', ok: true, args: [] }; }
    var segs = this.cwd.concat(d.p.split('/'));
    if (!this.fs.find(segs.slice(0, -1))) this.fs.put(segs.slice(0, -1), dir());
    this.fs.add(segs.slice(0, -1), segs[segs.length - 1], file(d.c));
    this.claudeSay('만들었어요! `/` 를 치면 목록에 `/' + d.name + '` 가 보일 거예요.');
    return { cmd: low, canon: 'claude-made', ok: true, args: [] };
  };

  /* 스킬 연습 (card.skillDemo): description 한 줄을 보고 Claude가 스킬을 꺼낼지 정하는 걸 보여 준다
     { name, dir:'.claude/skills/buddy-copy', vague:'흐릿한 설명', clear:'구체적인 설명', body:'SKILL.md 본문',
       extra:{ file:'examples.md', c:'내용', link:'본문에 더할 줄' }, asks:[{ re, plain:'스킬 없이', good:'스킬 쓰고' }] (마지막은 기본값),
       rest:[{ re, say }] (마지막은 기본값) }
     공식 문서: 이름·설명은 늘 대화에 들어 있고, 본문은 쓸 때만 읽으며 읽은 뒤에는 그 대화에 남는다. 세션 중에 고친 SKILL.md 도 바로 반영 */
  TerminalSim.prototype.skOpen = function () {
    this.claude = { ctrlc: false, mode: 'default', pending: null, editsOk: false };
    this.html('<span class="cl-badge">✻ Claude Code</span> <span class="dim">(연습장 흉내 · 진짜 화면과 조금 달라)</span>', 'info');
    this.line('버디챗 폴더에서 Claude를 켜 둔 상태야. 스킬이 하나 들어 있어.', 'dim');
    this.updatePrompt();
  };
  TerminalSim.prototype.skSegs = function (f) { var d = this.opts.skillDemo; return this.fs.home.concat(this.opts.startCwd.slice(2), d.dir.split('/'), f); };
  TerminalSim.prototype.skDesc = function () { var n = this.fs.find(this.skSegs('SKILL.md')), m = n && /^description:\s*(.*)$/m.exec(n.content || ''); return m ? m[1] : ''; };
  TerminalSim.prototype.skHas = function () { return !!this.fs.find(this.skSegs(this.opts.skillDemo.extra.file)); };
  TerminalSim.prototype.skSave = function (desc, extra) {
    var d = this.opts.skillDemo, dirSegs = this.skSegs('x').slice(0, -1);
    this.fs.add(dirSegs, 'SKILL.md', file('---\nname: ' + d.name + '\ndescription: ' + desc + '\n---\n\n' + d.body + (extra ? '\n' + d.extra.link : '')));
    if (extra) this.fs.add(dirSegs, d.extra.file, file(d.extra.c));
  };
  // 폴더 그림 위에 보이는 "Claude 책상": 설명은 늘, 본문은 꺼냈을 때만
  TerminalSim.prototype.skDesk = function () {
    var d = this.opts.skillDemo, k = this.skill;
    return '<div class="desk sk-desk"><div class="thead">🗂️ Claude 책상 위</div><ul>' +
      '<li><span><b>' + esc(d.name) + '</b><br>' + esc(this.skDesc()) + '</span><span class="st">늘 보임</span></li>' +
      '<li class="' + (k.open ? 'sk-on' : 'base') + '"><span>' + (k.open ? '설명서 본문' : '설명서 본문은 상자 안') + '</span><span class="st">' + (k.open ? '꺼내 놓음' : '아직 안 읽음') + '</span></li></ul>' +
      (k.note ? '<p>' + esc(k.note) + '</p>' : '') + '</div>';
  };
  TerminalSim.prototype.skAsk = function (kind, title, body) {
    this.html('<div class="cl-ask"><b>📄 ' + esc(title) + '</b>\n' + body + '\n\n<b>이렇게 바꿀까요?</b>\n 1. 예\n 2. 아니오</div>', 'cl-askwrap');
    this.claude.pending = { kind: kind };
  };
  TerminalSim.prototype.skRun = function (line, low, first) {
    var d = this.opts.skillDemo, k = this.skill, self = this, desc = this.skDesc(), clear = desc === d.clear;
    function ret(canon, ok) { return { cmd: line, canon: canon, ok: ok !== false, args: [] }; }
    function pick(list) { return list.filter(function (x) { return !x.re || x.re.test(line); })[0]; }
    function use(text) {
      k.open = true;
      self.line('(' + d.dir + '/SKILL.md 를 읽었어' + (self.skHas() ? '. 예시가 필요해서 ' + d.extra.file + ' 도 같이 읽었어' : '') + ')', 'dim');
      self.claudeSay(d.asks.filter(function (x) { return !x.re || x.re.test(text); })[0].good);
    }
    if (low.charAt(0) === '/') {
      this.claude.pending = null;
      if (first === '/skills') { this.line('Skills\n  ' + d.name + '   ' + desc + '   (project)', 'info'); return ret('skill-list'); }
      if (first === '/reload-skills') { this.line('(스킬 폴더를 다시 훑었어. 쓸 수 있는 스킬 1개)', 'info'); return ret('skill-reload'); }
      if (first === '/' + d.name) {
        var arg = line.slice(first.length).trim();
        if (!arg) { this.claudeSay('어떤 문구를 써 드릴까요? `/' + d.name + ' 친구가 없을 때` 처럼 뒤에 붙여 주세요.'); return ret('skill-direct', false); }
        k.note = '이번엔 네가 직접 불렀어.'; use(arg);
        return ret('skill-direct');
      }
      if (first === '/exit') { k.open = false; k.note = ''; }
      if (first === '/clear') { k.open = false; k.note = '새 대화라 책상이 비었어. 설명 한 줄은 그대로 보여.'; }
      return null;
    }
    if ((this.os === 'win' ? WIN : MAC)[first]) return null;
    var copy = /문구|메시지|버튼|알림|뭐라고|안내\s*(글|문|말)|(말|글)을?\s*(써|적|만들|지어)/.test(line), named = low.indexOf(d.name) >= 0;
    if (/예시|examples?/i.test(line) && /파일|따로|나눠|빼|examples/i.test(line)) {
      if (this.skHas()) { this.claudeSay('`' + d.extra.file + '` 는 이미 따로 있어요.'); return ret('claude-say'); }
      this.claudeSay('예시는 옆 파일로 빼고, SKILL.md 에는 안내 한 줄만 남길게요.');
      this.skAsk('sk-split', d.dir + '/' + d.extra.file + ' (새 파일)', '<span class="dim">' + esc(d.extra.c) + '</span>\n\n<b>SKILL.md 에 더할 줄</b>\n<span class="ok">+ ' + esc(d.extra.link) + '</span>');
      return ret('claude-asked');
    }
    if (/설명|description|스킬|skill/i.test(line) && /고쳐|고치|바꿔|바꾸|구체|수정|자세|다듬/.test(line)) {
      if (clear) { this.claudeSay('설명은 이미 구체적이에요. 언제 쓰는지까지 적혀 있어요.'); return ret('claude-say'); }
      this.claudeSay('**언제 쓰는지**가 빠져 있네요. 사람들이 실제로 할 말을 넣어 볼게요.');
      this.skAsk('sk-fix', d.dir + '/SKILL.md', '<span class="err">- description: ' + esc(desc) + '</span>\n<span class="ok">+ description: ' + esc(d.clear) + '</span>');
      return ret('claude-asked');
    }
    if (copy) {
      if (clear || named) {
        this.line('● 스킬 사용: ' + d.name, 'ok');
        k.note = clear ? '설명과 부탁이 맞아서 스스로 꺼냈어.' : '네가 이름을 말해서 꺼냈어.';
        use(line);
        if (!clear) this.hint('이름을 말했으니까 꺼냈네. `/clear` 로 새 대화를 열고, 이름 없이 부탁하면 어떻게 될까?');
        return ret(clear ? 'skill-auto' : 'skill-named');
      }
      if (k.open) {   // 이름을 불러 꺼낸 본문은 이 대화에 남아 있다
        k.note = '아까 꺼낸 설명서가 아직 책상에 있어서 그대로 썼어.';
        this.claudeSay(d.asks.filter(function (x) { return !x.re || x.re.test(line); })[0].good);
        this.hint('아까 이름으로 꺼낸 설명서가 이 대화에 남아 있어서야. `/clear` 로 책상을 치우고 다시 부탁해 봐.');
        return ret('skill-named');
      }
      this.claudeSay(pick(d.asks).plain);
      k.note = '설명만 보고는 지금 쓸 스킬인지 몰랐어.';
      this.hint('딱딱하지? 버디챗 말투 스킬이 있는데 **안 꺼냈어.** 설명이 "' + desc + '" 뿐이라 언제 쓰는지 알 수 없었거든.');
      return ret('skill-miss');
    }
    if (/스킬|skill/i.test(line)) {
      this.claudeSay('지금 쓸 수 있는 스킬은 1개예요.\n\n**' + d.name + '**: ' + desc);
      return ret('skill-list');
    }
    this.claudeSay(pick(d.rest).say);
    k.note = '이번 부탁에는 스킬이 필요 없었어.';
    return ret('claude-noskill');
  };
  TerminalSim.prototype.skChoose = function (low) {
    var d = this.opts.skillDemo, kind = this.claude.pending.kind, n = /^(1|예|네|y|yes)$/.test(low) ? 1 : /^(2|아니오|아니|n|no)$/.test(low) ? 2 : 0;
    if (!n) { this.line('(1 또는 2 를 골라 줘)', 'dim'); return { cmd: low, canon: 'claude-pending', ok: false, args: [] }; }
    this.claude.pending = null;
    if (n === 2) { this.claudeSay('알겠어요, 그대로 둘게요.'); return { cmd: low, canon: 'claude-deny', ok: true, args: [] }; }
    if (kind === 'sk-fix') { this.skSave(d.clear, this.skHas()); this.claudeSay('고쳤어요! 이제 문구를 부탁하시면 제가 알아서 꺼내 볼게요.'); }
    else { this.skSave(this.skDesc(), true); this.claudeSay('나눴어요! `SKILL.md` 는 짧아지고, 예시는 필요할 때만 읽어요.'); }
    return { cmd: low, canon: 'claude-made', ok: true, args: [] };
  };

  /* 훅 연습 (card.hookDemo): 규칙을 깜빡하는 Claude → 막는 훅, 허락을 기다릴 때 울리는 알림 훅
     { guard:{ settings:'.claude/settings.json 내용', script:'protect-env.js 내용' }, alarm:{ win:'명령', mac:'명령' } }
     훅이 있는지는 가짜 파일 시스템의 파일로 판단한다. server/index.js 와 server/.env 에 PORT 가 있어야 한다
     공식 문서: PreToolUse 는 도구를 쓰기 전에 막을 수 있음(exit 2), 막은 이유는 Claude에게 전달됨. Notification 은 허락·입력을 기다릴 때 */
  TerminalSim.prototype.hkOpen = function () {
    this.claude = { ctrlc: false, mode: 'acceptEdits', pending: null, editsOk: true };
    this.html('<span class="cl-badge">✻ Claude Code</span> <span class="dim">(연습장 흉내 · 진짜 화면과 조금 달라)</span>', 'info');
    this.line('버디챗 폴더에서 Claude를 켜 둔 상태야. 파일 수정은 안 묻게 해 뒀어.', 'dim');
    this.line('CLAUDE.md 에는 ".env 는 고치지 말 것" 이라고 적혀 있어.', 'dim');
    this.updatePrompt();
  };
  TerminalSim.prototype.hkSegs = function (p) { return this.fs.home.concat(this.opts.startCwd.slice(2), p.split('/')); };
  TerminalSim.prototype.hkRead = function (p) { var n = this.fs.find(this.hkSegs(p)); return n ? n.content || '' : ''; };
  TerminalSim.prototype.hkWrite = function (segs, c) {
    if (!this.fs.find(segs.slice(0, -1))) this.fs.put(segs.slice(0, -1), dir());
    this.fs.add(segs.slice(0, -1), segs[segs.length - 1], file(c));
  };
  TerminalSim.prototype.hkUser = function () { return this.fs.home.concat(['.claude', 'settings.json']); };
  TerminalSim.prototype.hkHas = function (k) {
    if (k === 'guard') return /PreToolUse/.test(this.hkRead('.claude/settings.json'));
    var n = this.fs.find(this.hkUser()); return !!n && /Notification/.test(n.content || '');
  };
  // 폴더 그림 위의 "센서 현황판"
  TerminalSim.prototype.hkDesk = function () {
    var h = this.hook, self = this;
    var rows = [['guard', '.env 지키기', '파일을 고치기 전'], ['alarm', '알림 울리기', '허락을 기다릴 때']].map(function (r) {
      var on = self.hkHas(r[0]), hot = on && h.fired === r[0];
      return '<li class="' + (hot ? 'sk-on' : on ? '' : 'base') + '"><span><b>' + r[1] + '</b><br>' + r[2] + '</span><span class="st">' + (hot ? '방금 켜짐' : on ? '지켜보는 중' : '아직 없음') + '</span></li>';
    }).join('');
    return '<div class="desk sk-desk"><div class="thead">💡 센서 현황판</div><ul>' + rows + '</ul>' + (h.note ? '<p>' + esc(h.note) + '</p>' : '') + '</div>';
  };
  TerminalSim.prototype.hkAlarmJson = function () {
    return JSON.stringify({ hooks: { Notification: [{ matcher: '', hooks: [{ type: 'command', command: this.opts.hookDemo.alarm[this.os] }] }] } }, null, 2);
  };
  TerminalSim.prototype.hkAsk = function (kind, blocks, q) {
    this.html('<div class="cl-ask">' + blocks.map(function (b) { return '<b>' + esc(b[0]) + '</b>\n<span class="dim">' + esc(b[1]) + '</span>'; }).join('\n\n') + '\n\n<b>' + q + '</b>\n 1. 예\n 2. 아니오</div>', 'cl-askwrap');
    this.claude.pending = { kind: kind };
  };
  TerminalSim.prototype.hkRun = function (line, low, first) {
    var d = this.opts.hookDemo, h = this.hook;
    function ret(canon, ok) { return { cmd: line, canon: canon, ok: ok !== false, args: [] }; }
    h.fired = ''; h.note = '';
    if (low.charAt(0) === '/') {
      this.claude.pending = null;
      if (first !== '/hooks') return null;
      var l = [];
      if (this.hkHas('guard')) l.push('  PreToolUse     Edit|Write   node .../protect-env.js   (project)');
      if (this.hkHas('alarm')) l.push('  Notification   전부         알림 띄우기               (user)');
      this.line(l.length ? '설치된 훅 ' + l.length + '개\n' + l.join('\n') : '설치된 훅 0개. 센서가 하나도 없어.', 'info');
      return ret(l.length === 2 ? 'hook-list2' : 'hook-list');
    }
    if ((this.os === 'win' ? WIN : MAC)[first]) return null;
    var making = /훅|hook/i.test(line);
    if ((making && /\.env|비밀|막|보호|지켜|지키/.test(line)) || /\.env.*(막아|보호해|못\s*고치)/.test(line)) {
      if (this.hkHas('guard')) { this.claudeSay('`.env` 를 지키는 훅은 이미 달려 있어요.'); return ret('claude-say'); }
      this.claudeSay('파일을 고치기 **직전에** 확인하는 훅을 만들게요. 파일 두 개면 돼요.');
      this.hkAsk('hk-guard', [['📄 .claude/settings.json  (언제, 무엇을 실행할지)', d.guard.settings], ['📄 .claude/hooks/protect-env.js  (실행할 내용)', d.guard.script]], '이 파일들을 만들까요?');
      return ret('claude-asked');
    }
    if (/알림|울리|울려|알려\s*주는|소리/.test(line) && (making || /기다|허락|끝나|멈/.test(line))) {
      if (this.hkHas('alarm')) { this.claudeSay('알림 훅은 이미 달려 있어요.'); return ret('claude-say'); }
      this.claudeSay('제가 허락을 기다릴 때 알림을 띄울게요. 모든 프로젝트에서 쓰게 **내 홈 폴더 설정**에 넣어요.');
      this.hkAsk('hk-alarm', [['📄 ~/.claude/settings.json', this.hkAlarmJson()]], '이 파일을 만들까요?');
      return ret('claude-asked');
    }
    if (making && /만들|추가|달아/.test(line)) { this.claudeSay('좋아요! **언제** 켜질지, **무엇을** 할지 알려 주세요. 예: `.env를 고치려고 하면 막는 훅`'); return ret('claude-say'); }
    if (/포트|port/i.test(line)) {
      var m = /\d{2,5}/.exec(line), code = this.hkRead('server/index.js'), env = this.hkRead('server/.env');
      if (!m) { this.claudeSay('몇 번으로 바꿀까요? 예: `서버 포트를 4000으로 바꿔줘`'); return ret('claude-say', false); }
      if (code.indexOf('PORT = ' + m[0]) >= 0) { this.claudeSay('이미 ' + m[0] + '번이에요. 다른 번호로 말해 주세요.'); return ret('claude-say', false); }
      this.hkWrite(this.hkSegs('server/index.js'), code.replace(/PORT = \d+/, 'PORT = ' + m[0]));
      this.line('● 수정: server/index.js', 'ok');
      if (this.hkHas('guard')) {
        h.fired = 'guard'; h.note = '.env 를 고치려는 순간 센서가 켜져서 막았어.';
        this.line('● 수정 시도: server/.env\n  ⛔ PreToolUse 훅이 막음: .env 는 주인만 고칠 수 있어요', 'err');
        this.claudeSay('`index.js` 만 ' + m[0] + '번으로 바꿨어요. `.env` 는 막혀 있어서 그대로 뒀어요. **직접** `PORT=' + m[0] + '` 으로 바꿔 주세요.');
        return ret('hook-block');
      }
      this.hkWrite(this.hkSegs('server/.env'), env.replace(/PORT=\d+/, 'PORT=' + m[0]));
      this.line('● 수정: server/.env', 'ok');
      this.claudeSay('포트를 ' + m[0] + '번으로 바꿨어요! `index.js` 와 `.env` 를 고쳤어요.');
      h.note = '막아 줄 센서가 없어서 .env 까지 바뀌었어.';
      this.hint('어? CLAUDE.md 에 **.env 는 고치지 말라**고 적어 뒀는데 고쳤네. (연습용으로 일부러 깜빡하게 했어) CLAUDE.md 는 부탁이라서 이런 일이 생길 수 있어.');
      return ret('hook-forget');
    }
    if (/\.env/.test(line) && /고쳐|바꿔|추가|적어|넣어|수정/.test(line)) {
      if (this.hkHas('guard')) {
        h.fired = 'guard'; h.note = '부탁을 받아도 센서는 똑같이 막아.';
        this.line('● 수정 시도: server/.env\n  ⛔ PreToolUse 훅이 막음: .env 는 주인만 고칠 수 있어요', 'err');
        this.claudeSay('훅이 막아서 못 고쳤어요. `.env` 는 직접 고쳐 주세요.');
        return ret('hook-block');
      }
      this.claudeSay('CLAUDE.md 에 `.env` 는 고치지 말라고 되어 있어요. 직접 고치시는 게 좋아요.');
      return ret('claude-say');
    }
    if (/서버|server|테스트|npm/i.test(line) && /켜|실행|시작|돌려|돌리|다시/.test(line)) {
      this.claudeSay('서버를 켤게요. 명령을 실행해도 될까요?');
      this.hkAsk('hk-run', [['⌨️ npm run dev', 'server 폴더에서 서버 켜기']], '실행할까요?');
      if (this.hkHas('alarm')) {
        h.fired = 'alarm'; h.note = 'Claude가 허락을 기다리자 알림 센서가 켜졌어.';
        this.html('🔔 <b>Claude Code</b>  Claude가 기다리고 있어요', 'hk-toast');
        this.line('(딴 일을 하다가도 알 수 있지? 진짜에선 몇 초 기다린 뒤에 울려)', 'dim');
        return ret('hook-ring');
      }
      h.note = 'Claude가 기다리는데 아무도 안 알려 줘.';
      return ret('claude-asked');
    }
    if (making || /센서/.test(line)) { this.claudeSay('훅은 **정해진 순간마다 자동으로 실행되는 명령**이에요. 저는 깜빡할 수 있지만, 훅은 Claude Code가 직접 실행해요.'); return ret('claude-say'); }
    this.claudeSay('네! (연습장 Claude는 포트 바꾸기, 서버 켜기, 훅 만들기만 할 줄 알아요)');
    return ret('claude-say');
  };
  TerminalSim.prototype.hkChoose = function (low) {
    var d = this.opts.hookDemo, kind = this.claude.pending.kind, n = /^(1|예|네|y|yes)$/.test(low) ? 1 : /^(2|아니오|아니|n|no)$/.test(low) ? 2 : 0;
    function ret(canon, ok) { return { cmd: low, canon: canon, ok: ok !== false, args: [] }; }
    if (!n) { this.line('(1 또는 2 를 골라 줘)', 'dim'); return ret('claude-pending', false); }
    this.claude.pending = null; this.hook.fired = ''; this.hook.note = '';
    if (n === 2) { this.claudeSay(kind === 'hk-run' ? '알겠어요, 안 켤게요.' : '알겠어요, 안 만들게요.'); return ret('claude-deny'); }
    if (kind === 'hk-run') { this.line('> npm run dev\n서버가 켜졌어 (http://localhost:' + ((/PORT=(\d+)/.exec(this.hkRead('server/.env')) || [])[1] || 3000) + ')', 'ok'); return ret('claude-approve'); }
    if (kind === 'hk-guard') {
      this.hkWrite(this.hkSegs('.claude/hooks/protect-env.js'), d.guard.script);
      this.hkWrite(this.hkSegs('.claude/settings.json'), d.guard.settings);
      this.claudeSay('달았어요! 이제 `.env` 를 고치려고 하면 **그 전에** 막혀요.');
    } else {
      this.hkWrite(this.hkUser(), this.hkAlarmJson());
      this.claudeSay('달았어요! 제가 허락을 기다리면 알림이 떠요.');
    }
    return ret('claude-made');
  };

  /* claude 옵션 연습 (card.cliDemo): -n · -r · --model · --effort · --permission-mode 를 섞어 켜고, -p 로 한 번만 묻고, | 와 > 로 잇는다
     { sessions:[{ n:'이름', when:'어제' }], files:[{ p:'error.txt', re:/내용에 있는 글자/, say:'설명' }], about:'그 밖의 -p 대답' }
     공식 문서: cat 파일 | claude -p "질문" > 결과 파일. -p 는 물어볼 사람이 없어서 허락이 필요한 일은 거절된다
     한글 윈도우(코드 페이지 949)의 PowerShell 5.1 은 claude 의 UTF-8 답을 > 로 받을 때 949 로 잘못 읽어서 한글이 깨진다.
     [Console]::OutputEncoding=[Text.Encoding]::UTF8 을 먼저 치면 괜찮다 (2026-12-22 이 PC에서 확인)
     윈도우 PowerShell 5.1 의 $OutputEncoding 기본값은 us-ascii 라서 | 로 넘긴 한글이 ? 로 바뀐다 (2026-12-22 이 PC에서 확인) */
  TerminalSim.prototype.cliDesk = function () {
    var k = this.cli, live = !!this.claude;
    return '<div class="desk sk-desk"><div class="thead">🗂️ 대화 서랍</div><ul>' + k.list.map(function (x) {
      var on = live && x === k.cur;
      return '<li class="' + (on ? 'sk-on' : '') + '"><span>' + (x.n ? '<b>' + esc(x.n) + '</b>' : '이름 없는 대화') + '</span><span class="st">' + (on ? '지금 여기' : esc(x.when)) + '</span></li>';
    }).join('') + '</ul></div>';
  };
  // "왼쪽 | 오른쪽" 을 처리한다. 왼쪽 결과를 this.cli.piped 에 담고 오른쪽 명령만 돌려준다. 못 하면 null
  TerminalSim.prototype.cliPipe = function (line) {
    var m = /^((?:"[^"]*"|'[^']*'|[^"'|])*)\|(.*)$/.exec(line), k = this.cli;
    k.piped = null;
    if (!m) return line;
    var left = tokenize(m[1].trim(), this.os), right = m[2].trim();
    if (!/^claude(\s|$)/.test(right)) { this.hint('연습장에선 `|` 오른쪽에 `claude -p "질문"` 만 이을 수 있어.'); return null; }
    if ((this.os === 'win' ? WIN : MAC)[(left[0] || '').toLowerCase()] !== 'cat' || !left[1]) { this.hint('연습장에선 `|` 왼쪽에 `cat 파일이름` 만 쓸 수 있어. 예) `cat error.txt | claude -p "원인 알려줘"`'); return null; }
    var segs = resolve(this.cwd, left[1], this.os, this.fs.home), n = this.fs.find(segs);
    if (!n || n.type !== 'file') { this.notFound(this.os === 'win' ? 'Get-Content' : 'cat', segs, left[1]); return null; }
    var c = n.content || '';
    k.broken = this.os === 'win' && /[^\x00-\x7f]/.test(c);
    k.piped = k.broken ? c.replace(/[^\x00-\x7f]/g, '?') : c;
    return right;
  };
  TerminalSim.prototype.cliRun = function (args, redirect) {
    var k = this.cli, d = this.opts.cliDemo, self = this, o = {}, q = [], bad = null;
    var NEED = { '-n': 'name', '--name': 'name', '--model': 'model', '--effort': 'effort', '--permission-mode': 'mode' };
    for (var i = 0; i < args.length; i++) {
      var a = args[i], nx = args[i + 1];
      if (NEED[a]) {
        if (nx == null || nx.charAt(0) === '-') { this.err("error: option '" + ({ name: '-n, --name <name>', model: '--model <model>', effort: '--effort <level>', mode: '--permission-mode <mode>' })[NEED[a]] + "' argument missing"); this.hint('`' + a + '` 뒤에는 값이 하나 필요해. 예) `claude ' + a + ' ' + ({ name: '로그인', model: 'haiku', effort: 'low', mode: 'plan' })[NEED[a]] + '`'); return { ok: false, canon: 'claude' }; }
        o[NEED[a]] = nx; i++;
      } else if (a === '-r' || a === '--resume') { o.resume = nx != null && nx.charAt(0) !== '-' ? (i++, nx) : true; }
      else if (a === '-c' || a === '--continue') o.cont = true;
      else if (a === '-p' || a === '--print') o.print = true;
      else if (a === '-v' || a === '--version') { this.line(VERS.claude); return { ok: true, canon: 'claude' }; }
      else if (a === '--dangerously-skip-permissions') return this.startClaude([a]);
      else if (a.charAt(0) === '-') { bad = bad || a; }
      else q.push(a);
    }
    function fail(h) { self.hint(h); return { ok: false, canon: 'claude' }; }
    if (bad) {
      var near = Object.keys(NEED).concat('--resume', '--continue', '--print', '--version').filter(function (x) { return x.length > 2 && bad.indexOf('--') === 0 && lev(x, bad) <= 2; })[0];
      this.err("error: unknown option '" + bad + "'" + (near ? '\n(Did you mean ' + near + '?)' : '')); return fail(/^-[a-z]{2,}$/.test(bad) ? '긴 이름에는 `-` 를 **두 개** 붙여. 예) `-' + bad + '`' : near ? '오타 같아. `' + near + '` 로 다시 쳐 봐.' : '연습장이 모르는 옵션이야. `-n` · `-r` · `-c` · `-p` · `--model` · `--effort` · `--permission-mode` 를 써 봐.'); }
    if (o.model && !/^(sonnet|opus|haiku|fable|best|default|opusplan|claude-.+)$/i.test(o.model)) return fail('모델 이름은 `haiku` · `sonnet` · `opus` · `fable` 처럼 적어.');
    if (o.effort && !/^(low|medium|high|xhigh|max)$/i.test(o.effort)) return fail('생각하는 힘은 `low` · `medium` · `high` · `xhigh` · `max` 중 하나야. (모델마다 달라)');
    q = q.join(' ');
    if (o.print) return this.cliPrint(q, redirect, o);
    if (k.piped != null) return fail('넘겨받은 글에 답만 받으려면 `-p` 를 붙여. 예) `cat error.txt | claude -p "원인 알려줘"`');
    if (redirect) return fail('`>` 로 저장하는 건 답만 뱉고 끝나는 `claude -p` 와 써.');

    var res = this.startClaude((o.cont ? ['-c'] : []).concat(o.mode ? ['--permission-mode', o.mode] : []));
    if (res.ok === false) return res;
    if (o.model) this.line('모델: ' + o.model + ' (이번 대화만)', 'info');
    if (o.effort) this.line('생각하는 힘: ' + o.effort + ' (이번 대화만)', 'info');
    var hit = null;
    if (o.resume) {
      hit = o.resume === true ? null : k.list.filter(function (x) { return x.n === o.resume; })[0];
      if (!hit) {
        if (o.resume !== true) this.line('("' + o.resume + '" 이름표가 달린 대화는 없어. 목록에서 골라 줘)', 'dim');
        this.line('어떤 대화를 이어 갈까?\n' + k.list.map(function (x, i) { return '  ' + (i + 1) + '. ' + (x.n || '이름 없는 대화') + '   ' + x.when; }).join('\n') + '\n(진짜에선 화살표로 골라)', 'info');
        this.claude.pending = { kind: 'cli-pick' }; k.cur = null;
      } else { k.cur = hit; this.line('↺ "' + hit.n + '" 대화를 이어서 시작했어.', 'info'); }
    } else if (o.cont) { k.cur = k.cur || k.list[0]; }
    else {
      hit = o.name && k.list.filter(function (x) { return x.n === o.name; })[0];
      k.cur = { n: o.name || '', when: '방금' }; k.list.unshift(k.cur);
      if (hit) this.line('(같은 이름의 대화가 이미 있어. 헷갈리지 않게 다른 이름을 붙이는 게 좋아)', 'dim');
    }
    if (o.name) { if (k.cur) k.cur.n = o.name; this.line('🏷️ 대화 이름: ' + o.name, 'info'); }
    if (q) { this.line('> ' + q); this.claudeAnswer(q); }
    return { ok: true, canon: 'cli-open', sub: { name: o.name, model: o.model, mode: o.mode, effort: o.effort, resumed: k.cur && o.resume ? k.cur.n : '' } };
  };
  TerminalSim.prototype.cliPick = function (low) {
    var k = this.cli, x = k.list[parseInt(low, 10) - 1] || k.list.filter(function (y) { return y.n && y.n.toLowerCase() === low; })[0];
    if (!x) { this.line('(목록의 번호를 골라 줘)', 'dim'); return { cmd: low, canon: 'claude-pending', ok: false, args: [] }; }
    this.claude.pending = null; k.cur = x;
    this.line('↺ "' + (x.n || '이름 없는 대화') + '" 대화를 이어서 시작했어.', 'info');
    return { cmd: low, canon: 'cli-open', ok: true, args: [], sub: { resumed: x.n } };
  };
  TerminalSim.prototype.cliPrint = function (q, redirect, o) {
    var k = this.cli, d = this.opts.cliDemo, self = this, sub = { print: true, piped: k.piped != null, broken: false, file: '', saved: '' }, text = '';
    if (!q && k.piped == null) { this.err('Error: Input must be provided either through stdin or as a prompt argument when using --print'); this.hint('질문을 따옴표로 감싸서 붙여. 예) `claude -p "이 프로젝트 뭐야?"`'); return { ok: false, canon: 'claude' }; }
    if (k.piped != null) {
      var f = d.files.filter(function (x) { return x.re.test(k.piped); })[0];
      sub.broken = k.broken;
      text = k.broken ? '넘겨받은 글이 "' + k.piped.split('\n')[0].slice(0, 24) + '" 처럼 물음표로 보여서 읽을 수 없어요.' : f ? f.say : '넘겨받은 글을 읽었어요. (연습장에선 정해진 파일만 설명할 줄 알아요)';
    } else {
      var named = d.files.filter(function (x) { return q.indexOf(x.p) >= 0; })[0], other = /([^\s"']+\.(?:txt|md|log|js))/i.exec(q);
      if (/고쳐|수정해|만들어|지워|바꿔/.test(q) && o.mode !== 'acceptEdits') {
        text = '파일을 바꾸려면 허락이 필요한데, `-p` 에서는 물어볼 사람이 없어서 못 했어요. 바꾸면 좋을 내용만 말씀드릴게요.'; sub.denied = true;
      } else if (named && this.fs.find(this.cwd.concat(named.p))) { sub.file = named.p; text = named.say; }
      else if (named || other) text = '`' + (named ? named.p : other[1]) + '` 파일을 이 폴더에서 못 찾았어요.';
      else text = d.about;
    }
    k.piped = null;
    if (redirect) {
      sub.garbled = this.os === 'win' && !k.utf8 && /[^\x00-\x7f]/.test(text);
      if (sub.garbled && window.TextDecoder) text = new TextDecoder('euc-kr').decode(new TextEncoder().encode(text)).replace(/\ufffd/g, '?');
      var r = this.c_echo([text], redirect, true);
      if (r && r.ok === false) return { ok: false, canon: 'claude' };
      sub.saved = redirect;
      this.line('(화면에는 아무것도 안 나와. 답이 ' + redirect + ' 파일로 들어갔어)', 'dim');
      if (sub.garbled) {
        this.line('앞부분: ' + text.slice(0, 26) + '…', 'dim');
        this.hint('한글이 깨졌어! 한글 윈도우의 기본 PowerShell이 답을 옛날 글자 방식으로 읽어서 그래. 이 한 줄을 먼저 치고 다시 저장해 봐. `[Console]::OutputEncoding=[Text.Encoding]::UTF8`');
      }
    } else this.html(CC.mdInline(text), 'cl-say');
    if (sub.broken) this.hint('윈도우 기본 PowerShell은 `|` 로 **한글**을 넘기면 `?` 로 바꿔 버려. 대신 파일 이름을 말로 알려 줘. 예) `claude -p "memo.txt 읽고 정리해줘"`');
    return { ok: true, canon: 'claude-print', sub: sub };
  };

  /* MCP 연결 연습 (card.mcpDemo): claude mcp add 로 꽂고, list 로 보고, /mcp 로 로그인하고, 쓸 때 허락하고, remove 로 뽑는다
     { known:[{ n:'notion', url, say:'한 줄 설명', auth:true, site:'notion.com', asks:[{ re, tool, write:true?, title:'허락 창 설명', say }] }] } (asks 마지막은 기본값)
     문구는 진짜 claude 2.1.334 의 출력과 맞춤 (2026-12-22 이 PC에서 확인). 허락 창과 /mcp 화면은 흉내 */
  TerminalSim.prototype.mcKnown = function (x) { return this.opts.mcpDemo.known.filter(function (k) { return k.url === x.url; })[0]; };
  TerminalSim.prototype.mcGet = function (n) { return this.mcp.list.filter(function (x) { return x.n === n; })[0]; };
  TerminalSim.prototype.mcStat = function (x) {
    var k = this.mcKnown(x);
    if (x.scope === 'project' && !x.approved) return ['⏸ Pending approval (run `claude` to approve)', '허락 전', 'wait'];
    if (x.stdio || !k) return ['✘ Failed to connect', '연결 안 됨', 'fail'];
    if (k.auth && !x.authed) return ['! Needs authentication', '로그인 필요', 'auth'];
    return ['✔ Connected', '연결됨', 'ok'];
  };
  TerminalSim.prototype.mcDesk = function () {
    var self = this;
    return '<div class="desk sk-desk"><div class="thead">🔌 멀티탭</div><ul>' + (this.mcp.list.map(function (x) {
      var s = self.mcStat(x);
      return '<li class="' + (s[2] === 'ok' ? 'sk-on' : '') + '"><span><b>' + esc(x.n) + '</b></span><span class="st">' + s[1] + '</span></li>';
    }).join('') || '<li><span>아직 꽂힌 게 없어</span></li>') + '</ul><p>주소 메모 (공식 문서에서 확인한 주소)</p><ul class="mc-memo">' +
      this.opts.mcpDemo.known.map(function (k) { return '<li><span><b>' + esc(k.n) + '</b> ' + esc(k.say) + '<br><code>' + esc(k.url) + '</code></span></li>'; }).join('') + '</ul></div>';
  };
  TerminalSim.prototype.mcFile = function (scope) {
    var root = this.fs.home.concat(this.opts.startCwd.slice(2)), win = this.os === 'win';
    return scope === 'project' ? (win ? winPath : macPath)(root.concat('.mcp.json')) : (win ? 'C:\\Users\\me\\.claude.json' : '/Users/me/.claude.json');
  };
  TerminalSim.prototype.mcSave = function () {   // project 범위는 .mcp.json 파일로 보인다
    var root = this.fs.home.concat(this.opts.startCwd.slice(2)), o = {}, n = 0;
    this.mcp.list.forEach(function (x) { if (x.scope === 'project') { n++; o[x.n] = x.stdio ? { command: x.url } : { type: 'http', url: x.url }; } });
    if (n || this.fs.find(root.concat('.mcp.json'))) this.fs.add(root, '.mcp.json', file(JSON.stringify({ mcpServers: o }, null, 2)));
  };
  TerminalSim.prototype.mcRun = function (args) {
    var m = this.mcp, self = this, sub = args[0], x, s;
    function no(h) { if (h) self.hint(h); return { ok: false, canon: 'mcp' }; }
    if (!sub || sub === 'help' || sub === '--help' || sub === '-h') {
      this.line(['claude mcp add       서버 꽂기', 'claude mcp list      꽂힌 서버와 상태 보기', 'claude mcp get 이름   하나만 자세히', 'claude mcp login 이름 로그인', 'claude mcp remove 이름 뽑기'].join('\n'));
      return { ok: true, canon: 'mcp-help' };
    }
    if (sub === 'list') {
      if (!m.list.length) { this.line('No MCP servers configured. Use `claude mcp add` to add a server.'); this.hint('아직 아무것도 안 꽂았어. `claude mcp add` 부터!'); return { ok: true, canon: 'mcp-list', sub: { n: 0, good: 0 } }; }
      this.line('Checking MCP server health…\n', 'dim');
      var good = 0;
      m.list.forEach(function (y) { var t = self.mcStat(y); if (t[2] === 'ok') good++; self.line(y.n + ': ' + y.url + (y.stdio ? ' ' : ' (HTTP)') + ' - ' + t[0], t[2] === 'ok' ? 'ok' : t[2] === 'fail' ? 'err' : 'info'); });
      m.list.forEach(function (y) { var t = self.mcStat(y)[2]; if (t === 'auth') self.hint('`' + y.n + '` 은 로그인만 하면 돼. `claude` 를 켜고 `/mcp` 를 쳐 봐.'); if (t === 'fail') self.hint(y.stdio ? '`' + y.n + '` 은 `--transport http` 를 빼먹어서 주소를 프로그램 이름으로 읽었어. `claude mcp remove ' + y.n + '` 으로 뽑고 다시 꽂아.' : '`' + y.n + '` 주소가 틀린 것 같아. 옆의 주소 메모와 비교해 봐.'); });
      return { ok: true, canon: 'mcp-list', sub: { n: m.list.length, good: good } };
    }
    if (sub === 'add') {
      var o = { scope: 'local', tr: '' }, pos = [], bad = '';
      for (var i = 1; i < args.length; i++) {
        var a = args[i];
        if (a === '--') { pos = pos.concat(args.slice(i + 1)); o.stdio = true; break; }
        if (a === '-t' || a === '--transport') o.tr = args[++i] || '';
        else if (a === '-s' || a === '--scope') o.scope = args[++i] || '';
        else if (a === '-e' || a === '--env' || a === '-H' || a === '--header') { i++; o.key = true; }
        else if (a.charAt(0) === '-') bad = bad || a;
        else pos.push(a);
      }
      if (bad) { this.err("error: unknown option '" + bad + "'"); return no(/^-[a-z]{2,}$/.test(bad) ? '긴 이름에는 `-` 를 **두 개** 붙여. 예) `-' + bad + '`' : ''); }
      if (!pos[0]) { this.err("error: missing required argument 'name'"); return no('이름과 주소가 필요해. `claude mcp add --transport http 이름 주소`'); }
      if (!pos[1]) { this.err("error: missing required argument 'commandOrUrl'"); return no(/^https?:/.test(pos[0]) ? '주소 앞에 **이름**을 하나 붙여. 내가 부르기 쉬운 이름이면 돼.' : '이름 뒤에 **주소**를 붙여. 주소는 옆의 주소 메모에 있어.'); }
      if (!/^(local|project|user)$/.test(o.scope)) return no('`--scope` 뒤에는 `local` · `project` · `user` 중 하나야.');
      if (o.tr && !/^(http|sse|stdio)$/.test(o.tr)) return no('`--transport` 뒤에는 `http` 를 적어. (내 컴퓨터에서 도는 서버는 이 옵션을 안 써)');
      if (this.mcGet(pos[0])) { this.err('MCP server ' + pos[0] + ' already exists in ' + this.mcGet(pos[0]).scope + ' config'); return no('같은 이름이 이미 꽂혀 있어. `claude mcp list` 로 봐.'); }
      var isUrl = /^https?:/.test(pos[1]), stdio = !o.tr || o.tr === 'stdio';
      if (isUrl && stdio) this.line('Warning: The command "' + pos[1] + '" looks like a URL, but is treated as a stdio server because --transport wasn\'t set.', 'err');
      if (o.key) this.hint('열쇠(API 키)를 명령에 그대로 쓰면 기록에 남아. 로그인 방식이 있으면 그걸 써.');
      x = { n: pos[0], url: pos.slice(1).join(' '), stdio: stdio, scope: o.scope };
      m.list.push(x); this.mcSave();
      this.line('Added ' + (stdio ? 'stdio' : 'HTTP') + ' MCP server ' + x.n + ' with ' + (stdio ? 'command' : 'URL') + ': ' + x.url + ' to ' + x.scope + ' config', 'ok');
      this.line('File modified: ' + this.mcFile(x.scope), 'dim');
      if (isUrl && stdio) this.hint('주소로 연결할 땐 `--transport http` 가 꼭 필요해. `claude mcp remove ' + x.n + '` 으로 뽑고 다시 꽂아.');
      else if (!stdio && !this.mcKnown(x)) this.hint('적긴 했는데 주소 메모에 없는 주소야. `claude mcp list` 로 상태를 확인해 봐.');
      return { ok: true, canon: 'mcp-add', sub: { known: !stdio && this.mcKnown(x) ? this.mcKnown(x).n : '', scope: x.scope } };
    }
    if (sub === 'get' || sub === 'remove' || sub === 'login' || sub === 'logout') {
      if (!args[1]) { this.err("error: missing required argument 'name'"); return no('뒤에 이름을 붙여. 이름은 `claude mcp list` 에 나와.'); }
      x = this.mcGet(args[1]);
      if (!x) { this.err('No MCP server named "' + args[1] + '".' + (m.list.length ? ' Configured servers: ' + m.list.map(function (y) { return y.n; }).join(', ') : '')); return no(); }
      s = this.mcStat(x);
      if (sub === 'get') {
        this.line(x.n + ':\n  Scope: ' + ({ local: 'Local config (private to you in this project)', project: 'Project config', user: 'User config' })[x.scope] + '\n  Status: ' + s[0] + '\n  Type: ' + (x.stdio ? 'stdio' : 'http') + '\n  URL: ' + x.url);
        return { ok: true, canon: 'mcp-get' };
      }
      if (sub === 'remove') {
        m.list.splice(m.list.indexOf(x), 1); this.mcSave();
        this.line('Removed MCP server "' + x.n + '" from ' + x.scope + ' config', 'ok');
        this.line('File modified: ' + this.mcFile(x.scope), 'dim');
        return { ok: true, canon: 'mcp-remove', sub: { n: x.n, left: m.list.length } };
      }
      if (sub === 'logout') { x.authed = false; this.line('(' + x.n + ' 로그인 정보를 지웠어)', 'info'); return { ok: true, canon: 'mcp-logout' }; }
      if (s[2] !== 'auth') { this.line('(' + x.n + ' 은 지금 로그인할 게 없어. 상태: ' + s[1] + ')', 'dim'); return { ok: true, canon: 'mcp-login' }; }
      x.authed = true;
      this.line('🌐 브라우저가 열렸어 → ' + this.mcKnown(x).site + ' 에서 로그인하고 허용 (연습장에선 자동으로 됐어)', 'info');
      return { ok: true, canon: 'mcp-login', sub: { n: x.n } };
    }
    this.err("error: unknown command '" + sub + "'");
    return no('연습장에선 `add` · `list` · `get` · `login` · `remove` 를 쓸 수 있어.');
  };
  TerminalSim.prototype.mcBox = function (title, desc, opts) {
    this.html('<div class="cl-ask"><b>' + esc(title) + '</b>\n<span class="dim">' + esc(desc) + '</span>\n\n' + opts.map(function (t, i) { return ' ' + (i + 1) + '. ' + esc(t); }).join('\n') + '</div>', 'cl-askwrap');
  };
  TerminalSim.prototype.mcOpen = function (args) {
    var r = this.startClaude(args), self = this;
    if (!this.claude) return r;
    var wait = this.mcp.list.filter(function (x) { return x.scope === 'project' && !x.approved; })[0];
    if (wait) {
      this.mcBox('이 폴더의 .mcp.json 에 새 MCP 서버가 있어: ' + wait.n, wait.url, ['믿을 만해. 쓸게', '안 쓸래']);
      this.claude.pending = { kind: 'mcp-approve', x: wait };
    } else if (this.mcp.list.some(function (x) { return self.mcStat(x)[2] === 'auth'; })) this.line('로그인이 필요한 MCP 서버가 있어. /mcp 를 쳐 봐', 'info');
    return r;
  };
  // Claude 안에서 하는 말: /mcp 이거나 서버가 필요한 부탁이면 처리하고, 아니면 null
  TerminalSim.prototype.mcAsk = function (line, low, first) {
    var m = this.mcp, self = this, hit = null, job = null;
    function ret(canon, ok, sub) { return { cmd: line, canon: canon, ok: ok !== false, args: [], sub: sub }; }
    if (this.claude.pending) this.claude.pending = null;
    if (first === '/mcp') {
      if (!m.list.length) { this.line('(꽂힌 서버가 없어. /exit 로 나가서 claude mcp add 로 먼저 꽂아)', 'dim'); return ret('mcp-panel', false); }
      this.mcBox('MCP 서버', '번호를 골라 봐 (진짜에선 화살표로 골라)', m.list.map(function (x) { return x.n + '   ' + self.mcStat(x)[0]; }));
      this.claude.pending = { kind: 'mcp-menu' };
      return ret('mcp-panel');
    }
    if (low.charAt(0) === '/' || low.charAt(0) === '!') return null;
    if (/^claude\s+mcp\b/.test(low)) { this.claudeSay('`claude mcp …` 는 **터미널 명령**이에요. `/exit` 로 나가서 쳐 주세요.'); return ret('claude-say', false); }
    this.opts.mcpDemo.known.some(function (k) { return k.asks.some(function (a) { if (a.re.test(line)) { hit = k; job = a; return true; } }); });
    if (!hit) return null;
    var srv = m.list.filter(function (x) { return self.mcKnown(x) === hit && !x.stdio; })[0], st = srv && this.mcStat(srv)[2];
    if (!srv) { this.claudeSay('저한테는 **' + hit.n + '** 에 닿는 길이 없어요. 내용을 복사해서 붙여 주시거나, MCP 서버를 꽂아 주세요.'); return ret('mcp-missing', false); }
    if (st !== 'ok') { this.claudeSay('`' + srv.n + '` 이 꽂혀 있긴 한데 아직 **' + this.mcStat(srv)[1] + '** 상태예요.' + (st === 'auth' ? ' `/mcp` 에서 로그인해 주세요.' : '')); return ret('mcp-missing', false); }
    if (m.always[srv.n + job.tool]) return this.mcUse(line, srv, job);
    this.mcBox(srv.n + ' - ' + job.tool + ' (MCP)', job.title, ['예', '예, 이 도구는 앞으로 안 묻기', '아니오']);
    if (job.write) this.hint('이번엔 읽기가 아니라 **바꾸는 일**이야. 진짜 노션이 바뀌니까 내용을 꼭 읽고 골라.');
    this.claude.pending = { kind: 'mcp-use', x: srv, job: job };
    return ret('mcp-ask');
  };
  TerminalSim.prototype.mcUse = function (cmd, srv, job) {
    this.html('<span class="cl-dot">●</span> <b>' + esc(srv.n + ' - ' + job.tool) + '</b> <span class="dim">(MCP)</span>', 'cl-say');
    this.claudeSay(job.say);
    return { cmd: cmd, canon: 'mcp-use', ok: true, args: [], sub: { n: this.mcKnown(srv).n, write: !!job.write } };
  };
  TerminalSim.prototype.mcChoose = function (low) {
    var p = this.claude.pending, self = this, n = /^(예|네|y|yes)$/.test(low) ? 1 : /^(아니오|아니|n|no)$/.test(low) ? 9 : parseInt(low, 10) || 0;
    function ret(canon, ok, sub) { return { cmd: low, canon: canon, ok: ok !== false, args: [], sub: sub }; }
    if (p.kind === 'mcp-menu') {
      var x = this.mcp.list[n - 1] || this.mcGet(low), st = x && this.mcStat(x)[2];
      if (!x) { this.line('(목록의 번호를 골라 줘)', 'dim'); return ret('claude-pending', false); }
      this.claude.pending = null;
      if (st === 'auth') {
        var k = this.mcKnown(x);
        this.mcBox('🌐 브라우저가 열렸어: ' + k.site, 'Claude Code가 이 계정의 내용을 읽고 쓰게 할까? 비밀번호는 이 사이트에만 쳐. Claude에게는 절대 말하지 마.', ['주소가 ' + k.site + ' 맞아. 로그인하고 허용', '취소']);
        this.claude.pending = { kind: 'mcp-login', x: x };
        return ret('mcp-panel');
      }
      this.line(x.n + '\n  상태: ' + this.mcStat(x)[0] + '\n  주소: ' + x.url + (st === 'ok' ? '\n  도구: ' + this.mcKnown(x).asks.map(function (a) { return a.tool; }).filter(function (t, i, l) { return l.indexOf(t) === i; }).join(', ') : ''));
      return ret('mcp-detail');
    }
    if (!n) { this.line('(번호를 골라 줘)', 'dim'); return ret('claude-pending', false); }
    this.claude.pending = null;
    if (p.kind === 'mcp-login') {
      if (n !== 1) { this.line('(취소했어. 아직 로그인 필요 상태야)', 'dim'); return ret('claude-deny'); }
      p.x.authed = true; this.line('✔ ' + p.x.n + ' 에 로그인했어. 이제 연결됨!', 'ok');
      return ret('mcp-login', true, { n: this.mcKnown(p.x).n });
    }
    if (p.kind === 'mcp-approve') {
      if (n !== 1) { this.line('(이 서버는 안 쓰기로 했어)', 'dim'); return ret('claude-deny'); }
      p.x.approved = true; this.line('(이제 이 폴더에서 ' + p.x.n + ' 을 쓸 수 있어)', 'info'); return ret('mcp-approve');
    }
    if (n > 2) { this.claudeSay('알겠어요, 안 할게요.'); return ret('claude-deny'); }
    if (n === 2) {
      this.mcp.always[p.x.n + p.job.tool] = true;
      if (p.job.write) this.hint('**바꾸는 일**은 매번 물어보게 두는 게 안전해. 다음부턴 1번을 추천해.');
    }
    return this.mcUse(low, p.x, p.job);
  };

  /* 서브에이전트 연습 (card.agentDemo): 직접 시키면 내 대화 책상이 차고, 맡기면 보고서만 쌓인다
     { base:기본 책상 %, self:{t,n,say} 직접 찾았을 때, find:{desc,papers,rep} Explore 에게 맡겼을 때,
       agent:{ n, p:'.claude/agents/이름.md', c:'파일 내용' }, review:{desc,papers,rep}, fix:{ p, from, to },
       team:[{desc,papers}], teamSay:'모아서 하는 말', rest:[{re,say}] (마지막은 기본값) }
     공식 문서: 새 대화창에서 시작하고 요약만 돌려준다. 기본은 뒤에서 일해서 기다리는 동안 다른 일을 할 수 있다. 책상 % 는 연습용 숫자 */
  TerminalSim.prototype.agUsed = function () {
    return Math.min(100, this.ag.talk.reduce(function (a, x) { return a + x.n; }, this.opts.agentDemo.base));
  };
  TerminalSim.prototype.agHas = function () { return !!this.fs.find(this.fs.home.concat(this.opts.startCwd.slice(2), this.opts.agentDemo.agent.p.split('/'))); };
  TerminalSim.prototype.agDesk = function () {
    var used = this.agUsed();
    return '<div class="desk sk-desk"><div class="thead">🗂️ 내 대화 책상 ' + used + '%</div>' +
      '<div class="desk-bar' + (used >= 70 ? ' full' : '') + '" role="img" aria-label="책상 사용량 ' + used + '%"><i style="width:' + used + '%"></i></div>' +
      '<ul>' + (this.ag.talk.map(function (x) { return '<li><span>' + esc(x.t) + '</span><span class="st">+' + x.n + '%</span></li>'; }).join('') || '<li class="base"><span>아직 깨끗해</span></li>') + '</ul>' +
      '<div class="thead ag-head">👷 외주 직원</div><ul>' + (this.ag.jobs.slice(-3).map(function (j) {
        return '<li class="' + (j.done ? 'sk-on' : '') + '"><span><b>' + esc(j.n) + '</b> ' + esc(j.desc) + '<br><small>자기 책상에 서류 ' + j.papers + '장</small></span><span class="st">' + (j.done ? '보고 끝' : '일하는 중') + '</span></li>';
      }).join('') || '<li class="base"><span>지금은 아무도 없어</span></li>') + '</ul></div>';
  };
  TerminalSim.prototype.agStart = function (n, o, ms) {   // ms 가 없으면 다음 부탁을 할 때까지 뒤에서 일한다
    var j = { n: n, desc: o.desc, papers: o.papers, rep: o.rep, add: o.add || 3, done: false, wait: !ms };
    this.ag.jobs.push(j);
    this.html('<span class="cl-dot">●</span> <b>' + esc(n) + '</b><span class="dim">(' + esc(o.desc) + ')</span>', 'cl-say');
    if (ms) this.agLater(j, ms);
    return j;
  };
  TerminalSim.prototype.agLater = function (j, ms) {
    var self = this, ag = this.ag;
    j.wait = false;
    setTimeout(function () { if (self.ag === ag && self.claude && ag.jobs.indexOf(j) >= 0) self.agDone(j); }, ms);
  };
  TerminalSim.prototype.agDone = function (j) {
    if (j.done) return;
    j.done = true;
    this.ag.talk.push({ t: j.n + ' 보고서', n: j.add });
    this.line('✔ ' + j.n + '(' + j.desc + ') 보고 도착', 'ok');
    if (j.rep) this.claudeSay(j.rep);
    if (j.team && j.team.every(function (x) { return x.done; })) this.claudeSay(this.opts.agentDemo.teamSay);
    this.renderTree();
  };
  TerminalSim.prototype.agBox = function (title, body, q) {
    this.html('<div class="cl-ask"><b>📄 ' + esc(title) + '</b>\n' + body + '\n\n<b>' + q + '</b>\n 1. 예\n 2. 아니오</div>', 'cl-askwrap');
  };
  TerminalSim.prototype.agRun = function (line, low, first) {
    var d = this.opts.agentDemo, ag = this.ag, self = this, name = d.agent.n;
    ag.jobs.forEach(function (j) { if (!j.done && !j.wait) self.agDone(j); });   // 아직 안 온 보고는 새 부탁 전에 먼저 받는다
    var bg = ag.jobs.filter(function (j) { return j.wait && !j.done; })[0];
    function ret(canon, ok, sub) { return { cmd: line, canon: canon, ok: ok !== false, args: [], sub: sub || {} }; }
    if (low.charAt(0) === '/') {
      this.claude.pending = null;
      if (first === '/clear') { ag.talk = []; return null; }
      if (first === '/exit') { ag.jobs = []; return null; }
      if (first === '/agents') { this.line('(예전엔 여기서 만들었는데, 지금은 안내 글만 나와. Claude에게 만들어 달라고 하거나 .claude/agents/ 폴더의 파일을 고치면 돼)', 'info'); return ret('agent-list'); }
      if (first === '/tasks') {
        var on = ag.jobs.filter(function (j) { return !j.done; });
        this.line(on.length ? on.map(function (j) { return '● ' + j.n + '  ' + j.desc + '  (일하는 중)'; }).join('\n') : '(지금 뒤에서 일하는 직원이 없어)', on.length ? 'info' : 'dim');
        return ret('agent-tasks');
      }
      return null;
    }
    if (low.charAt(0) === '!' || (this.os === 'win' ? WIN : MAC)[first]) return null;
    var r = this.agDo(line, low, name, d, ag, ret);
    if (bg && r.ok) { r.sub.meanwhile = true; this.agLater(bg, 1200); }
    return r;
  };
  TerminalSim.prototype.agDo = function (line, low, name, d, ag, ret) {
    var self = this, has = this.agHas(), named = low.indexOf(name) >= 0, sub = named || /서브\s*에이전트|sub-?\s*agent|explore|외주|직원|맡겨|맡기/i.test(line);
    if (/만들|만드|create|make/i.test(line) && (sub || /담당/.test(line))) {
      if (has) { this.claudeSay('`' + name + '` 는 이미 있어요. `' + d.agent.p + '` 파일을 고치면 바뀌어요.'); return ret('claude-say', false); }
      this.claudeSay('검토만 하는 직원이니까 **읽는 도구만** 줄게요. 이 프로젝트에서 쓰도록 `.claude/agents/` 에 저장할게요.');
      this.agBox(d.agent.p + ' (새 파일)', '<span class="dim">' + esc(d.agent.c) + '</span>', '이 파일을 만들까요?');
      this.claude.pending = { kind: 'ag-make' };
      return ret('claude-asked');
    }
    if (/동시|나눠|각각|따로따로|병렬|세\s*명|3\s*명|여러\s*명/.test(line) && (sub || /명/.test(line))) {
      this.claudeSay('서로 상관없는 일이라 세 명에게 나눠 맡길게요.');
      var team = d.team.map(function (o, i) { return self.agStart('Explore', { desc: o.desc, papers: o.papers, add: 2 }, 900 + i * 700); });
      team.forEach(function (j) { j.team = team; });
      return ret('agent-team');
    }
    if (/고쳐|고치|수정|바꿔|지워|빼\s*줘|fix/i.test(line)) {
      if (ag.fixed) { this.claudeSay('그 줄은 이미 고쳤어요.'); return ret('agent-fixed', true, { limit: true }); }
      if (sub && has) { ag.limit = true; this.claudeSay('`' + name + '` 는 **읽는 도구만** 있어서 못 고쳐요. 고치는 건 제가 할게요.'); }
      else if (!/비밀번호|로그|auth|줄|문제|그거|이거/i.test(line)) return null_(this);
      this.agBox(d.fix.p, '<span class="err">- ' + esc(d.fix.from) + '</span>\n<span class="ok">+ ' + esc(d.fix.to) + '</span>', '이렇게 고칠까요?');
      this.claude.pending = { kind: 'ag-fix' };
      return ret('claude-asked');
    }
    if (/검토|리뷰|review|점검|봐\s*(줘|달라)|살펴/i.test(line)) {
      if (named && !has) { this.claudeSay('`' + name + '` 라는 서브에이전트는 아직 없어요. 먼저 만들어 달라고 해 주세요.'); return ret('claude-say', false); }
      if (has) {
        if (!named) this.claudeSay('검토는 `' + name + '` 가 할 일이네요. 설명을 보고 맡겼어요.');
        this.agStart(name, d.review, 1800);
        this.line('(뒤에서 일하는 중. 곧 보고서가 와)', 'dim');
        return ret('agent-start', true, { n: name });
      }
    }
    if (/로그인|login/i.test(line) && /찾|어디|검색|파일|find/i.test(line)) {
      if (!sub) {
        this.claudeSay(d.self.say);
        ag.talk.push({ t: d.self.t, n: d.self.n });
        this.hint('답은 한 줄인데 **읽은 파일이 전부 내 책상에** 남았어. `/clear` 로 치우고, 이번엔 **서브에이전트에게** 맡겨 봐.');
        return ret('agent-self');
      }
      if (ag.jobs.some(function (j) { return j.wait; })) { this.claudeSay('그 일은 이미 Explore가 하고 있어요. 다른 걸 물어보셔도 돼요.'); return ret('claude-say', false); }
      this.agStart('Explore', d.find);
      this.claudeSay('Explore에게 맡겼어요. 끝나면 알려 드릴게요. 그동안 다른 일을 하셔도 돼요.');
      return ret('agent-start', true, { n: 'Explore' });
    }
    return null_(this);
    function null_(t) {
      if (sub) { t.claudeSay('무엇을 맡길까요? **할 일과 받고 싶은 결과**를 같이 말해 주세요. 예) 서브에이전트에게 로그인 관련 파일을 찾아 달라고 해줘'); return ret('claude-say', false); }
      var a = d.rest.filter(function (x) { return !x.re || x.re.test(line); })[0];
      t.claudeSay(a.say); ag.talk.push({ t: '짧은 질문과 답', n: 1 });
      return ret('claude-say');
    }
  };
  TerminalSim.prototype.agChoose = function (low) {
    var d = this.opts.agentDemo, kind = this.claude.pending.kind, n = /^(1|예|네|y|yes)$/.test(low) ? 1 : /^(2|아니오|아니|n|no)$/.test(low) ? 2 : 0;
    function ret(canon, ok, sub) { return { cmd: low, canon: canon, ok: ok !== false, args: [], sub: sub || {} }; }
    if (!n) { this.line('(1 또는 2 를 골라 줘)', 'dim'); return ret('claude-pending', false); }
    this.claude.pending = null;
    if (n === 2) { this.claudeSay('알겠어요, 그대로 둘게요.'); return ret('claude-deny'); }
    var root = this.fs.home.concat(this.opts.startCwd.slice(2)), segs, at;
    if (kind === 'ag-make') {
      segs = root.concat(d.agent.p.split('/')); at = segs.slice(0, -1);
      if (!this.fs.find(at)) this.fs.put(at, dir());
      this.fs.add(at, segs[segs.length - 1], file(d.agent.c));
      this.claudeSay('`' + d.agent.n + '` 를 만들었어요. 이제 "' + d.agent.n + '에게 검토시켜줘" 라고 하시면 돼요.');
      return ret('agent-made');
    }
    segs = root.concat(d.fix.p.split('/'));
    var f = this.fs.find(segs);
    if (f) this.fs.add(segs.slice(0, -1), segs[segs.length - 1], file(f.content.replace(d.fix.from, d.fix.to)));
    this.ag.fixed = true;
    this.claudeSay('고쳤어요. 이제 비밀번호가 기록에 남지 않아요.');
    if (!this.ag.limit) this.hint('이번엔 Claude가 직접 고쳤어. `' + d.agent.n + '에게 고쳐 달라고 해줘` 라고 하면 어떻게 될까?');
    return ret('agent-fixed', true, { limit: this.ag.limit });
  };

  /* 플러그인 연습 (card.pluginDemo): /plugin 으로 상자를 열어 보고, 설치하고, 쓰고, 끄고, 뺀다
     { market:'마켓플레이스 이름', src:'주인/저장소', list:[{ n, d:'설명', v:'버전', parts:[['명령', ['commit']], …], cmds:{ commit:{d,say} }, cost }] }
     공식 문서: 이름만 치면 내용이 먼저 보이고, 이름@마켓플레이스 로 치면 확인 없이 바로 설치(user). 출력 문구는 claude 2.1.334 로 확인 */
  TerminalSim.prototype.plInfo = function (n) { return this.opts.pluginDemo.list.filter(function (p) { return p.n === n; })[0]; };
  TerminalSim.prototype.plGet = function (n) { return this.plug.inst.filter(function (x) { return x.n === n; })[0]; };
  TerminalSim.prototype.plId = function (n) { return n + '@' + this.opts.pluginDemo.market; };
  TerminalSim.prototype.plDesk = function () {
    var self = this;
    return '<div class="desk sk-desk"><div class="thead">📦 설치한 상자</div><ul>' + (this.plug.inst.map(function (x) {
      return '<li class="' + (x.on ? 'sk-on' : 'base') + '"><span><b>' + esc(x.n) + '</b>' + self.plInfo(x.n).parts.map(function (p) { return '<br><small>' + esc(p[0]) + ' ' + p[1].length + '개: ' + esc(p[1].join(', ')) + '</small>'; }).join('') + '</span><span class="st">' + (x.on ? '켜짐' : '꺼짐') + '</span></li>';
    }).join('') || '<li class="base"><span>아직 하나도 없어</span></li>') + '</ul>' +
      this.plug.inst.filter(function (x) { return x.on; }).map(function (x) {
        var c = Object.keys(self.plInfo(x.n).cmds);
        return c.length ? '<p>새로 생긴 명령</p><ul class="mc-memo">' + c.map(function (k) { return '<li><span><code>/' + esc(x.n + ':' + k) + '</code><br>' + esc(self.plInfo(x.n).cmds[k].d) + '</span></li>'; }).join('') + '</ul>' : '';
      }).join('') + '</div>';
  };
  TerminalSim.prototype.plSave = function () {   // project 범위는 .claude/settings.json 으로 보인다
    var self = this, at = this.fs.home.concat(this.opts.startCwd.slice(2), '.claude'), o = {}, n = 0;
    this.plug.inst.forEach(function (x) { if (x.scope === 'project') { n++; o[self.plId(x.n)] = x.on; } });
    if (!n && !this.fs.find(at)) return;
    if (!this.fs.find(at)) this.fs.put(at, dir());
    this.fs.add(at, 'settings.json', file(JSON.stringify({ enabledPlugins: o }, null, 2)));
  };
  TerminalSim.prototype.plAdd = function (n, scope) {
    this.plug.inst.push({ n: n, scope: scope, on: true }); this.plSave();
  };
  // 이름@마켓플레이스 를 나눠서 { p:정보, bad:모르는 이름 }
  TerminalSim.prototype.plName = function (id) {
    var a = String(id || '').split('@'), p = this.plInfo(a[0]);
    return { p: a[1] && a[1] !== this.opts.pluginDemo.market ? null : p, n: a[0], full: a.length > 1 };
  };
  // 터미널에서: claude plugin …
  TerminalSim.prototype.plRun = function (args) {
    var d = this.opts.pluginDemo, self = this, sub = args[0], scope = 'user', pos = [], i;
    function no(h) { if (h) self.hint(h); return { ok: false, canon: 'plugin' }; }
    for (i = 1; i < args.length; i++) { if (args[i] === '--scope' || args[i] === '-s') scope = args[++i] || ''; else pos.push(args[i]); }
    if (!sub || /^(help|--help|-h)$/.test(sub)) {
      this.line(['claude plugin list            설치한 플러그인 보기', 'claude plugin details 이름    상자 안 내용물 보기', 'claude plugin install 이름    설치', 'claude plugin disable 이름    잠깐 끄기 (enable 로 다시 켜기)', 'claude plugin uninstall 이름  빼기'].join('\n'));
      return { ok: true, canon: 'plug-help' };
    }
    if (sub === 'list') {
      if (!this.plug.inst.length) { this.line('(직접 설치한 플러그인이 없어)'); this.hint('Claude를 켜고 `/plugin` 부터 열어 봐.'); return { ok: true, canon: 'plug-list', sub: { n: 0 } }; }
      this.line('Installed plugins:\n');
      this.plug.inst.forEach(function (x) { self.line('  ❯ ' + self.plId(x.n) + '\n    Version: ' + self.plInfo(x.n).v + '\n    Scope: ' + x.scope + '\n    Status: ' + (x.on ? '✔ enabled' : '✘ disabled') + '\n', x.on ? 'ok' : ''); });
      this.line('(진짜에선 처음부터 들어 있는 Built-in plugins 목록도 같이 나와)', 'dim');
      return { ok: true, canon: 'plug-list', sub: { n: this.plug.inst.length } };
    }
    if (sub === 'marketplace' || sub === 'market') {
      if (pos[0] && pos[0] !== 'list') return no('연습장에선 `claude plugin marketplace list` 만 돼. 새 가게를 더하는 일은 만든 사람을 확인하고 나서!');
      this.line('Configured marketplaces:\n\n  ❯ ' + d.market + '\n    Source: GitHub (' + d.src + ')');
      return { ok: true, canon: 'plug-market' };
    }
    if (!/^(install|i|details|disable|enable|uninstall|remove)$/.test(sub)) { this.err("error: unknown command '" + sub + "'"); return no('연습장에선 `list` · `details` · `install` · `disable` · `enable` · `uninstall` 을 쓸 수 있어.'); }
    if (!pos[0]) { this.err("error: missing required argument 'plugin'"); return no('뒤에 이름을 붙여. 이름은 `claude plugin list` 에 나와.'); }
    var t = this.plName(pos[0]), x = t.p && this.plGet(t.p.n);
    if (sub === 'install' || sub === 'i') {
      if (!t.p) { this.err('✘ Failed to install plugin "' + pos[0] + '": Plugin "' + t.n + '" not found in marketplace "' + d.market + '".'); return no('이름을 다시 봐. 목록은 Claude 안에서 `/plugin`.'); }
      if (x) { this.line('(이미 설치돼 있어)', 'dim'); return { ok: true, canon: 'plug-have' }; }
      if (!/^(user|project|local)$/.test(scope)) return no('`--scope` 뒤에는 `user` · `project` · `local` 중 하나야.');
      this.plAdd(t.p.n, scope);
      this.line('✔ Successfully installed plugin: ' + this.plId(t.p.n) + ' (scope: ' + scope + ')', 'ok');
      return { ok: true, canon: 'plug-install', sub: { n: t.p.n, scope: scope } };
    }
    if (!x) { this.err('✘ Plugin "' + t.n + '" is not installed'); return no(this.plug.inst.length ? '`claude plugin list` 로 이름을 확인해 봐.' : '설치한 플러그인이 아직 없어.'); }
    if (sub === 'details') {
      var KO = { '명령': 'Skills', '스킬': 'Skills', '서브에이전트': 'Agents', '훅': 'Hooks' }, cnt = { Skills: [], Agents: [], Hooks: [], 'MCP servers': [] };
      t.p.parts.forEach(function (p) { cnt[KO[p[0]]] = cnt[KO[p[0]]].concat(p[1]); });
      this.line(t.p.n + ' ' + t.p.v + '\n  Description: ' + t.p.d + '\n  Source: ' + this.plId(t.p.n) + '\n\nComponent inventory\n' + Object.keys(cnt).map(function (k) { return '  ' + k + ' (' + cnt[k].length + ')  ' + cnt[k].join(', '); }).join('\n') + '\n\nProjected token cost\n  Always-on:   ~' + t.p.cost + ' tok   added to every session');
      this.line('(Always-on 은 안 써도 매번 내 책상에 올라오는 양이야. 이 숫자는 연습용)', 'dim');
      return { ok: true, canon: 'plug-details', sub: { n: t.p.n } };
    }
    if (sub === 'disable' || sub === 'enable') {
      x.on = sub === 'enable'; this.plSave();
      this.line('✔ Successfully ' + sub + 'd plugin: ' + x.n + ' (scope: ' + x.scope + ')', 'ok');
      if (!x.on) this.hint('빼지 않고 **꺼 두기만** 했어. 다시 쓰려면 `claude plugin enable ' + x.n + '`.');
      return { ok: true, canon: x.on ? 'plug-on' : 'plug-off', sub: { n: x.n } };
    }
    this.plug.inst.splice(this.plug.inst.indexOf(x), 1); this.plSave();
    this.line('✔ Successfully uninstalled plugin: ' + x.n + ' (scope: ' + x.scope + ')', 'ok');
    return { ok: true, canon: 'plug-rm', sub: { n: x.n } };
  };
  TerminalSim.prototype.plBox = function (title, body, opts) {
    this.html('<div class="cl-ask"><b>' + esc(title) + '</b>\n' + body + '\n\n' + opts.map(function (t, i) { return ' ' + (i + 1) + '. ' + esc(t); }).join('\n') + '</div>', 'cl-askwrap');
  };
  TerminalSim.prototype.plShow = function (p) {   // 상자를 열어 보는 창
    var x = this.plGet(p.n);
    if (x) {
      this.line('📦 ' + p.n + ' (설치됨, ' + x.scope + ' scope, ' + (x.on ? '켜짐' : '꺼짐') + ')\n' + p.parts.map(function (a) { return '  ' + a[0] + ': ' + a[1].join(', '); }).join('\n'), 'info');
      this.hint('범위를 바꾸거나 다시 설치하려면 먼저 빼야 해. `/exit` → `claude plugin uninstall ' + p.n + '`');
      return true;
    }
    this.plBox('📦 ' + p.n, esc(p.d) + '\n\n<b>Will install</b> <span class="dim">(상자 안 내용물)</span>\n' + p.parts.map(function (a) { return '  ' + esc(a[0]) + ': ' + esc(a[1].join(', ')); }).join('\n') +
      '\n\n<span class="err">플러그인은 내 컴퓨터에서 코드를 실행할 수 있어. 믿을 수 있는 것만 설치해.</span>', ['나만, 모든 프로젝트에서 (user scope)', '이 저장소를 같이 쓰는 사람 모두 (project scope)', '나만, 이 저장소에서만 (local scope)', '설치 안 하고 닫기']);
    this.claude.pending = { kind: 'pl-scope', n: p.n };
    return true;
  };
  // Claude 안에서: /plugin … 과 플러그인이 준 명령
  TerminalSim.prototype.plAsk = function (line, low, first) {
    var d = this.opts.pluginDemo, self = this, a = line.split(/\s+/);
    function ret(canon, ok, sub) { return { cmd: line, canon: canon, ok: ok !== false, args: [], sub: sub || {} }; }
    if (/^claude\s+plugins?\b/.test(low)) { this.claudeSay('`claude plugin …` 는 **터미널 명령**이에요. `/exit` 로 나가서 쳐 주세요. 여기서는 `/plugin` 이에요.'); return ret('claude-say', false); }
    if (low.charAt(0) !== '/') return null;
    this.claude.pending = null;
    if (first === '/reload-plugins') { this.line('(플러그인을 다시 읽었어)', 'info'); return ret('plug-reload'); }
    if (first === '/plugin' || first === '/plugins') {
      var sub = (a[1] || '').toLowerCase(), t = this.plName(a[2]);
      if (sub === 'install' && a[2]) {
        if (!t.p) { this.err('Plugin "' + t.n + '" not found in any marketplace'); this.hint('이름이 맞는지 `/plugin` 목록에서 확인해 봐.'); return ret('plug-detail', false); }
        if (!t.full || this.plGet(t.p.n)) return ret('plug-detail', this.plShow(t.p), { n: t.p.n });
        this.plAdd(t.p.n, 'user');
        this.line('✔ Installed ' + t.p.n + '. Plugin is now active.', 'ok');
        this.hint('`@가게이름` 까지 다 치면 **묻지 않고 바로** 설치돼. 처음 보는 상자는 이름만 쳐서 먼저 열어 보자.');
        return ret('plug-install', true, { n: t.p.n, scope: 'user' });
      }
      if (/^(uninstall|remove|disable|enable)$/.test(sub)) { this.line('(진짜에선 설치 목록 창이 열려. 연습장에선 /exit 로 나가서 claude plugin ' + sub + ' 이름 으로 해 봐)', 'dim'); return ret('plug-panel', false); }
      this.plBox('🏪 Discover  ' + d.market, '<span class="dim">번호를 고르면 상자를 열어 봐 (진짜에선 화살표로 골라. 고르기만 해선 설치 안 돼)</span>', d.list.map(function (p) { return p.n + (self.plGet(p.n) ? ' (설치됨)' : '') + ' : ' + p.d; }));
      this.claude.pending = { kind: 'pl-list' };
      return ret('plug-panel');
    }
    var m = first.slice(1).split(':'), p = this.plInfo(m[0]), x = p && this.plGet(p.n);
    if (m.length === 2 && p) {
      if (!x || !x.on || !p.cmds[m[1]]) {
        this.err('Unknown command: ' + first);
        this.hint(!x ? '`' + p.n + '` 상자를 아직 설치 안 했어.' : !x.on ? '지금 꺼져 있어서 그래. `/exit` 로 나가서 `claude plugin enable ' + p.n + '`.' : '상자 안에 그런 명령은 없어. 옆의 목록을 봐.');
        return ret('plug-use', false);
      }
      this.claudeSay(p.cmds[m[1]].say);
      return ret('plug-use', true, { n: p.n, c: m[1] });
    }
    var own = this.plug.inst.filter(function (y) { return y.on && self.plInfo(y.n).cmds[first.slice(1)]; })[0];
    if (own) { this.err('Unknown command: ' + first); this.hint('상자에 든 명령은 앞에 **상자 이름**이 붙어. `/' + own.n + ':' + first.slice(1) + '`'); return ret('plug-use', false); }
    return null;
  };
  TerminalSim.prototype.plChoose = function (low) {
    var pd = this.claude.pending, n = parseInt(low, 10) || 0;
    function ret(canon, ok, sub) { return { cmd: low, canon: canon, ok: ok !== false, args: [], sub: sub || {} }; }
    if (pd.kind === 'pl-list') {
      var p = this.opts.pluginDemo.list[n - 1] || this.plInfo(low);
      if (!p) { this.line('(목록의 번호를 골라 줘)', 'dim'); return ret('claude-pending', false); }
      this.claude.pending = null;
      return ret('plug-detail', this.plShow(p), { n: p.n });
    }
    if (n < 1 || n > 4) { this.line('(1 · 2 · 3 · 4 중에 골라 줘)', 'dim'); return ret('claude-pending', false); }
    this.claude.pending = null;
    if (n === 4) { this.line('(설치하지 않고 닫았어)', 'dim'); return ret('claude-deny'); }
    var scope = ['user', 'project', 'local'][n - 1];
    this.plAdd(pd.n, scope);
    this.line('✔ Installed ' + pd.n + '. Plugin is now active.', 'ok');
    if (scope === 'project') this.hint('`.claude/settings.json` 에 적혔어. GitHub에 올리면 같이 쓰는 사람에게도 켜지는데, **설치는 각자 한 번씩** 해야 해.');
    if (scope === 'local') this.hint('**이 프로젝트에서만** 쓸 수 있어. 다른 프로젝트에서도 쓰려면 빼고 `user` 로 다시 설치해.');
    return ret('plug-install', true, { n: pd.n, scope: scope });
  };

  /* 에러 읽기 연습 (card.errDemo): 고장 셋(다른 폴더, 부품 없음, 이름 오타)이 있는 버디챗 서버를 켜 보며 고친다
     에러 문구는 이 PC의 node 26 · npm 이 낸 진짜 출력에서 옮겼고, node:internal 줄은 몇 개 줄였다.
     canon: er-run(sub.e = nopj | nofile | mod | ref | ok) · er-ask · er-vague · er-hide · er-fixed */
  var ER_BAD = 'console.log(mesage)', ER_GOOD = 'console.log(message)';
  TerminalSim.prototype.erOut = function (e, now) {   // 진단표에 적기
    this.er.now = now; this.er.cur = e;
    if (now && this.er.seen.indexOf(e) < 0) this.er.seen.push(e);
    return { ok: e === 'ok', canon: 'er-run', sub: { e: e } };
  };
  TerminalSim.prototype.erP = function (segs) { return this.os === 'win' ? winPath(segs) : macPath(segs); };
  TerminalSim.prototype.erNoPJ = function () {
    var p = this.erP(this.cwd.concat('package.json'));
    this.err('npm error code ENOENT\nnpm error syscall open\nnpm error path ' + p + '\nnpm error errno -' + (this.os === 'win' ? '4058' : '2') +
      "\nnpm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open '" + p.replace(/\\/g, '\\\\') + "'\nnpm error enoent This is related to npm not being able to find a file.");
    return this.erOut('nopj', { n: 'ENOENT', w: 'package.json 을 못 읽음', at: this.cwd[this.cwd.length - 1] + ' 폴더', m: '여기엔 그 파일이 없어' });
  };
  TerminalSim.prototype.erNode = function (name) {
    var segs = resolve(this.cwd, name, this.os, this.fs.home), node = this.fs.find(segs) || this.fs.find(segs.slice(0, -1).concat(segs[segs.length - 1] + '.js'));
    var load = 'node:internal/modules/cjs/loader', head = load + ':1607\n  throw err;\n  ^\n\n', tail = '\n\nNode.js ' + VERS.node;
    if (!node || node.type === 'dir') {
      this.err(head + "Error: Cannot find module '" + this.erP(segs) + "'\n    at Module._resolveFilename (" + load + ':1603:15)\n    at Module._load (' + load + ":1370:5) {\n  code: 'MODULE_NOT_FOUND',\n  requireStack: []\n}" + tail);
      return this.erOut('nofile', { n: 'MODULE_NOT_FOUND', w: '실행할 파일을 못 찾음', at: this.cwd[this.cwd.length - 1] + ' 폴더', m: '파일 이름이나 폴더가 달라' });
    }
    segs = this.fs.canon(segs);
    var txt = node.content || '', full = this.erP(segs), rel = segs.slice(-2).join('/'), has = this.fs.find(segs.slice(0, -1).concat(['node_modules', 'express']));
    if (/require\('express'\)/.test(txt) && !has) {
      this.err(head + "Error: Cannot find module 'express'\nRequire stack:\n- " + full + '\n    at Module._resolveFilename (' + load + ':1603:15)\n    at Module.require (' + load + ':1713:12)\n    at Object.<anonymous> (' + full + ":1:17) {\n  code: 'MODULE_NOT_FOUND'\n}" + tail);
      return this.erOut('mod', { n: 'Cannot find module', w: "'express' 를 못 찾음", at: rel + ' 1번째 줄', m: '부품이 아직 안 깔렸어' });
    }
    var ls = txt.split('\n'), i = ls.map(function (l) { return l.indexOf(ER_BAD) >= 0; }).indexOf(true);
    if (i >= 0) {
      var col = ls[i].indexOf('mesage'), call = ls.map(function (l) { return /^start\(\)/.test(l); }).indexOf(true);
      this.err(full + ':' + (i + 1) + '\n' + ls[i] + '\n' + new Array(col + 1).join(' ') + '^\n\nReferenceError: mesage is not defined\n    at start (' + full + ':' + (i + 1) + ':' + (col + 1) + ')\n    at Object.<anonymous> (' + full + ':' + (call + 1) + ':1)\n    at Module._compile (' + load + ':1968:14)\n    at Module.load (' + load + ':1690:32)' + tail);
      return this.erOut('ref', { n: 'ReferenceError', w: 'mesage 가 뭔지 모름', at: rel + ' ' + (i + 1) + '번째 줄', m: '그런 이름을 만든 적이 없어' });
    }
    this.line('버디챗 서버가 켜졌어 (http://localhost:3000)', 'ok');
    this.line('(진짜라면 서버가 계속 켜져 있고, 끄려면 Ctrl+C. 연습장에선 바로 끝낼게)', 'dim');
    return this.erOut('ok', null);
  };
  TerminalSim.prototype.erDesk = function () {
    var r = this.er.now, LAB = { nopj: '다른 폴더에 있었음', nofile: '파일을 못 찾음', mod: '부품이 없었음', ref: '이름 오타' }, self = this;
    function row(a, b) { return '<li class="base"><span><small>' + a + '</small><br>' + esc(b) + '</span></li>'; }
    return '<div class="desk sk-desk"><div class="thead">🩺 에러 진단표</div><ul>' +
      (r ? row('에러 이름', r.n) + row('무슨 일', r.w) + row('어디서', r.at) + row('쉽게 말하면', r.m) : '<li class="' + (this.er.seen.length ? 'sk-on' : 'base') + '"><span>' + (this.er.seen.length ? '지금은 에러 없음' : '아직 비어 있어. 서버를 켜 봐') + '</span></li>') + '</ul>' +
      (this.er.seen.length ? '<p>지금까지 만난 에러</p><ul class="mc-memo">' + this.er.seen.map(function (e) { return '<li><span>' + (r && e === self.er.cur ? '🩹 ' : '✅ ') + LAB[e] + '</span></li>'; }).join('') + '</ul>' : '') + '</div>';
  };
  TerminalSim.prototype.erFile = function () { return this.fs.find(this.fs.home.concat(this.opts.startCwd.slice(2), ['server', 'index.js'])); };
  TerminalSim.prototype.erAsk = function (line, low) {
    var f = this.erFile(), bad = f && f.content.indexOf(ER_BAD) >= 0;
    function ret(canon, ok) { return { cmd: line, canon: canon, ok: ok !== false, args: [] }; }
    if (low.charAt(0) === '/' || low.charAt(0) === '!') return null;
    if (/숨겨|숨기|안\s*보이게|무시/.test(low)) {
      this.claudeSay('숨길 수는 있지만 **고장은 그대로** 남아요. 에러 글을 보여 주시면 원인을 고칠게요.');
      return ret('er-hide');
    }
    if (/mesage|referenceerror|not defined|index\.js.*7|7\s*번?째?\s*줄/.test(low)) {
      if (!bad) { this.claudeSay('그 오타는 이미 고쳐져 있어요. `/exit` 로 나가서 다시 켜 보세요.'); return ret('er-ask'); }
      this.claudeSay('`server/index.js` 7번째 줄을 봤어요. 4번째 줄에서 만든 이름은 `message` 인데, 7번째 줄에는 `mesage` 로 **s가 하나 빠져** 있어요. 이름만 맞추면 돼요.');
      this.hkAsk('er-fix', [['✏️ server/index.js 7번째 줄', '- ' + ER_BAD + '\n+ ' + ER_GOOD]], '이렇게 고칠까요?');
      return ret('er-ask');
    }
    if (/express|cannot find module|module_not_found/.test(low)) {
      this.claudeSay('`express` 라는 부품이 안 깔려 있다는 뜻이에요. `server` 폴더에서 `npm install` 을 한 번 해 주세요.');
      return ret('er-tell');
    }
    if (/enoent|package\.json/.test(low)) {
      this.claudeSay('지금 폴더에 `package.json` 이 없다는 뜻이에요. `cd server` 로 들어가서 다시 켜 보세요.');
      return ret('er-tell');
    }
    if (/안\s*돼|안\s*되|안\s*켜|고쳐|에러|오류|망가|왜|도와|이상/.test(low)) {
      this.claudeSay('**어떤 명령**을 쳤을 때 **뭐라고** 나왔나요? 에러 글을 그대로 붙여 주시면 바로 볼게요.');
      this.line('(진짜 Claude는 직접 실행해서 찾아내기도 해. 그래도 에러 글이 있으면 더 빠르고 정확해)', 'dim');
      return ret('er-vague');
    }
    return null;
  };
  TerminalSim.prototype.erChoose = function (low) {
    function ret(canon, ok) { return { cmd: low, canon: canon, ok: ok !== false, args: [] }; }
    var yes = /^(1|예|네|y|yes)$/.test(low);
    if (!yes && !/^([23]|아니오|아니|n|no)$/.test(low)) { this.line('(지금은 허락을 기다리는 중이야. 1 이나 2 를 골라 줘)', 'dim'); return ret('claude-pending', false); }
    this.claude.pending = null;
    if (!yes) { this.claudeSay('알겠어요, 고치지 않을게요.'); return ret('claude-deny'); }
    var f = this.erFile(); f.content = f.content.replace(ER_BAD, ER_GOOD); this.fs.emit();
    this.claudeSay('고쳤어요. 이제 **다시 켜서 확인**해 보세요.');
    return ret('er-fixed');
  };

  /* 계획서 다듬기 연습 (card.planDemo): 일부러 허점을 넣은 계획서를 내고, 말로 고치면 계획서가 바뀐다
     { match:/채팅방/, steps:[{ id, t }],
       fixes:[{ id, re:/고쳐 달라는 말/, say:'대답', drop:'단계 id' | set:{ 단계id:'새 문장' } | add:{ id, t } }],
       writes:[{ p:'ios/A.swift', c:'고친 계획대로 만든 내용' (없으면 안 만듦), bad:{ fix:'fix id', c:'안 고쳤을 때 내용' } }] } */
  TerminalSim.prototype.planLeft = function () {
    var d = this.opts.planDemo, f = this.planFixed || {};
    return d ? d.fixes.filter(function (x) { return !f[x.id]; }).length : 0;
  };
  TerminalSim.prototype.demoSteps = function () {
    var d = this.opts.planDemo, f = this.planFixed, steps = d.steps.map(function (x) { return { id: x.id, t: x.t }; });
    d.fixes.forEach(function (x) {
      if (!f[x.id]) return;
      if (x.drop) steps = steps.filter(function (st) { return st.id !== x.drop; });
      if (x.set) steps.forEach(function (st) { if (x.set[st.id]) { st.t = x.set[st.id]; st.fixed = true; } });
      if (x.add) steps.push({ id: x.add.id, t: x.add.t, fixed: true });
    });
    return steps;
  };
  TerminalSim.prototype.demoShow = function () {
    this.planShown++;
    this.html('<div class="cl-ask"><b>📝 계획' + (this.planShown > 1 ? ' (고친 판)' : '') + '</b>\n' + this.demoSteps().map(function (st, i) { return ' ' + (i + 1) + '. ' + CC.mdInline(st.t) + (st.fixed ? ' <span class="g-green">(고침)</span>' : ''); }).join('\n') +
      '\n\n<b>이 계획대로 진행할까요?</b>\n 1. 예, Auto 모드로\n 2. 예, 수정은 하나씩 확인\n 3. 아니오, 계획 계속 다듬기</div>', 'cl-askwrap');
    this.line('(번호를 고르거나, 고칠 점을 바로 말해도 돼)', 'dim');
    this.claude.refine = false;
    this.claude.pending = { kind: 'plan', demo: true };
  };
  TerminalSim.prototype.demoRefine = function (line) {
    var self = this, f = this.planFixed, hit = this.opts.planDemo.fixes.filter(function (x) { return !f[x.id] && x.re.test(line); });
    this.claude.pending = null;
    if (!hit.length) {
      this.claudeSay('어느 부분을 바꿀까요? 뺄 것, 바꿀 것, 더할 것을 말해 주세요.');
      this.hint('계획서를 한 줄씩 다시 읽어 봐. 예) `로그인 화면은 빼 줘`');
      this.claude.refine = true;
      return { cmd: line, canon: 'claude-plan-no', ok: false, args: [] };
    }
    hit.forEach(function (x) { f[x.id] = true; self.claudeSay(x.say); });
    this.demoShow();
    return { cmd: line, canon: 'claude-plan', ok: true, args: [] };
  };
  TerminalSim.prototype.demoWrites = function () {
    var f = this.planFixed;
    return this.opts.planDemo.writes.map(function (w) { return { p: w.p, c: w.bad && !f[w.bad.fix] ? w.bad.c : w.c }; }).filter(function (w) { return w.c != null; });
  };
  TerminalSim.prototype.demoWrite = function (w) {
    var segs = this.cwd.concat(w.p.split('/')), parent = segs.slice(0, -1), old = this.fs.find(segs);
    if (old) { old.content = w.c; this.fs.emit(); }
    else { if (!this.fs.find(parent)) this.fs.put(parent, dir()); this.fs.add(parent, segs[segs.length - 1], file(w.c)); }
  };
  TerminalSim.prototype.demoAsk = function (queue, noPlan) {
    this.claudeSay('`' + queue[0].p + '` 파일을 ' + (this.fs.find(this.cwd.concat(queue[0].p.split('/'))) ? '고치려고' : '새로 만들려고') + ' 해요. (남은 파일 ' + queue.length + '개)');
    this.html('<div class="cl-ask"><b>허락할까요?</b>\n 1. 예\n 2. 예, 이번 세션 동안 파일 수정은 묻지 마\n 3. 아니오 (다르게 하라고 말하기)</div>', 'cl-askwrap');
    this.claude.pending = { kind: 'demo', queue: queue, noPlan: noPlan };
  };
  TerminalSim.prototype.demoFinish = function (noPlan) {
    var n = this.planLeft();
    this.claudeSay('다 만들었어요. 오른쪽 폴더 그림을 확인해 보세요.');
    if (n) this.hint((noPlan ? '계획서를 안 보고 맡겼더니 **부탁과 다른 점**이 섞여 들어갔어.' : '그런데 계획서에 **허점 ' + n + '개**가 남은 채로 만들어졌어.') + ' `/plan 채팅방 화면 만들어줘` 로 계획부터 다시 받아 봐.');
  };
  TerminalSim.prototype.claudeRequest = function (line) {
    var c = this.claude, rel = this.clTarget(), path = rel.join('/'), demo = this.opts.planDemo, self = this;
    if (demo && demo.match.test(line)) {
      if (c.mode === 'plan') {
        this.claudeSay('먼저 폴더를 둘러봤어요. **계획**을 드릴게요. (아직 파일을 안 고쳤어요)');
        this.demoShow();
        return { cmd: line, canon: 'claude-plan', ok: true, args: [] };
      }
      var ws = this.demoWrites();
      if (c.mode === 'default' && !c.editsOk) { this.demoAsk(ws, true); return { cmd: line, canon: 'claude-asked', ok: true, args: [] }; }
      ws.forEach(function (w) { self.demoWrite(w); });
      this.demoFinish(true);
      return { cmd: line, canon: 'claude-edit', ok: true, args: [] };
    }
    if (c.mode === 'plan') {
      this.claudeSay('먼저 폴더를 둘러봤어요. **계획**을 드릴게요. (아직 아무것도 안 고쳤어요)');
      this.html('<div class="cl-ask"><b>📝 계획</b>\n 1. <code>' + esc(path) + '</code> 에 로그인 처리 만들기\n 2. 앱 쪽에 로그인 화면 붙이기\n 3. 잘 되는지 테스트\n\n<b>이 계획대로 진행할까요?</b>\n 1. 예, Auto 모드로\n 2. 예, 수정은 하나씩 확인\n 3. 아니오, 계획 계속 다듬기</div>', 'cl-askwrap');
      this.line('(번호 1 · 2 · 3 중에 골라서 쳐 봐)', 'dim');
      c.pending = { kind: 'plan', rel: rel };
      return { cmd: line, canon: 'claude-plan', ok: true, args: [] };
    }
    if (c.mode === 'default' && !c.editsOk) { this.clAskEdit(rel); return { cmd: line, canon: 'claude-asked', ok: true, args: [] }; }
    var did = this.clWrite(rel);
    var why = c.mode === 'auto' ? '🛡️ 안전 검사를 통과해서 묻지 않고' : c.mode === 'acceptEdits' ? 'Accept edits 모드라 묻지 않고' : '아까 "이번 세션 동안 묻지 마"라고 해서';
    this.claudeSay(why + ' `' + path + '` 를 바로 ' + did + '. 오른쪽 폴더 그림을 봐!');
    return { cmd: line, canon: 'claude-edit', ok: true, args: [] };
  };
  TerminalSim.prototype.claudeChoose = function (low) {
    if (this.claude.pending.kind === 'resume') return this.deskPick(low);
    if (this.claude.pending.kind === 'cli-pick') return this.cliPick(low);
    if (this.mcp) return this.mcChoose(low);
    if (this.ag) return this.agChoose(low);
    if (this.plug) return this.plChoose(low);
    if (this.er) return this.erChoose(low);
    if (this.rw) return this.rwChoose(low);
    if (this.claude.pending.kind === 'sl-make') return this.slChoose(low);
    if (this.skill) return this.skChoose(low);
    if (this.hook) return this.hkChoose(low);
    if (this.claude.pending.demo && !/^([123]|예|네|y|yes|아니오|아니|n|no)$/.test(low)) return this.demoRefine(low);
    var c = this.claude, pd = c.pending, n = /^(1|예|네|y|yes)$/.test(low) ? 1 : /^2$/.test(low) ? 2 : /^(3|아니오|아니|n|no)$/.test(low) ? 3 : 0;
    if (!n) { this.line('(지금은 결재 중이야. 번호 1 · 2 · 3 중에 골라 줘)', 'dim'); return { cmd: low, canon: 'claude-pending', ok: false, args: [] }; }
    c.pending = null;
    var self = this;
    if (pd.kind === 'demo') {
      if (n === 3) { this.claudeSay('알겠어요, 여기서 멈출게요. 어떻게 하면 좋을지 알려 주세요.'); return { cmd: low, canon: 'claude-deny', ok: true, args: [] }; }
      if (n === 2) c.editsOk = true;
      (n === 2 ? pd.queue : pd.queue.slice(0, 1)).forEach(function (w) { self.demoWrite(w); self.claudeSay('`' + w.p + '` 완료.'); });
      var rest = n === 2 ? [] : pd.queue.slice(1);
      if (rest.length) this.demoAsk(rest, pd.noPlan); else this.demoFinish(pd.noPlan);
      return { cmd: low, canon: 'claude-approve', ok: true, args: [] };
    }
    if (pd.demo) {
      if (n === 3) { c.refine = true; this.claudeSay('좋아요. 무엇을 바꿀까요?'); return { cmd: low, canon: 'claude-plan-no', ok: true, args: [] }; }
      c.mode = n === 1 ? 'auto' : 'default';
      this.line(CL_MODES[c.mode].bar, 'cl-modeline');
      this.updatePrompt();
      this.claudeSay('계획 승인! 이대로 시작할게요.');
      var ws = this.demoWrites();
      if (n === 1) { ws.forEach(function (w) { self.demoWrite(w); }); this.demoFinish(); } else { c.editsOk = false; this.demoAsk(ws); }
      return { cmd: low, canon: 'claude-plan-ok', ok: true, args: [] };
    }
    var path = pd.rel.join('/');
    if (pd.kind === 'edit') {
      if (n === 3) { this.claudeSay('알겠어요, 안 만들게요. 어떻게 하면 좋을지 알려 주세요.'); return { cmd: low, canon: 'claude-deny', ok: true, args: [] }; }
      if (n === 2) c.editsOk = true;
      var did = this.clWrite(pd.rel);
      this.claudeSay('`' + path + '` 를 ' + did + '.' + (n === 2 ? ' 이번 세션 동안 파일 수정은 다시 안 물어볼게요.' : ''));
      return { cmd: low, canon: 'claude-approve', ok: true, args: [] };
    }
    if (n === 3) { this.claudeSay('좋아요, 계획을 더 다듬을게요. 바꾸고 싶은 점을 말해 주세요.'); return { cmd: low, canon: 'claude-plan-no', ok: true, args: [] }; }
    c.mode = n === 1 ? 'auto' : 'default';
    this.line(CL_MODES[c.mode].bar, 'cl-modeline');
    this.updatePrompt();
    if (n === 1) { var d1 = this.clWrite(pd.rel); this.claudeSay('계획 승인! Auto 모드로 `' + path + '` 부터 ' + d1 + '.'); }
    else this.clAskEdit(pd.rel);
    return { cmd: low, canon: 'claude-plan-ok', ok: true, args: [] };
  };
  TerminalSim.prototype.claudeCtrlC = function () {
    var inp = this.input;
    this.html('<span class="p">&gt; </span>' + esc(inp.value) + '^C', 'cmd'); inp.value = '';
    if (this.claude.ctrlc) {
      this.exitClaude();
      this.last = { cmd: '^C', canon: 'claude-exit', ok: true, args: [] };
      this.updatePrompt(); this.checkMission();
      return;
    }
    this.claude.ctrlc = true;
    this.line('(Ctrl+C를 한 번 더 누르면 Claude Code가 꺼져)', 'dim');
  };
  TerminalSim.prototype.exitClaude = function () {
    this.claude = null;
    this.line('(Claude Code를 끝냈어. 다시 터미널 명령을 칠 수 있어)', 'info');
    this.updatePrompt();
  };

  TerminalSim.prototype.focus = function () { this.input.focus({ preventScroll: true }); };
  CC.TerminalSim = TerminalSim;
})();
