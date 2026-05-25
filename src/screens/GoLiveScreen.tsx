import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Dimensions,
  Animated,
  Image,
  Switch,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '../utils/theme';
import { CATEGORIES } from '../utils/mockData';

const { width: W, height: H } = Dimensions.get('window');

const EFFECTS = ['🌟', '🎭', '🦋', '🌈', '✨', '🎪', '🔮', '🌙'];

type StreamMode = 'setup' | 'live';

export default function GoLiveScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<StreamMode>('setup');
  const [title, setTitle] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('gaming');
  const [selectedEffect, setSelectedEffect] = useState<string | null>(null);
  const [isFrontCamera, setIsFrontCamera] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const [viewerCount, setViewerCount] = useState(0);
  const [liveSeconds, setLiveSeconds] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>();
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const startLive = () => {
    if (!title.trim()) return;
    setMode('live');
    setViewerCount(Math.floor(Math.random() * 100));

    // Start timer
    timerRef.current = setInterval(() => {
      setLiveSeconds(s => s + 1);
      setViewerCount(c => c + Math.floor(Math.random() * 5 - 1));
    }, 1000);

    // Pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.2, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  };

  const endLive = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setMode('setup');
    setLiveSeconds(0);
    setViewerCount(0);
    pulseAnim.setValue(1);
  };

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  // ─── Setup Screen ──────────────────────────────────────────────────────────
  if (mode === 'setup') {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* Camera Preview Placeholder */}
        <View style={styles.cameraPreview}>
          <Image
            source={{ uri: 'https://picsum.photos/seed/camera/400/700' }}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.6)', 'transparent', 'rgba(0,0,0,0.8)']}
            locations={[0, 0.4, 1]}
            style={StyleSheet.absoluteFill}
          />

          {/* Top Controls */}
          <View style={[styles.previewTopBar, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.previewBackButton}
            >
              <Text style={styles.previewBackIcon}>✕</Text>
            </TouchableOpacity>

            <View style={styles.previewTopActions}>
              <TouchableOpacity
                style={styles.previewIconButton}
                onPress={() => setIsFrontCamera(f => !f)}
              >
                <Text style={styles.previewIconText}>🔄</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.previewIconButton}
                onPress={() => setIsMuted(m => !m)}
              >
                <Text style={styles.previewIconText}>{isMuted ? '🔇' : '🎤'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Camera label */}
          <View style={styles.cameraLabel}>
            <Text style={styles.cameraLabelText}>
              {isFrontCamera ? '📱 Front Camera' : '📷 Back Camera'}
            </Text>
          </View>
        </View>

        {/* Setup Panel */}
        <View style={[styles.setupPanel, { paddingBottom: insets.bottom + 16 }]}>
          <Text style={styles.setupTitle}>Go Live</Text>

          {/* Title Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Stream Title</Text>
            <TextInput
              style={styles.titleInput}
              placeholder="What's happening in your stream?"
              placeholderTextColor={Colors.gray500}
              value={title}
              onChangeText={setTitle}
              maxLength={100}
            />
            <Text style={styles.charCount}>{title.length}/100</Text>
          </View>

          {/* Category */}
          <Text style={styles.inputLabel}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
            {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  selectedCategory === cat.id && styles.categoryChipSelected,
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <Text style={styles.categoryChipEmoji}>{cat.icon}</Text>
                <Text
                  style={[
                    styles.categoryChipText,
                    selectedCategory === cat.id && styles.categoryChipTextSelected,
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Effects */}
          <Text style={[styles.inputLabel, { marginTop: Spacing.md }]}>Filter Effects</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.effectsScroll}>
            {EFFECTS.map(effect => (
              <TouchableOpacity
                key={effect}
                style={[
                  styles.effectChip,
                  selectedEffect === effect && styles.effectChipSelected,
                ]}
                onPress={() => setSelectedEffect(selectedEffect === effect ? null : effect)}
              >
                <Text style={styles.effectEmoji}>{effect}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Settings Row */}
          <View style={styles.settingsRow}>
            <View style={styles.settingItem}>
              <Text style={styles.settingLabel}>💬 Show Chat</Text>
              <Switch
                value={showChat}
                onValueChange={setShowChat}
                trackColor={{ false: Colors.gray400, true: Colors.pink }}
                thumbColor={Colors.white}
              />
            </View>
          </View>

          {/* Go Live Button */}
          <TouchableOpacity
            onPress={startLive}
            activeOpacity={0.85}
            disabled={!title.trim()}
            style={[styles.goLiveButton, !title.trim() && styles.goLiveButtonDisabled]}
          >
            <LinearGradient
              colors={Colors.liveGradient}
              style={styles.goLiveGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <View style={styles.goLiveDot} />
              <Text style={styles.goLiveText}>GO LIVE</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ─── Live Screen ───────────────────────────────────────────────────────────
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Live Camera */}
      <View style={styles.liveCameraContainer}>
        <Image
          source={{ uri: 'https://picsum.photos/seed/live/400/700' }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.5)', 'transparent', 'rgba(0,0,0,0.7)']}
          locations={[0, 0.4, 1]}
          style={StyleSheet.absoluteFill}
        />

        {/* Live Top Bar */}
        <View style={[styles.liveTopBar, { paddingTop: insets.top + 8 }]}>
          {/* Live Indicator */}
          <Animated.View style={[styles.liveBadge, { transform: [{ scale: pulseAnim }] }]}>
            <View style={styles.liveBadgeDot} />
            <Text style={styles.liveBadgeText}>LIVE</Text>
          </Animated.View>

          {/* Timer */}
          <View style={styles.timerBadge}>
            <Text style={styles.timerText}>{formatTime(liveSeconds)}</Text>
          </View>

          {/* Viewers */}
          <View style={styles.viewersBadge}>
            <Text style={styles.viewersText}>👁 {viewerCount}</Text>
          </View>

          <View style={{ flex: 1 }} />

          {/* Camera controls */}
          <TouchableOpacity
            style={styles.liveControl}
            onPress={() => setIsFrontCamera(f => !f)}
          >
            <Text style={styles.liveControlIcon}>🔄</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.liveControl}
            onPress={() => setIsMuted(m => !m)}
          >
            <Text style={styles.liveControlIcon}>{isMuted ? '🔇' : '🎤'}</Text>
          </TouchableOpacity>
        </View>

        {/* Stream Title */}
        <View style={styles.liveTitleContainer}>
          <Text style={styles.liveTitle}>{title}</Text>
          <Text style={styles.liveCategory}>📍 {selectedCategory}</Text>
        </View>

        {/* Live Stats */}
        <View style={styles.liveStats}>
          <View style={styles.liveStat}>
            <Text style={styles.liveStatNumber}>{viewerCount}</Text>
            <Text style={styles.liveStatLabel}>Watching</Text>
          </View>
          <View style={styles.liveStatDivider} />
          <View style={styles.liveStat}>
            <Text style={styles.liveStatNumber}>{formatTime(liveSeconds)}</Text>
            <Text style={styles.liveStatLabel}>Duration</Text>
          </View>
          <View style={styles.liveStatDivider} />
          <View style={styles.liveStat}>
            <Text style={styles.liveStatNumber}>0</Text>
            <Text style={styles.liveStatLabel}>Gifts</Text>
          </View>
        </View>

        {/* End Stream Button */}
        <TouchableOpacity
          style={[styles.endStreamButton, { bottom: insets.bottom + 40 }]}
          onPress={endLive}
        >
          <View style={styles.endStreamInner}>
            <View style={styles.endStreamDot} />
            <Text style={styles.endStreamText}>End Stream</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },

  // Setup
  cameraPreview: {
    height: H * 0.45,
    position: 'relative',
  },
  previewTopBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
  },
  previewBackButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.overlayMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewBackIcon: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  previewTopActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  previewIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.overlayMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewIconText: {
    fontSize: 20,
  },
  cameraLabel: {
    position: 'absolute',
    bottom: Spacing.base,
    alignSelf: 'center',
    backgroundColor: Colors.overlayDark,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  cameraLabelText: {
    color: Colors.white,
    fontSize: Typography.sm,
  },

  setupPanel: {
    flex: 1,
    backgroundColor: Colors.gray100,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: Spacing.base,
    marginTop: -20,
  },
  setupTitle: {
    color: Colors.white,
    fontSize: Typography['2xl'],
    fontWeight: '800',
    marginBottom: Spacing.base,
    letterSpacing: -0.5,
  },
  inputGroup: {
    marginBottom: Spacing.base,
  },
  inputLabel: {
    color: Colors.gray600,
    fontSize: Typography.sm,
    fontWeight: '600',
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  titleInput: {
    backgroundColor: Colors.gray200,
    borderRadius: BorderRadius.lg,
    padding: Spacing.base,
    color: Colors.white,
    fontSize: Typography.base,
    borderWidth: 1,
    borderColor: Colors.gray300,
  },
  charCount: {
    color: Colors.gray500,
    fontSize: Typography.xs,
    textAlign: 'right',
    marginTop: 4,
  },
  categoryScroll: {
    marginBottom: Spacing.sm,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.gray200,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.gray300,
  },
  categoryChipSelected: {
    backgroundColor: Colors.pink,
    borderColor: Colors.pink,
  },
  categoryChipEmoji: {
    fontSize: 14,
  },
  categoryChipText: {
    color: Colors.gray600,
    fontSize: Typography.sm,
    fontWeight: '600',
  },
  categoryChipTextSelected: {
    color: Colors.white,
  },
  effectsScroll: {
    marginBottom: Spacing.sm,
  },
  effectChip: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.gray200,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
    borderWidth: 2,
    borderColor: Colors.gray300,
  },
  effectChipSelected: {
    borderColor: Colors.pink,
    backgroundColor: Colors.gray300,
  },
  effectEmoji: {
    fontSize: 24,
  },
  settingsRow: {
    paddingVertical: Spacing.sm,
    borderTopWidth: 0.5,
    borderTopColor: Colors.gray300,
    marginTop: Spacing.sm,
    marginBottom: Spacing.base,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xs,
  },
  settingLabel: {
    color: Colors.white,
    fontSize: Typography.base,
    fontWeight: '500',
  },
  goLiveButton: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    shadowColor: Colors.liveRed,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
  goLiveButtonDisabled: {
    opacity: 0.5,
    shadowOpacity: 0,
  },
  goLiveGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.base,
    gap: Spacing.sm,
  },
  goLiveDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.white,
  },
  goLiveText: {
    color: Colors.white,
    fontSize: Typography.lg,
    fontWeight: '900',
    letterSpacing: 3,
  },

  // Live
  liveCameraContainer: {
    flex: 1,
  },
  liveTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    gap: Spacing.sm,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.liveRed,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    gap: 4,
  },
  liveBadgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.white,
  },
  liveBadgeText: {
    color: Colors.white,
    fontSize: Typography.xs,
    fontWeight: '900',
    letterSpacing: 1,
  },
  timerBadge: {
    backgroundColor: Colors.overlayDark,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  timerText: {
    color: Colors.white,
    fontSize: Typography.sm,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  viewersBadge: {
    backgroundColor: Colors.overlayDark,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  viewersText: {
    color: Colors.white,
    fontSize: Typography.sm,
    fontWeight: '600',
  },
  liveControl: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.overlayMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveControlIcon: {
    fontSize: 20,
  },
  liveTitleContainer: {
    position: 'absolute',
    bottom: 160,
    left: Spacing.base,
    right: 60,
  },
  liveTitle: {
    color: Colors.white,
    fontSize: Typography.lg,
    fontWeight: '700',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  liveCategory: {
    color: Colors.gray800,
    fontSize: Typography.sm,
    marginTop: 2,
  },
  liveStats: {
    position: 'absolute',
    bottom: 100,
    left: Spacing.base,
    right: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.overlayDark,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
  },
  liveStat: {
    flex: 1,
    alignItems: 'center',
  },
  liveStatNumber: {
    color: Colors.white,
    fontSize: Typography.lg,
    fontWeight: '800',
  },
  liveStatLabel: {
    color: Colors.gray600,
    fontSize: Typography.xs,
    marginTop: 2,
  },
  liveStatDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.gray400,
  },
  endStreamButton: {
    position: 'absolute',
    left: Spacing.base,
    right: Spacing.base,
  },
  endStreamInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.overlayDark,
    borderWidth: 1.5,
    borderColor: Colors.liveRed,
    borderRadius: BorderRadius.xl,
    paddingVertical: Spacing.base,
    gap: Spacing.sm,
  },
  endStreamDot: {
    width: 10,
    height: 10,
    borderRadius: 2,
    backgroundColor: Colors.liveRed,
  },
  endStreamText: {
    color: Colors.liveRed,
    fontSize: Typography.base,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
