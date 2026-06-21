'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useConversations } from '@/hooks/useMessages'

export default function ChatsListPage() {
  const { user } = useAuth()
  const { conversations, loading } = useConversations(user?.id)
  const router = useRouter()

  return (
    <div>
      <div className="bg-cc-primary p-4">
        <p className="text-lg font-semibold text-white">Chats</p>
      </div>

      {!loading && conversations.length === 0 && (
        <div className="flex flex-col items-center pt-16 gap-2">
          <span className="text-5xl">💬</span>
          <p className="text-lg font-medium text-cc-textMuted">No chats yet</p>
          <p className="text-sm text-cc-textLight text-center">Message a seller to start negotiating</p>
        </div>
      )}

      <div className="px-4">
        {conversations.map(item => {
          const other = item.buyer_id === user.id ? item.seller : item.buyer
          const lastMsg = item.messages?.[item.messages.length - 1]
          return (
            <button
              key={item.id}
              onClick={() => router.push(`/chats/${item.id}`)}
              className="w-full flex items-center gap-2 py-2 border-b-[1.5px] border-[#FFF3E0] text-left"
            >
              <div className="w-11 h-11 rounded-full bg-cc-primaryBg flex items-center justify-center shrink-0">
                <span className="text-sm font-semibold text-cc-primary">{other?.full_name?.slice(0, 2).toUpperCase()}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-cc-textDark truncate">{other?.full_name}</p>
                <p className="text-[10px] text-cc-primary mt-px truncate">{item.listing?.title}</p>
                <p className="text-[10px] text-cc-textMuted mt-0.5 truncate">{lastMsg?.content || 'No messages yet'}</p>
              </div>
              <div className="shrink-0">
                <p className="text-sm font-semibold text-cc-primary">Rs {item.listing?.price?.toLocaleString()}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
