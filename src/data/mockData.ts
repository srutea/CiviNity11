import {
  ChatThread,
  CitizenProfile,
  CivicNotification,
  CreativityEntry,
  HomeModuleId,
  LocalProblemReport,
  NewsArticle,
  QuizQuestion,
  SchoolCollegeItem,
  SecuritySettings,
  SportsChallengeItem,
} from '../types/civic';

export const AVAILABLE_AREAS = [
  'Mirpur-10, Dhaka',
  'Agrabad, Chattogram',
  'Boalia, Rajshahi',
  'Bandarbazar, Sylhet',
] as const;

export const INITIAL_PROFILE: CitizenProfile = {
  name: 'Tanvir Rahman',
  avatarInitials: 'TR',
  avatarColor: '#0B5D43',
  liveAddress: 'House 14, Road 6, Mirpur-10, Dhaka',
  wardArea: 'Mirpur-10, Dhaka',
  profession: 'Civil Systems Analyst',
  phoneNumber: '+880 1712-458920',
  schoolCollege: 'Dhaka Residential Model College',
  docType: 'NID',
  docNumberMasked: 'NID •••• •••• 4912',
  isVerified: true,
};

export interface HomeModuleMeta {
  id: HomeModuleId;
  label: string;
  subtitle: string;
  iconName: string;
  accent: string;
  softBg: string;
}

export const MAIN_HOME_MODULES: HomeModuleMeta[] = [
  {
    id: 'news',
    label: 'News',
    subtitle: 'National & area verified',
    iconName: 'newspaper-variant-outline',
    accent: '#0B5D43',
    softBg: '#E8F3EE',
  },
  {
    id: 'local_problems',
    label: 'Local Problems',
    subtitle: 'Photo & GPS report',
    iconName: 'map-marker-alert-outline',
    accent: '#C81E2B',
    softBg: '#FCECEE',
  },
  {
    id: 'community',
    label: 'Community',
    subtitle: 'Ward polls & groups',
    iconName: 'account-group-outline',
    accent: '#0F766E',
    softBg: '#E6F4F1',
  },
  {
    id: 'education',
    label: 'Education',
    subtitle: 'School & college rank',
    iconName: 'school-outline',
    accent: '#1D4ED8',
    softBg: '#EFF6FF',
  },
  {
    id: 'administration',
    label: 'Administration',
    subtitle: 'Ward & city desk',
    iconName: 'office-building-outline',
    accent: '#4338CA',
    softBg: '#EEF2FF',
  },
  {
    id: 'creative_activities',
    label: 'Creative Activities',
    subtitle: 'Quiz, GK & Sports',
    iconName: 'lightbulb-on-outline',
    accent: '#B45309',
    softBg: '#FEF3C7',
  },
  {
    id: 'chat',
    label: 'Chat',
    subtitle: '1-to-1 & community',
    iconName: 'chat-processing-outline',
    accent: '#0B5D43',
    softBg: '#E8F3EE',
  },
  {
    id: 'notification',
    label: 'Notification',
    subtitle: 'Alerts & circulars',
    iconName: 'bell-badge-outline',
    accent: '#9A3412',
    softBg: '#FFEDD5',
  },
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'news-mirpur-metro',
    headline: 'Mirpur-10 pedestrian overpass escalator maintenance starts tonight',
    category: 'Civic Transit',
    imageUri: 'transit',
    location: 'Mirpur-10, Dhaka',
    publishedTime: '25 mins ago · 26 Nov 2026',
    summary:
      'Dhaka North City Corporation confirmed night-hour repair on the east-side walkway from 11:00 PM to 5:00 AM.',
    fullNews:
      'Commuters using the Mirpur-10 intersection are advised to use the north ramp tonight as electrical teams replace two worn drive belts on the east-side pedestrian escalator.\n\nField engineers from Ward 03 stated that pedestrian crossings at street level will remain staffed by traffic wardens until morning rush hour. Only verified residents of Mirpur-10 can cast primary verification votes on whether field progress matches this notice.',
    source: 'DNCC Ward 03 Circular',
    verifiedVotes: 142,
    misleadingVotes: 18,
    userVote: null,
  },
  {
    id: 'news-mirpur-rumor',
    headline: 'Claim: Mirpur-10 water supply shut off for 48 hours without tanker support',
    category: 'Public Utility Alert',
    imageUri: 'utility',
    location: 'Mirpur-10, Dhaka',
    publishedTime: '2 hours ago · 26 Nov 2026',
    summary:
      'Social posts claim a two-day shutdown across Block C and D. Local verified citizens are voting on ground reality.',
    fullNews:
      'A viral post circulated this morning claiming all WASA lines in Mirpur-10 Block C and D would shut down for 48 hours.\n\nWard residents reporting from Blocks C and D indicate normal pressure after a brief 40-minute valve check at 7:00 AM, and standby water bowsers are stationed near the community clinic. Cast your area-verified vote below to help surface accurate ground truth — comments are disabled by Civinity policy.',
    source: 'Local Citizen Verification Feed',
    verifiedVotes: 29,
    misleadingVotes: 164,
    userVote: null,
  },
  {
    id: 'news-ctg-drain',
    headline: 'Agrabad storm drain desilting completed ahead of high-tide forecast',
    category: 'Urban Drainage',
    imageUri: 'drainage',
    location: 'Agrabad, Chattogram',
    publishedTime: '4 hours ago · 26 Nov 2026',
    summary:
      'Chattogram City Corporation crews cleared 14 culvert junctions along Agrabad Commercial Road.',
    fullNews:
      'Sanitation teams completed desilting along 14 primary culvert junctions in Agrabad Commercial Area ahead of seasonal tidal surges.\n\nBecause this report is tagged to Agrabad, Chattogram, only verified citizens whose live address is in Agrabad can cast the primary Verified vs Misleading vote. Citizens in other areas can still inspect the live automatic verification percentage.',
    source: 'CCC Engineering Desk',
    verifiedVotes: 215,
    misleadingVotes: 24,
    userVote: null,
  },
  {
    id: 'news-raj-school',
    headline: 'Rajshahi district science fair moves to Boalia Collegiate grounds',
    category: 'Education',
    imageUri: 'education',
    location: 'Boalia, Rajshahi',
    publishedTime: 'Yesterday · 25 Nov 2026',
    summary:
      '42 schools and colleges will showcase solar and flood-resilient prototypes starting Friday morning.',
    fullNews:
      'The annual Rajshahi District Youth Science & Civic Innovation Fair has shifted its venue to Boalia Collegiate grounds to accommodate 42 participating schools and colleges.\n\nStudent feedback booths and verified parent check-ins will be open from 9:00 AM. Primary verification voting is restricted to verified residents of Boalia, Rajshahi.',
    source: 'District Education Office',
    verifiedVotes: 188,
    misleadingVotes: 9,
    userVote: null,
  },
];

export const INITIAL_PROBLEMS: LocalProblemReport[] = [
  {
    id: 'CMP-4104',
    title: 'Uncovered drainage manhole near Mirpur-10 Girls High School gate',
    location: 'Mirpur-10, Dhaka',
    description:
      'Iron slab cracked during heavy truck passage; needs urgent temporary barricade and replacement cover before school dismissal.',
    photoLabel: 'drain-cover-mirpur10.jpg',
    reportedTime: '35 mins ago',
    status: 'In Review',
    supporters: 48,
  },
  {
    id: 'CMP-4098',
    title: 'Three LED streetlights flickering along Road 6',
    location: 'Mirpur-10, Dhaka',
    description:
      'Poles 12 to 14 near the evening bazaar go dark after 8 PM, reducing visibility for pedestrians.',
    photoLabel: 'streetlight-road6.jpg',
    reportedTime: '5 hours ago',
    status: 'Submitted',
    supporters: 31,
  },
  {
    id: 'CMP-4081',
    title: 'Blocked culvert cleared beside Agrabad Gate 2',
    location: 'Agrabad, Chattogram',
    description:
      'Standing water cleared and protective iron grating bolted down by ward maintenance team.',
    photoLabel: 'agrabad-culvert-fixed.jpg',
    reportedTime: 'Yesterday',
    status: 'Resolved',
    supporters: 92,
  },
];

export const INITIAL_SCHOOLS: SchoolCollegeItem[] = [
  {
    id: 'inst-1',
    rank: 1,
    name: 'Dhaka Residential Model College',
    type: 'College',
    location: 'Mohammadpur, Dhaka',
    score: 4.9,
    feedbackCount: 1248,
    highlightFeedback:
      'Clean science labs, transparent attendance alerts, and strong inter-college debate mentorship.',
    studentName: 'Sadia Afrin · HSC Batch 26',
  },
  {
    id: 'inst-2',
    rank: 2,
    name: 'Rajshahi Collegiate School',
    type: 'School',
    location: 'Boalia, Rajshahi',
    score: 4.8,
    feedbackCount: 992,
    highlightFeedback:
      'Dedicated math olympiad coaching and well-maintained playground facilities.',
    studentName: 'Mahmudul Hasan · Class 10',
  },
  {
    id: 'inst-3',
    rank: 3,
    name: 'Mirpur Bangla High School & College',
    type: 'School',
    location: 'Mirpur-10, Dhaka',
    score: 4.7,
    feedbackCount: 845,
    highlightFeedback:
      'Improved library hours and active student civic club participation this semester.',
    studentName: 'Nafisa Tabassum · Class 9',
  },
  {
    id: 'inst-4',
    rank: 4,
    name: 'Chattogram Government High School',
    type: 'School',
    location: 'Kotwali, Chattogram',
    score: 4.7,
    feedbackCount: 780,
    highlightFeedback:
      'Consistent laboratory practical sessions and responsive teacher office hours.',
    studentName: 'Farhan Sadik · Class 10',
  },
];

export const INITIAL_CREATIVITY: CreativityEntry[] = [
  {
    id: 'cre-1',
    title: 'Solar-Powered Rainwater Filter for Ward Schools',
    author: 'Nusrat Jahan',
    institution: 'Dhaka Residential Model College',
    category: 'Innovation',
    summary:
      'Low-cost ceramic and sand filtration blueprint using rooftop solar UV sterilization.',
    likes: 126,
    liked: false,
  },
  {
    id: 'cre-2',
    title: 'Morning Rickshaw Bells of Old Mirpur (Sketch & Essay)',
    author: 'Rafiqul Islam',
    institution: 'Mirpur Bangla High School',
    category: 'Art & Poster',
    summary:
      'Charcoal civic street study celebrating neighborhood artisans and green walkways.',
    likes: 94,
    liked: true,
  },
  {
    id: 'cre-3',
    title: 'Why Verified Ward News Matters for Youth',
    author: 'Farhana Yasmin',
    institution: 'Rajshahi Collegiate School',
    category: 'Civic Essay',
    summary:
      'Short reflection on how comment-free local verification stops panic during monsoon alerts.',
    likes: 81,
    liked: false,
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    category: 'Quiz',
    question:
      'Under Civinity’s Verified vs Misleading system, who casts the primary verification vote on a local news report?',
    options: [
      'Any internet user worldwide',
      'Verified citizens living in that news area',
      'Anonymous guest accounts',
      'Only automated bots',
    ],
    correctIndex: 1,
    points: 50,
  },
  {
    id: 'q-2',
    category: 'General Knowledge',
    question:
      'Which document pair can be used for Citizen Based Secure Registration in Civinity?',
    options: [
      'Library Card or Gym Pass',
      'NID or Birth Certificate',
      'Electricity Bill only',
      'Social media handle',
    ],
    correctIndex: 1,
    points: 50,
  },
  {
    id: 'q-3',
    category: 'General Knowledge',
    question:
      'Which river runs directly along the western side of Dhaka city?',
    options: ['Surma', 'Buriganga', 'Karnaphuli', 'Padma'],
    correctIndex: 1,
    points: 50,
  },
];

export const INITIAL_SPORTS_CHALLENGES: SportsChallengeItem[] = [
  {
    id: 'sp-1',
    title: 'Inter-Ward U19 Football Qualifier',
    area: 'Mirpur-10, Dhaka',
    schedule: 'Friday · 4:00 PM · Ward Ground',
    participants: 64,
    joined: false,
  },
  {
    id: 'sp-2',
    title: 'Saturday Morning 5K Civic Run',
    area: 'Hatirjheel / Mirpur Link',
    schedule: 'Saturday · 6:30 AM',
    participants: 118,
    joined: true,
  },
  {
    id: 'sp-3',
    title: 'School Badminton Doubles Cup',
    area: 'Boalia, Rajshahi',
    schedule: 'Sunday · 3:30 PM',
    participants: 36,
    joined: false,
  },
];

export const INITIAL_CHAT_THREADS: ChatThread[] = [
  {
    id: 'chat-1',
    type: 'direct',
    name: 'Ward 03 Helpdesk Officer',
    roleOrMembers: '1-to-1 Direct · Administration Desk',
    area: 'Mirpur-10, Dhaka',
    lastMessage: 'Crew assigned to inspect the Road 6 streetlights tonight.',
    time: '10m',
    unread: 1,
    messages: [
      {
        id: 'm1',
        sender: 'You',
        isMe: true,
        text: 'Hello, I submitted CMP-4098 for the flickering poles on Road 6.',
        time: '08:50 AM',
      },
      {
        id: 'm2',
        sender: 'Ward 03 Helpdesk Officer',
        isMe: false,
        text: 'Thank you, Tanvir. Crew assigned to inspect the Road 6 streetlights tonight.',
        time: '09:02 AM',
      },
    ],
  },
  {
    id: 'chat-2',
    type: 'direct',
    name: 'Nusrat Jahan',
    roleOrMembers: '1-to-1 Direct · Verified Student Lead',
    area: 'Mirpur-10, Dhaka',
    lastMessage: 'Did you check the science lab feedback form?',
    time: '1h',
    unread: 0,
    messages: [
      {
        id: 'm3',
        sender: 'Nusrat Jahan',
        isMe: false,
        text: 'Did you check the science lab feedback form?',
        time: '08:10 AM',
      },
    ],
  },
  {
    id: 'chat-3',
    type: 'community',
    name: 'Mirpur-10 Verified Citizens',
    roleOrMembers: 'Community Chat · 1,420 Verified Members',
    area: 'Mirpur-10, Dhaka',
    lastMessage: 'WASA pressure is normal in Block C after 7:40 AM.',
    time: '5m',
    unread: 3,
    messages: [
      {
        id: 'm4',
        sender: 'Mahmud (Block D)',
        isMe: false,
        text: 'Has anyone noticed low water pressure near Block C?',
        time: '08:40 AM',
      },
      {
        id: 'm5',
        sender: 'Farhana (Block C)',
        isMe: false,
        text: 'WASA pressure is normal in Block C after 7:40 AM.',
        time: '09:07 AM',
      },
    ],
  },
  {
    id: 'chat-4',
    type: 'community',
    name: 'Dhaka Youth Quiz & Sports',
    roleOrMembers: 'Community Chat · 680 Members',
    area: 'Dhaka North',
    lastMessage: 'Friday U19 Football roster closes at 6 PM!',
    time: '42m',
    unread: 0,
    messages: [
      {
        id: 'm6',
        sender: 'Sports Coordinator',
        isMe: false,
        text: 'Friday U19 Football roster closes at 6 PM!',
        time: '08:30 AM',
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: CivicNotification[] = [
  {
    id: 'n-1',
    title: 'Area Verification Active: Mirpur-10, Dhaka',
    body: '2 local news reports in your ward need primary Verified vs Misleading votes.',
    time: '12m ago',
    category: 'News',
    read: false,
  },
  {
    id: 'n-2',
    title: 'Problem Report #CMP-4104 Updated',
    body: 'Ward 03 engineering desk marked the school gate manhole report as In Review.',
    time: '30m ago',
    category: 'Problem',
    read: false,
  },
  {
    id: 'n-3',
    title: 'Weekly Quiz & Sports Challenge Live',
    body: 'Earn +50 civic points in today’s General Knowledge & Civic Verification quiz.',
    time: '2h ago',
    category: 'Creative',
    read: true,
  },
  {
    id: 'n-4',
    title: 'NID Credential Vault Protected',
    body: 'Your NID hash and OTP lock passed today’s automatic privacy audit.',
    time: 'Yesterday',
    category: 'Verification',
    read: true,
  },
];

export const INITIAL_SECURITY: SecuritySettings = {
  twoFactorOtp: true,
  hidePhoneInCommunity: true,
  hideSchoolOnPublicPosts: false,
  areaLockVoting: true,
  encryptedNidVault: true,
};
