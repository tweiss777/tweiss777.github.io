import { useEffect, useRef, useState } from 'react';
import Icon from '../ui/Icon';
import type { JSX } from 'react';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'writing', label: 'Writing' },
];

export default function Navbar(): JSX.Element {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = [...navItems.map((item) => item.id), 'contact']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-20 border-b border-white/[0.06] bg-ink/75 backdrop-blur-md"
    >
      <nav
        aria-label="Primary"
        className="relative mx-auto flex max-w-content items-center gap-6 px-6 py-3.5"
      >
        <a href="#top" className="font-mono text-base font-medium text-white">
          &lt;tal.weiss /&gt;
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className="icon-button ml-auto h-10 w-10 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} className="h-5 w-5" />
        </button>

        <div
          id="primary-navigation"
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } absolute inset-x-0 top-full flex-col gap-1 border-b border-white/[0.08] bg-ink/95 px-6 py-4 shadow-xl md:static md:ml-auto md:flex md:flex-row md:items-center md:gap-[22px] md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? 'location' : undefined}
              onClick={() => {
                setActiveSection(item.id);
                closeMenu();
              }}
              className={`rounded-md px-3 py-2.5 text-[15px] transition-colors md:p-0 ${
                activeSection === item.id ? 'text-cyan md:text-white' : 'text-mist hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="button-primary mt-2 min-h-10 px-4 md:ml-1 md:mt-0"
          >
            Get in touch
          </a>
        </div>
      </nav>
    </header>
  );
}
