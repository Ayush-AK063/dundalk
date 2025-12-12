'use client';

import Link from 'next/link';
import { Icon } from '../../atoms';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    explore: [
      { label: '🏠 Home', href: '/towns/dundalk' },
      { label: '🗺️ Explore', href: '/towns/dundalk/explore' },
      { label: '📅 Events', href: '/towns/dundalk/events' },
      { label: '🎁 Deals', href: '/towns/dundalk/offers' },
    ],
    discover: [
      { label: 'Top pubs', href: '/towns/dundalk/explore?category=pub' },
      { label: 'Nightlife', href: '/towns/dundalk/explore?category=nightclub' },
      { label: 'Live events', href: '/towns/dundalk/events' },
      { label: 'Special offers', href: '/towns/dundalk/offers' },
    ],
  };

  const socialLinks = [
    { name: 'Instagram', icon: 'CameraIcon', href: 'https://instagram.com/' },
    { name: 'Facebook', icon: 'ShareIcon', href: 'https://facebook.com/' },
    { name: 'Twitter', icon: 'AtSymbolIcon', href: 'https://twitter.com/' },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-cta">
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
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
                <div className="font-headline font-bold text-lg">Visit Dundalk</div>
                <div className="font-accent text-xs italic">Land of Legends</div>
              </div>
            </div>
            <p className="text-sm text-secondary-foreground/80 mb-4">
              Your guide to the best pubs, gigs and nights out.<br />
              Find top-rated pubs, secret live-music spots, and exclusive deals.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-primary/20 hover:bg-primary rounded-full flex items-center justify-center transition-default"
                  aria-label={social.name}
                >
                  <Icon name={social.icon} size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-headline font-semibold text-lg mb-4">Explore</h3>
            <ul className="space-y-2">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-secondary-foreground/80 hover:text-accent transition-default"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Discover Links */}
          <div>
            <h3 className="font-headline font-semibold text-lg mb-4">Discover</h3>
            <ul className="space-y-2">
              {footerLinks.discover.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-secondary-foreground/80 hover:text-accent transition-default"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h3 className="font-headline font-semibold text-lg mb-4">Stay in the loop</h3>
            <p className="text-sm text-secondary-foreground/80 mb-4">
              Sign up for weekly updates on new deals and events.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-3 py-2 rounded-lg bg-background text-foreground border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-default text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-secondary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-secondary-foreground/60">
              © {currentYear} Visit Dundalk. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/about" className="text-secondary-foreground/60 hover:text-accent transition-default">
                About Us
              </Link>
              <Link href="/contact" className="text-secondary-foreground/60 hover:text-accent transition-default">
                Contact
              </Link>
              <Link href="/privacy" className="text-secondary-foreground/60 hover:text-accent transition-default">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-secondary-foreground/60 hover:text-accent transition-default">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
