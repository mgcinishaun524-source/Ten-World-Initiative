import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type RoutePath =
  | '/'
  | '/about'
  | '/solutions'
  | '/impact'
  | '/get-involved'
  | '/contact'
  | '/approach'
  | '/programmes'
  | '/partnerships'
  | '/news'
  | '/news/article';

export type PrimaryRoutePath =
  | '/'
  | '/about'
  | '/solutions'
  | '/impact'
  | '/get-involved'
  | '/contact'
  | '/news';

export interface RouteMeta {
  path: PrimaryRoutePath;
  label: string;
  title: string;
  description: string;
}

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    title: "Ten World Initiative | Technology Within Everyone's Reach.",
    description:
      'A Zimbabwean social enterprise working toward 1,000,000 people impacted across Africa by 2035 through affordable technology, digital skills, and technical support.',
  },
  {
    path: '/about',
    label: 'About',
    title: 'About | Ten World Initiative',
    description:
      'Who Ten World Initiative is, the Munyoro Secondary School origin story, our vision, mission, social enterprise operating model, and 2035 ambition.',
  },
  {
    path: '/solutions',
    label: 'Our Solutions',
    title: 'Our Solutions | Ten World Initiative',
    description:
      'Explore customised school technology packages, digital skills training, continuing technical support, and sustainable technology access.',
  },
  {
    path: '/impact',
    label: 'Our Impact',
    title: 'Our Impact & 2035 Ambition | Ten World Initiative',
    description:
      'Our 1,000,000-people-by-2035 continental ambition, project locations starting in Zimbabwe, baseline verification ledger, and impact transparency.',
  },
  {
    path: '/get-involved',
    label: 'Get Involved',
    title: 'Get Involved | Ten World Initiative',
    description:
      'Apply for school technology, fund digital access as an institutional partner, or donate hardware and sponsor projects as an individual supporter.',
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Contact | Ten World Initiative',
    description:
      'Connect with Ten World Initiative for technology applications, training enquiries, funding partnerships, and general correspondence.',
  },
  {
    path: '/news',
    label: 'News & Blogs',
    title: 'News & Blogs | Ten World Initiative',
    description:
      "Verified field updates, partnership announcements, and editorial stories from Ten World Initiative's digital-access work across Africa.",
  },
];

const PATH_ALIASES: Record<string, PrimaryRoutePath> = {
  '/approach': '/solutions',
  '/programmes': '/solutions',
  '/partnerships': '/get-involved',
  '/news/article': '/news',
};

const VALID_PRIMARY_PATHS = new Set<string>(ROUTES.map((r) => r.path));

function normalizePath(pathname: string): PrimaryRoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned in PATH_ALIASES) {
    return PATH_ALIASES[cleaned];
  }
  if (VALID_PRIMARY_PATHS.has(cleaned)) {
    return cleaned as PrimaryRoutePath;
  }
  return '/';
}

export interface ActionPreset {
  audience?: 'schools' | 'funders' | 'individuals';
  intent?: string;
}

interface RouterContextValue {
  currentPath: PrimaryRoutePath;
  navigate: (to: RoutePath, options?: { hash?: string; state?: Record<string, string> }) => void;
  routeState: Record<string, string> | null;
  actionModalOpen: boolean;
  actionPreset: ActionPreset | null;
  openActionModal: (preset?: ActionPreset) => void;
  closeActionModal: () => void;
}

const RouterContext = createContext<RouterContextValue>({
  currentPath: '/',
  navigate: () => {},
  routeState: null,
  actionModalOpen: false,
  actionPreset: null,
  openActionModal: () => {},
  closeActionModal: () => {},
});

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState<PrimaryRoutePath>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [routeState, setRouteState] = useState<Record<string, string> | null>(null);
  const [actionModalOpen, setActionModalOpen] = useState(false);
  const [actionPreset, setActionPreset] = useState<ActionPreset | null>(null);

  const updateHeadMeta = useCallback((path: PrimaryRoutePath) => {
    const meta = ROUTES.find((r) => r.path === path) ?? ROUTES[0];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, []);

  useEffect(() => {
    updateHeadMeta(currentPath);
  }, [currentPath, updateHeadMeta]);

  useEffect(() => {
    const handlePopState = () => {
      const next = normalizePath(window.location.pathname);
      setCurrentPath(next);
      setRouteState(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (to: RoutePath, options?: { hash?: string; state?: Record<string, string> }) => {
      const normalized = normalizePath(to);
      const targetUrl = options?.hash ? `${normalized}#${options.hash}` : normalized;
      if (window.location.pathname !== normalized || options?.hash) {
        window.history.pushState({}, '', targetUrl);
      }
      setCurrentPath(normalized);
      setRouteState(options?.state ?? null);
      setActionModalOpen(false);

      if (options?.hash) {
        setTimeout(() => {
          const el = document.getElementById(options.hash!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const openActionModal = useCallback((preset?: ActionPreset) => {
    setActionPreset(preset ?? null);
    setActionModalOpen(true);
  }, []);

  const closeActionModal = useCallback(() => {
    setActionModalOpen(false);
  }, []);

  return (
    <RouterContext.Provider
      value={{
        currentPath,
        navigate,
        routeState,
        actionModalOpen,
        actionPreset,
        openActionModal,
        closeActionModal,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: RoutePath;
  hash?: string;
  state?: Record<string, string>;
  children: React.ReactNode;
}

export function Link({ to, hash, state, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigate(to, { hash, state });
  };

  return (
    <a href={hash ? `${to}#${hash}` : to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
