'use client'

import { useState, useEffect } from 'react'
import {
  User, Link2, MessageSquare, Save, Eye,
  Check, LayoutDashboard, Wallet, ChevronRight,
  Plus, Trash2, ExternalLink, Diamond, ShieldCheck
} from 'lucide-react'
import Link from 'next/link'

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProfileData {
  username: string
  displayName: string
  bio: string
  avatar: string
  banner: string
  badges: string[]
  location: string
  joinDate: string
  views: number
  socials: {
    discord: string
    github: string
    steam: string
    snapchat: string
    instagram: string
    telegram: string
    twitter: string
    tiktok: string
    website: string
  }
  discordStatus: {
    username: string
    status: 'online' | 'idle' | 'dnd' | 'offline'
    lastSeen: string
  }
  discordServer: {
    name: string
    icon: string | null
    online: number
    members: number
    inviteLink: string
  } | null
  cryptoWallets: { type: string; address: string }[]
  music: {
    title: string
    artist: string
    albumArt: string
    duration: string
  } | null
  spotifyUrl: string
}

// ─── Defaults ─────────────────────────────────────────────────────────────────

const DEFAULT: ProfileData = {
  username: '',
  displayName: '',
  bio: '',
  avatar: '',
  banner: '',
  badges: [],
  location: '',
  joinDate: 'recently',
  views: 0,
  socials: { discord: '', github: '', steam: '', snapchat: '', instagram: '', telegram: '', twitter: '', tiktok: '', website: '' },
  discordStatus: { username: '', status: 'online', lastSeen: 'unknown' },
  discordServer: null,
  cryptoWallets: [],
  music: null,
  spotifyUrl: '',
}

// ─── Style helpers ────────────────────────────────────────────────────────────

const inputCls = 'w-full px-4 py-2.5 rounded-xl text-white text-sm placeholder:text-white/25 focus:outline-none focus:ring-1 focus:ring-[#4ade80]/30 transition-all bg-[#141416] border border-white/[0.07]'
const labelCls = 'block text-white/40 text-[10px] uppercase tracking-widest mb-1.5 font-semibold'

type TabType = 'profile' | 'socials' | 'widgets' | 'crypto'

// ─── Component ────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT)
  const [activeTab, setActiveTab] = useState<TabType>('profile')
  const [saved, setSaved] = useState(false)
  const [hasServer, setHasServer] = useState(false)
  const [hasMusic, setHasMusic] = useState(false)
  const [newWalletType, setNewWalletType] = useState('usdt')
  const [newWalletAddress, setNewWalletAddress] = useState('')

  useEffect(() => {
    const raw = localStorage.getItem('profile')
    if (raw) {
      try {
        const p = JSON.parse(raw)
        setProfile({ ...DEFAULT, ...p })
        setHasServer(!!p.discordServer)
        setHasMusic(!!p.music)
      } catch {}
    }
  }, [])

  const handleSave = () => {
    const data: ProfileData = {
      ...profile,
      discordServer: hasServer ? profile.discordServer : null,
      music: hasMusic ? profile.music : null,
    }
    localStorage.setItem('profile', JSON.stringify(data))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const set = (field: keyof ProfileData, value: unknown) =>
    setProfile(p => ({ ...p, [field]: value }))

  const setSocial = (key: string, value: string) =>
    setProfile(p => ({ ...p, socials: { ...p.socials, [key]: value } }))

  const setServer = (key: string, value: unknown) =>
    setProfile(p => ({
      ...p,
      discordServer: {
        name: p.discordServer?.name || '',
        icon: p.discordServer?.icon || null,
        online: p.discordServer?.online || 0,
        members: p.discordServer?.members || 0,
        inviteLink: p.discordServer?.inviteLink || '',
        [key]: value,
      },
    }))

  const setMusic = (key: string, value: string) =>
    setProfile(p => ({
      ...p,
      music: {
        title: p.music?.title || '',
        artist: p.music?.artist || '',
        albumArt: p.music?.albumArt || '',
        duration: p.music?.duration || '',
        [key]: value,
      },
    }))

  const addWallet = () => {
    if (!newWalletAddress.trim()) return
    setProfile(p => ({
      ...p,
      cryptoWallets: [...p.cryptoWallets, { type: newWalletType, address: newWalletAddress.trim() }],
    }))
    setNewWalletAddress('')
  }

  const removeWallet = (idx: number) =>
    setProfile(p => ({ ...p, cryptoWallets: p.cryptoWallets.filter((_, i) => i !== idx) }))

  const tabs: { id: TabType; label: string; icon: typeof User }[] = [
    { id: 'profile',  label: 'Profile',  icon: User         },
    { id: 'socials',  label: 'Socials',  icon: Link2        },
    { id: 'widgets',  label: 'Widgets',  icon: MessageSquare },
    { id: 'crypto',   label: 'Crypto',   icon: Wallet       },
  ]

  const socialFields = [
    { key: 'discord',   label: 'Discord',   icon: 'discord',   prefix: 'discord.com/users/' },
    { key: 'github',    label: 'GitHub',    icon: 'github',    prefix: 'github.com/'        },
    { key: 'steam',     label: 'Steam',     icon: 'steam',     prefix: 'steamcommunity.com/id/' },
    { key: 'snapchat',  label: 'Snapchat',  icon: 'snapchat',  prefix: 'snapchat.com/add/'  },
    { key: 'instagram', label: 'Instagram', icon: 'instagram', prefix: 'instagram.com/'     },
    { key: 'telegram',  label: 'Telegram',  icon: 'telegram',  prefix: 't.me/'              },
    { key: 'twitter',   label: 'X (Twitter)', icon: 'x',      prefix: 'twitter.com/'       },
    { key: 'tiktok',    label: 'TikTok',    icon: 'tiktok',    prefix: 'tiktok.com/@'       },
    { key: 'website',   label: 'Website',   icon: '',          prefix: ''                   },
  ]

  return (
    <div className="min-h-screen bg-[#0d0d0f] font-sans">

      {/* Subtle top green glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-64 opacity-10"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(74,222,128,0.4) 0%, transparent 70%)' }}
      />

      {/* ── TOP NAV ────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-[#0d0d0f]/80 border-b border-white/[0.06]" style={{ backdropFilter: 'blur(20px)' }}>
        <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <LayoutDashboard size={16} className="text-[#4ade80]/60" />
            <Link href="/" className="text-white font-bold text-sm hover:text-[#4ade80] transition-colors">
              yourname.gg
            </Link>
            <ChevronRight size={13} className="text-white/20" />
            <span className="text-white/40 text-sm">Dashboard</span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/${profile.username || 'demo'}`}
              className="h-8 px-3.5 text-xs text-white/50 hover:text-white transition-colors flex items-center gap-1.5 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/[0.07]"
            >
              <Eye size={13} />
              Preview
            </Link>

            <button
              onClick={handleSave}
              className="h-8 px-4 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all border"
              style={saved
                ? { background: 'rgba(74,222,128,0.12)', borderColor: 'rgba(74,222,128,0.3)', color: '#4ade80' }
                : { background: 'rgba(74,222,128,0.08)', borderColor: 'rgba(74,222,128,0.2)', color: 'rgba(74,222,128,0.8)' }
              }
            >
              {saved ? <Check size={13} /> : <Save size={13} />}
              {saved ? 'Saved!' : 'Save'}
            </button>
          </div>
        </div>
      </header>

      {/* ── CONTENT ────────────────────────────────────────────────── */}
      <main className="relative z-10 max-w-5xl mx-auto px-5 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-5">

          {/* Sidebar */}
          <aside className="space-y-1">
            {tabs.map(tab => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="w-full px-4 py-2.5 rounded-xl flex items-center gap-3 text-sm transition-all text-left border"
                  style={active
                    ? { background: 'rgba(74,222,128,0.08)', borderColor: 'rgba(74,222,128,0.2)', color: '#4ade80' }
                    : { background: 'transparent', borderColor: 'transparent', color: 'rgba(255,255,255,0.35)' }
                  }
                >
                  <tab.icon size={15} />
                  <span className="font-medium">{tab.label}</span>
                  {active && <ChevronRight size={13} className="ml-auto opacity-50" />}
                </button>
              )
            })}

            {/* Mini profile preview */}
            <div className="mt-5 rounded-2xl overflow-hidden border border-white/[0.07] bg-[#141416]">
              <div className="h-14 relative overflow-hidden">
                {profile.banner
                  ? <img src={profile.banner} alt="" className="w-full h-full object-cover" />
                  : <div className="w-full h-full bg-[#1a1a1e]" />
                }
                <div className="absolute inset-0 bg-black/40" />
              </div>
              <div className="px-3 pb-3 -mt-6 relative">
                <div className="w-11 h-11 rounded-full overflow-hidden bg-[#1a1a1e] border-2 border-[#141416]">
                  {profile.avatar
                    ? <img src={profile.avatar} alt="" className="w-full h-full object-cover" />
                    : <div className="w-full h-full bg-[#1a1a1e] flex items-center justify-center">
                        <User size={16} className="text-white/20" />
                      </div>
                  }
                </div>
                <p className="text-white font-semibold text-sm mt-1 truncate">{profile.displayName || 'Your Name'}</p>
                <p className="text-white/30 text-xs truncate">yourname.gg/{profile.username || 'username'}</p>
              </div>
            </div>
          </aside>

          {/* Panel */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#141416] p-6">

            {/* ═══ PROFILE TAB ═══════════════════════════════════════ */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold">Profile Settings</h2>

                {/* Banner */}
                <div>
                  <label className={labelCls}>Banner Image URL</label>
                  {profile.banner && (
                    <div className="mb-2 h-24 rounded-xl overflow-hidden border border-white/[0.07]">
                      <img src={profile.banner} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <input
                    type="text"
                    value={profile.banner}
                    onChange={e => set('banner', e.target.value)}
                    placeholder="https://example.com/banner.png"
                    className={inputCls}
                  />
                </div>

                {/* Avatar */}
                <div>
                  <label className={labelCls}>Avatar Image URL</label>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-[#1a1a1e] flex-shrink-0 border border-white/[0.07]">
                      {profile.avatar
                        ? <img src={profile.avatar} alt="" className="w-full h-full object-cover" />
                        : <div className="w-full h-full flex items-center justify-center"><User size={20} className="text-white/20" /></div>
                      }
                    </div>
                    <input
                      type="text"
                      value={profile.avatar}
                      onChange={e => set('avatar', e.target.value)}
                      placeholder="https://example.com/avatar.png"
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* Username */}
                <div>
                  <label className={labelCls}>Username</label>
                  <div className="flex items-center rounded-xl overflow-hidden border border-white/[0.07] bg-[#141416]">
                    <span className="px-3 py-2.5 text-white/25 text-xs bg-[#1a1a1e] border-r border-white/[0.07] whitespace-nowrap flex-shrink-0 font-mono">
                      yourname.gg/
                    </span>
                    <input
                      type="text"
                      value={profile.username}
                      onChange={e => set('username', e.target.value.toLowerCase().replace(/[^a-z0-9\-_]/g, ''))}
                      placeholder="yourname"
                      className="flex-1 px-4 py-2.5 bg-transparent text-white text-sm focus:outline-none placeholder:text-white/25"
                    />
                  </div>
                </div>

                {/* Display name */}
                <div>
                  <label className={labelCls}>Display Name</label>
                  <input
                    type="text"
                    value={profile.displayName}
                    onChange={e => set('displayName', e.target.value)}
                    placeholder="Your Name"
                    className={inputCls}
                  />
                </div>

                {/* Bio */}
                <div>
                  <label className={labelCls}>Bio</label>
                  <textarea
                    value={profile.bio}
                    onChange={e => set('bio', e.target.value)}
                    placeholder="Tell something about yourself..."
                    rows={3}
                    className={`${inputCls} resize-none leading-relaxed`}
                  />
                </div>

                {/* Location */}
                <div>
                  <label className={labelCls}>Location</label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={e => set('location', e.target.value)}
                    placeholder="e.g. PL, LA, Tokyo"
                    className={inputCls}
                  />
                </div>

                {/* Badges */}
                <div>
                  <label className={labelCls}>Badges</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'premium',  label: 'Premium',  icon: <Diamond size={12} /> },
                      { id: 'verified', label: 'Verified', icon: <ShieldCheck size={12} /> },
                      { id: 'og',       label: 'OG',       icon: null },
                      { id: 'staff',    label: 'Staff',    icon: null },
                    ].map(badge => {
                      const active = profile.badges.includes(badge.id)
                      return (
                        <button
                          key={badge.id}
                          onClick={() => set('badges', active
                            ? profile.badges.filter(b => b !== badge.id)
                            : [...profile.badges, badge.id]
                          )}
                          className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 border"
                          style={active
                            ? { background: 'rgba(74,222,128,0.12)', borderColor: 'rgba(74,222,128,0.3)', color: '#4ade80' }
                            : { background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.35)' }
                          }
                        >
                          {badge.icon}
                          {badge.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ═══ SOCIALS TAB ═══════════════════════════════════════ */}
            {activeTab === 'socials' && (
              <div className="space-y-5">
                <h2 className="text-white font-semibold">Social Links</h2>
                {socialFields.map(field => (
                  <div key={field.key}>
                    <label className={labelCls}>
                      <span className="flex items-center gap-2">
                        {field.icon && (
                          <img src={`https://cdn.simpleicons.org/${field.icon}/4ade80`} alt="" className="w-3 h-3 opacity-60" />
                        )}
                        {field.label}
                      </span>
                    </label>
                    {field.prefix ? (
                      <div className="flex items-center rounded-xl overflow-hidden border border-white/[0.07] bg-[#141416]">
                        <span className="px-3 py-2.5 text-white/25 text-xs bg-[#1a1a1e] border-r border-white/[0.07] whitespace-nowrap flex-shrink-0 font-mono">
                          {field.prefix}
                        </span>
                        <input
                          type="text"
                          value={(profile.socials as Record<string, string>)[field.key] || ''}
                          onChange={e => setSocial(field.key, e.target.value)}
                          placeholder="username"
                          className="flex-1 px-4 py-2.5 bg-transparent text-white text-sm focus:outline-none placeholder:text-white/25"
                        />
                      </div>
                    ) : (
                      <input
                        type="url"
                        value={(profile.socials as Record<string, string>)[field.key] || ''}
                        onChange={e => setSocial(field.key, e.target.value)}
                        placeholder="https://yourwebsite.com"
                        className={inputCls}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* ═══ WIDGETS TAB ═══════════════════════════════════════ */}
            {activeTab === 'widgets' && (
              <div className="space-y-5">
                <h2 className="text-white font-semibold">Widgets</h2>

                {/* Discord Status */}
                <div className="p-4 rounded-xl space-y-4 border border-white/[0.07] bg-[#0d0d0f]">
                  <div className="flex items-center gap-2.5">
                    <img src="https://cdn.simpleicons.org/discord/4ade80" alt="" className="w-4 h-4 opacity-70" />
                    <span className="text-white text-sm font-semibold">Discord Status</span>
                  </div>
                  <div>
                    <label className={labelCls}>Discord Username</label>
                    <input
                      type="text"
                      value={profile.discordStatus.username}
                      onChange={e => set('discordStatus', { ...profile.discordStatus, username: e.target.value })}
                      placeholder="username#0000"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Status</label>
                    <div className="flex gap-2">
                      {(['online', 'idle', 'dnd', 'offline'] as const).map(s => {
                        const active = profile.discordStatus.status === s
                        const colors: Record<string, string> = { online: '#4ade80', idle: '#facc15', dnd: '#ef4444', offline: '#6b7280' }
                        return (
                          <button
                            key={s}
                            onClick={() => set('discordStatus', { ...profile.discordStatus, status: s })}
                            className="flex-1 py-2 rounded-lg text-xs font-semibold capitalize transition-all border flex items-center justify-center gap-1.5"
                            style={active
                              ? { background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.15)', color: 'white' }
                              : { background: 'transparent', borderColor: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.3)' }
                            }
                          >
                            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: active ? colors[s] : 'rgba(255,255,255,0.2)' }} />
                            {s}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>Last Seen (shown when offline / idle)</label>
                    <input
                      type="text"
                      value={profile.discordStatus.lastSeen}
                      onChange={e => set('discordStatus', { ...profile.discordStatus, lastSeen: e.target.value })}
                      placeholder="42 minutes ago"
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* Discord Server */}
                <div className="p-4 rounded-xl space-y-4 border border-white/[0.07] bg-[#0d0d0f]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img src="https://cdn.simpleicons.org/discord/4ade80" alt="" className="w-4 h-4 opacity-70" />
                      <span className="text-white text-sm font-semibold">Discord Server</span>
                    </div>
                    <button
                      onClick={() => setHasServer(!hasServer)}
                      className="relative w-10 h-5 rounded-full transition-colors flex-shrink-0"
                      style={{ background: hasServer ? 'rgba(74,222,128,0.4)' : 'rgba(255,255,255,0.1)' }}
                      aria-label="Toggle Discord server widget"
                    >
                      <span
                        className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all"
                        style={{ left: hasServer ? '1.25rem' : '0.125rem' }}
                      />
                    </button>
                  </div>
                  {hasServer && (
                    <div className="space-y-4 pt-3 border-t border-white/[0.06]">
                      <div>
                        <label className={labelCls}>Server Name</label>
                        <input type="text" value={profile.discordServer?.name || ''} onChange={e => setServer('name', e.target.value)} placeholder="My Server" className={inputCls} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>Online</label>
                          <input type="number" value={profile.discordServer?.online || 0} onChange={e => setServer('online', parseInt(e.target.value) || 0)} className={inputCls} />
                        </div>
                        <div>
                          <label className={labelCls}>Members</label>
                          <input type="number" value={profile.discordServer?.members || 0} onChange={e => setServer('members', parseInt(e.target.value) || 0)} className={inputCls} />
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>Invite Link</label>
                        <input type="url" value={profile.discordServer?.inviteLink || ''} onChange={e => setServer('inviteLink', e.target.value)} placeholder="https://discord.gg/..." className={inputCls} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Music Player */}
                <div className="p-4 rounded-xl space-y-4 border border-white/[0.07] bg-[#0d0d0f]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img src="https://cdn.simpleicons.org/spotify/4ade80" alt="" className="w-4 h-4 opacity-70" />
                      <span className="text-white text-sm font-semibold">Music Player</span>
                    </div>
                    <button
                      onClick={() => setHasMusic(!hasMusic)}
                      className="relative w-10 h-5 rounded-full transition-colors flex-shrink-0"
                      style={{ background: hasMusic ? 'rgba(74,222,128,0.4)' : 'rgba(255,255,255,0.1)' }}
                      aria-label="Toggle music player"
                    >
                      <span
                        className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all"
                        style={{ left: hasMusic ? '1.25rem' : '0.125rem' }}
                      />
                    </button>
                  </div>
                  {hasMusic && (
                    <div className="space-y-4 pt-3 border-t border-white/[0.06]">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="col-span-2">
                          <label className={labelCls}>Track Title</label>
                          <input type="text" value={profile.music?.title || ''} onChange={e => setMusic('title', e.target.value)} placeholder="Song name" className={inputCls} />
                        </div>
                        <div>
                          <label className={labelCls}>Artist</label>
                          <input type="text" value={profile.music?.artist || ''} onChange={e => setMusic('artist', e.target.value)} placeholder="Artist name" className={inputCls} />
                        </div>
                        <div>
                          <label className={labelCls}>Duration</label>
                          <input type="text" value={profile.music?.duration || ''} onChange={e => setMusic('duration', e.target.value)} placeholder="3:45" className={inputCls} />
                        </div>
                        <div className="col-span-2">
                          <label className={labelCls}>Album Art URL</label>
                          {profile.music?.albumArt && (
                            <img src={profile.music.albumArt} alt="" className="w-12 h-12 rounded-lg object-cover mb-2" />
                          )}
                          <input type="text" value={profile.music?.albumArt || ''} onChange={e => setMusic('albumArt', e.target.value)} placeholder="https://..." className={inputCls} />
                        </div>
                        <div className="col-span-2">
                          <label className={labelCls}>Spotify Link</label>
                          <input type="url" value={profile.spotifyUrl} onChange={e => set('spotifyUrl', e.target.value)} placeholder="https://open.spotify.com/..." className={inputCls} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ═══ CRYPTO TAB ════════════════════════════════════════ */}
            {activeTab === 'crypto' && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-white font-semibold">Crypto Wallets</h2>
                  <p className="text-white/35 text-xs mt-1 leading-relaxed">
                    Add wallet addresses. Visitors click the icon on your profile to copy the address.
                  </p>
                </div>

                {/* Existing wallets */}
                {profile.cryptoWallets.length > 0 && (
                  <div className="space-y-2">
                    {profile.cryptoWallets.map((wallet, idx) => {
                      const CRYPTO_COLORS: Record<string, string> = {
                        usdt: '#26A17B', ltc: '#BEBEBE', btc: '#F7931A', eth: '#627EEA',
                      }
                      return (
                        <div
                          key={idx}
                          className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.07] bg-[#0d0d0f]"
                        >
                          <span
                            className="text-[10px] font-bold w-8 flex-shrink-0 uppercase"
                            style={{ color: CRYPTO_COLORS[wallet.type] || 'white' }}
                          >
                            {wallet.type}
                          </span>
                          <code className="flex-1 text-xs text-white/45 truncate font-mono">{wallet.address}</code>
                          <button
                            onClick={() => removeWallet(idx)}
                            className="text-white/20 hover:text-red-400 transition-colors flex-shrink-0"
                            aria-label="Remove wallet"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )}

                {/* Add wallet */}
                <div className="p-4 rounded-xl border border-white/[0.07] bg-[#0d0d0f] space-y-3">
                  <label className={labelCls}>Add Wallet</label>
                  <div className="flex gap-2">
                    <select
                      value={newWalletType}
                      onChange={e => setNewWalletType(e.target.value)}
                      className="px-3 py-2.5 rounded-xl text-white text-sm focus:outline-none bg-[#141416] border border-white/[0.07] flex-shrink-0 w-24"
                    >
                      {['usdt', 'ltc', 'btc', 'eth'].map(t => (
                        <option key={t} value={t} style={{ background: '#141416' }}>{t.toUpperCase()}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={newWalletAddress}
                      onChange={e => setNewWalletAddress(e.target.value)}
                      placeholder="Wallet address..."
                      className={`${inputCls} flex-1`}
                      onKeyDown={e => e.key === 'Enter' && addWallet()}
                    />
                    <button
                      onClick={addWallet}
                      className="px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 flex-shrink-0 border"
                      style={{ background: 'rgba(74,222,128,0.1)', borderColor: 'rgba(74,222,128,0.25)', color: '#4ade80' }}
                    >
                      <Plus size={14} />
                      Add
                    </button>
                  </div>
                </div>

                {/* Profile link */}
                <div className="p-4 rounded-xl border border-white/[0.07] bg-[#0d0d0f]">
                  <label className={labelCls}>Your Profile</label>
                  <Link
                    href={`/${profile.username || 'demo'}`}
                    className="flex items-center gap-2 text-[#4ade80]/50 hover:text-[#4ade80] text-xs transition-colors mt-1 font-mono"
                  >
                    <ExternalLink size={12} />
                    yourname.gg/{profile.username || 'demo'}
                  </Link>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>
    </div>
  )
}
