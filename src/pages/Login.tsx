import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, LockKeyhole, Mail } from 'lucide-react'
import { supabase } from '../lib/supabase'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    setError('')
    setMessage('')
    setLoading(true)

    // Step 1: Authenticate with Supabase
    const { data, error: loginError } =
      await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

    if (loginError) {
      setLoading(false)
      setError(loginError.message)
      return
    }

    // Step 2: Fetch the user's profile
    const { data: profile, error: profileError } =
      await supabase
        .from('profiles')
        .select('role, account_status')
        .eq('id', data.user.id)
        .single()

   if (profileError || !profile) {
  await supabase.auth.signOut()
  setLoading(false)
  setError(
    profileError?.message || 'Your profile could not be found.',
  )
  return
}

    // Step 3: Check account approval
    if (profile.account_status === 'pending') {
      await supabase.auth.signOut()
      setLoading(false)
      setMessage('Your account is awaiting administrator approval.')
      return
    }

    if (profile.account_status === 'rejected') {
      await supabase.auth.signOut()
      setLoading(false)
      setError('Your account registration was rejected. Please contact the administrator.')
      return
    }

    // Step 4: Approved users go to the dashboard
    setLoading(false)
    navigate('/')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        {/* Logo */}
        <div className="mb-6 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Building2 size={28} />
          </div>
        </div>

        {/* Heading */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            CampusFlow
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Campus Management System
          </p>

          <h2 className="mt-6 text-xl font-semibold text-slate-800">
            Welcome back
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Sign in to your account
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-3 py-3">
              <Mail size={18} className="text-slate-400" />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full outline-none"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-3 py-3">
              <LockKeyhole size={18} className="text-slate-400" />

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full outline-none"
                required
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Status Message */}
          {message && (
            <div className="rounded-xl bg-amber-50 p-3 text-sm text-amber-700">
              {message}
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          Don't have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/register')}
            className="font-semibold text-blue-600 hover:underline"
          >
            Create account
          </button>
        </p>

        <p className="mt-4 text-center text-xs text-slate-400">
          Secure campus access
        </p>
      </div>
    </div>
  )
}

export default Login