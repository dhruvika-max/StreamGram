import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';

import { Colors, Typography, Spacing, BorderRadius } from '../utils/theme';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=20' }}
          style={styles.avatar}
        />

        <Text style={styles.name}>Dhruvika</Text>
        <Text style={styles.username}>@dhruvika.dev</Text>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>24K</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statNumber}>120</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statNumber}>98</Text>
            <Text style={styles.statLabel}>Streams</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {[1,2,3,4,5,6].map(item => (
          <Image
            key={item}
            source={{
              uri: `https://picsum.photos/300/300?random=${item}`,
            }}
            style={styles.gridImage}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },

  name: {
    color: Colors.white,
    fontSize: Typography.xl,
    fontWeight: '800',
    marginTop: 12,
  },

  username: {
    color: Colors.gray600,
    marginTop: 4,
  },

  statsRow: {
    flexDirection: 'row',
    marginTop: 24,
  },

  stat: {
    alignItems: 'center',
    marginHorizontal: 20,
  },

  statNumber: {
    color: Colors.white,
    fontSize: Typography.lg,
    fontWeight: '800',
  },

  statLabel: {
    color: Colors.gray600,
    marginTop: 4,
  },

  editButton: {
    marginTop: 24,
    backgroundColor: Colors.pink,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: BorderRadius.full,
  },

  editText: {
    color: Colors.white,
    fontWeight: '700',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  gridImage: {
    width: width / 3,
    height: width / 3,
  },
});