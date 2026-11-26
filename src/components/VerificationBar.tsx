import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { VoteChoice } from '../types/civic';

interface VerificationBarProps {
  verifiedVotes: number;
  misleadingVotes: number;
  newsLocation: string;
  userArea: string;
  isUserVerified: boolean;
  userVote: VoteChoice;
  onVote: (choice: 'verified' | 'misleading') => void;
  compact?: boolean;
}

export function VerificationBar({
  verifiedVotes,
  misleadingVotes,
  newsLocation,
  userArea,
  isUserVerified,
  userVote,
  onVote,
  compact = false,
}: VerificationBarProps) {
  const total = verifiedVotes + misleadingVotes;
  const verifiedPct = total > 0 ? Math.round((verifiedVotes / total) * 100) : 50;
  const misleadingPct = 100 - verifiedPct;

  const canVote =
    isUserVerified &&
    newsLocation.trim().toLowerCase() === userArea.trim().toLowerCase();

  return (
    <View style={[styles.container, compact && styles.containerCompact]}>
      <View style={styles.headerRow}>
        <View style={styles.titleRow}>
          <MaterialCommunityIcons
            name="shield-check"
            size={15}
            color={COLORS.primary}
          />
          <Text style={styles.headerTitle}>
            Automatic Verification ({total} area votes)
          </Text>
        </View>
        <Text style={styles.pctSummary}>
          <Text style={styles.verifiedText}>{verifiedPct}% Verified</Text>
          {' · '}
          <Text style={styles.misleadingText}>{misleadingPct}% Misleading</Text>
        </Text>
      </View>

      {/* Split percentage bar */}
      <View style={styles.track}>
        <View style={[styles.verifiedFill, { width: `${verifiedPct}%` }]} />
        <View style={[styles.misleadingFill, { width: `${misleadingPct}%` }]} />
      </View>

      {/* Primary voting buttons or area-lock notice */}
      {canVote ? (
        <View style={styles.voteRow}>
          <TouchableOpacity
            style={[
              styles.voteBtn,
              styles.verifiedBtn,
              userVote === 'verified' && styles.verifiedBtnActive,
            ]}
            onPress={() => onVote('verified')}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons
              name={userVote === 'verified' ? 'check-decagram' : 'check-circle-outline'}
              size={16}
              color={userVote === 'verified' ? COLORS.white : COLORS.primary}
            />
            <Text
              style={[
                styles.voteBtnText,
                { color: userVote === 'verified' ? COLORS.white : COLORS.primary },
              ]}
            >
              Verified ({verifiedVotes})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.voteBtn,
              styles.misleadingBtn,
              userVote === 'misleading' && styles.misleadingBtnActive,
            ]}
            onPress={() => onVote('misleading')}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons
              name={userVote === 'misleading' ? 'alert-octagon' : 'alert-circle-outline'}
              size={16}
              color={userVote === 'misleading' ? COLORS.white : COLORS.alertRed}
            />
            <Text
              style={[
                styles.voteBtnText,
                { color: userVote === 'misleading' ? COLORS.white : COLORS.alertRed },
              ]}
            >
              Misleading ({misleadingVotes})
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.lockBox}>
          <MaterialCommunityIcons name="lock-outline" size={14} color={COLORS.muted} />
          <Text style={styles.lockText}>
            {isUserVerified
              ? `Area-locked: Only verified citizens of ${newsLocation} can cast primary votes.`
              : 'Complete NID / Birth Certificate verification to cast area votes.'}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 8,
  },
  containerCompact: {
    padding: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  pctSummary: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.muted,
    fontVariant: ['tabular-nums'],
  },
  verifiedText: {
    color: COLORS.primary,
  },
  misleadingText: {
    color: COLORS.alertRed,
  },
  track: {
    height: 8,
    borderRadius: RADIUS.pill,
    overflow: 'hidden',
    flexDirection: 'row',
    backgroundColor: COLORS.border,
  },
  verifiedFill: {
    backgroundColor: COLORS.primary,
    height: '100%',
  },
  misleadingFill: {
    backgroundColor: COLORS.alertRed,
    height: '100%',
  },
  voteRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 2,
  },
  voteBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
  },
  verifiedBtn: {
    backgroundColor: COLORS.primarySoft,
    borderColor: COLORS.primaryBorder,
  },
  verifiedBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  misleadingBtn: {
    backgroundColor: COLORS.alertRedSoft,
    borderColor: COLORS.alertRedBorder,
  },
  misleadingBtnActive: {
    backgroundColor: COLORS.alertRed,
    borderColor: COLORS.alertRed,
  },
  voteBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  lockBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: 2,
  },
  lockText: {
    flex: 1,
    fontSize: 11.5,
    color: COLORS.muted,
    lineHeight: 16,
  },
});
