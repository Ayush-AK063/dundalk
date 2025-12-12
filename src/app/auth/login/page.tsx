'use client';

import Link from 'next/link';
import { Icon } from '@/ui/components/atoms';
import { Button } from '@/ui/components/atoms';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Logo & Title */}
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-cta">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-10 h-10"
              >
                <path
                  d="M20 5L8 12V20C8 27 13 33 20 35C27 33 32 27 32 20V12L20 5Z"
                  fill="#FFFFFF"
                  opacity="0.9"
                />
                <path
                  d="M20 10L13 14V20C13 24 16 28 20 29C24 28 27 24 27 20V14L20 10Z"
                  fill="#D4A857"
                />
              </svg>
            </div>
          </div>
          <h2 className="font-headline font-bold text-3xl text-foreground">
            Welcome back
          </h2>
          <p className="mt-2 text-text-secondary">
            Sign in to your Visit Dundalk account
          </p>
        </div>

        {/* Login Form */}
        <form className="mt-8 space-y-6 bg-muted p-8 rounded-xl shadow-md">
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-4 py-3 rounded-lg bg-background text-foreground border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full px-4 py-3 rounded-lg bg-background text-foreground border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-text-secondary">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <Link href="#" className="font-medium text-primary hover:text-primary/80">
                Forgot password?
              </Link>
            </div>
          </div>

          <div>
            <Button
              type="submit"
              variant="primary"
              className="w-full"
            >
              Sign in
            </Button>
          </div>

          <div className="text-center">
            <p className="text-sm text-text-secondary">
              Don&apos;t have an account?{' '}
              <Link href="/auth/register" className="font-medium text-primary hover:text-primary/80">
                Register now
              </Link>
            </p>
          </div>
        </form>

        {/* Back to Home */}
        <div className="text-center">
          <Link
            href="/towns/dundalk"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-default"
          >
            <Icon name="ArrowLeftIcon" size={16} />
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
