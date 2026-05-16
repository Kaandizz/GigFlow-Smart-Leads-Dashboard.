import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Eyebrow } from '../components/ui/Eyebrow';
import { FeatureCard } from '../components/ui/FeatureCard';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { Footer } from '../components/layout/Footer';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type FormData = z.infer<typeof schema>;

export function RegisterPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setError('');
    try {
      await registerUser(data.name, data.email, data.password);
      navigate('/leads');
    } catch {
      setError('Registration failed. Email may already be in use.');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <main className="relative flex flex-1 items-center justify-center px-6 py-12">
        <ThemeToggle className="absolute right-6 top-6" />
        <FeatureCard className="w-full max-w-md">
          <Eyebrow>AUTH</Eyebrow>
          <h1 className="mb-6 text-[40px] font-semibold leading-[1.19] tracking-[-1px] text-ink">
            Create account
          </h1>
          {error && (
            <p className="mb-4 rounded-md border border-semantic-error/30 bg-surface-2 px-3 py-2 text-sm text-semantic-error">
              {error}
            </p>
          )}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <Input label="Name" error={errors.name?.message} {...register('name')} />
            <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
            <Input
              label="Password"
              type="password"
              error={errors.password?.message}
              {...register('password')}
            />
            <Button type="submit" loading={isSubmitting} className="mt-2 w-full">
              Register
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-ink-muted">
            Already have an account?{' '}
            <Link to="/login" className="text-accent-blue hover:underline">
              Sign in
            </Link>
          </p>
        </FeatureCard>
      </main>
      <Footer />
    </div>
  );
}
