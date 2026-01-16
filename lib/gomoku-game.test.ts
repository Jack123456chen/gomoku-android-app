import { describe, it, expect } from "vitest";
import {
  initializeGame,
  placeStone,
  canPlaceStone,
  resetGame,
  getBoardSize,
} from "./gomoku-game";

describe("Gomoku Game Logic", () => {
  describe("initializeGame", () => {
    it("should create a new game with empty board", () => {
      const game = initializeGame();
      expect(game.status).toBe("playing");
      expect(game.currentPlayer).toBe("black");
      expect(game.winner).toBeNull();
      expect(game.winningLine).toBeNull();
    });

    it("should have 15x15 board", () => {
      const game = initializeGame();
      expect(game.board.length).toBe(15);
      expect(game.board[0].length).toBe(15);
    });

    it("should have all cells empty", () => {
      const game = initializeGame();
      for (let i = 0; i < 15; i++) {
        for (let j = 0; j < 15; j++) {
          expect(game.board[i][j]).toBeNull();
        }
      }
    });
  });

  describe("canPlaceStone", () => {
    it("should allow placing stone on empty cell", () => {
      const game = initializeGame();
      expect(canPlaceStone(game, 0, 0)).toBe(true);
      expect(canPlaceStone(game, 7, 7)).toBe(true);
      expect(canPlaceStone(game, 14, 14)).toBe(true);
    });

    it("should not allow placing stone outside board", () => {
      const game = initializeGame();
      expect(canPlaceStone(game, -1, 0)).toBe(false);
      expect(canPlaceStone(game, 0, -1)).toBe(false);
      expect(canPlaceStone(game, 15, 0)).toBe(false);
      expect(canPlaceStone(game, 0, 15)).toBe(false);
    });

    it("should not allow placing stone on occupied cell", () => {
      let game = initializeGame();
      game = placeStone(game, 0, 0);
      expect(canPlaceStone(game, 0, 0)).toBe(false);
    });

    it("should not allow placing stone after game ends", () => {
      let game = initializeGame();
      // 创建黑方获胜的局面
      for (let i = 0; i < 5; i++) {
        game = placeStone(game, 0, i);
        if (i < 4) {
          game = placeStone(game, 1, i);
        }
      }
      expect(canPlaceStone(game, 2, 2)).toBe(false);
    });
  });

  describe("placeStone", () => {
    it("should place stone and switch player", () => {
      let game = initializeGame();
      expect(game.currentPlayer).toBe("black");

      game = placeStone(game, 0, 0);
      expect(game.board[0][0]).toBe("black");
      expect(game.currentPlayer).toBe("white");

      game = placeStone(game, 1, 1);
      expect(game.board[1][1]).toBe("white");
      expect(game.currentPlayer).toBe("black");
    });

    it("should not place stone on invalid position", () => {
      const game = initializeGame();
      const result = placeStone(game, -1, 0);
      expect(result).toEqual(game);
    });
  });

  describe("Win Detection - Horizontal", () => {
    it("should detect horizontal win", () => {
      let game = initializeGame();
      // 黑方在第0行放5个棋子
      for (let i = 0; i < 5; i++) {
        game = placeStone(game, 0, i);
        if (i < 4) {
          game = placeStone(game, 1, i);
        }
      }
      expect(game.status).toBe("finished");
      expect(game.winner).toBe("black");
      expect(game.winningLine).toHaveLength(5);
    });
  });

  describe("Win Detection - Vertical", () => {
    it("should detect vertical win", () => {
      let game = initializeGame();
      // 黑方在第0列放5个棋子
      for (let i = 0; i < 5; i++) {
        game = placeStone(game, i, 0);
        if (i < 4) {
          game = placeStone(game, i, 1);
        }
      }
      expect(game.status).toBe("finished");
      expect(game.winner).toBe("black");
      expect(game.winningLine).toHaveLength(5);
    });
  });

  describe("Win Detection - Diagonal", () => {
    it("should detect diagonal win (left-down)", () => {
      let game = initializeGame();
      // 黑方沿对角线放5个棋子
      for (let i = 0; i < 5; i++) {
        game = placeStone(game, i, i);
        if (i < 4) {
          game = placeStone(game, i, i + 1);
        }
      }
      expect(game.status).toBe("finished");
      expect(game.winner).toBe("black");
      expect(game.winningLine).toHaveLength(5);
    });

    it("should detect diagonal win (right-down)", () => {
      let game = initializeGame();
      // 黑方沿反对角线放5个棋子
      for (let i = 0; i < 5; i++) {
        game = placeStone(game, i, 4 - i);
        if (i < 4) {
          game = placeStone(game, i, 5 - i);
        }
      }
      expect(game.status).toBe("finished");
      expect(game.winner).toBe("black");
      expect(game.winningLine).toHaveLength(5);
    });
  });

  describe("resetGame", () => {
    it("should reset game to initial state", () => {
      let game = initializeGame();
      game = placeStone(game, 0, 0);
      game = placeStone(game, 1, 1);

      const reset = resetGame();
      expect(reset.status).toBe("playing");
      expect(reset.currentPlayer).toBe("black");
      expect(reset.winner).toBeNull();
      expect(reset.board[0][0]).toBeNull();
      expect(reset.board[1][1]).toBeNull();
    });
  });

  describe("getBoardSize", () => {
    it("should return board size of 15", () => {
      expect(getBoardSize()).toBe(15);
    });
  });

  describe("Edge Cases", () => {
    it("should handle more than 5 in a row", () => {
      let game = initializeGame();
      // 放6个棋子在一行
      for (let i = 0; i < 6; i++) {
        game = placeStone(game, 0, i);
        if (i < 5) {
          game = placeStone(game, 1, i);
        }
      }
      // 应该在第5个棋子时就已经赢了
      expect(game.status).toBe("finished");
      expect(game.winner).toBe("black");
    });

    it("should not detect false wins", () => {
      let game = initializeGame();
      // 放4个棋子
      for (let i = 0; i < 4; i++) {
        game = placeStone(game, 0, i);
        game = placeStone(game, 1, i);
      }
      expect(game.status).toBe("playing");
      expect(game.winner).toBeNull();
    });
  });
});
