import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { NewsArticle } from '../types/civic';
import { NewsCoverBanner } from './NewsCoverBanner';
import { VerificationBar } from './VerificationBar';

interface NewsCardProps {
  article: NewsArticle;
  userArea: string;
  isUserVerified: boolean;
  onVote: (newsId: string, choice: 'verified' | 'misleading') => void;
  onOpenFull: (article: NewsArticle) => void;
}

export function NewsCard({
  article,
  userArea,
  isUserVerified,
  onVote,
  onOpenFull,
}: NewsCardProps) {
  return (
    <View style={styles.card}>
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => onOpenFull(article)}
        style={styles.touchArea}
      >
        <NewsCoverBanner
          themeKey={article.imageUri}
          category={article.category}
          location={article.location}
        />

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <MaterialCommunityIcons
              name="map-marker-outline"
              size={14}
              color={COLORS.primary}
            />
            <Text style={styles.metaText}>{article.location}</Text>
          </View>
          <View style={styles.metaItem}>
            <MaterialCommunityIcons
              name="clock-outline"
              size={13}
              color={COLORS.muted}
            />
            <Text style={styles.metaText}>{article.publishedTime}</Text>
          </View>
        </View>

        <Text style={styles.headline}>{article.headline}</Text>
        <Text style={styles.summary} numberOfLines={2}>
          {article.summary}
        </Text>

        <View style={styles.readMoreRow}>
          <Text style={styles.sourceText}>Source: {article.source}</Text>
          <Text style={styles.readFullLink}>Read full news</Text>
        </View>
      </TouchableOpacity>

      <VerificationBar
        verifiedVotes={article.verifiedVotes}
        misleadingVotes={article.misleadingVotes}
        newsLocation={article.location}
        userArea={userArea}
        isUserVerified={isUserVerified}
        userVote={article.userVote}
        onVote={(choice) => onVote(article.id, choice)}
        compact
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: 10,
  },
  touchArea: {
    gap: 8,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11.5,
    color: COLORS.muted,
    fontWeight: '600',
  },
  headline: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.ink,
    lineHeight: 22,
  },
  summary: {
    fontSize: 13,
    color: COLORS.inkSecondary,
    lineHeight: 19,
  },
  readMoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 2,
  },
  sourceText: {
    fontSize: 11.5,
    color: COLORS.muted,
    fontWeight: '500',
  },
  readFullLink: {
    fontSize: 12.5,
    color: COLORS.primary,
    fontWeight: '700',
  },
});
