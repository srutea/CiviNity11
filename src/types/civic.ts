export type AppTab = 'home' | 'news' | 'report' | 'explore' | 'chat';

export type HomeModuleId =
  | 'news'
  | 'local_problems'
  | 'community'
  | 'education'
  | 'administration'
  | 'creative_activities'
  | 'chat'
  | 'notification';

export type VerificationDocType = 'NID' | 'Birth Certificate';

export interface CitizenProfile {
  name: string;
  avatarInitials: string;
  avatarColor: string;
  liveAddress: string;
  wardArea: string;
  profession: string;
  phoneNumber: string;
  schoolCollege: string;
  docType: VerificationDocType;
  docNumberMasked: string;
  isVerified: boolean;
}

export type VoteChoice = 'verified' | 'misleading' | null;

export interface NewsArticle {
  id: string;
  headline: string;
  category: string;
  imageUri: string;
  location: string;
  publishedTime: string;
  summary: string;
  fullNews: string;
  source: string;
  verifiedVotes: number;
  misleadingVotes: number;
  userVote: VoteChoice;
}

export interface LocalProblemReport {
  id: string;
  title: string;
  location: string;
  description: string;
  photoLabel: string;
  photoUri?: string;
  reportedTime: string;
  status: 'Submitted' | 'In Review' | 'Resolved';
  supporters: number;
}

export interface SchoolCollegeItem {
  id: string;
  rank: number;
  name: string;
  type: 'School' | 'College';
  location: string;
  score: number;
  feedbackCount: number;
  highlightFeedback: string;
  studentName: string;
}

export interface CreativityEntry {
  id: string;
  title: string;
  author: string;
  institution: string;
  category: 'Art & Poster' | 'Civic Essay' | 'Photography' | 'Innovation';
  summary: string;
  likes: number;
  liked?: boolean;
}

export interface QuizQuestion {
  id: string;
  category: 'Quiz' | 'General Knowledge';
  question: string;
  options: string[];
  correctIndex: number;
  points: number;
}

export interface SportsChallengeItem {
  id: string;
  title: string;
  area: string;
  schedule: string;
  participants: number;
  joined: boolean;
}

export interface ChatThread {
  id: string;
  type: 'direct' | 'community';
  name: string;
  roleOrMembers: string;
  area: string;
  lastMessage: string;
  time: string;
  unread: number;
  messages: {
    id: string;
    sender: string;
    isMe: boolean;
    text: string;
    time: string;
  }[];
}

export interface CivicNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  category: 'Verification' | 'Problem' | 'News' | 'Creative';
  read: boolean;
}

export interface SecuritySettings {
  twoFactorOtp: boolean;
  hidePhoneInCommunity: boolean;
  hideSchoolOnPublicPosts: boolean;
  areaLockVoting: boolean;
  encryptedNidVault: boolean;
}
