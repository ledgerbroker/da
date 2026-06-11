'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'
import {
  Eye, MapPin, Calendar, Volume2, VolumeX,
  Play, Pause, SkipBack, SkipForward,
  Diamond, ShieldCheck, Copy, Check
} from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────────────────────

interface DiscordStatus {
  username: string
  status: 'online' | 'idle' | 'dnd' | 'offline'
  lastSeen: string
}

interface DiscordServer {
  name: string
  icon: string | null
  online: number
  members: number
  inviteLink: string
}

interface Socials {
  discord?: string
  github?: string
  steam?: string
  snapchat?: string
  instagram?: string
  telegram?: string
  twitter?: string
  tiktok?: string
  website?: string
}

interface CryptoWallet {
  type: 'usdt' | 'ltc' | 'btc' | 'eth'
  address: string
}

interface MusicTrack {
  title: string
  artist: string
  albumArt: string
  duration: string
}

interface UserProfile {
  username: string
  displayName: string
  bio: string
  avatar: string
  banner: string
  badges: string[]
  location: string
  joinDate: string
  views: number
  socials: Socials
  discordStatus?: DiscordStatus
  discordServer?: DiscordServer
  cryptoWallets?: CryptoWallet[]
  music?: MusicTrack
  spotifyUrl?: string
}

// ─── Demo data ────────────────────────────────────────────────────────────────

const DEMO: UserProfile = {
  username: 'demo',
  displayName: 'Konewka',
  bio: 'have you ever gotten everything you wanted',
  avatar: 'https://i.pravatar.cc/150?u=konewka',
  banner: '/default-banner.png',
  badges: ['premium', 'verified'],
  location: 'PL',
  joinDate: 'over 1 year ago',
  views: 488,
  socials: {
    discord: 'konewka_1',
    steam: 'konewka',
    snapchat: 'konewka',
    instagram: 'konewka',
  },
  discordStatus: {
    username: 'konewka_1',
    status: 'online',
    lastSeen: '42 minutes ago',
  },
  discordServer: {
    name: 'konewka hub',
    icon: null,
    online: 12,
    members: 88,
    inviteLink: 'https://discord.gg/demo',
  },
  cryptoWallets: [
    { type: 'usdt', address: '0x000...' },
    { type: 'ltc', address: 'ltc1q...' },
  ],
  music: {
    title: "Nothing's Gonna Hurt You Baby",
    artist: 'Cigarettes After Sex',
    albumArt: 'https://i.scdn.co/image/ab67616d0000b273b52de1e37c5ca09b37c1e5a9',
    duration: '4:46',
  },
  spotifyUrl: 'https://open.spotify.com',
}

// ─── Status helpers ───────────────────────────────────────────────────────────

const STATUS_COLOR: Record<string, string> = {
  online: '#4ade80',
  idle: '#facc15',
  dnd: '#ef4444',
  offline: '#6b7280',
}

// ─── Crypto icon ──────────────────────────────────────────────────────────────

const CRYPTO_META: Record<string, { bg: string; text: string; symbol: string }> = {
  usdt: { bg: '#26A17B', text: '#fff', symbol: '₮' },
  ltc:  { bg: '#BEBEBE', text: '#345D9D', symbol: 'Ł' },
  btc:  { bg: '#F7931A', text: '#fff', symbol: '₿' },
  eth:  { bg: '#627EEA', text: '#fff', symbol: 'Ξ' },
}

function CryptoIcon({ type }: { type: string }) {
  const m = CRYPTO_META[type]
  if (!m) return null
  return (
    <div
      className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
      style={{ background: m.bg, color: m.text, border: '2px solid rgba(255,255,255,0.08)' }}
    >
      {m.symbol}
    </div>
  )
}

// ─── Glass card ───────────────────────────────────────────────────────────────

function GlassCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-white/[0.07] ${className}`}
      style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(16px)' }}
    >
      {children}
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const params = useParams()
  const username = params.username as string

  const [user, setUser] = useState<UserProfile | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(5)
  const [copiedWallet, setCopiedWallet] = useState<string | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Load profile from localStorage or fall back to demo
  useEffect(() => {
    const raw = localStorage.getItem('profile')
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        if (parsed.username === username) {
          setUser({ ...DEMO, ...parsed })
          return
        }
      } catch {}
    }
    setUser(username === 'demo' || !username ? DEMO : { ...DEMO, username, displayName: username })
  }, [username])

  // Music progress ticker
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => setProgress(p => (p >= 100 ? 0 : p + 0.2)), 100)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [isPlaying])

  const copyWallet = (address: string, type: string) => {
    navigator.clipboard.writeText(address)
    setCopiedWallet(type)
    setTimeout(() => setCopiedWallet(null), 2000)
  }

  const SOCIAL_DEFS = [
    { key: 'discord',   href: (v: string) => `https://discord.com/users/${v}`,     icon: 'discord',   label: 'Discord'   },
    { key: 'steam',     href: (v: string) => `https://steamcommunity.com/id/${v}`, icon: 'steam',     label: 'Steam'     },
    { key: 'snapchat',  href: (v: string) => `https://snapchat.com/add/${v}`,      icon: 'snapchat',  label: 'Snapchat'  },
    { key: 'instagram', href: (v: string) => `https://instagram.com/${v}`,         icon: 'instagram', label: 'Instagram' },
    { key: 'github',    href: (v: string) => `https://github.com/${v}`,            icon: 'github',    label: 'GitHub'    },
    { key: 'telegram',  href: (v: string) => `https://t.me/${v}`,                  icon: 'telegram',  label: 'Telegram'  },
    { key: 'twitter',   href: (v: string) => `https://twitter.com/${v}`,           icon: 'x',         label: 'X'         },
    { key: 'tiktok',    href: (v: string) => `https://tiktok.com/@${v}`,           icon: 'tiktok',    label: 'TikTok'    },
  ]

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0d0d0f] flex items-center justify-center">
        <div className="w-5 h-5 rounded-full border-2 border-[#4ade80] border-t-transparent animate-spin" />
      </div>
    )
  }

  const activeSocials = SOCIAL_DEFS.filter(s => user.socials[s.key as keyof Socials])

  return (
    <div className="min-h-screen bg-[#0d0d0f] font-sans">

      {/* Mute button */}
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="fixed top-5 left-5 z-50 text-white/30 hover:text-white/70 transition-colors"
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      {/* Subtle top glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-96 opacity-20"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(74,222,128,0.3) 0%, transparent 70%)' }}
      />

      <main className="relative z-10 flex items-start justify-center min-h-screen px-4 py-16 pt-12">
        <div className="w-full max-w-[500px] flex flex-col gap-3">

          {/* ── HERO CARD ──────────────────────────────────────────── */}
          <GlassCard>
            {/* Banner */}
            <div className="h-32 rounded-t-2xl overflow-hidden relative">
              <img src={user.banner} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/60" />
            </div>

            {/* Avatar + info */}
            <div className="px-5 pb-5">
              {/* Avatar overlapping banner */}
              <div className="-mt-10 mb-3 flex items-end justify-between">
                <div className="relative">
                  <div
                    className="w-20 h-20 rounded-full overflow-hidden"
                    style={{ border: '3px solid #0d0d0f', boxShadow: '0 0 0 1px rgba(255,255,255,0.08)' }}
                  >
                    {user.avatar
                      ? <img src={user.avatar} alt={user.displayName} className="w-full h-full object-cover" />
                      : (
                        <div className="w-full h-full bg-[#1a1a1e] flex items-center justify-center">
                          <svg className="w-10 h-10 text-white/20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                          </svg>
                        </div>
                      )
                    }
                  </div>
                </div>
              </div>

              {/* Name + badges */}
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-bold text-white tracking-tight">{user.displayName}</h1>
                {user.badges.includes('premium') && (
                  <Diamond size={16} className="text-[#4ade80] flex-shrink-0" />
                )}
                {user.badges.includes('verified') && (
                  <ShieldCheck size={16} className="text-[#4ade80] flex-shrink-0" />
                )}
                {user.badges.includes('og') && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#4ade80]/15 text-[#4ade80] border border-[#4ade80]/20">OG</span>
                )}
                {user.badges.includes('staff') && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-white/60 border border-white/10">STAFF</span>
                )}
              </div>
              <p className="text-white/35 text-xs mt-0.5">Joined {user.joinDate}</p>

              {/* Bio */}
              {user.bio && (
                <p className="mt-3 text-white/55 text-sm leading-relaxed italic">
                  &ldquo;{user.bio}&rdquo;
                </p>
              )}
            </div>
          </GlassCard>

          {/* ── DISCORD STATUS ──────────────────────────────────────── */}
          {user.discordStatus?.username && (
            <GlassCard className="px-4 py-3 flex items-center gap-3">
              <div className="relative flex-shrink-0">
                <div className="w-11 h-11 rounded-full overflow-hidden bg-[#1a1a1e]">
                  {user.avatar
                    ? <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                    : <div className="w-full h-full bg-[#1a1a1e]" />
                  }
                </div>
                <span
                  className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-[#0d0d0f]"
                  style={{ background: STATUS_COLOR[user.discordStatus.status] }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm truncate">{user.discordStatus.username}</p>
                <p className="text-white/35 text-xs">
                  {user.discordStatus.status === 'online'
                    ? 'online now'
                    : `last seen ${user.discordStatus.lastSeen}`
                  }
                </p>
              </div>
              <img src="https://cdn.simpleicons.org/discord/4ade80" alt="Discord" className="w-5 h-5 opacity-50 flex-shrink-0" />
            </GlassCard>
          )}

          {/* ── CRYPTO WALLETS ──────────────────────────────────────── */}
          {user.cryptoWallets && user.cryptoWallets.length > 0 && (
            <GlassCard className="px-5 py-4">
              <p className="text-[#4ade80]/50 text-[10px] uppercase tracking-widest mb-3 font-semibold">Crypto</p>
              <div className="flex items-center gap-3 flex-wrap">
                {user.cryptoWallets.map((wallet) => (
                  <button
                    key={wallet.type}
                    onClick={() => copyWallet(wallet.address, wallet.type)}
                    title={copiedWallet === wallet.type ? 'Copied!' : `Copy ${wallet.type.toUpperCase()} address`}
                    className="relative transition-transform hover:scale-110 active:scale-95"
                    aria-label={`Copy ${wallet.type.toUpperCase()} wallet address`}
                  >
                    <CryptoIcon type={wallet.type} />
                    {copiedWallet === wallet.type && (
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#4ade80] text-black text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap font-semibold flex items-center gap-1">
                        <Check size={9} /> Copied
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </GlassCard>
          )}

          {/* ── DISCORD SERVER ──────────────────────────────────────── */}
          {user.discordServer && (
            <GlassCard className="px-4 py-3 flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex-shrink-0 overflow-hidden flex items-center justify-center"
                style={{ background: 'rgba(88,101,242,0.25)' }}
              >
                {user.discordServer.icon
                  ? <img src={user.discordServer.icon} alt={user.discordServer.name} className="w-full h-full object-cover" />
                  : <img src="https://cdn.simpleicons.org/discord/white" alt="Discord" className="w-6 h-6" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm truncate">{user.discordServer.name}</p>
                <div className="flex items-center gap-3 text-xs text-white/35 mt-0.5">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] inline-block" />
                    {user.discordServer.online.toLocaleString()} Online
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/25 inline-block" />
                    {user.discordServer.members.toLocaleString()} Members
                  </span>
                </div>
              </div>
              <a
                href={user.discordServer.inviteLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 px-3.5 py-1.5 text-white text-xs font-bold rounded-lg transition-colors"
                style={{ background: '#5865F2' }}
              >
                Join
              </a>
            </GlassCard>
          )}

          {/* ── SOCIAL ICONS ───────────────────────────────────────── */}
          {activeSocials.length > 0 && (
            <GlassCard className="px-5 py-4">
              <div className="flex items-center gap-2.5 flex-wrap justify-center">
                {activeSocials.map(s => {
                  const val = user.socials[s.key as keyof Socials]!
                  return (
                    <a
                      key={s.key}
                      href={s.href(val)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110 border border-white/[0.07]"
                      style={{ background: 'rgba(255,255,255,0.05)' }}
                    >
                      <img
                        src={`https://cdn.simpleicons.org/${s.icon}/ffffff`}
                        alt={s.label}
                        className="w-5 h-5"
                      />
                    </a>
                  )
                })}
                {user.socials.website && (
                  <a
                    href={user.socials.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Website"
                    className="w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110 border border-white/[0.07]"
                    style={{ background: 'rgba(255,255,255,0.05)' }}
                  >
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </a>
                )}
              </div>
            </GlassCard>
          )}

          {/* ── MUSIC PLAYER ───────────────────────────────────────── */}
          {user.music && (
            <GlassCard className="px-4 py-4">
              {/* Track info */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-[#1a1a1e]">
                  {user.music.albumArt && (
                    <img src={user.music.albumArt} alt={user.music.title} className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm truncate">{user.music.title}</p>
                  <p className="text-white/40 text-xs truncate">{user.music.artist}</p>
                </div>
                {user.spotifyUrl && (
                  <a
                    href={user.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity"
                    aria-label="Open in Spotify"
                  >
                    <img src="https://cdn.simpleicons.org/spotify/1db954" alt="Spotify" className="w-5 h-5" />
                  </a>
                )}
              </div>

              {/* Progress bar */}
              <div className="mb-3 group cursor-pointer" onClick={() => {}}>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-100"
                    style={{ width: `${progress}%`, background: '#4ade80' }}
                  />
                </div>
                <div className="flex justify-between text-white/30 text-[10px] mt-1.5">
                  <span>0:{String(Math.floor(progress * 0.27)).padStart(2, '0')}</span>
                  <span>{user.music.duration}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-5">
                <button className="text-white/30 hover:text-white/70 transition-colors" aria-label="Previous">
                  <SkipBack size={18} />
                </button>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-105"
                  style={{ background: '#4ade80' }}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying
                    ? <Pause size={16} className="text-black" />
                    : <Play size={16} className="text-black fill-black" />
                  }
                </button>
                <button className="text-white/30 hover:text-white/70 transition-colors" aria-label="Next">
                  <SkipForward size={18} />
                </button>
              </div>
            </GlassCard>
          )}

          {/* ── FOOTER STATS ───────────────────────────────────────── */}
          <div className="flex items-center justify-center gap-4 text-white/25 text-xs py-1">
            <span className="flex items-center gap-1.5">
              <Eye size={12} />
              {user.views.toLocaleString()}
            </span>
            {user.location && (
              <>
                <span className="w-px h-3 bg-white/10" />
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} />
                  {user.location}
                </span>
              </>
            )}
            <span className="w-px h-3 bg-white/10" />
            <span className="flex items-center gap-1.5">
              <Calendar size={12} />
              {user.joinDate}
            </span>
          </div>

        </div>
      </main>
    </div>
  )
}
