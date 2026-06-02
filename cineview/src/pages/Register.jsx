import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const features = [
  { icon: '⭐', title: 'Personalized Recommendations', desc: 'Get movie suggestions based on your favorites and watch patterns.' },
  { icon: '📱', title: 'Sync Across Devices', desc: 'Access your watchlist and favorites from anywhere, anytime.' },
  { icon: '🎁', title: 'Exclusive Features', desc: 'Enjoy advanced filters, ratings, and curated collections.' },
]

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPass, setShowPass] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <div className="min-h-screen bg-[#0d0f14]">
      <Navbar />

      <div className="page-split pt-[72px] min-h-screen">
        {/* Left Panel */}
        <div className="left-panel flex flex-col justify-center px-16 py-12 relative overflow-hidden bg-[#0d0f14]">
          <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-orange-600/8 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/3 right-1/4 w-56 h-56 bg-red-600/8 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-md">
            <h1 className="text-5xl font-black leading-tight mb-4 text-white">
              Join the Cinema<br />Community
            </h1>
            <p className="text-gray-400 text-base leading-relaxed mb-10">
              Create an account and unlock a personalized movie experience like no other.
            </p>

            <div className="space-y-6">
              {features.map(({ icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="feature-icon bg-[#1c2133] border border-[#2a2f42]">
                    <span>{icon}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm mb-1">{title}</p>
                    <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel — Form */}
        <div className="flex items-center justify-center px-8 py-12 bg-[#0d0f14] border-l border-[#2a2f42]/40">
          <div className="w-full max-w-md">
            <h2 className="text-4xl font-black text-white text-center mb-2">Create Account</h2>
            <p className="text-gray-400 text-sm text-center mb-8">Join millions of movie lovers today</p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    name="password"
                    placeholder="Create a strong password"
                    value={form.password}
                    onChange={handleChange}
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
                {/* Password strength */}
                {form.password && (
                  <div className="flex gap-1.5 mt-2">
                    {[1,2,3,4].map(i => (
                      <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        form.password.length >= i * 3
                          ? i <= 1 ? 'bg-red-500' : i <= 2 ? 'bg-orange-500' : i <= 3 ? 'bg-yellow-400' : 'bg-green-500'
                          : 'bg-[#2a2f42]'
                      }`} />
                    ))}
                  </div>
                )}
              </div>

              <button className="btn-primary mt-2">Create Account</button>

              <div className="divider-text">Already a member?</div>

              <Link to="/login">
                <button className="btn-outline">Sign In</button>
              </Link>
            </div>

            <p className="text-center text-xs text-gray-600 mt-6">
              By creating an account, you agree to our{' '}
              <a href="#" className="text-gray-400 hover:text-gray-300">Terms</a> &amp;{' '}
              <a href="#" className="text-gray-400 hover:text-gray-300">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
