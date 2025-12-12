'use client';

import { Button, Icon } from '@/ui/components/atoms';
import { useState } from 'react';

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-muted flex items-center justify-center p-4">
        <div className="bg-card rounded-xl border border-border p-8 max-w-md w-full shadow-xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4 shadow-cta">
              <Icon name="ShieldCheckIcon" size={32} className="text-primary-foreground" />
            </div>
            <h1 className="font-headline font-bold text-3xl text-foreground mb-2">
              Admin Portal
            </h1>
            <p className="text-text-secondary">
              Sign in to access the dashboard
            </p>
          </div>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            icon="LockClosedIcon"
            onClick={() => setIsLoggedIn(true)}
          >
            Login with Credentials
          </Button>

          <div className="mt-6 text-center">
            <a href="/admin/login" className="text-sm text-primary hover:underline">
              Forgot password?
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Icon name="ShieldCheckIcon" size={32} className="text-primary" />
              <h1 className="font-headline font-bold text-2xl text-foreground">
                Admin Dashboard
              </h1>
            </div>
            <Button variant="ghost" icon="ArrowRightOnRectangleIcon" onClick={() => setIsLoggedIn(false)}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Stats */}
      <section className="py-8 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: 'Total Venues', value: '248', icon: 'BuildingStorefrontIcon', color: 'primary' },
              { label: 'Active Events', value: '42', icon: 'CalendarIcon', color: 'secondary' },
              { label: 'Monthly Visitors', value: '12.5K', icon: 'UsersIcon', color: 'accent' },
              { label: 'Pending Reviews', value: '8', icon: 'ChatBubbleLeftIcon', color: 'warning' },
            ].map((stat) => (
              <div key={stat.label} className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center justify-between mb-2">
                  <Icon name={stat.icon} size={24} className={`text-${stat.color}`} />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-text-secondary">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline font-bold text-2xl text-foreground mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Add New Venue', icon: 'PlusCircleIcon', description: 'Register a new business listing' },
              { title: 'Manage Events', icon: 'CalendarDaysIcon', description: 'Create or edit upcoming events' },
              { title: 'View Analytics', icon: 'ChartBarIcon', description: 'Check visitor statistics and trends' },
              { title: 'User Management', icon: 'UsersIcon', description: 'Manage user accounts and permissions' },
              { title: 'Content Editor', icon: 'DocumentTextIcon', description: 'Edit pages and content' },
              { title: 'Settings', icon: 'Cog6ToothIcon', description: 'Configure system settings' },
            ].map((action) => (
              <button
                key={action.title}
                className="bg-card rounded-xl border border-border p-6 hover:border-primary hover:shadow-lg transition-default group text-left"
              >
                <Icon name={action.icon} size={32} className="text-primary mb-4 group-hover:scale-110 transition-default" />
                <h3 className="font-headline font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-default">
                  {action.title}
                </h3>
                <p className="text-sm text-text-secondary">{action.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
