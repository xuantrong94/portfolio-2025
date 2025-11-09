'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Header() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'projects', 'about'];

    const observerOptions = {
      root: null,
      rootMargin: '-10% 0px -10% 0px',
      threshold: [0, 0.1, 0.5, 1],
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

    // Additional scroll handler for better detection of bottom section
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // If we're near the bottom of the page, activate contact section
      if (scrollPosition >= documentHeight - 50) {
        setActiveSection('contact');
        return;
      }

      // Otherwise, find the section that's most visible in the viewport
      let closestSection = 'home';
      let closestDistance = Infinity;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          const viewportCenter = window.innerHeight / 2;
          const elementCenter = rect.top + rect.height / 2;
          const distance = Math.abs(viewportCenter - elementCenter);

          if (
            rect.top <= viewportCenter &&
            rect.bottom >= viewportCenter &&
            distance < closestDistance
          ) {
            closestDistance = distance;
            closestSection = sectionId;
          }
        }
      }

      setActiveSection(closestSection);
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
      <nav className="container flex w-auto gap-1 rounded-full border border-white/15 p-0.5 backdrop-blur">
        <Link
          href={'#home'}
          className={getNavItemClass('home')}
        >
          Home
        </Link>
        <Link
          href={'#projects'}
          className={getNavItemClass('projects')}
        >
          Projects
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
