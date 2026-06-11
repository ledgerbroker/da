'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'
import {
  Eye, MapPin, Calendar, Volume2, VolumeX,
  ExternalLink, Play, Pause, SkipBack, SkipForward,
  Diamond, ShieldCheck
} from 'lucide-react'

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

const mockUsers: Record<string, UserProfile> = {
  demo: {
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
  },
}

const statusLabel: Record<string, string> = {
  online: 'online',
  idle: 'idle',
  dnd: 'do not disturb',
  offline: 'offline',
}

const statusDot: Record<string, string> = {
  online: 'bg-green-400',
  idle: 'bg-yellow-400',
  dnd: 'bg-red-500',
  offline: 'bg-zinc-500',
}

const CryptoIcon = ({ type }: { type: string }) => {
  const icons: Record<string, React.ReactElement> = {
    usdt: (
      <div className="w-9 h-9 rounded-full bg-[#26A17B] flex items-center justify-center text-white font-bold text-xs border-2 border-white/10">
        ₮
      </div>
    ),
    ltc: (
      <div className="w-9 h-9 rounded-full bg-[#BEBEBE] flex items-center justify-center text-[#345D9D] font-bold text-xs border-2 border-white/10">
        Ł
      </div>
    ),
    btc: (
      <div className="w-9 h-9 rounded-full bg-[#F7931A] flex items-center justify-center text-white font-bold text-xs border-2 border-white/10">
        ₿
      </div>
    ),
    eth: (
      <div className="w-9 h-9 rounded-full bg-[#627EEA] flex items-center justify-center text-white font-bold text-xs border-2 border-white/10">
        Ξ
      </div>
    ),
  }
  return icons[type] ?? null
}

export default function ProfilePage() {
  const params = useParams()
  const username = params.username as string
  const [user, setUser] = useState<UserProfile | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(5)
  const [copiedWallet, setCopiedWallet] = useState<string | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    const savedProfile = localStorage.getItem('profile')
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile)
      if (parsed.username === username) {
        setUser({
          ...mockUsers['demo'],
          ...parsed,
          joinDate: parsed.joinDate || 'recently',
          views: parsed.views || 0,
          discordStatus: parsed.discordStatus || mockUsers['demo'].discordStatus,
          discordServer: parsed.discordServer || null,
          cryptoWallets: parsed.cryptoWallets || mockUsers['demo'].cryptoWallets,
          music: parsed.music || mockUsers['demo'].music,
        })
        return
      }
    }
    setUser(mockUsers[username] || mockUsers['demo'])
  }, [username])

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress(p => (p >= 100 ? 0 : p + 0.2))
      }, 100)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isPlaying])

  const handleCopyWallet = (address: string, type: string) => {
    navigator.clipboard.writeText(address)
    setCopiedWallet(type)
    setTimeout(() => setCopiedWallet(null), 2000)
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white/40 text-sm tracking-widest uppercase">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden font-sans">
      {/* Full-bleed background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat scale-110"
        style={{ backgroundImage: `url(${user.banner})` }}
      />
      {/* Dark overlay */}
      <div className="fixed inset-0 bg-black/55" />
      {/* Noise/grain overlay for texture */}
      <div className="fixed inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '128px 128px',
      }} />

      {/* Sound toggle */}
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="fixed top-5 left-5 z-50 text-white/50 hover:text-white transition-colors"
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? <VolumeX size={22} /> : <Volume2 size={22} />}
      </button>

      {/* Main layout */}
      <main className="relative z-10 flex items-center justify-center min-h-screen px-4 py-16">
        <div className="w-full max-w-[520px] space-y-3">

          {/* === HERO CARD === */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10"
            style={{ backdropFilter: 'blur(20px)', background: 'rgba(255,255,255,0.06)' }}>

            {/* Banner strip inside card */}
            <div className="h-28 w-full relative">
              <img src={user.banner} alt="Banner" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/70" />
            </div>

            {/* Avatar row */}
            <div className="px-5 -mt-12 pb-5">
              <div className="flex items-end gap-4 mb-3">
                <div className="relative flex-shrink-0">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-[3px] border-white/20 shadow-xl">
                    <img src={user.avatar} alt={user.displayName} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              {/* Name + badges */}
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-bold text-white tracking-tight text-balance">{user.displayName}</h1>
                {user.badges.includes('premium') && (
                  <Diamond size={18} className="text-cyan-400 flex-shrink-0" />
                )}
                {user.badges.includes('verified') && (
                  <ShieldCheck size={18} className="text-emerald-400 flex-shrink-0" />
                )}
              </div>
              <p className="text-white/40 text-sm mt-0.5">
                Joined {user.joinDate}
              </p>

              {/* Bio */}
              {user.bio && (
                <p className="mt-3 text-white/70 text-sm leading-relaxed text-pretty italic">
                  &ldquo;{user.bio}&rdquo;
                </p>
              )}
            </div>
          </div>

          {/* === DISCORD STATUS === */}
          {user.discordStatus && (
            <div className="rounded-2xl border border-white/10 px-4 py-3 flex items-center gap-3"
              style={{ backdropFilter: 'blur(20px)', background: 'rgba(255,255,255,0.05)' }}>
              <div className="relative flex-shrink-0">
                <img src={user.avatar} alt={user.discordStatus.username} className="w-11 h-11 rounded-full object-cover" />
                <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-black ${statusDot[user.discordStatus.status]}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm truncate">{user.discordStatus.username}</p>
                <p className="text-white/40 text-xs">
                  {user.discordStatus.status === 'online'
                    ? 'online now'
                    : `last seen ${user.discordStatus.lastSeen}`}
                </p>
              </div>
              <img src="https://cdn.simpleicons.org/discord/white" alt="Discord" className="w-5 h-5 opacity-40 flex-shrink-0" />
            </div>
          )}

          {/* === CRYPTO WALLETS === */}
          {user.cryptoWallets && user.cryptoWallets.length > 0 && (
            <div className="rounded-2xl border border-white/10 px-5 py-4"
              style={{ backdropFilter: 'blur(20px)', background: 'rgba(255,255,255,0.05)' }}>
              <p className="text-white/30 text-xs uppercase tracking-widest mb-3">Crypto</p>
              <div className="flex items-center gap-3 flex-wrap">
                {user.cryptoWallets.map((wallet) => (
                  <button
                    key={wallet.type}
                    onClick={() => handleCopyWallet(wallet.address, wallet.type)}
                    title={copiedWallet === wallet.type ? 'Copied!' : `Copy ${wallet.type.toUpperCase()} address`}
                    className="relative transition-transform hover:scale-110 active:scale-95"
                  >
                    <CryptoIcon type={wallet.type} />
                    {copiedWallet === wallet.type && (
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap">
                        Copied!
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* === DISCORD SERVER === */}
          {user.discordServer && (
            <div className="rounded-2xl border border-white/10 px-4 py-3 flex items-center gap-3"
              style={{ backdropFilter: 'blur(20px)', background: 'rgba(255,255,255,0.05)' }}>
              <div className="w-11 h-11 rounded-xl flex-shrink-0 overflow-hidden bg-[#5865F2]/30 flex items-center justify-center">
                {user.discordServer.icon
                  ? <img src={user.discordServer.icon} alt={user.discordServer.name} className="w-full h-full object-cover" />
                  : <img src="https://cdn.simpleicons.org/discord/white" alt="Discord" className="w-6 h-6" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm truncate">{user.discordServer.name}</p>
                <div className="flex items-center gap-3 text-xs text-white/40 mt-0.5">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                    {user.discordServer.online.toLocaleString()} Online
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30 inline-block" />
                    {user.discordServer.members.toLocaleString()} Members
                  </span>
                </div>
              </div>
              <a
                href={user.discordServer.inviteLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 px-3 py-1.5 bg-[#5865F2] hover:bg-[#4752c4] text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
              >
                Join <ExternalLink size={11} />
              </a>
            </div>
          )}

          {/* === SOCIAL ICONS === */}
          {Object.values(user.socials).some(Boolean) && (
            <div className="rounded-2xl border border-white/10 px-5 py-4"
              style={{ backdropFilter: 'blur(20px)', background: 'rgba(255,255,255,0.05)' }}>
              <div className="flex items-center gap-3 flex-wrap justify-center">
                {user.socials.discord && (
                  <a href={`https://discord.com/users/${user.socials.discord}`} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110 border border-white/10">
                    <img src="https://cdn.simpleicons.org/discord/white" alt="Discord" className="w-5 h-5" />
                  </a>
                )}
                {user.socials.steam && (
                  <a href={`https://steamcommunity.com/id/${user.socials.steam}`} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110 border border-white/10">
                    <img src="https://cdn.simpleicons.org/steam/white" alt="Steam" className="w-5 h-5" />
                  </a>
                )}
                {user.socials.snapchat && (
                  <a href={`https://snapchat.com/add/${user.socials.snapchat}`} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110 border border-white/10">
                    <img src="https://cdn.simpleicons.org/snapchat/white" alt="Snapchat" className="w-5 h-5" />
                  </a>
                )}
                {user.socials.instagram && (
                  <a href={`https://instagram.com/${user.socials.instagram}`} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110 border border-white/10">
                    <img src="https://cdn.simpleicons.org/instagram/white" alt="Instagram" className="w-5 h-5" />
                  </a>
                )}
                {user.socials.github && (
                  <a href={`https://github.com/${user.socials.github}`} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110 border border-white/10">
                    <img src="https://cdn.simpleicons.org/github/white" alt="GitHub" className="w-5 h-5" />
                  </a>
                )}
                {user.socials.telegram && (
                  <a href={`https://t.me/${user.socials.telegram}`} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110 border border-white/10">
                    <img src="https://cdn.simpleicons.org/telegram/white" alt="Telegram" className="w-5 h-5" />
                  </a>
                )}
                {user.socials.website && (
                  <a href={user.socials.website} target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110 border border-white/10">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          )}

          {/* === MUSIC PLAYER === */}
          {user.music && (
            <div className="rounded-2xl border border-white/10 px-4 py-3"
              style={{ backdropFilter: 'blur(20px)', background: 'rgba(255,255,255,0.05)' }}>
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={user.music.albumArt}
                  alt={user.music.title}
                  className="w-11 h-11 rounded-lg object-cover flex-shrink-0 shadow-lg"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm truncate">{user.music.title}</p>
                  <p className="text-white/40 text-xs truncate">{user.music.artist}</p>
                </div>
                {user.spotifyUrl && (
                  <a href={user.spotifyUrl} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity">
                    <img src="https://cdn.simpleicons.org/spotify/white" alt="Spotify" className="w-5 h-5" />
                  </a>
                )}
              </div>

              {/* Progress bar */}
              <div className="mb-3">
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white/70 rounded-full transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-white/30 text-[10px] mt-1">
                  <span>0:{String(Math.floor(progress * 0.46)).padStart(2, '0')}</span>
                  <span>{user.music.duration}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-5">
                <button className="text-white/40 hover:text-white transition-colors" aria-label="Previous">
                  <SkipBack size={18} />
                </button>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-white/90 transition-colors"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying
                    ? <Pause size={16} className="text-black" />
                    : <Play size={16} className="text-black fill-black" />
                  }
                </button>
                <button className="text-white/40 hover:text-white transition-colors" aria-label="Next">
                  <SkipForward size={18} />
                </button>
              </div>
            </div>
          )}

          {/* === FOOTER STATS === */}
          <div className="flex items-center justify-center gap-5 text-white/35 text-xs py-1">
            <span className="flex items-center gap-1.5">
              <Eye size={13} />
              {user.views.toLocaleString()}
            </span>
            {user.location && (
              <>
                <span className="w-px h-3 bg-white/15" />
                <span className="flex items-center gap-1.5">
                  <MapPin size={13} />
                  {user.location}
                </span>
              </>
            )}
            <span className="w-px h-3 bg-white/15" />
            <span className="flex items-center gap-1.5">
              <Calendar size={13} />
              {user.joinDate}
            </span>
          </div>

        </div>
      </main>
    </div>
  )
}
