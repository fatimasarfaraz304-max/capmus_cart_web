'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import BottomNav from '@/components/BottomNav'

export default function MainLayout({ children }) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) router.replace('/login')
  }, [loading, user, router])

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="text-3xl">🛒</span>
      </div>
    )
  }

  return (
    <>
      <div className="pb-[58px]">{children}</div>
      <BottomNav />
    </>
  )
}
