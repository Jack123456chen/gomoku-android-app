import React, { useCallback, useMemo } from "react";
import { View, Pressable, Text, Dimensions } from "react-native";
import { GameState, canPlaceStone, placeStone } from "@/lib/gomoku-game";

interface GomokuBoardProps {
  gameState: GameState;
  onGameStateChange: (newState: GameState) => void;
  boardSize: number;
}

export function GomokuBoard({
  gameState,
  onGameStateChange,
  boardSize,
}: GomokuBoardProps) {
  const screenWidth = Dimensions.get("window").width;
  const boardWidth = Math.min(screenWidth - 32, 400); // 留出边距
  const cellSize = boardWidth / boardSize;

  const handleCellPress = useCallback(
    (row: number, col: number) => {
      if (canPlaceStone(gameState, row, col)) {
        const newState = placeStone(gameState, row, col);
        onGameStateChange(newState);
      }
    },
    [gameState, onGameStateChange]
  );

  const isWinningCell = useCallback(
    (row: number, col: number): boolean => {
      if (!gameState.winningLine) return false;
      return gameState.winningLine.some(([r, c]) => r === row && c === col);
    },
    [gameState.winningLine]
  );

  return (
    <View className="items-center justify-center">
      {/* 棋盘 */}
      <View
        style={{
          width: boardWidth,
          height: boardWidth,
          backgroundColor: "#D4AF37",
          borderWidth: 2,
          borderColor: "#8B7355",
          borderRadius: 4,
        }}
      >
        {/* 网格线和棋子 */}
        {gameState.board.map((row, rowIndex) => (
          <View key={rowIndex} style={{ flex: 1, flexDirection: "row" }}>
            {row.map((cell, colIndex) => {
              const isWinning = isWinningCell(rowIndex, colIndex);
              return (
                <Pressable
                  key={`${rowIndex}-${colIndex}`}
                  onPress={() => handleCellPress(rowIndex, colIndex)}
                  style={{
                    flex: 1,
                    borderWidth: 0.5,
                    borderColor: "#8B7355",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: isWinning ? "#FFE5E5" : "transparent",
                  }}
                >
                  {cell && (
                    <View
                      style={{
                        width: cellSize * 0.8,
                        height: cellSize * 0.8,
                        borderRadius: (cellSize * 0.8) / 2,
                        backgroundColor: cell === "black" ? "#1A1A1A" : "#FFFFFF",
                        borderWidth: cell === "white" ? 1 : 0,
                        borderColor: "#999",
                      }}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>

      {/* 游戏状态信息 */}
      <View className="mt-6 gap-2">
        {gameState.status === "playing" ? (
          <Text className="text-lg font-semibold text-foreground text-center">
            当前玩家: {gameState.currentPlayer === "black" ? "黑方" : "白方"}
          </Text>
        ) : (
          <Text className="text-lg font-bold text-foreground text-center">
            {gameState.winner === "black" ? "黑方" : "白方"}获胜！
          </Text>
        )}
      </View>
    </View>
  );
}
