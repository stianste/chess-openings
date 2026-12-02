/* Minimal interactive chessboard (click-to-move + drag-and-drop).
 *
 *   const b = new Board(el, {
 *     onMove(from, to) { ...return true if the move was accepted },
 *     movable()        { ...return 'w' | 'b' | null  (whose pieces can move) },
 *   });
 *   b.set(chess, lastMove)   // chess: chess.js instance, lastMove: {from,to}
 *   b.setOrientation('white' | 'black')
 *   b.arrows([{from, to, color}])     // color: 'G' | 'R' | 'B' | 'Y' or any CSS colour
 *   b.circles([{square, color}])
 *   b.mark(square, cls)      // transient highlight ('good', 'bad', 'hint')
 *
 *   Board.mini(el, { fen, orientation, arrows, circles })   // static picture: no moves, no coordinates
 */
(function () {
  const FILES = 'abcdefgh';
  const PIECE_DIR = 'assets/pieces/';
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const ANNOTATION_COLORS = { G: '#15781b', R: '#882020', B: '#003088', Y: '#e68f00' };
  const DEFAULT_ARROW_COLOR = 'var(--arrow)';
  const ANNOTATION_OPACITY = 0.8;
  const ARROW_WIDTH = 0.17;
  const ARROW_SHORTENED_BY = 0.42;
  const CIRCLE_RADIUS = 0.45;
  const CIRCLE_WIDTH = 0.07;

  let boardCount = 0;
  const nextIdPrefix = () => `board${++boardCount}-`;

  const cssColor = (color) => ANNOTATION_COLORS[color] || color || DEFAULT_ARROW_COLOR;

  const pieceSrc = (piece) => PIECE_DIR + piece.color + piece.type.toUpperCase() + '.svg';

  // Grid cells run from the top-left corner, row by row, as seen from `orientation`.
  function gridSquare(index, orientation) {
    const row = Math.floor(index / 8), column = index % 8;
    const file = orientation === 'white' ? column : 7 - column;
    const rank = orientation === 'white' ? 7 - row : row;
    return { name: FILES[file] + (rank + 1), shade: (file + rank) % 2 ? 'light' : 'dark', row, column };
  }

  function squareCoords(square, orientation) {
    const file = FILES.indexOf(square[0]), rank = +square[1] - 1;
    return orientation === 'white' ? { x: file + 0.5, y: 7 - rank + 0.5 } : { x: 7 - file + 0.5, y: rank + 0.5 };
  }

  function svgElement(name, attributes = {}) {
    const element = document.createElementNS(SVG_NS, name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
  }

  function arrowheadMarker(id, color) {
    const marker = svgElement('marker', { id, orient: 'auto', markerWidth: 4, markerHeight: 4, refX: 2.05, refY: 2 });
    const head = svgElement('path', { d: 'M0,0 V4 L3,2 Z' });
    head.style.fill = color;
    marker.appendChild(head);
    return marker;
  }

  function arrowLine({ from, to }, coords, markerId, color) {
    const start = coords(from), end = coords(to);
    const dx = end.x - start.x, dy = end.y - start.y, length = Math.hypot(dx, dy);
    const line = svgElement('line', {
      x1: start.x,
      y1: start.y,
      x2: end.x - (dx / length) * ARROW_SHORTENED_BY,
      y2: end.y - (dy / length) * ARROW_SHORTENED_BY,
      'stroke-width': ARROW_WIDTH,
      'stroke-linecap': 'round',
      'marker-end': `url(#${markerId})`,
    });
    line.style.stroke = color;
    line.style.opacity = ANNOTATION_OPACITY;
    return line;
  }

  function circleRing({ square, color }, coords) {
    const { x, y } = coords(square);
    const ring = svgElement('circle', { cx: x, cy: y, r: CIRCLE_RADIUS, fill: 'none', 'stroke-width': CIRCLE_WIDTH });
    ring.style.stroke = cssColor(color);
    ring.style.opacity = ANNOTATION_OPACITY;
    return ring;
  }

  // coords maps a square to its centre in the 8x8 viewBox, for the board's orientation.
  // idPrefix keeps arrowhead marker ids unique when several boards share a page.
  function drawAnnotations(svg, { arrows, circles }, coords, idPrefix) {
    const markerId = (index) => `${idPrefix}arrowhead-${index}`;
    const defs = svgElement('defs');
    defs.append(...arrows.map((arrow, index) => arrowheadMarker(markerId(index), cssColor(arrow.color))));

    svg.replaceChildren(
      defs,
      ...circles.map((circle) => circleRing(circle, coords)),
      ...arrows.map((arrow, index) => arrowLine(arrow, coords, markerId(index), cssColor(arrow.color))),
    );
  }

  function pieceImage(piece) {
    const img = document.createElement('img');
    img.className = 'piece';
    img.draggable = false;
    img.alt = '';
    img.setAttribute('src', pieceSrc(piece));
    return img;
  }

  function staticSquare({ name, shade }, chess) {
    const cell = document.createElement('div');
    cell.className = `sq ${shade}`;

    const piece = chess.get(name);
    if (piece) cell.appendChild(pieceImage(piece));
    return cell;
  }

  class Board {
    static mini(el, { fen, orientation, arrows = [], circles = [] }) {
      const chess = new Chess(fen);
      const grid = document.createElement('div');
      grid.className = 'board-grid';
      grid.append(...Array.from({ length: 64 }, (_, index) => staticSquare(gridSquare(index, orientation), chess)));
      const svg = svgElement('svg', { class: 'board-arrows', viewBox: '0 0 8 8' });

      el.classList.add('board', 'mini-board');
      el.replaceChildren(grid, svg);
      drawAnnotations(svg, { arrows, circles }, (square) => squareCoords(square, orientation), nextIdPrefix());
    }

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
      this.circleList = [];
      this.idPrefix = nextIdPrefix();

      el.classList.add('board');
      this.grid = document.createElement('div');
      this.grid.className = 'board-grid';
      this.svg = svgElement('svg', { class: 'board-arrows', viewBox: '0 0 8 8' });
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
        const { name, shade, row, column } = gridSquare(i, this.orientation);
        const cell = cells[i];
        cell.dataset.sq = name;
        cell.className = `sq ${shade}`;
        cell.innerHTML = '';
        if (column === 0) cell.insertAdjacentHTML('beforeend', `<span class="coord rank">${name[1]}</span>`);
        if (row === 7) cell.insertAdjacentHTML('beforeend', `<span class="coord file">${name[0]}</span>`);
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
      this.redrawAnnotations();
    }

    circles(list) {
      this.circleList = list || [];
      this.redrawAnnotations();
    }

    redrawAnnotations() {
      const annotations = { arrows: this.arrowList, circles: this.circleList };
      drawAnnotations(this.svg, annotations, (square) => squareCoords(square, this.orientation), this.idPrefix);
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
          const src = pieceSrc(piece);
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
      this.redrawAnnotations();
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
