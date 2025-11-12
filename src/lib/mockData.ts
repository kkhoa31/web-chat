// Mock categories for friends
export const mockCategories = [
  { id: 'cat1', name: 'Khách hàng', color: '#EF4444' },
  { id: 'cat2', name: 'Gia đình', color: '#22C55E' },
  { id: 'cat3', name: 'Công việc', color: '#F97316' },
  { id: 'cat4', name: 'Bạn bè', color: '#A855F7' },
  { id: 'cat5', name: 'Trả lời sau', color: '#EAB308' },
  { id: 'cat6', name: 'Đồng nghiệp', color: '#3B82F6' },
  { id: 'cat7', name: 'Em Yêu', color: '#EF4444' },
];

// Mock categories for groups
export const mockGroupCategories = [
  { id: 'gcat1', name: 'Dự án', color: '#3B82F6' },
  { id: 'gcat2', name: 'Học tập', color: '#22C55E' },
  { id: 'gcat3', name: 'Sở thích', color: '#A855F7' },
  { id: 'gcat4', name: 'Công việc', color: '#F97316' },
  { id: 'gcat5', name: 'Quan trọng', color: '#EF4444' },
];

// Mock friend requests
export const mockFriendRequests = {
  received: [
    {
      id: 'req1',
      userId: 'user1',
      name: 'Xuân Hương',
      avatar: '',
      phone: '+84 912 345 678',
      date: '08/10',
      message: 'Em chào anh a. Em bên phòng dịch vụ liên kết với thẻ tín dụng ngân hàng',
    },
    {
      id: 'req2',
      userId: 'user2',
      name: 'Tuyết Linh',
      avatar: '',
      phone: '+84 923 456 789',
      date: '25/09',
      message: 'Thị trường hôi ký thuật quanh 1660, em hỗ trợ anh thêm góc nhìn & chiến lược phù hợp nhé',
    },
    {
      id: 'req3',
      userId: 'user3',
      name: 'Như Như',
      avatar: '',
      phone: '+84 934 567 890',
      date: '21/08',
      message: 'Hi anh Khoa, em là Như nhân sự tuyển dụng công ty Bán Việt',
    },
  ],
  sent: [
    {
      id: 'sent1',
      userId: 'user4',
      name: 'Duy Lâm',
      avatar: '',
      date: '25/09',
      status: 'Bạn đã gửi lời mời',
    },
    {
      id: 'sent2',
      userId: 'user5',
      name: 'Hồ Sơn',
      avatar: '',
      date: 'Bạn đã gửi lời mời',
      status: 'Bạn đã gửi lời mời',
    },
    {
      id: 'sent3',
      userId: 'user6',
      name: 'Linh Hồng',
      avatar: '',
      date: 'Bạn đã gửi lời mời',
      status: 'Bạn đã gửi lời mời',
    },
  ],
};

// Mock groups and communities
export const mockGroups = {
  'g1': {
    id: 'g1',
    name: 'Product Development Team',
    description: 'Main team for product development',
    avatar: '',
    memberCount: 156,
    lastActivity: new Date('2025-10-25T14:30:00').getTime(),
    type: 'group' as const,
    isManaged: true,
  },
  'g2': {
    id: 'g2',
    name: 'Design Community',
    description: 'Community for designers',
    avatar: '',
    memberCount: 2341,
    lastActivity: new Date('2025-10-25T12:15:00').getTime(),
    type: 'community' as const,
    isManaged: true,
  },
  'g3': {
    id: 'g3',
    name: 'Marketing Squad',
    description: 'Marketing team discussions',
    avatar: '',
    memberCount: 45,
    lastActivity: new Date('2025-10-25T10:20:00').getTime(),
    type: 'group' as const,
    isManaged: false,
  },
  'g4': {
    id: 'g4',
    name: 'Tech Enthusiasts',
    description: 'Technology and innovation community',
    avatar: '',
    memberCount: 5672,
    lastActivity: new Date('2025-10-24T16:45:00').getTime(),
    type: 'community' as const,
    isManaged: false,
  },
  'g5': {
    id: 'g5',
    name: 'Sales Team',
    description: 'Sales department group',
    avatar: '',
    memberCount: 32,
    lastActivity: new Date('2025-10-24T09:30:00').getTime(),
    type: 'group' as const,
    isManaged: true,
  },
  'g6': {
    id: 'g6',
    name: 'Frontend Developers',
    description: 'Frontend development community',
    avatar: '',
    memberCount: 1234,
    lastActivity: new Date('2025-10-23T18:00:00').getTime(),
    type: 'community' as const,
    isManaged: false,
  },
  'g7': {
    id: 'g7',
    name: 'Project Alpha',
    description: 'Alpha project team',
    avatar: '',
    memberCount: 12,
    lastActivity: new Date('2025-10-23T14:25:00').getTime(),
    type: 'group' as const,
    isManaged: false,
  },
  'g8': {
    id: 'g8',
    name: 'Gaming Community',
    description: 'Gaming enthusiasts',
    avatar: '',
    memberCount: 8934,
    lastActivity: new Date('2025-10-22T20:10:00').getTime(),
    type: 'community' as const,
    isManaged: true,
  },
};

// Mock data cho contacts và conversations
export const mockContacts = {
  '1': {
    id: '1',
    name: 'Elmer Laverty',
    role: 'Senior Software Engineer',
    email: 'elmer.laverty@company.com',
    phone: '+1 (555) 234-5678',
    status: 'online' as const,
    avatar: '',
  },
  '2': {
    id: '2',
    name: 'Florencio Dorrance',
    role: 'Product Manager',
    email: 'florencio.dorrance@company.com',
    phone: '+1 (555) 345-6789',
    status: 'online' as const,
    avatar: '',
  },
  '3': {
    id: '3',
    name: 'Lavern Laboy',
    role: 'UX Designer',
    email: 'lavern.laboy@company.com',
    phone: '+1 (555) 456-7890',
    status: 'online' as const,
    avatar: '',
  },
  '4': {
    id: '4',
    name: 'Titus Kitamura',
    role: 'Backend Developer',
    email: 'titus.kitamura@company.com',
    phone: '+1 (555) 567-8901',
    status: 'away' as const,
    avatar: '',
  },
  '5': {
    id: '5',
    name: 'Geoffrey Mott',
    role: 'Marketing Manager',
    email: 'geoffrey.mott@company.com',
    phone: '+1 (555) 678-9012',
    status: 'offline' as const,
    avatar: '',
  },
  '6': {
    id: '6',
    name: 'Alfonzo Schuessler',
    role: 'DevOps Engineer',
    email: 'alfonzo.schuessler@company.com',
    phone: '+1 (555) 789-0123',
    status: 'busy' as const,
    avatar: '',
  },
};

// Mock shared media data per contact
export const mockSharedMedia = {
  '1': {
    photos: [
      'https://images.unsplash.com/photo-1493134799591-2c9eed26201a?w=400',
      'https://images.unsplash.com/photo-1532980400857-e8d9d275d858?w=400',
      'https://images.unsplash.com/photo-1701664368345-e3bec90acd53?w=400',
      'https://images.unsplash.com/photo-1533776992670-a72f4c28235e?w=400',
    ],
    files: [
      { id: '1', name: 'Project_Proposal.pdf', size: '1.8 MB', date: '24/10/2025', type: 'pdf', color: 'bg-red-500' },
      { id: '2', name: 'Design_System.sketch', size: '12.4 MB', date: '22/10/2025', type: 'sketch', color: 'bg-orange-500' },
    ],
    links: [
      { id: '1', title: 'GitHub - Project Repository', url: 'github.com/project/repo', date: '23/10', favicon: '💻' },
    ],
  },
  '2': {
    photos: [
      'https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?w=400',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=400',
      'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=400',
      'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=400',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400',
      'https://images.unsplash.com/photo-1493134799591-2c9eed26201a?w=400',
      'https://images.unsplash.com/photo-1532980400857-e8d9d275d858?w=400',
    ],
    files: [
      { id: '1', name: 'Q4_Marketing_Strategy.pdf', size: '2.4 MB', date: '24/10/2025', type: 'pdf', color: 'bg-red-500' },
      { id: '2', name: 'Product_Roadmap_2025.pptx', size: '5.8 MB', date: '22/10/2025', type: 'pptx', color: 'bg-orange-500' },
      { id: '3', name: 'Meeting_Notes_October.docx', size: '156 KB', date: '20/10/2025', type: 'docx', color: 'bg-blue-500' },
      { id: '4', name: 'Budget_Analysis_Q3.xlsx', size: '892 KB', date: '18/10/2025', type: 'xlsx', color: 'bg-green-500' },
      { id: '5', name: 'Team_Presentation.pdf', size: '3.2 MB', date: '15/10/2025', type: 'pdf', color: 'bg-red-500' },
    ],
    links: [
      { id: '1', title: 'Figma Design System - Latest Updates', url: 'www.figma.com/design/abc123', date: '23/10', favicon: '🎨' },
      { id: '2', title: 'GitHub Repository - Project Phoenix', url: 'github.com/company/phoenix', date: '21/10', favicon: '💻' },
      { id: '3', title: 'Google Docs - Sprint Planning Q4', url: 'docs.google.com/document/d/xyz', date: '19/10', favicon: '📄' },
      { id: '4', title: 'Notion - Product Requirements', url: 'notion.so/Product-Requirements', date: '17/10', favicon: '📝' },
    ],
  },
  '3': {
    photos: [
      'https://images.unsplash.com/photo-1701664368345-e3bec90acd53?w=400',
      'https://images.unsplash.com/photo-1533776992670-a72f4c28235e?w=400',
      'https://images.unsplash.com/photo-1737868131581-6379cdee4ec3?w=400',
    ],
    files: [
      { id: '1', name: 'UI_Mockups_v2.fig', size: '8.2 MB', date: '24/10/2025', type: 'figma', color: 'bg-purple-500' },
      { id: '2', name: 'User_Research.pdf', size: '3.1 MB', date: '21/10/2025', type: 'pdf', color: 'bg-red-500' },
    ],
    links: [
      { id: '1', title: 'Dribbble - Design Inspiration', url: 'dribbble.com/shots/12345', date: '22/10', favicon: '🎨' },
      { id: '2', title: 'Behance - Portfolio', url: 'behance.net/gallery/67890', date: '20/10', favicon: '🎯' },
    ],
  },
  '4': {
    photos: [
      'https://images.unsplash.com/photo-1737868131581-6379cdee4ec3?w=400',
      'https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?w=400',
    ],
    files: [
      { id: '1', name: 'API_Documentation.pdf', size: '1.5 MB', date: '23/10/2025', type: 'pdf', color: 'bg-red-500' },
      { id: '2', name: 'Database_Schema.sql', size: '45 KB', date: '20/10/2025', type: 'sql', color: 'bg-green-500' },
      { id: '3', name: 'Server_Config.yml', size: '12 KB', date: '18/10/2025', type: 'yml', color: 'bg-blue-500' },
    ],
    links: [
      { id: '1', title: 'Stack Overflow - Solution', url: 'stackoverflow.com/questions/123', date: '21/10', favicon: '💬' },
    ],
  },
  '5': {
    photos: [
      'https://images.unsplash.com/photo-1532980400857-e8d9d275d858?w=400',
      'https://images.unsplash.com/photo-1493134799591-2c9eed26201a?w=400',
    ],
    files: [
      { id: '1', name: 'Campaign_Report_Q3.xlsx', size: '2.1 MB', date: '24/10/2025', type: 'xlsx', color: 'bg-green-500' },
      { id: '2', name: 'Social_Media_Calendar.pdf', size: '980 KB', date: '22/10/2025', type: 'pdf', color: 'bg-red-500' },
    ],
    links: [
      { id: '1', title: 'Google Analytics Dashboard', url: 'analytics.google.com/dashboard', date: '23/10', favicon: '📊' },
      { id: '2', title: 'MailChimp Campaign', url: 'mailchimp.com/campaigns/abc', date: '21/10', favicon: '📧' },
    ],
  },
  '6': {
    photos: [
      'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=400',
      'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=400',
      'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=400',
    ],
    files: [
      { id: '1', name: 'Docker_Compose.yml', size: '8 KB', date: '24/10/2025', type: 'yml', color: 'bg-blue-500' },
      { id: '2', name: 'CI_CD_Pipeline.pdf', size: '1.2 MB', date: '22/10/2025', type: 'pdf', color: 'bg-red-500' },
      { id: '3', name: 'Kubernetes_Config.yaml', size: '15 KB', date: '20/10/2025', type: 'yaml', color: 'bg-blue-500' },
    ],
    links: [
      { id: '1', title: 'AWS Console - EC2 Instances', url: 'console.aws.amazon.com/ec2', date: '23/10', favicon: '☁️' },
      { id: '2', title: 'Jenkins Build Status', url: 'jenkins.company.com/job/main', date: '22/10', favicon: '🔧' },
    ],
  },
};
