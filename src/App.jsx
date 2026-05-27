import { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import OnboardingForm from './components/OnboardingForm';
import DeploymentCard from './components/DeploymentCard';
import { fetchDeployments } from './api';

// --- SUBCOMPONENT: Domains Page ---
function DomainsPage() {
  const mockDomains = [
    { domain: 'app.ourplatform.com', client: 'Acme Corp', status: 'Active', createdAt: '2026-05-20 14:32' },
    { domain: 'blog.devplatform.org', client: 'Dev Labs', status: 'Active', createdAt: '2026-05-22 09:15' },
    { domain: 'staging.testnet.io', client: 'Beta Tester', status: 'Pending', createdAt: '2026-05-26 18:04' }
  ];

  return (
    <div className="bg-white border border-[#E4E2DC] rounded-[8px] p-6 select-none shadow-[0_1px_3px_rgba(0,0,0,0.04)] animate-fadeIn font-sans">
      <div className="mb-4">
        <h1 className="text-[11px] font-semibold text-[#9B9B9B] uppercase tracking-[0.1em]">Domains Registry</h1>
        <div className="w-full h-[1px] bg-[#E4E2DC] mt-2.5"></div>
      </div>

      <div className="overflow-x-auto custom-scrollbar border border-[#E4E2DC] rounded-[6px]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#FAFAF8] border-b border-[#E4E2DC] text-[10.5px] font-mono font-medium text-[#9B9B9B] uppercase tracking-wider">
              <th className="p-3">Domain</th>
              <th className="p-3">Client</th>
              <th className="p-3">Status</th>
              <th className="p-3">Created At</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E2DC]/60 text-[13px] text-[#1C1C1C]">
            {mockDomains.map((row, idx) => (
              <tr key={idx} className="hover:bg-[#FAFAF8]/80 transition-colors">
                <td className="p-3 font-mono text-[12px] text-[#6B6B6B] select-text">{row.domain}</td>
                <td className="p-3 font-semibold text-[#1C1C1C]">{row.client}</td>
                <td className="p-3">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-mono font-medium tracking-wider select-none ${
                    row.status === 'Active' 
                      ? 'bg-[#DCFCE7] text-[#166534]' 
                      : 'bg-[#FEF3C7] text-[#92400E]'
                  }`}>
                    <span className={`w-1 h-1 rounded-full ${row.status === 'Active' ? 'bg-[#16A34A]' : 'bg-[#D97706]'}`}></span>
                    {row.status.toUpperCase()}
                  </span>
                </td>
                <td className="p-3 font-mono text-[11px] text-[#9B9B9B]">{row.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --- SUBCOMPONENT: Docker Registry Page ---
function DockerRegistryPage() {
  const mockImages = [
    { name: 'nginx', tag: 'latest', size: '142 MB', pulledAt: '3 hours ago' },
    { name: 'node', tag: '18-alpine', size: '174 MB', pulledAt: '1 day ago' },
    { name: 'redis', tag: '7.0-alpine', size: '113 MB', pulledAt: '3 days ago' }
  ];

  return (
    <div className="bg-white border border-[#E4E2DC] rounded-[8px] p-6 select-none shadow-[0_1px_3px_rgba(0,0,0,0.04)] animate-fadeIn font-sans">
      <div className="mb-4">
        <h1 className="text-[11px] font-semibold text-[#9B9B9B] uppercase tracking-[0.1em]">Docker Registry Cache</h1>
        <div className="w-full h-[1px] bg-[#E4E2DC] mt-2.5"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {mockImages.map((img, idx) => (
          <div key={idx} className="bg-[#FAFAF8] border border-[#E4E2DC] rounded-[6px] p-4 flex flex-col justify-between hover:border-[#1C1C1C]/35 transition-all">
            <div className="flex justify-between items-start mb-3">
              <div className="flex flex-col">
                <span className="font-mono font-bold text-[13px] text-[#1C1C1C] select-text">{img.name}</span>
                <span className="font-mono text-[11px] text-[#6B6B6B] select-text mt-0.5">tag: {img.tag}</span>
              </div>
              <span className="bg-[#F5F4EF] text-[#1C1C1C] border border-[#E4E2DC] px-1.5 py-0.5 rounded-[4px] font-mono text-[11px]">
                {img.size}
              </span>
            </div>
            
            <div className="flex items-center gap-1.5 text-[11px] text-[#9B9B9B] font-sans pt-2 border-t border-[#E4E2DC]/60 select-none">
              <svg className="w-3.5 h-3.5 text-[#9B9B9B]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Cached {img.pulledAt}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- SUBCOMPONENT: Settings Page ---
function SettingsPage({ triggerToast }) {
  const [apiUrl, setApiUrl] = useState(import.meta.env.VITE_API_URL || 'http://localhost:5000');
  const [awsRegion, setAwsRegion] = useState('us-east-1');
  const [ec2InstanceId, setEc2InstanceId] = useState('i-0fc12b88f34d12e9b');
  const [lambdaFunctionName, setLambdaFunctionName] = useState('on-demand-provisioner');

  const handleSave = (e) => {
    e.preventDefault();
    triggerToast('Settings saved successfully');
  };

  return (
    <div className="bg-white border border-[#E4E2DC] rounded-[8px] p-6 select-none max-w-xl shadow-[0_1px_3px_rgba(0,0,0,0.04)] animate-fadeIn font-sans">
      <div className="mb-4">
        <h1 className="text-[11px] font-semibold text-[#9B9B9B] uppercase tracking-[0.1em]">Global Settings</h1>
        <div className="w-full h-[1px] bg-[#E4E2DC] mt-2.5"></div>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="block text-[11px] font-semibold text-[#6B6B6B] uppercase tracking-[0.06em] mb-1.5">
            API URL Endpoint
          </label>
          <input
            type="text"
            value={apiUrl}
            onChange={(e) => setApiUrl(e.target.value)}
            className="w-full h-9 px-3 text-[13px] bg-[#FAFAF8] border border-[#E4E2DC] rounded-[6px] font-mono text-[#1C1C1C] focus:outline-none focus:border-[#1C1C1C] focus:ring-0 transition-all"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B6B6B] uppercase tracking-[0.06em] mb-1.5">
            AWS Region
          </label>
          <input
            type="text"
            value={awsRegion}
            onChange={(e) => setAwsRegion(e.target.value)}
            className="w-full h-9 px-3 text-[13px] bg-[#FAFAF8] border border-[#E4E2DC] rounded-[6px] font-mono text-[#1C1C1C] focus:outline-none focus:border-[#1C1C1C] focus:ring-0 transition-all"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B6B6B] uppercase tracking-[0.06em] mb-1.5">
            Target EC2 Instance ID
          </label>
          <input
            type="text"
            value={ec2InstanceId}
            onChange={(e) => setEc2InstanceId(e.target.value)}
            className="w-full h-9 px-3 text-[13px] bg-[#FAFAF8] border border-[#E4E2DC] rounded-[6px] font-mono text-[#1C1C1C] focus:outline-none focus:border-[#1C1C1C] focus:ring-0 transition-all"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B6B6B] uppercase tracking-[0.06em] mb-1.5">
            Lambda Provisioner Handler
          </label>
          <input
            type="text"
            value={lambdaFunctionName}
            onChange={(e) => setLambdaFunctionName(e.target.value)}
            className="w-full h-9 px-3 text-[13px] bg-[#FAFAF8] border border-[#E4E2DC] rounded-[6px] font-mono text-[#1C1C1C] focus:outline-none focus:border-[#1C1C1C] focus:ring-0 transition-all"
          />
        </div>

        <button
          type="submit"
          className="h-9 bg-[#1C1C1C] hover:bg-[#2C2C2C] active:bg-black text-white text-[13px] py-1.5 px-4 rounded-[6px] font-medium cursor-pointer transition-all uppercase tracking-wide border border-transparent shrink-0"
        >
          Save Configuration
        </button>
      </form>
    </div>
  );
}

// --- MAIN COMPONENT: App ---
export default function App() {
  const [activePage, setActivePage] = useState('deployments');
  const [deployments, setDeployments] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  
  // Toast notifications state
  const [toast, setToast] = useState(null);

  // Trigger custom toast notification
  const triggerToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  // Dismiss toast after timeout
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Load deployments function (for manual reload)
  const handleReload = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const data = await fetchDeployments();
      if (Array.isArray(data)) {
        setDeployments(data);
      } else {
        setDeployments([]);
      }
    } catch (err) {
      console.error('Error fetching deployments:', err);
      setFetchError(err.message || 'Failed to load deployments from API server.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch on mount (does not call setState synchronously during mount)
  useEffect(() => {
    let active = true;
    
    // We already have loading = true and fetchError = null, so no need to set them synchronously.
    fetchDeployments()
      .then((data) => {
        if (active) {
          if (Array.isArray(data)) {
            setDeployments(data);
          } else {
            setDeployments([]);
          }
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setFetchError(err.message || 'Failed to load deployments from API server.');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // Handle successful deployment creation from OnboardingForm
  const handleDeploySuccess = useCallback((newDeployment) => {
    setDeployments((prev) => {
      // Check if it already exists to avoid duplicates
      if (prev.some((d) => d.id === newDeployment.id)) {
        return prev;
      }
      return [newDeployment, ...prev];
    });
  }, []);

  // Sync state when cards poll updates
  const handlePollingStatusChange = useCallback((id, updatedData) => {
    setDeployments((prev) => {
      const index = prev.findIndex((d) => d.id === id);
      if (index === -1) return prev;

      const existing = prev[index];
      // Only update state if fields have actually changed
      const logsChanged = JSON.stringify(existing.logs) !== JSON.stringify(updatedData.logs);
      const statusChanged = existing.status !== updatedData.status;

      if (!statusChanged && !logsChanged) {
        return prev;
      }

      const next = [...prev];
      next[index] = {
        ...existing,
        status: updatedData.status,
        logs: updatedData.logs,
      };
      return next;
    });
  }, []);

  // Filter deployments based on search text (clientName, domain, or dockerImage)
  const filteredDeployments = deployments.filter((d) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      (d.clientName || '').toLowerCase().includes(query) ||
      (d.domain || '').toLowerCase().includes(query) ||
      (d.dockerImage || '').toLowerCase().includes(query)
    );
  });

  // Sort deployments: newest first (newest createdAt or larger numeric ID)
  const sortedDeployments = [...filteredDeployments].sort((a, b) => {
    const timeA = new Date(a.createdAt || a.id || 0).getTime();
    const timeB = new Date(b.createdAt || b.id || 0).getTime();
    return timeB - timeA;
  });

  // Stats computation
  const activeCount = deployments.filter(d => d.status === 'Running' || d.status === 'Pending').length;
  const totalCount = deployments.length;

  // Breadcrumb mapping helper
  const getBreadcrumbLabel = () => {
    if (activePage === 'deployments') return 'Deployments';
    if (activePage === 'domains') return 'Domains';
    if (activePage === 'images') return 'Registry';
    if (activePage === 'settings') return 'Settings';
    return 'Dashboard';
  };

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#1C1C1C] font-sans selection:bg-[#1C1C1C]/10">
      {/* Toast Notification Container */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 animate-bounce duration-300">
          <div className="bg-white border border-[#E4E2DC] text-[#1C1C1C] px-4 py-3 rounded-[6px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] flex items-center gap-3 backdrop-blur-md max-w-sm">
            <svg className="w-4 h-4 shrink-0 text-[#16A34A]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-[13px] font-medium font-sans">
              {toast.message}
            </div>
            <button 
              onClick={() => setToast(null)}
              className="text-[#9B9B9B] hover:text-[#1C1C1C] transition-colors ml-auto pl-2 shrink-0"
              aria-label="Dismiss notification"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Sidebar Layout */}
      <Sidebar currentTab={activePage} onTabChange={setActivePage} />

      {/* Main Content Pane */}
      <main className="ml-[220px] min-h-screen flex flex-col">
        {/* Header Bar with Breadcrumb & Controls */}
        <header className="h-14 border-b border-[#E4E2DC] bg-white flex items-center justify-between px-6 shrink-0 select-none">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-[12px] font-medium font-sans">
            <span className="text-[#9B9B9B]">Infrastructure</span>
            <span className="text-[#E4E2DC] font-mono">/</span>
            <span className="text-[#1C1C1C]">{getBreadcrumbLabel()}</span>
          </div>

          {/* Action / Connections Info */}
          <div className="flex items-center gap-4">
            {activePage === 'deployments' && (
              <button
                onClick={handleReload}
                className="text-[#1C1C1C] hover:bg-[#FAFAF8] border border-[#E4E2DC] px-2.5 py-1 rounded-[6px] text-[11px] font-mono transition-all flex items-center gap-1.5 cursor-pointer"
                title="Reload dashboard from API"
              >
                <svg className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M9 11l3-3m0 0l3 3m-3-3v8" />
                </svg>
                RELOAD
              </button>
            )}
            <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-[#6B6B6B] bg-[#FAFAF8] px-2 py-0.5 rounded-[4px] border border-[#E4E2DC]">
              API: <span className="text-[#1C1C1C] select-text">{import.meta.env.VITE_API_URL || 'http://localhost:5000'}</span>
            </div>
          </div>
        </header>

        {/* Dashboard Panels */}
        <div className="flex-1 p-6 max-w-7xl w-full mx-auto">
          {/* Render Active Page Content */}
          {activePage === 'domains' && <DomainsPage />}
          
          {activePage === 'images' && <DockerRegistryPage />}
          
          {activePage === 'settings' && <SettingsPage triggerToast={triggerToast} />}

          {activePage === 'deployments' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fadeIn">
              {/* Left Column: Onboarding Form (col span 5) */}
              <section className="lg:col-span-5 space-y-4">
                <OnboardingForm 
                  onDeploySuccess={handleDeploySuccess}
                  triggerToast={triggerToast}
                />
                
                {/* Extra System Info card */}
                <div className="bg-white border border-[#E4E2DC] rounded-[8px] p-4 text-[12px] space-y-2 select-none shadow-[0_1px_3px_rgba(0,0,0,0.04)] font-sans">
                  <h3 className="text-[#9B9B9B] font-bold uppercase tracking-[0.1em] text-[11px] pb-2 border-b border-[#E4E2DC]">
                    Deployment Agent Info
                  </h3>
                  <div className="space-y-2 font-sans pt-1">
                    <div className="flex justify-between items-center border-b border-[#E4E2DC]/50 pb-1.5">
                      <span className="text-[#9B9B9B]">Target Engine</span>
                      <span className="font-mono text-[#1C1C1C]">Docker API v1.43</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-[#E4E2DC]/50 pb-1.5">
                      <span className="text-[#9B9B9B]">Active Containers</span>
                      <span className="font-mono text-[#1C1C1C]">{activeCount} / {totalCount}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#9B9B9B]">Provisioning Mode</span>
                      <span className="bg-[#EFF6FF] text-[#1D4ED8] text-[10px] uppercase font-bold px-2 py-0.5 rounded-[4px] tracking-wide select-none">
                        ON-DEMAND
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Right Column: Deployment Dashboard List (col span 7) */}
              <section className="lg:col-span-7 flex flex-col">
                {/* Dashboard List Header with search */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 select-none">
                  <div>
                    <h1 className="text-[11px] font-bold text-[#9B9B9B] uppercase tracking-[0.08em] font-sans">
                      LIVE DEPLOYMENTS
                    </h1>
                    <p className="text-[12px] text-[#9B9B9B] font-sans mt-0.5">
                      {totalCount} total, {activeCount} active polling
                    </p>
                  </div>

                  {/* Search Input Filter */}
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search deployments..."
                      className="w-full sm:w-[240px] h-9 pl-8 pr-3 bg-[#FAFAF8] border border-[#E4E2DC] focus:border-[#1C1C1C] focus:ring-0 rounded-[6px] text-[13px] font-sans text-[#1C1C1C] placeholder-[#9B9B9B]/60 focus:outline-none transition-all"
                    />
                    <div className="absolute left-2.5 top-2.5 text-[#9B9B9B]">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Deployments List Container */}
                <div className="flex flex-col">
                  {loading && deployments.length === 0 ? (
                    /* Loading State */
                    <div className="bg-white border border-[#E4E2DC] rounded-[8px] p-12 text-center text-[#6B6B6B] select-none shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                      <svg className="animate-spin h-5 w-5 text-[#6B6B6B] mx-auto mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="text-[12px] font-sans">Connecting to host controller registry...</span>
                    </div>
                  ) : fetchError && deployments.length === 0 ? (
                    /* Gentle empty state (when backend not connected) */
                    <div className="bg-white rounded-[8px] p-10 text-center select-none flex flex-col items-center shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
                      {/* E4E2DC circle with a plug icon inside */}
                      <div className="w-10 h-10 rounded-full bg-white border border-[#E4E2DC] flex items-center justify-center mb-3">
                        <svg className="w-5 h-5 text-[#6B6B6B]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.071m7.071 0a5 5 0 010 7.07m-4.243-4.243a2 2 0 010-2.828m2.828 0a2 2 0 010 2.828M12 14v4m0 4h.01" />
                        </svg>
                      </div>
                      
                      <h3 className="text-[13px] font-medium text-[#6B6B6B] mb-1 font-sans">
                        No backend connection
                      </h3>
                      
                      <p className="text-[12px] text-[#9B9B9B] font-sans max-w-sm mx-auto mb-4 leading-normal select-text">
                        Start your Express server on port 5000 to see live deployments
                      </p>
                      
                      <button
                        onClick={handleReload}
                        className="px-3.5 py-1.5 bg-white border border-[#E4E2DC] hover:bg-[#FAFAF8] text-[#1C1C1C] text-[12px] font-sans font-medium rounded-[6px] cursor-pointer transition-all"
                      >
                        Retry
                      </button>
                    </div>
                  ) : sortedDeployments.length === 0 ? (
                    /* Empty State */
                    <div className="bg-white border border-[#E4E2DC] rounded-[8px] p-12 text-center text-[#6B6B6B] select-none shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                      <svg className="w-6 h-6 text-[#9B9B9B] mx-auto mb-3" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 012.008 1.24l.885 1.77a2.25 2.25 0 002.007 1.241h1.98a2.25 2.25 0 002.007-1.24l.885-1.77a2.25 2.25 0 012.007-1.241h3.86m-18 0h18" />
                      </svg>
                      <h3 className="text-[13px] font-medium text-[#1C1C1C] mb-1 font-sans">No deployments found</h3>
                      <p className="text-[12px] text-[#6B6B6B] font-sans max-w-xs mx-auto">
                        {searchQuery ? 'Adjust your filters to find matching clients.' : 'Deploy a new client using the provisioning form to see it listed here.'}
                      </p>
                    </div>
                  ) : (
                    /* Cards Listing */
                    <div className="space-y-1">
                      {sortedDeployments.map((deployment) => (
                        <DeploymentCard
                          key={deployment.id}
                          deployment={deployment}
                          onPollingStatusChange={handlePollingStatusChange}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
