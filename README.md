# 五子棋应用 (Gomoku Game)

一款使用 React Native 和 Expo 开发的经典五子棋游戏安卓应用。支持本地双人对战，提供直观的移动端游戏体验。

## 功能特性

- **15×15 棋盘** - 标准五子棋游戏规则
- **双人对战** - 黑白两方轮流操作
- **自动胜负判定** - 实时检测五子连线
- **获胜高亮** - 清晰显示获胜的五子连线
- **游戏重新开始** - 快速开始新游戏
- **响应式设计** - 适配各种安卓设备屏幕

## 游戏规则

1. 黑方先手，白方后手
2. 玩家轮流在棋盘上放置棋子
3. 第一个连成五子（水平、竖直或斜线）的玩家获胜
4. 五子可以是任意方向：水平、竖直、左斜或右斜

## 技术栈

- **框架**: React Native 0.81
- **开发工具**: Expo SDK 54
- **样式**: NativeWind (Tailwind CSS for React Native)
- **语言**: TypeScript 5.9
- **路由**: Expo Router 6
- **动画**: React Native Reanimated 4.x

## 项目结构

```
gomoku-android-app/
├── app/                      # 应用主目录
│   ├── _layout.tsx          # 根布局和提供者
│   └── (tabs)/
│       ├── _layout.tsx      # Tab 栏配置
│       └── index.tsx        # 主屏幕 (游戏菜单和游戏屏幕)
├── components/
│   ├── gomoku-board.tsx     # 五子棋棋盘组件
│   ├── screen-container.tsx # 屏幕容器组件
│   └── ui/
│       └── icon-symbol.tsx  # 图标映射
├── lib/
│   ├── gomoku-game.ts       # 游戏逻辑和状态管理
│   ├── gomoku-game.test.ts  # 游戏逻辑单元测试
│   └── utils.ts             # 工具函数
├── assets/images/           # 应用图标和启动屏幕
├── app.config.ts            # Expo 应用配置
├── tailwind.config.js       # Tailwind CSS 配置
├── theme.config.js          # 主题颜色配置
├── eas.json                 # EAS Build 配置
└── BUILD_APK.md             # APK 构建指南
```

## 快速开始

### 前置要求

- Node.js 18+ 和 pnpm
- Expo CLI: `npm install -g expo-cli`
- 安卓设备或模拟器（可选）

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm dev
```

或分别运行：

```bash
# 启动开发服务器
pnpm dev:metro

# 在另一个终端启动后端服务器
pnpm dev:server
```

### 在设备上测试

1. 安装 Expo Go 应用（iOS App Store 或 Google Play）
2. 运行 `pnpm dev` 后扫描显示的二维码
3. 应用会在 Expo Go 中打开

### 构建 APK

详见 [BUILD_APK.md](./BUILD_APK.md) 文件。

快速构建命令：

```bash
# 使用 Expo Cloud Build
expo login
expo build:android -t apk

# 或使用 EAS Build
eas build --platform android
```

## 测试

运行单元测试：

```bash
pnpm test
```

测试覆盖内容：
- 游戏初始化
- 棋子放置逻辑
- 胜负判定算法（水平、竖直、对角线）
- 游戏状态管理
- 边界情况处理

## 游戏截图

### 主菜单
- 游戏标题和规则说明
- 开始游戏按钮

### 游戏屏幕
- 15×15 棋盘显示
- 当前玩家提示
- 实时游戏状态

### 游戏结束
- 获胜方提示
- 获胜连线高亮显示
- 重新开始和返回菜单按钮

## 应用配置

编辑 `app.config.ts` 自定义应用：

```typescript
const env = {
  appName: "五子棋",           // 应用显示名称
  appSlug: "gomoku-android-app", // 应用标识符
  logoUrl: "",                 // 应用 logo URL
  // ...
};
```

编辑 `theme.config.js` 自定义主题颜色：

```javascript
const themeColors = {
  primary: { light: '#0a7ea4', dark: '#0a7ea4' },
  background: { light: '#ffffff', dark: '#151718' },
  // ...
};
```

## 常见问题

### Q: 如何在真实安卓设备上运行？
**A:** 使用 `adb` 连接设备，然后运行 `pnpm dev`，扫描二维码在 Expo Go 中打开。

### Q: 如何自定义棋盘大小？
**A:** 编辑 `lib/gomoku-game.ts` 中的 `BOARD_SIZE` 常量（默认为 15）。

### Q: 如何修改游戏规则（如改为三子棋）？
**A:** 编辑 `lib/gomoku-game.ts` 中的 `WIN_COUNT` 常量（默认为 5）。

### Q: 如何添加游戏音效？
**A:** 使用 `expo-audio` 库，在 `components/gomoku-board.tsx` 中集成音效播放。

## 性能优化

- 使用 `FlatList` 替代 `ScrollView` 处理大列表
- 使用 `useMemo` 和 `useCallback` 避免不必要的重新渲染
- 棋盘渲染使用网格布局，性能高效

## 发布到 Google Play Store

1. 构建签署的 APK 或 AAB
2. 在 Google Play Console 创建应用
3. 上传构建产物
4. 填写应用信息和隐私政策
5. 提交审核

详见 [BUILD_APK.md](./BUILD_APK.md) 中的发布指南。

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

## 作者

由 Manus AI 开发

## 相关资源

- [Expo 官方文档](https://docs.expo.dev/)
- [React Native 文档](https://reactnative.dev/)
- [NativeWind 文档](https://www.nativewind.dev/)
- [Tailwind CSS 文档](https://tailwindcss.com/)

---

**版本**: 1.0.0  
**最后更新**: 2026 年 1 月
