# 五子棋应用 APK 构建指南

本文档说明如何为五子棋应用构建安卓 APK 安装包。

## 前置要求

- Node.js 和 pnpm 已安装
- Expo CLI 已安装：`npm install -g expo-cli`
- 有效的 Expo 账户（可在 https://expo.dev 免费注册）

## 方法 1：使用 Expo Cloud Build（推荐）

### 步骤 1：登录 Expo

```bash
expo login
```

输入您的 Expo 账户邮箱和密码。

### 步骤 2：构建 APK

```bash
expo build:android -t apk
```

系统会提示您选择构建选项：
- 选择 "Use a new Android Keystore" 用于首次构建
- 或选择现有的 Keystore 文件用于后续构建

### 步骤 3：等待构建完成

构建过程通常需要 10-20 分钟。您可以通过以下命令查看构建状态：

```bash
expo build:status
```

### 步骤 4：下载 APK

构建完成后，您会收到一个下载链接。点击链接下载 APK 文件，或使用：

```bash
expo download:build --id <build_id>
```

## 方法 2：本地构建（需要 Android SDK）

### 步骤 1：安装 Android SDK

确保已安装 Android SDK 和 NDK。设置环境变量：

```bash
export ANDROID_SDK_ROOT=/path/to/android/sdk
export ANDROID_NDK_ROOT=/path/to/android/ndk
```

### 步骤 2：构建 APK

```bash
eas build --platform android --local
```

或使用 Gradle 直接构建：

```bash
npx expo prebuild --clean
cd android
./gradlew assembleRelease
```

生成的 APK 文件位于 `android/app/build/outputs/apk/release/`。

## 方法 3：使用 EAS Build（Expo Application Services）

### 步骤 1：初始化 EAS 项目

```bash
eas build:configure
```

### 步骤 2：构建 APK

```bash
eas build --platform android --auto-submit
```

### 步骤 3：下载构建产物

构建完成后，APK 文件会自动下载到本地。

## 安装 APK 到设备

### 使用 adb 命令

```bash
adb install path/to/gomoku-android-app.apk
```

### 直接在设备上安装

将 APK 文件传输到 Android 设备，然后点击文件进行安装。

## 常见问题

### Q: 构建失败，提示 "Keystore not found"
**A:** 这是首次构建时的正常情况。选择 "Use a new Android Keystore" 选项，Expo 会为您生成新的 Keystore。

### Q: 如何签署 APK？
**A:** Expo 会自动使用您的 Keystore 对 APK 进行签署。如果需要使用自定义 Keystore，可以在 `eas.json` 中配置。

### Q: 构建后的 APK 大小很大
**A:** 这是正常的。Expo 应用通常包含运行时和依赖库。可以通过启用 ProGuard 来减小大小。

### Q: 如何更新已发布的应用？
**A:** 使用相同的 Keystore 构建新版本，然后上传到 Google Play Store。

## 版本管理

在 `app.config.ts` 中更新版本号：

```typescript
const config: ExpoConfig = {
  version: "1.0.1",  // 更新此处
  // ...
};
```

## 更多资源

- [Expo 官方文档](https://docs.expo.dev/)
- [EAS Build 文档](https://docs.expo.dev/build/introduction/)
- [Android 应用发布指南](https://developer.android.com/studio/publish)

## 发布到 Google Play Store

1. 创建 Google Play Developer 账户（需支付 $25 一次性费用）
2. 在 Google Play Console 中创建新应用
3. 上传签署后的 APK 或 AAB（Android App Bundle）
4. 填写应用信息、隐私政策等
5. 提交审核

详见 [Google Play 发布指南](https://support.google.com/googleplay/android-developer/answer/9859152)。
