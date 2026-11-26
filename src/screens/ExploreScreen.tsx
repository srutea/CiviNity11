import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { QUIZ_QUESTIONS } from '../data/mockData';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import {
  CreativityEntry,
  SchoolCollegeItem,
  SportsChallengeItem,
} from '../types/civic';

export type ExploreSegment = 'education' | 'creativity' | 'activities';

interface ExploreScreenProps {
  initialSegment: ExploreSegment;
  schools: SchoolCollegeItem[];
  creativity: CreativityEntry[];
  sports: SportsChallengeItem[];
  quizPoints: number;
  onAddStudentFeedback: (schoolId: string, feedback: string) => void;
  onToggleLikeCreativity: (id: string) => void;
  onAddCreativity: (title: string, summary: string) => void;
  onEarnQuizPoints: (pts: number) => void;
  onToggleJoinSport: (id: string) => void;
}

export function ExploreScreen({
  initialSegment,
  schools,
  creativity,
  sports,
  quizPoints,
  onAddStudentFeedback,
  onToggleLikeCreativity,
  onAddCreativity,
  onEarnQuizPoints,
  onToggleJoinSport,
}: ExploreScreenProps) {
  const [segment, setSegment] = useState<ExploreSegment>(initialSegment);
  const [selectedSchoolId, setSelectedSchoolId] = useState<string>(
    schools[0]?.id ?? '',
  );
  const [feedbackDraft, setFeedbackDraft] = useState('');
  const [creativeTitle, setCreativeTitle] = useState('');
  const [creativeSummary, setCreativeSummary] = useState('');
  const [answeredMap, setAnsweredMap] = useState<Record<string, number>>({});

  React.useEffect(() => {
    setSegment(initialSegment);
  }, [initialSegment]);

  const handleAnswerQuiz = (qId: string, chosenIdx: number, correctIdx: number, pts: number) => {
    if (answeredMap[qId] !== undefined) return;
    setAnsweredMap((prev) => ({ ...prev, [qId]: chosenIdx }));
    if (chosenIdx === correctIdx) {
      onEarnQuizPoints(pts);
    }
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Segment Switcher */}
      <View style={styles.segmentRow}>
        {[
          { key: 'education', label: 'School Ranking' },
          { key: 'activities', label: 'Quiz & Sports' },
          { key: 'creativity', label: 'Creativity' },
        ].map((tab) => {
          const active = segment === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[styles.segmentBtn, active && styles.segmentBtnActive]}
              onPress={() => setSegment(tab.key as ExploreSegment)}
            >
              <Text
                style={[styles.segmentText, active && styles.segmentTextActive]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* 8. School & College Ranking + Student Feedback */}
      {segment === 'education' && (
        <View style={styles.sectionStack}>
          <View style={styles.infoBanner}>
            <MaterialCommunityIcons
              name="school-outline"
              size={20}
              color={COLORS.blue}
            />
            <View style={styles.infoBody}>
              <Text style={styles.infoTitle}>School & College Ranking</Text>
              <Text style={styles.infoDesc}>
                Rankings combine verified campus audits with real student feedback.
              </Text>
            </View>
          </View>

          {schools.map((school) => (
            <View key={school.id} style={styles.card}>
              <View style={styles.schoolHeader}>
                <View style={styles.rankBadge}>
                  <Text style={styles.rankText}>#{school.rank}</Text>
                </View>
                <View style={styles.schoolMeta}>
                  <Text style={styles.cardTitle}>{school.name}</Text>
                  <Text style={styles.cardSub}>
                    {school.type} · {school.location}
                  </Text>
                </View>
                <View style={styles.ratingPill}>
                  <MaterialCommunityIcons
                    name="star"
                    size={14}
                    color={COLORS.amber}
                  />
                  <Text style={styles.ratingText}>{school.score.toFixed(1)}</Text>
                </View>
              </View>

              <View style={styles.quoteBox}>
                <Text style={styles.quoteText}>"{school.highlightFeedback}"</Text>
                <Text style={styles.quoteAuthor}>
                  Students feedback · {school.studentName} ({school.feedbackCount})
                </Text>
              </View>

              <TouchableOpacity
                style={styles.inlineLinkBtn}
                onPress={() => setSelectedSchoolId(school.id)}
              >
                <Text style={styles.inlineLinkText}>
                  {selectedSchoolId === school.id
                    ? 'Selected for student feedback below'
                    : 'Add student feedback'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Submit Student Feedback</Text>
            <Text style={styles.cardSub}>
              Target:{' '}
              {schools.find((s) => s.id === selectedSchoolId)?.name ?? 'Select a school'}
            </Text>
            <TextInput
              style={styles.input}
              value={feedbackDraft}
              onChangeText={setFeedbackDraft}
              placeholder="Share feedback on labs, teachers, or campus safety..."
              placeholderTextColor={COLORS.muted}
            />
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => {
                if (!feedbackDraft.trim() || !selectedSchoolId) return;
                onAddStudentFeedback(selectedSchoolId, feedbackDraft.trim());
                setFeedbackDraft('');
              }}
            >
              <Text style={styles.primaryBtnText}>Post Student Feedback</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* 9. Creative Activities: Quiz, General Knowledge, Sports Challenge */}
      {segment === 'activities' && (
        <View style={styles.sectionStack}>
          <View style={styles.pointsBanner}>
            <View>
              <Text style={styles.pointsLabel}>Creative Activities Score</Text>
              <Text style={styles.pointsValue}>{quizPoints} Civic Points</Text>
            </View>
            <MaterialCommunityIcons
              name="trophy-award"
              size={30}
              color={COLORS.amber}
            />
          </View>

          <Text style={styles.groupHeading}>Quiz & General Knowledge</Text>
          {QUIZ_QUESTIONS.map((q) => {
            const picked = answeredMap[q.id];
            const isAnswered = picked !== undefined;
            return (
              <View key={q.id} style={styles.card}>
                <View style={styles.quizTop}>
                  <Text style={styles.quizCat}>{q.category}</Text>
                  <Text style={styles.quizPts}>+{q.points} pts</Text>
                </View>
                <Text style={styles.quizQ}>{q.question}</Text>
                <View style={styles.optionsCol}>
                  {q.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const isCorrect = q.correctIndex === idx;
                    let bg: string = COLORS.canvas;
                    let border: string = COLORS.border;
                    if (isAnswered && isCorrect) {
                      bg = COLORS.primarySoft;
                      border = COLORS.primary;
                    } else if (isAnswered && isPicked && !isCorrect) {
                      bg = COLORS.alertRedSoft;
                      border = COLORS.alertRed;
                    }
                    return (
                      <TouchableOpacity
                        key={opt}
                        style={[
                          styles.optionBtn,
                          { backgroundColor: bg, borderColor: border },
                        ]}
                        onPress={() =>
                          handleAnswerQuiz(q.id, idx, q.correctIndex, q.points)
                        }
                      >
                        <Text style={styles.optionText}>{opt}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            );
          })}

          <Text style={styles.groupHeading}>Sports Challenge</Text>
          {sports.map((sp) => (
            <View key={sp.id} style={styles.card}>
              <View style={styles.sportRow}>
                <View style={styles.sportBody}>
                  <Text style={styles.cardTitle}>{sp.title}</Text>
                  <Text style={styles.cardSub}>
                    {sp.area} · {sp.schedule}
                  </Text>
                  <Text style={styles.sportCount}>
                    {sp.participants} verified participants
                  </Text>
                </View>
                <TouchableOpacity
                  style={[styles.joinBtn, sp.joined && styles.joinedBtn]}
                  onPress={() => onToggleJoinSport(sp.id)}
                >
                  <Text
                    style={[
                      styles.joinBtnText,
                      sp.joined && styles.joinedBtnText,
                    ]}
                  >
                    {sp.joined ? 'Joined' : 'Join'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* 7. Creativity Section */}
      {segment === 'creativity' && (
        <View style={styles.sectionStack}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Publish to Creativity Section</Text>
            <Text style={styles.cardSub}>
              Share student art, civic essays, photography, or community prototypes.
            </Text>
            <TextInput
              style={styles.input}
              value={creativeTitle}
              onChangeText={setCreativeTitle}
              placeholder="Title of your artwork, essay, or idea"
              placeholderTextColor={COLORS.muted}
            />
            <TextInput
              style={[styles.input, { minHeight: 68, textAlignVertical: 'top' }]}
              value={creativeSummary}
              onChangeText={setCreativeSummary}
              multiline
              placeholder="Short summary..."
              placeholderTextColor={COLORS.muted}
            />
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => {
                if (!creativeTitle.trim() || !creativeSummary.trim()) return;
                onAddCreativity(creativeTitle.trim(), creativeSummary.trim());
                setCreativeTitle('');
                setCreativeSummary('');
              }}
            >
              <Text style={styles.primaryBtnText}>Publish Entry</Text>
            </TouchableOpacity>
          </View>

          {creativity.map((entry) => (
            <View key={entry.id} style={styles.card}>
              <View style={styles.creTop}>
                <Text style={styles.creCat}>{entry.category}</Text>
                <TouchableOpacity
                  style={styles.likePill}
                  onPress={() => onToggleLikeCreativity(entry.id)}
                >
                  <MaterialCommunityIcons
                    name={entry.liked ? 'heart' : 'heart-outline'}
                    size={15}
                    color={entry.liked ? COLORS.alertRed : COLORS.muted}
                  />
                  <Text style={styles.likeText}>{entry.likes}</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.cardTitle}>{entry.title}</Text>
              <Text style={styles.quoteText}>{entry.summary}</Text>
              <Text style={styles.cardSub}>
                By {entry.author} · {entry.institution}
              </Text>
            </View>
          ))}
        </View>
      )}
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
    gap: 14,
    paddingBottom: 32,
  },
  segmentRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 4,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: COLORS.primary,
  },
  segmentText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.muted,
  },
  segmentTextActive: {
    color: COLORS.white,
  },
  sectionStack: {
    gap: 12,
  },
  infoBanner: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: COLORS.blueSoft,
    borderRadius: RADIUS.md,
    padding: 12,
    alignItems: 'flex-start',
  },
  infoBody: {
    flex: 1,
    gap: 2,
  },
  infoTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.ink,
  },
  infoDesc: {
    fontSize: 12,
    color: COLORS.inkSecondary,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    gap: 8,
  },
  schoolHeader: {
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
  schoolMeta: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.ink,
  },
  cardSub: {
    fontSize: 12,
    color: COLORS.muted,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.amberSoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.amber,
  },
  quoteBox: {
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.sm,
    padding: 10,
    gap: 4,
  },
  quoteText: {
    fontSize: 12.5,
    color: COLORS.inkSecondary,
    lineHeight: 18,
  },
  quoteAuthor: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.muted,
  },
  inlineLinkBtn: {
    alignSelf: 'flex-start',
  },
  inlineLinkText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  input: {
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 13,
    color: COLORS.ink,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    paddingVertical: 11,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '700',
  },
  pointsBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.amberSoft,
    borderRadius: RADIUS.md,
    padding: 14,
  },
  pointsLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.amber,
  },
  pointsValue: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.ink,
  },
  groupHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.ink,
    marginTop: 2,
  },
  quizTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quizCat: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.primary,
  },
  quizPts: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.amber,
  },
  quizQ: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
    lineHeight: 20,
  },
  optionsCol: {
    gap: 6,
  },
  optionBtn: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
  },
  optionText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.ink,
  },
  sportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sportBody: {
    flex: 1,
    gap: 3,
  },
  sportCount: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.primary,
  },
  joinBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
  },
  joinedBtn: {
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  joinBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  joinedBtnText: {
    color: COLORS.primary,
  },
  creTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  creCat: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.blue,
  },
  likePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.canvas,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  likeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
});
