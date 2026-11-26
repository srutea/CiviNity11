import React, { useEffect, useState } from 'react';
import {
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AVAILABLE_AREAS } from '../data/mockData';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import {
  CitizenProfile,
  CivicNotification,
  SecuritySettings,
  VerificationDocType,
} from '../types/civic';

export type ActiveSheetType =
  | null
  | 'profile'
  | 'auth'
  | 'administration'
  | 'notifications'
  | 'security';

interface CitizenModalsProps {
  activeSheet: ActiveSheetType;
  profile: CitizenProfile;
  notifications: CivicNotification[];
  security: SecuritySettings;
  onClose: () => void;
  onUpdateProfile: (next: CitizenProfile) => void;
  onMarkAllRead: () => void;
  onUpdateSecurity: (next: SecuritySettings) => void;
}

export function CitizenModals({
  activeSheet,
  profile,
  notifications,
  security,
  onClose,
  onUpdateProfile,
  onMarkAllRead,
  onUpdateSecurity,
}: CitizenModalsProps) {
  const [docType, setDocType] = useState<VerificationDocType>(profile.docType);
  const [docInput, setDocInput] = useState('19984729104912');
  const [nameInput, setNameInput] = useState(profile.name);
  const [addressInput, setAddressInput] = useState(profile.liveAddress);
  const [areaInput, setAreaInput] = useState(profile.wardArea);
  const [professionInput, setProfessionInput] = useState(profile.profession);
  const [phoneInput, setPhoneInput] = useState(profile.phoneNumber);
  const [schoolInput, setSchoolInput] = useState(profile.schoolCollege);
  const [authStatus, setAuthStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!activeSheet) return;
    setDocType(profile.docType);
    setNameInput(profile.name);
    setAddressInput(profile.liveAddress);
    setAreaInput(profile.wardArea);
    setProfessionInput(profile.profession);
    setPhoneInput(profile.phoneNumber);
    setSchoolInput(profile.schoolCollege);
    setAuthStatus(null);
  }, [activeSheet, profile]);

  if (!activeSheet) return null;

  const titleMap: Record<Exclude<ActiveSheetType, null>, string> = {
    profile: 'Citizen Profile',
    auth: 'Citizen Based Secure Registration',
    administration: 'Administration & Ward Desk',
    notifications: 'Notifications',
    security: 'Security & Privacy',
  };

  return (
    <Modal visible={Boolean(activeSheet)} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.backBtn}>
            <MaterialCommunityIcons name="arrow-left" size={22} color={COLORS.ink} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{titleMap[activeSheet]}</Text>
          <View style={styles.spacer} />
        </View>

        <ScrollView contentContainerStyle={styles.body}>
          {/* 2. PROFILE (All 6 fields from notebook) */}
          {activeSheet === 'profile' && (
            <View style={styles.stack}>
              <View style={styles.avatarCard}>
                <View style={styles.bigAvatar}>
                  <Text style={styles.bigAvatarText}>{profile.avatarInitials}</Text>
                </View>
                <View style={styles.avatarInfo}>
                  <Text style={styles.profileName}>{profile.name}</Text>
                  <Text style={styles.profileBadge}>
                    {profile.isVerified ? 'Verified Citizen' : 'Pending Verification'} · {profile.docNumberMasked}
                  </Text>
                </View>
              </View>

              <View style={styles.card}>
                <Text style={styles.sectionLabel}>Profile Details (6 Verified Fields)</Text>

                <Text style={styles.fieldLabel}>1. Name</Text>
                <TextInput
                  style={styles.input}
                  value={nameInput}
                  onChangeText={setNameInput}
                />

                <Text style={styles.fieldLabel}>2. Live Address (Area Lock for News Voting)</Text>
                <View style={styles.areaWrap}>
                  {AVAILABLE_AREAS.map((area) => (
                    <TouchableOpacity
                      key={area}
                      style={[styles.areaPill, areaInput === area && styles.areaPillActive]}
                      onPress={() => setAreaInput(area)}
                    >
                      <Text
                        style={[
                          styles.areaPillText,
                          areaInput === area && styles.areaPillTextActive,
                        ]}
                      >
                        {area}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                <TextInput
                  style={styles.input}
                  value={addressInput}
                  onChangeText={setAddressInput}
                />

                <Text style={styles.fieldLabel}>3. Profession</Text>
                <TextInput
                  style={styles.input}
                  value={professionInput}
                  onChangeText={setProfessionInput}
                />

                <Text style={styles.fieldLabel}>4. Phone Number</Text>
                <TextInput
                  style={styles.input}
                  value={phoneInput}
                  onChangeText={setPhoneInput}
                  keyboardType="phone-pad"
                />

                <Text style={styles.fieldLabel}>5. School / College</Text>
                <TextInput
                  style={styles.input}
                  value={schoolInput}
                  onChangeText={setSchoolInput}
                />

                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={() => {
                    const initials = nameInput
                      .trim()
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((p) => p[0]?.toUpperCase() ?? '')
                      .join('') || 'CV';
                    onUpdateProfile({
                      ...profile,
                      name: nameInput.trim() || profile.name,
                      avatarInitials: initials,
                      liveAddress: addressInput.trim() || areaInput,
                      wardArea: areaInput,
                      profession: professionInput.trim(),
                      phoneNumber: phoneInput.trim(),
                      schoolCollege: schoolInput.trim(),
                    });
                    onClose();
                  }}
                >
                  <Text style={styles.primaryBtnText}>Save Profile & Area</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* 1. REGISTRATION / LOGIN (NID / Birth Certificate) */}
          {activeSheet === 'auth' && (
            <View style={styles.stack}>
              <View style={styles.card}>
                <Text style={styles.sectionLabel}>
                  Registration / Login via National Identity
                </Text>
                <Text style={styles.helperText}>
                  Verify once with NID or Birth Certificate to unlock local news voting, problem reporting, and citizen chat.
                </Text>

                <View style={styles.toggleRow}>
                  {(['NID', 'Birth Certificate'] as VerificationDocType[]).map(
                    (type) => (
                      <TouchableOpacity
                        key={type}
                        style={[
                          styles.toggleBtn,
                          docType === type && styles.toggleBtnActive,
                        ]}
                        onPress={() => setDocType(type)}
                      >
                        <Text
                          style={[
                            styles.toggleText,
                            docType === type && styles.toggleTextActive,
                          ]}
                        >
                          {type}
                        </Text>
                      </TouchableOpacity>
                    ),
                  )}
                </View>

                <Text style={styles.fieldLabel}>{docType} Number</Text>
                <TextInput
                  style={styles.input}
                  value={docInput}
                  onChangeText={setDocInput}
                  keyboardType="number-pad"
                  placeholder={`Enter 10 or 17 digit ${docType}`}
                />

                <Text style={styles.fieldLabel}>Registered Area</Text>
                <View style={styles.areaWrap}>
                  {AVAILABLE_AREAS.map((area) => (
                    <TouchableOpacity
                      key={area}
                      style={[styles.areaPill, areaInput === area && styles.areaPillActive]}
                      onPress={() => setAreaInput(area)}
                    >
                      <Text
                        style={[
                          styles.areaPillText,
                          areaInput === area && styles.areaPillTextActive,
                        ]}
                      >
                        {area}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {authStatus && (
                  <View style={styles.successBox}>
                    <Text style={styles.successText}>{authStatus}</Text>
                  </View>
                )}

                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={() => {
                    const last4 = docInput.slice(-4) || '0000';
                    onUpdateProfile({
                      ...profile,
                      wardArea: areaInput,
                      docType,
                      docNumberMasked: `${docType} •••• ${last4}`,
                      isVerified: true,
                    });
                    setAuthStatus(
                      `Verified via ${docType} for ${areaInput}. Primary local voting unlocked.`,
                    );
                  }}
                >
                  <Text style={styles.primaryBtnText}>Verify with OTP & Sign In</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* 3.5 ADMINISTRATION */}
          {activeSheet === 'administration' && (
            <View style={styles.stack}>
              <View style={styles.card}>
                <Text style={styles.sectionLabel}>
                  Ward Administration · {profile.wardArea}
                </Text>
                <Text style={styles.helperText}>
                  Direct municipal service desks, public circulars, and local emergency numbers.
                </Text>
                {[
                  {
                    title: 'Ward 03 Engineering & Streetlight Desk',
                    meta: 'Active · Avg response 14 hrs',
                    icon: 'wrench-outline',
                  },
                  {
                    title: 'Birth Certificate & NID Correction Booth',
                    meta: 'Open Sun–Thu · 9:00 AM – 4:00 PM',
                    icon: 'file-document-check-outline',
                  },
                  {
                    title: 'Emergency Civic Helpline (999 / 333)',
                    meta: '24/7 Police, Fire & Disaster Dispatch',
                    icon: 'phone-alert-outline',
                  },
                ].map((desk) => (
                  <View key={desk.title} style={styles.rowItem}>
                    <MaterialCommunityIcons
                      name={desk.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                      size={20}
                      color={COLORS.primary}
                    />
                    <View style={styles.rowItemBody}>
                      <Text style={styles.rowItemTitle}>{desk.title}</Text>
                      <Text style={styles.rowItemSub}>{desk.meta}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* 3.8 NOTIFICATIONS */}
          {activeSheet === 'notifications' && (
            <View style={styles.stack}>
              <TouchableOpacity style={styles.markReadBtn} onPress={onMarkAllRead}>
                <Text style={styles.markReadText}>Mark all as read</Text>
              </TouchableOpacity>

              {notifications.map((item) => (
                <View
                  key={item.id}
                  style={[styles.card, !item.read && styles.unreadCard]}
                >
                  <View style={styles.notifTop}>
                    <Text style={styles.notifCat}>{item.category}</Text>
                    <Text style={styles.notifTime}>{item.time}</Text>
                  </View>
                  <Text style={styles.rowItemTitle}>{item.title}</Text>
                  <Text style={styles.helperText}>{item.body}</Text>
                </View>
              ))}
            </View>
          )}

          {/* 11. SECURITY & PRIVACY */}
          {activeSheet === 'security' && (
            <View style={styles.stack}>
              <View style={styles.card}>
                <Text style={styles.sectionLabel}>Citizen Security & Privacy</Text>
                <Text style={styles.helperText}>
                  Control how your NID, phone number, school, and area voting credentials are protected.
                </Text>

                {[
                  {
                    key: 'encryptedNidVault' as const,
                    title: 'Encrypted NID / Birth Cert Vault',
                    desc: 'Store only cryptographic verification tokens on device.',
                  },
                  {
                    key: 'twoFactorOtp' as const,
                    title: 'Two-Factor OTP Protection',
                    desc: 'Require 6-digit SMS OTP for new logins.',
                  },
                  {
                    key: 'areaLockVoting' as const,
                    title: 'Strict Area-Locked News Voting',
                    desc: 'Verify ward match before allowing primary news votes.',
                  },
                  {
                    key: 'hidePhoneInCommunity' as const,
                    title: 'Hide Phone Number in Community Chat',
                    desc: 'Show only your verified name and ward badge.',
                  },
                  {
                    key: 'hideSchoolOnPublicPosts' as const,
                    title: 'Hide School / College on Public Reports',
                    desc: 'Keep institution info visible only in Education rankings.',
                  },
                ].map((setting) => (
                  <View key={setting.key} style={styles.switchRow}>
                    <View style={styles.switchTextCol}>
                      <Text style={styles.rowItemTitle}>{setting.title}</Text>
                      <Text style={styles.rowItemSub}>{setting.desc}</Text>
                    </View>
                    <Switch
                      value={security[setting.key]}
                      onValueChange={(val) =>
                        onUpdateSecurity({ ...security, [setting.key]: val })
                      }
                      trackColor={{ false: COLORS.border, true: COLORS.primaryBorder }}
                      thumbColor={
                        security[setting.key] ? COLORS.primary : COLORS.muted
                      }
                    />
                  </View>
                ))}
              </View>
            </View>
          )}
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
    padding: 4,
  },
  headerTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: COLORS.ink,
  },
  spacer: {
    width: 30,
  },
  body: {
    padding: SPACING.lg,
    paddingBottom: 36,
  },
  stack: {
    gap: 12,
  },
  avatarCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.primaryDeep,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
  },
  bigAvatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#A7F3D0',
  },
  bigAvatarText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '800',
  },
  avatarInfo: {
    flex: 1,
    gap: 3,
  },
  profileName: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '800',
  },
  profileBadge: {
    color: '#A7F3D0',
    fontSize: 12,
    fontWeight: '600',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    gap: 10,
  },
  unreadCard: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.ink,
  },
  helperText: {
    fontSize: 12.5,
    color: COLORS.muted,
    lineHeight: 18,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
    marginTop: 2,
  },
  input: {
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 13.5,
    color: COLORS.ink,
  },
  areaWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  areaPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  areaPillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  areaPillText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  areaPillTextActive: {
    color: COLORS.white,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 8,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    backgroundColor: COLORS.canvas,
  },
  toggleBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  toggleTextActive: {
    color: COLORS.white,
  },
  successBox: {
    backgroundColor: COLORS.primarySoft,
    borderRadius: RADIUS.sm,
    padding: 10,
  },
  successText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.primaryDeep,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.canvas,
  },
  rowItemBody: {
    flex: 1,
    gap: 2,
  },
  rowItemTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.ink,
  },
  rowItemSub: {
    fontSize: 12,
    color: COLORS.muted,
    lineHeight: 17,
  },
  markReadBtn: {
    alignSelf: 'flex-end',
  },
  markReadText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.primary,
  },
  notifTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  notifCat: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.primary,
  },
  notifTime: {
    fontSize: 11,
    color: COLORS.muted,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.canvas,
  },
  switchTextCol: {
    flex: 1,
    gap: 2,
  },
});
