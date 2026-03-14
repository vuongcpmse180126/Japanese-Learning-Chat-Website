// Mock Authentication Service
export type UserRole = 'admin' | 'moderator' | 'learner';
export type JLPTLevel = 'N5' | 'N4' | 'N3';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  avatar?: string;
  displayName: string;
  level?: string; // For learners: N5, N4, N3, or undefined = unranked
  joinedAt?: string;
}

export interface RegisterData {
  username: string;
  email: string;
  displayName: string;
  password: string;
}

// Internal stored user (includes password for mock auth)
interface StoredUser extends User {
  _password?: string;
}

// Mock users database (static)
const MOCK_USERS: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@nihongo.vn',
    role: 'admin',
    displayName: 'Quản trị viên',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    joinedAt: '2024-01-01'
  },
  {
    id: '2',
    username: 'moderator',
    email: 'mod@nihongo.vn',
    role: 'moderator',
    displayName: 'Người điều hành',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=moderator',
    joinedAt: '2024-01-05'
  },
  {
    id: '3',
    username: 'learner',
    email: 'learner@nihongo.vn',
    role: 'learner',
    displayName: 'Nguyễn Văn A',
    level: 'N5',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=learner',
    joinedAt: '2024-02-10'
  },
  {
    id: '4',
    username: 'learner2',
    email: 'learner2@nihongo.vn',
    role: 'learner',
    displayName: 'Trần Thị B',
    level: 'N3',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=learner2',
    joinedAt: '2024-03-15'
  }
];

// ──────────────── localStorage helpers ────────────────

const DYNAMIC_USERS_KEY = 'yumegoji_dynamic_users';
const LEVEL_OVERRIDES_KEY = 'yumegoji_level_overrides';
const PASSWORDS_KEY = 'yumegoji_passwords';

const getDynamicUsers = (): StoredUser[] => {
  try {
    const stored = localStorage.getItem(DYNAMIC_USERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch { return []; }
};

const saveDynamicUsers = (users: StoredUser[]) => {
  localStorage.setItem(DYNAMIC_USERS_KEY, JSON.stringify(users));
};

const getLevelOverrides = (): Record<string, string> => {
  try {
    const stored = localStorage.getItem(LEVEL_OVERRIDES_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch { return {}; }
};

const saveLevelOverrides = (overrides: Record<string, string>) => {
  localStorage.setItem(LEVEL_OVERRIDES_KEY, JSON.stringify(overrides));
};

const getPasswords = (): Record<string, string> => {
  try {
    const stored = localStorage.getItem(PASSWORDS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch { return {}; }
};

const savePassword = (userId: string, password: string) => {
  const passwords = getPasswords();
  passwords[userId] = password;
  localStorage.setItem(PASSWORDS_KEY, JSON.stringify(passwords));
};

// Apply level overrides to a user object
const applyOverrides = (user: User): User => {
  const overrides = getLevelOverrides();
  if (overrides[user.id] !== undefined) {
    return { ...user, level: overrides[user.id] };
  }
  return user;
};

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ──────────────── API ────────────────

export const mockAuthAPI = {

  // Login — supports both mock users and dynamically registered users
  async login(username: string, password: string): Promise<{ user: User; token: string }> {
    await delay(800);

    // Check dynamic users first
    const dynamicUsers = getDynamicUsers();
    const dynamicUser = dynamicUsers.find(u => u.username === username);
    if (dynamicUser) {
      const passwords = getPasswords();
      if (passwords[dynamicUser.id] !== password) {
        throw new Error('Tên đăng nhập hoặc mật khẩu không đúng');
      }
      const token = `mock_token_${dynamicUser.id}_${Date.now()}`;
      return { user: applyOverrides(dynamicUser), token };
    }

    // Check static mock users (password = username for demo)
    const mockUser = MOCK_USERS.find(u => u.username === username);
    if (!mockUser || password !== username) {
      throw new Error('Tên đăng nhập hoặc mật khẩu không đúng');
    }

    const token = `mock_token_${mockUser.id}_${Date.now()}`;
    return { user: applyOverrides(mockUser), token };
  },

  // Logout
  async logout(): Promise<void> {
    await delay(300);
  },

  // Verify token and get user
  async verifyToken(token: string): Promise<User | null> {
    await delay(400);

    // Extract user id — supports both numeric IDs and "dynamic_xxx" IDs
    const match = token.match(/mock_token_(.+)_\d+$/);
    if (!match) return null;

    const userId = match[1];

    // Check dynamic users
    const dynamicUser = getDynamicUsers().find(u => u.id === userId);
    if (dynamicUser) return applyOverrides(dynamicUser);

    // Check mock users
    const mockUser = MOCK_USERS.find(u => u.id === userId);
    if (mockUser) return applyOverrides(mockUser);

    return null;
  },

  // Register new learner
  async register(data: RegisterData): Promise<User> {
    await delay(1000);

    const allUsers: User[] = [...MOCK_USERS, ...getDynamicUsers()];

    if (allUsers.find(u => u.username === data.username)) {
      throw new Error('Tên đăng nhập đã tồn tại');
    }
    if (allUsers.find(u => u.email === data.email)) {
      throw new Error('Email đã được sử dụng');
    }

    const newUser: StoredUser = {
      id: `dynamic_${Date.now()}`,
      username: data.username,
      email: data.email,
      role: 'learner',
      displayName: data.displayName,
      level: undefined, // unranked until placement test
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.username}`,
      joinedAt: new Date().toISOString().split('T')[0],
      _password: data.password
    };

    const existing = getDynamicUsers();
    saveDynamicUsers([...existing, newUser]);
    savePassword(newUser.id, data.password);

    // Return clean User (no _password)
    const { _password: _, ...cleanUser } = newUser;
    return cleanUser;
  },

  // Update a learner's JLPT level (used by moderator & after placement test)
  async updateLearnerLevel(userId: string, level: string): Promise<void> {
    await delay(500);

    // Update in dynamic users list
    const dynamicUsers = getDynamicUsers();
    const idx = dynamicUsers.findIndex(u => u.id === userId);
    if (idx !== -1) {
      dynamicUsers[idx].level = level;
      saveDynamicUsers(dynamicUsers);
    }

    // Save level override (applies to ALL users including mock ones)
    const overrides = getLevelOverrides();
    overrides[userId] = level;
    saveLevelOverrides(overrides);
  },

  // Reset placement test — clears level assignment
  async resetPlacementTest(userId: string): Promise<void> {
    await delay(500);

    const dynamicUsers = getDynamicUsers();
    const idx = dynamicUsers.findIndex(u => u.id === userId);
    if (idx !== -1) {
      dynamicUsers[idx].level = undefined;
      saveDynamicUsers(dynamicUsers);
    }

    const overrides = getLevelOverrides();
    delete overrides[userId];
    saveLevelOverrides(overrides);
  },

  // Get all learners (mock + dynamic), with level overrides applied
  async getAllLearners(): Promise<User[]> {
    await delay(500);

    const mockLearners = MOCK_USERS.filter(u => u.role === 'learner').map(applyOverrides);
    const dynamicLearners = getDynamicUsers()
      .filter(u => u.role === 'learner')
      .map(u => {
        const { _password: _, ...clean } = u;
        return applyOverrides(clean);
      });

    return [...mockLearners, ...dynamicLearners];
  },

  // Get all users (admin only)
  async getAllUsers(): Promise<User[]> {
    await delay(500);
    const dynamic = getDynamicUsers().map(u => {
      const { _password: _, ...clean } = u;
      return applyOverrides(clean);
    });
    return [...MOCK_USERS.map(applyOverrides), ...dynamic];
  },

  // Get demo credentials info
  getMockCredentials(): Array<{ username: string; password: string; role: UserRole }> {
    return MOCK_USERS.map(u => ({
      username: u.username,
      password: u.username,
      role: u.role
    }));
  }
};
