'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Icon } from '../../atoms';

export interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { label: 'Home', href: '/towns/dundalk', icon: 'HomeIcon' },
    { label: 'Explore', href: '/towns/dundalk/explore', icon: 'MapIcon' },
    { label: 'Events', href: '/towns/dundalk/events', icon: 'CalendarIcon' },
    { label: 'Deals', href: '/towns/dundalk/offers', icon: 'GiftIcon' },
  ];

  return (
    <header
      className={`w-full bg-background border-b border-border transition-default z-50 ${
        isScrolled ? 'sticky top-0 shadow-md' : ''
      } ${className}`}
    >
      {/* Tourism Ireland Certification Banner */}
      <div className="bg-secondary text-secondary-foreground py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <Icon name="CheckBadgeIcon" size={16} variant="solid" />
              <span className="hidden sm:inline">Fáilte Ireland Certified</span>
            </span>
            <span className="hidden md:inline text-muted-foreground">|</span>
            <span className="hidden md:flex items-center gap-2">
              <Icon name="UsersIcon" size={16} />
              <span>50,000+ travelers discovered Dundalk</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="ClockIcon" size={16} />
            <span className="hidden sm:inline">Live booking activity</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/towns/dundalk" className="flex items-center gap-3 shrink-0">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shadow-cta">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8"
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
            <div className="hidden sm:block">
              <div className="font-headline font-bold text-xl text-foreground">
                Dundalk
              </div>
              <div className="font-accent text-xs text-text-secondary italic">
                Land of Legends
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-text-primary hover:bg-muted hover:text-primary transition-default font-body font-semibold"
              >
                <Icon name={item.icon} size={20} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/auth/login" className="px-4 py-2 text-text-primary hover:text-primary transition-default font-body font-semibold">
              Login
            </Link>
            <Link href="/auth/register" className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-cta shadow-cta hover:bg-primary/90 hover:scale-105 transition-default">
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-default"
            aria-label="Toggle menu"
          >
            <Icon
              name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'}
              size={24}
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-text-primary hover:bg-muted hover:text-primary transition-default font-body font-semibold"
              >
                <Icon name={item.icon} size={20} />
                <span>{item.label}</span>
              </Link>
            ))}
            <div className="flex flex-col gap-2 mt-4">
              <Link href="/auth/login" className="w-full px-6 py-3 text-center border border-primary text-primary rounded-lg font-cta hover:bg-primary/10 transition-default">
                Login
              </Link>
              <Link href="/auth/register" className="w-full px-6 py-3 text-center bg-primary text-primary-foreground rounded-lg font-cta shadow-cta hover:bg-primary/90 transition-default">
                Register
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
