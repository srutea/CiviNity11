import React from 'react';
import {
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { NewsArticle } from '../types/civic';
import { NewsCoverBanner } from './NewsCoverBanner';
import { VerificationBar } from './VerificationBar';

interface NewsModalProps {
  article: NewsArticle | null;
  userArea: string;
  isUserVerified: boolean;
  onVote: (newsId: string, choice: 'verified' | 'misleading') => void;
  onClose: () => void;
}

export function NewsModal({
  article,
  userArea,
  isUserVerified,
  onVote,
  onClose,
}: NewsModalProps) {
  if (!article) return null;

  return (
    <Modal visible={Boolean(article)} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.backBtn}>
            <MaterialCommunityIcons name="arrow-left" size={22} color={COLORS.ink} />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>National News Portal</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView contentContainerStyle={styles.body}>
          <NewsCoverBanner
            themeKey={article.imageUri}
            category={article.category}
            location={article.location}
            tall
          />

          <View style={styles.metaGrid}>
            <View style={styles.metaChip}>
              <MaterialCommunityIcons
                name="map-marker-outline"
                size={14}
                color={COLORS.primary}
              />
              <Text style={styles.metaChipText}>{article.location}</Text>
            </View>
            <View style={styles.metaChip}>
              <MaterialCommunityIcons
                name="clock-outline"
                size={14}
                color={COLORS.muted}
              />
              <Text style={styles.metaChipText}>{article.publishedTime}</Text>
            </View>
          </View>

          <Text style={styles.headline}>{article.headline}</Text>
          <Text style={styles.source}>Published by: {article.source}</Text>

          <Text style={styles.fullText}>{article.fullNews}</Text>

          <VerificationBar
            verifiedVotes={article.verifiedVotes}
            misleadingVotes={article.misleadingVotes}
            newsLocation={article.location}
            userArea={userArea}
            isUserVerified={isUserVerified}
            userVote={article.userVote}
            onVote={(choice) => onVote(article.id, choice)}
          />

          {/* Explicit No Comment Section Policy */}
          <View style={styles.noCommentsCard}>
            <MaterialCommunityIcons
              name="comment-off-outline"
              size={20}
              color={COLORS.muted}
            />
            <View style={styles.noCommentsTextCol}>
              <Text style={styles.noCommentsTitle}>No Comment Section</Text>
              <Text style={styles.noCommentsDesc}>
                Public comments are disabled on news articles to prevent rumor amplification. Only verified residents of {article.location} vote Verified or Misleading.
              </Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: 12,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  backText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.ink,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.ink,
  },
  headerSpacer: {
    width: 48,
  },
  body: {
    padding: SPACING.lg,
    gap: 14,
    paddingBottom: 36,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  metaChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  headline: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.ink,
    lineHeight: 28,
  },
  source: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.primary,
  },
  fullText: {
    fontSize: 15,
    color: COLORS.inkSecondary,
    lineHeight: 23,
  },
  noCommentsCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
  },
  noCommentsTextCol: {
    flex: 1,
    gap: 2,
  },
  noCommentsTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.ink,
  },
  noCommentsDesc: {
    fontSize: 12,
    color: COLORS.muted,
    lineHeight: 17,
  },
});
