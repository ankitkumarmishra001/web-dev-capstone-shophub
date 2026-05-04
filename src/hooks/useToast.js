// ─────────────────────────────────────────────────────────────────────────────
//  useToast.js  –  custom hook to show/hide a notification toast
//
//  Why a custom hook?
//  We could put this logic directly inside App.jsx, but pulling it out into
//  its own hook makes the code cleaner and easier to reuse elsewhere.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useCallback } from 'react'

export function useToast(duration = 2200) {
  const [message, setMessage] = useState(null)

  // showToast sets the message and auto-clears it after `duration` ms
  const showToast = useCallback((msg) => {
    setMessage(msg)
    setTimeout(() => setMessage(null), duration)
  }, [duration])

  return { message, showToast }
}
