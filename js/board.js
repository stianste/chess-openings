/* Minimal interactive chessboard (click-to-move + drag-and-drop).
 *
 *   const b = new Board(el, {
 *     onMove(from, to) { ...return true if the move was accepted },
 *     movable()        { ...return 'w' | 'b' | null  (whose pieces can move) },
 *   });
 *   b.set(chess, lastMove)   // chess: chess.js instance, lastMove: {from,to}
 *   b.setOrientation('white' | 'black')
 *   b.arrows([{from, to, color}])
 *   b.mark(square, cls)      // transient highlight ('good', 'bad', 'hint')
 */
(function () {
  const FILES = 'abcdefgh';
  const PIECE_DIR = 'assets/pieces/';

  class Board {
    constructor(el, opts) {
      this.el = el;
      this.opts = opts;
      this.orientation = 'white';
      this.chess = null;
      this.lastMove = null;
      this.selected = null;
      this.drag = null;
      this.marks = {};
      this.arrowList = [];

      el.classList.add('board');
      this.grid = document.createElement('div');
      this.grid.className = 'board-grid';
      this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      this.svg.setAttribute('class', 'board-arrows');
      this.svg.setAttribute('viewBox', '0 0 8 8');
      el.append(this.grid, this.svg);

      this.squares = {};
      for (let i = 0; i < 64; i++) {
        const sq = document.createElement('div');
        sq.className = 'sq';
        this.grid.appendChild(sq);
      }
      this.layout();

      this.grid.addEventListener('pointerdown', (e) => this.onDown(e));
      window.addEventListener('pointermove', (e) => this.onDragMove(e));
      window.addEventListener('pointerup', (e) => this.onUp(e));
      this.grid.addEventListener('contextmenu', (e) => e.preventDefault());
    }

    layout() {
      const cells = this.grid.children;
      this.squares = {};
      for (let i = 0; i < 64; i++) {
        const r = Math.floor(i / 8), c = i % 8;
        const file = this.orientation === 'white' ? c : 7 - c;
        const rank = this.orientation === 'white' ? 7 - r : r;
        const name = FILES[file] + (rank + 1);
        const cell = cells[i];
        cell.dataset.sq = name;
        cell.className = 'sq ' + ((file + rank) % 2 ? 'light' : 'dark');
        cell.innerHTML = '';
        if (c === 0) cell.insertAdjacentHTML('beforeend', `<span class="coord rank">${rank + 1}</span>`);
        if (r === 7) cell.insertAdjacentHTML('beforeend', `<span class="coord file">${FILES[file]}</span>`);
        this.squares[name] = cell;
      }
    }

    setOrientation(o) {
      if (o === this.orientation) return;
      this.orientation = o;
      this.layout();
      this.render();
    }

    flip() { this.setOrientation(this.orientation === 'white' ? 'black' : 'white'); }

    set(chess, lastMove) {
      this.chess = chess;
      this.lastMove = lastMove || null;
      this.selected = null;
      this.marks = {};
      this.render();
    }

    mark(square, cls, ms = 900) {
      this.marks[square] = cls;
      this.render();
      clearTimeout(this._markTimer);
      if (ms) this._markTimer = setTimeout(() => { this.marks = {}; this.render(); }, ms);
    }

    arrows(list) {
      this.arrowList = list || [];
      this.drawArrows();
    }

    coords(sq) {
      const f = FILES.indexOf(sq[0]), r = +sq[1] - 1;
      return this.orientation === 'white' ? { x: f + 0.5, y: 7 - r + 0.5 } : { x: 7 - f + 0.5, y: r + 0.5 };
    }

    drawArrows() {
      const svg = this.svg;
      svg.innerHTML = '';
      const ns = 'http://www.w3.org/2000/svg';
      const defs = document.createElementNS(ns, 'defs');
      svg.appendChild(defs);
      this.arrowList.forEach((a, i) => {
        const color = a.color || 'var(--arrow)';
        const id = 'ah' + i;
        const marker = document.createElementNS(ns, 'marker');
        marker.setAttribute('id', id);
        marker.setAttribute('orient', 'auto');
        marker.setAttribute('markerWidth', '4');
        marker.setAttribute('markerHeight', '4');
        marker.setAttribute('refX', '2.05');
        marker.setAttribute('refY', '2');
        marker.innerHTML = `<path d="M0,0 V4 L3,2 Z" style="fill:${color}"></path>`;
        defs.appendChild(marker);
        const p1 = this.coords(a.from), p2 = this.coords(a.to);
        const dx = p2.x - p1.x, dy = p2.y - p1.y, len = Math.hypot(dx, dy);
        const shorten = 0.42;
        const line = document.createElementNS(ns, 'line');
        line.setAttribute('x1', p1.x);
        line.setAttribute('y1', p1.y);
        line.setAttribute('x2', p2.x - (dx / len) * shorten);
        line.setAttribute('y2', p2.y - (dy / len) * shorten);
        line.setAttribute('stroke-width', a.width || 0.17);
        line.setAttribute('stroke-linecap', 'round');
        line.setAttribute('marker-end', `url(#${id})`);
        line.style.stroke = color;
        line.style.opacity = a.opacity || 0.8;
        svg.appendChild(line);
      });
    }

    render() {
      if (!this.chess) return;
      const legalTargets = new Set();
      if (this.selected) {
        this.chess.moves({ square: this.selected, verbose: true }).forEach((m) => legalTargets.add(m.to));
      }
      const inCheck = this.chess.in_check();
      const turn = this.chess.turn();
      for (const name in this.squares) {
        const cell = this.squares[name];
        const piece = this.chess.get(name);
        cell.classList.toggle('last', !!this.lastMove && (this.lastMove.from === name || this.lastMove.to === name));
        cell.classList.toggle('selected', this.selected === name);
        cell.classList.toggle('target', legalTargets.has(name));
        cell.classList.toggle('capture', legalTargets.has(name) && !!piece);
        cell.classList.toggle('check', inCheck && piece && piece.type === 'k' && piece.color === turn);
        ['good', 'bad', 'hint'].forEach((c) => cell.classList.toggle('mark-' + c, this.marks[name] === c));
        let img = cell.querySelector('img.piece');
        if (piece) {
          const src = PIECE_DIR + piece.color + piece.type.toUpperCase() + '.svg';
          if (!img) {
            img = document.createElement('img');
            img.className = 'piece';
            img.draggable = false;
            cell.appendChild(img);
          }
          if (img.getAttribute('src') !== src) img.setAttribute('src', src);
          img.classList.toggle('dragging', !!this.drag && this.drag.from === name && this.drag.active);
        } else if (img) {
          img.remove();
        }
      }
      this.drawArrows();
    }

    squareAt(x, y) {
      const el = document.elementFromPoint(x, y);
      const cell = el && el.closest('.sq');
      return cell && this.grid.contains(cell) ? cell.dataset.sq : null;
    }

    canPick(sq) {
      const p = this.chess && this.chess.get(sq);
      const who = this.opts.movable ? this.opts.movable() : this.chess.turn();
      return p && who && p.color === who && p.color === this.chess.turn();
    }

    tryMove(from, to) {
      this.selected = null;
      const ok = this.opts.onMove(from, to);
      if (!ok) this.render();
    }

    onDown(e) {
      if (e.button !== 0) return;
      const sq = e.target.closest('.sq') && e.target.closest('.sq').dataset.sq;
      if (!sq || !this.chess) return;
      if (this.selected && this.selected !== sq && !this.canPick(sq)) {
        this.tryMove(this.selected, sq);
        return;
      }
      if (this.canPick(sq)) {
        e.preventDefault();
        const wasSelected = this.selected === sq;
        this.selected = sq;
        const img = this.squares[sq].querySelector('img.piece');
        const rect = this.squares[sq].getBoundingClientRect();
        const ghost = img.cloneNode();
        ghost.className = 'piece ghost';
        ghost.style.width = rect.width + 'px';
        ghost.style.height = rect.height + 'px';
        this.drag = { from: sq, ghost, size: rect.width, startX: e.clientX, startY: e.clientY, active: false, wasSelected };
        this.render();
      } else {
        this.selected = null;
        this.render();
      }
    }

    onDragMove(e) {
      const d = this.drag;
      if (!d) return;
      if (!d.active && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 4) {
        d.active = true;
        document.body.appendChild(d.ghost);
        this.render();
      }
      if (d.active) {
        d.ghost.style.left = e.clientX - d.size / 2 + 'px';
        d.ghost.style.top = e.clientY - d.size / 2 + 'px';
      }
    }

    onUp(e) {
      const d = this.drag;
      if (!d) return;
      this.drag = null;
      d.ghost.remove();
      if (d.active) {
        const to = this.squareAt(e.clientX, e.clientY);
        if (to && to !== d.from) { this.tryMove(d.from, to); return; }
        this.render();
      } else if (d.wasSelected) {
        this.selected = null; // second click on same piece deselects
        this.render();
      }
    }
  }

  window.Board = Board;
})();
