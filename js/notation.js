/* Opening Lab – chess notation helpers: figurine rendering of moves in prose. */
(function (root) {
  'use strict';

  const CHECK = '[+#]?';
  const PROMOTION = '(?:=[QRBN])?';
  const CASTLING = `O-O-O${CHECK}|O-O${CHECK}`;
  const PIECE_SAN = `[KQRBN][a-h]?[1-8]?x?[a-h][1-8]${PROMOTION}${CHECK}`;
  const PAWN_SAN = `[a-h](?:x[a-h])?[1-8]${PROMOTION}${CHECK}`;
  const MOVE_PREFIX = '\\d+(?:\\.\\.\\.|\\.)|\\.\\.\\.|…';

  const NOT_AFTER_WORD_CHARACTER = '(?<![A-Za-z0-9])';
  const NOT_BEFORE_WORD_CHARACTER = '(?![A-Za-z0-9])';

  const PROSE_TOKEN = new RegExp(
    `${NOT_AFTER_WORD_CHARACTER}(?:` +
      '`(?<quoted>[^`]*)`' +
      `|(?<prefix>${MOVE_PREFIX})(?<prefixedSan>${CASTLING}|${PIECE_SAN}|${PAWN_SAN})` +
      `|(?<bareSan>${CASTLING}|${PIECE_SAN})` +
      `|(?<barePawn>${PAWN_SAN})` +
    `)${NOT_BEFORE_WORD_CHARACTER}`,
    'g',
  );
  const QUOTED_MOVE = new RegExp(`^(?<prefix>${MOVE_PREFIX})?(?<san>${CASTLING}|${PIECE_SAN}|${PAWN_SAN})$`);
  const NUMBERED_WHITE_PREFIX = /^\d+\.$/;

  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ESCAPES[c]);
  }

  function colorOfPrefix(prefix) {
    return prefix.includes('...') || prefix.includes('…') ? 'b' : 'w';
  }

  function textSegment(text) {
    return { type: 'text', text };
  }

  function moveSegment(prefix, san, color = colorOfPrefix(prefix)) {
    return { type: 'move', prefix, san, color };
  }

  function appendSegment(segments, segment) {
    if (segment.type === 'text' && segment.text === '') return segments;

    const last = segments[segments.length - 1];
    if (segment.type === 'text' && last && last.type === 'text') {
      return [...segments.slice(0, -1), textSegment(last.text + segment.text)];
    }
    return [...segments, segment];
  }

  function quotedSegment(quoted) {
    const match = QUOTED_MOVE.exec(quoted);
    if (!match) return textSegment(quoted);

    const { prefix = '', san } = match.groups;
    return moveSegment(prefix, san);
  }

  function isReplyTo(previousMove, previousMoveEnd, text, index) {
    return Boolean(previousMove)
      && previousMove.color === 'w'
      && NUMBERED_WHITE_PREFIX.test(previousMove.prefix)
      && index === previousMoveEnd + 1
      && text[previousMoveEnd] === ' ';
  }

  function tokenizeProse(text) {
    let segments = [];
    let cursor = 0;
    let previousMove = null;
    let previousMoveEnd = -1;

    for (const match of text.matchAll(PROSE_TOKEN)) {
      const { quoted, prefix, prefixedSan, bareSan, barePawn } = match.groups;
      const end = match.index + match[0].length;
      const isReply = isReplyTo(previousMove, previousMoveEnd, text, match.index);

      const segment =
        quoted !== undefined ? quotedSegment(quoted)
        : prefixedSan !== undefined ? moveSegment(prefix, prefixedSan)
        : bareSan !== undefined ? moveSegment('', bareSan, isReply ? 'b' : 'w')
        : isReply ? moveSegment('', barePawn, 'b')
        : textSegment(match[0]);

      segments = appendSegment(segments, textSegment(text.slice(cursor, match.index)));
      segments = appendSegment(segments, segment);
      cursor = end;

      if (segment.type === 'move') {
        previousMove = segment;
        previousMoveEnd = end;
      }
    }

    return appendSegment(segments, textSegment(text.slice(cursor)));
  }

  function sanParts(san) {
    if (san.startsWith('O-O')) return { piece: 'K', rest: san };
    if (/^[KQRBN]/.test(san)) return { piece: san[0], rest: san.slice(1) };
    return { piece: 'P', rest: san };
  }

  function moveHtml(san, color, prefix = '') {
    const { piece, rest } = sanParts(san);
    const alt = /^[KQRBN]/.test(san) ? piece : '';
    const shownPrefix = escapeHtml(prefix.replace('...', '…'));

    return `<span class="fig">${shownPrefix}`
      + `<img class="fig-piece" src="assets/pieces/${color}${piece}.svg" alt="${alt}">`
      + `${escapeHtml(rest)}</span>`;
  }

  function plyMoveHtml(ply, san, withNumber) {
    const isWhite = ply % 2 === 0;
    const moveNumber = Math.floor(ply / 2) + 1;
    const prefix = !withNumber ? '' : isWhite ? `${moveNumber}.` : `${moveNumber}...`;

    return moveHtml(san, isWhite ? 'w' : 'b', prefix);
  }

  const withoutCheckMarks = (san) => san.replace(/[+#]$/, '');

  function isMasked(segment, mask) {
    return Boolean(mask)
      && segment.color === mask.color
      && withoutCheckMarks(segment.san) === withoutCheckMarks(mask.san);
  }

  function segmentHtml(segment, mask) {
    if (segment.type === 'text') return escapeHtml(segment.text);
    if (isMasked(segment, mask)) return '<span class="fig masked">?</span>';
    return moveHtml(segment.san, segment.color, segment.prefix);
  }

  function proseHtml(text, { mask } = {}) {
    return tokenizeProse(text)
      .map((segment) => segmentHtml(segment, mask))
      .join('');
  }

  const ANNOTATION_COMMAND = /\[%(cal|csl)\s+([^\]]*)\]/g;
  const ARROW_ITEM = /^([GRYB])([a-h][1-8])([a-h][1-8])$/;
  const CIRCLE_ITEM = /^([GRYB])([a-h][1-8])$/;

  const tidyWhitespace = (text) => text.replace(/\s+/g, ' ').trim();

  function commandItems(commands, name) {
    return commands
      .filter((command) => command.name === name)
      .flatMap((command) => command.body.split(',').map((item) => item.trim()).filter(Boolean));
  }

  function parseItem(item, pattern, toValue, isValid) {
    const match = pattern.exec(item);
    const value = match && toValue(match);
    return value && isValid(value) ? value : null;
  }

  function parseItems(items, pattern, toValue, isValid = () => true) {
    const parsed = items.map((item) => ({ item, value: parseItem(item, pattern, toValue, isValid) }));
    return {
      values: parsed.filter(({ value }) => value).map(({ value }) => value),
      errors: parsed.filter(({ value }) => !value).map(({ item }) => item),
    };
  }

  const hasLength = (arrow) => arrow.from !== arrow.to;

  function parseAnnotations(comment) {
    const commands = [...comment.matchAll(ANNOTATION_COMMAND)].map((match) => ({ name: match[1], body: match[2] }));
    const arrows = parseItems(commandItems(commands, 'cal'), ARROW_ITEM, ([, color, from, to]) => ({ from, to, color }), hasLength);
    const circles = parseItems(commandItems(commands, 'csl'), CIRCLE_ITEM, ([, color, square]) => ({ square, color }));

    return {
      text: tidyWhitespace(comment.replace(ANNOTATION_COMMAND, ' ')),
      arrows: arrows.values,
      circles: circles.values,
      errors: [...arrows.errors, ...circles.errors],
    };
  }

  function withoutMoveArrows(arrows, { from, to }) {
    return arrows.filter((arrow) => !(arrow.from === from && arrow.to === to));
  }

  const NO_ANNOTATIONS = { arrows: [], circles: [] };

  function visibleAnnotations({ move = NO_ANNOTATIONS, showMoveAnnotations, upcomingMove, hintArrows }) {
    if (!showMoveAnnotations) return { arrows: hintArrows, circles: [] };

    const moveArrows = upcomingMove ? withoutMoveArrows(move.arrows, upcomingMove) : move.arrows;
    return { arrows: [...moveArrows, ...hintArrows], circles: move.circles };
  }

  const sideToMoveAt = (ply) => (ply % 2 === 0 ? 'w' : 'b');

  // The learner's next repertoire move in an unfinished Practice/Drill run, which nothing on screen may
  // name or draw: on their turn it is the move to find, while the opponent's reply is pending the one after.
  function upcomingLearnerMove({ moves, ply, learnerColor, sessionType, done }) {
    if (sessionType !== 'practice' || done) return null;

    const upcomingPly = sideToMoveAt(ply) === learnerColor ? ply : ply + 1;
    const upcoming = moves[upcomingPly];
    if (!upcoming) return null;

    return { ply: upcomingPly, san: upcoming.san, color: learnerColor };
  }

  function plainMove(san) {
    return { san, comment: '', arrows: [], circles: [] };
  }

  function annotatedMove(move, rawComment) {
    const { text, arrows, circles } = parseAnnotations(rawComment);
    return { ...move, comment: text, arrows, circles };
  }

  function parseLine(pgn) {
    const tokens = pgn.match(/\{[^}]*\}|[^\s{}]+/g) || [];

    return tokens.reduce((moves, token) => {
      if (token[0] !== '{') {
        const san = token.replace(/^\d+\.(\.\.)?/, '');
        return san ? [...moves, plainMove(san)] : moves;
      }
      if (moves.length === 0) return moves;

      const last = moves[moves.length - 1];
      return [...moves.slice(0, -1), annotatedMove(last, token.slice(1, -1))];
    }, []);
  }

  const Notation = {
    escapeHtml, tokenizeProse, sanParts, moveHtml, plyMoveHtml, proseHtml,
    parseAnnotations, parseLine, withoutMoveArrows, visibleAnnotations, upcomingLearnerMove,
  };

  if (typeof module === 'object' && module.exports) module.exports = Notation;
  else root.Notation = Notation;
})(typeof window !== 'undefined' ? window : globalThis);
