export type UserRole = 'admin' | 'father' | 'guest';

export interface UserAccount {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar: string;
  title: string;
  pinCode: string;
  bio: string;
}

export type AppCategory =
  | 'School & STEM'
  | "Father's Digoff"
  | 'Utilities & Tools'
  | 'AI & Innovation'
  | 'Games & Interactive';

export type AppStatus = 'live' | 'staging' | 'maintenance' | 'offline';

export type DeploymentPlatform = 'Cloud Run' | 'Vercel' | 'Netlify' | 'GitHub Pages' | 'AI Studio' | 'Custom Server';

export interface AppItem {
  id: string;
  title: string;
  description: string;
  category: AppCategory;
  tags: string[];
  url: string;
  repoUrl: string;
  status: AppStatus;
  platform: DeploymentPlatform;
  iconName: string;
  author: string;
  launches: number;
  rating: number;
  lastUpdated: string;
  isPrivate: boolean;
  features: string[];
  embeddableUrl?: string;
  version: string;
  serverCostEstimate?: string;
}

export interface DeploymentLog {
  id: string;
  appId: string;
  appTitle: string;
  timestamp: string;
  status: 'Success' | 'Building' | 'Failed' | 'Rolled back';
  environment: 'Production' | 'Staging';
  deployedBy: string;
  notes: string;
  commitHash: string;
  platform: DeploymentPlatform;
}

export interface SharedTask {
  id: string;
  title: string;
  assignedTo: 'Abidarman' | 'Father' | 'Both';
  status: 'pending' | 'in_progress' | 'completed';
  category: string;
  dueDate: string;
  createdBy: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface ActivityFeedItem {
  id: string;
  user: string;
  action: string;
  appTitle?: string;
  timestamp: string;
  type: 'deploy' | 'edit' | 'task' | 'ai' | 'access';
}
