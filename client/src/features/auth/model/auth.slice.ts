import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios, { type AxiosError } from 'axios';
import { $api, setAccessToken } from '@/shared/api';
import type { AuthUser, AuthState, RegisterData, LoginData } from './types';

const initialState: AuthState = {
  user: null,
  status: 'idle',
  error: null,
};

export const registerThunk = createAsyncThunk<
  AuthUser,
  RegisterData,
  { rejectValue: string }
>('auth/register', async (data, { rejectWithValue }) => {
  try {
    const res = await $api.post('/user/register', data);
    setAccessToken(res.data.accessToken);
    return res.data.user;
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(err.response?.data.message ?? 'Ошибка регистрации');
  }
});

export const loginThunk = createAsyncThunk<
  AuthUser,
  LoginData,
  { rejectValue: string }
>('auth/login', async (data, { rejectWithValue }) => {
  try {
    const res = await $api.post('/user/login', data);
    setAccessToken(res.data.accessToken);
    return res.data.user;
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue(err.response?.data.message ?? 'Ошибка входа');
  }
});

export const logoutThunk = createAsyncThunk<void, void, { rejectValue: string }>(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await $api.post('/user/logout');
      setAccessToken('');
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      return rejectWithValue(err.response?.data.message ?? 'Ошибка выхода');
    }
  },
);

export const checkAuthThunk = createAsyncThunk<
  AuthUser,
  void,
  { rejectValue: string }
>('auth/check', async (_, { rejectWithValue }) => {
  try {
    const refreshRes = await axios<{ accessToken: string }>(
      `${import.meta.env.VITE_API_URL || '/api'}/tokens/refresh`,
      { withCredentials: true },
    );
    setAccessToken(refreshRes.data.accessToken);

    const userRes = await $api.get('/user/');
    return userRes.data.user;
  } catch {
    return rejectWithValue('Не авторизован');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // register
    builder
      .addCase(registerThunk.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.status = 'fulfilled';
        state.user = action.payload;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.status = 'rejected';
        state.error = action.payload ?? 'Ошибка регистрации';
      });

    // login
    builder
      .addCase(loginThunk.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = 'fulfilled';
        state.user = action.payload;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = 'rejected';
        state.error = action.payload ?? 'Ошибка входа';
      });

    // logout
    builder.addCase(logoutThunk.fulfilled, (state) => {
      state.user = null;
      state.status = 'idle';
      state.error = null;
    });

    // checkAuth
    builder
      .addCase(checkAuthThunk.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(checkAuthThunk.fulfilled, (state, action) => {
        state.status = 'fulfilled';
        state.user = action.payload;
      })
      .addCase(checkAuthThunk.rejected, (state) => {
        state.status = 'idle';
        state.user = null;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
