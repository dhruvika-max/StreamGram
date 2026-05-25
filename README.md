# 📱 StreamGram — Live Video Streaming App

A full-featured React Native live video streaming mobile app with an Instagram-inspired UI, dark theme, and immersive viewing experience.

---

## ✨ Features

### 🏠 Home Feed
- Instagram-style stories bar with gradient rings
- Live users highlighted with pulsing LIVE indicators
- Horizontal scrollable live stream cards
- Photo/video post feed with like, comment, save actions
- Double-tap to like with animation

### 🔴 Watch Stream
- Full-screen live stream viewer
- Real-time animated comment feed (auto-scrolling)
- Floating gift/reaction animations
- Live viewer counter (simulated real-time updates)
- Gift panel with emoji reactions
- Follow streamer button
- Double-tap to love
- Chat input with send button
- Show/hide chat toggle

### 📡 Go Live
- Camera preview with effects selection
- Stream title & category setup
- Front/back camera toggle
- Mute toggle
- Live timer & viewer count
- Real-time stats panel (viewers, duration, gifts)
- End stream with confirmation

### 🔍 Explore
- Full-text search across streams & creators
- Category filter chips (Gaming, Music, Cooking, etc.)
- Featured creators carousel
- 2-column masonry-style stream grid
- Live/VOD badges

### 🔔 Notifications
- Activity feed (likes, follows, comments, mentions, live alerts)
- Unread badge count
- Filter by type (All / Live Alerts)
- Mark all as read
- Follow back inline

### 👤 Profile
- Instagram-style profile layout
- Followers/following/stream stats
- Story highlights reel
- Grid view of streams, posts & clips
- Edit profile button
- Live status indicator

---

## 🛠 Tech Stack

| Package | Purpose |
|---|---|
| `react-native` 0.73 | Core framework |
| `@react-navigation/native` | Navigation |
| `@react-navigation/bottom-tabs` | Tab bar |
| `@react-navigation/native-stack` | Stack screens |
| `react-native-reanimated` | Smooth animations |
| `react-native-gesture-handler` | Touch gestures |
| `react-native-linear-gradient` | Instagram-style gradients |
| `react-native-safe-area-context` | Safe area insets |
| `react-native-vision-camera` | Camera (Go Live) |
| `react-native-video` | Stream playback |
| `react-native-fast-image` | Cached images |
| `react-native-vector-icons` | Icons |
| `socket.io-client` | Real-time chat/events |
| `zustand` | State management |

---

## 🚀 Setup

### 1. Prerequisites
- Node.js 18+
- React Native CLI (`npm install -g react-native-cli`)
- Xcode (iOS) or Android Studio (Android)
- CocoaPods (iOS): `brew install cocoapods`

### 2. Install

```bash
cd LiveStreamApp
npm install

# iOS
cd ios && pod install && cd ..

# Android
# No extra step needed
```

### 3. Run

```bash
# Start Metro
npm start

# iOS
npm run ios

# Android
npm run android
```

---

## 📁 Project Structure

```
LiveStreamApp/
├── App.tsx                     # Entry point
├── src/
│   ├── navigation/
│   │   └── AppNavigator.tsx    # Tab + Stack navigator, custom tab bar
│   ├── screens/
│   │   ├── HomeScreen.tsx      # Feed, stories, live stream cards
│   │   ├── ExploreScreen.tsx   # Search, categories, stream grid
│   │   ├── GoLiveScreen.tsx    # Broadcast screen (setup + live)
│   │   ├── WatchStreamScreen.tsx # Full-screen viewer + chat
│   │   ├── NotificationsScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── components/             # Shared components (add here)
│   ├── hooks/                  # Custom hooks (add here)
│   └── utils/
│       ├── theme.ts            # Colors, typography, spacing
│       └── mockData.ts         # Types + sample data
```

---

## 🔌 Integrating Real Streaming

### Option A — Agora.io (Recommended)
```bash
npm install react-native-agora
```
Replace camera preview in `GoLiveScreen.tsx` with Agora RTC.

### Option B — AWS IVS
```bash
npm install amazon-ivs-react-native-broadcast
```

### Option C — Mux / Wowza
Use `react-native-video` with an HLS/RTMP URL.

---

## 💬 Real-time Chat

Replace the simulated comment interval in `WatchStreamScreen.tsx`:

```typescript
// Connect to your socket.io server
const socket = io('https://your-backend.com');
socket.on('comment', (comment: Comment) => {
  setComments(prev => [...prev, comment]);
});
socket.emit('comment', { text: commentText, userId: myUser.id });
```

---

## 🎨 Customization

All design tokens are in `src/utils/theme.ts`:
- **Colors** — change brand colors, gradients
- **Typography** — font sizes, weights
- **Spacing** — padding/margin scale
- **BorderRadius** — corner radii

To use custom fonts, add them to the native layer and update `Typography` font family strings.

---

## 📱 Android Permissions (AndroidManifest.xml)

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
```

## 📱 iOS Permissions (Info.plist)

```xml
<key>NSCameraUsageDescription</key>
<string>We need camera access to go live</string>
<key>NSMicrophoneUsageDescription</key>
<string>We need microphone access for your live stream</string>
```

---

## 🗺 Roadmap

- [ ] Agora / IVS real streaming integration
- [ ] Socket.io live chat backend
- [ ] Push notifications (Firebase)
- [ ] Stream DVR / replay
- [ ] Virtual gifting with in-app currency
- [ ] Multi-stream picture-in-picture
- [ ] Stream analytics dashboard
- [ ] DM / messaging screen
- [ ] Discover trending streams
