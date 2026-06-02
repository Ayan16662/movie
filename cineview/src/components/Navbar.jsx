import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-[#0d0f14]/80 backdrop-blur-md border-b border-[#2a2f42]/40">
      {/* Logo */}
      <div className="logo-pill">
        <div className="logo-badge">CV</div>
        <span className="text-white font-bold tracking-widest text-sm uppercase">CineView</span>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-8">
        {['Home', 'Favorites', 'Profile'].map(item => (
          <a key={item} href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-150">
            {item}
          </a>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button className="w-9 h-9 rounded-full bg-[#1c2133] border border-[#2a2f42] flex items-center justify-center text-blue-400 hover:border-blue-400 transition-all">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </button>
        <Link to="/login">
          <button className="px-4 py-2 rounded-full border border-[#2a2f42] text-gray-300 text-sm font-medium hover:border-gray-400 transition-all">
            Sign in
          </button>
        </Link>
        <Link to="/register">
          <button className="px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-600 text-white text-sm font-semibold hover:from-orange-400 hover:to-red-500 transition-all">
            Get started
          </button>
        </Link>
      </div>
    </nav>
  )
}
