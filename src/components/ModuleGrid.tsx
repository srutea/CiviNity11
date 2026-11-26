import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { MAIN_HOME_MODULES } from '../data/mockData';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { HomeModuleId } from '../types/civic';

interface ModuleGridProps {
  unreadNotifications: number;
  unreadChats: number;
  onSelectModule: (id: HomeModuleId) => void;
}

export function ModuleGrid({
  unreadNotifications,
  unreadChats,
  onSelectModule,
}: ModuleGridProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Civic Modules</Text>
        <Text style={styles.sectionHint}>Tap to open</Text>
      </View>

      <View style={styles.cardShell}>
        <View style={styles.grid}>
          {MAIN_HOME_MODULES.map((mod) => {
            const badgeCount =
              mod.id === 'notification'
                ? unreadNotifications
                : mod.id === 'chat'
                  ? unreadChats
                  : 0;

            return (
              <TouchableOpacity
                key={mod.id}
                style={styles.tile}
                onPress={() => onSelectModule(mod.id)}
                activeOpacity={0.75}
              >
                <View style={styles.iconWrapper}>
                  <View style={[styles.iconBox, { backgroundColor: mod.softBg }]}>
                    <MaterialCommunityIcons
                      name={mod.iconName as keyof typeof MaterialCommunityIcons.glyphMap}
                      size={22}
                      color={mod.accent}
                    />
                  </View>
                  {badgeCount > 0 && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{badgeCount}</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.tileLabel} numberOfLines={2}>
                  {mod.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: SPACING.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: SPACING.sm,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.ink,
  },
  sectionHint: {
    fontSize: 12,
    color: COLORS.muted,
    fontWeight: '500',
  },
  cardShell: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 14,
  },
  tile: {
    width: '25%',
    alignItems: 'center',
    paddingHorizontal: 4,
    gap: 6,
  },
  iconWrapper: {
    position: 'relative',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    minWidth: 18,
    height: 18,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.alertRed,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: COLORS.surface,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
  },
  tileLabel: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.inkSecondary,
    textAlign: 'center',
    lineHeight: 15,
  },
});
