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

  function tokenize(line) {
    var out = [], re = /"([^"]*)"|'([^']*)'|(\S+)/g, m;
    while ((m = re.exec(line))) out.push(m[1] != null ? m[1] : m[2] != null ? m[2] : m[3]);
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
    help: 'help', '?': 'help', claude: 'claude', whoami: 'whoami'
  };
  var MAC = {
    pwd: 'pwd', ls: 'ls', cd: 'cd', mkdir: 'mkdir', touch: 'touch', cat: 'cat',
    open: 'open', clear: 'clear', rm: 'rm', rmdir: 'rmdir', echo: 'echo',
    help: 'help', claude: 'claude', whoami: 'whoami'
  };
  // 반대 OS 명령을 쳤을 때 알려줄 힌트
  var ON_MAC_TYPED_WIN = { dir: 'ls', cls: 'clear', explorer: 'open .', 'new-item': 'touch 파일이름', ni: 'touch 파일이름', type: 'cat 파일이름', 'cd..': 'cd ..', del: 'rm', md: 'mkdir', 'get-childitem': 'ls' };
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
    this.build();
    var self = this;
    this.fs.on(function () { self.renderTree(); });
  }

  TerminalSim.prototype.build = function () {
    var o = this.opts, self = this;
    this.root.innerHTML =
      (o.hideToolbar ? '' :
        '<div class="term-toolbar"><div class="seg" role="group" aria-label="운영체제 선택">' +
        '<button type="button" data-os="win">🪟 Windows</button><button type="button" data-os="mac">🍎 Mac</button></div>' +
        (this.ownFs ? '<button type="button" class="btn sm ghost reset">↺ 폴더 처음 상태로</button>' : '') + '</div>') +
      (this.missions.length ? '<div class="mission"></div>' : '') +
      '<div class="term-wrap' + (o.hideTree ? ' no-tree' : '') + '">' +
      '<div class="terminal"><div class="term-titlebar"><span class="dots"><i></i><i></i><i></i></span><span class="ttl"></span></div>' +
      '<div class="term-body"><div class="term-out"></div><div class="term-input-row"><span class="p"></span>' +
      '<input class="term-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="명령어 입력"></div></div></div>' +
      (o.hideTree ? '' : '<div class="tree" aria-label="폴더 트리"></div>') + '</div>';

    this.term = this.root.querySelector('.terminal');
    this.out = this.root.querySelector('.term-out');
    this.body = this.root.querySelector('.term-body');
    this.input = this.root.querySelector('.term-input');
    this.promptEl = this.root.querySelector('.term-input-row .p');
    this.treeEl = this.root.querySelector('.tree');
    this.missionEl = this.root.querySelector('.mission');

    this.root.querySelectorAll('[data-os]').forEach(function (b) {
      b.addEventListener('click', function () { self.setOs(b.getAttribute('data-os')); });
    });
    var rs = this.root.querySelector('.reset');
    if (rs) rs.addEventListener('click', function () {
      self.fs = new VFS(); self.fs.on(function () { self.renderTree(); });
      self.cwd = self.fs.home.slice(); self.out.innerHTML = ''; self.welcome(); self.renderTree(); self.input.focus();
    });
    this.body.addEventListener('click', function () { if (!getSelection().toString()) self.input.focus(); });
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
    if (this.os === 'win') return 'PS ' + winPath(this.cwd) + '> ';
    // 맥 기본 프롬프트는 "지금 폴더 이름"만 보여주고, 홈이면 ~
    var base = sameSegs(this.cwd, this.fs.home) ? '~' : (this.cwd.length ? this.cwd[this.cwd.length - 1] : '/');
    return 'me@MacBook ' + base + ' % ';
  };
  TerminalSim.prototype.updatePrompt = function () { this.promptEl.textContent = this.promptText(); };

  TerminalSim.prototype.setOs = function (os) {
    if (os === this.os) return;
    this.os = os;
    if (CC.store) CC.store.set('termOs', os);
    this.applyOs();
    this.line(os === 'win' ? '— 🪟 윈도우(PowerShell) 모드로 바꿨어 —' : '— 🍎 맥(zsh) 모드로 바꿨어. 맥 명령어로 쳐봐! —', 'info');
    this.renderTree(); this.renderMission();
    this.input.focus();
  };

  TerminalSim.prototype.welcome = function () {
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
    if (e.key === 'Enter') { e.preventDefault(); var v = inp.value; inp.value = ''; this.run(v); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (this.hIdx > 0) { this.hIdx--; inp.value = this.history[this.hIdx] || ''; } }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (this.hIdx < this.history.length) { this.hIdx++; inp.value = this.history[this.hIdx] || ''; } }
    else if (e.key === 'Tab') { e.preventDefault(); this.complete(); }
    else if (e.key === 'c' && e.ctrlKey && inp.selectionStart === inp.selectionEnd) {
      // 선택한 글자가 없을 때만 Ctrl+C = 입력 취소 (선택했으면 평소처럼 복사)
      e.preventDefault(); this.html('<span class="p">' + esc(this.promptText()) + '</span>' + esc(inp.value) + '^C', 'cmd'); inp.value = '';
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
    if (hits.length === 1) this.input.value = before + dirPart + hits[0];
    else if (hits.length > 1) this.line(hits.join('   '), 'dim');
  };

  /* 실행 */
  TerminalSim.prototype.run = function (raw) {
    this.html('<span class="p">' + esc(this.promptText()) + '</span>' + esc(raw), 'cmd');
    var line = raw.trim();
    if (!line) return;
    this.history.push(line); this.hIdx = this.history.length;

    var toks = tokenize(line), redirect = null, gt = toks.indexOf('>');
    if (gt >= 0) { redirect = toks[gt + 1]; toks = toks.slice(0, gt); }
    var name = toks[0], args = toks.slice(1), win = this.os === 'win';
    var key = win ? name.toLowerCase() : name;
    if (win && key === 'cd..') { key = 'cd'; args = ['..']; }
    if (win && key === 'cd\\') { key = 'cd'; args = ['\\']; }

    var canon = (win ? WIN : MAC)[key], res;
    if (!canon) res = this.unknown(name);
    else res = this['c_' + canon](args, redirect, name);
    res = res || { ok: true };
    this.last = { cmd: name, canon: res.canon || canon, ok: res.ok !== false, args: args };

    this.updatePrompt();
    this.renderTree();
    if (this.opts.onRun) this.opts.onRun(this, this.last);
    this.checkMission();
  };

  TerminalSim.prototype.unknown = function (name) {
    var win = this.os === 'win', low = name.toLowerCase();
    if (win) this.err(name + " : '" + name + "' 용어가 cmdlet, 함수, 스크립트 파일 또는 실행할 수 있는 프로그램 이름으로 인식되지 않습니다.");
    else this.err('zsh: command not found: ' + name);
    if (!win && MAC[low]) this.hint('맥은 **대소문자를 구분**해. 소문자로 `' + low + '` 라고 쳐봐.');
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
    var target = this.splitFlags(args).rest[0];
    if (!target) { if (this.os === 'mac') this.cwd = this.fs.home.slice(); return; }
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
    var made = [], ok = true;
    a.rest.forEach(function (n) {
      var r = self.mkOne(n, self.os === 'win' || a.flags.indexOf('-p') >= 0);
      if (r.ok) made.push(r); else ok = false;
    });
    if (this.os === 'win' && made.length) {
      var byParent = {};
      made.forEach(function (r) { var k = r.parent.join('/'); (byParent[k] = byParent[k] || { segs: r.parent, rows: [] }).rows.push({ name: r.base, dir: true }); });
      Object.keys(byParent).forEach(function (k) { self.psTable(byParent[k].segs, byParent[k].rows); });
    }
    if (a.rest.length > 1 && made.length > 1) {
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

  TerminalSim.prototype.c_echo = function (args, redirect) {
    var text = args.join(' ');
    if (redirect) {
      var segs = resolve(this.cwd, redirect, this.os, this.fs.home), parent = segs.slice(0, -1), base = segs[segs.length - 1];
      var p = this.fs.find(parent);
      if (!p || p.type !== 'dir') { this.err('폴더가 없어서 파일을 못 만들었어: ' + redirect); return { ok: false }; }
      var k = this.fs.keyOf(p, base);
      if (k != null && p.children[k].type === 'file') { p.children[k].content = text; this.fs.emit(); }
      else this.fs.add(parent, base, file(text));
      return;
    }
    this.line(text);
  };

  TerminalSim.prototype.c_whoami = function () { this.line(this.os === 'win' ? 'my-pc\\me' : 'me'); };
  TerminalSim.prototype.c_claude = function () {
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
    this.line((win ? '🪟 PowerShell' : '🍎 맥 zsh') + ' 명령어 (시뮬레이터 도움말)', 'info');
    this.line(rows.map(function (r) { return '  ' + (r[0] + '                    ').slice(0, 18) + r[1]; }).join('\n'));
    this.line('⌨️  ↑ 키 = 이전 명령 다시 · Tab = 이름 자동완성', 'dim');
  };

  /* ---------------- 폴더 트리 ---------------- */
  TerminalSim.prototype.renderTree = function () {
    if (!this.treeEl) return;
    var self = this, win = this.os === 'win';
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
        if (ks.length) h += '<ul>' + ks.map(function (k) { return walk(node.children[k], segs.concat(k), k); }).join('') + '</ul>';
      }
      return h + '</li>';
    }
    this.treeEl.innerHTML = '<div class="thead">📂 폴더 그림 (실시간)</div><ul>' + walk(this.fs.root, [], win ? 'C:\\' : '/ (맨 꼭대기)') + '</ul>';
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
      this.missionEl.innerHTML = '<div class="mhead"><div><div class="mlabel">미션 완료</div><div class="mgoal">🎉 ' + all + '개 전부 성공! 윈도우↔맥을 바꿔서 한 번 더 쳐봐도 좋아.</div></div>' + chips + '</div>';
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
    var s = { fs: this.fs, cwd: this.cwd, last: this.last, os: this.os, cwdIs: function (segs) { var c = self.fs.canon(segs); return !!c && sameSegs(c, self.cwd); } };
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

  TerminalSim.prototype.focus = function () { this.input.focus({ preventScroll: true }); };
  CC.TerminalSim = TerminalSim;
})();
