import React, { useState } from 'react';
import {
  Platform,
  StatusBar as RNStatusBar,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ActiveSheetType, CitizenModals } from './src/components/CitizenModals';
import { NewsModal } from './src/components/NewsModal';
import {
  INITIAL_CHAT_THREADS,
  INITIAL_CREATIVITY,
  INITIAL_NEWS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROBLEMS,
  INITIAL_PROFILE,
  INITIAL_SCHOOLS,
  INITIAL_SECURITY,
  INITIAL_SPORTS_CHALLENGES,
} from './src/data/mockData';
import { ChatScreen } from './src/screens/ChatScreen';
import { ExploreScreen, ExploreSegment } from './src/screens/ExploreScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { NewsScreen } from './src/screens/NewsScreen';
import { ReportScreen } from './src/screens/ReportScreen';
import { COLORS, RADIUS, SPACING } from './src/theme/tokens';
import {
  AppTab,
  ChatThread,
  CitizenProfile,
  CivicNotification,
  CreativityEntry,
  HomeModuleId,
  LocalProblemReport,
  NewsArticle,
  SchoolCollegeItem,
  SecuritySettings,
  SportsChallengeItem,
} from './src/types/civic';

const TAB_ITEMS: { key: AppTab; label: string; icon: string }[] = [
  { key: 'home', label: 'Home', icon: 'home-variant' },
  { key: 'news', label: 'News', icon: 'newspaper-variant-outline' },
  { key: 'report', label: 'Report', icon: 'map-marker-plus-outline' },
  { key: 'explore', label: 'Edu & Fun', icon: 'school-outline' },
  { key: 'chat', label: 'Chat', icon: 'chat-outline' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [exploreSegment, setExploreSegment] = useState<ExploreSegment>('education');
  const [chatFilter, setChatFilter] = useState<'all' | 'direct' | 'community'>('all');
  const [activeSheet, setActiveSheet] = useState<ActiveSheetType>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const [profile, setProfile] = useState<CitizenProfile>(INITIAL_PROFILE);
  const [news, setNews] = useState<NewsArticle[]>(INITIAL_NEWS);
  const [problems, setProblems] = useState<LocalProblemReport[]>(INITIAL_PROBLEMS);
  const [schools, setSchools] = useState<SchoolCollegeItem[]>(INITIAL_SCHOOLS);
  const [creativity, setCreativity] = useState<CreativityEntry[]>(INITIAL_CREATIVITY);
  const [sports, setSports] = useState<SportsChallengeItem[]>(INITIAL_SPORTS_CHALLENGES);
  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_CHAT_THREADS);
  const [notifications, setNotifications] = useState<CivicNotification[]>(
    INITIAL_NOTIFICATIONS,
  );
  const [security, setSecurity] = useState<SecuritySettings>(INITIAL_SECURITY);
  const [quizPoints, setQuizPoints] = useState<number>(350);

  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const unreadChats = threads.reduce((sum, t) => sum + t.unread, 0);

  const handleVoteNews = (newsId: string, choice: 'verified' | 'misleading') => {
    setNews((prev) =>
      prev.map((item) => {
        if (item.id !== newsId) return item;

        let nextVerified = item.verifiedVotes;
        let nextMisleading = item.misleadingVotes;

        if (item.userVote === choice) {
          return item;
        }
        if (item.userVote === 'verified') nextVerified -= 1;
        if (item.userVote === 'misleading') nextMisleading -= 1;

        if (choice === 'verified') nextVerified += 1;
        if (choice === 'misleading') nextMisleading += 1;

        const updated: NewsArticle = {
          ...item,
          verifiedVotes: nextVerified,
          misleadingVotes: nextMisleading,
          userVote: choice,
        };
        if (selectedArticle?.id === newsId) {
          setSelectedArticle(updated);
        }
        return updated;
      }),
    );
  };

  const handleSelectModule = (moduleId: HomeModuleId) => {
    switch (moduleId) {
      case 'news':
        setActiveTab('news');
        break;
      case 'local_problems':
        setActiveTab('report');
        break;
      case 'community':
        setChatFilter('community');
        setActiveTab('chat');
        break;
      case 'education':
        setExploreSegment('education');
        setActiveTab('explore');
        break;
      case 'administration':
        setActiveSheet('administration');
        break;
      case 'creative_activities':
        setExploreSegment('activities');
        setActiveTab('explore');
        break;
      case 'chat':
        setChatFilter('all');
        setActiveTab('chat');
        break;
      case 'notification':
        setActiveSheet('notifications');
        break;
    }
  };

  const handleSubmitProblem = (payload: {
    title: string;
    location: string;
    description: string;
    photoLabel: string;
  }) => {
    const newItem: LocalProblemReport = {
      id: `CMP-${4105 + problems.length}`,
      title: payload.title,
      location: payload.location,
      description: payload.description,
      photoLabel: payload.photoLabel,
      reportedTime: 'Just now',
      status: 'Submitted',
      supporters: 1,
    };
    setProblems((prev) => [newItem, ...prev]);
  };

  const handleSupportProblem = (id: string) => {
    setProblems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, supporters: p.supporters + 1 } : p)),
    );
  };

  const handleAddStudentFeedback = (schoolId: string, feedback: string) => {
    setSchools((prev) =>
      prev.map((s) =>
        s.id === schoolId
          ? {
              ...s,
              highlightFeedback: feedback,
              studentName: `${profile.name} · Verified Student/Parent`,
              feedbackCount: s.feedbackCount + 1,
            }
          : s,
      ),
    );
  };

  const handleToggleLikeCreativity = (id: string) => {
    setCreativity((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              liked: !c.liked,
              likes: c.liked ? c.likes - 1 : c.likes + 1,
            }
          : c,
      ),
    );
  };

  const handleAddCreativity = (title: string, summary: string) => {
    const entry: CreativityEntry = {
      id: `cre-${Date.now()}`,
      title,
      summary,
      author: profile.name,
      institution: profile.schoolCollege,
      category: 'Innovation',
      likes: 1,
      liked: true,
    };
    setCreativity((prev) => [entry, ...prev]);
  };

  const handleToggleJoinSport = (id: string) => {
    setSports((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              joined: !s.joined,
              participants: s.joined ? s.participants - 1 : s.participants + 1,
            }
          : s,
      ),
    );
  };

  const handleSendMessage = (threadId: string, text: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              lastMessage: text,
              time: 'Just now',
              unread: 0,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'You',
                  isMe: true,
                  text,
                  time: 'Now',
                },
              ],
            }
          : t,
      ),
    );
  };

  const androidTopPad =
    Platform.OS === 'android' ? RNStatusBar.currentHeight ?? 24 : 0;

  return (
    <SafeAreaView style={[styles.root, { paddingTop: androidTopPad }]}>
      <StatusBar style="dark" />

      {/* Android Top App Bar */}
      <View style={styles.topBar}>
        <View style={styles.brandGroup}>
          <View style={styles.logoMark}>
            <MaterialCommunityIcons
              name="shield-check"
              size={18}
              color={COLORS.white}
            />
          </View>
          <View>
            <Text style={styles.brandTitle}>Civinity</Text>
            <Text style={styles.brandSub} numberOfLines={1}>
              {profile.wardArea}
            </Text>
          </View>
        </View>

        <View style={styles.topActions}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => setActiveSheet('security')}
            accessibilityLabel="Security and Privacy"
          >
            <MaterialCommunityIcons
              name="shield-lock-outline"
              size={20}
              color={COLORS.primary}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => setActiveSheet('notifications')}
            accessibilityLabel="Notifications"
          >
            <MaterialCommunityIcons
              name="bell-outline"
              size={20}
              color={COLORS.ink}
            />
            {unreadNotifications > 0 && (
              <View style={styles.topBadge}>
                <Text style={styles.topBadgeText}>{unreadNotifications}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.avatarBtn}
            onPress={() => setActiveSheet('profile')}
            accessibilityLabel="Citizen Profile"
          >
            <Text style={styles.avatarText}>{profile.avatarInitials}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content Area */}
      <View style={styles.body}>
        {activeTab === 'home' && (
          <HomeScreen
            profile={profile}
            news={news}
            problems={problems}
            schools={schools}
            unreadNotifications={unreadNotifications}
            unreadChats={unreadChats}
            quizPoints={quizPoints}
            onSelectModule={handleSelectModule}
            onVoteNews={handleVoteNews}
            onOpenNews={setSelectedArticle}
            onOpenProfile={() => setActiveSheet('profile')}
            onOpenAuth={() => setActiveSheet('auth')}
            onOpenSecurity={() => setActiveSheet('security')}
            onSupportProblem={handleSupportProblem}
          />
        )}

        {activeTab === 'news' && (
          <NewsScreen
            news={news}
            userArea={profile.wardArea}
            isUserVerified={profile.isVerified}
            onVoteNews={handleVoteNews}
            onOpenNews={setSelectedArticle}
          />
        )}

        {activeTab === 'report' && (
          <ReportScreen
            userArea={profile.wardArea}
            problems={problems}
            onSubmitProblem={handleSubmitProblem}
            onSupportProblem={handleSupportProblem}
          />
        )}

        {activeTab === 'explore' && (
          <ExploreScreen
            initialSegment={exploreSegment}
            schools={schools}
            creativity={creativity}
            sports={sports}
            quizPoints={quizPoints}
            onAddStudentFeedback={handleAddStudentFeedback}
            onToggleLikeCreativity={handleToggleLikeCreativity}
            onAddCreativity={handleAddCreativity}
            onEarnQuizPoints={(pts) => setQuizPoints((p) => p + pts)}
            onToggleJoinSport={handleToggleJoinSport}
          />
        )}

        {activeTab === 'chat' && (
          <ChatScreen
            initialFilter={chatFilter}
            threads={threads}
            onSendMessage={handleSendMessage}
          />
        )}
      </View>

      {/* Android Bottom Navigation Bar */}
      <View style={styles.bottomBar}>
        {TAB_ITEMS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabItem}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.75}
            >
              <View style={[styles.tabPill, active && styles.tabPillActive]}>
                <MaterialCommunityIcons
                  name={tab.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                  size={20}
                  color={active ? COLORS.primary : COLORS.muted}
                />
              </View>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Full News Reader Modal */}
      <NewsModal
        article={selectedArticle}
        userArea={profile.wardArea}
        isUserVerified={profile.isVerified}
        onVote={handleVoteNews}
        onClose={() => setSelectedArticle(null)}
      />

      {/* Profile, Auth, Administration, Notifications & Security Modals */}
      <CitizenModals
        activeSheet={activeSheet}
        profile={profile}
        notifications={notifications}
        security={security}
        onClose={() => setActiveSheet(null)}
        onUpdateProfile={setProfile}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
        }
        onUpdateSecurity={setSecurity}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: 10,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  logoMark: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.ink,
    lineHeight: 20,
  },
  brandSub: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.primary,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.canvas,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  topBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    minWidth: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: COLORS.alertRed,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  topBadgeText: {
    color: COLORS.white,
    fontSize: 9.5,
    fontWeight: '700',
  },
  avatarBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primaryDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.white,
    fontSize: 12.5,
    fontWeight: '800',
  },
  body: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 6,
    paddingBottom: 8,
    paddingHorizontal: 6,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  tabPill: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  tabPillActive: {
    backgroundColor: COLORS.primarySoft,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.muted,
  },
  tabLabelActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});
