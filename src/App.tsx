import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ASTRA_VECTORS,
  AXIOMS,
  BusEventItem,
  EXTRA_ASTRA_EVENTS,
  EXTRA_OMEGA_EVENTS,
  GEOPOLITICAL_BRIEFS,
  GeopoliticalBrief,
  INITIAL_ASTRA_EVENTS,
  INITIAL_OMEGA_EVENTS,
  OMEGA_VECTORS,
  PLATFORMS,
  PlatformCategory,
  PlatformItem,
  TelemetryVector,
} from './data/ecosystemData';
import { ResilientImage } from './components/ResilientImage';
import {
  ArchiveModal,
  BookmarksModal,
  BriefDetailModal,
  CommandPaletteModal,
  PlatformAuthModal,
  ProfileSessionModal,
  VectorDetailModal,
} from './components/Modals';

const REGIONS = [
  'All Regions',
  'Maritime & Red Sea',
  'Indo-Pacific',
  'Europe & GCC',
  'Five Eyes',
] as const;

const OMEGA_CATEGORIES = [
  'All Vectors',
  'Maritime Corridors',
  'Sanctions & Trade',
  'Diplomatic Accords',
  'Sovereign Energy Grid',
] as const;

const ASTRA_CATEGORIES = [
  'All Vectors',
  'Hypersonic & Aero',
  'Topological Quantum',
  'Fusion Energy',
  'Deep-Space Comms',
] as const;

function formatUtcClock(date: Date): string {
  const hh = String(date.getUTCHours()).padStart(2, '0');
  const mm = String(date.getUTCMinutes()).padStart(2, '0');
  const ss = String(date.getUTCSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function formatUtcDate(date: Date): string {
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const months = [
    'JAN',
    'FEB',
    'MAR',
    'APR',
    'MAY',
    'JUN',
    'JUL',
    'AUG',
    'SEP',
    'OCT',
    'NOV',
    'DEC',
  ];
  return `${days[date.getUTCDay()]}, ${String(date.getUTCDate()).padStart(2, '0')} ${
    months[date.getUTCMonth()]
  } ${date.getUTCFullYear()}`;
}

function downloadJsonFile(filename: string, payload: unknown) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export default function App() {
  // Live UTC Clock
  const [now, setNow] = useState<Date>(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Daily Axiom Cycling
  const [axiomIndex, setAxiomIndex] = useState(0);
  const currentAxiom = AXIOMS[axiomIndex];

  // Global & Platform Filtering
  const [activeNavPlatformId, setActiveNavPlatformId] = useState<string>('claude');
  const [selectedCategory, setSelectedCategory] = useState<'all' | PlatformCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Region & Telemetry Matrix Filters
  const [regionFilterIndex, setRegionFilterIndex] = useState(0);
  const [liveWireOnly, setLiveWireOnly] = useState(false);
  const [omegaCategory, setOmegaCategory] =
    useState<(typeof OMEGA_CATEGORIES)[number]>('All Vectors');
  const [astraCategory, setAstraCategory] =
    useState<(typeof ASTRA_CATEGORIES)[number]>('All Vectors');

  // Telemetry Streams State
  const [omegaPaused, setOmegaPaused] = useState(false);
  const [astraPaused, setAstraPaused] = useState(false);
  const [omegaDirectConnected, setOmegaDirectConnected] = useState(false);
  const [astraDirectConnected, setAstraDirectConnected] = useState(false);
  const [omegaEvents, setOmegaEvents] = useState<BusEventItem[]>(INITIAL_OMEGA_EVENTS);
  const [astraEvents, setAstraEvents] = useState<BusEventItem[]>(INITIAL_ASTRA_EVENTS);

  // Persistent Sessions & Bookmarks
  const [connectedPlatformIds, setConnectedPlatformIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('matrix_connected_platforms');
      return saved ? JSON.parse(saved) : PLATFORMS.map((p) => p.id);
    } catch {
      return PLATFORMS.map((p) => p.id);
    }
  });
  const [bookmarkedPlatformIds, setBookmarkedPlatformIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('matrix_bookmarked_platforms');
      return saved ? JSON.parse(saved) : ['claude'];
    } catch {
      return ['claude'];
    }
  });
  const [bookmarkedBriefIds, setBookmarkedBriefIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('matrix_bookmarked_briefs');
      return saved ? JSON.parse(saved) : ['g7-red-sea'];
    } catch {
      return ['g7-red-sea'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        'matrix_connected_platforms',
        JSON.stringify(connectedPlatformIds)
      );
    } catch {
      // ignore storage errors
    }
  }, [connectedPlatformIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'matrix_bookmarked_platforms',
        JSON.stringify(bookmarkedPlatformIds)
      );
    } catch {
      // ignore storage errors
    }
  }, [bookmarkedPlatformIds]);

  useEffect(() => {
    try {
      localStorage.setItem('matrix_bookmarked_briefs', JSON.stringify(bookmarkedBriefIds));
    } catch {
      // ignore storage errors
    }
  }, [bookmarkedBriefIds]);

  // Modal & Notification States
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformItem | null>(null);
  const [selectedBrief, setSelectedBrief] = useState<GeopoliticalBrief | null>(null);
  const [selectedVector, setSelectedVector] = useState<TelemetryVector | null>(null);
  const [archiveMode, setArchiveMode] = useState<'geopolitics' | 'defense' | null>(null);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const hubRef = useRef<HTMLElement | null>(null);
  const geopoliticsRef = useRef<HTMLElement | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  // Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Periodic live telemetry stream ticks when not paused
  useEffect(() => {
    if (omegaPaused) return;
    let idx = 0;
    const interval = window.setInterval(() => {
      const sample = EXTRA_OMEGA_EVENTS[idx % EXTRA_OMEGA_EVENTS.length];
      idx += 1;
      const stamp = `[${formatUtcClock(new Date())} UTC]`;
      setOmegaEvents((prev) => [
        { ...sample, id: `${sample.code}-${Date.now()}`, timestamp: stamp },
        ...prev.slice(0, 3),
      ]);
    }, 9000);
    return () => window.clearInterval(interval);
  }, [omegaPaused]);

  useEffect(() => {
    if (astraPaused) return;
    let idx = 0;
    const interval = window.setInterval(() => {
      const sample = EXTRA_ASTRA_EVENTS[idx % EXTRA_ASTRA_EVENTS.length];
      idx += 1;
      const stamp = `[${formatUtcClock(new Date())} UTC]`;
      setAstraEvents((prev) => [
        { ...sample, id: `${sample.code}-${Date.now()}`, timestamp: stamp },
        ...prev.slice(0, 3),
      ]);
    }, 10500);
    return () => window.clearInterval(interval);
  }, [astraPaused]);

  // Derived filtered collections
  const filteredPlatforms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PLATFORMS.filter((platform) => {
      const matchesCategory =
        selectedCategory === 'all' || platform.category === selectedCategory;
      const matchesQuery =
        !q ||
        platform.name.toLowerCase().includes(q) ||
        platform.domain.toLowerCase().includes(q) ||
        platform.description.toLowerCase().includes(q) ||
        platform.statusBadge.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const activeRegion = REGIONS[regionFilterIndex];

  const primaryBriefs = useMemo(() => {
    const base = GEOPOLITICAL_BRIEFS.filter((b) => !b.archived);
    if (activeRegion === 'All Regions') return base;
    return base.filter((b) => b.region === activeRegion);
  }, [activeRegion]);

  const visibleOmegaVectors = useMemo(() => {
    if (omegaCategory === 'All Vectors') return OMEGA_VECTORS.slice(0, 3);
    return OMEGA_VECTORS.filter((v) => v.category === omegaCategory);
  }, [omegaCategory]);

  const visibleAstraVectors = useMemo(() => {
    if (astraCategory === 'All Vectors') return ASTRA_VECTORS.slice(0, 3);
    return ASTRA_VECTORS.filter((v) => v.category === astraCategory);
  }, [astraCategory]);

  const toggleConnectPlatform = (id: string) => {
    setConnectedPlatformIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      const name = PLATFORMS.find((p) => p.id === id)?.name ?? id;
      showToast(exists ? `${name} session disconnected` : `${name} SSO session authenticated`);
      return next;
    });
  };

  const toggleBookmarkPlatform = (id: string) => {
    setBookmarkedPlatformIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      const name = PLATFORMS.find((p) => p.id === id)?.name ?? id;
      showToast(exists ? `Removed ${name} from bookmarks` : `Saved ${name} to bookmarks`);
      return next;
    });
  };

  const toggleBookmarkBrief = (id: string) => {
    setBookmarkedBriefIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(exists ? 'Removed dispatch from bookmarks' : 'Saved dispatch to bookmarks');
      return next;
    });
  };

  const handleHeaderNavClick = (platform: PlatformItem) => {
    setActiveNavPlatformId(platform.id);
    setSelectedPlatform(platform);
  };

  const handleExportOmegaDossier = () => {
    downloadJsonFile('omega-7-geopolitical-telemetry-dossier.json', {
      station: 'OMEGA-7 // GLOBAL EVENT BUS',
      exportedAt: new Date().toISOString(),
      activeCategory: omegaCategory,
      vectors: visibleOmegaVectors,
      recentBusEvents: omegaEvents,
    });
    showToast('Exported OMEGA-7 telemetry dossier JSON');
  };

  const handleExportAstraDossier = () => {
    downloadJsonFile('astra-9-defense-telemetry-dossier.json', {
      station: 'ASTRA-9 // DEFENSE GRID',
      exportedAt: new Date().toISOString(),
      activeCategory: astraCategory,
      vectors: visibleAstraVectors,
      recentBusEvents: astraEvents,
    });
    showToast('Exported ASTRA-9 defense dossier JSON');
  };

  const handleExportVector = (vector: TelemetryVector) => {
    downloadJsonFile(`${vector.id}-telemetry-vector.json`, {
      exportedAt: new Date().toISOString(),
      vector,
    });
    showToast(`Exported ${vector.title}`);
  };

  const totalBookmarks =
    bookmarkedPlatformIds.filter((id) => PLATFORMS.some((p) => p.id === id)).length +
    bookmarkedBriefIds.length;

  return (
    <div className="min-h-screen bg-[#090a0f] font-body-md text-zinc-100 antialiased">
      {/* Top Header */}
      <header className="w-full z-40 bg-[#090a0f]/95 backdrop-blur-xl border-b border-zinc-800/80">
        <div className="h-20 w-full px-4 sm:px-8 xl:px-margin-desktop max-w-[1440px] mx-auto flex items-center justify-between gap-space-lg">
          <div className="flex items-center gap-space-lg shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex flex-col text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
            >
              <span className="font-headline-md text-white tracking-tight font-bold">
                PLATFORMS<span className="text-blue-500">.</span>
              </span>
              <span className="font-label-sm text-zinc-400 tracking-widest uppercase -mt-space-xs">
                Digital Ecosystem Suite
              </span>
            </button>

            <nav
              aria-label="Platform Quick Switcher"
              className="hidden xl:flex items-center p-1 rounded-full bg-zinc-900/90 border border-zinc-800 gap-1.5 overflow-x-auto no-scrollbar"
            >
              {PLATFORMS.map((platform) => {
                const isActive = activeNavPlatformId === platform.id;
                const navColorStyles: Record<string, string> = {
                  claude:
                    'bg-[#EA580C]/15 border-[#FB923C]/40 text-[#FB923C] hover:border-[#FB923C] hover:bg-[#EA580C]/20',
                  flipkart:
                    'bg-[#FFE11B]/15 border-[#FFE11B]/40 text-[#FFE11B] hover:border-[#FFE11B] hover:bg-[#FFE11B]/20',
                  amazon:
                    'bg-[#EA580C]/20 border-[#EA580C]/40 text-[#EA580C] hover:border-[#EA580C] hover:bg-[#EA580C]/20',
                  whatsapp:
                    'bg-[#25D366]/15 border-[#25D366]/40 text-[#4ade80] hover:border-[#25D366] hover:bg-[#25D366]/20',
                  'whatsapp-business':
                    'bg-[#22D3EE]/15 border-[#22D3EE]/40 text-[#22D3EE] hover:border-cyan-400 hover:bg-[#22D3EE]/20',
                  facebook:
                    'bg-[#1877F2]/15 border-[#1877F2]/40 text-[#60A5FA] hover:border-[#1877F2]/50 hover:bg-[#1877F2]/20',
                  instagram:
                    'bg-[#DD2A7B]/15 border-[#DD2A7B]/40 text-[#F472B6] hover:border-[#DD2A7B]/50 hover:bg-[#DD2A7B]/20',
                  'twitter-x':
                    'bg-white/10 border-white/30 text-white hover:border-white/50 hover:bg-white/15',
                  telegram:
                    'bg-[#229ED9]/15 border-[#229ED9]/40 text-[#38BDF8] hover:border-[#229ED9]/50 hover:bg-[#229ED9]/20',
                  youtube:
                    'bg-[#B91C1C]/15 border-[#B91C1C]/40 text-[#F87171] hover:border-[#B91C1C]/50 hover:bg-[#B91C1C]/20',
                };
                const dotColors: Record<string, string> = {
                  claude: 'bg-[#FB923C] shadow-[0_0_6px_rgba(251,146,60,0.8)]',
                  flipkart: 'bg-[#FFE11B] shadow-[0_0_6px_rgba(255,225,27,0.8)]',
                  amazon: 'bg-[#EA580C] shadow-[0_0_6px_rgba(234,88,12,0.8)]',
                  whatsapp: 'bg-[#25D366] shadow-[0_0_6px_rgba(37,211,102,0.8)]',
                  'whatsapp-business': 'bg-[#22D3EE] shadow-[0_0_6px_rgba(34,211,238,0.8)]',
                  facebook: 'bg-[#1877F2] shadow-[0_0_6px_rgba(24,119,242,0.8)]',
                  instagram: 'bg-[#DD2A7B] shadow-[0_0_6px_rgba(221,42,123,0.8)]',
                  'twitter-x': 'bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)]',
                  telegram: 'bg-[#229ED9] shadow-[0_0_6px_rgba(34,158,217,0.8)]',
                  youtube: 'bg-[#B91C1C] shadow-[0_0_6px_rgba(185,28,28,0.8)]',
                };

                return (
                  <button
                    key={platform.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleHeaderNavClick(platform)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium transition-all border shadow-sm whitespace-nowrap shrink-0 ${
                      navColorStyles[platform.id]
                    } ${isActive ? 'ring-1 ring-white/25' : ''}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${dotColors[platform.id]}`} />
                    <span>{platform.navLabel}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-space-md shrink-0">
            <button
              type="button"
              onClick={() => setBookmarksOpen(true)}
              className="relative w-10 h-10 flex items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              title="Saved Bookmarks"
              aria-label={`Saved Bookmarks (${totalBookmarks})`}
            >
              <span className="material-symbols-outlined text-[20px]">bookmarks</span>
              {totalBookmarks > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-blue-600 text-white font-mono text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {totalBookmarks}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setProfileOpen(true)}
              className="w-8 h-8 rounded-full bg-blue-600 border border-blue-400/40 flex items-center justify-center shadow-lg shadow-blue-500/20 hover:bg-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              title="Operator Profile & SSO Sessions"
              aria-label="Operator Profile & SSO Sessions"
            >
              <span className="material-symbols-outlined text-white text-[18px]">person</span>
            </button>
          </div>
        </div>
      </header>

      {/* Search Bar Row */}
      <div className="w-full bg-[#090a0f]/90 border-b border-zinc-800/60 backdrop-blur-xl py-2 px-4 sm:px-8 xl:px-margin-desktop">
        <div className="max-w-[1440px] mx-auto flex items-center justify-end">
          <div className="relative items-center group flex">
            <div className="bg-zinc-900/80 border border-zinc-700/60 rounded-full px-3.5 py-1.5 focus-within:border-cyan-400/70 focus-within:ring-1 focus-within:ring-cyan-400/30 flex items-center gap-2.5 transition-all shadow-sm backdrop-blur-sm">
              <span className="material-symbols-outlined text-zinc-400 group-focus-within:text-cyan-400 text-base leading-none select-none transition-colors shrink-0">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search platforms..."
                aria-label="Search platforms"
                className="bg-transparent text-zinc-200 placeholder-zinc-500 focus:outline-none w-44 sm:w-56 text-[12px] font-mono tracking-tight"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-zinc-500 hover:text-white transition-colors"
                  aria-label="Clear search"
                >
                  <span className="material-symbols-outlined text-[14px]">close</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="text-[10px] text-zinc-400 hover:text-white bg-zinc-800/80 px-1.5 py-0.5 rounded border border-zinc-700/50 font-mono shadow-sm select-none transition-colors"
                title="Open Command Palette (⌘K)"
              >
                ⌘K
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Axiom Strip */}
      <div className="w-full bg-[#090a0f] border-b border-zinc-800/80">
        <div className="w-full bg-[#090a0f]/90 border-b border-zinc-800/60 backdrop-blur-xl py-3 px-4 sm:px-8 xl:px-margin-desktop">
          <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 font-mono text-[11px] font-semibold tracking-wider uppercase shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span>{currentAxiom.edition}</span>
              </div>
              <p className="font-headline-sm text-[15px] text-zinc-200 tracking-tight leading-snug">
                <span className="text-blue-400 font-serif text-[18px] mr-1">&ldquo;</span>
                {currentAxiom.quote}
                <span className="text-blue-400 font-serif text-[18px] ml-1">&rdquo;</span>
                <span className="ml-2 font-label-sm font-semibold text-zinc-400 uppercase tracking-widest">
                  — {currentAxiom.author}
                </span>
                <span className="hidden lg:inline ml-2 text-zinc-600">•</span>
                <span className="hidden lg:inline ml-2 text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                  {currentAxiom.discipline}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end md:self-auto text-zinc-400 font-mono text-[11px]">
              <span className="material-symbols-outlined text-[14px] text-blue-400">schedule</span>
              <span className="tracking-wider uppercase text-zinc-400">
                {currentAxiom.dispatchTime}
              </span>
              <span className="text-zinc-600">•</span>
              <button
                type="button"
                onClick={() => setAxiomIndex((prev) => (prev + 1) % AXIOMS.length)}
                className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-1"
                title="Cycle Daily Axiom"
              >
                <span className="material-symbols-outlined text-[14px]">sync</span>
                <span className="text-[11px] font-label-sm uppercase tracking-wider">Cycle</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="w-full bg-[#090a0f] min-h-[calc(100vh-80px)]">
        <div className="flex flex-col w-full">
          {/* Top Ambient Matrix Banner & Meta Layer */}
          <section className="w-full px-4 sm:px-8 xl:px-margin-desktop max-w-[1440px] mx-auto pt-space-xl pb-space-lg">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg border-b border-zinc-800/80 pb-space-lg">
              <div className="flex flex-col gap-space-sm max-w-4xl">
                <div className="flex flex-wrap items-center gap-space-sm">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700/80 text-zinc-200 font-label-sm uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    Central Identity Gateway // Protocol 2025
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/50 text-blue-300 font-label-sm uppercase tracking-wider">
                    <span className="material-symbols-outlined text-[14px]">shield_lock</span>
                    Auth Engine Status: Operational [SSO v4.2]
                  </span>
                </div>
                <h1 className="font-display-md text-white tracking-tight font-bold">
                  Unified Platform Matrix<span className="text-blue-500">.</span>
                </h1>
                <p className="font-body-lg text-zinc-300 max-w-3xl leading-relaxed">
                  Direct single-click authentication, secure credential dispatch, and live
                  operational status across commerce, conversational infrastructure, social graph,
                  and planetary media surfaces.
                </p>
              </div>

              {/* Quick Session Indicator Capsules */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm shrink-0 self-start lg:self-auto">
                <button
                  type="button"
                  onClick={() => setProfileOpen(true)}
                  className="flex items-center gap-space-md p-space-sm rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 shadow-sm text-left transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-zinc-800/90 border border-zinc-700/60 flex items-center justify-center text-blue-400 shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-[22px]">hub</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-sm text-zinc-400 uppercase tracking-widest">
                      Global SSO Node
                    </span>
                    <span className="font-headline-sm text-white font-bold">
                      us-east-matrix-09
                    </span>
                  </div>
                </button>

                <div className="flex items-center gap-3 p-space-sm rounded-xl bg-zinc-900/90 border border-zinc-800 shadow-sm backdrop-blur-sm">
                  <div className="w-10 h-10 rounded-lg bg-[#FF9900]/20 text-[#FF9900] border border-[#FF9900]/30 flex items-center justify-center shrink-0 shadow-sm">
                    <span className="material-symbols-outlined text-[22px]">partly_cloudy_day</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-blue-400 text-[14px]">
                          near_me
                        </span>
                        <span className="font-label-sm text-zinc-400 uppercase tracking-wider font-semibold">
                          Geneva, CH // 46.20° N
                        </span>
                        <span className="px-1.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 font-mono text-[10px] uppercase font-bold tracking-wider">
                          Live
                        </span>
                      </div>
                      <span className="text-zinc-600 hidden sm:inline">•</span>
                      <div className="flex items-center gap-1.5 font-mono text-[11px] tabular-nums">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-cyan-400 font-bold tracking-wider text-[12px]">
                          {formatUtcClock(now)}
                        </span>
                        <span className="text-zinc-400 font-semibold text-[10px] uppercase">
                          UTC
                        </span>
                      </div>
                    </div>
                    <div className="flex items-baseline gap-2 flex-wrap tabular-nums">
                      <span className="font-headline-sm text-white font-bold">19°C</span>
                      <span className="font-label-sm text-zinc-300 font-medium">Partly Cloudy</span>
                      <span className="text-zinc-600 hidden md:inline">•</span>
                      <span className="font-mono text-[11px] text-[#FB923C] font-semibold uppercase tracking-wider">
                        {formatUtcDate(now)}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500 hidden md:inline">
                        • Feels 18°C • 54% Hum • 1014 hPa
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Quick Metrics Strip (4 Summary Modules) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mt-space-lg">
              <div className="p-space-md rounded-xl bg-zinc-900/90 border border-zinc-800 shadow-sm hover:border-zinc-700 transition-all flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-label-sm text-zinc-400 uppercase tracking-wider">
                    Connected Platforms
                  </span>
                  <span className="font-headline-md text-white font-bold tabular-nums">
                    {connectedPlatformIds.length} Active Channels
                  </span>
                  <span className="font-body-sm text-blue-400 flex items-center gap-1 tabular-nums">
                    <span className="material-symbols-outlined text-[16px]">verified</span>{' '}
                    {Math.round((connectedPlatformIds.length / PLATFORMS.length) * 100)}% Ingress
                    Synced
                  </span>
                </div>
                <span className="material-symbols-outlined text-zinc-500 text-[24px]">
                  device_hub
                </span>
              </div>

              <div className="p-space-md rounded-xl bg-zinc-900/90 border border-zinc-800 shadow-sm hover:border-zinc-700 transition-all flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-label-sm text-zinc-400 uppercase tracking-wider">
                    Identity Verification
                  </span>
                  <span className="font-headline-md text-white font-bold">Zero-Trust SSO</span>
                  <span className="font-body-sm text-emerald-400 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">lock_reset</span> FIDO2
                    &amp; Passkeys Ready
                  </span>
                </div>
                <span className="material-symbols-outlined text-zinc-500 text-[24px]">
                  fingerprint
                </span>
              </div>

              <div className="p-space-md rounded-xl bg-zinc-900/90 border border-zinc-800 shadow-sm hover:border-zinc-700 transition-all flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-label-sm text-zinc-400 uppercase tracking-wider">
                    Network Health
                  </span>
                  <span className="font-headline-md text-white font-bold tabular-nums">
                    99.98% Latency
                  </span>
                  <span className="font-body-sm text-cyan-400 flex items-center gap-1 tabular-nums">
                    <span className="material-symbols-outlined text-[16px]">speed</span> 18ms Avg
                    Dispatch
                  </span>
                </div>
                <span className="material-symbols-outlined text-zinc-500 text-[24px]">
                  cell_tower
                </span>
              </div>

              <div className="p-space-md rounded-xl bg-zinc-900/90 border border-zinc-800 shadow-sm hover:border-zinc-700 transition-all flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-label-sm text-zinc-400 uppercase tracking-wider">
                    Active Sessions
                  </span>
                  <span className="font-headline-md text-white font-bold">Multi-Tenant</span>
                  <span className="font-body-sm text-violet-400 flex items-center gap-1 tabular-nums">
                    <span className="material-symbols-outlined text-[16px]">sync_alt</span> 14
                    Workspaces Live
                  </span>
                </div>
                <span className="material-symbols-outlined text-zinc-500 text-[24px]">
                  group_work
                </span>
              </div>
            </div>
          </section>

          {/* Editorial Section Divider & Filter Toolbar */}
          <section
            ref={hubRef}
            className="w-full px-4 sm:px-8 xl:px-margin-desktop max-w-[1440px] mx-auto pt-space-lg pb-space-sm"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500 shadow-sm shadow-blue-500/50" />
                  <span className="font-label-sm uppercase tracking-widest text-zinc-400">
                    Ecosystem Catalog
                  </span>
                </div>
                <h2 className="font-headline-lg text-white font-bold tracking-tight">
                  Ecosystem Access Hub
                </h2>
                <p className="font-body-md text-zinc-300">
                  Select an integrated ecosystem below to initiate direct account authentication or
                  view live operational telemetry.
                </p>
              </div>

              {/* Segmented Category Filters & Search */}
              <div className="flex flex-wrap items-center gap-space-sm">
                <div
                  className="p-1 rounded-full bg-zinc-900 border border-zinc-800 flex flex-wrap items-center gap-1"
                  role="tablist"
                  aria-label="Platform Categories"
                >
                  {(
                    [
                      { key: 'claude', label: 'Claude' },
                      { key: 'all', label: 'All Platforms (10)' },
                      { key: 'commerce', label: 'Commerce & Retail' },
                      { key: 'social', label: 'Social & Messaging' },
                      { key: 'media', label: 'Media & Broadcast' },
                    ] as const
                  ).map((tab) => {
                    const active = selectedCategory === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(tab.key)}
                        className={`px-4 py-1.5 rounded-full font-label-md transition-all whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-zinc-800 text-white font-semibold shadow-sm'
                            : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-3 text-zinc-400 text-[18px] pointer-events-none">
                    filter_alt
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter channels..."
                    aria-label="Filter channels"
                    className="w-48 h-9 pl-9 pr-3 rounded-full bg-zinc-900 border border-zinc-700/80 font-body-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-sm transition-all"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 10 Platform Access Cards Grid */}
          <section className="w-full px-4 sm:px-8 xl:px-margin-desktop max-w-[1440px] mx-auto pt-4 pb-12">
            {filteredPlatforms.length === 0 ? (
              <div className="p-12 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-zinc-500 text-[36px]">
                  search_off
                </span>
                <h3 className="font-headline-sm text-white font-semibold">
                  No matching platform channels
                </h3>
                <p className="text-sm text-zinc-400 max-w-md">
                  No ecosystems match the current filter criteria. Reset the category filter or
                  clear your search query to restore all 10 platforms.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-1 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                {filteredPlatforms.map((platform) => {
                  const isConnected = connectedPlatformIds.includes(platform.id);
                  const isBookmarked = bookmarkedPlatformIds.includes(platform.id);

                  return (
                    <div
                      key={platform.id}
                      className={`platform-card flex flex-col justify-between rounded-2xl ${platform.bgTintClass} border ${platform.borderTintClass} backdrop-blur-xl shadow-md ${platform.hoverBorderClass} ${platform.hoverBgClass} hover:shadow-2xl transition-all duration-300 relative group overflow-hidden`}
                    >
                      <div className={`h-1 w-full ${platform.topBarClass}`} />
                      <div className="p-5 flex flex-col gap-4 flex-1 justify-between">
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center justify-between gap-2">
                            <div
                              className="w-10 h-10 rounded-xl bg-zinc-950 border flex items-center justify-center font-bold shadow-sm shrink-0"
                              style={{
                                borderColor: `${platform.accentHex}4d`,
                                color: platform.accentHex,
                              }}
                            >
                              <span className="material-symbols-outlined text-[22px]">
                                {platform.icon}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => toggleBookmarkPlatform(platform.id)}
                                title={
                                  isBookmarked ? 'Remove bookmark' : 'Bookmark platform'
                                }
                                aria-label={
                                  isBookmarked
                                    ? `Remove ${platform.name} bookmark`
                                    : `Bookmark ${platform.name}`
                                }
                                className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
                                  isBookmarked
                                    ? 'bg-zinc-950/90 border-blue-400/50 text-blue-400'
                                    : 'bg-zinc-950/70 border-zinc-800 text-zinc-500 hover:text-white'
                                }`}
                              >
                                <span className="material-symbols-outlined text-[13px]">
                                  {isBookmarked ? 'bookmark' : 'bookmark_border'}
                                </span>
                              </button>
                              <span
                                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-zinc-950/80 border text-[10px] font-mono whitespace-nowrap"
                                style={{
                                  borderColor: `${platform.accentHex}4d`,
                                  color: platform.accentTextHex,
                                }}
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                                  style={{ backgroundColor: platform.accentHex }}
                                />
                                {platform.statusBadge}
                              </span>
                            </div>
                          </div>

                          <div>
                            <div className="flex items-baseline justify-between gap-1">
                              <h3 className="font-headline-sm text-white font-bold transition-colors truncate">
                                {platform.name}
                              </h3>
                              <a
                                href={platform.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-[10px] text-zinc-400 hover:text-white transition-colors flex items-center gap-0.5 shrink-0"
                              >
                                {platform.domain}
                                <span className="material-symbols-outlined text-[11px]">
                                  north_east
                                </span>
                              </a>
                            </div>
                            <p className="font-body-sm text-zinc-300 mt-1.5 leading-relaxed text-[12px]">
                              {platform.description}
                            </p>
                          </div>

                          <div
                            onClick={() => setSelectedPlatform(platform)}
                            className="w-full h-32 rounded-lg overflow-hidden relative border border-zinc-800 shadow-sm cursor-pointer group/img"
                          >
                            <ResilientImage
                              src={platform.imageUrl}
                              alt={platform.imageAlt}
                              fallbackIcon={platform.icon}
                              fallbackLabel={platform.imageCaption}
                              accentHex={platform.accentHex}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f]/90 via-transparent to-transparent flex items-end p-2">
                              <span
                                className="font-mono text-[10px] uppercase tracking-wider flex items-center gap-1"
                                style={{ color: platform.accentTextHex }}
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                                  style={{ backgroundColor: platform.accentHex }}
                                />
                                {platform.imageCaption}
                              </span>
                            </div>
                          </div>

                          <div
                            className="p-2.5 rounded-lg bg-zinc-950/80 border flex flex-col gap-1.5 tabular-nums"
                            style={{ borderColor: `${platform.accentHex}4d` }}
                          >
                            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-300">
                              <span className="flex items-center gap-1">
                                <span
                                  className="material-symbols-outlined text-[13px]"
                                  style={{ color: platform.accentHex }}
                                >
                                  {platform.metricIcon}
                                </span>
                                {platform.metricLeft}
                              </span>
                              <span style={{ color: platform.accentTextHex }}>
                                {platform.metricRight}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 pt-1 border-t border-zinc-900">
                              <span>{platform.footerLeft}</span>
                              <span
                                className={`font-semibold ${
                                  isConnected ? 'text-emerald-400' : 'text-amber-400'
                                }`}
                              >
                                {isConnected ? platform.footerRight : 'STANDBY'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div
                          className="pt-3 border-t flex flex-col gap-2"
                          style={{ borderColor: `${platform.accentHex}4d` }}
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedPlatform(platform)}
                            className={`w-full flex items-center justify-between px-3.5 py-2 rounded-full text-[12px] font-medium transition-all ${platform.bgTintClass} border ${platform.borderTintClass} hover:brightness-125 shadow-sm`}
                            style={{ color: platform.accentTextHex }}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className="w-1.5 h-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: platform.accentHex }}
                              />
                              <span className="truncate">{platform.ctaLabel}</span>
                            </div>
                            <span className="material-symbols-outlined text-[14px] shrink-0">
                              arrow_forward
                            </span>
                          </button>
                          <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono">
                            <span className="flex items-center gap-1">
                              <span
                                className="material-symbols-outlined text-[11px]"
                                style={{ color: platform.accentHex }}
                              >
                                lock
                              </span>
                              Persistent Session
                            </span>
                            <span>{platform.authProtocol}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Daily Geopolitical Intelligence (Executive Briefing) */}
          <section
            ref={geopoliticsRef}
            className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-14 border-t border-zinc-800/80"
          >
            <div className="p-6 md:p-8 rounded-2xl bg-[#0d0f15]/95 border border-zinc-800/80 shadow-2xl flex flex-col gap-8 relative overflow-hidden backdrop-blur-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-zinc-800/80 pb-6">
                <div className="flex flex-col gap-2.5 max-w-4xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                    <span className="font-label-sm uppercase tracking-widest text-zinc-400 font-semibold">
                      DAILY GEOPOLITICS // EXECUTIVE BRIEFING
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-900/40 border border-blue-700/40 text-blue-300 font-label-sm text-[11px] font-semibold uppercase tracking-wider">
                      DAILY DISPATCH // LIVE FEED
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-zinc-800 border border-zinc-700/60 text-zinc-400 font-mono text-[10px] tracking-wider uppercase font-semibold">
                      UPDATED TODAY · 06:00 UTC
                    </span>
                  </div>
                  <h2 className="font-headline-lg text-white font-bold tracking-tight">
                    Daily Geopolitical Intelligence<span className="text-blue-500">.</span>
                  </h2>
                  <p className="font-body-md text-zinc-300 leading-relaxed">
                    Executive macro briefing tracking real-time diplomatic summits, strategic
                    maritime logistics re-routing, and sovereign semiconductor corridors across
                    planetary command nodes.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setRegionFilterIndex((prev) => (prev + 1) % REGIONS.length)
                    }
                    className="px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700/70 text-zinc-200 font-label-md hover:bg-zinc-800 hover:text-white transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[16px]">tune</span>
                    <span>
                      {activeRegion === 'All Regions'
                        ? 'Filter by Region'
                        : `Region: ${activeRegion}`}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setArchiveMode('geopolitics')}
                    className="px-3.5 py-2.5 rounded-lg bg-zinc-900/90 border border-zinc-700/70 hover:border-zinc-600 hover:bg-zinc-800 text-zinc-300 hover:text-white font-label-md transition-all flex items-center gap-2 shadow-sm whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[18px] text-zinc-400">
                      history
                    </span>
                    <span>View Older</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setArchiveMode('geopolitics')}
                    className="px-4 py-2.5 rounded-lg bg-zinc-900/90 border border-zinc-700 hover:border-blue-400/50 hover:bg-zinc-800 text-zinc-100 font-label-md transition-all flex items-center gap-2 shadow-sm hover:shadow-[0_0_15px_rgba(37,99,235,0.2)] group whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[18px] text-blue-400 group-hover:scale-110 transition-transform">
                      inventory_2
                    </span>
                    <span>Executive Archive / Older Dispatches</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedBrief(GEOPOLITICAL_BRIEFS[0])}
                    className="px-4 py-2.5 rounded-lg bg-blue-600 text-white font-label-md hover:bg-blue-500 transition-colors flex items-center gap-2 shadow-md shadow-blue-600/30 whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[16px]">public</span>
                    <span>Global Intelligence Wire</span>
                  </button>
                </div>
              </div>

              {/* Breaking Wire Strip */}
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pt-1">
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1 shrink min-w-0">
                  {GEOPOLITICAL_BRIEFS.filter((b) => !b.archived).map((brief) => (
                    <button
                      key={brief.id}
                      type="button"
                      onClick={() => setSelectedBrief(brief)}
                      className="group/news flex items-center gap-2 shrink-0 py-2 px-3 rounded-lg bg-zinc-950/60 border border-zinc-800 hover:border-zinc-700 transition-colors duration-200 text-left"
                    >
                      <span
                        className={`px-2 py-0.5 rounded font-mono text-[10px] uppercase font-bold tracking-wider ${brief.wireTagClass}`}
                      >
                        {brief.wireTag}
                      </span>
                      <span className="font-body-sm text-zinc-200 group-hover/news:text-blue-400 transition-colors font-medium">
                        {brief.title}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500 shrink-0 tabular-nums">
                        {brief.timestamp}
                      </span>
                      <span className="material-symbols-outlined text-[13px] text-zinc-500 group-hover/news:text-blue-400 group-hover/news:translate-x-0.5 transition-transform">
                        north_east
                      </span>
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end xl:self-auto xl:pl-4 xl:border-l border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setArchiveMode('geopolitics')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 font-label-sm uppercase tracking-wider transition-colors duration-200 group/archive"
                  >
                    <span className="material-symbols-outlined text-[14px] text-zinc-400 group-hover/archive:text-blue-400 transition-colors">
                      history
                    </span>
                    <span>Archive</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLiveWireOnly((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-label-sm transition-colors ${
                      liveWireOnly
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                        : 'bg-zinc-800 border-zinc-700/60 text-zinc-300 hover:text-white'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                    <span>{liveWireOnly ? 'Live Ingress (Pinned)' : 'Live Ingress'}</span>
                    <span className="material-symbols-outlined text-[13px]">tune</span>
                  </button>
                </div>
              </div>

              {/* 4 Intelligence Article Cards */}
              <div
                className={`grid grid-cols-1 md:grid-cols-2 ${
                  primaryBriefs.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-2'
                } gap-6 mt-4`}
              >
                {primaryBriefs.map((brief) => (
                  <article
                    key={brief.id}
                    className={`flex flex-col justify-between p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-md hover:shadow-2xl ${brief.hoverBorderClass} transition-all duration-300 relative group overflow-hidden`}
                  >
                    <div className="flex flex-col gap-4">
                      <div
                        onClick={() => setSelectedBrief(brief)}
                        className="w-full h-44 rounded-xl overflow-hidden relative border border-zinc-800 cursor-pointer"
                      >
                        <ResilientImage
                          src={brief.imageUrl}
                          alt={brief.imageAlt}
                          fallbackIcon="public"
                          fallbackLabel={brief.imageCaption}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f]/90 via-[#090a0f]/30 to-transparent flex items-end p-3">
                          <span className="text-white font-label-sm uppercase tracking-wider flex items-center gap-1.5">
                            <span
                              className={`w-2 h-2 rounded-full ${brief.dotColorClass} animate-pulse`}
                            />
                            {brief.imageCaption}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-zinc-400 font-label-sm gap-2">
                        <span
                          className={`font-semibold uppercase tracking-wider truncate ${brief.kickerColorClass}`}
                        >
                          {brief.categoryKicker}
                        </span>
                        <span className="flex items-center gap-1 text-zinc-500 shrink-0 tabular-nums">
                          <span className="material-symbols-outlined text-[14px]">schedule</span>{' '}
                          {brief.timestamp}
                        </span>
                      </div>

                      <h3
                        onClick={() => setSelectedBrief(brief)}
                        className={`font-headline-sm text-white font-bold leading-snug cursor-pointer ${brief.hoverTitleClass} transition-colors`}
                      >
                        {brief.title}
                      </h3>
                      <p className="font-body-md text-zinc-300 leading-relaxed text-[14px]">
                        {brief.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 mt-2 border-t border-zinc-800 font-label-sm text-zinc-400">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-zinc-200">{brief.source}</span>
                        <span>•</span>
                        <span>{brief.readTime}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedBrief(brief)}
                        className={`flex items-center gap-1 font-semibold hover:underline group/link ${brief.linkColorClass}`}
                      >
                        <span>Read Wire</span>
                        <span className="material-symbols-outlined text-[14px] group-hover/link:translate-x-0.5 transition-transform">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Worldwide Geopolitical Event Telemetry Matrix (OMEGA-7) */}
          <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-14 border-t border-zinc-800/80">
            <div className="p-6 md:p-8 rounded-2xl bg-[#0d0f15]/95 border border-zinc-800/80 shadow-2xl flex flex-col gap-8 relative overflow-hidden backdrop-blur-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-zinc-800/80 pb-6">
                <div className="flex flex-col gap-2.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/40 text-cyan-400 font-mono text-[11px] font-bold tracking-wider uppercase shrink-0">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
                      <span>GLOBAL GEOPOLITICAL TELEMETRY // REAL-TIME EVENT STREAM</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-zinc-800 border border-zinc-700/60 text-zinc-400 font-mono text-[10px] tracking-wider uppercase font-semibold">
                      MONITORING STATION: OMEGA-7 // GLOBAL EVENT BUS
                    </span>
                  </div>
                  <h2 className="font-headline-lg text-white font-bold tracking-tight leading-snug">
                    Worldwide Geopolitical Event Telemetry Matrix
                    <span className="text-cyan-400">.</span>
                  </h2>
                  <p className="font-body-md text-zinc-300 leading-relaxed">
                    Real-time distributed sensory and SIGINT telemetry capturing diplomatic summits,
                    critical trade corridor shifts, sovereign sanctions enforcement, and regional
                    flashpoint vectors.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-center">
                  <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 font-mono text-[11px] text-zinc-300 tabular-nums">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        omegaPaused ? 'bg-amber-400' : 'bg-emerald-400 animate-ping'
                      }`}
                    />
                    <span className="text-zinc-400 font-semibold">INGRESS:</span>
                    <span className="text-emerald-400 font-bold">
                      {omegaDirectConnected ? '14.8K EVENTS/SEC' : '12.4K EVENTS/SEC'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setArchiveMode('geopolitics')}
                    className="px-3.5 py-2 rounded-lg bg-zinc-900/90 border border-zinc-700/70 hover:border-zinc-600 hover:bg-zinc-800 text-zinc-300 hover:text-white font-label-md transition-all flex items-center gap-2 shadow-sm whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[17px] text-zinc-400">
                      history
                    </span>
                    <span>View Older</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setArchiveMode('defense')}
                    className="px-3.5 py-2 rounded-lg bg-zinc-900/90 border border-zinc-700/80 hover:border-cyan-400/60 hover:bg-zinc-800 text-zinc-200 hover:text-white font-label-md transition-all flex items-center gap-2 shadow-sm hover:shadow-[0_0_12px_rgba(34,211,238,0.2)] group whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[17px] text-cyan-400 group-hover:scale-110 transition-transform">
                      inventory_2
                    </span>
                    <span>Access Telemetry Archive</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOmegaDirectConnected((prev) => {
                        const next = !prev;
                        showToast(
                          next
                            ? 'Direct OMEGA-7 telemetry stream attached'
                            : 'OMEGA-7 direct stream detached'
                        );
                        return next;
                      });
                    }}
                    className={`px-4 py-2.5 rounded-lg font-label-md transition-colors flex items-center gap-2 shadow-md whitespace-nowrap shrink-0 ${
                      omegaDirectConnected
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30'
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">radar</span>
                    <span>
                      {omegaDirectConnected ? 'Direct Stream Active' : 'Connect Direct Stream'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Vector Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="p-1 rounded-full bg-zinc-900 border border-zinc-800 flex flex-wrap items-center gap-1">
                  {OMEGA_CATEGORIES.map((cat) => {
                    const active = omegaCategory === cat;
                    const label = cat === 'All Vectors' ? 'All Vectors (42)' : cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setOmegaCategory(cat)}
                        className={`px-3.5 py-1.5 rounded-full font-label-sm transition-all whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-zinc-800 text-white font-semibold shadow-sm'
                            : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2 text-zinc-400 font-mono text-[11px] tabular-nums">
                  <span className="material-symbols-outlined text-cyan-400 text-[15px]">
                    sensors
                  </span>
                  <span>Telemetry Mesh:</span>
                  <span className="text-zinc-200 font-semibold">144 Tactical Nodes Active</span>
                </div>
              </div>

              {/* OMEGA-7 Vector Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleOmegaVectors.map((vector) => (
                  <div
                    key={vector.id}
                    className={`flex flex-col justify-between p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-md hover:shadow-2xl ${vector.hoverBorderClass} transition-all duration-300 relative group overflow-hidden`}
                  >
                    <div className="flex flex-col gap-4">
                      <div
                        onClick={() => setSelectedVector(vector)}
                        className="w-full h-44 rounded-xl overflow-hidden relative border border-zinc-800 shadow-sm cursor-pointer"
                      >
                        <ResilientImage
                          src={vector.imageUrl}
                          alt={vector.imageAlt}
                          fallbackIcon={vector.nodeIcon}
                          fallbackLabel={vector.imageCaption}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f]/90 via-[#090a0f]/30 to-transparent flex items-end p-3">
                          <span className="text-white font-label-sm uppercase tracking-wider flex items-center gap-1.5">
                            <span
                              className={`w-2 h-2 rounded-full ${vector.imageDotClass} animate-pulse`}
                            />
                            {vector.imageCaption}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-bold tracking-wider ${vector.badgeClass}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${vector.dotClass} animate-pulse`}
                          />
                          {vector.badgeLabel}
                        </span>
                        <span className="text-zinc-500 font-mono text-[11px] flex items-center gap-1 shrink-0">
                          <span
                            className={`material-symbols-outlined text-[13px] ${vector.nodeColorClass}`}
                          >
                            {vector.nodeIcon}
                          </span>
                          {vector.nodeLabel}
                        </span>
                      </div>

                      <div>
                        <span
                          className={`text-[11px] font-mono tracking-wider uppercase font-semibold ${vector.kickerColorClass}`}
                        >
                          {vector.kicker}
                        </span>
                        <h3
                          onClick={() => setSelectedVector(vector)}
                          className={`font-headline-sm text-white font-bold tracking-tight mt-1 cursor-pointer ${vector.hoverTitleClass} transition-colors`}
                        >
                          {vector.title}
                        </h3>
                        <p className="font-body-sm text-zinc-300 mt-2 leading-relaxed text-[13px]">
                          {vector.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 backdrop-blur-sm tabular-nums">
                        {vector.metrics.map((metric) => (
                          <div key={metric.label} className="flex flex-col gap-0.5">
                            <span className="text-[10px] font-mono text-zinc-500 uppercase">
                              {metric.label}
                            </span>
                            <span className={`text-[12px] font-mono font-bold ${metric.toneClass}`}>
                              {metric.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 mt-3 border-t border-zinc-800 flex items-center justify-between text-zinc-400 font-mono text-[11px] gap-2">
                      <span className="flex items-center gap-1 text-zinc-400 truncate">
                        <span
                          className={`material-symbols-outlined text-[13px] ${vector.nodeColorClass}`}
                        >
                          {vector.footerIcon}
                        </span>
                        <span className="truncate">{vector.footerLabel}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedVector(vector)}
                        className={`hover:underline flex items-center gap-0.5 font-semibold shrink-0 ${vector.actionColorClass}`}
                      >
                        <span>{vector.actionLabel}</span>
                        <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* OMEGA-7 Telemetry Bus Bar */}
              <div className="p-4 rounded-xl bg-zinc-950/90 border border-zinc-800 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1 shrink min-w-0 font-mono text-[11px]">
                  <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        omegaPaused ? 'bg-amber-400' : 'bg-cyan-400 animate-pulse'
                      }`}
                    />
                    TELEMETRY BUS
                  </span>
                  <div className="flex items-center gap-4 text-zinc-300 shrink-0 tabular-nums">
                    {omegaEvents.map((ev, index) => (
                      <div key={ev.id} className="flex items-center gap-4">
                        {index > 0 && <span className="text-zinc-700">•</span>}
                        <span className="flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${ev.dotClass}`} />
                          <span className="text-zinc-500">{ev.timestamp}</span>
                          <span className={`font-semibold ${ev.codeColorClass}`}>{ev.code}</span>
                          <span>{ev.message}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 self-end lg:self-auto font-label-sm">
                  <button
                    type="button"
                    onClick={() => setOmegaPaused((prev) => !prev)}
                    className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[14px] text-zinc-400">
                      {omegaPaused ? 'play_arrow' : 'pause'}
                    </span>
                    <span>{omegaPaused ? 'Resume Stream' : 'Pause Stream'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportOmegaDossier}
                    className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-semibold transition-colors flex items-center gap-1.5 border border-zinc-700/60 shadow-sm whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[14px] text-cyan-400">
                      file_download
                    </span>
                    <span>Export Telemetry Dossier</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Worldwide Terrestrial & Orbital Defense Telemetry Matrix (ASTRA-9) */}
          <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-14 pb-24 border-t border-zinc-800/80">
            <div className="p-6 md:p-8 rounded-2xl bg-[#0d0f15]/95 border border-zinc-800/80 shadow-2xl flex flex-col gap-8 relative overflow-hidden backdrop-blur-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-zinc-800/80 pb-6">
                <div className="flex flex-col gap-2.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/40 text-cyan-400 font-mono text-[11px] font-bold tracking-wider uppercase shrink-0">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
                      <span>TERRESTRIAL &amp; ORBITAL DEFENSE TELEMETRY // REAL-TIME EVENT STREAM</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-zinc-800 border border-zinc-700/60 text-zinc-400 font-mono text-[10px] tracking-wider uppercase font-semibold">
                      MONITORING STATION: ASTRA-9 // DEFENSE GRID
                    </span>
                  </div>
                  <h2 className="font-headline-lg text-white font-bold tracking-tight leading-snug">
                    Worldwide Terrestrial &amp; Orbital Defense Telemetry Matrix
                    <span className="text-cyan-400">.</span>
                  </h2>
                  <p className="font-body-md text-zinc-300 leading-relaxed">
                    Real-time distributed sensory and SIGINT telemetry capturing hypersonic
                    aerospace, topological quantum processors, fusion plasma containment, and
                    deep-space optical links.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-center">
                  <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 font-mono text-[11px] text-zinc-300 tabular-nums">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        astraPaused ? 'bg-amber-400' : 'bg-emerald-400 animate-ping'
                      }`}
                    />
                    <span className="text-zinc-400 font-semibold">INGRESS:</span>
                    <span className="text-emerald-400 font-bold">
                      {astraDirectConnected ? '21.6K EVENTS/SEC' : '18.2K EVENTS/SEC'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setArchiveMode('defense')}
                    className="px-3.5 py-2 rounded-lg bg-zinc-900/90 border border-zinc-700/70 hover:border-zinc-600 hover:bg-zinc-800 text-zinc-300 hover:text-white font-label-md transition-all flex items-center gap-2 shadow-sm whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[17px] text-zinc-400">
                      history
                    </span>
                    <span>View Older</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setArchiveMode('defense')}
                    className="px-3.5 py-2 rounded-lg bg-zinc-900/90 border border-zinc-700/80 hover:border-cyan-400/60 hover:bg-zinc-800 text-zinc-200 hover:text-white font-label-md transition-all flex items-center gap-2 shadow-sm hover:shadow-[0_0_12px_rgba(34,211,238,0.2)] group whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[17px] text-cyan-400 group-hover:scale-110 transition-transform">
                      inventory_2
                    </span>
                    <span>Access Telemetry Archive</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAstraDirectConnected((prev) => {
                        const next = !prev;
                        showToast(
                          next
                            ? 'Direct ASTRA-9 defense stream attached'
                            : 'ASTRA-9 defense stream detached'
                        );
                        return next;
                      });
                    }}
                    className={`px-4 py-2.5 rounded-lg font-label-md transition-colors flex items-center gap-2 shadow-md whitespace-nowrap shrink-0 ${
                      astraDirectConnected
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30'
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">radar</span>
                    <span>
                      {astraDirectConnected ? 'Defense Stream Active' : 'Connect Defense Stream'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Defense Category Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="p-1 rounded-full bg-zinc-900 border border-zinc-800 flex flex-wrap items-center gap-1">
                  {ASTRA_CATEGORIES.map((cat) => {
                    const active = astraCategory === cat;
                    const label = cat === 'All Vectors' ? 'All Vectors (38)' : cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setAstraCategory(cat)}
                        className={`px-3.5 py-1.5 rounded-full font-label-sm transition-all whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-zinc-800 text-white font-semibold shadow-sm'
                            : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2 text-zinc-400 font-mono text-[11px] tabular-nums">
                  <span className="material-symbols-outlined text-cyan-400 text-[15px]">
                    sensors
                  </span>
                  <span>Tactical Mesh:</span>
                  <span className="text-zinc-200 font-semibold">168 Defense Nodes Active</span>
                </div>
              </div>

              {/* Defense Telemetry Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleAstraVectors.map((vector) => (
                  <div
                    key={vector.id}
                    className={`flex flex-col justify-between p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-md hover:shadow-2xl ${vector.hoverBorderClass} transition-all duration-300 relative group overflow-hidden`}
                  >
                    {vector.ambientBackdrop && (
                      <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        <ResilientImage
                          src={vector.imageUrl}
                          alt=""
                          className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f15] via-[#090a0f]/90 to-[#090a0f]/60" />
                      </div>
                    )}

                    <div className="flex flex-col gap-4 relative z-10">
                      <div
                        onClick={() => setSelectedVector(vector)}
                        className="w-full h-44 rounded-xl overflow-hidden relative border border-zinc-800 shadow-sm cursor-pointer"
                      >
                        <ResilientImage
                          src={vector.imageUrl}
                          alt={vector.imageAlt}
                          fallbackIcon={vector.nodeIcon}
                          fallbackLabel={vector.imageCaption}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f]/90 via-[#090a0f]/30 to-transparent flex items-end p-3">
                          <span className="text-white font-label-sm uppercase tracking-wider flex items-center gap-1.5">
                            <span
                              className={`w-2 h-2 rounded-full ${vector.imageDotClass} animate-pulse`}
                            />
                            {vector.imageCaption}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-bold tracking-wider ${vector.badgeClass}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${vector.dotClass} animate-pulse`}
                          />
                          {vector.badgeLabel}
                        </span>
                        <span className="text-zinc-500 font-mono text-[11px] flex items-center gap-1 shrink-0">
                          <span
                            className={`material-symbols-outlined text-[13px] ${vector.nodeColorClass}`}
                          >
                            {vector.nodeIcon}
                          </span>
                          {vector.nodeLabel}
                        </span>
                      </div>

                      <div>
                        <span
                          className={`text-[11px] font-mono tracking-wider uppercase font-semibold ${vector.kickerColorClass}`}
                        >
                          {vector.kicker}
                        </span>
                        <h3
                          onClick={() => setSelectedVector(vector)}
                          className={`font-headline-sm text-white font-bold tracking-tight mt-1 cursor-pointer ${vector.hoverTitleClass} transition-colors`}
                        >
                          {vector.title}
                        </h3>
                        <p className="font-body-sm text-zinc-300 mt-2 leading-relaxed text-[13px]">
                          {vector.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 backdrop-blur-sm tabular-nums">
                        {vector.metrics.map((metric) => (
                          <div key={metric.label} className="flex flex-col gap-0.5">
                            <span className="text-[10px] font-mono text-zinc-500 uppercase">
                              {metric.label}
                            </span>
                            <span className={`text-[12px] font-mono font-bold ${metric.toneClass}`}>
                              {metric.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 mt-3 border-t border-zinc-800 flex items-center justify-between text-zinc-400 font-mono text-[11px] relative z-10 gap-2">
                      <span className="flex items-center gap-1 text-zinc-400 truncate">
                        <span
                          className={`material-symbols-outlined text-[13px] ${vector.nodeColorClass}`}
                        >
                          {vector.footerIcon}
                        </span>
                        <span className="truncate">{vector.footerLabel}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedVector(vector)}
                        className={`hover:underline flex items-center gap-0.5 font-semibold shrink-0 ${vector.actionColorClass}`}
                      >
                        <span>{vector.actionLabel}</span>
                        <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* ASTRA-9 Telemetry Bus Bar */}
              <div className="p-4 rounded-xl bg-zinc-950/90 border border-zinc-800 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1 shrink min-w-0 font-mono text-[11px]">
                  <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        astraPaused ? 'bg-amber-400' : 'bg-cyan-400 animate-pulse'
                      }`}
                    />
                    TELEMETRY BUS
                  </span>
                  <div className="flex items-center gap-4 text-zinc-300 shrink-0 tabular-nums">
                    {astraEvents.map((ev, index) => (
                      <div key={ev.id} className="flex items-center gap-4">
                        {index > 0 && <span className="text-zinc-700">•</span>}
                        <span className="flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${ev.dotClass}`} />
                          <span className="text-zinc-500">{ev.code}</span>
                          <span>{ev.message}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 self-end lg:self-auto font-label-sm">
                  <button
                    type="button"
                    onClick={() => setAstraPaused((prev) => !prev)}
                    className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[14px] text-zinc-400">
                      {astraPaused ? 'play_arrow' : 'pause'}
                    </span>
                    <span>{astraPaused ? 'Resume Stream' : 'Pause Stream'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportAstraDossier}
                    className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-semibold transition-colors flex items-center gap-1.5 border border-zinc-700/60 shadow-sm whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[14px] text-cyan-400">
                      file_download
                    </span>
                    <span>Export Telemetry Dossier</span>
                  </button>
                </div>
              </div>

              {/* Historical Defense Archive Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-zinc-800 border border-zinc-700/60 flex items-center justify-center text-cyan-400 shrink-0 shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">shield_with_heart</span>
                  </div>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-headline-sm text-[14px] text-white font-bold">
                      Historical Defense, Deep Tech &amp; Space Systems Archive
                    </span>
                    <span className="text-[12px] text-zinc-400 hidden md:inline">
                      — Access multi-year intelligence manifests, classified propulsion trials &amp;
                      telemetry.
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setArchiveMode('defense')}
                    className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 font-label-sm text-[12px] font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[14px] text-cyan-400">
                      history
                    </span>
                    <span>View Older</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setArchiveMode('defense')}
                    className="px-3.5 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-label-sm text-[12px] font-semibold shadow-sm hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <span className="material-symbols-outlined text-[14px]">security</span>
                    <span>Full Archive</span>
                    <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#07080c] border-t border-zinc-800/80 py-space-2xl mt-space-3xl">
        <div className="w-full px-4 sm:px-8 xl:px-margin-desktop max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-space-lg text-zinc-400">
          <div className="flex flex-col gap-space-xs text-center md:text-left">
            <span className="font-headline-sm text-white font-bold tracking-tight">
              PLATFORMS<span className="text-blue-500">.</span>
            </span>
            <span className="font-body-sm text-zinc-500">
              Curated multi-channel commerce and social connectivity matrix.
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-space-lg font-label-sm">
            {PLATFORMS.map((platform) => (
              <button
                key={platform.id}
                type="button"
                onClick={() => setSelectedPlatform(platform)}
                className="text-zinc-400 hover:text-white transition-colors"
              >
                {platform.name === 'WhatsApp Biz' ? 'WhatsApp Business' : platform.name}
              </button>
            ))}
          </div>
          <span className="font-label-sm text-zinc-500">
            © 2025 Digital Ecosystem Suite. All rights reserved.
          </span>
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-zinc-900/95 border border-cyan-400/40 text-zinc-100 font-mono text-xs shadow-2xl backdrop-blur-md flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Interactive Modals */}
      <PlatformAuthModal
        platform={selectedPlatform}
        isConnected={selectedPlatform ? connectedPlatformIds.includes(selectedPlatform.id) : false}
        isBookmarked={
          selectedPlatform ? bookmarkedPlatformIds.includes(selectedPlatform.id) : false
        }
        onToggleConnect={toggleConnectPlatform}
        onToggleBookmark={toggleBookmarkPlatform}
        onClose={() => setSelectedPlatform(null)}
      />

      <BriefDetailModal
        brief={selectedBrief}
        isBookmarked={selectedBrief ? bookmarkedBriefIds.includes(selectedBrief.id) : false}
        onToggleBookmark={toggleBookmarkBrief}
        onClose={() => setSelectedBrief(null)}
      />

      <VectorDetailModal
        vector={selectedVector}
        onExportVector={handleExportVector}
        onClose={() => setSelectedVector(null)}
      />

      <ArchiveModal
        open={Boolean(archiveMode)}
        mode={archiveMode}
        briefs={GEOPOLITICAL_BRIEFS}
        vectors={[...OMEGA_VECTORS, ...ASTRA_VECTORS]}
        onSelectBrief={(brief) => setSelectedBrief(brief)}
        onSelectVector={(vector) => setSelectedVector(vector)}
        onClose={() => setArchiveMode(null)}
      />

      <BookmarksModal
        open={bookmarksOpen}
        bookmarkedPlatformIds={bookmarkedPlatformIds}
        bookmarkedBriefIds={bookmarkedBriefIds}
        platforms={PLATFORMS}
        briefs={GEOPOLITICAL_BRIEFS}
        onOpenPlatform={(platform) => setSelectedPlatform(platform)}
        onOpenBrief={(brief) => setSelectedBrief(brief)}
        onTogglePlatformBookmark={toggleBookmarkPlatform}
        onToggleBriefBookmark={toggleBookmarkBrief}
        onClose={() => setBookmarksOpen(false)}
      />

      <ProfileSessionModal
        open={profileOpen}
        platforms={PLATFORMS}
        connectedIds={connectedPlatformIds}
        onToggleConnect={toggleConnectPlatform}
        onClose={() => setProfileOpen(false)}
      />

      <CommandPaletteModal
        open={commandOpen}
        platforms={PLATFORMS}
        briefs={GEOPOLITICAL_BRIEFS}
        vectors={[...OMEGA_VECTORS, ...ASTRA_VECTORS]}
        onSelectPlatform={(platform) => setSelectedPlatform(platform)}
        onSelectBrief={(brief) => setSelectedBrief(brief)}
        onSelectVector={(vector) => setSelectedVector(vector)}
        onClose={() => setCommandOpen(false)}
      />
    </div>
  );
}
