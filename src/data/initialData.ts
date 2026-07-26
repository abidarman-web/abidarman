import { Game, GameComment, Achievement, UserProfile, LegalDocument } from '../types';

export const INITIAL_GAMES: Game[] = [
  {
    id: 'yourcraft-3d',
    title: 'YourCraft — 3D Voxel World',
    slug: 'yourcraft-3d',
    description:
      'An infinite procedurally generated 3D voxel world built with Three.js. Explore biomes, dig caves, collect ores, craft items, build structures, and meet animals and villagers.',
    category: 'Sandbox',
    tags: ['Minecraft', 'Three.js', 'Voxel', 'Sandbox', '3D', 'Crafting'],
    coverUrl: 'https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&w=800&q=80',
    gameUrl: '/games/yourcraft/index.html',
    isFeatured: true,
    isTrending: true,
    isTopRated: true,
    isVerifiedDev: true,
    rating: 4.9,
    ratingCount: 1420,
    playCount: 12840,
    favoriteCount: 3950,
    authorName: 'MegaPlay Dev Studio',
    authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
    authorRole: 'developer',
    version: 'v1.4.0',
    controls: [
      { key: 'W A S D', action: 'Move Player' },
      { key: 'Space', action: 'Jump / Swim Up' },
      { key: 'Double Space', action: 'Toggle Fly Mode (Creative)' },
      { key: 'Shift', action: 'Sprint' },
      { key: 'Ctrl', action: 'Sneak' },
      { key: 'Left Click', action: 'Break Block / Mine' },
      { key: 'Right Click', action: 'Place Block / Interact' },
      { key: 'E', action: 'Open Inventory & Crafting' },
      { key: '1 - 9', action: 'Select Hotbar Slot' },
      { key: 'Esc / F3', action: 'Pause Menu / Debug Info' },
    ],
    sandboxVerified: true,
    sizeMB: 2.4,
    createdAt: '2026-07-01',
    updatedAt: '2026-07-25',
  },
  {
    id: 'subway-dash-3d',
    title: 'Subway Surfer 3D Dash',
    slug: 'subway-dash-3d',
    description:
      'High-speed 3D infinite runner on city subway tracks! Dodge incoming trains, slide under barriers, collect shiny gold coins, and climb the highscore leaderboard.',
    category: 'Arcade',
    tags: ['Subway Surfers', 'Runner', '3D', 'Arcade', 'Action'],
    coverUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
    gameUrl: '/games/subway-runner/index.html',
    isFeatured: true,
    isTrending: true,
    isTopRated: false,
    isVerifiedDev: true,
    rating: 4.7,
    ratingCount: 890,
    playCount: 9420,
    favoriteCount: 2100,
    authorName: 'Alex Speedster',
    authorAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80',
    authorRole: 'developer',
    version: 'v2.1.0',
    controls: [
      { key: 'A / D or ← / →', action: 'Switch Lanes' },
      { key: 'W or Space / ↑', action: 'Jump Over Obstacles' },
    ],
    sandboxVerified: true,
    sizeMB: 1.8,
    createdAt: '2026-07-10',
    updatedAt: '2026-07-24',
  },
  {
    id: 'voxel-obby-world',
    title: 'Robloxia Voxel Obby',
    slug: 'voxel-obby-world',
    description:
      'Precision 3D platforming obby inspired by Roblox! Jump across floating voxel islands, avoid lava pits, and conquer all 5 obstacle tower stages.',
    category: 'Platformer',
    tags: ['Roblox', 'Obby', '3D', 'Platformer', 'Parkour'],
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    gameUrl: '/games/roblox-obby/index.html',
    isFeatured: false,
    isTrending: true,
    isTopRated: true,
    isVerifiedDev: false,
    rating: 4.8,
    ratingCount: 650,
    playCount: 5200,
    favoriteCount: 1430,
    authorName: 'VoxelCraft Studio',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    authorRole: 'developer',
    version: 'v1.0.2',
    controls: [
      { key: 'W A S D', action: 'Move Character' },
      { key: 'Space', action: 'Jump' },
    ],
    sandboxVerified: true,
    sizeMB: 1.2,
    createdAt: '2026-07-15',
    updatedAt: '2026-07-20',
  },
  {
    id: 'neon-space-arena',
    title: 'Neon Cyber Starfighter',
    slug: 'neon-space-arena',
    description:
      'Retro arcade space shooter featuring synthwave aesthetics, laser cannons, power-ups, and intense alien boss battles.',
    category: 'Action',
    tags: ['Space', 'Shooter', 'Retro', 'Arcade', 'Action'],
    coverUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    gameUrl: '/games/subway-runner/index.html', // playable fallbacks
    isFeatured: false,
    isTrending: false,
    isTopRated: true,
    isVerifiedDev: true,
    rating: 4.6,
    ratingCount: 420,
    playCount: 3100,
    favoriteCount: 890,
    authorName: 'RetroPulse',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    authorRole: 'developer',
    version: 'v1.1.0',
    controls: [
      { key: 'Mouse', action: 'Aim & Move Ship' },
      { key: 'Click / Space', action: 'Fire Laser Cannons' },
    ],
    sandboxVerified: true,
    sizeMB: 3.1,
    createdAt: '2026-07-18',
    updatedAt: '2026-07-22',
  },
];

export const INITIAL_COMMENTS: GameComment[] = [
  {
    id: 'c1',
    gameId: 'yourcraft-3d',
    authorName: 'CraftMaster99',
    authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
    isVerifiedDev: true,
    text: 'This 3D voxel engine runs so smooth at 60fps right in the browser! The biome generation and cave systems are insane!',
    rating: 5,
    timestamp: '2 hours ago',
    likesCount: 28,
  },
  {
    id: 'c2',
    gameId: 'yourcraft-3d',
    authorName: 'PixelExplorer',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    isVerifiedDev: false,
    text: 'Love the creative flight mode and crafting recipes! MegaPlay is definitely my favorite place for browser gaming now.',
    rating: 5,
    timestamp: '5 hours ago',
    likesCount: 14,
  },
  {
    id: 'c3',
    gameId: 'subway-dash-3d',
    authorName: 'SpeedyGamer',
    authorAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80',
    isVerifiedDev: false,
    text: 'Super addictive subway runner! Got to score 12,450 before hitting the train. Controls feel super responsive.',
    rating: 5,
    timestamp: '1 day ago',
    likesCount: 9,
  },
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: '100 Plays Milestone',
    description: 'Reach 100 total plays across your uploaded games on MegaPlay.',
    iconName: 'Play',
    unlocked: true,
    progress: 100,
    maxProgress: 100,
    badgeType: 'Plays',
  },
  {
    id: 'ach-2',
    title: '1,000 Plays Specialist',
    description: 'Surpass 1,000 total game plays on the platform.',
    iconName: 'Flame',
    unlocked: true,
    progress: 1000,
    maxProgress: 1000,
    badgeType: 'Plays',
  },
  {
    id: 'ach-3',
    title: '10,000 Plays Legend',
    description: 'Achieve 10,000 total game sessions for your created games.',
    iconName: 'Trophy',
    unlocked: true,
    progress: 12840,
    maxProgress: 10000,
    badgeType: 'Plays',
  },
  {
    id: 'ach-4',
    title: 'Top Rated Creator',
    description: 'Maintain an average rating of 4.8 stars or higher across games.',
    iconName: 'Star',
    unlocked: true,
    progress: 4.9,
    maxProgress: 4.8,
    badgeType: 'Rating',
  },
  {
    id: 'ach-5',
    title: 'Trending Game Developer',
    description: 'Have a game featured in the MegaPlay Trending section.',
    iconName: 'TrendingUp',
    unlocked: true,
    progress: 1,
    maxProgress: 1,
    badgeType: 'Trending',
  },
  {
    id: 'ach-6',
    title: 'Verified Developer Badge',
    description: 'Pass security sandboxing checks and publish 3+ verified web games.',
    iconName: 'ShieldCheck',
    unlocked: true,
    progress: 3,
    maxProgress: 3,
    badgeType: 'Developer',
  },
];

export const INITIAL_USER: UserProfile = {
  id: 'u-1',
  name: 'MegaPlay Dev',
  email: 'developer@megaplay.io',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
  role: 'developer',
  isVerifiedDev: true,
  bio: 'Building lightweight, ultra-performant 3D HTML5 & Three.js browser games for MegaPlay.',
  uploadedGamesCount: 4,
  totalPlaysCount: 30560,
  favorites: ['yourcraft-3d', 'subway-dash-3d'],
  achievements: INITIAL_ACHIEVEMENTS,
};

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: 'privacy',
    title: 'Privacy Policy',
    slug: 'privacy-policy',
    icon: 'Shield',
    lastUpdated: 'July 26, 2026',
    content: `### MegaPlay Privacy Policy

Welcome to **MegaPlay**! Your privacy and security are paramount. This Privacy Policy explains how we collect, protect, and use data when you use our browser gaming platform.

#### 1. Information We Collect
- **Account Information:** Username, email address, avatar, and developer credentials when creating an account.
- **Gameplay Telemetry:** Favorite games, rating feedback, achievement milestones, and game play counts.
- **Developer Uploads:** Submitted HTML/ZIP game packages, version tags, and asset thumbnails.

#### 2. Sandboxing & Security Safeguards
All uploaded web games run inside strict HTML5 sandboxed IFrames (\`sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-pointer-lock"\`). Games are isolated from our primary server domain and cannot access other players' sensitive browser storage or credentials.

#### 3. Advertising & Cookies
MegaPlay displays unobtrusive advertisement units powered by Google AdSense to support our free developer platform. Cookies are used strictly for session persistence, theme preferences, and localized ad delivery without invasive tracking.`,
  },
  {
    id: 'terms',
    title: 'Terms of Service',
    slug: 'terms-of-service',
    icon: 'FileText',
    lastUpdated: 'July 26, 2026',
    content: `### MegaPlay Terms of Service

By accessing or uploading games to **MegaPlay**, you agree to abide by these Terms of Service.

#### 1. User Account & Developer Code
- You are responsible for maintaining the confidentiality of your credentials.
- Developers retain full intellectual property ownership of their uploaded HTML5 / Three.js games while granting MegaPlay a non-exclusive license to host and stream the game to global users.

#### 2. Prohibited Game Content
Uploaded games MUST NOT contain:
- Malicious JavaScript code, keyloggers, cryptominers, or unauthorized network redirects.
- Exploitative, harmful, or non-consensual content.
- Copyright-infringing assets without proper licensing or developer consent.

#### 3. Service Availability
MegaPlay reserves the right to suspend or remove any game that violates security sandboxing rules, size constraints (>50MB), or community safety guidelines.`,
  },
  {
    id: 'cookies',
    title: 'Cookie Policy',
    slug: 'cookie-policy',
    icon: 'Cookie',
    lastUpdated: 'July 26, 2026',
    content: `### MegaPlay Cookie Policy

MegaPlay uses essential cookies and local storage tokens to ensure seamless platform operation.

#### 1. Essential Cookies
- **Theme Preferences:** Storing your preference for Light or Dark mode.
- **Session Auth:** Remembering active developer login state.
- **Game Progress:** Saving local game checkpoints (e.g. YourCraft voxel world state).

#### 2. Third-Party Ad Cookies
Google AdSense uses cookies to serve unobtrusive advertisements based on standard web visits. You can manage your ad personalization settings at any time via your browser settings.`,
  },
  {
    id: 'dmca',
    title: 'DMCA / Copyright Policy',
    slug: 'dmca-policy',
    icon: 'Scale',
    lastUpdated: 'July 26, 2026',
    content: `### DMCA & Copyright Infringement Notice

MegaPlay respects copyright laws and responds promptly to DMCA takedown notices.

If you believe a game hosted on MegaPlay infringes your copyright, please submit a notice containing:
1. Identification of the copyrighted work claimed to have been infringed.
2. Direct URL link to the game on MegaPlay.
3. Your contact information (Name, Email, Physical Address).
4. A statement under penalty of perjury that the information is accurate.

Submit notices to **copyright@megaplay.io**.`,
  },
  {
    id: 'community',
    title: 'Community Guidelines',
    slug: 'community-guidelines',
    icon: 'Users',
    lastUpdated: 'July 26, 2026',
    content: `### MegaPlay Community Guidelines

MegaPlay is built for gamers and developers to share creativity.
- **Be Respectful:** Constructive feedback in game reviews and comments is encouraged. Harassment or toxic behavior will lead to account suspension.
- **No Spamming:** Do not flood game comment sections or game upload forms with spam links.
- **Fair Play:** Do not attempt to reverse-engineer or breach sandbox container security.`,
  },
  {
    id: 'developer-agreement',
    title: 'Developer Agreement',
    slug: 'developer-agreement',
    icon: 'Code',
    lastUpdated: 'July 26, 2026',
    content: `### Developer Publishing Agreement

#### 1. File Sandboxing
Every uploaded ZIP or HTML file is scanned prior to publishing. Games run in an isolated origin iframe.

#### 2. Revenue & Ad Placements
Developers receive recognition and badge credentials. Ad placements on MegaPlay are placed in designated areas (Sidebar, Between Lists, Below Description, Footer) and NEVER inside active game canvas viewports.`,
  },
];
