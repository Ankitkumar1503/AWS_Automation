
/**
 * StatusBadge Component
 * Shows a light themed, color-coded status badge with a dot indicator.
 * The dot pulses when the status is "Running".
 *
 * @param {Object} props
 * @param {string} props.status - The status (Pending, Running, Completed, Failed)
 */
export default function StatusBadge({ status = 'Pending' }) {
  const normStatus = status.trim().toLowerCase();

  let badgeStyles = 'bg-slate-100 text-slate-700';
  let dotStyles = 'bg-slate-500';
  let text = 'UNKNOWN';

  if (normStatus === 'pending') {
    badgeStyles = 'bg-[#FEF3C7] text-[#92400E]';
    dotStyles = 'bg-[#D97706]';
    text = 'PENDING';
  } else if (normStatus === 'running') {
    badgeStyles = 'bg-[#DBEAFE] text-[#1E40AF]';
    dotStyles = 'bg-[#2563EB]';
    text = 'RUNNING';
  } else if (normStatus === 'completed') {
    badgeStyles = 'bg-[#DCFCE7] text-[#166534]';
    dotStyles = 'bg-[#16A34A]';
    text = 'COMPLETED';
  } else if (normStatus === 'failed') {
    badgeStyles = 'bg-[#FEE2E2] text-[#991B1B]';
    dotStyles = 'bg-[#DC2626]';
    text = 'FAILED';
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] border border-transparent text-[11px] font-mono font-medium tracking-wider select-none ${badgeStyles}`}>
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        {normStatus === 'running' && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#2563EB] opacity-75 animate-ping"></span>
        )}
        <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${dotStyles} ${normStatus === 'running' ? 'animate-pulse' : ''}`}></span>
      </span>
      {text}
    </span>
  );
}
