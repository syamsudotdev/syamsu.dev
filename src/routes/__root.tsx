import {
  createRootRoute,
  ErrorComponentProps,
  HeadContent,
  Outlet,
  Scripts,
  useRouter,
  useRouterState,
} from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import Header from '~/components/header';
import NotFound from '~/components/not-found';
import '~/styles/app.css';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#e11d48' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
    ],
  }),
  component: RootComponent,
  errorComponent: ErrorBoundary,
  notFoundComponent: NotFound,
});

function RootComponent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const normalizedPathname = normalizePathname(pathname);
  const lang = isIndonesianRoute(normalizedPathname) ? 'id' : 'en';
  const pendingKeyboardDestination = useRef<string | null>(null);

  return (
    <html lang={lang} className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <HeadContent />
      </head>
      <body className="flex relative flex-col">
        <a href="#main-content" className="skip-link">{lang === 'id' ? 'Lewati ke konten utama' : 'Skip to content'}</a>
        <Header pathname={pathname} onKeyboardNavigation={(destination) => { pendingKeyboardDestination.current = destination; }} />
        <FocusOnHeaderNavigation pendingKeyboardDestination={pendingKeyboardDestination} />
        <div className="h-[48px] xl:h-[56px]" />
        <Outlet />
        <footer className="py-16 px-6 border-t border-rule">
          <div className="max-w-prose mx-auto">
            <div className="flex flex-col gap-6 min-[481px]:flex-row min-[481px]:items-start min-[481px]:justify-between">
              <div>
                <div className="font-mono text-ui uppercase tracking-widest text-pencil">
                  syamsu.dev
                </div>
                <p className="mt-2 text-pencil text-sm">
                  © 2026 Mochamad Noor Syamsu
                </p>
              </div>
              <div className="flex gap-6">
                <ThemeToggle />
                <a href="https://github.com/syamsudotdev" target="_blank" rel="noreferrer" aria-label="GitHub" className="footer-link inline-flex size-11 items-center justify-center text-pencil">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
                <a href="https://www.linkedin.com/in/mochamad-noor-syamsu-832617a5/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="footer-link inline-flex size-11 items-center justify-center text-pencil">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="https://x.com/syamsudotdev" target="_blank" rel="noreferrer" aria-label="X" className="footer-link inline-flex size-11 items-center justify-center text-pencil">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </footer>
        <Scripts />
      </body>
    </html>
  );
}

// Runs before first paint: saved choice first, else the system preference.
const themeScript = `(function(){var d=document.documentElement;var s=null;try{s=localStorage.getItem('theme')}catch(e){}var t=s==='dark'||s==='light'?s:window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.dataset.theme=t})()`;

function ThemeToggle() {
  // Server markup does not depend on the theme; the icon follows the <html> attribute through CSS.
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.dataset.theme === 'dark');
  }, []);

  function toggle() {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Storage can be unavailable; the choice then lasts for this page only.
    }
    setIsDark(theme === 'dark');
  }

  return (
    <button type="button" onClick={toggle} aria-label="Dark theme" aria-pressed={isDark} className="footer-link inline-flex size-11 cursor-pointer items-center justify-center text-pencil">
      <svg className="w-5 h-5 fill-current dark:hidden" viewBox="0 0 256 256" aria-hidden="true"><path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/></svg>
      <svg className="hidden w-5 h-5 fill-current dark:block" viewBox="0 0 256 256" aria-hidden="true"><path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"/></svg>
    </button>
  );
}

const indonesianRoutes = new Set(['/for/businesses', '/for/vet-clinics', '/proposal/sema-pet-care']);

function normalizePathname(pathname: string) {
  return pathname.replace(/\/+$/, '') || '/';
}

function isIndonesianRoute(pathname: string) {
  return indonesianRoutes.has(pathname);
}

function FocusOnHeaderNavigation({
  pendingKeyboardDestination,
}: {
  pendingKeyboardDestination: { current: string | null };
}) {
  const router = useRouter();

  useEffect(() => router.subscribe('onRendered', ({ toLocation }) => {
    const destination = pendingKeyboardDestination.current;
    pendingKeyboardDestination.current = null;
    if (destination === normalizePathname(toLocation.pathname)) {
      document.getElementById('page-title')?.focus({ preventScroll: true });
    }
  }), [router, pendingKeyboardDestination]);

  return null;
}

function ErrorBoundary({ error }: ErrorComponentProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <HeadContent />
      </head>
      <body>
        <div>An error occurred: {error instanceof Error ? error.message : String(error)}</div>
        <Scripts />
      </body>
    </html>
  );
}
