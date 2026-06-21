'use client'

import { useRouter, useParams } from 'next/navigation'
import Image from 'next/image'
import { useListing } from '@/hooks/useListings'
import { getOrCreateConversation } from '@/hooks/useMessages'
import { useAuth } from '@/hooks/useAuth'
import { CATEGORY_META } from '@/components/ListingCard'

export default function ListingDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const { listing, loading } = useListing(id)
  const { user } = useAuth()

  const isOwner = user?.id === listing?.seller_id

  async function handleMessage() {
    const convId = await getOrCreateConversation(listing.id, user.id, listing.seller_id)
    router.push(`/chats/${convId}`)
  }

  if (loading || !listing) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-cc-textMuted">Loading...</p>
      </div>
    )
  }

  const meta = CATEGORY_META[listing.category] || CATEGORY_META.other

  return (
    <div className="pb-24">
      {/* Nav */}
      <div className="bg-cc-primary flex items-center justify-between px-4 py-2">
        <button onClick={() => router.back()} className="w-8 h-8 rounded-ccsm bg-white/20 flex items-center justify-center text-white text-lg">←</button>
        <p className="text-sm font-semibold text-white">Listing detail</p>
        <button className="w-8 h-8 rounded-ccsm bg-white/20 flex items-center justify-center text-white text-lg">♡</button>
      </div>

      {/* Image */}
      <div className={`h-[220px] flex items-center justify-center relative ${meta.bg}`}>
        {listing.images?.length > 0 ? (
          <Image src={listing.images[0]} alt={listing.title} fill className="object-cover" />
        ) : (
          <span className="text-7xl">{meta.icon}</span>
        )}
      </div>

      <div className="p-4">
        <h1 className="text-lg font-semibold text-cc-textDark">{listing.title}</h1>
        <p className="text-2xl font-bold text-cc-primary mt-1">Rs {listing.price?.toLocaleString()}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mt-2">
          <span className={`py-0.5 px-2 rounded-ccsm text-[10px] font-medium ${meta.bg} ${meta.text}`}>{listing.category}</span>
          <span className="py-0.5 px-2 rounded-ccsm text-[10px] font-medium bg-white border-[1.5px] border-cc-border text-cc-textMuted">{listing.condition}</span>
          {listing.tags?.map(t => (
            <span key={t} className="py-0.5 px-2 rounded-ccsm text-[10px] font-medium bg-white border-[1.5px] border-cc-border text-cc-textMuted">{t}</span>
          ))}
        </div>

        {/* Seller */}
        <div className="bg-white rounded-ccmd border-[1.5px] border-cc-border p-2 flex items-center gap-2 mt-4">
          <div className="w-9 h-9 rounded-full bg-cc-primaryBg flex items-center justify-center shrink-0">
            <span className="text-xs font-semibold text-cc-primary">{listing.seller?.full_name?.slice(0, 2).toUpperCase()}</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-cc-textDark">{listing.seller?.full_name}</p>
            <p className="text-[10px] text-cc-textMuted mt-px">
              ⭐ {listing.seller?.rating?.toFixed(1)} · {listing.seller?.total_sales} sales {listing.seller?.is_verified ? '✓' : ''}
            </p>
          </div>
          <span className="bg-cc-primaryBg py-1 px-2 rounded-ccsm text-[10px] font-semibold text-cc-primaryDark">View profile</span>
        </div>

        {/* Description */}
        <div className="bg-white rounded-ccmd border-[1.5px] border-cc-border p-2 mt-2">
          <p className="text-sm text-cc-textBody leading-5">{listing.description}</p>
        </div>

        {/* Availability */}
        <div className="flex items-center gap-1 mt-2">
          <span className={`w-2 h-2 rounded-full ${listing.status === 'available' ? 'bg-cc-success' : 'bg-cc-danger'}`} />
          <span className={`text-sm font-semibold ${listing.status === 'available' ? 'text-cc-success' : 'text-cc-danger'}`}>
            {listing.status === 'available' ? 'Available' : 'Sold'}
          </span>
          {listing.meetup_spot && <span className="text-sm text-cc-textMuted">  ·  {listing.meetup_spot}</span>}
        </div>
      </div>

      {/* Actions */}
      {!isOwner && listing.status === 'available' && (
        <div className="fixed bottom-[58px] left-0 right-0 mx-auto max-w-app flex gap-2 p-4 bg-white border-t-[1.5px] border-cc-border">
          <button onClick={handleMessage} className="flex-1 p-3 rounded-ccmd bg-cc-primaryBg text-cc-primaryDark text-sm font-semibold">
            💬  Message
          </button>
          <button onClick={handleMessage} className="flex-1 p-3 rounded-ccmd bg-cc-primary text-white text-sm font-semibold">
            🛒  Buy now
          </button>
        </div>
      )}
    </div>
  )
}
