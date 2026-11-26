import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../theme/tokens';

interface NewsCoverBannerProps {
  themeKey: string;
  category: string;
  location: string;
  tall?: boolean;
}

const THEME_MAP: Record<
  string,
  { bg: string; badgeBg: string; icon: string; accent: string }
> = {
  transit: {
    bg: '#0E4E3B',
    badgeBg: '#166D53',
    icon: 'train-variant',
    accent: '#A7F3D0',
  },
  utility: {
    bg: '#7F1D1D',
    badgeBg: '#991B1B',
    icon: 'water-alert-outline',
    accent: '#FECACA',
  },
  drainage: {
    bg: '#0F4C5C',
    badgeBg: '#156175',
    icon: 'waves',
    accent: '#BAE6FD',
  },
  education: {
    bg: '#1E3A8A',
    badgeBg: '#1D4ED8',
    icon: 'flask-outline',
    accent: '#BFDBFE',
  },
};

export function NewsCoverBanner({
  themeKey,
  category,
  location,
  tall = false,
}: NewsCoverBannerProps) {
  const theme = THEME_MAP[themeKey] ?? THEME_MAP.transit;

  return (
    <View style={[styles.banner, { backgroundColor: theme.bg }, tall && styles.tall]}>
      <View style={styles.decorCircleLarge} />
      <View style={styles.decorCircleSmall} />

      <View style={styles.topRow}>
        <View style={[styles.categoryChip, { backgroundColor: theme.badgeBg }]}>
          <Text style={styles.categoryText}>{category}</Text>
        </View>
        <View style={styles.noCommentPill}>
          <MaterialCommunityIcons
            name="comment-off-outline"
            size={12}
            color={COLORS.white}
          />
          <Text style={styles.noCommentText}>No comments</Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.iconCircle}>
          <MaterialCommunityIcons
            name={theme.icon as keyof typeof MaterialCommunityIcons.glyphMap}
            size={tall ? 30 : 24}
            color={theme.accent}
          />
        </View>
        <View style={styles.locWrap}>
          <Text style={styles.locCaption}>Verified Region Feed</Text>
          <Text style={styles.locText}>{location}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 112,
    borderRadius: RADIUS.md,
    padding: 12,
    justifyContent: 'space-between',
    overflow: 'hidden',
    position: 'relative',
  },
  tall: {
    height: 152,
    padding: 14,
  },
  decorCircleLarge: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.06)',
    right: -32,
    top: -40,
  },
  decorCircleSmall: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.08)',
    right: 48,
    bottom: -24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryChip: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  categoryText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  noCommentPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.28)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
  },
  noCommentText: {
    color: COLORS.white,
    fontSize: 10.5,
    fontWeight: '600',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locWrap: {
    flex: 1,
  },
  locCaption: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 10.5,
    fontWeight: '500',
  },
  locText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '700',
  },
});
