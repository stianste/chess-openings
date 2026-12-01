#!/usr/bin/env python3
"""Validate data/courses.js: every move must be legal, and within a course the
learner's side must have exactly one repertoire move in any given position.
Also prints the opening name (from data/openings.js) at the end of each line.

Usage: pip install chess && python3 tools/validate_courses.py
"""
import json
import pathlib
import re
import sys

import chess

ROOT = pathlib.Path(__file__).resolve().parent.parent


def load_js(path, var):
    text = (ROOT / path).read_text()
    text = re.sub(r"^\s*//.*$", "", text, flags=re.M)
    body = text.split(f"window.{var} =", 1)[1].strip().rstrip(";")
    return json.loads(body)


def parse(pgn):
    """Mirror of parseLine() in app.js: returns [(san, comment)]."""
    moves = []
    for tok in re.findall(r"\{[^}]*\}|[^\s{}]+", pgn):
        if tok.startswith("{"):
            if moves:
                moves[-1] = (moves[-1][0], tok[1:-1].strip())
            continue
        tok = re.sub(r"^\d+\.(\.\.)?", "", tok)
        if tok:
            moves.append((tok, ""))
    return moves


def key_of(board):
    return " ".join(board.fen().split(" ")[:3])


def main():
    courses = load_js("data/courses.js", "COURSES")
    db = load_js("data/openings.js", "OPENINGS_DB")
    ok = True
    for course in courses:
        user = chess.WHITE if course["side"] == "white" else chess.BLACK
        repertoire = {}
        print(f"\n== {course['name']} ({course['side']})")
        for line in course["lines"]:
            board = chess.Board()
            last_name = "?"
            for i, (san, _) in enumerate(parse(line["pgn"])):
                try:
                    move = board.parse_san(san)
                except ValueError as e:
                    print(f"  !! {line['name']}: illegal move {san} at ply {i + 1}: {e}")
                    ok = False
                    break
                if board.turn == user:
                    k = key_of(board)
                    prev = repertoire.setdefault(k, (san, line["name"]))
                    if prev[0] != san:
                        print(f"  !! conflict: '{line['name']}' plays {san}, "
                              f"'{prev[1]}' plays {prev[0]} in the same position")
                        ok = False
                board.push(move)
                idx = db["positions"].get(key_of(board))
                if idx is not None and idx >= 0:
                    last_name = " ".join(db["names"][idx])
            print(f"  ok  {line['name']:45s} -> {last_name}")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
