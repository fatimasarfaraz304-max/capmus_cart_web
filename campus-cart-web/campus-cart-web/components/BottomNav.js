'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [
  { href: '/', emoji: '🏠', label: 'Home' },
  { href: '/browse', emoji: '🔍', label: 'Browse' },
  { href: '/sell', emoji: '+', label: 'Sell', isSell: true },
  { href: '/chats', emoji: '💬', label: 'Chats' },
  { href: '/profile', emoji: '👤', label: 'Profile' },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 mx-auto max-w-app bg-white border-t-[1.5px] border-cc-border pt-1 pb-[6px] h-[58px] flex items-center">
      <div className="flex w-full items-center justify-around">
        {TABS.map(tab => {
          const focused = tab.href === '/' ? pathname === '/' : pathname.startsWith(tab.href)

          if (tab.isSell) {
            return (
              <Link key={tab.href} href={tab.href} className="flex flex-col items-center -mt-[18px]">
                <span className="w-11 h-11 rounded-[14px] bg-cc-primary flex items-center justify-center text-white text-2xl">
                  +
                </span>
              </Link>
            )
          }

          return (
            <Link key={tab.href} href={tab.href} className="flex flex-col items-center gap-0.5 px-2">
              <span className={focused ? 'text-xl' : 'text-lg'}>{tab.emoji}</span>
              <span className={`text-[9px] ${focused ? 'text-cc-primary font-semibold' : 'text-[#FFCCBC] font-normal'}`}>
                {tab.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
