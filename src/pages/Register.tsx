import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Building2,
  Mail,
  LockKeyhole,
  UserRound,
  IdCard,
} from 'lucide-react'
import { supabase } from '../lib/supabase'

function Register() {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [registerNumber, setRegisterNumber] = useState('')
  const [accountType, setAccountType] = useState('student')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    setMessage('')
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.')
      return
    }

    setLoading(true)

    const { data, error: signupError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
          register_number: registerNumber.trim(),
          account_type: accountType,
        },
      },
    })

    setLoading(false)

    if (signupError) {
      setError(signupError.message)
      return
    }

    if (data.user) {
      setMessage(
        'Account created successfully! Please check your email for a verification link if required.',
      )
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">

        {/* Logo */}
        <div className="mb-5 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Building2 size={28} />
          </div>
        </div>

        {/* Heading */}
        <div className="mb-7 text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            CampusFlow
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Campus Management System
          </p>

          <h2 className="mt-5 text-xl font-semibold text-slate-800">
            Create your account
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Register to access campus services
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleRegister} className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-3 py-3">
              <UserRound size={18} className="text-slate-400" />

              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full outline-none"
                required
              />
            </div>
          </div>

          {/* College Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              College Email
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-3 py-3">
              <Mail size={18} className="text-slate-400" />

              <input
                type="email"
                placeholder="Enter your college email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full outline-none"
                required
              />
            </div>
          </div>

          {/* Register Number */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Register Number / Staff ID
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-3 py-3">
              <IdCard size={18} className="text-slate-400" />

              <input
                type="text"
                placeholder="Enter your ID"
                value={registerNumber}
                onChange={(e) => setRegisterNumber(e.target.value)}
                className="w-full outline-none"
                required
              />
            </div>
          </div>

          {/* Account Type */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Account Type
            </label>

            <select
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-3 outline-none"
            >
              <option value="student">Student</option>
              <option value="faculty">Faculty / Staff</option>
            </select>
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
                placeholder="Create a password (min. 8 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full outline-none"
                minLength={8}
                required
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Confirm Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-3 py-3">
              <LockKeyhole size={18} className="text-slate-400" />

              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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

          {/* Success Message */}
          {message && (
            <div className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
              {message}
            </div>
          )}

          {/* Create Account Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="font-semibold text-blue-600 hover:underline"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  )
}

export default Register