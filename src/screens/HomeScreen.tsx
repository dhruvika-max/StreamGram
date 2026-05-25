import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
  Animated,
  RefreshControl,
  Dimensions,
  ImageBackground,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '../utils/theme';
import {
  MOCK_USERS,
  MOCK_STREAMS,
  MOCK_POSTS,
  formatCount,
  User,
  Stream,
  Post,
} from '../utils/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ─── Stories Bar ────────────────────────────────────────────────────────────
const StoryItem = ({ user, onPress }: { user: User; onPress: () => void }) => (
  <TouchableOpacity style={styles.storyItem} onPress={onPress} activeOpacity={0.8}>
    <LinearGradient
      colors={user.isLive ? Colors.liveGradient : Colors.instagramGradient}
      style={styles.storyRing}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
    >
      <View style={styles.storyAvatarWrapper}>
        <Image source={{ uri: user.avatar }} style={styles.storyAvatar} />
        {user.isLive && (
          <View style={styles.liveIndicator}>
            <Text style={styles.liveIndicatorText}>LIVE</Text>
          </View>
        )}
      </View>
    </LinearGradient>
    <Text style={styles.storyUsername} numberOfLines={1}>
      {user.username.split('_')[0]}
    </Text>
    {user.isLive && user.viewerCount && (
      <Text style={styles.storyViewers}>{formatCount(user.viewerCount)}</Text>
    )}
  </TouchableOpacity>
);

// ─── Stream Card ────────────────────────────────────────────────────────────
const StreamCard = ({ stream, onPress }: { stream: Stream; onPress: () => void }) => (
  <TouchableOpacity
    style={styles.streamCard}
    onPress={onPress}
    activeOpacity={0.9}
  >
    <ImageBackground
      source={{ uri: stream.thumbnail }}
      style={styles.streamThumbnail}
      imageStyle={styles.streamThumbnailImage}
    >
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.85)']}
        style={styles.streamGradient}
      >
        {stream.isLive ? (
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveBadgeText}>LIVE</Text>
          </View>
        ) : (
          <View style={styles.vodBadge}>
            <Text style={styles.vodBadgeText}>▶ REPLAY</Text>
          </View>
        )}

        <View style={styles.streamCardBottom}>
          <View style={styles.streamCardUser}>
            <Image source={{ uri: stream.user.avatar }} style={styles.streamCardAvatar} />
            <View style={styles.streamCardUserInfo}>
              <Text style={styles.streamCardUsername}>{stream.user.displayName}</Text>
              <Text style={styles.streamCardTitle} numberOfLines={1}>{stream.title}</Text>
            </View>
          </View>
          <View style={styles.streamCardStats}>
            <Text style={styles.streamViewers}>👁 {formatCount(stream.viewerCount)}</Text>
            <Text style={styles.streamCategory}>{stream.category}</Text>
          </View>
        </View>
      </LinearGradient>
    </ImageBackground>
  </TouchableOpacity>
);

// ─── Post Card ───────────────────────────────────────────────────────────────
const PostCard = ({ post }: { post: Post }) => {
  const [liked, setLiked] = useState(post.isLiked);
  const [saved, setSaved] = useState(post.isSaved);
  const [likeCount, setLikeCount] = useState(post.likes);
  const scale = useRef(new Animated.Value(1)).current;

  const handleLike = () => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 1.3, duration: 100, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
    setLiked(prev => {
      setLikeCount(c => prev ? c - 1 : c + 1);
      return !prev;
    });
  };

  return (
    <View style={styles.postCard}>
      {/* Header */}
      <View style={styles.postHeader}>
        <View style={styles.postHeaderLeft}>
          <LinearGradient
            colors={Colors.instagramGradient}
            style={styles.postAvatarRing}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0 }}
          >
            <Image source={{ uri: post.user.avatar }} style={styles.postAvatar} />
          </LinearGradient>
          <View style={styles.postHeaderInfo}>
            <View style={styles.postHeaderNameRow}>
              <Text style={styles.postUsername}>{post.user.username}</Text>
              {post.user.isVerified && <Text style={styles.verifiedBadge}> ✓</Text>}
            </View>
            <Text style={styles.postTimestamp}>{post.timestamp} ago</Text>
          </View>
        </View>
        <TouchableOpacity>
          <Text style={styles.moreButton}>•••</Text>
        </TouchableOpacity>
      </View>

      {/* Image */}
      <Image
        source={{ uri: post.imageUrl }}
        style={styles.postImage}
        resizeMode="cover"
      />

      {/* Actions */}
      <View style={styles.postActions}>
        <View style={styles.postActionsLeft}>
          <TouchableOpacity onPress={handleLike} style={styles.actionButton}>
            <Animated.Text
              style={[styles.actionIcon, { transform: [{ scale }] }]}
            >
              {liked ? '❤️' : '🤍'}
            </Animated.Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>💬</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>✈️</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => setSaved(s => !s)}>
          <Text style={styles.actionIcon}>{saved ? '🔖' : '🏷️'}</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.postStats}>
        <Text style={styles.likeCount}>{formatCount(likeCount)} likes</Text>
        <View style={styles.postCaption}>
          <Text style={styles.postCaptionUsername}>{post.user.username} </Text>
          <Text style={styles.postCaptionText}>{post.caption}</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.viewComments}>View all {formatCount(post.comments)} comments</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ─── Main Screen ─────────────────────────────────────────────────────────────
export default function HomeScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);
  const liveUsers = MOCK_USERS.filter(u => u.isLive);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerLogo}>StreamGram</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={styles.headerButtonIcon}>❤️</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={styles.headerButtonIcon}>💬</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors.pink}
          />
        }
      >
        {/* Stories */}
        <View style={styles.storiesSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {/* Add Story */}
            <TouchableOpacity style={styles.addStoryItem}>
              <View style={styles.addStoryAvatar}>
                <Image
                  source={{ uri: 'https://i.pravatar.cc/150?img=20' }}
                  style={styles.addStoryImg}
                />
                <View style={styles.addStoryIcon}>
                  <Text style={styles.addStoryIconText}>+</Text>
                </View>
              </View>
              <Text style={styles.storyUsername}>Your Story</Text>
            </TouchableOpacity>

            {/* Live Users First */}
            {liveUsers.map(user => (
              <StoryItem
                key={user.id}
                user={user}
                onPress={() => navigation.navigate('WatchStream', { stream: MOCK_STREAMS.find(s => s.user.id === user.id) })}
              />
            ))}

            {/* Offline Users */}
            {MOCK_USERS.filter(u => !u.isLive).map(user => (
              <StoryItem
                key={user.id}
                user={user}
                onPress={() => {}}
              />
            ))}
          </ScrollView>
        </View>

        {/* Live Now Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.liveNowDot} />
              <Text style={styles.sectionTitle}>Live Now</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Explore')}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {MOCK_STREAMS.filter(s => s.isLive).map(stream => (
              <StreamCard
                key={stream.id}
                stream={stream}
                onPress={() => navigation.navigate('WatchStream', { stream })}
              />
            ))}
          </ScrollView>
        </View>

        {/* Feed */}
        <View style={styles.feedDivider} />
        {MOCK_POSTS.map(post => (
          <PostCard key={post.id} post={post} />
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.gray300,
  },
  headerLogo: {
    fontSize: Typography['2xl'],
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: -0.5,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 4,
  },
  headerButton: {
    padding: Spacing.sm,
  },
  headerButtonIcon: {
    fontSize: 22,
  },

  // Stories
  storiesSection: {
    paddingVertical: Spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.gray300,
  },
  addStoryItem: {
    alignItems: 'center',
    marginLeft: Spacing.base,
    marginRight: Spacing.sm,
    width: 70,
  },
  addStoryAvatar: {
    position: 'relative',
    width: 64,
    height: 64,
    marginBottom: 6,
  },
  addStoryImg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: Colors.gray300,
  },
  addStoryIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.background,
  },
  addStoryIconText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 18,
  },
  storyItem: {
    alignItems: 'center',
    marginHorizontal: 6,
    width: 70,
  },
  storyRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
    padding: 2.5,
    marginBottom: 6,
  },
  storyAvatarWrapper: {
    flex: 1,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: Colors.background,
    overflow: 'hidden',
    position: 'relative',
  },
  storyAvatar: {
    width: '100%',
    height: '100%',
  },
  liveIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.liveRed,
    alignItems: 'center',
    paddingVertical: 1,
  },
  liveIndicatorText: {
    color: Colors.white,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  storyUsername: {
    color: Colors.gray700,
    fontSize: Typography.xs,
    textAlign: 'center',
  },
  storyViewers: {
    color: Colors.gray500,
    fontSize: 9,
    textAlign: 'center',
  },

  // Stream Cards
  section: {
    marginTop: Spacing.base,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.sm,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveNowDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.liveRed,
  },
  sectionTitle: {
    color: Colors.white,
    fontSize: Typography.md,
    fontWeight: '700',
  },
  seeAll: {
    color: Colors.blue,
    fontSize: Typography.sm,
    fontWeight: '600',
  },
  streamCard: {
    width: 200,
    height: 280,
    marginLeft: Spacing.base,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  streamThumbnail: {
    flex: 1,
  },
  streamThumbnailImage: {
    borderRadius: BorderRadius.lg,
  },
  streamGradient: {
    flex: 1,
    justifyContent: 'space-between',
    padding: Spacing.sm,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.liveRed,
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
    gap: 4,
  },
  liveDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: Colors.white,
  },
  liveBadgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  vodBadge: {
    backgroundColor: Colors.overlayDark,
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  },
  vodBadgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  streamCardBottom: {
    gap: Spacing.xs,
  },
  streamCardUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  streamCardAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
  streamCardUserInfo: {
    flex: 1,
  },
  streamCardUsername: {
    color: Colors.white,
    fontSize: Typography.sm,
    fontWeight: '700',
  },
  streamCardTitle: {
    color: Colors.gray800,
    fontSize: Typography.xs,
  },
  streamCardStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  streamViewers: {
    color: Colors.gray800,
    fontSize: Typography.xs,
  },
  streamCategory: {
    color: Colors.pink,
    fontSize: Typography.xs,
    fontWeight: '600',
  },

  // Post Card
  feedDivider: {
    height: 8,
    backgroundColor: Colors.gray200,
    marginVertical: Spacing.md,
  },
  postCard: {
    marginBottom: Spacing.xs,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
  },
  postHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  postAvatarRing: {
    width: 42,
    height: 42,
    borderRadius: 21,
    padding: 2,
  },
  postAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
    borderWidth: 2,
    borderColor: Colors.background,
  },
  postHeaderInfo: {},
  postHeaderNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postUsername: {
    color: Colors.white,
    fontSize: Typography.base,
    fontWeight: '700',
  },
  verifiedBadge: {
    color: Colors.blue,
    fontSize: Typography.sm,
  },
  postTimestamp: {
    color: Colors.gray500,
    fontSize: Typography.xs,
  },
  moreButton: {
    color: Colors.white,
    fontSize: Typography.base,
    letterSpacing: 1,
  },
  postImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
  },
  postActionsLeft: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  actionButton: {
    padding: 2,
  },
  actionIcon: {
    fontSize: 24,
  },
  postStats: {
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.base,
  },
  likeCount: {
    color: Colors.white,
    fontSize: Typography.base,
    fontWeight: '700',
    marginBottom: 4,
  },
  postCaption: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 4,
  },
  postCaptionUsername: {
    color: Colors.white,
    fontSize: Typography.base,
    fontWeight: '700',
  },
  postCaptionText: {
    color: Colors.white,
    fontSize: Typography.base,
    flex: 1,
  },
  viewComments: {
    color: Colors.gray500,
    fontSize: Typography.base,
  },
});
