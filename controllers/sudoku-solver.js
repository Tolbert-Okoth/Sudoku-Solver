class SudokuSolver {
  validate(puzzleString) {}

  letterToNumber(row) {
    switch (row.toUpperCase()) {
      case "A": return 1;
      case "B": return 2;
      case "C": return 3;
      case "D": return 4;
      case "E": return 5;
      case "F": return 6;
      case "G": return 7;
      case "H": return 8;
      case "I": return 9;
      default: return "none";
    }
  }

  checkRowPlacement(puzzleString, row, column, value) {
    let grid = this.transform(puzzleString);
    row = this.letterToNumber(row);
    column = parseInt(column);

    if (grid[row - 1][column - 1] === parseInt(value)) return true;

    for (let i = 0; i < 9; i++) {
      if (i !== column - 1 && grid[row - 1][i] === parseInt(value)) {
        return false;
      }
    }
    return true;
  }

  checkColPlacement(puzzleString, row, column, value) {
    let grid = this.transform(puzzleString);
    row = this.letterToNumber(row);
    column = parseInt(column);

    if (grid[row - 1][column - 1] === parseInt(value)) return true;

    for (let i = 0; i < 9; i++) {
      if (i !== row - 1 && grid[i][column - 1] === parseInt(value)) {
        return false;
      }
    }
    return true;
  }

  checkRegionPlacement(puzzleString, row, column, value) {
    let grid = this.transform(puzzleString);
    row = this.letterToNumber(row);
    column = parseInt(column);

    if (grid[row - 1][column - 1] === parseInt(value)) return true;

    let startRow = row - ((row - 1) % 3) - 1;
    let startCol = column - ((column - 1) % 3) - 1;

    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        if ((startRow + i !== row - 1 || startCol + j !== column - 1) &&
            grid[startRow + i][startCol + j] === parseInt(value))
          return false;

    return true;
  }

  solveSuduko(grid, row, col) {
    const N = 9;
    if (row == N - 1 && col == N) return grid;
    if (col == N) {
      row++;
      col = 0;
    }
    if (grid[row][col] != 0) return this.solveSuduko(grid, row, col + 1);

    for (let num = 1; num <= 9; num++) {
      if (this.isSafe(grid, row, col, num)) {
        grid[row][col] = num;
        if (this.solveSuduko(grid, row, col + 1)) return grid;
      }
      grid[row][col] = 0;
    }
    return false;
  }

  isSafe(grid, row, col, num) {
    for (let x = 0; x < 9; x++) if (grid[row][x] == num) return false;
    for (let x = 0; x < 9; x++) if (grid[x][col] == num) return false;

    let startRow = row - (row % 3);
    let startCol = col - (col % 3);
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        if (grid[startRow + i][startCol + j] == num) return false;

    return true;
  }

  transform(puzzleString) {
    let grid = Array.from({ length: 9 }, () => Array(9).fill(0));
    let row = 0, col = 0;
    for (let i = 0; i < puzzleString.length; i++) {
      if (i > 0 && i % 9 === 0) { row++; col = 0; }
      grid[row][col] = puzzleString[i] === "." ? 0 : parseInt(puzzleString[i]);
      col++;
    }
    return grid;
  }

  transformBack(grid) {
    return grid.flat().join("");
  }

  solve(puzzleString) {
    if (puzzleString.length !== 81 || /[^0-9.]/.test(puzzleString)) return false;
    let grid = this.transform(puzzleString);
    let solved = this.solveSuduko(grid, 0, 0);
    if (!solved) return false;
    return this.transformBack(solved);
  }
}

module.exports = SudokuSolver;
