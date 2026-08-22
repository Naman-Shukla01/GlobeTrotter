import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowRight, Compass, Eye, EyeOff, KeyRound, Mail, ShieldCheck } from 'lucide-react';
import { Button, Card, Input, useToast } from '../components/ui/index.js';
import api from '../lib/api.js';

const messageFor = (error) => error?.message || 'We could not complete that request. Please try again.';

function AuthFrame({ eyebrow, title, description, children }) {
  return <main className="auth-page"><div className="auth-container"><Link className="auth-brand" to="/login" aria-label="GlobeTrotter home"><span className="auth-brand__mark">G</span><span>GlobeTrotter</span></Link><div className="auth-grid"><section className="auth-intro" aria-label="GlobeTrotter travel promise"><div className="auth-intro__icon"><Compass size={34} aria-hidden="true" /></div><span className="gt-eyebrow">Travel, thoughtfully</span><h1>Make room for the journey.</h1><p>Plan with clarity, discover with curiosity, and keep every meaningful detail close.</p><div className="auth-trust"><ShieldCheck size={16} aria-hidden="true" />Your plans stay private and yours</div></section><section className="auth-form-column"><div className="auth-heading"><span className="gt-eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>{children}</section></div></div></main>;
}

function PasswordInput({ label, error, register, name, rules, autoComplete, placeholder }) {
  const [visible, setVisible] = useState(false);
  return <Input label={label} type={visible ? 'text' : 'password'} autoComplete={autoComplete} placeholder={placeholder} error={error} iconRight={visible ? <EyeOff size={17} /> : <Eye size={17} />} onIconRightClick={() => setVisible((value) => !value)} {...register(name, rules)} />;
}

function ServerError({ message }) { return message ? <p className="auth-server-error" role="alert">{message}</p> : null; }

function saveSession(session) {
  const data = session?.data || session;
  if (data?.token) localStorage.setItem('gt_token', data.token);
  if (data) localStorage.setItem('gt_user', JSON.stringify(data));
}

export function LoginPage() {
  const navigate = useNavigate(); const toast = useToast(); const [serverError, setServerError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ mode: 'onBlur' });
  const submit = async (values) => { setServerError(''); try { const session = await api.post('/auth/login', values); saveSession(session); toast.showToast({ title: 'Welcome back', description: 'Your travel plans are ready.', variant: 'success' }); navigate('/dashboard'); } catch (error) { setServerError(messageFor(error)); } };
  return <AuthFrame eyebrow="Welcome back" title="Sign in to your account" description="Pick up where you left off and keep your next journey moving."><Card className="auth-card"><Card.Body><form className="auth-form" onSubmit={handleSubmit(submit)} noValidate><Input label="Email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email address' } })} /><PasswordInput label="Password" autoComplete="current-password" placeholder="Enter your password" error={errors.password?.message} register={register} name="password" rules={{ required: 'Password is required' }} /><div className="auth-form__meta"><Link to="/forgot-password">Forgot password?</Link></div><ServerError message={serverError} /><Button type="submit" fullWidth size="lg" loading={isSubmitting}>Sign in <ArrowRight size={17} aria-hidden="true" /></Button></form></Card.Body><Card.Footer><p className="auth-switch">New to GlobeTrotter? <Link to="/signup">Create an account</Link></p></Card.Footer></Card></AuthFrame>;
}

export function SignupPage() {
  const navigate = useNavigate(); const toast = useToast(); const [serverError, setServerError] = useState('');
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({ mode: 'onBlur' });
  const submit = async ({ name, email, password }) => { setServerError(''); try { const session = await api.post('/auth/register', { name, email, password }); saveSession(session); toast.showToast({ title: 'Account created', description: 'Welcome to GlobeTrotter.', variant: 'success' }); navigate('/dashboard'); } catch (error) { setServerError(messageFor(error)); } };
  return <AuthFrame eyebrow="Get started" title="Create your account" description="A calmer way to turn places you dream about into trips you can actually take."><Card className="auth-card"><Card.Body><form className="auth-form" onSubmit={handleSubmit(submit)} noValidate><Input label="Name" autoComplete="name" placeholder="Your name" error={errors.name?.message} {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Enter at least 2 characters' } })} /><Input label="Email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email address' } })} /><PasswordInput label="Password" autoComplete="new-password" placeholder="At least 8 characters" error={errors.password?.message} register={register} name="password" rules={{ required: 'Password is required', minLength: { value: 8, message: 'Use at least 8 characters' } }} /><PasswordInput label="Confirm password" autoComplete="new-password" placeholder="Repeat your password" error={errors.confirmPassword?.message} register={register} name="confirmPassword" rules={{ required: 'Please confirm your password', validate: (value) => value === watch('password') || 'Passwords do not match' }} /><ServerError message={serverError} /><Button type="submit" fullWidth size="lg" loading={isSubmitting}>Create account <ArrowRight size={17} aria-hidden="true" /></Button></form></Card.Body><Card.Footer><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p></Card.Footer></Card></AuthFrame>;
}

export function ForgotPasswordPage() {
  const toast = useToast(); const [serverError, setServerError] = useState(''); const [resetToken, setResetToken] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ mode: 'onBlur' });
  const submit = async ({ email }) => { setServerError(''); try { const response = await api.post('/auth/forgot-password', { email }); const token = response?.resetToken || response?.data?.resetToken; setResetToken(token || ''); toast.showToast({ title: 'Reset request received', description: 'Follow the instructions to choose a new password.', variant: 'success' }); } catch (error) { setServerError(messageFor(error)); } };
  return <AuthFrame eyebrow="Account recovery" title="Reset your password" description="Enter your email and we’ll help you get back into your travel plans."><Card className="auth-card"><Card.Body>{resetToken ? <div className="auth-success" role="status"><KeyRound size={24} /><h3>Reset request received</h3><p>For this development environment, your reset token is ready.</p><Link className="gt-btn gt-btn--primary gt-btn--md" to={`/reset-password?token=${encodeURIComponent(resetToken)}`}>Continue <ArrowRight size={17} /></Link></div> : <form className="auth-form" onSubmit={handleSubmit(submit)} noValidate><Input label="Email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email address' } })} /><ServerError message={serverError} /><Button type="submit" fullWidth size="lg" loading={isSubmitting}>Send reset instructions <Mail size={17} aria-hidden="true" /></Button></form>}</Card.Body><Card.Footer><p className="auth-switch"><Link to="/login">Back to sign in</Link></p></Card.Footer></Card></AuthFrame>;
}

export function ResetPasswordPage() {
  const [params] = useSearchParams(); const navigate = useNavigate(); const toast = useToast(); const [serverError, setServerError] = useState(''); const [done, setDone] = useState(false);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({ defaultValues: { resetToken: params.get('token') || '' }, mode: 'onBlur' });
  const submit = async ({ resetToken, password }) => { setServerError(''); try { await api.post('/auth/reset-password', { resetToken, newPassword: password }); setDone(true); toast.showToast({ title: 'Password updated', description: 'You can now sign in with your new password.', variant: 'success' }); window.setTimeout(() => navigate('/login'), 900); } catch (error) { setServerError(messageFor(error)); } };
  return <AuthFrame eyebrow="New credentials" title="Choose a new password" description="Create a strong password so your next adventure stays in your hands."><Card className="auth-card"><Card.Body>{done ? <div className="auth-success" role="status"><ShieldCheck size={24} /><h3>Password updated</h3><p>Taking you back to sign in…</p></div> : <form className="auth-form" onSubmit={handleSubmit(submit)} noValidate><Input label="Reset token" placeholder="Paste your reset token" error={errors.resetToken?.message} {...register('resetToken', { required: 'Reset token is required' })} /><PasswordInput label="New password" autoComplete="new-password" placeholder="At least 8 characters" error={errors.password?.message} register={register} name="password" rules={{ required: 'Password is required', minLength: { value: 8, message: 'Use at least 8 characters' } }} /><PasswordInput label="Confirm password" autoComplete="new-password" placeholder="Repeat your password" error={errors.confirmPassword?.message} register={register} name="confirmPassword" rules={{ required: 'Please confirm your password', validate: (value) => value === watch('password') || 'Passwords do not match' }} /><ServerError message={serverError} /><Button type="submit" fullWidth size="lg" loading={isSubmitting}>Update password <ArrowRight size={17} aria-hidden="true" /></Button></form>}</Card.Body><Card.Footer><p className="auth-switch"><Link to="/login">Back to sign in</Link></p></Card.Footer></Card></AuthFrame>;
}
