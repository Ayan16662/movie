import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)

  return (
    <div className="min-h-screen bg-[#0d0f14]">
      <Navbar />

      <div className="page-split pt-[72px] min-h-screen">
        {/* Left Panel */}
        <div className="left-panel flex flex-col justify-center px-16 py-12 relative overflow-hidden bg-[#0d0f14]">
          {/* Background glow */}
          <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-red-600/8 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-md">
            <div className="inline-flex items-center gap-2 bg-[#1c2133] border border-[#2a2f42] rounded-full px-4 py-2 mb-8">
              <span className="text-lg">🎬</span>
              <span className="text-xs font-semibold tracking-widest text-gray-300 uppercase">CineView</span>
            </div>

            <h1 className="text-5xl font-black leading-tight mb-5 text-white">
              Welcome to Your<br />Cinema Hub
            </h1>
            <p className="text-gray-400 text-base leading-relaxed">
              Discover blockbuster trailers, save your favorite movies, and build your ultimate watchlist.
            </p>

            {/* Stats row */}
            <div className="flex gap-8 mt-10">
              {[['10K+', 'Movies'], ['4K', 'Trailers'], ['500K', 'Members']].map(([val, label]) => (
                <div key={label}>
                  <div className="text-2xl font-black text-orange-500">{val}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel — Form */}
        <div className="flex items-center justify-center px-8 py-12 bg-[#0d0f14] border-l border-[#2a2f42]/40">
          <div className="w-full max-w-md">
            <p className="text-xs font-semibold tracking-[0.3em] text-orange-500 uppercase mb-3 text-center">
              Welcome Back
            </p>
            <h2 className="text-4xl font-black text-white text-center mb-2">Sign In</h2>
            <p className="text-gray-400 text-sm text-center mb-8">Access your personalized cinema experience</p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="input-field pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                  >
                    {showPass ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                        <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
                <div className="text-right mt-2">
                  <a href="#" className="text-xs text-orange-500 hover:text-orange-400">Forgot password?</a>
                </div>
              </div>

              <button className="btn-primary mt-2">Sign In</button>

              <div className="divider-text">New to CINEVIEW?</div>

              <Link to="/register">
                <button className="btn-outline">Create Account</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
