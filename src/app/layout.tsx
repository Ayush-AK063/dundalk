import React from 'react';
import Link from 'next/link';
import '../ui/styles/globals.css';
import { Header, Footer } from '../ui/components/organisms';
import { Icon } from '../ui/components/atoms';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  title: 'Dundalk Tourism - Land of Legends',
  description: 'Discover Dundalk, Ireland\'s historic gateway town. Explore attractions, events, dining, and authentic Irish experiences.',
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const mobileNav = [
    { label: 'Home', href: '/towns/dundalk', icon: 'HomeIcon' },
    { label: 'Explore', href: '/towns/dundalk/explore', icon: 'MapIcon' },
    { label: 'Deals', href: '/towns/dundalk/offers', icon: 'GiftIcon' },
    { label: 'Profile', href: '/auth/login', icon: 'UserCircleIcon' },
  ];

  return (
    <html lang="en">
      <body className="bg-body-luxe antialiased">
        <Header />
        <main className="relative pb-28 lg:pb-0">{children}</main>
        <Footer />

        {/* Mobile App Tab Bar */}
        <nav className="lg:hidden fixed bottom-3 left-0 right-0 px-4 z-50">
          <div className="max-w-7xl mx-auto rounded-2xl shadow-[0_12px_36px_-18px_rgba(0,0,0,0.35)] bg-background/95 backdrop-blur-lg border border-border/70 py-2.5 px-3 flex items-center justify-between">
            {mobileNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center gap-1 px-3 py-1 text-xs font-semibold text-text-secondary hover:text-primary transition-default"
              >
                <Icon name={item.icon} size={22} />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>
        
        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fdundalkto4669back.builtwithrocket.new&_be=https%3A%2F%2Fapplication.rocket.new&_v=0.1.11" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.1" />
      </body>
    </html>
  );
}
