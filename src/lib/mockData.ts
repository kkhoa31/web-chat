// Temporary mock data for development
export const mockContacts = {
  '1': {
    id: '1',
    name: 'John Doe',
    avatar: '',
    status: 'online' as const,
    phone: '+1234567890',
    email: 'john@example.com',
    role: 'Developer',
  },
  '2': {
    id: '2',
    name: 'Jane Smith',
    avatar: '',
    status: 'offline' as const,
    phone: '+0987654321',
    email: 'jane@example.com',
    role: 'Designer',
  },
};

export const mockSharedMedia = {
  '1': {
    images: [] as string[],
    files: [] as Array<{
      id: string;
      name: string;
      size: string;
      type: string;
      color: string;
      date: string;
    }>,
    links: [] as Array<{
      id: string;
      title: string;
      url: string;
      favicon: string;
      date: string;
    }>,
  },
  '2': {
    images: [] as string[],
    files: [] as Array<{
      id: string;
      name: string;
      size: string;
      type: string;
      color: string;
      date: string;
    }>,
    links: [] as Array<{
      id: string;
      title: string;
      url: string;
      favicon: string;
      date: string;
    }>,
  },
};
