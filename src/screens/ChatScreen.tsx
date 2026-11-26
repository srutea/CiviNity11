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
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { ChatThread } from '../types/civic';

interface ChatScreenProps {
  initialFilter: 'all' | 'direct' | 'community';
  threads: ChatThread[];
  onSendMessage: (threadId: string, text: string) => void;
}

export function ChatScreen({
  initialFilter,
  threads,
  onSendMessage,
}: ChatScreenProps) {
  const [filter, setFilter] = useState<'all' | 'direct' | 'community'>(initialFilter);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  React.useEffect(() => {
    setFilter(initialFilter);
    setActiveThreadId(null);
  }, [initialFilter]);

  const activeThread = threads.find((t) => t.id === activeThreadId) ?? null;

  if (activeThread) {
    return (
      <View style={styles.threadShell}>
        <View style={styles.threadHeader}>
          <TouchableOpacity
            onPress={() => setActiveThreadId(null)}
            style={styles.backBtn}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={20}
              color={COLORS.ink}
            />
          </TouchableOpacity>
          <View style={styles.threadTitleCol}>
            <Text style={styles.threadName}>{activeThread.name}</Text>
            <Text style={styles.threadSub}>{activeThread.roleOrMembers}</Text>
          </View>
        </View>

        <ScrollView
          style={styles.messagesScroll}
          contentContainerStyle={styles.messagesContent}
        >
          {activeThread.messages.map((msg) => (
            <View
              key={msg.id}
              style={[
                styles.bubble,
                msg.isMe ? styles.bubbleMe : styles.bubbleOther,
              ]}
            >
              {!msg.isMe && (
                <Text style={styles.senderLabel}>{msg.sender}</Text>
              )}
              <Text
                style={[
                  styles.bubbleText,
                  msg.isMe && { color: COLORS.white },
                ]}
              >
                {msg.text}
              </Text>
              <Text
                style={[
                  styles.bubbleTime,
                  msg.isMe && { color: 'rgba(255,255,255,0.75)' },
                ]}
              >
                {msg.time}
              </Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.composerRow}>
          <TextInput
            style={styles.composerInput}
            value={draft}
            onChangeText={setDraft}
            placeholder="Write a verified civic message..."
            placeholderTextColor={COLORS.muted}
          />
          <TouchableOpacity
            style={styles.sendBtn}
            onPress={() => {
              if (!draft.trim()) return;
              onSendMessage(activeThread.id, draft.trim());
              setDraft('');
            }}
          >
            <MaterialCommunityIcons name="send" size={18} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const filtered =
    filter === 'all' ? threads : threads.filter((t) => t.type === filter);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.tabsRow}>
        {[
          { key: 'all', label: 'All Chats' },
          { key: 'direct', label: '1 to 1 Chat' },
          { key: 'community', label: 'Community Chat' },
        ].map((item) => {
          const active = filter === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              style={[styles.tabBtn, active && styles.tabBtnActive]}
              onPress={() =>
                setFilter(item.key as 'all' | 'direct' | 'community')
              }
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.list}>
        {filtered.map((thread) => (
          <TouchableOpacity
            key={thread.id}
            style={styles.threadCard}
            onPress={() => setActiveThreadId(thread.id)}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.avatar,
                {
                  backgroundColor:
                    thread.type === 'community'
                      ? COLORS.primarySoft
                      : COLORS.blueSoft,
                },
              ]}
            >
              <MaterialCommunityIcons
                name={
                  thread.type === 'community'
                    ? 'account-group-outline'
                    : 'account-outline'
                }
                size={22}
                color={
                  thread.type === 'community' ? COLORS.primary : COLORS.blue
                }
              />
            </View>

            <View style={styles.threadInfo}>
              <View style={styles.threadTop}>
                <Text style={styles.threadTitle} numberOfLines={1}>
                  {thread.name}
                </Text>
                <Text style={styles.threadTime}>{thread.time}</Text>
              </View>
              <Text style={styles.threadMeta} numberOfLines={1}>
                {thread.roleOrMembers}
              </Text>
              <Text style={styles.threadPreview} numberOfLines={1}>
                {thread.lastMessage}
              </Text>
            </View>

            {thread.unread > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{thread.unread}</Text>
              </View>
            )}
          </TouchableOpacity>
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
  tabsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tabBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tabBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  tabTextActive: {
    color: COLORS.white,
  },
  list: {
    gap: 10,
  },
  threadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  threadInfo: {
    flex: 1,
    gap: 2,
  },
  threadTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  threadTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.ink,
    flex: 1,
    marginRight: 8,
  },
  threadTime: {
    fontSize: 11,
    color: COLORS.muted,
  },
  threadMeta: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.primary,
  },
  threadPreview: {
    fontSize: 12.5,
    color: COLORS.muted,
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  threadShell: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  threadHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 10,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: {
    padding: 4,
  },
  threadTitleCol: {
    flex: 1,
  },
  threadName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.ink,
  },
  threadSub: {
    fontSize: 11.5,
    color: COLORS.muted,
  },
  messagesScroll: {
    flex: 1,
  },
  messagesContent: {
    padding: SPACING.lg,
    gap: 10,
  },
  bubble: {
    maxWidth: '82%',
    borderRadius: RADIUS.md,
    padding: 11,
    gap: 3,
  },
  bubbleMe: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.primary,
  },
  bubbleOther: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  senderLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  bubbleText: {
    fontSize: 13.5,
    color: COLORS.ink,
    lineHeight: 19,
  },
  bubbleTime: {
    fontSize: 10,
    color: COLORS.muted,
    alignSelf: 'flex-end',
  },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  composerInput: {
    flex: 1,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 14,
    paddingVertical: 9,
    fontSize: 13.5,
    color: COLORS.ink,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
