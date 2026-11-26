import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ModuleGrid } from '../components/ModuleGrid';
import { NewsCard } from '../components/NewsCard';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import {
  CitizenProfile,
  HomeModuleId,
  LocalProblemReport,
  NewsArticle,
  SchoolCollegeItem,
} from '../types/civic';

interface HomeScreenProps {
  profile: CitizenProfile;
  news: NewsArticle[];
  problems: LocalProblemReport[];
  schools: SchoolCollegeItem[];
  unreadNotifications: number;
  unreadChats: number;
  quizPoints: number;
  onSelectModule: (id: HomeModuleId) => void;
  onVoteNews: (newsId: string, choice: 'verified' | 'misleading') => void;
  onOpenNews: (article: NewsArticle) => void;
  onOpenProfile: () => void;
  onOpenAuth: () => void;
  onOpenSecurity: () => void;
  onSupportProblem: (id: string) => void;
}

export function HomeScreen({
  profile,
  news,
  problems,
  schools,
  unreadNotifications,
  unreadChats,
  quizPoints,
  onSelectModule,
  onVoteNews,
  onOpenNews,
  onOpenProfile,
  onOpenAuth,
  onOpenSecurity,
  onSupportProblem,
}: HomeScreenProps) {
  const [newsScope, setNewsScope] = useState<'area' | 'all'>('all');

  const visibleNews =
    newsScope === 'area'
      ? news.filter(
          (item) =>
            item.location.toLowerCase() === profile.wardArea.toLowerCase(),
        )
      : news;

  const topProblem = problems[0];
  const topSchool = schools[0];

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Citizen Identity & Secure Verification Strip */}
      <View style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <View style={styles.heroTextCol}>
            <View style={styles.verifiedRow}>
              <MaterialCommunityIcons
                name={profile.isVerified ? 'check-decagram' : 'account-clock-outline'}
                size={15}
                color="#A7F3D0"
              />
              <Text style={styles.verifiedCaption}>
                {profile.isVerified
                  ? `Verified Citizen · ${profile.docNumberMasked}`
                  : 'Unverified Guest · Register with NID'}
              </Text>
            </View>
            <Text style={styles.heroGreeting}>
              Welcome back, {profile.name.split(' ')[0]}
            </Text>
            <Text style={styles.heroAddress} numberOfLines={1}>
              Live Area: {profile.wardArea}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.profilePillBtn}
            onPress={onOpenProfile}
            activeOpacity={0.8}
          >
            <Text style={styles.profilePillText}>Profile</Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={16}
              color={COLORS.white}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.heroActionsRow}>
          <TouchableOpacity
            style={styles.heroActionChip}
            onPress={onOpenAuth}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons
              name="card-account-details-outline"
              size={14}
              color="#A7F3D0"
            />
            <Text style={styles.heroActionText}>NID / Birth Cert Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.heroActionChip}
            onPress={onOpenSecurity}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons
              name="shield-lock-outline"
              size={14}
              color="#A7F3D0"
            />
            <Text style={styles.heroActionText}>Security & Privacy</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 8-Module Main Home Grid */}
      <ModuleGrid
        unreadNotifications={unreadNotifications}
        unreadChats={unreadChats}
        onSelectModule={onSelectModule}
      />

      {/* National News Portal & Verified vs Misleading Section */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>National News Portal</Text>
            <Text style={styles.sectionSubtitle}>
              Area-locked Verified vs Misleading · No comments
            </Text>
          </View>
          <TouchableOpacity onPress={() => onSelectModule('news')}>
            <Text style={styles.seeAllLink}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.scopeTabs}>
          <TouchableOpacity
            style={[styles.scopeTab, newsScope === 'all' && styles.scopeTabActive]}
            onPress={() => setNewsScope('all')}
          >
            <Text
              style={[
                styles.scopeTabText,
                newsScope === 'all' && styles.scopeTabTextActive,
              ]}
            >
              All National ({news.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.scopeTab, newsScope === 'area' && styles.scopeTabActive]}
            onPress={() => setNewsScope('area')}
          >
            <Text
              style={[
                styles.scopeTabText,
                newsScope === 'area' && styles.scopeTabTextActive,
              ]}
            >
              My Area ({profile.wardArea.split(',')[0]})
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.stack}>
          {visibleNews.slice(0, 2).map((article) => (
            <NewsCard
              key={article.id}
              article={article}
              userArea={profile.wardArea}
              isUserVerified={profile.isVerified}
              onVote={onVoteNews}
              onOpenFull={onOpenNews}
            />
          ))}
        </View>
      </View>

      {/* Local Problem Reporting Quick Action */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Local Problem Reporting</Text>
            <Text style={styles.sectionSubtitle}>
              Submit with Photo, Location & Description
            </Text>
          </View>
          <TouchableOpacity onPress={() => onSelectModule('local_problems')}>
            <Text style={styles.seeAllLink}>Report new</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.reportBanner}
          onPress={() => onSelectModule('local_problems')}
          activeOpacity={0.85}
        >
          <View style={styles.reportBannerIcon}>
            <MaterialCommunityIcons
              name="camera-plus-outline"
              size={22}
              color={COLORS.alertRed}
            />
          </View>
          <View style={styles.reportBannerBody}>
            <Text style={styles.reportBannerTitle}>
              Report a road, drain, or streetlight issue
            </Text>
            <Text style={styles.reportBannerSub}>
              Attach Photo · Pin Location · Add Description
            </Text>
          </View>
          <MaterialCommunityIcons
            name="chevron-right"
            size={22}
            color={COLORS.muted}
          />
        </TouchableOpacity>

        {topProblem && (
          <View style={styles.problemMiniCard}>
            <View style={styles.problemTopRow}>
              <Text style={styles.problemId}>{topProblem.id}</Text>
              <View style={styles.statusPill}>
                <Text style={styles.statusPillText}>{topProblem.status}</Text>
              </View>
            </View>
            <Text style={styles.problemTitle}>{topProblem.title}</Text>
            <View style={styles.problemBottomRow}>
              <Text style={styles.problemMeta}>
                {topProblem.location} · {topProblem.reportedTime}
              </Text>
              <TouchableOpacity
                style={styles.supportChip}
                onPress={() => onSupportProblem(topProblem.id)}
              >
                <MaterialCommunityIcons
                  name="thumb-up-outline"
                  size={13}
                  color={COLORS.primary}
                />
                <Text style={styles.supportChipText}>
                  Verify ({topProblem.supporters})
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      {/* Education Ranking & Creative Activities */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Education & Creative Hub</Text>
            <Text style={styles.sectionSubtitle}>
              School ranking, student feedback & youth challenges
            </Text>
          </View>
        </View>

        {topSchool && (
          <TouchableOpacity
            style={styles.schoolCard}
            onPress={() => onSelectModule('education')}
            activeOpacity={0.85}
          >
            <View style={styles.schoolTopRow}>
              <View style={styles.rankBadge}>
                <Text style={styles.rankText}>#{topSchool.rank}</Text>
              </View>
              <View style={styles.schoolInfo}>
                <Text style={styles.schoolName}>{topSchool.name}</Text>
                <Text style={styles.schoolLoc}>
                  {topSchool.type} · {topSchool.location}
                </Text>
              </View>
              <View style={styles.scoreBadge}>
                <MaterialCommunityIcons
                  name="star"
                  size={14}
                  color={COLORS.amber}
                />
                <Text style={styles.scoreText}>{topSchool.score.toFixed(1)}</Text>
              </View>
            </View>
            <Text style={styles.feedbackQuote} numberOfLines={2}>
              "{topSchool.highlightFeedback}"
            </Text>
            <Text style={styles.feedbackAuthor}>
              Student feedback · {topSchool.studentName} ({topSchool.feedbackCount} reviews)
            </Text>
          </TouchableOpacity>
        )}

        <View style={styles.creativeRow}>
          <TouchableOpacity
            style={styles.creativeCard}
            onPress={() => onSelectModule('creative_activities')}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons
              name="head-question-outline"
              size={22}
              color={COLORS.amber}
            />
            <Text style={styles.creativeTitle}>Quiz & GK</Text>
            <Text style={styles.creativeMeta}>{quizPoints} pts earned</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.creativeCard}
            onPress={() => onSelectModule('creative_activities')}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons
              name="trophy-outline"
              size={22}
              color={COLORS.primary}
            />
            <Text style={styles.creativeTitle}>Sports Challenge</Text>
            <Text style={styles.creativeMeta}>3 local cups open</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.creativeCard}
            onPress={() => onSelectModule('creative_activities')}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons
              name="palette-outline"
              size={22}
              color={COLORS.blue}
            />
            <Text style={styles.creativeTitle}>Creativity</Text>
            <Text style={styles.creativeMeta}>Art & civic essays</Text>
          </TouchableOpacity>
        </View>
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
    paddingBottom: 32,
  },
  heroCard: {
    backgroundColor: COLORS.primaryDeep,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: 12,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  heroTextCol: {
    flex: 1,
    gap: 3,
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  verifiedCaption: {
    color: '#A7F3D0',
    fontSize: 11.5,
    fontWeight: '600',
  },
  heroGreeting: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 2,
  },
  heroAddress: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 12.5,
    fontWeight: '500',
  },
  profilePillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    gap: 2,
  },
  profilePillText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  heroActionsRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  heroActionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    borderRadius: RADIUS.sm,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  heroActionText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
  sectionBlock: {
    marginTop: SPACING.xl,
    gap: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.ink,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 1,
  },
  seeAllLink: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  scopeTabs: {
    flexDirection: 'row',
    gap: 8,
  },
  scopeTab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  scopeTabActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  scopeTabText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  scopeTabTextActive: {
    color: COLORS.white,
  },
  stack: {
    gap: 12,
  },
  reportBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.alertRedBorder,
    padding: 12,
    gap: 12,
  },
  reportBannerIcon: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.alertRedSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportBannerBody: {
    flex: 1,
    gap: 2,
  },
  reportBannerTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.ink,
  },
  reportBannerSub: {
    fontSize: 12,
    color: COLORS.muted,
  },
  problemMiniCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    gap: 6,
  },
  problemTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  problemId: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.muted,
  },
  statusPill: {
    backgroundColor: COLORS.amberSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.amber,
  },
  problemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
  },
  problemBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  problemMeta: {
    fontSize: 11.5,
    color: COLORS.muted,
  },
  supportChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  supportChipText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.primary,
  },
  schoolCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    gap: 8,
  },
  schoolTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rankBadge: {
    width: 34,
    height: 34,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primary,
  },
  schoolInfo: {
    flex: 1,
  },
  schoolName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
  },
  schoolLoc: {
    fontSize: 11.5,
    color: COLORS.muted,
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.amberSoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  scoreText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.amber,
  },
  feedbackQuote: {
    fontSize: 12.5,
    color: COLORS.inkSecondary,
    fontStyle: 'italic',
    lineHeight: 18,
  },
  feedbackAuthor: {
    fontSize: 11.5,
    color: COLORS.muted,
    fontWeight: '600',
  },
  creativeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  creativeCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    gap: 5,
  },
  creativeTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.ink,
  },
  creativeMeta: {
    fontSize: 11,
    color: COLORS.muted,
  },
});
