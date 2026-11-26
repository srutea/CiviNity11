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
import { AVAILABLE_AREAS } from '../data/mockData';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { LocalProblemReport } from '../types/civic';

interface ReportScreenProps {
  userArea: string;
  problems: LocalProblemReport[];
  onSubmitProblem: (payload: {
    title: string;
    location: string;
    description: string;
    photoLabel: string;
  }) => void;
  onSupportProblem: (id: string) => void;
}

const SAMPLE_PHOTOS = [
  'broken-road-photo.jpg',
  'drainage-block-photo.jpg',
  'streetlight-dark-photo.jpg',
];

export function ReportScreen({
  userArea,
  problems,
  onSubmitProblem,
  onSupportProblem,
}: ReportScreenProps) {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState(userArea);
  const [description, setDescription] = useState('');
  const [photoLabel, setPhotoLabel] = useState(SAMPLE_PHOTOS[0]);
  const [photoAttached, setPhotoAttached] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) {
      setFeedbackMsg('Add a short issue title and description before submitting.');
      return;
    }
    onSubmitProblem({
      title: title.trim(),
      location,
      description: description.trim(),
      photoLabel: photoAttached ? photoLabel : 'no-photo-attached.jpg',
    });
    setTitle('');
    setDescription('');
    setPhotoAttached(false);
    setFeedbackMsg('Report submitted to your local ward queue.');
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.formCard}>
        <Text style={styles.cardTitle}>Report Local Problem</Text>
        <Text style={styles.cardSubtitle}>
          Attach photo evidence, confirm location, and describe the issue.
        </Text>

        {/* 1. Photo */}
        <Text style={styles.fieldLabel}>1. Photo Evidence</Text>
        <View style={styles.photoRow}>
          <TouchableOpacity
            style={[styles.photoBtn, photoAttached && styles.photoBtnActive]}
            onPress={() => {
              setPhotoAttached(true);
              const nextIndex =
                (SAMPLE_PHOTOS.indexOf(photoLabel) + 1) % SAMPLE_PHOTOS.length;
              setPhotoLabel(SAMPLE_PHOTOS[nextIndex]);
            }}
          >
            <MaterialCommunityIcons
              name={photoAttached ? 'check-circle' : 'camera-outline'}
              size={18}
              color={photoAttached ? COLORS.white : COLORS.primary}
            />
            <Text
              style={[
                styles.photoBtnText,
                photoAttached && { color: COLORS.white },
              ]}
            >
              {photoAttached ? `Attached: ${photoLabel}` : 'Capture / Attach Photo'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* 2. Location */}
        <Text style={styles.fieldLabel}>2. Location</Text>
        <View style={styles.areaChips}>
          {AVAILABLE_AREAS.map((area) => (
            <TouchableOpacity
              key={area}
              style={[styles.areaChip, location === area && styles.areaChipActive]}
              onPress={() => setLocation(area)}
            >
              <Text
                style={[
                  styles.areaChipText,
                  location === area && styles.areaChipTextActive,
                ]}
              >
                {area}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Issue headline */}
        <Text style={styles.fieldLabel}>Issue Headline</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="e.g., Broken water pipe near Ward 03 Clinic"
          placeholderTextColor={COLORS.muted}
        />

        {/* 3. Description */}
        <Text style={styles.fieldLabel}>3. Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
          placeholder="Describe exact landmark, severity, and safety risk..."
          placeholderTextColor={COLORS.muted}
        />

        {feedbackMsg && (
          <View style={styles.noticeBox}>
            <Text style={styles.noticeText}>{feedbackMsg}</Text>
          </View>
        )}

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <MaterialCommunityIcons
            name="send-check-outline"
            size={18}
            color={COLORS.white}
          />
          <Text style={styles.submitBtnText}>Submit Local Report</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.listHeader}>Recent Ward Reports ({problems.length})</Text>

      <View style={styles.list}>
        {problems.map((item) => {
          const isSolved = item.status === 'Resolved';
          return (
            <View key={item.id} style={styles.reportCard}>
              <View style={styles.reportTop}>
                <Text style={styles.reportId}>{item.id}</Text>
                <View
                  style={[
                    styles.statusBadge,
                    isSolved ? styles.statusSolved : styles.statusPending,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      { color: isSolved ? COLORS.primary : COLORS.amber },
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>

              <Text style={styles.reportTitle}>{item.title}</Text>
              <Text style={styles.reportDesc}>{item.description}</Text>

              <View style={styles.metaRow}>
                <View style={styles.metaChip}>
                  <MaterialCommunityIcons
                    name="image-outline"
                    size={13}
                    color={COLORS.muted}
                  />
                  <Text style={styles.metaText}>{item.photoLabel}</Text>
                </View>
                <View style={styles.metaChip}>
                  <MaterialCommunityIcons
                    name="map-marker-outline"
                    size={13}
                    color={COLORS.primary}
                  />
                  <Text style={styles.metaText}>{item.location}</Text>
                </View>
              </View>

              <View style={styles.reportFooter}>
                <Text style={styles.timeText}>{item.reportedTime}</Text>
                <TouchableOpacity
                  style={styles.supportBtn}
                  onPress={() => onSupportProblem(item.id)}
                >
                  <MaterialCommunityIcons
                    name="thumb-up-outline"
                    size={14}
                    color={COLORS.primary}
                  />
                  <Text style={styles.supportText}>
                    Confirm Issue ({item.supporters})
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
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
    gap: 14,
    paddingBottom: 32,
  },
  formCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    gap: 10,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.ink,
  },
  cardSubtitle: {
    fontSize: 12.5,
    color: COLORS.muted,
    marginBottom: 4,
  },
  fieldLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.inkSecondary,
    marginTop: 4,
  },
  photoRow: {
    flexDirection: 'row',
  },
  photoBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 11,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  photoBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  photoBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  areaChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  areaChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.canvas,
  },
  areaChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  areaChipText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  areaChipTextActive: {
    color: COLORS.white,
  },
  input: {
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13.5,
    color: COLORS.ink,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  noticeBox: {
    backgroundColor: COLORS.primarySoft,
    borderRadius: RADIUS.sm,
    padding: 10,
  },
  noticeText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.primaryDeep,
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingVertical: 12,
    marginTop: 4,
  },
  submitBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
  },
  listHeader: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.ink,
    marginTop: 4,
  },
  list: {
    gap: 10,
  },
  reportCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    gap: 8,
  },
  reportTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reportId: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.muted,
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
  },
  statusSolved: {
    backgroundColor: COLORS.primarySoft,
  },
  statusPending: {
    backgroundColor: COLORS.amberSoft,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  reportTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.ink,
  },
  reportDesc: {
    fontSize: 12.5,
    color: COLORS.inkSecondary,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11.5,
    color: COLORS.muted,
  },
  reportFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: COLORS.canvas,
  },
  timeText: {
    fontSize: 11.5,
    color: COLORS.muted,
  },
  supportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  supportText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
