'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useListings } from '@/hooks/useListings'

const MENU = [
  { icon: '🏷️', label: 'My listings', sub: count => `${count} active`, href: '/profile/listings', bg: 'bg-cc-primaryBg' },
  { icon: '🛍️', label: 'My purchases', sub: () => 'View order history', href: '/profile/purchases', bg: 'bg-cc-successBg' },
  { icon: '📥', label: 'Digital downloads', sub: () => 'Files you bought', href: '/profile/downloads', bg: 'bg-cc-infoBg' },
  { icon: '🔔', label: 'Notifications', sub: () => 'University + marketplace', href: '/notices', bg: 'bg-cc-warningBg' },
  { icon: '⚙️', label: 'Settings', sub: () => 'Account & preferences', href: '/profile/settings', bg: 'bg-cc-bgMuted' },
]

export default function ProfilePage() {
  const { profile, signOut } = useAuth()
  const router = useRouter()
  const { listings } = useListings({ seller_id: profile?.id })
  const activeCount = listings.filter(l => l.status === 'available').length

  async function handleSignOut() {
    if (confirm('Sign out — are you sure?')) {
      await signOut()
      router.push('/login')
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="bg-cc-primary px-6 pt-6 pb-10 flex flex-col items-center">
        <div className="w-[60px] h-[60px] rounded-full bg-white/[0.22] flex items-center justify-center mb-2">
          <span className="text-xl font-semibold text-white">
            {profile?.full_name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
          </span>
        </div>
        <p className="text-lg font-semibold text-white">{profile?.full_name}</p>
        <p className="text-[10px] text-white/60 mt-0.5">{profile?.email}</p>
        {profile?.is_verified && (
          <span className="mt-2 bg-white/[0.15] rounded-full py-1 px-3 text-[10px] text-white/85 font-medium">
            ✓ Verified CUST student
          </span>
        )}
      </div>

      {/* Stats */}
      <div className="flex bg-white rounded-ccmd border-[1.5px] border-cc-border mx-4 -mt-4">
        {[
          { label: 'Listings', val: activeCount },
          { label: 'Rating', val: profile?.rating ? profile.rating.toFixed(1) : '—' },
          { label: 'Sales', val: profile?.total_sales ?? 0 },
        ].map((st, i) => (
          <div key={st.label} className={`flex-1 flex flex-col items-center py-3 ${i < 2 ? 'border-r-[1.5px] border-cc-border' : ''}`}>
            <p className="text-xl font-semibold text-cc-primary">{st.val}</p>
            <p className="text-[10px] text-cc-textMuted mt-0.5">{st.label}</p>
          </div>
        ))}
      </div>

      {/* Menu */}
      <div className="mt-4 mx-4">
        {MENU.map(item => (
          <button
            key={item.label}
            onClick={() => router.push(item.href)}
            className="w-full flex items-center gap-2 py-2 border-b-[1.5px] border-[#FFF3E0] text-left"
          >
            <div className={`w-[34px] h-[34px] rounded-ccsm flex items-center justify-center ${item.bg}`}>
              <span className="text-base">{item.icon}</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-cc-textDark">{item.label}</p>
              <p className="text-[10px] text-cc-textMuted mt-px">{item.sub(activeCount)}</p>
            </div>
            <span className="text-xl text-cc-primaryBorder">›</span>
          </button>
        ))}

        <button onClick={handleSignOut} className="w-full flex items-center gap-2 py-2 border-b-[1.5px] border-[#FFF3E0] text-left">
          <div className="w-[34px] h-[34px] rounded-ccsm flex items-center justify-center bg-[#FCE4EC]">
            <span className="text-base">🚪</span>
          </div>
          <p className="text-sm font-medium text-cc-danger">Sign out</p>
          <span className="ml-auto text-xl text-cc-primaryBorder">›</span>
        </button>
      </div>

      <p className="text-center text-[10px] text-cc-textLight p-5">Campus Cart v1.0 · CUST Islamabad</p>
    </div>
  )
}
