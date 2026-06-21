'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

const TYPE_META = {
  urgent:  { icon: '⚠️', bg: 'bg-cc-dangerBg' },
  exam:    { icon: '📅', bg: 'bg-cc-infoBg' },
  fee:     { icon: '💳', bg: 'bg-cc-warningBg' },
  event:   { icon: '🏆', bg: 'bg-cc-successBg' },
  general: { icon: '📢', bg: 'bg-cc-primaryBg' },
}

function timeAgo(date) {
  const diff = Date.now() - new Date(date)
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export default function NoticesPage() {
  const router = useRouter()
  const [notices, setNotices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('notices').select('*').order('created_at', { ascending: false })
      .then(({ data }) => { setNotices(data || []); setLoading(false) })
  }, [])

  return (
    <div>
      <div className="bg-cc-primary flex items-center justify-between px-4 py-2">
        <button onClick={() => router.back()} className="w-8 h-8 rounded-ccsm bg-white/20 flex items-center justify-center text-white text-lg">←</button>
        <p className="text-sm font-semibold text-white">University notices</p>
        <div className="w-8" />
      </div>

      {!loading && notices.length === 0 && (
        <p className="text-center text-cc-textMuted pt-10">No notices yet</p>
      )}

      <div className="px-4">
        {notices.map(item => {
          const meta = TYPE_META[item.type] || TYPE_META.general
          return (
            <div key={item.id} className="flex items-start gap-2 py-2 border-b-[1.5px] border-[#FFF3E0]">
              <div className={`w-[38px] h-[38px] rounded-ccmd flex items-center justify-center shrink-0 ${meta.bg}`}>
                <span className="text-lg">{meta.icon}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-cc-textDark">{item.title}</p>
                <p className="text-[13px] text-cc-textMuted mt-0.5 leading-[18px]">{item.body}</p>
                <p className="text-[10px] text-cc-textLight mt-[3px]">{timeAgo(item.created_at)}</p>
              </div>
              {!item.is_read && <span className="w-2 h-2 rounded-full bg-cc-primary mt-1" />}
            </div>
          )
        })}
      </div>
    </div>
  )
}
