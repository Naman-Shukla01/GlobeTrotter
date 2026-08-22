import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Compass, Eye, EyeOff } from 'lucide-react';
import { Input, Button, ErrorState } from '@/components/ui';
import { useLogin, useRegister, useForgotPassword, useResetPassword } from '@/hooks';

// --- Shared Header Component ---
const AuthHeader = ({ title, subtitle }) => (
  <div style={{ textAlign: 'center', marginBottom: 'var(--gt-space-8)' }}>
    <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--gt-color-primary)', marginBottom: 'var(--gt-space-4)' }}>
      <Compass size={40} />
    </div>
    <h1 style={{ fontSize: 'var(--gt-text-2xl)', fontWeight: 'var(--gt-weight-bold)', color: 'var(--gt-color-text)' }}>
      {title}
    </h1>
    <p style={{ color: 'var(--gt-color-text-secondary)', marginTop: 'var(--gt-space-2)' }}>
      {subtitle}
    </p>
  </div>
);

// --- LoginPage ---
export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { mutate: login, isPending, error } = useLogin();
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    login(data, {
      onSuccess: () => {
        const from = location.state?.from?.pathname || '/dashboard';
        navigate(from, { replace: true });
      }
    });
  };

  return (
    <div>
      <AuthHeader title="Welcome back" subtitle="Sign in to your account to continue" />
      
      {error && <ErrorState message={error.message} style={{ marginBottom: 'var(--gt-space-4)' }} />}
      
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-4)' }}>
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email', { 
            required: 'Email is required',
            pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' }
          })}
        />
        
        <div>
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            error={errors.password?.message}
            iconRight={showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            onIconRightClick={() => setShowPassword(!showPassword)}
            {...register('password', { required: 'Password is required' })}
          />
          <div style={{ textAlign: 'right', marginTop: 'var(--gt-space-2)' }}>
            <Link to="/forgot-password" style={{ fontSize: 'var(--gt-text-sm)', color: 'var(--gt-color-primary)', textDecoration: 'none', fontWeight: 'var(--gt-weight-medium)' }}>
              Forgot password?
            </Link>
          </div>
        </div>

        <Button type="submit" variant="primary" loading={isPending} style={{ marginTop: 'var(--gt-space-2)', width: '100%' }}>
          Sign in
        </Button>
      </form>

      <p style={{ textAlign: 'center', marginTop: 'var(--gt-space-6)', fontSize: 'var(--gt-text-sm)', color: 'var(--gt-color-text-secondary)' }}>
        Don't have an account?{' '}
        <Link to="/register" style={{ color: 'var(--gt-color-primary)', textDecoration: 'none', fontWeight: 'var(--gt-weight-medium)' }}>
          Sign up
        </Link>
      </p>
    </div>
  );
};

// --- SignupPage ---
export const SignupPage = () => {
  const navigate = useNavigate();
  const { mutate: registerUser, isPending, error } = useRegister();
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  
  const onSubmit = (data) => {
    // Only send name, email, password to backend
    const { name, email, password } = data;
    registerUser({ name, email, password }, {
      onSuccess: () => navigate('/dashboard')
    });
  };

  const passwordValue = watch('password');

  return (
    <div>
      <AuthHeader title="Create an account" subtitle="Start planning your next adventure" />
      
      {error && <ErrorState message={error.message} style={{ marginBottom: 'var(--gt-space-4)' }} />}
      
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-4)' }}>
        <Input
          label="Full name"
          type="text"
          placeholder="Jane Doe"
          error={errors.name?.message}
          {...register('name', { required: 'Name is required' })}
        />

        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email', { 
            required: 'Email is required',
            pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' }
          })}
        />
        
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          error={errors.password?.message}
          iconRight={showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          onIconRightClick={() => setShowPassword(!showPassword)}
          {...register('password', { 
            required: 'Password is required',
            minLength: { value: 8, message: 'Password must be at least 8 characters' }
          })}
        />

        <Input
          label="Confirm Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword', { 
            required: 'Please confirm your password',
            validate: value => value === passwordValue || 'Passwords do not match'
          })}
        />

        <Button type="submit" variant="primary" loading={isPending} style={{ marginTop: 'var(--gt-space-2)', width: '100%' }}>
          Create account
        </Button>
      </form>

      <p style={{ textAlign: 'center', marginTop: 'var(--gt-space-6)', fontSize: 'var(--gt-text-sm)', color: 'var(--gt-color-text-secondary)' }}>
        Already have an account?{' '}
        <Link to="/login" style={{ color: 'var(--gt-color-primary)', textDecoration: 'none', fontWeight: 'var(--gt-weight-medium)' }}>
          Sign in
        </Link>
      </p>
    </div>
  );
};

// --- ForgotPasswordPage ---
export const ForgotPasswordPage = () => {
  const { mutate: forgotPassword, isPending, error, isSuccess } = useForgotPassword();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    forgotPassword(data.email);
  };

  return (
    <div>
      <AuthHeader title="Reset password" subtitle="We'll send you instructions to reset your password" />
      
      {error && <ErrorState message={error.message} style={{ marginBottom: 'var(--gt-space-4)' }} />}
      
      {isSuccess ? (
        <div style={{ textAlign: 'center' }}>
          <div style={{ backgroundColor: 'var(--gt-color-success-bg)', color: 'var(--gt-color-success)', padding: 'var(--gt-space-4)', borderRadius: 'var(--gt-radius-md)', marginBottom: 'var(--gt-space-6)' }}>
            Check your email for a reset link.
          </div>
          <Link to="/login">
            <Button variant="outline" style={{ width: '100%' }}>Return to login</Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-4)' }}>
          <Input
            label="Email address"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register('email', { 
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' }
            })}
          />
          
          <Button type="submit" variant="primary" loading={isPending} style={{ marginTop: 'var(--gt-space-2)', width: '100%' }}>
            Send reset instructions
          </Button>
          
          <div style={{ textAlign: 'center', marginTop: 'var(--gt-space-4)' }}>
            <Link to="/login" style={{ fontSize: 'var(--gt-text-sm)', color: 'var(--gt-color-text-secondary)', textDecoration: 'none' }}>
              Back to sign in
            </Link>
          </div>
        </form>
      )}
    </div>
  );
};

// --- ResetPasswordPage ---
export const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { mutate: resetPassword, isPending, error } = useResetPassword();
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  
  // Extract token from query params
  const searchParams = new URLSearchParams(location.search);
  const token = searchParams.get('token');

  const onSubmit = (data) => {
    if (!token) return;
    resetPassword({ token, password: data.password }, {
      onSuccess: () => navigate('/login', { state: { resetSuccess: true } })
    });
  };

  const passwordValue = watch('password');

  if (!token) {
    return (
      <div>
        <AuthHeader title="Invalid Link" subtitle="This password reset link is invalid or has expired." />
        <Link to="/forgot-password">
          <Button variant="primary" style={{ width: '100%' }}>Request a new link</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <AuthHeader title="Set new password" subtitle="Choose a strong password for your account" />
      
      {error && <ErrorState message={error.message} style={{ marginBottom: 'var(--gt-space-4)' }} />}
      
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-4)' }}>
        <Input
          label="New Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          error={errors.password?.message}
          iconRight={showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          onIconRightClick={() => setShowPassword(!showPassword)}
          {...register('password', { 
            required: 'Password is required',
            minLength: { value: 8, message: 'Password must be at least 8 characters' }
          })}
        />

        <Input
          label="Confirm New Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword', { 
            required: 'Please confirm your password',
            validate: value => value === passwordValue || 'Passwords do not match'
          })}
        />
        
        <Button type="submit" variant="primary" loading={isPending} style={{ marginTop: 'var(--gt-space-2)', width: '100%' }}>
          Update password
        </Button>
      </form>
    </div>
  );
};
