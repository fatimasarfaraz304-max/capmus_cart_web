'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'

const DEPARTMENTS = ['CS', 'SE', 'EE', 'ME', 'BBA', 'MBA', 'Other']

const FIELDS = [
  { label: 'Full name *', key: 'fullName', placeholder: 'Muhammad Ali' },
  { label: 'University email *', key: 'email', placeholder: 'ali@cust.edu.pk', type: 'email' },
  { label: 'Student ID *', key: 'studentId', placeholder: 'F2024-012' },
  { label: 'Password *', key: 'password', placeholder: 'Min 6 characters', type: 'password' },
]

export default function SignupPage() {
  const { signUp } = useAuth()
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '', fullName: '', studentId: '', department: 'CS', semester: '1' })
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  function update(key, val) { setForm(f => ({ ...f, [key]: val })) }

  async function handleSignup(e) {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')
    if (!form.email || !form.password || !form.fullName || !form.studentId) {
      return setErrorMsg('Please fill all required fields')
    }
    setLoading(true)
    const { error } = await signUp(form)
    setLoading(false)
    if (error) setErrorMsg(error.message)
    else setSuccessMsg('Check your email — we sent a verification link to your university email.')
  }

  return (
    <div className="min-h-screen px-5 py-6">
      <button onClick={() => router.back()} className="mb-6 text-cc-primary text-sm font-medium">
        ← Back
      </button>

      <h1 className="text-2xl font-semibold text-cc-textDark">Create account</h1>
      <p className="text-sm text-cc-textMuted mt-1 mb-6">Only CUST students can join</p>

      <form onSubmit={handleSignup} className="flex flex-col gap-4">
        {FIELDS.map(f => (
          <div key={f.key}>
            <label className="text-sm font-medium text-cc-textDark mb-1 block">{f.label}</label>
            <input
              type={f.type || 'text'}
              className="w-full bg-white border-[1.5px] border-cc-border rounded-ccmd p-3 text-sm text-cc-textDark placeholder:text-cc-textLight outline-none focus:border-cc-primary"
              placeholder={f.placeholder}
              value={form[f.key]}
              onChange={e => update(f.key, e.target.value)}
              autoCapitalize={f.key === 'email' ? 'none' : 'words'}
            />
          </div>
        ))}

        <div>
          <label className="text-sm font-medium text-cc-textDark mb-1 block">Department</label>
          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS.map(d => (
              <button
                type="button"
                key={d}
                onClick={() => update('department', d)}
                className={`py-1.5 px-3 rounded-full border-[1.5px] text-sm ${
                  form.department === d
                    ? 'bg-cc-primary border-cc-primary text-white font-medium'
                    : 'bg-white border-cc-border text-cc-textMuted'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {errorMsg && <p className="text-sm text-cc-danger">{errorMsg}</p>}
        {successMsg && <p className="text-sm text-cc-success">{successMsg}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-cc-primary rounded-ccmd p-3 text-center mt-2 text-white text-sm font-semibold disabled:opacity-60"
        >
          {loading ? 'Creating account...' : 'Create account'}
        </button>

        <Link href="/login" className="text-center text-sm text-cc-textMuted">
          Already have an account? <span className="text-cc-primary font-semibold">Sign in</span>
        </Link>
      </form>
    </div>
  )
}
