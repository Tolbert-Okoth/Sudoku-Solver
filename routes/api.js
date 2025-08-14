"use strict";

const SudokuSolver = require("../controllers/sudoku-solver.js");

module.exports = function (app) {
  const solver = new SudokuSolver();

  // ============================
  // /api/check route
  // ============================
  app.route("/api/check").post((req, res) => {
    const { puzzle, coordinate, value } = req.body;

    // 1️⃣ Required fields
    if (!puzzle || !coordinate || !value) {
      return res.json({ error: "Required field(s) missing" });
    }

    // 2️⃣ Value must be a single digit 1-9
    if (!/^[1-9]$/.test(value)) {
      return res.json({ error: "Invalid value" });
    }

    // 3️⃣ Coordinate validation
    if (
      coordinate.length !== 2 ||
      !/^[A-I]$/i.test(coordinate[0]) ||
      !/^[1-9]$/.test(coordinate[1])
    ) {
      return res.json({ error: "Invalid coordinate" });
    }

    // 4️⃣ Puzzle string length
    if (puzzle.length !== 81) {
      return res.json({ error: "Expected puzzle to be 81 characters long" });
    }

    // 5️⃣ Puzzle characters check
    if (/[^0-9.]/.test(puzzle)) {
      return res.json({ error: "Invalid characters in puzzle" });
    }

    // ✅ All validations passed — check placement
    const row = coordinate[0];
    const col = coordinate[1];

    const validRow = solver.checkRowPlacement(puzzle, row, col, value);
    const validCol = solver.checkColPlacement(puzzle, row, col, value);
    const validReg = solver.checkRegionPlacement(puzzle, row, col, value);

    if (validRow && validCol && validReg) {
      return res.json({ valid: true });
    }

    const conflicts = [];
    if (!validRow) conflicts.push("row");
    if (!validCol) conflicts.push("column");
    if (!validReg) conflicts.push("region");

    return res.json({ valid: false, conflict: conflicts });
  });

  // ============================
  // /api/solve route
  // ============================
  app.route("/api/solve").post((req, res) => {
    const { puzzle } = req.body;

    // 1️⃣ Required field
    if (!puzzle) {
      return res.json({ error: "Required field missing" });
    }

    // 2️⃣ Puzzle string length
    if (puzzle.length !== 81) {
      return res.json({ error: "Expected puzzle to be 81 characters long" });
    }

    // 3️⃣ Puzzle characters check
    if (/[^0-9.]/.test(puzzle)) {
      return res.json({ error: "Invalid characters in puzzle" });
    }

    // 4️⃣ Solve the puzzle
    const solvedString = solver.solve(puzzle);

    if (!solvedString) {
      return res.json({ error: "Puzzle cannot be solved" });
    }

    return res.json({ solution: solvedString });
  });
};
