import { useState, useEffect } from 'react';
import StatusBadge from './StatusBadge';
import { useDeploymentStatus } from '../hooks/useDeploymentStatus';

// Helper to format relative time
function getRelativeTime(timestamp) {
  if (!timestamp) return 'just now';
  const now = new Date();
  const date = new Date(timestamp);
  const diffInMs = now - date;

  if (diffInMs < 0) return 'just now';

  const diffInSeconds = Math.floor(diffInMs / 1000);
  if (diffInSeconds < 10) return 'just now';
  if (diffInSeconds < 60) return 'less than a minute ago';

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes === 1) return '1 minute ago';
  if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours === 1) return '1 hour ago';
  if (diffInHours < 24) return `${diffInHours} hours ago`;

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays === 1) return '1 day ago';
  return `${diffInDays} days ago`;
}

// Helper to format timestamps inside logs nicely
function formatLogTime(timeStr) {
  if (!timeStr) return '';
  try {
    const d = new Date(timeStr);
    if (isNaN(d.getTime())) return timeStr;
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    const ms = String(d.getMilliseconds()).padStart(3, '0');
    return `${hh}:${mm}:${ss}.${ms}`;
  } catch {
    return timeStr;
  }
}

// Parser for logs to make it robust
function parseLogs(rawLogs) {
  if (!rawLogs) return [];

  if (typeof rawLogs === 'string') {
    return rawLogs.split('\n').filter(line => line.length > 0).map((line, idx) => {
      const timestampMatch = line.match(/^(\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(?:\.\d+)?Z?)\s*(.*)/);
      if (timestampMatch) {
        return { id: idx, time: timestampMatch[1], message: timestampMatch[2] };
      }
      return { id: idx, time: null, message: line };
    });
  }

  if (Array.isArray(rawLogs)) {
    return rawLogs.map((log, idx) => {
      if (typeof log === 'string') {
        const timestampMatch = log.match(/^(\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(?:\.\d+)?Z?)\s*(.*)/);
        if (timestampMatch) {
          return { id: idx, time: timestampMatch[1], message: timestampMatch[2] };
        }
        return { id: idx, time: null, message: log };
      }
      if (typeof log === 'object' && log !== null) {
        const time = log.timestamp || log.time || log.createdAt || null;
        const message = log.message || log.text || log.log || JSON.stringify(log);
        return { id: idx, time, message };
      }
      return { id: idx, time: null, message: String(log) };
    });
  }

  return [];
}

// Highlight logs message text
function getLogMessageStyle(message) {
  const lower = message.toLowerCase();
  if (lower.includes('[error]') || lower.includes('fail') || lower.includes('error:')) {
    return 'text-[#DC2626]'; // error red
  }
  if (lower.includes('[warn]') || lower.includes('warning:')) {
    return 'text-[#D97706]'; // warning amber
  }
  if (lower.includes('[success]') || lower.includes('success:')) {
    return 'text-[#16A34A]'; // success green
  }
  if (lower.includes('[info]')) {
    return 'text-[#2563EB]'; // active blue
  }
  return 'text-[#94A3B8]'; // standard log text color
}

export default function DeploymentCard({ deployment, onPollingStatusChange }) {
  const [logsExpanded, setLogsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Use the polling hook for live updates
  const { status, logs, isPolling } = useDeploymentStatus(
    deployment.id,
    deployment.status,
    deployment.logs
  );

  // Trigger callback when isPolling or status changes to let parent sync if needed
  useEffect(() => {
    if (onPollingStatusChange) {
      onPollingStatusChange(deployment.id, { status, logs, isPolling });
    }
  }, [status, logs, isPolling, deployment.id, onPollingStatusChange]);

  const parsedLogs = parseLogs(logs);

  const handleCopyLogs = (e) => {
    e.stopPropagation();
    const textToCopy = parsedLogs
      .map(l => (l.time ? `[${l.time}] ` : '') + l.message)
      .join('\n');
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border border-[#E4E2DC] rounded-[8px] p-4 flex flex-col gap-3 transition-all duration-150 hover:border-[#1C1C1C]/35 relative mb-3 font-sans shadow-[0_1px_3px_rgba(0,0,0,0.04)] select-none">
      {/* Header Row */}
      <div 
        onClick={() => setLogsExpanded(!logsExpanded)}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
      >
        {/* Left Info: Client + Domain + Docker Image */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 flex-1">
          <div className="flex flex-col">
            <span className="font-sans font-semibold text-[14px] text-[#1C1C1C] leading-snug">
              {deployment.clientName}
            </span>
            <span className="font-mono text-[12px] text-[#6B6B6B] select-text mt-0.5">
              {deployment.domain}
            </span>
          </div>
          
          <div>
            {/* Monospace docker image badge */}
            <span className="inline-flex items-center bg-[#F5F4EF] text-[#1C1C1C] border border-[#E4E2DC] px-2 py-0.5 rounded-[4px] font-mono text-[11px] select-text">
              {deployment.dockerImage}
            </span>
          </div>
        </div>

        {/* Right Info: Live Polling + Status Badge + Chevron Toggle */}
        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
          {/* Live Polling Indicator */}
          {isPolling && (
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10px] font-mono font-medium tracking-wider text-[#16A34A] bg-[#DCFCE7] border border-transparent select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-blink"></span>
              LIVE
            </span>
          )}
          
          <StatusBadge status={status} />

          <button 
            className="text-[#6B6B6B] hover:text-[#1C1C1C] p-0.5 rounded transition-colors"
            aria-label={logsExpanded ? "Collapse logs" : "Expand logs"}
          >
            <svg 
              className={`w-4 h-4 transform transition-transform duration-150 ${logsExpanded ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Logs Collapsible Area */}
      {logsExpanded && (
        <div className="bg-[#1C1C1C] rounded-[6px] p-3 font-mono text-[11px] leading-relaxed text-[#94A3B8] select-text animate-fadeIn">
          <div className="flex items-center justify-between border-b border-[#2C2C2C] pb-2 mb-2">
            <span className="text-[#6B6B6B] font-bold uppercase tracking-wider text-[10px]">Console Output</span>
            <button
              onClick={handleCopyLogs}
              className="text-[10px] text-[#94A3B8] hover:text-white border border-[#2C2C2C] hover:border-[#3C3C3C] bg-[#1C1C1C] px-2.5 py-0.5 rounded transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          
          <div className="max-h-40 overflow-y-auto custom-scrollbar font-mono">
            {parsedLogs.length === 0 ? (
              <div className="text-[#6B6B6B] italic py-1">No logs generated.</div>
            ) : (
              parsedLogs.map((log) => (
                <div key={log.id} className="flex gap-3.5 py-0.5 hover:bg-white/5">
                  {log.time && (
                    <span className="text-[#475569] select-none shrink-0">
                      [{formatLogTime(log.time)}]
                    </span>
                  )}
                  <span className={`${getLogMessageStyle(log.message)} break-all`}>
                    {log.message}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Relative Time at bottom right of card */}
      <div className="flex justify-end select-none mt-1">
        <span className="text-[11px] text-[#9B9B9B] font-sans">
          {getRelativeTime(deployment.createdAt)}
        </span>
      </div>
    </div>
  );
}
