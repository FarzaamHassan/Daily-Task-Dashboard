'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const form = e.currentTarget as HTMLFormElement
    const formData = new FormData(form)
    const nameVal = formData.get('name') as string
    const emailVal = formData.get('email') as string
    const passwordVal = formData.get('password') as string

    if (!nameVal || !emailVal || !passwordVal) {
      alert('All fields required')
      return
    }

    const res = await fetch('/api/auth', {
      method: 'POST',
      body: JSON.stringify({
        action: 'register',
        name: nameVal,
        email: emailVal,
        password: passwordVal,
      }),
      headers: { 'Content-Type': 'application/json' },
    })

    const data = await res.json()
    if (data.success) {
      alert('Account created!')
      window.location.href = '/login'
    } else {
      alert(data.message || 'Registration failed')
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md border border-gray-200">
        <h1 className="text-2xl font-bold text-center mb-6">Create Account</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="hidden" name="action" value="register" />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              name="name"
              type="text"
              required
              className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              name="email"
              type="email"
              required
              className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              name="password"
              type="password"
              required
              minLength={6}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2.5 rounded hover:bg-indigo-700 font-medium transition">
            Create Account
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/login" className="text-indigo-600 hover:text-indigo-500 font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
