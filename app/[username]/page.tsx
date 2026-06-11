'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { 
  Eye, MapPin, Calendar, ThumbsUp, ThumbsDown, 
  Volume2, VolumeX, MessageCircle, ExternalLink
} from 'lucide-react'

// Mock user data - later connect to database
const mockUsers: Record<string, UserProfile> = {
  'demo': {
    username: 'demo',
    displayName: 'Demo User',
    bio: 'welcome to my profile',
    avatar: 'https://i.pravatar.cc/150?u=demo',
    banner: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1200&h=400&fit=crop',
    badges: ['verified', 'premium'],
    location: 'Poland',
    joinDate: 'June 1, 2026',
    views: 1234,
    likes: 89,
    dislikes: 2,
    socials: {
      discord: 'demo#0001',
      github: 'demo',
      email: 'demo@example.com',
      telegram: 'demo',
      website: 'https://example.com'
    },
    discordStatus: {
      username: 'demo',
      status: 'online',
      lastSeen: 'now'
    },
    discordServer: {
      name: 'Demo Server',
      icon: null,
      online: 128,
      members: 1500,
      inviteLink: 'https://discord.gg/demo'
    }
  }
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
  likes: number
  dislikes: number
  socials: {
    discord?: string
    github?: string
    email?: string
    telegram?: string
    website?: string
  }
  discordStatus?: {
    username: string
    status: 'online' | 'idle' | 'dnd' | 'offline'
    lastSeen: string
  }
  discordServer?: {
    name: string
    icon: string | null
    online: number
    members: number
    inviteLink: string
  }
}

export default function ProfilePage() {
  const params = useParams()
  const username = params.username as string
  const [user, setUser] = useState<UserProfile | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [liked, setLiked] = useState<boolean | null>(null)

  useEffect(() => {
    // First try to load from localStorage (dashboard saved data)
    const savedProfile = localStorage.getItem('profile')
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile)
      // If viewing the saved profile username OR any user, use saved data
      if (parsed.username === username || username === 'demo') {
        setUser({
          ...parsed,
          joinDate: 'June 1, 2026',
          views: 1234,
          likes: 89,
          dislikes: 2,
          badges: parsed.badges || ['verified'],
          discordStatus: {
            username: parsed.username,
            status: 'online',
            lastSeen: 'now'
          }
        })
        return
      }
    }
    // Fallback to mock data
    const userData = mockUsers[username] || mockUsers['demo']
    setUser(userData)
  }, [username])

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0a0c] flex items-center justify-center">
        <div className="text-white/50">Loading...</div>
      </div>
    )
  }

  const statusColors = {
    online: 'bg-green-500',
    idle: 'bg-yellow-500',
    dnd: 'bg-red-500',
    offline: 'bg-gray-500'
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background blur effect from banner */}
      <div 
        className="fixed inset-0 opacity-20 blur-3xl scale-125"
        style={{
          backgroundImage: `url(${user.banner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <div className="fixed inset-0 bg-black/60" />
      
      {/* Sound toggle - top left */}
      <button 
        onClick={() => setIsMuted(!isMuted)}
        className="fixed top-6 left-6 z-50 text-white/60 hover:text-white transition-colors"
      >
        {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
      </button>

      {/* Chat icon - top right */}
      <button className="fixed top-6 right-6 z-50 text-white/60 hover:text-white transition-colors">
        <MessageCircle size={24} />
      </button>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20">
        <div className="w-full max-w-2xl">
          
          {/* Banner */}
          <div className="relative h-32 md:h-40 rounded-t-2xl overflow-hidden">
            <img 
              src={user.banner} 
              alt="Banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/80 to-transparent" />
          </div>

          {/* Avatar & Info */}
          <div className="relative px-6 -mt-16">
            {/* Avatar */}
            <div className="relative inline-block">
              <div className="w-28 h-28 rounded-full border-4 border-[#0a0a0c] overflow-hidden bg-[#1a1a1e]">
                <img 
                  src={user.avatar} 
                  alt={user.displayName}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Star badge decoration */}
              <div className="absolute -top-2 -right-2 text-primary">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
            </div>

            {/* Username & badges */}
            <div className="mt-4 flex items-center gap-3">
              <h1 className="text-3xl font-bold text-white">{user.displayName}</h1>
              <div className="flex items-center gap-1.5">
                {user.badges.includes('verified') && (
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-black" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                {user.badges.includes('premium') && (
                  <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-black" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                )}
              </div>
            </div>

            {/* Bio */}
            <p className="mt-2 text-white/60">{user.bio}</p>
          </div>

          {/* Widgets row */}
          <div className="px-6 mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Discord user card */}
            {user.discordStatus && (
              <div className="bg-[#18181b]/80 backdrop-blur-sm rounded-xl p-4 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img 
                      src={user.avatar} 
                      alt={user.discordStatus.username}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-[#18181b] ${statusColors[user.discordStatus.status]}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{user.discordStatus.username}</span>
                      <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs rounded-full">haunt</span>
                    </div>
                    <p className="text-sm text-white/50">
                      {user.discordStatus.status === 'online' ? 'online' : `last seen ${user.discordStatus.lastSeen}`}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Discord server widget */}
            {user.discordServer && (
              <div className="bg-[#18181b]/80 backdrop-blur-sm rounded-xl p-4 border border-white/5 overflow-hidden">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center flex-shrink-0">
                    <img src="https://cdn.simpleicons.org/discord/white" alt="Discord" className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white truncate">{user.discordServer.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-white/50">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" />
                        {user.discordServer.online} online
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-white/30 rounded-full flex-shrink-0" />
                        {user.discordServer.members.toLocaleString()} members
                      </span>
                    </div>
                  </div>
                  <a 
                    href={user.discordServer.inviteLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-sm rounded-lg transition-colors flex items-center gap-1 flex-shrink-0"
                  >
                    Join <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Social links */}
          <div className="px-6 mt-6 flex justify-center gap-4">
            {user.socials.discord && (
              <a href={`https://discord.com/users/${user.socials.discord}`} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#18181b]/80 hover:bg-[#252528] rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all border border-white/5">
                <img src="https://cdn.simpleicons.org/discord/white" alt="Discord" className="w-5 h-5" />
              </a>
            )}
            {user.socials.github && (
              <a href={`https://github.com/${user.socials.github}`} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#18181b]/80 hover:bg-[#252528] rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all border border-white/5">
                <img src="https://cdn.simpleicons.org/github/white" alt="GitHub" className="w-5 h-5" />
              </a>
            )}
            {user.socials.email && (
              <a href={`mailto:${user.socials.email}`} className="w-12 h-12 bg-[#18181b]/80 hover:bg-[#252528] rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all border border-white/5">
                <img src="https://cdn.simpleicons.org/gmail/white" alt="Email" className="w-5 h-5" />
              </a>
            )}
            {user.socials.telegram && (
              <a href={`https://t.me/${user.socials.telegram}`} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#18181b]/80 hover:bg-[#252528] rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all border border-white/5">
                <img src="https://cdn.simpleicons.org/telegram/white" alt="Telegram" className="w-5 h-5" />
              </a>
            )}
            {user.socials.website && (
              <a href={user.socials.website} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#18181b]/80 hover:bg-[#252528] rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all border border-white/5">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="2" y1="12" x2="22" y2="12"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
              </a>
            )}
          </div>

          {/* Stats row */}
          <div className="px-6 mt-6 flex items-center justify-center gap-6 text-sm text-white/50">
            <div className="flex items-center gap-1.5">
              <Eye size={16} />
              <span>{user.views.toLocaleString()}</span>
            </div>
            <div className="w-px h-4 bg-white/20" />
            <div className="flex items-center gap-1.5">
              <MapPin size={16} />
              <span>{user.location}</span>
            </div>
            <div className="w-px h-4 bg-white/20" />
            <div className="flex items-center gap-1.5">
              <Calendar size={16} />
              <span>{user.joinDate}</span>
            </div>
            <div className="w-px h-4 bg-white/20" />
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setLiked(liked === true ? null : true)}
                className={`flex items-center gap-1 transition-colors ${liked === true ? 'text-primary' : 'hover:text-white'}`}
              >
                <ThumbsUp size={16} />
                <span>{user.likes + (liked === true ? 1 : 0)}</span>
              </button>
              <button 
                onClick={() => setLiked(liked === false ? null : false)}
                className={`flex items-center gap-1 transition-colors ${liked === false ? 'text-red-500' : 'hover:text-white'}`}
              >
                <ThumbsDown size={16} />
                <span>{user.dislikes + (liked === false ? 1 : 0)}</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
