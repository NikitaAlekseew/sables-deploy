import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Box,
  TextField,
  Button,
  Tabs,
  Tab,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { loginThunk, registerThunk, clearAuthError } from '../model/auth.slice';
import type { LoginData, RegisterData } from '../model/types';

const loginSchema = yup.object({
  email: yup.string().email('Некорректный email').required('Обязательное поле'),
  password: yup.string().min(3, 'Минимум 3 символа').required('Обязательное поле'),
});

const registerSchema = yup.object({
  login: yup.string().min(2, 'Минимум 2 символа').required('Обязательное поле'),
  email: yup.string().email('Некорректный email').required('Обязательное поле'),
  password: yup.string().min(3, 'Минимум 3 символа').required('Обязательное поле'),
});

export function AuthForm() {
  const [tab, setTab] = useState(0);
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector((state) => state.auth);

  const loginForm = useForm<LoginData>({
    resolver: yupResolver(loginSchema),
  });

  const registerForm = useForm<RegisterData>({
    resolver: yupResolver(registerSchema),
  });

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
    dispatch(clearAuthError());
    loginForm.reset();
    registerForm.reset();
  };

  const onLogin = (data: LoginData) => {
    dispatch(loginThunk(data));
  };

  const onRegister = (data: RegisterData) => {
    dispatch(registerThunk(data));
  };

  const isLoading = status === 'loading';

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs value={tab} onChange={handleTabChange} variant="fullWidth" sx={{ mb: 3 }}>
        <Tab label="Вход" />
        <Tab label="Регистрация" />
      </Tabs>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {tab === 0 && (
        <Box
          component="form"
          onSubmit={loginForm.handleSubmit(onLogin)}
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <TextField
            label="Email"
            fullWidth
            {...loginForm.register('email')}
            error={!!loginForm.formState.errors.email}
            helperText={loginForm.formState.errors.email?.message}
            disabled={isLoading}
          />
          <TextField
            label="Пароль"
            type="password"
            fullWidth
            {...loginForm.register('password')}
            error={!!loginForm.formState.errors.password}
            helperText={loginForm.formState.errors.password?.message}
            disabled={isLoading}
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={isLoading}
            startIcon={isLoading ? <CircularProgress size={20} /> : null}
          >
            Войти
          </Button>
        </Box>
      )}

      {tab === 1 && (
        <Box
          component="form"
          onSubmit={registerForm.handleSubmit(onRegister)}
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <TextField
            label="Логин"
            fullWidth
            {...registerForm.register('login')}
            error={!!registerForm.formState.errors.login}
            helperText={registerForm.formState.errors.login?.message}
            disabled={isLoading}
          />
          <TextField
            label="Email"
            fullWidth
            {...registerForm.register('email')}
            error={!!registerForm.formState.errors.email}
            helperText={registerForm.formState.errors.email?.message}
            disabled={isLoading}
          />
          <TextField
            label="Пароль"
            type="password"
            fullWidth
            {...registerForm.register('password')}
            error={!!registerForm.formState.errors.password}
            helperText={registerForm.formState.errors.password?.message}
            disabled={isLoading}
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={isLoading}
            startIcon={isLoading ? <CircularProgress size={20} /> : null}
          >
            Зарегистрироваться
          </Button>
        </Box>
      )}
    </Box>
  );
}
