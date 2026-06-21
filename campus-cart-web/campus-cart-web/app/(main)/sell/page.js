'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { createListing } from '@/hooks/useListings'

const CATEGORIES = ['books', 'digital', 'electronics', 'clothing', 'accessories', 'other']
const CONDITIONS = ['new', 'good', 'fair', 'poor']

export default function SellPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [form, setForm] = useState({
    title: '', description: '', price: '', category: 'books',
    condition: 'good', meetup_spot: '', tags: ''
  })
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  function update(k, v) { setForm(f => ({ ...f, [k]: v })) }

  async function handlePost(e) {
    e.preventDefault()
    setErrorMsg('')
    if (!form.title || !form.price || !form.description) {
      return setErrorMsg('Please fill title, price and description')
    }
    setLoading(true)
    const { error } = await createListing({
      seller_id: user.id,
      title: form.title,
      description: form.description,
      price: parseFloat(form.price),
      category: form.category,
      condition: form.condition,
      meetup_spot: form.meetup_spot,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      status: 'available',
      images: [],
    })
    setLoading(false)
    if (error) setErrorMsg(error.message)
    else router.push('/')
  }

  return (
    <div>
      <div className="bg-cc-primary flex items-center justify-between px-4 py-2">
        <button onClick={() => router.back()} className="w-8 h-8 rounded-ccsm bg-white/20 flex items-center justify-center text-white">✕</button>
        <p className="text-sm font-semibold text-white">New listing</p>
        <div className="w-8" />
      </div>

      <form onSubmit={handlePost} className="p-4 flex flex-col gap-4">
        <div className="bg-white rounded-ccmd border-2 border-dashed border-cc-border h-[100px] flex flex-col items-center justify-center gap-1 text-cc-textMuted cursor-pointer">
          <span className="text-3xl">📷</span>
          <span className="text-sm font-medium">Add photos</span>
          <span className="text-[10px] text-cc-textLight">Up to 4 photos</span>
        </div>

        <div>
          <label className="text-sm font-medium text-cc-textDark mb-1 block">Title *</label>
          <input
            className="w-full bg-white border-[1.5px] border-cc-border rounded-ccmd p-2 text-sm text-cc-textDark placeholder:text-cc-textLight outline-none focus:border-cc-primary"
            placeholder="What are you selling?"
            value={form.title}
            onChange={e => update('title', e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-cc-textDark mb-1 block">Category *</label>
          <div className="flex flex-wrap gap-1">
            {CATEGORIES.map(c => (
              <button
                type="button"
                key={c}
                onClick={() => update('category', c)}
                className={`py-1 px-2 rounded-full border-[1.5px] text-[10px] font-medium ${
                  form.category === c ? 'bg-cc-primary border-cc-primary text-white' : 'bg-white border-cc-border text-cc-textMuted'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <label className="text-sm font-medium text-cc-textDark mb-1 block">Price (Rs) *</label>
            <input
              type="number"
              className="w-full bg-white border-[1.5px] border-cc-border rounded-ccmd p-2 text-sm text-cc-textDark placeholder:text-cc-textLight outline-none focus:border-cc-primary"
              placeholder="0"
              value={form.price}
              onChange={e => update('price', e.target.value)}
            />
          </div>
          <div className="flex-1">
            <label className="text-sm font-medium text-cc-textDark mb-1 block">Condition</label>
            <div className="flex flex-wrap gap-1">
              {CONDITIONS.map(c => (
                <button
                  type="button"
                  key={c}
                  onClick={() => update('condition', c)}
                  className={`py-1 px-2 rounded-full border-[1.5px] text-[10px] font-medium ${
                    form.condition === c ? 'bg-cc-primary border-cc-primary text-white' : 'bg-white border-cc-border text-cc-textMuted'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-cc-textDark mb-1 block">Description *</label>
          <textarea
            className="w-full bg-white border-[1.5px] border-cc-border rounded-ccmd p-2 text-sm text-cc-textDark placeholder:text-cc-textLight outline-none focus:border-cc-primary h-[90px]"
            placeholder="Describe your item — condition, usage, any defects..."
            value={form.description}
            onChange={e => update('description', e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-cc-textDark mb-1 block">Meetup spot</label>
          <input
            className="w-full bg-white border-[1.5px] border-cc-border rounded-ccmd p-2 text-sm text-cc-textDark placeholder:text-cc-textLight outline-none focus:border-cc-primary"
            placeholder="e.g. CS Block lobby, Library entrance"
            value={form.meetup_spot}
            onChange={e => update('meetup_spot', e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-cc-textDark mb-1 block">Tags (comma separated)</label>
          <input
            className="w-full bg-white border-[1.5px] border-cc-border rounded-ccmd p-2 text-sm text-cc-textDark placeholder:text-cc-textLight outline-none focus:border-cc-primary"
            placeholder="semester 2, OOP, no marks"
            value={form.tags}
            onChange={e => update('tags', e.target.value)}
          />
        </div>

        {errorMsg && <p className="text-sm text-cc-danger">{errorMsg}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-cc-primary rounded-ccmd p-3 text-center text-white text-sm font-semibold disabled:opacity-60"
        >
          {loading ? 'Posting...' : '📤  Post listing'}
        </button>
      </form>
    </div>
  )
}
