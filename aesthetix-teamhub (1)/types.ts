
export enum Role {
  ADMIN = 'ADMIN',
  STAFF = 'STAFF'
}

export interface User {
  id: string;
  name: string;
  role: Role;
  state: 'CA' | 'NY' | 'TX';
  avatar: string;
  xp: number;
  badges?: string[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  isRead: boolean;
  isAdminAnnouncement?: boolean;
  isMuted?: boolean;
}

export interface Chat {
  id: string;
  name: string;
  participants: string[];
  lastMessage?: string;
  isGroup: boolean;
  isMuted: boolean;
  unreadCount: number;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  purpose: 'TRAINING' | 'OPERATIONS' | 'MARKETING' | 'CLINICAL';
  size: 'SMALL' | 'DEPARTMENT' | 'WHOLE_CLINIC';
  guidelines: string;
  memberCount: number;
  image: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: Date;
  reward: string;
  xpReward: number;
  status: 'PENDING' | 'COMPLETED';
  assignedTo: string[];
  isPersonal: boolean;
  isSaved?: boolean;
}

export interface Activity {
  id: string;
  title: string;
  type: 'ONLINE' | 'OFFLINE';
  startTime: Date;
  endTime: Date;
  location?: string;
  link?: string;
  description: string;
  isSaved?: boolean;
  xpReward?: number;
}

export type ViewType = 'CHAT' | 'COMMUNITIES' | 'ACTIVITY' | 'SAVED';
