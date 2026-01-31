
import { Role, User, Chat, Community, Task, Activity } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Dr. Sarah Smith',
  role: Role.ADMIN,
  state: 'CA',
  avatar: 'https://picsum.photos/seed/sarah/200',
  xp: 1250,
  badges: ['Top Performer', 'Fast Responder']
};

export const MOCK_STAFF: User[] = [
  CURRENT_USER,
  { id: 'u2', name: 'Nurse Jessica', role: Role.STAFF, state: 'NY', avatar: 'https://picsum.photos/seed/jess/200', xp: 1420 },
  { id: 'u3', name: 'Dr. Michael Chen', role: Role.STAFF, state: 'TX', avatar: 'https://picsum.photos/seed/mike/200', xp: 980 },
  { id: 'u4', name: 'Elena Rodriguez', role: Role.STAFF, state: 'CA', avatar: 'https://picsum.photos/seed/elena/200', xp: 1100 },
  { id: 'u5', name: 'Sam Wilson', role: Role.STAFF, state: 'NY', avatar: 'https://picsum.photos/seed/sam/200', xp: 850 },
  { id: 'u6', name: 'Dr. Amanda Lee', role: Role.STAFF, state: 'TX', avatar: 'https://picsum.photos/seed/amanda/200', xp: 1380 },
];

export const MOCK_CHATS: Chat[] = [
  { id: 'c1', name: 'Clinical Ops NY', participants: ['u1', 'u2', 'u3'], lastMessage: 'The new laser arrived today.', isGroup: true, isMuted: false, unreadCount: 2 },
  { id: 'c2', name: 'Nurse Jessica', participants: ['u1', 'u4'], lastMessage: 'Meeting link sent.', isGroup: false, isMuted: true, unreadCount: 0 },
  { id: 'c3', name: 'Training - Texas Team', participants: ['u1', 'u5', 'u6'], lastMessage: 'Great progress everyone!', isGroup: true, isMuted: false, unreadCount: 0 },
];

export const MOCK_COMMUNITIES: Community[] = [
  {
    id: 'com1',
    name: 'Clinical Excellence',
    description: 'Shared knowledge for all practitioners.',
    purpose: 'CLINICAL',
    size: 'WHOLE_CLINIC',
    guidelines: '1. Patient confidentiality is paramount. 2. Share peer-reviewed data only. 3. Respect all colleagues.',
    memberCount: 45,
    image: 'https://picsum.photos/seed/clinic/300/200'
  },
  {
    id: 'com2',
    name: 'TX Operations',
    description: 'Daily logistics and scheduling for Texas locations.',
    purpose: 'OPERATIONS',
    size: 'DEPARTMENT',
    guidelines: '1. Update status by 9AM. 2. Keep it professional.',
    memberCount: 12,
    image: 'https://picsum.photos/seed/ops/300/200'
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Review New Protocol',
    description: 'Please review the updated chemical peel protocol for NY staff.',
    deadline: new Date(Date.now() + 86400000),
    reward: '$50 Bonus Credit',
    xpReward: 150,
    status: 'PENDING',
    assignedTo: ['u1', 'u2'],
    isPersonal: false,
    isSaved: true
  },
  {
    id: 't2',
    title: 'Equipment Maintenance',
    description: 'Clean the HydraFacial machine.',
    deadline: new Date(Date.now() - 3600000),
    reward: 'Priority Choice for next shift',
    xpReward: 75,
    status: 'COMPLETED',
    assignedTo: ['u1'],
    isPersonal: true
  }
];

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: 'a1',
    title: 'Monthly Strategy Sync',
    type: 'ONLINE',
    startTime: new Date(Date.now() + 172800000),
    endTime: new Date(Date.now() + 176400000),
    link: 'https://zoom.us/j/123456',
    description: 'Quarterly planning and review.',
    isSaved: false,
    xpReward: 50
  },
  {
    id: 'a2',
    title: 'Team Building Dinner',
    type: 'OFFLINE',
    startTime: new Date(Date.now() + 345600000),
    endTime: new Date(Date.now() + 352800000),
    location: 'Bistro Med, NYC',
    description: 'Celebrating our anniversary!',
    isSaved: true,
    xpReward: 100
  }
];
