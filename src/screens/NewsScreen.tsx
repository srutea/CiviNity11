import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NewsCard } from '../components/NewsCard';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { NewsArticle } from '../types/civic';

interface NewsScreenProps {
  news: NewsArticle[];
  userArea: string;
  isUserVerified: boolean;
  onVoteNews: (newsId: string, choice: 'verified' | 'misleading') => void;
  onOpenNews: (article: NewsArticle) => void;
}

export function NewsScreen({
  news,
  userArea,
  isUserVerified,
  onVoteNews,
  onOpenNews,
}: NewsScreenProps) {
  const [filter, setFilter] = useState<'all' | 'area'>('all');

  const items =
    filter === 'area'
      ? news.filter(
          (n) => n.location.toLowerCase() === userArea.toLowerCase(),
        )
      : news;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.policyCard}>
        <MaterialCommunityIcons
          name="shield-account-outline"
          size={20}
          color={COLORS.primary}
        />
        <View style={styles.policyBody}>
          <Text style={styles.policyTitle}>
            Verified vs Misleading · Area Primary Voting
          </Text>
          <Text style={styles.policyText}>
            Primary votes are restricted to verified citizens from each news location. Comment sections are turned off across all articles.
          </Text>
        </View>
      </View>

      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[styles.chip, filter === 'all' && styles.chipActive]}
          onPress={() => setFilter('all')}
        >
          <Text style={[styles.chipText, filter === 'all' && styles.chipTextActive]}>
            All National ({news.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.chip, filter === 'area' && styles.chipActive]}
          onPress={() => setFilter('area')}
        >
          <Text style={[styles.chipText, filter === 'area' && styles.chipTextActive]}>
            My Area: {userArea}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.list}>
        {items.map((article) => (
          <NewsCard
            key={article.id}
            article={article}
            userArea={userArea}
            isUserVerified={isUserVerified}
            onVote={onVoteNews}
            onOpenFull={onOpenNews}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  content: {
    padding: SPACING.lg,
    gap: 12,
    paddingBottom: 32,
  },
  policyCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: COLORS.primarySoft,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    padding: 12,
  },
  policyBody: {
    flex: 1,
    gap: 2,
  },
  policyTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primaryDeep,
  },
  policyText: {
    fontSize: 12,
    color: COLORS.inkSecondary,
    lineHeight: 17,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  chipTextActive: {
    color: COLORS.white,
  },
  list: {
    gap: 12,
  },
});
