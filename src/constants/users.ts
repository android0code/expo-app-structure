import { User } from '@/types/auth';

// ─── Static User Data ─────────────────────────────────────────────────────────
// This serves as mock data for authentication during development.
// Replace with real API calls in production.

export const STATIC_USERS: User[] = [
  {
    id: '1',
    name: 'Amrik Singh',
    email: 'amrik@example.com',
    password: 'amrik@123',
    avatar: 'https://ui-avatars.com/api/?name=Amrik+Singh&background=FF6584&color=fff',
    role: 'user',
    createdAt: '2024-02-20T08:15:00Z',
  },
  {
    id: '2',
    name: 'Rajan Mehta',
    email: 'rajan@example.com',
    password: 'rajan#456',
    avatar: 'https://ui-avatars.com/api/?name=Rajan+Mehta&background=43B89C&color=fff',
    role: 'moderator',
    createdAt: '2024-03-05T14:00:00Z',
  },
  {
    id: '3',
    name: 'Demo User',
    email: 'demo@demo.com',
    password: 'demo1234',
    avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=A29BFE&color=fff',
    role: 'user',
    createdAt: '2024-05-01T09:00:00Z',
  },
];

// ─── Lookup helpers ───────────────────────────────────────────────────────────

export const findUserByEmail = (email: string): User | undefined =>
  STATIC_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());

export const validateCredentials = (
  email: string,
  password: string
): User | null => {
  const user = findUserByEmail(email);
  if (user && user.password === password) return user;
  return null;
};
