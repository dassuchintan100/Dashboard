import { useEffect, useState } from 'react';
import {
  GeopoliticalBrief,
  PlatformItem,
  TelemetryVector,
} from '../data/ecosystemData';
import { ResilientImage } from './ResilientImage';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-2xl',
  children,
}: ModalShellProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`w-full ${maxWidthClass} max-h-[88vh] flex flex-col rounded-2xl bg-[#0d0f15] border border-zinc-800 shadow-2xl overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-800/80 bg-zinc-950/60">
          <div className="min-w-0">
            <h3 className="font-headline-sm text-white font-bold truncate">{title}</h3>
            {subtitle && (
              <p className="font-mono text-[11px] text-zinc-400 truncate mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

interface PlatformAuthModalProps {
  platform: PlatformItem | null;
  isConnected: boolean;
  isBookmarked: boolean;
  onToggleConnect: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onClose: () => void;
}

export function PlatformAuthModal({
  platform,
  isConnected,
  isBookmarked,
  onToggleConnect,
  onToggleBookmark,
  onClose,
}: PlatformAuthModalProps) {
  const [copied, setCopied] = useState(false);

  if (!platform) return null;

  const sessionToken = `mx09_${platform.id.replace('-', '_')}_sso_fido2_99a4f7c2`;

  const handleCopyToken = async () => {
    try {
      await navigator.clipboard.writeText(sessionToken);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ModalShell
      open={Boolean(platform)}
      onClose={onClose}
      title={`${platform.name} — Identity & Ingress Console`}
      subtitle={`${platform.domain} · ${platform.authProtocol}`}
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between p-4 rounded-xl bg-zinc-900/90 border border-zinc-800">
          <div className="flex items-center gap-3.5">
            <div
              className="w-12 h-12 rounded-xl bg-zinc-950 border flex items-center justify-center shrink-0"
              style={{ borderColor: `${platform.accentHex}55`, color: platform.accentHex }}
            >
              <span className="material-symbols-outlined text-[24px]">{platform.icon}</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-headline-sm text-white font-bold">{platform.name}</span>
                <span
                  className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-zinc-950 border"
                  style={{ borderColor: `${platform.accentHex}55`, color: platform.accentTextHex }}
                >
                  {isConnected ? 'SESSION ACTIVE' : 'DISCONNECTED'}
                </span>
              </div>
              <p className="font-body-sm text-zinc-400 mt-1">{platform.description}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleBookmark(platform.id)}
            className={`px-3 py-2 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors shrink-0 ${
              isBookmarked
                ? 'bg-blue-500/15 border-blue-400/50 text-blue-300'
                : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">
              {isBookmarked ? 'bookmark_added' : 'bookmark_add'}
            </span>
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-zinc-950/90 border border-zinc-800">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Primary Ingress Endpoint
            </span>
            <p className="font-mono text-xs text-zinc-200 mt-1 break-all">{platform.endpoint}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-zinc-950/90 border border-zinc-800">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Telemetry Channel
            </span>
            <p className="font-mono text-xs text-zinc-200 mt-1 tabular-nums">
              {platform.metricLeft} · {platform.metricRight} · {platform.footerLeft}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-950/90 border border-zinc-800 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
              Authorized OAuth / Handshake Scopes
            </span>
            <span className="font-mono text-[10px] text-emerald-400">FIDO2 VERIFIED</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {platform.scopes.map((scope) => (
              <span
                key={scope}
                className="font-mono text-[11px] px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
              >
                {scope}
              </span>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-zinc-900/70 border border-zinc-800 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="font-mono text-[10px] text-zinc-500 uppercase block">
              SSO Session Reference
            </span>
            <code className="font-mono text-xs text-cyan-400 truncate block mt-0.5">
              {isConnected ? sessionToken : 'Connect session to mint ephemeral SSO reference'}
            </code>
          </div>
          {isConnected && (
            <button
              type="button"
              onClick={handleCopyToken}
              className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-zinc-200 transition-colors shrink-0"
            >
              {copied ? 'Copied' : 'Copy Ref'}
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-800">
          <button
            type="button"
            onClick={() => onToggleConnect(platform.id)}
            className={`px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-2 ${
              isConnected
                ? 'bg-zinc-900 border border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/25'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">
              {isConnected ? 'link_off' : 'verified_user'}
            </span>
            <span>{isConnected ? 'Disconnect Session' : 'Authenticate & Connect'}</span>
          </button>

          <a
            href={platform.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-xs font-semibold text-white transition-colors flex items-center gap-1.5"
          >
            <span>Open {platform.domain}</span>
            <span className="material-symbols-outlined text-[15px]">north_east</span>
          </a>
        </div>
      </div>
    </ModalShell>
  );
}

interface BriefDetailModalProps {
  brief: GeopoliticalBrief | null;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onClose: () => void;
}

export function BriefDetailModal({
  brief,
  isBookmarked,
  onToggleBookmark,
  onClose,
}: BriefDetailModalProps) {
  if (!brief) return null;

  return (
    <ModalShell
      open={Boolean(brief)}
      onClose={onClose}
      title={brief.title}
      subtitle={`${brief.categoryKicker} · ${brief.source} · ${brief.timestamp}`}
      maxWidthClass="max-w-3xl"
    >
      <div className="flex flex-col gap-5">
        <div className="w-full h-56 rounded-xl overflow-hidden relative border border-zinc-800">
          <ResilientImage
            src={brief.imageUrl}
            alt={brief.imageAlt}
            fallbackIcon="public"
            fallbackLabel={brief.imageCaption}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f]/90 via-transparent to-transparent flex items-end justify-between p-4">
            <span className="text-white font-mono text-xs uppercase tracking-wider">
              {brief.imageCaption}
            </span>
            <span className="font-mono text-xs text-zinc-300">{brief.region}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <span className={`px-2 py-0.5 rounded font-bold ${brief.wireTagClass}`}>
              {brief.wireTag}
            </span>
            <span>·</span>
            <span>{brief.readTime}</span>
            <span>·</span>
            <span>{brief.source}</span>
          </div>
          <button
            type="button"
            onClick={() => onToggleBookmark(brief.id)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${
              isBookmarked
                ? 'bg-blue-500/15 border-blue-400/50 text-blue-300'
                : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">
              {isBookmarked ? 'bookmark_added' : 'bookmark_add'}
            </span>
            <span>{isBookmarked ? 'Saved Dispatch' : 'Save Dispatch'}</span>
          </button>
        </div>

        <p className="font-body-md text-zinc-200 leading-relaxed">{brief.summary}</p>

        <div className="flex flex-col gap-3 text-zinc-300 font-body-md leading-relaxed">
          {brief.fullBrief.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-zinc-950/90 border border-zinc-800">
          <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2.5">
            Strategic Operational Takeaways
          </h4>
          <ul className="flex flex-col gap-2">
            {brief.keyTakeaways.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                <span className="material-symbols-outlined text-[16px] text-cyan-400 mt-0.5 shrink-0">
                  arrow_right
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ModalShell>
  );
}

interface VectorDetailModalProps {
  vector: TelemetryVector | null;
  onExportVector: (vector: TelemetryVector) => void;
  onClose: () => void;
}

export function VectorDetailModal({
  vector,
  onExportVector,
  onClose,
}: VectorDetailModalProps) {
  if (!vector) return null;

  return (
    <ModalShell
      open={Boolean(vector)}
      onClose={onClose}
      title={vector.title}
      subtitle={`${vector.kicker} · ${vector.footerLabel}`}
      maxWidthClass="max-w-2xl"
    >
      <div className="flex flex-col gap-5">
        <div className="w-full h-48 rounded-xl overflow-hidden relative border border-zinc-800">
          <ResilientImage
            src={vector.imageUrl}
            alt={vector.imageAlt}
            fallbackIcon={vector.nodeIcon}
            fallbackLabel={vector.imageCaption}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f]/90 via-transparent to-transparent flex items-end justify-between p-4">
            <span className="font-mono text-xs text-white uppercase tracking-wider">
              {vector.imageCaption}
            </span>
            <span className="font-mono text-xs text-zinc-300">{vector.nodeLabel}</span>
          </div>
        </div>

        <p className="font-body-md text-zinc-300 leading-relaxed">{vector.description}</p>

        <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-zinc-950/90 border border-zinc-800">
          {vector.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1">
              <span className="font-mono text-[10px] uppercase text-zinc-500">
                {metric.label}
              </span>
              <span className={`font-mono text-sm font-bold tabular-nums ${metric.toneClass}`}>
                {metric.value}
              </span>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-zinc-950/90 border border-zinc-800 font-mono text-xs text-zinc-300 flex flex-col gap-1.5">
          <span className="text-[10px] uppercase text-zinc-500 mb-1">
            Recent Station Verification Packets
          </span>
          <div className="flex justify-between">
            <span className="text-zinc-400">QUORUM_CHECK</span>
            <span className="text-emerald-400">PASSED (CRC32 OK)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-400">ROUTING_CATEGORY</span>
            <span className="text-cyan-400">{vector.category}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-400">STATION_BUS</span>
            <span className="text-zinc-200">{vector.footerLabel}</span>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2 border-t border-zinc-800">
          <button
            type="button"
            onClick={() => onExportVector(vector)}
            className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-[15px] text-cyan-400">
              file_download
            </span>
            <span>Export Vector JSON</span>
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

interface ArchiveModalProps {
  open: boolean;
  mode: 'geopolitics' | 'defense' | null;
  briefs: GeopoliticalBrief[];
  vectors: TelemetryVector[];
  onSelectBrief: (brief: GeopoliticalBrief) => void;
  onSelectVector: (vector: TelemetryVector) => void;
  onClose: () => void;
}

export function ArchiveModal({
  open,
  mode,
  briefs,
  vectors,
  onSelectBrief,
  onSelectVector,
  onClose,
}: ArchiveModalProps) {
  const [query, setQuery] = useState('');

  if (!open || !mode) return null;

  const q = query.trim().toLowerCase();
  const filteredBriefs = briefs.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.region.toLowerCase().includes(q) ||
      b.source.toLowerCase().includes(q)
  );
  const filteredVectors = vectors.filter(
    (v) =>
      v.title.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q) ||
      v.footerLabel.toLowerCase().includes(q)
  );

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={
        mode === 'geopolitics'
          ? 'Executive Archive & Historical Dispatches'
          : 'Defense & Telemetry Manifest Archive'
      }
      subtitle="Search historical briefings, regional accords, and archived sensor logs"
      maxWidthClass="max-w-3xl"
    >
      <div className="flex flex-col gap-4">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-2.5 text-zinc-400 text-[18px]">
            search
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter archive entries..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-col gap-2.5">
          {mode === 'geopolitics'
            ? filteredBriefs.map((brief) => (
                <button
                  key={brief.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectBrief(brief);
                  }}
                  className="text-left p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-blue-400/50 transition-colors flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400 mb-1">
                      <span className={`px-1.5 py-0.5 rounded font-bold ${brief.wireTagClass}`}>
                        {brief.wireTag}
                      </span>
                      <span>{brief.region}</span>
                      <span>·</span>
                      <span>{brief.timestamp}</span>
                    </div>
                    <h4 className="font-headline-sm text-base text-white font-semibold">
                      {brief.title}
                    </h4>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{brief.summary}</p>
                  </div>
                  <span className="material-symbols-outlined text-zinc-500 text-[18px] shrink-0 mt-1">
                    arrow_forward
                  </span>
                </button>
              ))
            : filteredVectors.map((vector) => (
                <button
                  key={vector.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectVector(vector);
                  }}
                  className="text-left p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-cyan-400/50 transition-colors flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400 mb-1">
                      <span className="text-cyan-400 font-semibold">{vector.category}</span>
                      <span>·</span>
                      <span>{vector.nodeLabel}</span>
                    </div>
                    <h4 className="font-headline-sm text-base text-white font-semibold">
                      {vector.title}
                    </h4>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{vector.description}</p>
                  </div>
                  <span className="material-symbols-outlined text-zinc-500 text-[18px] shrink-0 mt-1">
                    arrow_forward
                  </span>
                </button>
              ))}
        </div>
      </div>
    </ModalShell>
  );
}

interface BookmarksModalProps {
  open: boolean;
  bookmarkedPlatformIds: string[];
  bookmarkedBriefIds: string[];
  platforms: PlatformItem[];
  briefs: GeopoliticalBrief[];
  onOpenPlatform: (platform: PlatformItem) => void;
  onOpenBrief: (brief: GeopoliticalBrief) => void;
  onTogglePlatformBookmark: (id: string) => void;
  onToggleBriefBookmark: (id: string) => void;
  onClose: () => void;
}

export function BookmarksModal({
  open,
  bookmarkedPlatformIds,
  bookmarkedBriefIds,
  platforms,
  briefs,
  onOpenPlatform,
  onOpenBrief,
  onTogglePlatformBookmark,
  onToggleBriefBookmark,
  onClose,
}: BookmarksModalProps) {
  const savedPlatforms = platforms.filter((p) => bookmarkedPlatformIds.includes(p.id));
  const savedBriefs = briefs.filter((b) => bookmarkedBriefIds.includes(b.id));

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Saved Bookmarks"
      subtitle={`${savedPlatforms.length} platforms · ${savedBriefs.length} dispatches saved`}
    >
      {savedPlatforms.length === 0 && savedBriefs.length === 0 ? (
        <div className="py-10 text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-zinc-600 text-[36px]">bookmarks</span>
          <p className="text-sm text-zinc-400">
            No saved bookmarks yet. Bookmark any platform console or intelligence wire to pin it here.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {savedPlatforms.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Pinned Platforms
              </span>
              {savedPlatforms.map((p) => (
                <div
                  key={p.id}
                  className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenPlatform(p);
                    }}
                    className="flex items-center gap-3 text-left min-w-0 flex-1"
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ color: p.accentHex }}
                    >
                      {p.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{p.name}</div>
                      <div className="font-mono text-[11px] text-zinc-400 truncate">{p.domain}</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onTogglePlatformBookmark(p.id)}
                    className="text-xs font-mono text-zinc-400 hover:text-red-400 px-2 py-1"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          {savedBriefs.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Saved Intelligence Dispatches
              </span>
              {savedBriefs.map((b) => (
                <div
                  key={b.id}
                  className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenBrief(b);
                    }}
                    className="text-left min-w-0 flex-1"
                  >
                    <div className="text-sm font-semibold text-white truncate">{b.title}</div>
                    <div className="font-mono text-[11px] text-zinc-400 truncate">
                      {b.source} · {b.timestamp}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBriefBookmark(b.id)}
                    className="text-xs font-mono text-zinc-400 hover:text-red-400 px-2 py-1"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </ModalShell>
  );
}

interface ProfileSessionModalProps {
  open: boolean;
  platforms: PlatformItem[];
  connectedIds: string[];
  onToggleConnect: (id: string) => void;
  onClose: () => void;
}

export function ProfileSessionModal({
  open,
  platforms,
  connectedIds,
  onToggleConnect,
  onClose,
}: ProfileSessionModalProps) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Global SSO Operator Profile"
      subtitle="Node: us-east-matrix-09 · Auth Engine SSO v4.2 · FIDO2 Active"
    >
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800">
            <span className="font-mono text-[10px] uppercase text-zinc-500">SSO Node</span>
            <p className="font-mono text-sm font-bold text-white mt-1">us-east-matrix-09</p>
          </div>
          <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800">
            <span className="font-mono text-[10px] uppercase text-zinc-500">Connected Channels</span>
            <p className="font-mono text-sm font-bold text-emerald-400 mt-1 tabular-nums">
              {connectedIds.length} / {platforms.length} Active
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800">
            <span className="font-mono text-[10px] uppercase text-zinc-500">Passkey Hardware</span>
            <p className="font-mono text-sm font-bold text-blue-400 mt-1">FIDO2 Verified</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            Persistent Channel Sessions
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {platforms.map((platform) => {
              const active = connectedIds.includes(platform.id);
              return (
                <div
                  key={platform.id}
                  className="p-3 rounded-xl bg-zinc-950/90 border border-zinc-800 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{ color: platform.accentHex }}
                    >
                      {platform.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">
                        {platform.name}
                      </div>
                      <div className="font-mono text-[10px] text-zinc-500 truncate">
                        {platform.authProtocol}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleConnect(platform.id)}
                    className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-semibold transition-colors shrink-0 ${
                      active
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25'
                        : 'bg-zinc-800 text-zinc-400 border border-zinc-700 hover:text-white'
                    }`}
                  >
                    {active ? 'CONNECTED' : 'CONNECT'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

interface CommandPaletteModalProps {
  open: boolean;
  platforms: PlatformItem[];
  briefs: GeopoliticalBrief[];
  vectors: TelemetryVector[];
  onSelectPlatform: (platform: PlatformItem) => void;
  onSelectBrief: (brief: GeopoliticalBrief) => void;
  onSelectVector: (vector: TelemetryVector) => void;
  onClose: () => void;
}

export function CommandPaletteModal({
  open,
  platforms,
  briefs,
  vectors,
  onSelectPlatform,
  onSelectBrief,
  onSelectVector,
  onClose,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedPlatforms = platforms.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.domain.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
  const matchedBriefs = briefs
    .filter((b) => b.title.toLowerCase().includes(q) || b.region.toLowerCase().includes(q))
    .slice(0, 4);
  const matchedVectors = vectors
    .filter((v) => v.title.toLowerCase().includes(q) || v.category.toLowerCase().includes(q))
    .slice(0, 4);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Matrix Command Palette"
      subtitle="Jump directly to any platform console, geopolitical wire, or telemetry vector"
      maxWidthClass="max-w-2xl"
    >
      <div className="flex flex-col gap-4">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3.5 top-2.5 text-cyan-400 text-[18px]">
            search
          </span>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a platform, dispatch, or telemetry node..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex flex-col gap-4 max-h-[55vh] overflow-y-auto pr-1">
          {matchedPlatforms.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Platforms
              </span>
              {matchedPlatforms.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectPlatform(p);
                  }}
                  className="p-2.5 rounded-lg bg-zinc-900/70 hover:bg-zinc-800 border border-zinc-800 flex items-center justify-between text-left transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{ color: p.accentHex }}
                    >
                      {p.icon}
                    </span>
                    <span className="text-sm font-medium text-white">{p.name}</span>
                    <span className="font-mono text-[11px] text-zinc-500">{p.domain}</span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400">{p.statusBadge}</span>
                </button>
              ))}
            </div>
          )}

          {matchedBriefs.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Intelligence Briefs
              </span>
              {matchedBriefs.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectBrief(b);
                  }}
                  className="p-2.5 rounded-lg bg-zinc-900/70 hover:bg-zinc-800 border border-zinc-800 flex items-center justify-between text-left transition-colors gap-3"
                >
                  <span className="text-xs font-medium text-zinc-200 truncate">{b.title}</span>
                  <span className="font-mono text-[10px] text-cyan-400 shrink-0">{b.region}</span>
                </button>
              ))}
            </div>
          )}

          {matchedVectors.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Telemetry Vectors
              </span>
              {matchedVectors.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectVector(v);
                  }}
                  className="p-2.5 rounded-lg bg-zinc-900/70 hover:bg-zinc-800 border border-zinc-800 flex items-center justify-between text-left transition-colors gap-3"
                >
                  <span className="text-xs font-medium text-zinc-200 truncate">{v.title}</span>
                  <span className="font-mono text-[10px] text-zinc-400 shrink-0">{v.nodeLabel}</span>
                </button>
              ))}
            </div>
          )}

          {matchedPlatforms.length === 0 &&
            matchedBriefs.length === 0 &&
            matchedVectors.length === 0 && (
              <p className="text-sm text-zinc-500 text-center py-6">
                No matching matrix entries for &ldquo;{query}&rdquo;.
              </p>
            )}
        </div>
      </div>
    </ModalShell>
  );
}
