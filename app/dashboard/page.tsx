'use client'

import { useState, useEffect } from 'react'
import { 
  User, Image, Link2, MessageSquare, Save, Eye, 
  ChevronRight, Check, X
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
  socials: {
    discord: string
    github: string
    email: string
    telegram: string
    website: string
  }
  discordServer: {
    name: string
    online: number
    members: number
    inviteLink: string
  } | null
}

const defaultProfile: ProfileData = {
  username: 'demo',
  displayName: 'Demo User',
  bio: 'welcome to my profile',
  avatar: 'https://i.pravatar.cc/150?u=demo',
  banner: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1200&h=400&fit=crop',
  badges: ['verified'],
  location: 'Poland',
  socials: {
    discord: '',
    github: '',
    email: '',
    telegram: '',
    website: ''
  },
  discordServer: null
}

type TabType = 'profile' | 'socials' | 'widgets'

export default function DashboardPage() {
  const [profile, setProfile] = useState<ProfileData>(defaultProfile)
  const [activeTab, setActiveTab] = useState<TabType>('profile')
  const [saved, setSaved] = useState(false)
  const [hasDiscordServer, setHasDiscordServer] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('profile')
    if (saved) {
      const parsed = JSON.parse(saved)
      setProfile(parsed)
      setHasDiscordServer(!!parsed.discordServer)
    }
  }, [])

  const handleSave = () => {
    // Save to localStorage (later: save to database)
    const dataToSave = {
      ...profile,
      discordServer: hasDiscordServer ? profile.discordServer : null
    }
    localStorage.setItem('profile', JSON.stringify(dataToSave))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const updateProfile = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }))
  }

  const updateSocial = (platform: string, value: string) => {
    setProfile(prev => ({
      ...prev,
      socials: { ...prev.socials, [platform]: value }
    }))
  }

  const updateDiscordServer = (field: string, value: string | number) => {
    setProfile(prev => ({
      ...prev,
      discordServer: {
        name: prev.discordServer?.name || '',
        online: prev.discordServer?.online || 0,
        members: prev.discordServer?.members || 0,
        inviteLink: prev.discordServer?.inviteLink || '',
        [field]: value
      }
    }))
  }

  const tabs = [
    { id: 'profile' as const, label: 'Profile', icon: User },
    { id: 'socials' as const, label: 'Social Links', icon: Link2 },
    { id: 'widgets' as const, label: 'Widgets', icon: MessageSquare },
  ]

  return (
    <div className="min-h-screen bg-[#0d0d0f] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d0d0f]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-xl font-bold text-white">
              yourname.gg
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-white/60">Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <Link 
              href={`/${profile.username}`}
              className="px-4 py-2 text-sm text-white/60 hover:text-white transition-colors flex items-center gap-2"
            >
              <Eye size={16} />
              Preview
            </Link>
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-primary text-black font-medium rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
              {saved ? <Check size={16} /> : <Save size={16} />}
              {saved ? 'Saved!' : 'Save'}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar */}
          <div className="space-y-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
                  activeTab === tab.id 
                    ? 'bg-white/10 text-white' 
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
                <ChevronRight size={16} className="ml-auto opacity-50" />
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="bg-[#141416] rounded-2xl border border-white/5 p-6">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-semibold mb-6">Profile Settings</h2>
                  
                  {/* Banner Preview */}
                  <div className="mb-6">
                    <label className="block text-sm text-white/60 mb-2">Banner</label>
                    <div className="relative h-32 rounded-xl overflow-hidden bg-white/5">
                      {profile.banner && (
                        <img 
                          src={profile.banner} 
                          alt="Banner" 
                          className="w-full h-full object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        <Image size={24} className="text-white/80" />
                      </div>
                    </div>
                    <input
                      type="text"
                      value={profile.banner}
                      onChange={(e) => updateProfile('banner', e.target.value)}
                      placeholder="Banner URL"
                      className="mt-2 w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                    />
                  </div>

                  {/* Avatar Preview */}
                  <div className="mb-6">
                    <label className="block text-sm text-white/60 mb-2">Avatar</label>
                    <div className="flex items-center gap-4">
                      <div className="relative w-20 h-20 rounded-full overflow-hidden bg-white/5">
                        {profile.avatar && (
                          <img 
                            src={profile.avatar} 
                            alt="Avatar" 
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <input
                        type="text"
                        value={profile.avatar}
                        onChange={(e) => updateProfile('avatar', e.target.value)}
                        placeholder="Avatar URL"
                        className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                      />
                    </div>
                  </div>

                  {/* Username */}
                  <div className="mb-6">
                    <label className="block text-sm text-white/60 mb-2">Username</label>
                    <div className="flex items-center">
                      <span className="px-4 py-2.5 bg-white/5 border border-white/10 border-r-0 rounded-l-lg text-white/40">
                        yourname.gg/
                      </span>
                      <input
                        type="text"
                        value={profile.username}
                        onChange={(e) => updateProfile('username', e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, ''))}
                        placeholder="username"
                        className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-r-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                      />
                    </div>
                  </div>

                  {/* Display Name */}
                  <div className="mb-6">
                    <label className="block text-sm text-white/60 mb-2">Display Name</label>
                    <input
                      type="text"
                      value={profile.displayName}
                      onChange={(e) => updateProfile('displayName', e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                    />
                  </div>

                  {/* Bio */}
                  <div className="mb-6">
                    <label className="block text-sm text-white/60 mb-2">Bio</label>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => updateProfile('bio', e.target.value)}
                      placeholder="Tell something about yourself..."
                      rows={3}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 resize-none"
                    />
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Location</label>
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) => updateProfile('location', e.target.value)}
                      placeholder="Your location"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Socials Tab */}
            {activeTab === 'socials' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold mb-6">Social Links</h2>
                
                {/* Discord */}
                <div>
                  <label className="block text-sm text-white/60 mb-2 flex items-center gap-2">
                    <img src="https://cdn.simpleicons.org/discord/white" alt="Discord" className="w-4 h-4" />
                    Discord Username
                  </label>
                  <input
                    type="text"
                    value={profile.socials.discord}
                    onChange={(e) => updateSocial('discord', e.target.value)}
                    placeholder="username#0000"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                  />
                </div>

                {/* GitHub */}
                <div>
                  <label className="block text-sm text-white/60 mb-2 flex items-center gap-2">
                    <img src="https://cdn.simpleicons.org/github/white" alt="GitHub" className="w-4 h-4" />
                    GitHub Username
                  </label>
                  <input
                    type="text"
                    value={profile.socials.github}
                    onChange={(e) => updateSocial('github', e.target.value)}
                    placeholder="username"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm text-white/60 mb-2 flex items-center gap-2">
                    <img src="https://cdn.simpleicons.org/gmail/white" alt="Email" className="w-4 h-4" />
                    Email
                  </label>
                  <input
                    type="email"
                    value={profile.socials.email}
                    onChange={(e) => updateSocial('email', e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                  />
                </div>

                {/* Telegram */}
                <div>
                  <label className="block text-sm text-white/60 mb-2 flex items-center gap-2">
                    <img src="https://cdn.simpleicons.org/telegram/white" alt="Telegram" className="w-4 h-4" />
                    Telegram Username
                  </label>
                  <input
                    type="text"
                    value={profile.socials.telegram}
                    onChange={(e) => updateSocial('telegram', e.target.value)}
                    placeholder="username"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                  />
                </div>

                {/* Website */}
                <div>
                  <label className="block text-sm text-white/60 mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="2" y1="12" x2="22" y2="12"/>
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                    </svg>
                    Website
                  </label>
                  <input
                    type="url"
                    value={profile.socials.website}
                    onChange={(e) => updateSocial('website', e.target.value)}
                    placeholder="https://yourwebsite.com"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                  />
                </div>
              </div>
            )}

            {/* Widgets Tab */}
            {activeTab === 'widgets' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold mb-6">Widgets</h2>
                
                {/* Discord Server Widget */}
                <div className="p-5 bg-white/5 rounded-xl border border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <img src="https://cdn.simpleicons.org/discord/white" alt="Discord" className="w-5 h-5" />
                      <span className="font-medium">Discord Server</span>
                    </div>
                    <button
                      onClick={() => setHasDiscordServer(!hasDiscordServer)}
                      className={`w-12 h-6 rounded-full transition-colors ${hasDiscordServer ? 'bg-primary' : 'bg-white/20'}`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full transition-transform ${hasDiscordServer ? 'translate-x-6' : 'translate-x-0.5'}`} />
                    </button>
                  </div>

                  {hasDiscordServer && (
                    <div className="space-y-4 pt-4 border-t border-white/10">
                      <div>
                        <label className="block text-sm text-white/60 mb-2">Server Name</label>
                        <input
                          type="text"
                          value={profile.discordServer?.name || ''}
                          onChange={(e) => updateDiscordServer('name', e.target.value)}
                          placeholder="My Server"
                          className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-white/60 mb-2">Online Members</label>
                          <input
                            type="number"
                            value={profile.discordServer?.online || 0}
                            onChange={(e) => updateDiscordServer('online', parseInt(e.target.value) || 0)}
                            placeholder="0"
                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-white/60 mb-2">Total Members</label>
                          <input
                            type="number"
                            value={profile.discordServer?.members || 0}
                            onChange={(e) => updateDiscordServer('members', parseInt(e.target.value) || 0)}
                            placeholder="0"
                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm text-white/60 mb-2">Invite Link</label>
                        <input
                          type="url"
                          value={profile.discordServer?.inviteLink || ''}
                          onChange={(e) => updateDiscordServer('inviteLink', e.target.value)}
                          placeholder="https://discord.gg/invite"
                          className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* More widgets coming soon */}
                <div className="p-5 bg-white/5 rounded-xl border border-white/10 border-dashed">
                  <div className="text-center text-white/40">
                    <p className="text-sm">More widgets coming soon...</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
