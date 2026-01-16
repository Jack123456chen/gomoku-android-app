/**
 * 五子棋游戏逻辑和状态管理
 */

export type Player = "black" | "white" | null;
export type GameStatus = "playing" | "finished";

export interface GameState {
  board: Player[][];
  currentPlayer: Player;
  status: GameStatus;
  winner: Player | null;
  winningLine: Array<[number, number]> | null;
}

const BOARD_SIZE = 15;
const WIN_COUNT = 5;

/**
 * 初始化游戏状态
 */
export function initializeGame(): GameState {
  const board: Player[][] = Array(BOARD_SIZE)
    .fill(null)
    .map(() => Array(BOARD_SIZE).fill(null));

  return {
    board,
    currentPlayer: "black",
    status: "playing",
    winner: null,
    winningLine: null,
  };
}

/**
 * 检查坐标是否有效
 */
function isValidPosition(row: number, col: number): boolean {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}

/**
 * 检查指定位置是否可以放置棋子
 */
export function canPlaceStone(state: GameState, row: number, col: number): boolean {
  if (!isValidPosition(row, col)) return false;
  if (state.board[row][col] !== null) return false;
  if (state.status !== "playing") return false;
  return true;
}

/**
 * 在指定位置放置棋子
 */
export function placeStone(state: GameState, row: number, col: number): GameState {
  if (!canPlaceStone(state, row, col)) {
    return state;
  }

  // 创建新的棋盘副本
  const newBoard = state.board.map((r) => [...r]);
  newBoard[row][col] = state.currentPlayer;

  // 检查是否获胜
  const winningLine = checkWin(newBoard, row, col, state.currentPlayer!);

  if (winningLine) {
    return {
      board: newBoard,
      currentPlayer: state.currentPlayer,
      status: "finished",
      winner: state.currentPlayer,
      winningLine,
    };
  }

  // 切换玩家
  const nextPlayer = state.currentPlayer === "black" ? "white" : "black";

  return {
    board: newBoard,
    currentPlayer: nextPlayer,
    status: "playing",
    winner: null,
    winningLine: null,
  };
}

/**
 * 检查是否有五子连线
 * 返回获胜的五子坐标，如果没有获胜则返回 null
 */
function checkWin(
  board: Player[][],
  row: number,
  col: number,
  player: Player
): Array<[number, number]> | null {
  // 四个方向：水平、竖直、左斜、右斜
  const directions = [
    [0, 1],   // 水平
    [1, 0],   // 竖直
    [1, 1],   // 左斜
    [1, -1],  // 右斜
  ];

  for (const [dx, dy] of directions) {
    const line = getLineInDirection(board, row, col, player, dx, dy);
    if (line.length >= WIN_COUNT) {
      // 返回连续的五子
      return line.slice(0, WIN_COUNT);
    }
  }

  return null;
}

/**
 * 获取指定方向上的连续棋子
 */
function getLineInDirection(
  board: Player[][],
  row: number,
  col: number,
  player: Player,
  dx: number,
  dy: number
): Array<[number, number]> {
  const line: Array<[number, number]> = [[row, col]];

  // 向正方向延伸
  let r = row + dx;
  let c = col + dy;
  while (isValidPosition(r, c) && board[r][c] === player) {
    line.push([r, c]);
    r += dx;
    c += dy;
  }

  // 向反方向延伸
  r = row - dx;
  c = col - dy;
  while (isValidPosition(r, c) && board[r][c] === player) {
    line.unshift([r, c]);
    r -= dx;
    c -= dy;
  }

  return line;
}

/**
 * 重新开始游戏
 */
export function resetGame(): GameState {
  return initializeGame();
}

/**
 * 获取棋盘大小
 */
export function getBoardSize(): number {
  return BOARD_SIZE;
}
