export interface AuthUser {
  id: number;
  login: string;
  email: string;
}

export interface AuthState {
  user: AuthUser | null;
  status: 'idle' | 'loading' | 'fulfilled' | 'rejected';
  error: string | null;
}

export interface RegisterData {
  login: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}
