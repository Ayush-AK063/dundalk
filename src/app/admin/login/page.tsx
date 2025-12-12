'use client';

import { Button, Icon, Input } from '@/ui/components/atoms';
import { useState } from 'react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl border border-border p-8 md:p-12 max-w-md w-full shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-cta">
            <Icon name="LockClosedIcon" size={40} className="text-primary-foreground" />
          </div>
          <h1 className="font-headline font-bold text-3xl text-foreground mb-2">
            Admin Login
          </h1>
          <p className="text-text-secondary">
            Enter your credentials to access the dashboard
          </p>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <Input
            type="email"
            label="Email Address"
            placeholder="admin@dundalk.ie"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leftIcon={<Icon name="EnvelopeIcon" size={20} />}
          />

          <Input
            type="password"
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            leftIcon={<Icon name="LockClosedIcon" size={20} />}
          />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded border-border" />
              <span className="text-text-secondary">Remember me</span>
            </label>
            <a href="#" className="text-primary hover:underline">
              Forgot password?
            </a>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            icon="ArrowRightIcon"
            iconPosition="right"
          >
            Sign In
          </Button>
        </form>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-text-secondary">
            Need admin access?{' '}
            <a href="#" className="text-primary hover:underline">
              Contact support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
