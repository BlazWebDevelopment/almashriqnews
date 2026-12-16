'use client'

import { useEffect, useState } from 'react'

const storageKey = 'alma-shriq-news-subscribed-email'

export default function NewsletterForm() {
  const [saved, setSaved] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    try {
      setSaved(localStorage.getItem(storageKey) ?? '')
    } catch {
      setError('Enable browser storage to save your preference.')
    }
  }, [])

  function update(email: string) {
    try {
      if (email) localStorage.setItem(storageKey, email)
      else localStorage.removeItem(storageKey)
      setSaved(email)
      setError('')
    } catch {
      setError('Unable to update the address in this browser.')
    }
  }

  return (
    <div>
      {saved ? (
        <div role="status" className="break-words text-sm">
          <p>
            <strong>{saved}</strong> saved on this device. Email delivery isn’t connected yet.
          </p>
          <button className="mt-1 font-semibold underline" onClick={() => update('')}>
            Use a different email
          </button>
        </div>
      ) : (
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            update(event.currentTarget.email.value.trim())
          }}
        >
          <input
            className="st-field min-w-0 flex-1 px-3 py-2.5"
            name="email"
            type="email"
            autoComplete="email"
            required
            pattern=".+@.+\..+"
            aria-label="Email address"
            placeholder="Your email address"
          />
          <button type="submit" className="st-btn-cta">
            Subscribe
          </button>
        </form>
      )}
      {error && (
        <p className="mt-2 text-sm" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
