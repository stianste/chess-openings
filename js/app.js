/* Opening Lab – explore openings and drill a repertoire. */
(function () {
  'use strict';

  const DB = window.OPENINGS_DB;
  const COURSES = window.COURSES;
  const COURSE_SECTIONS = [
    { level: 'basics', heading: 'Basics – start here' },
    { level: 'traps', heading: 'Traps – punish the cheap tricks' },
    { level: 'advanced', heading: 'Advanced – go deeper once the basics are learned' },
  ];
  const $ = (id) => document.getElementById(id);
  const esc = Notation.escapeHtml;

  /* ------------------------------------------------------------------ *
   * Helpers
   * ------------------------------------------------------------------ */
  const keyOf = (fen) => fen.split(' ').slice(0, 3).join(' ');

  function splitName(name) {
    const i = name.indexOf(':');
    return i < 0 ? { family: name, variation: '' } : { family: name.slice(0, i), variation: name.slice(i + 1).trim() };
  }

  function lookup(fen) {
    const idx = DB.positions[keyOf(fen)];
    if (idx === undefined) return null;
    return idx >= 0 ? { named: true, entry: DB.names[idx] } : { named: false, entry: DB.names[-idx - 1] };
  }

  // Replays SAN moves and works out the opening.
  function detect(sans) {
    const c = new Chess();
    let last = null, lastPly = 0, leftAt = -1;
    const plyInBook = [];
    sans.forEach((san, i) => {
      c.move(san);
      const hit = lookup(c.fen());
      plyInBook.push(!!hit);
      if (!hit && leftAt < 0) leftAt = i;
      if (hit && hit.named) { last = hit.entry; lastPly = i + 1; }
    });
    const inBook = sans.length === 0 || plyInBook[plyInBook.length - 1];
    return { entry: last, ply: lastPly, inBook, leftAt, plyInBook };
  }

  function moveLabel(ply, san) { // ply is 0-based index
    const n = Math.floor(ply / 2) + 1;
    return ply % 2 === 0 ? `${n}.${san}` : `${n}…${san}`;
  }

  function fmtNum(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e4 ? 0 : 1) + 'k';
    return String(n);
  }

  const store = {
    get(k, d) { try { const v = localStorage.getItem('openinglab.' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('openinglab.' + k, JSON.stringify(v)); } catch { /* ignore */ } },
  };

  // Map of repertoire positions -> course/line, used for "in your repertoire" hints.
  const repertoireIndex = {};
  COURSES.forEach((course) => {
    course.lines.forEach((line) => {
      line.moves = Notation.parseLine(line.pgn);
      const c = new Chess();
      line.moves.forEach((m) => {
        if (!c.move(m.san)) console.error('Illegal move in course', course.id, line.name, m.san);
        const k = keyOf(c.fen());
        (repertoireIndex[k] = repertoireIndex[k] || []).some((r) => r.course === course) ||
          repertoireIndex[k].push({ course, line });
      });
    });
  });

  /* ------------------------------------------------------------------ *
   * Board + shared opening card
   * ------------------------------------------------------------------ */
  let mode = 'explore';

  // Blue marks arrows the user asked for: the 💡 hint and the Lichess explorer's previews.
  const HINT_ARROW_COLOR = '#1b5fa8';

  const board = new Board($('board'), {
    onMove: (from, to) => (mode === 'explore' ? explore.userMove(from, to) : learn.userMove(from, to)),
    movable: () => (mode === 'explore' ? 'any' : learn.movable()),
  });
  // 'any' -> let Board fall back to side to move
  const _canPick = board.canPick.bind(board);
  board.canPick = function (sq) {
    const who = this.opts.movable();
    const p = this.chess && this.chess.get(sq);
    if (who === 'any') return p && p.color === this.chess.turn();
    return _canPick(sq);
  };

  function makeMove(chess, from, to) {
    const piece = chess.get(from);
    const promo = piece && piece.type === 'p' && (to[1] === '8' || to[1] === '1') ? 'q' : undefined;
    return chess.move({ from, to, promotion: promo });
  }

  function renderOpeningCard(sans) {
    const d = detect(sans);
    const eco = $('op-eco'), status = $('op-status'), fam = $('op-family'), vari = $('op-variation');
    if (!sans.length) {
      eco.textContent = '—';
      status.textContent = 'Starting position';
      status.className = 'status';
      fam.textContent = mode === 'learn' && !learn.session ? 'Pick a course and a line' : 'Play a move to begin';
      vari.textContent = '';
    } else if (!d.entry) {
      eco.textContent = '—';
      status.textContent = d.inBook ? 'In book' : 'Unknown opening';
      status.className = 'status ' + (d.inBook ? 'book' : 'out');
      fam.textContent = d.inBook ? 'Known move order' : 'Off the beaten track';
      vari.textContent = '';
    } else {
      const { family, variation } = splitName(d.entry[1]);
      eco.textContent = d.entry[0];
      fam.textContent = family;
      vari.textContent = variation;
      if (d.inBook) {
        status.textContent = 'In book';
        status.className = 'status book';
      } else if (mode === 'learn') {
        status.textContent = 'Course line';
        status.className = 'status book';
      } else {
        status.textContent = `Past the named openings since ${moveLabel(d.leftAt, sans[d.leftAt])}`;
        status.className = 'status out';
      }
    }
    // Repertoire hint
    const c = new Chess();
    sans.forEach((s) => c.move(s));
    const rep = sans.length ? repertoireIndex[keyOf(c.fen())] : null;
    const hint = $('op-repertoire');
    if (rep && mode === 'explore') {
      hint.hidden = false;
      hint.innerHTML = '📘 In your course: ' + rep.map((r) => `<b>${esc(r.course.name)}</b> – ${Notation.proseHtml(r.line.name)}`).join('<br>');
    } else {
      hint.hidden = true;
    }
    return d;
  }

  /* ------------------------------------------------------------------ *
   * EXPLORE mode
   * ------------------------------------------------------------------ */
  const explore = {
    moves: [],   // SAN list
    cursor: 0,   // number of moves currently applied
    chess: new Chess(),

    position() {
      const c = new Chess();
      let last = null;
      for (let i = 0; i < this.cursor; i++) last = c.move(this.moves[i]);
      this.chess = c;
      return last;
    },

    render() {
      const last = this.position();
      board.set(this.chess, last);
      board.arrows([]);
      board.circles([]);
      const applied = this.moves.slice(0, this.cursor);
      const d = renderOpeningCard(applied);
      this.renderMoves(detect(this.moves));
      this.renderContinuations();
      lichess.update(this.chess.fen());
      updateNavButtons();
      store.set('explore', { moves: this.moves, cursor: this.cursor });
      return d;
    },

    renderMoves(d) {
      const el = $('ex-moves');
      if (!this.moves.length) { el.innerHTML = '<span class="muted">No moves yet – drag a piece or pick a continuation.</span>'; return; }
      let html = '';
      this.moves.forEach((san, i) => {
        if (i % 2 === 0) html += `<span class="num">${i / 2 + 1}.</span>`;
        const cls = ['mv'];
        if (i + 1 === this.cursor) cls.push('current');
        if (!d.plyInBook[i]) cls.push('outbook');
        html += `<span class="${cls.join(' ')}" data-ply="${i + 1}">${Notation.plyMoveHtml(i, san, false)}</span>`;
      });
      el.innerHTML = html;
      const cur = el.querySelector('.current');
      if (cur) cur.scrollIntoView({ block: 'nearest' });
    },

    renderContinuations() {
      const el = $('ex-continuations');
      const c = this.chess;
      const rows = [];
      c.moves({ verbose: true }).forEach((m) => {
        c.move(m);
        const hit = lookup(c.fen());
        c.undo();
        if (hit) rows.push({ m, hit });
      });
      rows.sort((a, b) => (b.hit.named - a.hit.named) || a.hit.entry[1].localeCompare(b.hit.entry[1]));
      if (!rows.length) {
        el.innerHTML = '<div class="muted">No known continuations from here – you are beyond the opening database.</div>';
        return;
      }
      el.innerHTML = rows.map(({ m, hit }) => `
        <div class="cont" data-from="${m.from}" data-to="${m.to}" data-san="${esc(m.san)}">
          <span class="san">${Notation.plyMoveHtml(this.cursor, m.san, true)}</span>
          <span class="nm ${hit.named ? '' : 'leads'}">${hit.named ? '' : 'leads to '}${esc(hit.entry[1])}</span>
        </div>`).join('');
    },

    play(san) {
      if (this.cursor < this.moves.length && this.moves[this.cursor] === san) {
        this.cursor++;
      } else {
        this.moves = this.moves.slice(0, this.cursor).concat(san);
        this.cursor = this.moves.length;
      }
      this.render();
    },

    userMove(from, to) {
      const c = new Chess(this.chess.fen());
      const m = makeMove(c, from, to);
      if (!m) return false;
      this.play(m.san);
      return true;
    },

    load(sans) { this.moves = sans.slice(); this.cursor = sans.length; this.render(); },
    go(ply) { this.cursor = Math.max(0, Math.min(this.moves.length, ply)); this.render(); },
  };

  $('ex-moves').addEventListener('click', (e) => {
    const mv = e.target.closest('.mv');
    if (mv) explore.go(+mv.dataset.ply);
  });
  const contEl = $('ex-continuations');
  contEl.addEventListener('click', (e) => {
    const row = e.target.closest('.cont');
    if (row) explore.play(row.dataset.san);
  });
  contEl.addEventListener('mouseover', (e) => {
    const row = e.target.closest('.cont');
    if (row) board.arrows([{ from: row.dataset.from, to: row.dataset.to }]);
  });
  contEl.addEventListener('mouseleave', () => board.arrows([]));
  $('btn-reset').addEventListener('click', () => explore.load([]));

  /* ---------- opening search ---------- */
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const searchIndex = DB.names.map((n, i) => ({ i, text: norm(n[0] + ' ' + n[1]) }));
  $('search').addEventListener('input', (e) => {
    const terms = norm(e.target.value).split(/\s+/).filter(Boolean);
    const el = $('search-results');
    if (!terms.length) { el.innerHTML = ''; return; }
    const hits = searchIndex.filter((s) => terms.every((t) => s.text.includes(t)))
      .sort((a, b) => DB.names[a.i][2].length - DB.names[b.i][2].length)
      .slice(0, 40);
    el.innerHTML = hits.length ? hits.map(({ i }) => {
      const [eco, name, moves] = DB.names[i];
      const pretty = moves.split(' ').map((s, k) => (k % 2 === 0 ? `${k / 2 + 1}.${s}` : s)).join(' ');
      return `<div class="sr" data-i="${i}"><span class="e">${eco}</span><span>${esc(name)}<span class="m">${esc(pretty)}</span></span></div>`;
    }).join('') : '<div class="muted">No matches.</div>';
  });
  $('search-results').addEventListener('click', (e) => {
    const row = e.target.closest('.sr');
    if (!row) return;
    setMode('explore');
    explore.load(DB.names[+row.dataset.i][2].split(' '));
  });

  /* ------------------------------------------------------------------ *
   * Lichess opening explorer (optional, online)
   * ------------------------------------------------------------------ */
  const lichess = {
    cfg: store.get('lichess', { enabled: false, source: 'lichess', token: '' }),
    cache: new Map(),
    timer: null,
    ctrl: null,
    fen: null,

    init() {
      $('lx-enabled').checked = this.cfg.enabled;
      $('lx-source').value = this.cfg.source;
      $('lx-token').value = this.cfg.token;
      $('lx-body').hidden = !this.cfg.enabled;
      const save = () => {
        this.cfg = { enabled: $('lx-enabled').checked, source: $('lx-source').value, token: $('lx-token').value.trim() };
        store.set('lichess', this.cfg);
        $('lx-body').hidden = !this.cfg.enabled;
        this.cache.clear();
        if (this.fen) this.update(this.fen);
      };
      $('lx-enabled').addEventListener('change', save);
      $('lx-source').addEventListener('change', save);
      $('lx-token').addEventListener('change', save);
      $('lx-result').addEventListener('click', (e) => {
        const row = e.target.closest('.lx-row');
        if (row) explore.play(row.dataset.san);
      });
      $('lx-result').addEventListener('mouseover', (e) => {
        const row = e.target.closest('.lx-row');
        if (row) board.arrows([{ from: row.dataset.uci.slice(0, 2), to: row.dataset.uci.slice(2, 4), color: HINT_ARROW_COLOR }]);
      });
      $('lx-result').addEventListener('mouseleave', () => board.arrows([]));
    },

    url(fen) {
      const base = this.cfg.source === 'masters'
        ? 'https://explorer.lichess.ovh/masters?moves=12&fen='
        : 'https://explorer.lichess.ovh/lichess?variant=standard&speeds=blitz,rapid,classical&ratings=1600,1800,2000,2200,2500&moves=12&fen=';
      return base + encodeURIComponent(fen);
    },

    update(fen) {
      this.fen = fen;
      if (!this.cfg.enabled) return;
      clearTimeout(this.timer);
      const url = this.url(fen);
      if (this.cache.has(url)) { this.show(this.cache.get(url)); return; }
      $('lx-result').innerHTML = '<div class="lx-msg">Loading…</div>';
      this.timer = setTimeout(() => this.fetch(url), 250);
    },

    async fetch(url) {
      if (this.ctrl) this.ctrl.abort();
      this.ctrl = new AbortController();
      const headers = this.cfg.token ? { Authorization: 'Bearer ' + this.cfg.token } : {};
      try {
        const res = await fetch(url, { headers, signal: this.ctrl.signal });
        if (res.status === 401 || res.status === 403) throw new Error('auth');
        if (res.status === 429) throw new Error('Rate limited by Lichess – wait a minute and try again.');
        if (!res.ok) throw new Error('Lichess returned HTTP ' + res.status);
        const data = await res.json();
        this.cache.set(url, data);
        if (url === this.url(this.fen)) this.show(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        const msg = err.message === 'auth'
          ? 'Lichess wants an API token. Create one (no scopes needed) at <a href="https://lichess.org/account/oauth/token" target="_blank" rel="noopener">lichess.org/account/oauth/token</a> and paste it above.'
          : err.message === 'Failed to fetch'
            ? 'Could not reach explorer.lichess.ovh (offline, blocked, or token required). Try adding an API token from <a href="https://lichess.org/account/oauth/token" target="_blank" rel="noopener">lichess.org</a>.'
            : esc(err.message);
        $('lx-result').innerHTML = `<div class="lx-msg err">${msg}</div>`;
      }
    },

    show(data) {
      const total = data.white + data.draws + data.black;
      if (!data.moves || !data.moves.length) {
        $('lx-result').innerHTML = '<div class="lx-msg">No games in this position.</div>';
        return;
      }
      const pct = (x, t) => (t ? Math.round((x / t) * 100) : 0);
      const head = `<div class="lx-msg">${fmtNum(total)} games${data.opening ? ' · ' + esc(data.opening.eco + ' ' + data.opening.name) : ''}</div>`;
      $('lx-result').innerHTML = head + data.moves.map((m) => {
        const t = m.white + m.draws + m.black;
        const w = pct(m.white, t), d = pct(m.draws, t), b = 100 - w - d;
        return `<div class="lx-row" data-san="${esc(m.san)}" data-uci="${esc(m.uci)}">
          <span class="san">${esc(m.san)}</span>
          <span class="games">${fmtNum(t)}</span>
          <div class="wdl"><span class="w" style="width:${w}%">${w > 12 ? w + '%' : ''}</span><span class="d" style="width:${d}%">${d > 12 ? d + '%' : ''}</span><span class="b" style="width:${b}%">${b > 12 ? b + '%' : ''}</span></div>
        </div>`;
      }).join('');
    },
  };

  /* ------------------------------------------------------------------ *
   * LEARN mode
   * ------------------------------------------------------------------ */
  const REPLY_DELAY_MS = 450;
  const ANNOTATED_REPLY_DELAY_MS = 1500;

  let moveAnnotationsOn = store.get('arrows', true);

  const hasDrawings = ({ arrows, circles }) => arrows.length > 0 || circles.length > 0;

  function moveSquares(moves, ply) {
    const chess = new Chess();
    moves.slice(0, ply).forEach((move) => chess.move(move.san));
    const { from, to } = chess.move(moves[ply].san);
    return { from, to };
  }

  function coachEntryHtml({ ply, san, comment, mark = '' }, mask) {
    const move = san ? Notation.plyMoveHtml(ply, san, true) : '';
    const who = [mark, move].filter(Boolean).join(' ');
    return `<span class="who">${who}</span> ${Notation.proseHtml(comment, { mask })}`;
  }

  const coachEntriesHtml = (entries, mask) => entries.map((entry) => coachEntryHtml(entry, mask)).join('<br>');

  const progress = store.get('progress', {});
  function lineStats(course, i) {
    return (progress[course.id] && progress[course.id][i]) || { attempts: 0, clean: 0, streak: 0 };
  }
  function recordResult(course, i, clean) {
    progress[course.id] = progress[course.id] || {};
    const s = lineStats(course, i);
    s.attempts++;
    if (clean) { s.clean++; s.streak = (s.streak || 0) + 1; } else s.streak = 0;
    progress[course.id][i] = s;
    store.set('progress', progress);
  }
  const isLearned = (course, i) => lineStats(course, i).streak >= 2;

  const learnedTickHtml = (course, lineIdx) => (isLearned(course, lineIdx) ? '<span class="tick">✓</span> ' : '');

  function cleanRunsText(course, lineIdx) {
    const stats = lineStats(course, lineIdx);
    return stats.attempts ? `${stats.clean}/${stats.attempts} clean` : '';
  }

  const lineActionsHtml = (lineIdx) => `<div class="actions">
    <button class="small" data-act="study" data-i="${lineIdx}">Study</button>
    <button class="small" data-act="practice" data-i="${lineIdx}">Practice</button>
  </div>`;

  const keyIdeaHtml = (keyIdea) => `<div class="key-idea"><b>Key idea:</b> ${Notation.proseHtml(keyIdea)}</div>`;

  function mapLineRowHtml(course, { line, lineIdx }) {
    const cleanRuns = cleanRunsText(course, lineIdx);
    return `<div class="line-row map-line">
      <div><div class="ln">${learnedTickHtml(course, lineIdx)}${Notation.proseHtml(line.name)}</div>
      ${cleanRuns ? `<div class="lm">${cleanRuns}</div>` : ''}</div>
      ${lineActionsHtml(lineIdx)}
      ${keyIdeaHtml(line.keyIdea)}
      <div class="contrast">${Notation.proseHtml(line.contrast)}</div>
    </div>`;
  }

  // Lines keep their index in course.lines: progress and the Study/Practice buttons use it.
  function linesOfFamily(course, family) {
    return course.lines
      .map((line, lineIdx) => ({ line, lineIdx }))
      .filter(({ line }) => line.family === family.id);
  }

  function familyHtml(course, family, familyIdx) {
    const { text } = Notation.parseAnnotations(family.text);
    const lineRows = linesOfFamily(course, family).map((entry) => mapLineRowHtml(course, entry)).join('');
    return `<div class="family">
      <div class="family-head">
        <div class="mini-board" data-family-board="${familyIdx}"></div>
        <div>
          <h3 class="family-name">${Notation.proseHtml(family.name)}</h3>
          <div class="family-text">${Notation.proseHtml(text)}</div>
        </div>
      </div>
      ${lineRows}
    </div>`;
  }

  function courseMapCardHtml(course) {
    const families = course.map.families.map((family, familyIdx) => familyHtml(course, family, familyIdx)).join('');
    return `<div class="card">
      <div class="card-head"><h2>How the lines differ</h2></div>
      <div class="map-question">${Notation.proseHtml(course.map.question)}</div>
      ${families}
    </div>`;
  }

  function fenAfter(pgn) {
    const chess = new Chess();
    Notation.parseLine(pgn).forEach((move) => chess.move(move.san));
    return chess.fen();
  }

  function drawFamilyBoards(course) {
    course.map.families.forEach((family, familyIdx) => {
      const { arrows, circles } = Notation.parseAnnotations(family.text);
      const el = document.querySelector(`[data-family-board="${familyIdx}"]`);
      Board.mini(el, { fen: fenAfter(family.moves), orientation: course.side, arrows, circles });
    });
  }

  const studyIntroHtml = (line) => Notation.proseHtml(line.contrast);

  // The line's contrast before the first move, then the comment of the move just played.
  function stepCommentHtml(line, ply) {
    if (ply === 0) return studyIntroHtml(line);

    const move = line.moves[ply - 1];
    return coachEntryHtml({ ply: ply - 1, san: move.san, comment: move.comment });
  }

  // On phones the course list and course pages hide the idle board, so a new session brings it back into view.
  const NARROW_VIEWPORT = window.matchMedia('(max-width: 900px)');

  function syncLearnOverviewLayout() {
    document.body.classList.toggle('learn-overview', mode === 'learn' && learn.view !== 'session');
  }

  function scrollBoardIntoViewOnNarrowViewport() {
    if (!NARROW_VIEWPORT.matches) return;
    document.querySelector('.board-col').scrollIntoView({ block: 'start' });
  }

  // Completion card shown on top of the board when a practice line ends.
  const overlay = {
    el: (() => { const d = document.createElement('div'); d.className = 'board-overlay'; d.hidden = true; $('board').appendChild(d); return d; })(),
    visible() { return !this.el.hidden; },
    hide() { this.el.hidden = true; },
    showResult(lr, clean, st) {
      const c = lr.course, s = lr.session;
      const learnedCount = c.lines.filter((_, i) => isLearned(c, i)).length;
      const allLearned = learnedCount === c.lines.length;
      const status = isLearned(c, s.lineIdx)
        ? 'Line learned ✓'
        : `Clean streak ${st.streak}/2${clean ? '' : ` · ${s.mistakes} mistake${s.mistakes > 1 ? 's' : ''}/hints`}`;
      const next = s.drill ? 'a random line (weaker lines come up more often)' : `<b>${Notation.proseHtml(c.lines[lr.nextLineIdx()].name)}</b>`;
      this.el.innerHTML = `
        <div class="ov-card" role="dialog" aria-label="Line complete">
          <div class="ov-title">${clean ? '🎉 Perfect!' : '✔ Line complete'}</div>
          <div class="ov-line">${Notation.proseHtml(lr.line().name)}</div>
          <div class="ov-remember">Remember: ${Notation.proseHtml(lr.line().keyIdea)}</div>
          <div class="ov-stat">${status}</div>
          <div class="ov-stat">${learnedCount}/${c.lines.length} lines learned${s.tally.lines > 1 ? ` · this session: ${s.tally.lines} lines, ${s.tally.perfect} perfect` : ''}</div>
          ${allLearned ? '<div class="ov-stat"><b>Every line in this course is learned – keep drilling to stay sharp!</b></div>' : ''}
          <div class="ov-next">Up next: ${next}</div>
          <div class="ov-actions">
            <button class="primary" data-ov="next">Next line ▶ <span class="kbd">Enter</span></button>
            <button data-ov="retry">Retry</button>
            <button data-ov="review">Review</button>
          </div>
        </div>`;
      this.el.hidden = false;
      const btn = this.el.querySelector('[data-ov=next]');
      if (btn) btn.focus({ preventScroll: true });
    },
  };
  overlay.el.addEventListener('pointerdown', (e) => e.stopPropagation());
  overlay.el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ov]');
    if (!b) return;
    const s = learn.session;
    if (b.dataset.ov === 'next') learn.goNext();
    if (b.dataset.ov === 'retry') learn.start('practice', s.lineIdx, s.drill);
    if (b.dataset.ov === 'review') overlay.hide();
  });

  const learn = {
    view: 'courses',   // 'courses' | 'course' | 'session'
    course: null,
    session: null,     // { type: 'study'|'practice', lineIdx, drill, ply, mistakes, hintLevel, chess, locked, showingWrongMove, done, coach, tally }

    movable() {
      const s = this.session;
      if (!s || s.type !== 'practice' || s.locked || s.done) return null;
      return this.course.side[0];
    },

    show(view) {
      this.view = view;
      syncLearnOverviewLayout();
      $('learn-courses').hidden = view !== 'courses';
      $('learn-course').hidden = view !== 'course';
      $('learn-session').hidden = view !== 'session';
      if (view === 'courses') this.renderCourses();
      if (view === 'course') this.renderCourse();
      if (view !== 'session') {
        overlay.hide();
        this.endSession();
        board.set(new Chess(), null);
        board.arrows([]);
        board.circles([]);
        board.setOrientation(this.course && view === 'course' ? this.course.side : 'white');
        renderOpeningCard([]);
      }
      updateNavButtons();
    },

    renderCourses() {
      const courseCardHtml = (c) => {
        const learned = c.lines.filter((_, i) => isLearned(c, i)).length;
        return `<div class="card course-card" data-id="${c.id}">
          <div class="course-meta"><span class="side-badge ${c.side}">You play ${c.side}</span><span>${esc(c.eco)}</span><span>${c.lines.length} lines</span></div>
          <h3>${esc(c.name)}</h3>
          <div class="muted">${Notation.proseHtml(c.summary)}</div>
          <div class="progress" title="${learned}/${c.lines.length} lines learned"><div style="width:${(learned / c.lines.length) * 100}%"></div></div>
        </div>`;
      };
      const sectionHtml = ({ level, heading }) =>
        `<h2 class="course-section">${heading}</h2>` + COURSES.filter((c) => (c.level || 'advanced') === level).map(courseCardHtml).join('');

      $('learn-courses').innerHTML = COURSE_SECTIONS.map(sectionHtml).join('') +
        `<div class="muted small-text">A line counts as learned after two clean (mistake-free) runs in a row. Progress is saved in this browser.</div>`;
    },

    renderCourse() {
      const c = this.course;
      $('learn-course').innerHTML = `
        <button class="back-link" data-act="back">← All courses</button>
        <div class="card">
          <div class="course-meta"><span class="side-badge ${c.side}">You play ${c.side}</span><span>${esc(c.eco)}</span></div>
          <h3 style="margin:0 0 6px;font-size:20px">${esc(c.name)}</h3>
          <div>${Notation.proseHtml(c.summary)}</div>
          <div class="session-actions"><button class="primary" data-act="drill">▶ Drill all lines</button></div>
        </div>
        <div class="card"><div class="card-head"><h2>In every line</h2></div><ul class="ideas">${c.ideas.map((x) => `<li>${Notation.proseHtml(x)}</li>`).join('')}</ul></div>
        ${courseMapCardHtml(c)}`;

      drawFamilyBoards(c);
    },

    start(type, lineIdx, drill) {
      const c = this.course;
      if (lineIdx === undefined) lineIdx = this.pickDrillLine();
      const prev = this.session;
      const tally = prev && prev.tally && prev.type === 'practice' && type === 'practice' ? prev.tally : { lines: 0, perfect: 0 };
      this.session = { type, lineIdx, drill: !!drill, ply: 0, mistakes: 0, hintLevel: 0, locked: false, showingWrongMove: false, done: false, coach: null, tally };
      overlay.hide();
      this.view = 'session';
      $('learn-courses').hidden = $('learn-course').hidden = true;
      $('learn-session').hidden = false;
      syncLearnOverviewLayout();
      board.setOrientation(c.side);
      this.sync();
      scrollBoardIntoViewOnNarrowViewport();
      if (type === 'practice') this.autoReply();
    },

    pickDrillLine() {
      // Weighted random: unlearned/weak lines come up more often; avoid immediate repeats.
      const c = this.course;
      const prev = this.session && this.session.lineIdx;
      const weights = c.lines.map((_, i) => {
        const s = lineStats(c, i);
        let w = s.attempts === 0 ? 6 : Math.max(1, 5 - s.streak * 2);
        if (i === prev && c.lines.length > 1) w = 0;
        return w;
      });
      let r = Math.random() * weights.reduce((a, b) => a + b, 0);
      for (let i = 0; i < weights.length; i++) { r -= weights[i]; if (r < 0) return i; }
      return 0;
    },

    // Pending reply and wrong-move timers check this.session, so ending it makes them no-ops.
    endSession() { this.session = null; },

    line() { return this.course.lines[this.session.lineIdx]; },

    // Next line in course order that isn't learned yet (wrapping); falls back to the following line.
    nextLineIdx() {
      const n = this.course.lines.length, cur = this.session.lineIdx;
      for (let k = 1; k < n; k++) {
        const i = (cur + k) % n;
        if (!isLearned(this.course, i)) return i;
      }
      return (cur + 1) % n;
    },

    goNext() {
      const s = this.session;
      if (!s) return;
      if (s.drill) this.start('practice', undefined, true);
      else this.start('practice', this.nextLineIdx(), false);
    },

    // Rebuild board from session.ply
    sync() {
      const s = this.session, moves = this.line().moves;
      const chess = new Chess();
      let last = null;
      for (let i = 0; i < s.ply; i++) last = chess.move(moves[i].san);
      s.chess = chess;
      board.set(chess, last);
      this.drawAnnotations();
      renderOpeningCard(moves.slice(0, s.ply).map((m) => m.san));
      this.renderSession();
      updateNavButtons();
    },

    isUserTurn() {
      const s = this.session;
      return s.chess.turn() === this.course.side[0];
    },

    // The learner's next repertoire move, which the coach text, the line name and the arrows must not give
    // away – also during the reply delay. Null in Study and once the run is finished.
    upcomingMove() {
      const s = this.session;
      return Notation.upcomingLearnerMove({
        moves: this.line().moves,
        ply: s.ply,
        learnerColor: this.course.side[0],
        sessionType: s.type,
        done: s.done,
      });
    },

    upcomingMoveSquares() {
      const upcoming = this.upcomingMove();
      if (!upcoming) return null;

      return moveSquares(this.line().moves, upcoming.ply);
    },

    // The one place that decides the board's arrows and circles for the session.
    boardAnnotations() {
      const s = this.session;
      const upcomingMove = this.upcomingMoveSquares();
      const hintArrows = upcomingMove && s.hintLevel >= 2 ? [{ ...upcomingMove, color: HINT_ARROW_COLOR }] : [];

      return Notation.visibleAnnotations({
        move: this.line().moves[s.ply - 1],
        showMoveAnnotations: moveAnnotationsOn && !s.showingWrongMove,
        upcomingMove,
        hintArrows,
      });
    },

    drawAnnotations() {
      const { arrows, circles } = this.boardAnnotations();
      board.circles(circles);
      board.arrows(arrows);
    },

    // Wait longer only while the learner's move still has drawings on the board.
    replyDelay() {
      return hasDrawings(this.boardAnnotations()) ? ANNOTATED_REPLY_DELAY_MS : REPLY_DELAY_MS;
    },

    autoReply() {
      const s = this.session, moves = this.line().moves;
      if (s.ply >= moves.length) { this.finish(); return; }
      if (this.isUserTurn()) return;
      s.locked = true;
      setTimeout(() => {
        if (this.session !== s) return;
        s.ply++;
        s.locked = false;
        const m = moves[s.ply - 1];
        const reply = { ply: s.ply - 1, san: m.san, comment: m.comment };
        // Keep the feedback on the learner's own move, then add the opponent's reply.
        s.coach = s.coach && s.coach.cls === 'good'
          ? { cls: 'good', entries: [...s.coach.entries, reply] }
          : { cls: '', entries: [reply] };
        this.sync();
        if (s.ply >= moves.length) this.finish();
      }, this.replyDelay());
    },

    userMove(from, to) {
      const s = this.session;
      if (!s || s.type !== 'practice' || s.locked || s.done) return false;
      const moves = this.line().moves;
      const expected = moves[s.ply];
      const test = new Chess(s.chess.fen());
      const m = makeMove(test, from, to);
      if (!m) return false;
      if (m.san === expected.san) {
        s.ply++;
        s.hintLevel = 0;
        s.coach = { cls: 'good', entries: [{ mark: '✓', ply: s.ply - 1, san: m.san, comment: expected.comment || 'Correct.' }] };
        this.sync();
        board.mark(to, 'good', 500);
        if (s.ply >= moves.length) this.finish(); else this.autoReply();
      } else {
        s.mistakes++;
        const hit = lookup(test.fen());
        const known = hit && hit.named ? ` It's a known move (${hit.entry[1]}), but not the repertoire move here.` : hit ? ' It is playable theory, but not the repertoire move here.' : '';
        const verdict = `is not in your repertoire.${known} Try again${s.mistakes >= 2 ? ' – or use a hint' : ''}.`;
        s.coach = { cls: 'bad', entries: [{ mark: '✗', ply: s.ply, san: m.san, comment: verdict }] };
        s.locked = true;
        s.showingWrongMove = true;
        board.set(test, { from: m.from, to: m.to });
        this.drawAnnotations();
        board.mark(to, 'bad', 0);
        this.renderSession();
        setTimeout(() => {
          if (this.session !== s) return;
          s.locked = false;
          s.showingWrongMove = false;
          this.sync();
        }, 700);
      }
      return true;
    },

    hint() {
      const s = this.session;
      if (!s || !this.isUserTurn()) return;

      const answer = this.upcomingMoveSquares();
      if (!answer) return;

      s.hintLevel++;
      s.mistakes = Math.max(s.mistakes, 1); // using a hint means the run isn't clean
      if (s.hintLevel === 1) board.mark(answer.from, 'hint', 0);
      this.drawAnnotations();
      this.renderSession();
    },

    finish() {
      const s = this.session;
      if (s.done) return;
      s.done = true;
      if (s.type === 'practice') {
        const clean = s.mistakes === 0;
        recordResult(this.course, s.lineIdx, clean);
        const st = lineStats(this.course, s.lineIdx);
        s.tally.lines++;
        if (clean) s.tally.perfect++;
        overlay.showResult(this, clean, st);
        const mistakes = clean ? '' : `${s.mistakes} mistake${s.mistakes > 1 ? 's' : ''}/hints. `;
        const streak = isLearned(this.course, s.lineIdx) ? 'This line is learned.' : `Clean streak: ${st.streak}/2 to mark as learned.`;
        s.coach = { cls: 'done', entries: [{ mark: clean ? '🎉 Perfect!' : '✔ Line complete.', comment: mistakes + streak }] };
      }
      this.renderSession();
    },

    // Study and the Review of a finished run comment on the move on the board; a run in progress gives feedback.
    coachBox(mask) {
      const s = this.session, line = this.line();
      const atEnd = s.ply === line.moves.length;

      if (s.type === 'study') {
        const endOfLine = atEnd ? '<br><br><b>End of line.</b> Ready to practice it?' : '';
        return { cls: '', html: stepCommentHtml(line, s.ply) + endOfLine };
      }
      if (s.done && !atEnd) return { cls: '', html: stepCommentHtml(line, s.ply) };
      if (s.done) return { cls: 'done', html: `${stepCommentHtml(line, s.ply)}<br><br>${coachEntriesHtml(s.coach.entries, mask)}` };

      const firstMovePrompt = this.course.side === 'white'
        ? 'You have the white pieces. Make your first move.'
        : 'You have the black pieces. Wait for White\'s move, then reply.';
      const feedback = s.coach
        ? { cls: s.coach.cls, html: coachEntriesHtml(s.coach.entries, mask) }
        : { cls: '', html: firstMovePrompt };
      const awaitsMove = !s.locked && this.isUserTurn() && s.coach && s.coach.cls !== 'bad';
      return awaitsMove ? { ...feedback, html: feedback.html + '<br><span class="muted">Your move.</span>' } : feedback;
    },

    renderSession() {
      const s = this.session, c = this.course, line = this.line();
      const moves = line.moves;
      const list = moves.map((m, i) => {
        const shown = s.type === 'study' || i < s.ply || s.done;
        const num = i % 2 === 0 ? `<span class="num">${i / 2 + 1}.</span>` : '';
        return num + (shown ? `<span class="mv ${i + 1 === s.ply ? 'current' : ''}" data-ply="${i + 1}">${Notation.plyMoveHtml(i, m.san, false)}</span>` : '<span class="mv muted">…</span>');
      }).join('');

      const mask = this.upcomingMove();
      const coach = this.coachBox(mask);

      const actions = [];
      if (s.type === 'study') {
        actions.push('<button class="primary" data-act="to-practice">Practice this line</button>');
      } else if (s.done) {
        actions.push(`<button class="primary" data-act="next">${s.drill ? 'Next line ▶' : 'Next: ' + Notation.proseHtml(c.lines[this.nextLineIdx()].name) + ' ▶'}</button>`);
        actions.push('<button data-act="retry">Retry this line</button>');
        actions.push('<button data-act="to-study">Study this line</button>');
        if (!s.drill) actions.push('<button data-act="drill">Drill all lines</button>');
      } else {
        actions.push('<button data-act="hint">💡 Hint</button>', '<button data-act="restart">Restart</button>');
      }

      $('learn-session').innerHTML = `
        <button class="back-link" data-act="back-course">← ${esc(c.name)}</button>
        <div class="card">
          <div class="card-head"><h2>${s.type === 'study' ? 'Study' : s.drill ? 'Drill' : 'Practice'}</h2>
            <span class="muted small-text">${s.drill && !s.done && s.type === 'practice' ? 'line hidden' : Notation.proseHtml(line.name, { mask })}</span></div>
          ${s.type === 'study' ? keyIdeaHtml(line.keyIdea) : ''}
          <div class="coach ${coach.cls}">${coach.html}</div>
          <div class="session-actions">${actions.join('')}</div>
        </div>
        <div class="card"><div class="card-head"><h2>Moves</h2></div><div class="movelist">${list}</div></div>`;
    },
  };

  $('learn-courses').addEventListener('click', (e) => {
    const card = e.target.closest('.course-card');
    if (!card) return;
    learn.course = COURSES.find((c) => c.id === card.dataset.id);
    learn.show('course');
  });
  $('learn-course').addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'back') learn.show('courses');
    if (b.dataset.act === 'study') learn.start('study', +b.dataset.i);
    if (b.dataset.act === 'practice') learn.start('practice', +b.dataset.i);
    if (b.dataset.act === 'drill') learn.start('practice', undefined, true);
  });
  $('learn-session').addEventListener('click', (e) => {
    const s = learn.session;
    const mv = e.target.closest('.mv[data-ply]');
    if (mv && s && (s.type === 'study' || s.done)) { s.ply = +mv.dataset.ply; learn.sync(); return; }
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'back-course') learn.show('course');
    if (act === 'hint') learn.hint();
    if (act === 'restart' || act === 'retry') learn.start('practice', s.lineIdx, s.drill);
    if (act === 'to-practice') learn.start('practice', s.lineIdx, false);
    if (act === 'to-study') learn.start('study', s.lineIdx);
    if (act === 'next') learn.goNext();
    if (act === 'drill') learn.start('practice', undefined, true);
  });

  /* ------------------------------------------------------------------ *
   * Navigation, tabs, keyboard
   * ------------------------------------------------------------------ */
  function navTarget() {
    if (mode === 'explore') return { ply: explore.cursor, max: explore.moves.length, go: (p) => explore.go(p) };
    const s = learn.session;
    if (s && (s.type === 'study' || s.done)) {
      return { ply: s.ply, max: learn.line().moves.length, go: (p) => { s.ply = Math.max(0, Math.min(learn.line().moves.length, p)); learn.sync(); } };
    }
    return null;
  }
  function updateNavButtons() {
    const t = navTarget();
    $('btn-start').disabled = $('btn-back').disabled = !t || t.ply === 0;
    $('btn-end').disabled = $('btn-fwd').disabled = !t || t.ply >= t.max;
  }
  const nav = (fn) => { const t = navTarget(); if (t) t.go(fn(t)); };
  $('btn-start').addEventListener('click', () => nav(() => 0));
  $('btn-back').addEventListener('click', () => nav((t) => t.ply - 1));
  $('btn-fwd').addEventListener('click', () => nav((t) => t.ply + 1));
  $('btn-end').addEventListener('click', () => nav((t) => t.max));
  $('btn-flip').addEventListener('click', () => board.flip());

  function renderAnnotationsToggle() {
    $('btn-arrows').setAttribute('aria-pressed', String(moveAnnotationsOn));
  }

  function toggleMoveAnnotations() {
    moveAnnotationsOn = !moveAnnotationsOn;
    store.set('arrows', moveAnnotationsOn);
    renderAnnotationsToggle();
    if (learn.session) learn.drawAnnotations();
  }
  $('btn-arrows').addEventListener('click', toggleMoveAnnotations);

  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, select, textarea')) return;
    if (overlay.visible() && (e.key === 'Enter' || e.key === 'Escape')) {
      e.preventDefault();
      if (e.key === 'Enter') learn.goNext(); else overlay.hide();
      return;
    }
    const withoutModifiers = !e.metaKey && !e.ctrlKey && !e.altKey;
    if (e.key === 'ArrowLeft') nav((t) => t.ply - 1);
    else if (e.key === 'ArrowRight') nav((t) => t.ply + 1);
    else if (e.key === 'Home') nav(() => 0);
    else if (e.key === 'End') nav((t) => t.max);
    else if (e.key === 'f') board.flip();
    else if (e.key === 'a' && withoutModifiers && mode === 'learn') toggleMoveAnnotations();
    else return;
    e.preventDefault();
  });

  function setMode(m) {
    mode = m;
    overlay.hide();
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.mode === m));
    $('explore-panel').hidden = m !== 'explore';
    $('learn-panel').hidden = m !== 'learn';
    $('btn-arrows').hidden = m !== 'learn';
    if (m === 'explore') {
      learn.endSession();
      board.setOrientation(store.get('orientation', 'white'));
      explore.render();
    } else {
      learn.show(learn.view === 'session' ? 'course' : learn.view);
    }
    syncLearnOverviewLayout();
    location.hash = m;
  }
  document.querySelectorAll('.tab').forEach((t) => t.addEventListener('click', () => setMode(t.dataset.mode)));
  $('btn-flip').addEventListener('click', () => { if (mode === 'explore') store.set('orientation', board.orientation); });

  // Boot
  lichess.init();
  renderAnnotationsToggle();
  const saved = store.get('explore', null);
  if (saved && Array.isArray(saved.moves)) {
    const c = new Chess();
    if (saved.moves.every((s) => c.move(s))) { explore.moves = saved.moves; explore.cursor = Math.min(saved.cursor, saved.moves.length); }
  }
  setMode(location.hash === '#learn' ? 'learn' : 'explore');

  window.__openingLab = { explore, learn, detect, setMode }; // for debugging/tests
})();
