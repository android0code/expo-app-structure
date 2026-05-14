import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

import { AuthState, User } from '@/types/auth';
import { validateCredentials } from '@/constants/users';
import { saveObject, getObject, removeKey, STORAGE_KEYS } from '@/utils/storage';

// ─── Initial State ────────────────────────────────────────────────────────────

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true, // Start with true while we check storage
  error: null,
};

// ─── Async Thunk: Initialize ──────────────────────────────────────────────────

export const initializeAuth = createAsyncThunk(
  'auth/initializeAuth',
  async () => {
    const persistedUser = await getObject<Omit<User, 'password'>>(STORAGE_KEYS.USER);
    return persistedUser;
  }
);

// ─── Async Thunk: Login ───────────────────────────────────────────────────────

export const loginUser = createAsyncThunk<
  Omit<User, 'password'>,
  { email: string; password: string },
  { rejectValue: string }
>(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const user = validateCredentials(email.trim(), password.trim());

    if (!user) {
      return rejectWithValue('Invalid email or password. Please try again.');
    }

    const { password: _p, ...safeUser } = user;
    
    // Persist user on success
    await saveObject(STORAGE_KEYS.USER, safeUser);
    
    return safeUser;
  }
);

// ─── Async Thunk: Signup ──────────────────────────────────────────────────────

export const signupUser = createAsyncThunk<
  Omit<User, 'password'>,
  { name: string; email: string; password: string },
  { rejectValue: string }
>(
  'auth/signupUser',
  async ({ name, email, password }, { rejectWithValue }) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock successful signup
    const newUser: Omit<User, 'password'> = {
      id: Math.floor(Math.random() * 1000).toString(),
      email: email.trim(),
      name: name.trim(),
      role: 'user',
      createdAt: new Date().toISOString(),
    };

    // Persist user on success
    await saveObject(STORAGE_KEYS.USER, newUser);

    return newUser;
  }
);

// ─── Slice ────────────────────────────────────────────────────────────────────

const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {
    setUser(state, action: PayloadAction<Omit<User, 'password'>>) {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.error = null;
      state.isLoading = false;
      saveObject(STORAGE_KEYS.USER, action.payload);
    },

    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
      state.isLoading = false;
    },

    clearError(state) {
      state.error = null;
    },

    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = null;
      // Clear persistence on logout
      removeKey(STORAGE_KEYS.USER);
    },
  },

  extraReducers: (builder) => {
    builder
      // Initialization
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = !!action.payload;
        state.isLoading = false;
      })
      .addCase(initializeAuth.rejected, (state) => {
        state.isLoading = false;
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.user = null;
        state.isAuthenticated = false;
        state.isLoading = false;
        state.error = action.payload ?? 'Login failed.';
      })
      // Signup
      .addCase(signupUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.user = null;
        state.isAuthenticated = false;
        state.isLoading = false;
        state.error = action.payload ?? 'Signup failed.';
      });
  },
});

export const { setUser, setError, clearError, logout } = authSlice.actions;

export default authSlice.reducer;