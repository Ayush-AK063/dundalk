'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface FooterProps {
  className?: string;
}

const Footer = ({ className = '' }: FooterProps) => {
  const [currentYear, setCurrentYear] = useState<number>(2024);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const footerLinks = {
    discover: [
      { label: 'Hotels & B&Bs', href: '#stay-dine' },
      { label: 'Restaurants & Pubs', href: '#stay-dine' },
      { label: 'Activities & Tours', href: '#experiences' },
      { label: 'Historic Sites', href: '#discover' }
    ],
    plan: [
      { label: 'Trip Planner', href: '#plan-visit' },
      { label: 'Event Calendar', href: '#experiences' },
      { label: 'Getting Here', href: '#location-value' },
      { label: 'Weather & Seasons', href: '#plan-visit' }
    ],
    support: [
      { label: 'Contact Us', href: '#' },
      { label: 'FAQs', href: '#' },
      { label: 'Booking Help', href: '#' },
      { label: 'Emergency Info', href: '#' }
    ],
    about: [
      { label: 'About Dundalk', href: '#' },
      { label: 'Tourism Board', href: '#' },
      { label: 'Business Partners', href: '#' },
      { label: 'Media Kit', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: 'EnvelopeIcon', label: 'Email', href: '#' },
    { icon: 'PhoneIcon', label: 'Phone', href: '#' },
    { icon: 'MapPinIcon', label: 'Location', href: '#' }
  ];

  return (
    <footer className={`bg-secondary text-secondary-foreground ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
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
              <div>
                <div className="font-headline font-bold text-lg">Dundalk</div>
                <div className="font-accent text-xs italic">Land of Legends</div>
              </div>
            </div>
            <p className="text-sm text-secondary-foreground/80 font-body mb-4">
              Your gateway to authentic Irish experiences between Dublin and Belfast.
            </p>
            <div className="flex items-center gap-2">
              <Icon name="CheckBadgeIcon" size={20} variant="solid" />
              <span className="text-xs font-body">Tourism Ireland Certified</span>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-headline font-semibold text-lg mb-4">Discover</h3>
            <ul className="space-y-2">
              {footerLinks.discover.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground font-body transition-default"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-headline font-semibold text-lg mb-4">Plan Your Visit</h3>
            <ul className="space-y-2">
              {footerLinks.plan.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground font-body transition-default"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-headline font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground font-body transition-default"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-headline font-semibold text-lg mb-4">About</h3>
            <ul className="space-y-2">
              {footerLinks.about.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground font-body transition-default"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-secondary-foreground/20 pt-8 mb-8">
          <div className="grid sm:grid-cols-3 gap-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="flex items-center gap-3 p-4 bg-secondary-foreground/10 rounded-lg hover:bg-secondary-foreground/20 transition-default"
              >
                <Icon name={social.icon as any} size={24} />
                <span className="font-body font-semibold">{social.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-foreground/20 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-secondary-foreground/80 font-body">
              © {currentYear} Dundalk Tourism. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="#"
                className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground font-body transition-default"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground font-body transition-default"
              >
                Terms of Service
              </Link>
              <Link
                href="#"
                className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground font-body transition-default"
              >
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;