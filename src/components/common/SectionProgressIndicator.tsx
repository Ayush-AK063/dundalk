'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Section {
  id: string;
  label: string;
  icon: string;
}

interface SectionProgressIndicatorProps {
  className?: string;
}

const SectionProgressIndicator = ({ className = '' }: SectionProgressIndicatorProps) => {
  const [activeSection, setActiveSection] = useState('discover');

  const sections: Section[] = [
    { id: 'discover', label: 'Discover', icon: 'MapIcon' },
    { id: 'stay-dine', label: 'Stay & Dine', icon: 'HomeIcon' },
    { id: 'experiences', label: 'Experiences', icon: 'SparklesIcon' },
    { id: 'plan-visit', label: 'Plan Visit', icon: 'CalendarIcon' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Desktop Version */}
      <div className={`hidden lg:flex items-center gap-2 ${className}`}>
        {sections.map((section, index) => (
          <div key={section.id} className="flex items-center">
            <button
              onClick={() => scrollToSection(section.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-default ${
                activeSection === section.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-text-secondary hover:bg-muted hover:text-primary'
              }`}
            >
              <Icon name={section.icon as any} size={18} />
              <span className="text-sm font-body font-semibold">{section.label}</span>
            </button>
            {index < sections.length - 1 && (
              <div className="w-8 h-0.5 bg-border mx-1" />
            )}
          </div>
        ))}
      </div>

      {/* Tablet Version */}
      <div className="hidden md:flex lg:hidden items-center gap-2">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`p-2 rounded-lg transition-default ${
              activeSection === section.id
                ? 'bg-primary text-primary-foreground'
                : 'text-text-secondary hover:bg-muted hover:text-primary'
            }`}
            title={section.label}
          >
            <Icon name={section.icon as any} size={20} />
          </button>
        ))}
      </div>

      {/* Mobile Version - Minimal Dots */}
      <div className="md:hidden flex items-center gap-2">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`w-2 h-2 rounded-full transition-default ${
              activeSection === section.id
                ? 'bg-primary w-8' :'bg-border hover:bg-primary/50'
            }`}
            aria-label={section.label}
          />
        ))}
      </div>
    </>
  );
};

export default SectionProgressIndicator;