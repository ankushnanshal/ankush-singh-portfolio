'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LoginForm() {
  const router = useRouter()
  const supabase = createClient()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    const trimmedEmail = email.trim()

    if (!trimmedEmail || !password) {
      setError('Please enter both email and password.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      })

      if (signInError) {
        if (signInError.status === 400) {
          setError('Invalid email or password.')
        } else {
          setError(signInError.message || 'Authentication failed. Please try again.')
        }
        setLoading(false)
        return
      }

      if (!data.user) {
        setError('Authentication failed. Please try again.')
        setLoading(false)
        return
      }

      const checkRes = await fetch('/api/admin/check', {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store',
      })

      const result = await checkRes.json().catch(() => ({ isAdmin: false }))

      if (!checkRes.ok || !result.isAdmin) {
        await supabase.auth.signOut()
        setError('You do not have administrator privileges.')
        setLoading(false)
        return
      }

      router.replace('/admin/dashboard')
      router.refresh()
    } catch {
      setError('A network error occurred. Please check your connection and try again.')
      setLoading(false)
    }
  }

  return (
    <form className="admin-login-form" onSubmit={handleSubmit} noValidate>
      <div className="admin-login-field">
        <label htmlFor="admin-email">Email</label>
        <input
          id="admin-email"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          required
        />
      </div>

      <div className="admin-login-field">
        <label htmlFor="admin-password">Password</label>
        <input
          id="admin-password"
          type="password"
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
          required
        />
      </div>

      {error && (
        <div className="admin-login-error" role="alert">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="admin-login-submit"
        disabled={loading}
      >
        {loading ? 'Signing in…' : 'Sign In'}
      </button>
    </form>
  )
}