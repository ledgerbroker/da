'use client'

import { useState, useEffect } from 'react'
import {
  User, Link2, MessageSquare, Save, Eye,
  Check, LayoutDashboard, Wallet, ChevronRight,
  Plus, Trash2, ExternalLink
} from 'lucide-react'
import Link from 'next/link'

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

const defaultProfile: ProfileData = {
  username: 'demo',
  displayName: 'Demo User',
  bio: 'welcome to my profile',
  avatar: 'https://i.pravatar.cc/150?u=demo',
  banner: '/default-banner.png',
  badges: ['premium'],
  location: 'PL',
  joinDate: 'recently',
  views: 0,
  socials: {
    discord: '',
    github: '',
    steam: '',
    snapchat: '',
    instagram: '',
    telegram: '',
    website: '',
  },
  discordStatus: {
    username: '',
    status: 'online',
    lastSeen: 'unknown',
  },
  discordServer: null,
  cryptoWallets: [],
  music: null,
  spotifyUrl: '',
}

type TabType = 'profile' | 'socials' | 'widgets' | 'crypto'

const inputClass =
  'w-full px-4 py-2.5 rounded-xl text-white text-sm placeholder:text-white/25 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all'
const inputStyle = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.08)',
}
const labelClass = 'block text-white/40 text-xs uppercase tracking-widest mb-2'
const glassCard = {
  backdropFilter: 'blur(24px)',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.09)',
}

export default function DashboardPage() {
  const [profile, setProfile] = useState<ProfileData>(defaultProfile)
  const [activeTab, setActiveTab] = useState<TabType>('profile')
  const [saved, setSaved] = useState(false)
  const [hasDiscordServer, setHasDiscordServer] = useState(false)
  const [newWalletType, setNewWalletType] = useState('usdt')
  const [newWalletAddress, setNewWalletAddress] = useState('')

  useEffect(() => {
    const raw = localStorage.getItem('profile')
    if (raw) {
      const parsed = JSON.parse(raw)
      setProfile({ ...defaultProfile, ...parsed })
      setHasDiscordServer(!!parsed.discordServer)
    }
  }, [])

  const handleSave = () => {
    const data = {
      ...profile,
      discordServer: hasDiscordServer ? profile.discordServer : null,
    }
    localStorage.setItem('profile', JSON.stringify(data))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const set = (field: keyof ProfileData, value: unknown) =>
    setProfile(prev => ({ ...prev, [field]: value }))

  const setSocial = (key: string, value: string) =>
    setProfile(prev => ({ ...prev, socials: { ...prev.socials, [key]: value } }))

  const setDiscordServer = (key: string, value: unknown) =>
    setProfile(prev => ({
      ...prev,
      discordServer: {
        name: prev.discordServer?.name || '',
        icon: prev.discordServer?.icon || null,
        online: prev.discordServer?.online || 0,
        members: prev.discordServer?.members || 0,
        inviteLink: prev.discordServer?.inviteLink || '',
        [key]: value,
      },
    }))

  const setMusic = (key: string, value: string) =>
    setProfile(prev => ({
      ...prev,
      music: {
        title: prev.music?.title || '',
        artist: prev.music?.artist || '',
        albumArt: prev.music?.albumArt || '',
        duration: prev.music?.duration || '',
        [key]: value,
      },
    }))

  const addWallet = () => {
    if (!newWalletAddress.trim()) return
    setProfile(prev => ({
      ...prev,
      cryptoWallets: [
        ...(prev.cryptoWallets || []),
        { type: newWalletType, address: newWalletAddress.trim() },
      ],
    }))
    setNewWalletAddress('')
  }

  const removeWallet = (idx: number) =>
    setProfile(prev => ({
      ...prev,
      cryptoWallets: prev.cryptoWallets.filter((_, i) => i !== idx),
    }))

  const tabs: { id: TabType; label: string; icon: typeof User }[] = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'socials', label: 'Socials', icon: Link2 },
    { id: 'widgets', label: 'Widgets', icon: MessageSquare },
    { id: 'crypto', label: 'Crypto', icon: Wallet },
  ]

  const socialFields: { key: string; label: string; icon: string; placeholder: string; prefix?: string }[] = [
    { key: 'discord', label: 'Discord', icon: 'discord', placeholder: 'username', prefix: 'discord.com/users/' },
    { key: 'github', label: 'GitHub', icon: 'github', placeholder: 'username', prefix: 'github.com/' },
    { key: 'steam', label: 'Steam', icon: 'steam', placeholder: 'username', prefix: 'steamcommunity.com/id/' },
    { key: 'snapchat', label: 'Snapchat', icon: 'snapchat', placeholder: 'username', prefix: 'snapchat.com/add/' },
    { key: 'instagram', label: 'Instagram', icon: 'instagram', placeholder: 'username', prefix: 'instagram.com/' },
    { key: 'telegram', label: 'Telegram', icon: 'telegram', placeholder: 'username', prefix: 't.me/' },
    { key: 'website', label: 'Website', icon: '', placeholder: 'https://yourwebsite.com' },
  ]

  return (
    <div className="min-h-screen relative font-sans">
      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center scale-110"
        style={{ backgroundImage: `url(${profile.banner || '/default-banner.png'})` }}
      />
      <div className="fixed inset-0 bg-black/70" />

      {/* Top nav */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{ ...glassCard, backdropFilter: 'blur(30px)', borderLeft: 'none', borderRight: 'none', borderTop: 'none' }}
      >
        <div className="max-w-5xl mx-auto px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LayoutDashboard size={18} className="text-white/40" />
            <Link href="/" className="text-white font-semibold text-sm hover:text-white/80 transition-colors">
              yourname.gg
            </Link>
            <ChevronRight size={14} className="text-white/20" />
            <span className="text-white/40 text-sm">Dashboard</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/${profile.username || 'demo'}`}
              className="px-3.5 py-2 text-xs text-white/50 hover:text-white transition-colors flex items-center gap-1.5 rounded-lg hover:bg-white/5"
            >
              <Eye size={14} />
              Preview
            </Link>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all"
              style={{
                background: saved ? 'rgba(74,222,128,0.15)' : 'rgba(255,255,255,0.1)',
                border: saved ? '1px solid rgba(74,222,128,0.3)' : '1px solid rgba(255,255,255,0.12)',
                color: saved ? '#4ade80' : 'white',
              }}
            >
              {saved ? <Check size={14} /> : <Save size={14} />}
              {saved ? 'Saved!' : 'Save changes'}
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-5 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-5">

          {/* Sidebar tabs */}
          <nav className="space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="w-full px-4 py-2.5 rounded-xl flex items-center gap-3 text-sm transition-all text-left"
                style={activeTab === tab.id
                  ? { ...glassCard, color: 'white' }
                  : { color: 'rgba(255,255,255,0.4)' }
                }
              >
                <tab.icon size={16} />
                <span>{tab.label}</span>
                {activeTab === tab.id && <ChevronRight size={14} className="ml-auto opacity-40" />}
              </button>
            ))}

            {/* Profile preview card */}
            <div className="mt-6 rounded-2xl overflow-hidden" style={glassCard}>
              <div className="h-16 relative">
                <img src={profile.banner || '/default-banner.png'} alt="Banner" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40" />
              </div>
              <div className="px-3 pb-3 -mt-6 relative">
                <img src={profile.avatar} alt={profile.displayName} className="w-12 h-12 rounded-full border-2 border-black/60 object-cover" />
                <p className="text-white font-semibold text-sm mt-1 truncate">{profile.displayName || 'Display Name'}</p>
                <p className="text-white/30 text-xs truncate">yourname.gg/{profile.username || 'username'}</p>
              </div>
            </div>
          </nav>

          {/* Panel */}
          <div className="rounded-2xl p-6" style={glassCard}>

            {/* === PROFILE TAB === */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-base">Profile Settings</h2>

                {/* Banner */}
                <div>
                  <label className={labelClass}>Banner URL</label>
                  <div className="mb-2 h-28 rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                    <img src={profile.banner || '/default-banner.png'} alt="Banner preview" className="w-full h-full object-cover" />
                  </div>
                  <input
                    type="text"
                    value={profile.banner}
                    onChange={e => set('banner', e.target.value)}
                    placeholder="https://... or /default-banner.png"
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>

                {/* Avatar */}
                <div>
                  <label className={labelClass}>Avatar URL</label>
                  <div className="flex items-center gap-4">
                    <img src={profile.avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover flex-shrink-0" style={{ border: '2px solid rgba(255,255,255,0.1)' }} />
                    <input
                      type="text"
                      value={profile.avatar}
                      onChange={e => set('avatar', e.target.value)}
                      placeholder="https://..."
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                </div>

                {/* Username */}
                <div>
                  <label className={labelClass}>Username</label>
                  <div className="flex items-center rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                    <span className="px-3 py-2.5 text-white/30 text-sm bg-white/5 border-r border-white/5 whitespace-nowrap flex-shrink-0">
                      yourname.gg/
                    </span>
                    <input
                      type="text"
                      value={profile.username}
                      onChange={e => set('username', e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, ''))}
                      placeholder="username"
                      className="flex-1 px-4 py-2.5 bg-transparent text-white text-sm focus:outline-none placeholder:text-white/25"
                    />
                  </div>
                </div>

                {/* Display Name */}
                <div>
                  <label className={labelClass}>Display Name</label>
                  <input
                    type="text"
                    value={profile.displayName}
                    onChange={e => set('displayName', e.target.value)}
                    placeholder="Your name"
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>

                {/* Bio */}
                <div>
                  <label className={labelClass}>Bio</label>
                  <textarea
                    value={profile.bio}
                    onChange={e => set('bio', e.target.value)}
                    placeholder="Tell something about yourself..."
                    rows={3}
                    className={`${inputClass} resize-none leading-relaxed`}
                    style={inputStyle}
                  />
                </div>

                {/* Location */}
                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={e => set('location', e.target.value)}
                    placeholder="e.g. PL, LA, Tokyo"
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>

                {/* Badges */}
                <div>
                  <label className={labelClass}>Badges</label>
                  <div className="flex flex-wrap gap-2">
                    {['premium', 'verified', 'og', 'staff'].map(badge => (
                      <button
                        key={badge}
                        onClick={() => set('badges', profile.badges.includes(badge)
                          ? profile.badges.filter(b => b !== badge)
                          : [...profile.badges, badge]
                        )}
                        className="px-3 py-1.5 rounded-full text-xs font-medium transition-all capitalize"
                        style={profile.badges.includes(badge)
                          ? { background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', color: 'white' }
                          : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.35)' }
                        }
                      >
                        {badge}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* === SOCIALS TAB === */}
            {activeTab === 'socials' && (
              <div className="space-y-5">
                <h2 className="text-white font-semibold text-base">Social Links</h2>
                {socialFields.map(field => (
                  <div key={field.key}>
                    <label className={labelClass}>
                      <span className="flex items-center gap-2">
                        {field.icon && (
                          <img
                            src={`https://cdn.simpleicons.org/${field.icon}/white`}
                            alt={field.label}
                            className="w-3.5 h-3.5 opacity-50"
                          />
                        )}
                        {field.label}
                      </span>
                    </label>
                    <div className="flex items-center rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                      {field.prefix && (
                        <span className="px-3 py-2.5 text-white/25 text-xs bg-white/5 border-r border-white/5 whitespace-nowrap flex-shrink-0">
                          {field.prefix}
                        </span>
                      )}
                      <input
                        type="text"
                        value={(profile.socials as Record<string, string>)[field.key] || ''}
                        onChange={e => setSocial(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className="flex-1 px-4 py-2.5 bg-transparent text-white text-sm focus:outline-none placeholder:text-white/25"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* === WIDGETS TAB === */}
            {activeTab === 'widgets' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-base">Widgets</h2>

                {/* Discord Status */}
                <div className="p-4 rounded-xl space-y-4" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="flex items-center gap-2">
                    <img src="https://cdn.simpleicons.org/discord/white" alt="Discord" className="w-4 h-4 opacity-60" />
                    <span className="text-white text-sm font-medium">Discord Status</span>
                  </div>
                  <div>
                    <label className={labelClass}>Discord Username</label>
                    <input
                      type="text"
                      value={profile.discordStatus.username}
                      onChange={e => set('discordStatus', { ...profile.discordStatus, username: e.target.value })}
                      placeholder="username"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Status</label>
                    <div className="flex gap-2">
                      {(['online', 'idle', 'dnd', 'offline'] as const).map(s => (
                        <button
                          key={s}
                          onClick={() => set('discordStatus', { ...profile.discordStatus, status: s })}
                          className="flex-1 py-2 rounded-lg text-xs font-medium capitalize transition-all"
                          style={profile.discordStatus.status === s
                            ? { background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)', color: 'white' }
                            : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.35)' }
                          }
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Last Seen (when offline/idle)</label>
                    <input
                      type="text"
                      value={profile.discordStatus.lastSeen}
                      onChange={e => set('discordStatus', { ...profile.discordStatus, lastSeen: e.target.value })}
                      placeholder="42 minutes ago"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                </div>

                {/* Discord Server */}
                <div className="p-4 rounded-xl space-y-4" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src="https://cdn.simpleicons.org/discord/white" alt="Discord" className="w-4 h-4 opacity-60" />
                      <span className="text-white text-sm font-medium">Discord Server</span>
                    </div>
                    <button
                      onClick={() => setHasDiscordServer(!hasDiscordServer)}
                      className="relative w-10 h-5 rounded-full transition-colors flex-shrink-0"
                      style={{ background: hasDiscordServer ? 'rgba(74,222,128,0.5)' : 'rgba(255,255,255,0.15)' }}
                    >
                      <span
                        className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform"
                        style={{ left: hasDiscordServer ? '1.25rem' : '0.125rem' }}
                      />
                    </button>
                  </div>
                  {hasDiscordServer && (
                    <div className="space-y-4 pt-2 border-t border-white/5">
                      <div>
                        <label className={labelClass}>Server Name</label>
                        <input type="text" value={profile.discordServer?.name || ''} onChange={e => setDiscordServer('name', e.target.value)} placeholder="My Server" className={inputClass} style={inputStyle} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={labelClass}>Online</label>
                          <input type="number" value={profile.discordServer?.online || 0} onChange={e => setDiscordServer('online', parseInt(e.target.value) || 0)} className={inputClass} style={inputStyle} />
                        </div>
                        <div>
                          <label className={labelClass}>Members</label>
                          <input type="number" value={profile.discordServer?.members || 0} onChange={e => setDiscordServer('members', parseInt(e.target.value) || 0)} className={inputClass} style={inputStyle} />
                        </div>
                      </div>
                      <div>
                        <label className={labelClass}>Invite Link</label>
                        <input type="url" value={profile.discordServer?.inviteLink || ''} onChange={e => setDiscordServer('inviteLink', e.target.value)} placeholder="https://discord.gg/..." className={inputClass} style={inputStyle} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Music */}
                <div className="p-4 rounded-xl space-y-4" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="flex items-center gap-2">
                    <img src="https://cdn.simpleicons.org/spotify/white" alt="Spotify" className="w-4 h-4 opacity-60" />
                    <span className="text-white text-sm font-medium">Music Player</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className={labelClass}>Track Title</label>
                      <input type="text" value={profile.music?.title || ''} onChange={e => setMusic('title', e.target.value)} placeholder="Song name" className={inputClass} style={inputStyle} />
                    </div>
                    <div>
                      <label className={labelClass}>Artist</label>
                      <input type="text" value={profile.music?.artist || ''} onChange={e => setMusic('artist', e.target.value)} placeholder="Artist name" className={inputClass} style={inputStyle} />
                    </div>
                    <div>
                      <label className={labelClass}>Duration</label>
                      <input type="text" value={profile.music?.duration || ''} onChange={e => setMusic('duration', e.target.value)} placeholder="3:45" className={inputClass} style={inputStyle} />
                    </div>
                    <div className="col-span-2">
                      <label className={labelClass}>Album Art URL</label>
                      <input type="text" value={profile.music?.albumArt || ''} onChange={e => setMusic('albumArt', e.target.value)} placeholder="https://..." className={inputClass} style={inputStyle} />
                    </div>
                    <div className="col-span-2">
                      <label className={labelClass}>Spotify Link</label>
                      <input type="url" value={profile.spotifyUrl} onChange={e => set('spotifyUrl', e.target.value)} placeholder="https://open.spotify.com/..." className={inputClass} style={inputStyle} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* === CRYPTO TAB === */}
            {activeTab === 'crypto' && (
              <div className="space-y-6">
                <h2 className="text-white font-semibold text-base">Crypto Wallets</h2>
                <p className="text-white/35 text-xs leading-relaxed">
                  Add your crypto wallet addresses. Visitors can click to copy your address directly from your profile.
                </p>

                {/* Existing wallets */}
                {profile.cryptoWallets.length > 0 && (
                  <div className="space-y-2">
                    {profile.cryptoWallets.map((wallet, idx) => (
                      <div key={idx} className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                        <span className="text-white/60 text-xs uppercase font-bold w-8 flex-shrink-0">{wallet.type}</span>
                        <code className="flex-1 text-xs text-white/50 truncate">{wallet.address}</code>
                        <button onClick={() => removeWallet(idx)} className="text-white/20 hover:text-red-400 transition-colors flex-shrink-0">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add new wallet */}
                <div className="p-4 rounded-xl space-y-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <label className={labelClass}>Add Wallet</label>
                  <div className="flex gap-2">
                    <select
                      value={newWalletType}
                      onChange={e => setNewWalletType(e.target.value)}
                      className="px-3 py-2.5 rounded-xl text-white text-sm focus:outline-none flex-shrink-0"
                      style={{ ...inputStyle, background: 'rgba(255,255,255,0.08)', width: '90px' }}
                    >
                      {['usdt', 'ltc', 'btc', 'eth'].map(t => (
                        <option key={t} value={t} style={{ background: '#1a1a1e' }}>{t.toUpperCase()}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={newWalletAddress}
                      onChange={e => setNewWalletAddress(e.target.value)}
                      placeholder="Wallet address..."
                      className={`${inputClass} flex-1`}
                      style={inputStyle}
                      onKeyDown={e => e.key === 'Enter' && addWallet()}
                    />
                    <button
                      onClick={addWallet}
                      className="px-4 py-2.5 rounded-xl text-white text-sm transition-all flex items-center gap-1.5 flex-shrink-0"
                      style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.12)' }}
                    >
                      <Plus size={14} />
                      Add
                    </button>
                  </div>
                </div>

                {/* Preview */}
                <div className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <label className={labelClass}>Profile Preview</label>
                  <Link
                    href={`/${profile.username || 'demo'}`}
                    className="flex items-center gap-2 text-white/40 text-xs hover:text-white/60 transition-colors mt-1"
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
