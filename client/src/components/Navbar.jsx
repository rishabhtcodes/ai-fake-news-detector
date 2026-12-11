export default function Navbar({ apiOnline, activeTab, setActiveTab }) {
  return (
    <header className="sticky top-0 z-30 h-14 border-b border-zinc-800/80 bg-[#08080a]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="7" fill="#09090b" />
            <rect
              x="0.75"
              y="0.75"
              width="30.5"
              height="30.5"
              rx="6.25"
              stroke="#27272a"
              strokeWidth="1.5"
            />
            <circle cx="16" cy="16" r="7" stroke="#f4f4f5" strokeWidth="2" />
            <path
              d="M16 6v3.5M16 22.5V26M6 16h3.5M22.5 16H26"
              stroke="#f4f4f5"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M13.5 16.2l1.8 1.8 3.4-3.8"
              stroke="#f4f4f5"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span className="text-sm font-semibold tracking-tight text-zinc-100">
            VeriScan
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800/80 bg-[#111114] px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-400">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                apiOnline ? 'bg-emerald-400' : 'bg-rose-500'
              }`}
            />
            {apiOnline ? 'API ONLINE' : 'OFFLINE'}
          </span>
        </div>

        <nav className="flex items-center gap-1 rounded-lg border border-zinc-800/80 bg-[#111114] p-0.5">
          <button
            type="button"
            onClick={() => setActiveTab('analyzer')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              activeTab === 'analyzer'
                ? 'bg-zinc-800 text-zinc-100'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Analyzer
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('analytics')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              activeTab === 'analytics'
                ? 'bg-zinc-800 text-zinc-100'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Analytics
          </button>
        </nav>
      </div>
    </header>
  )
}
