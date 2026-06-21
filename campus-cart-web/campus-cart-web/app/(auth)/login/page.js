'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'

export default function LoginPage() {
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  async function handleLogin(e) {
    e.preventDefault()
    setErrorMsg('')
    if (!email || !password) return setErrorMsg('Please fill all fields')
    setLoading(true)
    const { error } = await signIn({ email, password })
    if (error) setErrorMsg(error.message)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col justify-center px-5 py-8">
      <div className="flex flex-col items-center mb-7">
        <div className="w-[72px] h-[72px] rounded-ccxl bg-cc-primary flex items-center justify-center mb-3">
          <span className="text-4xl">🛒</span>
        </div>
        <h1 className="text-[28px] font-semibold text-cc-textDark">Campus Cart</h1>
        <p className="text-sm text-cc-textMuted mt-1">CUST Islamabad marketplace</p>
      </div>

      <form onSubmit={handleLogin} className="flex flex-col gap-2">
        <div>
          <label className="text-sm font-medium text-cc-textDark mb-0.5 block">University email</label>
          <input
            type="email"
            className="w-full bg-white border-[1.5px] border-cc-border rounded-ccmd p-3 text-sm text-cc-textDark placeholder:text-cc-textLight outline-none focus:border-cc-primary"
            placeholder="yourname@cust.edu.pk"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoCapitalize="none"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-cc-textDark mb-0.5 block">Password</label>
          <input
            type="password"
            className="w-full bg-white border-[1.5px] border-cc-border rounded-ccmd p-3 text-sm text-cc-textDark placeholder:text-cc-textLight outline-none focus:border-cc-primary"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        {errorMsg && <p className="text-sm text-cc-danger">{errorMsg}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-cc-primary rounded-ccmd p-3 text-center mt-2 text-white text-sm font-semibold disabled:opacity-60"
        >
          {loading ? 'Signing in...' : 'Sign in'}
        </button>

        <Link href="/signup" className="text-center mt-3 text-sm text-cc-textMuted">
          Don&apos;t have an account? <span className="text-cc-primary font-semibold">Sign up</span>
        </Link>
      </form>
    </div>
  )
}
