'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useListings } from '@/hooks/useListings'
import ListingCard from '@/components/ListingCard'
import NoticeStrip from '@/components/NoticeStrip'
import AdBanner from '@/components/AdBanner'

const CATEGORIES = [
  { key: null, label: 'All' },
  { key: 'books', label: 'Books' },
  { key: 'digital', label: 'Digital' },
  { key: 'electronics', label: 'Electronics' },
  { key: 'clothing', label: 'Clothing' },
  { key: 'other', label: 'Other' },
]

export default function HomePage() {
  const router = useRouter()
  const [category, setCategory] = useState(null)
  const [search, setSearch] = useState('')
  const { listings, loading, refetch } = useListings({ category, search })

  return (
    <div>
      {/* Header */}
      <div className="bg-cc-primary flex items-center justify-between px-4 py-2 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-[34px] h-[34px] bg-white rounded-ccsm flex items-center justify-center">
            <span className="text-lg">🛒</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Campus Cart</p>
            <p className="text-[9px] text-white/60 mt-px">CUST Islamabad</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => router.push('/notices')} className="w-8 h-8 rounded-ccsm bg-white/20 flex items-center justify-center">
            <span className="text-base">🔔</span>
          </button>
          <button onClick={() => router.push('/chats')} className="w-8 h-8 rounded-ccsm bg-white/20 flex items-center justify-center">
            <span className="text-base">💬</span>
          </button>
        </div>
      </div>

      {/* Search bar */}
      <div className="bg-cc-primary px-4 pb-4">
        <div className="bg-white rounded-ccmd flex items-center gap-2 px-3 py-2 border-[1.5px] border-cc-border">
          <span className="text-sm">🔍</span>
          <input
            className="flex-1 text-sm text-cc-textDark outline-none placeholder:text-cc-textLight"
            placeholder="Books, notes, gadgets..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search.length > 0 && (
            <button onClick={() => setSearch('')} className="text-cc-textMuted text-lg leading-none">×</button>
          )}
        </div>
      </div>

      {/* Category pills */}
      <div className="bg-cc-bg flex gap-2 px-4 py-2 overflow-x-auto no-scrollbar">
        {CATEGORIES.map(c => (
          <button
            key={String(c.key)}
            onClick={() => setCategory(c.key)}
            className={`shrink-0 py-1.5 px-4 rounded-full border-[1.5px] text-[10px] font-medium ${
              category === c.key
                ? 'bg-cc-primary border-cc-primary text-white'
                : 'bg-white border-cc-primaryBorder text-cc-primary'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <NoticeStrip onClick={() => router.push('/notices')} />
      <AdBanner />

      <div className="flex items-center justify-between px-4 pb-2 pt-1">
        <p className="text-sm font-semibold text-cc-textDark">Fresh listings</p>
        <span className="text-xs text-cc-primary font-medium">See all</span>
      </div>

      {/* Listings grid */}
      {loading ? (
        <p className="text-center text-cc-textMuted py-10">Loading...</p>
      ) : listings.length === 0 ? (
        <div className="flex flex-col items-center pt-10">
          <p className="text-base font-medium text-cc-textMuted">No listings found</p>
          <p className="text-sm text-cc-textLight mt-1">Be the first to post something!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2 px-4 pb-10">
          {listings.map(item => (
            <ListingCard key={item.id} listing={item} onClick={() => router.push(`/listing/${item.id}`)} />
          ))}
        </div>
      )}
    </div>
  )
}
