import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';

import { Colors, Typography, Spacing } from '../utils/theme';

const notifications = [
  {
    id: '1',
    user: 'alex_live',
    text: 'started a live stream',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: '2',
    user: 'gaming_pro',
    text: 'liked your post',
    avatar: 'https://i.pravatar.cc/150?img=2',
  },
  {
    id: '3',
    user: 'music_vibes',
    text: 'followed you',
    avatar: 'https://i.pravatar.cc/150?img=3',
  },
];

export default function NotificationsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Notifications</Text>

      <ScrollView>
        {notifications.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.notificationCard}
          >
            <Image
              source={{ uri: item.avatar }}
              style={styles.avatar}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.text}>
                <Text style={styles.username}>
                  {item.user}
                </Text>{' '}
                {item.text}
              </Text>
            </View>

            <View style={styles.dot} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: 60,
  },

  header: {
    color: Colors.white,
    fontSize: Typography['2xl'],
    fontWeight: '800',
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.lg,
  },

  notificationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.base,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.gray300,
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginRight: Spacing.base,
  },

  username: {
    color: Colors.white,
    fontWeight: '700',
  },

  text: {
    color: Colors.gray700,
    fontSize: Typography.base,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.pink,
  },
});