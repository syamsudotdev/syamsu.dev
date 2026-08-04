import { type KeyboardEvent, useRef } from 'react';
import { Link } from '@tanstack/react-router';

const navigation = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/posts', label: 'Writing' },
  { to: '/for/recruiters', label: 'Hire me' },
  { to: '/for/businesses', label: 'For business' },
] as const;

type NavigationDestination = (typeof navigation)[number]['to'];

type HeaderProps = {
  pathname: string;
  onKeyboardNavigation: (destination: string) => void;
};

function normalizedPathname(pathname: string) {
  return pathname.replace(/\/+$/, '') || '/';
}

function handleKeyboardNavigation(
  event: KeyboardEvent<HTMLAnchorElement>,
  destination: NavigationDestination,
  pathname: string,
  onKeyboardNavigation: HeaderProps['onKeyboardNavigation'],
) {
  if (!event.defaultPrevented && event.key === 'Enter' && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && normalizedPathname(pathname) !== destination) {
    onKeyboardNavigation(destination);
  }
}

function DesktopNav({ pathname, onKeyboardNavigation }: HeaderProps) {
  return (
    <nav lang="en" className="ml-auto hidden items-center gap-6 xl:flex" aria-label="Primary navigation">
      {navigation.map((item) => (
        <Link key={item.to} to={item.to} onKeyDown={(event) => handleKeyboardNavigation(event, item.to, pathname, onKeyboardNavigation)} className="nav-link">
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

function MobileNav({ pathname, onKeyboardNavigation }: HeaderProps) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => menuRef.current?.removeAttribute('open');

  return (
    <nav lang="en" className="ml-auto flex items-center xl:hidden" aria-label="Primary navigation">
      <details ref={menuRef} className="group relative">
        <summary className="pressable inline-flex min-h-11 cursor-pointer items-center px-4 font-mono text-ui uppercase text-pencil transition-colors duration-[160ms] ease-out focus-visible:text-ink">
          Menu
        </summary>
        <div className="menu-panel invisible absolute right-0 top-full z-50 min-w-[180px] -translate-y-1 border border-rule bg-paper opacity-0 transition-[opacity,transform,visibility] duration-[160ms] ease-out group-open:visible group-open:translate-y-0 group-open:opacity-100">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} onClick={closeMenu} onKeyDown={(event) => handleKeyboardNavigation(event, item.to, pathname, onKeyboardNavigation)} className="nav-link block px-5 py-3">
              {item.label}
            </Link>
          ))}
        </div>
      </details>
    </nav>
  );
}

export default function Header({ pathname, onKeyboardNavigation }: HeaderProps) {
  return (
    <header className="fixed top-0 z-50 flex w-full border-b border-rule bg-paper px-6 text-ink">
      <Link className="pressable flex min-h-11 items-center py-3" to="/" onKeyDown={(event) => handleKeyboardNavigation(event, '/', pathname, onKeyboardNavigation)}>
        <span className="font-mono text-ui font-bold uppercase tracking-widest text-ink">syamsu.dev</span>
        <span className="caret ml-[3px] h-[0.95em]" aria-hidden="true" />
      </Link>
      <MobileNav pathname={pathname} onKeyboardNavigation={onKeyboardNavigation} />
      <DesktopNav pathname={pathname} onKeyboardNavigation={onKeyboardNavigation} />
    </header>
  );
}
