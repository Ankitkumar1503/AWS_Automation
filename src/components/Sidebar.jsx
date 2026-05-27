
export default function Sidebar({ currentTab = 'deployments', onTabChange }) {
  const navItems = [
    {
      id: 'deployments',
      label: 'Deployments',
      icon: (
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      )
    },
    {
      id: 'domains',
      label: 'Domains',
      icon: (
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      )
    },
    {
      id: 'images',
      label: 'Docker Registry',
      icon: (
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: (
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    }
  ];

  return (
    <aside className="fixed top-0 left-0 bottom-0 w-[220px] bg-white border-r border-[#E4E2DC] flex flex-col justify-between select-none z-30 font-sans">
      <div className="flex flex-col">
        {/* Logo Section */}
        <div className="h-14 border-b border-[#E4E2DC] flex items-center px-4 gap-2.5">
          <div className="w-5.5 h-5.5 bg-[#1C1C1C] flex items-center justify-center rounded-[3px] shrink-0">
            <span className="font-sans font-bold text-[10px] text-white tracking-tighter">CP</span>
          </div>
          <div>
            <span className="font-sans font-medium text-[13px] text-[#1C1C1C]">Control Panel</span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="p-3 space-y-1">
          <div className="text-[10px] font-bold text-[#9B9B9B] uppercase tracking-[0.08em] px-2.5 mb-2.5">
            Infrastructure
          </div>
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange && onTabChange(item.id)}
                className={`w-full flex items-center h-8 px-2.5 transition-all duration-150 text-left text-[13px] font-medium ${
                  isActive
                    ? 'bg-[#EFEFEA] text-[#1C1C1C] border-l-[3px] border-l-[#1C1C1C] rounded-r-[6px] rounded-l-[2px]'
                    : 'text-[#6B6B6B] hover:text-[#1C1C1C] hover:bg-[#F5F4EF]/50 border-l-[3px] border-l-transparent rounded-[6px]'
                }`}
              >
                <span className={`shrink-0 ${isActive ? 'text-[#1C1C1C]' : 'text-[#6B6B6B]'}`}>
                  {item.icon}
                </span>
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-[#E4E2DC]">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse shrink-0"></div>
          <span className="text-[11px] font-medium text-[#6B6B6B] tracking-tight">API CONNECTED</span>
        </div>
      </div>
    </aside>
  );
}
