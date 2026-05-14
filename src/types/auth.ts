// ─── User Model ──────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  avatar: string;
  role: 'admin' | 'user' | 'moderator';
  createdAt: string;
}

// ─── Auth State ───────────────────────────────────────────────────────────────

export interface AuthState {
  user: Omit<User, 'password'> | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// ─── Form Types ───────────────────────────────────────────────────────────────

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface SignupFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}
