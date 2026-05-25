import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';

import { Colors, Typography, Spacing, BorderRadius } from '../utils/theme';
import { MOCK_STREAMS, CATEGORIES } from '../utils/mockData';

const { width } = Dimensions.get('window');

export default function ExploreScreen({ navigation }: any) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredStreams =
    selectedCategory === 'all'
      ? MOCK_STREAMS
      : MOCK_STREAMS.filter(
          s => s.category.toLowerCase() === selectedCategory
        );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Explore</Text>

      <TextInput
        placeholder="Search creators or streams..."
        placeholderTextColor={Colors.gray500}
        style={styles.searchInput}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categories}
      >
        {CATEGORIES.map(category => (
          <TouchableOpacity
            key={category.id}
            onPress={() => setSelectedCategory(category.id)}
            style={[
              styles.categoryChip,
              selectedCategory === category.id &&
                styles.categoryChipActive,
            ]}
          >
            <Text style={styles.categoryText}>
              {category.icon} {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.grid}>
        {filteredStreams.map(stream => (
          <TouchableOpacity
            key={stream.id}
            style={styles.card}
            activeOpacity={0.9}
            onPress={() =>
              navigation.navigate('WatchStream', { stream })
            }
          >
            <Image
              source={{ uri: stream.thumbnail }}
              style={styles.thumbnail}
            />

            <View style={styles.liveBadge}>
              <Text style={styles.liveText}>LIVE</Text>
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.title} numberOfLines={1}>
                {stream.title}
              </Text>

              <Text style={styles.viewers}>
                👁 {stream.viewerCount}
              </Text>
            </View>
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
  },

  searchInput: {
    backgroundColor: Colors.gray200,
    margin: Spacing.base,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.base,
    paddingVertical: 14,
    color: Colors.white,
  },

  categories: {
    paddingLeft: Spacing.base,
    marginBottom: Spacing.base,
  },

  categoryChip: {
    backgroundColor: Colors.gray200,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: BorderRadius.full,
    marginRight: 10,
  },

  categoryChipActive: {
    backgroundColor: Colors.pink,
  },

  categoryText: {
    color: Colors.white,
    fontWeight: '600',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
  },

  card: {
    width: width * 0.44,
    marginBottom: Spacing.base,
  },

  thumbnail: {
    width: '100%',
    height: 240,
    borderRadius: BorderRadius.lg,
  },

  liveBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: Colors.liveRed,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },

  liveText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 12,
  },

  cardFooter: {
    marginTop: 8,
  },

  title: {
    color: Colors.white,
    fontWeight: '700',
  },

  viewers: {
    color: Colors.gray600,
    marginTop: 2,
  },
});