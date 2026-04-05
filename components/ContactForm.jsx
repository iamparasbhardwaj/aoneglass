'use client'

import { useState } from 'react'

const initialState = {
  name: '',
  phone: '',
  location: 'Chandigarh',
  requirement: 'Residential Glass',
}

export default function ContactForm() {
  const [form, setForm] = useState(initialState)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok) {
        setErrorMsg(data.error || 'Something went wrong.')
        setStatus('error')
      } else {
        setStatus('success')
        setForm(initialState)
      }
    } catch {
      setErrorMsg('Network error. Please try again.')
      setStatus('error')
    }
  }

  const inputClass =
    'w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-0 py-3 transition-all placeholder:text-outline-variant text-on-surface'
  const labelClass =
    'font-label uppercase text-[10px] tracking-widest font-bold text-on-surface-variant block mb-2'

  return (
    <section id="contact" className="py-16 md:py-24 bg-surface">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="font-headline font-extrabold text-3xl md:text-4xl text-primary tracking-tight">
            Ready to Upgrade Your Space?
          </h2>
          <p className="mt-4 text-on-surface-variant">
            Fill out the form below and our glass specialists will get back to you within 24 hours.
          </p>
        </div>

        <div className="bg-surface-container-lowest p-6 sm:p-8 md:p-12 rounded-2xl shadow-xl shadow-primary/5">
          {status === 'success' ? (
            <div className="text-center py-12">
              <span className="material-symbols-outlined text-5xl text-primary mb-4 block">check_circle</span>
              <h3 className="font-headline font-bold text-2xl text-primary mb-2">Request Submitted!</h3>
              <p className="text-on-surface-variant mb-8">
                Thank you! Our team will contact you within 24 hours.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="bg-gradient-to-br from-primary to-primary-container text-white font-bold px-8 py-3 rounded-lg hover:scale-102 transition-all"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div>
                  <label className={labelClass} htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className={inputClass}
                    placeholder="Your Full Name"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className={inputClass}
                    placeholder="+91 00000 00000"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div>
                  <label className={labelClass} htmlFor="location">Location</label>
                  <select
                    id="location"
                    name="location"
                    className={inputClass}
                    value={form.location}
                    onChange={handleChange}
                  >
                    <option>Chandigarh</option>
                    <option>Mohali</option>
                    <option>Panchkula</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="requirement">Glass Requirement</label>
                  <select
                    id="requirement"
                    name="requirement"
                    className={inputClass}
                    value={form.requirement}
                    onChange={handleChange}
                  >
                    <option>Residential Glass</option>
                    <option>Toughened Glass</option>
                    <option>Security Glass</option>
                    <option>Laminated Glass</option>
                  </select>
                </div>
              </div>

              {status === 'error' && (
                <p className="text-error text-sm font-medium">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-gradient-to-br from-primary to-primary-container text-white font-headline font-bold text-lg py-5 rounded-lg hover:scale-[1.01] transition-transform shadow-lg disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
              >
                {status === 'loading' ? 'Sending…' : 'Request My Free Estimate'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
