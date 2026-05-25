import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Image,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '../utils/theme';
import { formatCount, MOCK_COMMENTS, MOCK_USERS, Comment } from '../utils/mockData';

const { width: W, height: H } = Dimensions.get('window');

// ─── Floating Gift ────────────────────────────────────────────────────────────
const FloatingGift = ({ emoji, x }: { emoji: string; x: number }) => {
  const anim = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(anim, {
        toValue: -200,
        duration: 2500,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(1500),
        Animated.timing(opacity, { toValue: 0, duration: 1000, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.floatingGift,
        { left: x, transform: [{ translateY: anim }], opacity },
      ]}
    >
      <Text style={styles.floatingGiftEmoji}>{emoji}</Text>
    </Animated.View>
  );
};

// ─── Comment Bubble ───────────────────────────────────────────────────────────
const CommentBubble = ({ comment, isNew }: { comment: Comment; isNew?: boolean }) => {
  const slideIn = useRef(new Animated.Value(isNew ? 30 : 0)).current;
  const opacity = useRef(new Animated.Value(isNew ? 0 : 1)).current;

  useEffect(() => {
    if (isNew) {
      Animated.parallel([
        Animated.timing(slideIn, { toValue: 0, duration: 300, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
    }
  }, []);

  return (
    <Animated.View
      style={[
        styles.commentBubble,
        { transform: [{ translateY: slideIn }], opacity },
      ]}
    >
      <Image source={{ uri: comment.user.avatar }} style={styles.commentAvatar} />
      <View style={styles.commentContent}>
        <Text style={styles.commentUsername}>{comment.user.username}</Text>
        <Text style={styles.commentText}>{comment.text}</Text>
      </View>
      {comment.likes > 0 && (
        <View style={styles.commentLikes}>
          <Text style={styles.commentLikeIcon}>❤️</Text>
          <Text style={styles.commentLikeCount}>{comment.likes}</Text>
        </View>
      )}
    </Animated.View>
  );
};

// ─── Reaction Buttons ─────────────────────────────────────────────────────────
const REACTIONS = ['❤️', '🔥', '😍', '👏', '💎', '🎉'];

const ReactionButton = ({ emoji, onPress }: { emoji: string; onPress: () => void }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 1.5, duration: 100, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
    onPress();
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <Animated.Text style={[styles.reactionEmoji, { transform: [{ scale }] }]}>
        {emoji}
      </Animated.Text>
    </TouchableOpacity>
  );
};

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function WatchStreamScreen({ navigation, route }: any) {
  const { stream } = route.params || { stream: null };
  const insets = useSafeAreaInsets();

  const [comments, setComments] = useState<Comment[]>(MOCK_COMMENTS);
  const [commentText, setCommentText] = useState('');
  const [isFollowing, setIsFollowing] = useState(false);
  const [likeCount, setLikeCount] = useState(stream?.likeCount || 12400);
  const [viewerCount, setViewerCount] = useState(stream?.viewerCount || 3420);
  const [gifts, setGifts] = useState<{ id: string; emoji: string; x: number }[]>([]);
  const [showReactions, setShowReactions] = useState(false);
  const [chatVisible, setChatVisible] = useState(true);
  const commentsRef = useRef<FlatList>(null);
  const doubleTapRef = useRef<number>(0);

  // Simulate live viewer count
  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(c => c + Math.floor(Math.random() * 10 - 3));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Simulate incoming comments
  useEffect(() => {
    const addRandomComment = () => {
      const randomUser = MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)];
      const texts = [
        '🔥🔥🔥',
        'Amazing stream!',
        'Love this! ❤️',
        'Can you do a shoutout?',
        'First time here, love it!',
        '👏👏👏',
        'This is incredible',
        'LFG!! 🚀',
      ];
      const newComment: Comment = {
        id: Date.now().toString(),
        user: randomUser,
        text: texts[Math.floor(Math.random() * texts.length)],
        timestamp: new Date(),
        likes: 0,
      };
      setComments(prev => [...prev.slice(-20), { ...newComment, isNew: true }]);
      commentsRef.current?.scrollToEnd({ animated: true });
    };

    const interval = setInterval(addRandomComment, 4000);
    return () => clearInterval(interval);
  }, []);

  const sendComment = () => {
    if (!commentText.trim()) return;
    const myUser = MOCK_USERS[0];
    const newComment: Comment = {
      id: Date.now().toString(),
      user: myUser,
      text: commentText.trim(),
      timestamp: new Date(),
      likes: 0,
    };
    setComments(prev => [...prev.slice(-20), newComment]);
    setCommentText('');
    setTimeout(() => commentsRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const handleDoubleTap = () => {
    const now = Date.now();
    if (now - doubleTapRef.current < 300) {
      setLikeCount(c => c + 1);
      spawnGift('❤️');
    }
    doubleTapRef.current = now;
  };

  const spawnGift = (emoji: string) => {
    const id = Date.now().toString();
    const x = Math.random() * (W - 80);
    setGifts(prev => [...prev, { id, emoji, x }]);
    setTimeout(() => setGifts(prev => prev.filter(g => g.id !== id)), 3000);
  };

  const headerOpacity = useRef(new Animated.Value(1)).current;

  return (
    <View style={styles.container}>
      {/* Video Background (placeholder) */}
      <TouchableOpacity
        activeOpacity={1}
        style={styles.videoContainer}
        onPress={handleDoubleTap}
      >
        <Image
          source={{ uri: stream?.thumbnail || 'https://picsum.photos/seed/live/400/800' }}
          style={styles.videoPlaceholder}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.5)', 'transparent', 'transparent', 'rgba(0,0,0,0.8)']}
          locations={[0, 0.3, 0.6, 1]}
          style={StyleSheet.absoluteFill}
        />
      </TouchableOpacity>

      {/* Floating Gifts */}
      {gifts.map(gift => (
        <FloatingGift key={gift.id} emoji={gift.emoji} x={gift.x} />
      ))}

      {/* Top Bar */}
      <Animated.View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
        {/* Left: Back + User Info */}
        <View style={styles.topLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          <Image
            source={{ uri: stream?.user?.avatar || 'https://i.pravatar.cc/150?img=1' }}
            style={styles.streamerAvatar}
          />

          <View style={styles.streamerInfo}>
            <View style={styles.streamerNameRow}>
              <Text style={styles.streamerName} numberOfLines={1}>
                {stream?.user?.displayName || 'Live Stream'}
              </Text>
              {stream?.user?.isVerified && (
                <Text style={styles.verifiedIcon}> ✓</Text>
              )}
            </View>
            <View style={styles.viewerBadge}>
              <View style={styles.viewerDot} />
              <Text style={styles.viewerCount}>{formatCount(viewerCount)} watching</Text>
            </View>
          </View>
        </View>

        {/* Right: Actions */}
        <View style={styles.topRight}>
          <TouchableOpacity
            style={[styles.followButton, isFollowing && styles.followingButton]}
            onPress={() => setIsFollowing(f => !f)}
          >
            <Text style={[styles.followButtonText, isFollowing && styles.followingText]}>
              {isFollowing ? 'Following' : 'Follow'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareButton}>
            <Text style={styles.shareIcon}>↗</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
            <Text style={styles.closeIcon}>✕</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Live Badge + Stats */}
      <View style={styles.streamStats}>
        <View style={styles.liveBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LIVE</Text>
        </View>
        <View style={styles.statBadge}>
          <Text style={styles.statText}>❤️ {formatCount(likeCount)}</Text>
        </View>
      </View>

      {/* Right Side Actions */}
      <View style={[styles.rightActions, { bottom: insets.bottom + 120 }]}>
        <TouchableOpacity style={styles.rightAction} onPress={() => setLikeCount(c => c + 1)}>
          <Text style={styles.rightActionIcon}>❤️</Text>
          <Text style={styles.rightActionLabel}>{formatCount(likeCount)}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.rightAction}
          onPress={() => setShowReactions(!showReactions)}
        >
          <Text style={styles.rightActionIcon}>🎁</Text>
          <Text style={styles.rightActionLabel}>Gift</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.rightAction}>
          <Text style={styles.rightActionIcon}>↗</Text>
          <Text style={styles.rightActionLabel}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.rightAction}
          onPress={() => setChatVisible(v => !v)}
        >
          <Text style={styles.rightActionIcon}>💬</Text>
          <Text style={styles.rightActionLabel}>{chatVisible ? 'Hide' : 'Chat'}</Text>
        </TouchableOpacity>
      </View>

      {/* Gift Reactions Panel */}
      {showReactions && (
        <View style={[styles.reactionsPanel, { bottom: insets.bottom + 200 }]}>
          {REACTIONS.map(emoji => (
            <ReactionButton
              key={emoji}
              emoji={emoji}
              onPress={() => {
                spawnGift(emoji);
                setShowReactions(false);
              }}
            />
          ))}
        </View>
      )}

      {/* Bottom: Chat + Input */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={[styles.bottomContainer, { paddingBottom: insets.bottom + 16 }]}
      >
        {/* Comments */}
        {chatVisible && (
          <FlatList
            ref={commentsRef}
            data={comments}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <CommentBubble comment={item} isNew={(item as any).isNew} />
            )}
            style={styles.commentsList}
            contentContainerStyle={styles.commentsContent}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={() => commentsRef.current?.scrollToEnd()}
          />
        )}

        {/* Input Row */}
        <View style={styles.inputRow}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/150?img=20' }}
            style={styles.inputAvatar}
          />
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Say something..."
              placeholderTextColor={Colors.gray500}
              value={commentText}
              onChangeText={setCommentText}
              onSubmitEditing={sendComment}
              returnKeyType="send"
              multiline={false}
            />
          </View>
          <TouchableOpacity onPress={sendComment} style={styles.sendButton}>
            <Text style={styles.sendIcon}>↑</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },

  // Video
  videoContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  videoPlaceholder: {
    width: '100%',
    height: '100%',
  },

  // Floating Gifts
  floatingGift: {
    position: 'absolute',
    bottom: 200,
    zIndex: 100,
  },
  floatingGiftEmoji: {
    fontSize: 40,
  },

  // Top Bar
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.sm,
    zIndex: 10,
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: Spacing.sm,
  },
  backButton: {
    padding: Spacing.xs,
  },
  backIcon: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: '600',
  },
  streamerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.liveRed,
  },
  streamerInfo: {
    flex: 1,
  },
  streamerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streamerName: {
    color: Colors.white,
    fontSize: Typography.base,
    fontWeight: '700',
    maxWidth: 120,
  },
  verifiedIcon: {
    color: Colors.blue,
    fontSize: Typography.sm,
  },
  viewerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.liveRed,
  },
  viewerCount: {
    color: Colors.gray700,
    fontSize: Typography.xs,
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  followButton: {
    backgroundColor: Colors.liveRed,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  followingButton: {
    backgroundColor: Colors.gray400,
  },
  followButtonText: {
    color: Colors.white,
    fontSize: Typography.sm,
    fontWeight: '700',
  },
  followingText: {
    color: Colors.gray800,
  },
  shareButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.overlayMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareIcon: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.overlayMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },

  // Stats
  streamStats: {
    position: 'absolute',
    top: 120,
    left: Spacing.base,
    flexDirection: 'row',
    gap: Spacing.sm,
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
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.white,
  },
  liveText: {
    color: Colors.white,
    fontSize: Typography.xs,
    fontWeight: '800',
    letterSpacing: 1,
  },
  statBadge: {
    backgroundColor: Colors.overlayDark,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  statText: {
    color: Colors.white,
    fontSize: Typography.xs,
    fontWeight: '600',
  },

  // Right Actions
  rightActions: {
    position: 'absolute',
    right: Spacing.base,
    alignItems: 'center',
    gap: Spacing.lg,
    zIndex: 10,
  },
  rightAction: {
    alignItems: 'center',
    gap: 4,
  },
  rightActionIcon: {
    fontSize: 28,
  },
  rightActionLabel: {
    color: Colors.white,
    fontSize: Typography.xs,
    fontWeight: '600',
    textShadowColor: Colors.black,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },

  // Reactions
  reactionsPanel: {
    position: 'absolute',
    right: Spacing.base,
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: Colors.overlayDark,
    borderRadius: BorderRadius.xl,
    padding: Spacing.sm,
    width: 120,
    gap: Spacing.sm,
    zIndex: 10,
  },
  reactionEmoji: {
    fontSize: 28,
  },

  // Bottom
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  commentsList: {
    maxHeight: H * 0.3,
    paddingHorizontal: Spacing.sm,
  },
  commentsContent: {
    paddingVertical: Spacing.sm,
  },
  commentBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3,
    gap: Spacing.xs,
  },
  commentAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  commentContent: {
    backgroundColor: Colors.overlayMedium,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
    maxWidth: W * 0.55,
  },
  commentUsername: {
    color: Colors.pink,
    fontSize: Typography.xs,
    fontWeight: '700',
  },
  commentText: {
    color: Colors.white,
    fontSize: Typography.sm,
  },
  commentLikes: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  commentLikeIcon: {
    fontSize: 12,
  },
  commentLikeCount: {
    color: Colors.gray700,
    fontSize: 10,
  },

  // Input
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.sm,
    gap: Spacing.sm,
  },
  inputAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  inputContainer: {
    flex: 1,
    backgroundColor: Colors.whiteTransparent20,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.base,
    paddingVertical: Platform.OS === 'ios' ? 10 : 6,
    borderWidth: 1,
    borderColor: Colors.whiteTransparent,
  },
  input: {
    color: Colors.white,
    fontSize: Typography.base,
    padding: 0,
    margin: 0,
  },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.pink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendIcon: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '800',
  },
});
