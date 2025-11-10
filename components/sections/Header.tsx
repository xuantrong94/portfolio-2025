'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Header() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'experience', 'about'];

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -20% 0px',
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    };

    const observer = new IntersectionObserver((entries) => {
      // Sort entries by intersection ratio (highest first) to prioritize the most visible section
      const sortedEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (sortedEntries.length > 0) {
        setActiveSection(sortedEntries[0].target.id);
      }
    }, observerOptions);

    // Observe all sections
    for (const sectionId of sections) {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    }

    // Additional scroll handler for better detection of sections
    const handleScroll = () => {
      // Find the section that has the most area visible in the viewport
      let mostVisibleSection = 'home';
      let maxVisibleArea = 0;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          const viewportHeight = window.innerHeight;

          // Calculate visible area of the section
          const visibleTop = Math.max(0, -rect.top);
          const visibleBottom = Math.min(
            rect.height,
            viewportHeight - rect.top
          );
          const visibleArea = Math.max(0, visibleBottom - visibleTop);

          // Consider section active if it has significant visible area
          if (visibleArea > maxVisibleArea && visibleArea > 100) {
            maxVisibleArea = visibleArea;
            mostVisibleSection = sectionId;
          }
        }
      }

      setActiveSection(mostVisibleSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          observer.unobserve(element);
        }
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const getNavItemClass = (section: string) => {
    return activeSection === section
      ? 'nav-item bg-white text-gray-900 hover:bg-white/70 hover:text-gray-900'
      : 'nav-item';
  };

  return (
    <header className="fixed inset-x-0 top-3 z-50 mx-auto flex items-center justify-center">
      <nav className="flex w-auto gap-1 rounded-full border border-white/15 p-0.5 backdrop-blur">
        <Link
          href={'#home'}
          className={getNavItemClass('home')}
        >
          Home
        </Link>
        <Link
          href={'#experience'}
          className={getNavItemClass('experience')}
        >
          Experience
        </Link>
        <Link
          href={'#about'}
          className={getNavItemClass('about')}
        >
          About
        </Link>
      </nav>
    </header>
  );
}
