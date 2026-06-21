'use client'

import { useState, useRef, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useMessages } from '@/hooks/useMessages'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'

export default function ChatPage() {
  const { id: conversationId } = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const { messages, sendMessage } = useMessages(conversationId)
  const [text, setText] = useState('')
  const [conversation, setConversation] = useState(null)
  const bottomRef = useRef(null)

  // The web app only has the conversation id in the URL, so the listing
  // and other-user details are fetched here instead of being passed as
  // navigation params (as they were on the React Native side).
  useEffect(() => {
    if (!conversationId) return
    supabase
      .from('conversations')
      .select(`
        *,
        listing:listings(id, title, price, status),
        buyer:profiles!conversations_buyer_id_fkey(id, full_name, avatar_url),
        seller:profiles!conversations_seller_id_fkey(id, full_name, avatar_url)
      `)
      .eq('id', conversationId)
      .single()
      .then(({ data }) => setConversation(data))
  }, [conversationId])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  async function handleSend(e) {
    e.preventDefault()
    const content = text.trim()
    if (!content) return
    setText('')
    await sendMessage(user.id, content)
  }

  const otherUser = conversation && user
    ? (conversation.buyer_id === user.id ? conversation.seller : conversation.buyer)
    : null
  const listing = conversation?.listing

  return (
    <div className="flex flex-col min-h-screen">
      {/* Nav */}
      <div className="bg-cc-primary flex items-center gap-2 px-4 py-2">
        <button onClick={() => router.back()} className="w-[30px] h-[30px] rounded-ccsm bg-white/20 flex items-center justify-center text-white">←</button>
        <div className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center">
          <span className="text-[11px] font-semibold text-white">{otherUser?.full_name?.slice(0, 2).toUpperCase()}</span>
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-white">{otherUser?.full_name}</p>
          <p className="text-[9px] text-white/60 mt-px"><span className="text-[#CFFF04]">●</span> Online</p>
        </div>
        <button className="w-[30px] h-[30px] rounded-ccsm bg-white/20 flex items-center justify-center text-white">⋯</button>
      </div>

      {/* Listing pill */}
      {listing && (
        <button
          onClick={() => router.push(`/listing/${listing.id}`)}
          className="bg-cc-primaryBg mx-4 my-2 rounded-ccmd p-2 flex items-center gap-2 border-[1.5px] border-cc-primaryBorder text-left"
        >
          <span className="text-xl">📦</span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-cc-primaryDark">{listing.title}</p>
            <p className="text-[10px] text-cc-primary mt-px">Rs {listing.price?.toLocaleString()} · {listing.status}</p>
          </div>
          <span className="ml-auto text-lg text-cc-primary">›</span>
        </button>
      )}

      {/* Messages */}
      <div className="flex-1 p-4 flex flex-col gap-2">
        {messages.length === 0 && (
          <div className="flex flex-col items-center pt-16">
            <p className="text-base font-medium text-cc-textMuted">No messages yet</p>
            <p className="text-sm text-cc-textLight mt-1">Say hi and ask about the listing</p>
          </div>
        )}
        {messages.map(m => {
          const isMine = m.sender_id === user?.id
          return (
            <div key={m.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-2 rounded-ccmd ${isMine ? 'bg-cc-primary rounded-br-[4px]' : 'bg-white border-[1.5px] border-cc-border rounded-bl-[4px]'}`}>
                <p className={`text-sm leading-[19px] ${isMine ? 'text-white' : 'text-cc-textDark'}`}>{m.content}</p>
                <p className={`text-[9px] mt-[3px] ${isMine ? 'text-white/60 text-right' : 'text-cc-textLight'}`}>
                  {new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="flex gap-2 p-2 bg-white border-t-[1.5px] border-cc-border items-end sticky bottom-[58px]">
        <textarea
          className="flex-1 bg-cc-bg border-[1.5px] border-cc-border rounded-full px-4 py-2 text-sm text-cc-textDark outline-none focus:border-cc-primary resize-none max-h-[100px]"
          placeholder="Type a message..."
          value={text}
          onChange={e => setText(e.target.value)}
          rows={1}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleSend(e)
            }
          }}
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-sm ${text.trim() ? 'bg-cc-primary' : 'bg-cc-border'}`}
        >
          ➤
        </button>
      </form>
    </div>
  )
}
