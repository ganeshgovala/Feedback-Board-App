import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login, signup } from '../services/authService.js'

const LoginPage = () => {
  const navigate = useNavigate()
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    password: '',
    remember: true,
  })
  const [mode, setMode] = useState('signin')
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const statusStyles = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    error: 'border-rose-200 bg-rose-50 text-rose-700',
    info: 'border-slate-200 bg-slate-50 text-slate-600',
  }

  const handleChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setStatus({ type: '', message: '' })

    try {
      if (mode === 'signin') {
        await login({
          email: formState.email,
          password: formState.password,
        })
        setStatus({ type: 'success', message: 'Signed in successfully.' })
        navigate('/home')
      } else {
        await signup({
          name: formState.name,
          email: formState.email,
          password: formState.password,
        })
        setStatus({ type: 'success', message: 'Account created successfully.' })
        navigate('/home')
      }
    } catch (err) {
      const apiMessage = err?.response?.data?.message
      setStatus({
        type: 'error',
        message:
          apiMessage ||
          (mode === 'signin'
            ? 'Unable to sign in right now.'
            : 'Unable to sign up right now.'),
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-130">
        <div className="w-full rounded-3xl border border-white/80 bg-white/90 px-7 py-8 text-center shadow-[var(--shadow-soft)] backdrop-blur">
          <div className="grid w-full grid-cols-2 rounded-full bg-slate-100 p-1 text-sm font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => setMode('signin')}
              className={`rounded-full px-4 py-1.5 transition ${
                mode === 'signin'
                  ? 'bg-white py-2.5 text-slate-900 shadow'
                  : 'py-2.5 text-slate-500 hover:text-slate-700'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`rounded-full px-4 py-1.5 transition ${
                mode === 'signup'
                  ? 'bg-white py-2.5 text-slate-900 shadow'
                  : 'py-2.5 text-slate-500 hover:text-slate-700'
              }`}
            >
              Sign up
            </button>
          </div>
          <h2 className="text-display mt-6 text-2xl text-slate-900">
            {mode === 'signin' ? 'Sign in' : 'Create an account'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            {mode === 'signin'
              ? 'Use your workspace credentials to continue.'
              : 'Join the feedback board to collaborate with the team.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5 text-left">
            {mode === 'signup' ? (
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Name
                </span>
                <input
                  type="text"
                  required
                  value={formState.name || ''}
                  onChange={(event) => handleChange('name', event.target.value)}
                  placeholder="Jordan Lee"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-slate-400"
                />
              </label>
            ) : null}
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Email
              </span>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(event) => handleChange('email', event.target.value)}
                placeholder="you@company.com"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-slate-400"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Password
              </span>
              <input
                type="password"
                required
                value={formState.password}
                onChange={(event) =>
                  handleChange('password', event.target.value)
                }
                placeholder="Enter your password"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-slate-400"
              />
            </label>

            {mode === 'signin' ? (
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formState.remember}
                    onChange={(event) =>
                      handleChange('remember', event.target.checked)
                    }
                    className="h-4 w-4 rounded border-slate-300 text-slate-900"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="font-semibold text-slate-600 hover:text-slate-900"
                >
                  Forgot password?
                </button>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? mode === 'signin'
                  ? 'Signing in...'
                  : 'Creating account...'
                : mode === 'signin'
                  ? 'Sign in'
                  : 'Create account'}
            </button>
          </form>

          {status.message ? (
            <div
              className={`mt-6 rounded-2xl border px-4 py-3 text-xs ${
                statusStyles[status.type || 'info']
              }`}
            >
              {status.message}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default LoginPage
