'use client'

import { useSyncExternalStore } from 'react'
import Icon from './Icon'

const key = 'asn:saved'
let temporary: string | undefined

function read() {
  if (temporary !== undefined) return temporary
  try {
    return window.localStorage.getItem(key) ?? ''
  } catch {
    return ''
  }
}

function subscribe(update: () => void) {
  window.addEventListener('storage', update)
  window.addEventListener(key, update)
  return () => {
    window.removeEventListener('storage', update)
    window.removeEventListener(key, update)
  }
}

export function useSaved() {
  const value = useSyncExternalStore(subscribe, read, () => '')
  return value ? value.split(',') : []
}

export default function Bookmark({ id }: { id: string }) {
  const ids = useSaved()
  const active = ids.includes(id)
  const label = active ? 'Remove from saved stories' : 'Save story'

  function toggle() {
    const value = (active ? ids.filter((item) => item !== id) : [id, ...ids]).join(',')
    try {
      window.localStorage.setItem(key, value)
    } catch {
      temporary = value
    }
    window.dispatchEvent(new Event(key))
  }

  return (
    <button
      className="bookmark"
      onClick={toggle}
      aria-label={label}
      aria-pressed={active}
      title={label}
    >
      <Icon name="bookmark" size={18} />
    </button>
  )
}
