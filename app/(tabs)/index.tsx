import { ScrollView, Text, View, TouchableOpacity, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useState } from "react";
import { GameState, initializeGame, resetGame, getBoardSize } from "@/lib/gomoku-game";
import { GomokuBoard } from "@/components/gomoku-board";

export default function HomeScreen() {
  const [gameState, setGameState] = useState<GameState | null>(null);

  const handleStartGame = () => {
    setGameState(initializeGame());
  };

  const handleResetGame = () => {
    setGameState(resetGame());
  };

  const handleBackToMenu = () => {
    setGameState(null);
  };

  if (gameState) {
    return (
      <ScreenContainer className="p-4">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View className="flex-1 gap-4">
            {/* 游戏标题 */}
            <View className="items-center py-4">
              <Text className="text-3xl font-bold text-foreground">五子棋</Text>
            </View>

            {/* 游戏棋盘 */}
            <View className="flex-1 justify-center">
              <GomokuBoard
                gameState={gameState}
                onGameStateChange={setGameState}
                boardSize={getBoardSize()}
              />
            </View>

            {/* 游戏控制按钮 */}
            <View className="gap-3 mt-4">
              {gameState.status === "finished" && (
                <Pressable
                  onPress={handleResetGame}
                  style={({ pressed }) => [
                    {
                      backgroundColor: "#0A7EA4",
                      paddingVertical: 12,
                      paddingHorizontal: 16,
                      borderRadius: 8,
                      alignItems: "center",
                    },
                    pressed && { opacity: 0.8 },
                  ]}
                >
                  <Text className="text-white font-semibold text-base">
                    重新开始
                  </Text>
                </Pressable>
              )}

              <Pressable
                onPress={handleBackToMenu}
                style={({ pressed }) => [
                  {
                    backgroundColor: "#687076",
                    paddingVertical: 12,
                    paddingHorizontal: 16,
                    borderRadius: 8,
                    alignItems: "center",
                  },
                  pressed && { opacity: 0.8 },
                ]}
              >
                <Text className="text-white font-semibold text-base">
                  返回菜单
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 gap-8 justify-center">
          {/* 标题 */}
          <View className="items-center gap-2">
            <Text className="text-4xl font-bold text-foreground">五子棋</Text>
            <Text className="text-base text-muted text-center">
              经典双人对战游戏
            </Text>
          </View>

          {/* 游戏规则卡片 */}
          <View className="w-full max-w-sm self-center bg-surface rounded-2xl p-6 shadow-sm border border-border gap-3">
            <Text className="text-lg font-semibold text-foreground">游戏规则</Text>
            <Text className="text-sm text-muted leading-relaxed">
              • 黑方先手，白方后手{"\n"}
              • 轮流在棋盘上放置棋子{"\n"}
              • 第一个连成五子的玩家获胜{"\n"}
              • 五子可以是水平、竖直或斜线方向
            </Text>
          </View>

          {/* 开始游戏按钮 */}
          <View className="items-center">
            <Pressable
              onPress={handleStartGame}
              style={({ pressed }) => [
                {
                  backgroundColor: "#0A7EA4",
                  paddingVertical: 14,
                  paddingHorizontal: 32,
                  borderRadius: 12,
                  alignItems: "center",
                  minWidth: 200,
                },
                pressed && { opacity: 0.8, transform: [{ scale: 0.97 }] },
              ]}
            >
              <Text className="text-white font-bold text-lg">开始游戏</Text>
            </Pressable>
          </View>

          {/* 游戏说明 */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-xs text-muted text-center">
              点击棋盘放置棋子，游戏会自动检测胜负
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
