import { useState } from 'react';
import { deployClient } from '../api';

export default function OnboardingForm({ onDeploySuccess, triggerToast }) {
  const [clientName, setClientName] = useState('');
  const [domain, setDomain] = useState('');
  const [dockerImage, setDockerImage] = useState('');

  // Validation errors
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState(null);

  const validate = () => {
    const newErrors = {};

    if (!clientName.trim()) {
      newErrors.clientName = 'Client name is required';
    } else if (clientName.trim().length < 2) {
      newErrors.clientName = 'Client name must be at least 2 characters';
    }

    const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9](?:\.[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9])*$/;
    if (!domain.trim()) {
      newErrors.domain = 'Domain is required';
    } else if (!domainRegex.test(domain.trim())) {
      newErrors.domain = 'Invalid domain format (e.g. client.ourplatform.com)';
    }

    const dockerRegex = /^[a-z0-9]+(?:[._-][a-z0-9]+)*(?:\/[a-z0-9]+(?:[._-][a-z0-9]+)*)*(?::[a-zA-Z0-9_.-]+)?$/;
    if (!dockerImage.trim()) {
      newErrors.dockerImage = 'Docker image is required';
    } else if (!dockerRegex.test(dockerImage.trim())) {
      newErrors.dockerImage = 'Invalid Docker image name or tag (e.g. nginx:latest)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        clientName: clientName.trim(),
        domain: domain.trim(),
        dockerImage: dockerImage.trim()
      };

      const result = await deployClient(payload);

      // Trigger success notifications
      triggerToast('Client deployment initiated successfully');
      if (onDeploySuccess) {
        onDeploySuccess(result);
      }

      // Reset form
      setClientName('');
      setDomain('');
      setDockerImage('');
    } catch (err) {
      console.error(err);
      setApiError(err.message || 'Failed to initiate deployment. Please verify backend is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-[#E4E2DC] rounded-[8px] p-6 select-none font-sans shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
      <div className="mb-4">
        <h2 className="font-sans font-medium text-[11px] text-[#AAAAAA] uppercase tracking-[0.12em]">
          New Client Deployment
        </h2>
        <div className="w-full h-[1px] bg-[#E4E2DC] mt-2.5"></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Client Name */}
        <div>
          <label className="block text-[11px] font-semibold text-[#6B6B6B] uppercase tracking-[0.06em] mb-1.5">
            Client Name
          </label>
          <input
            type="text"
            value={clientName}
            onChange={(e) => {
              setClientName(e.target.value);
              if (errors.clientName) setErrors({ ...errors, clientName: null });
            }}
            placeholder="Acme Corp"
            disabled={isSubmitting}
            className={`w-full h-9 px-3 text-[13px] bg-[#FAFAF8] border rounded-[6px] text-[#1C1C1C] placeholder-[#9B9B9B]/60 focus:outline-none focus:ring-0 transition-all ${
              errors.clientName 
                ? 'border-[#DC2626] focus:border-[#DC2626]' 
                : 'border-[#E4E2DC] focus:border-[#1C1C1C]'
            }`}
          />
          {errors.clientName && (
            <p className="mt-1.5 text-[11px] text-[#DC2626] font-sans flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-[#DC2626]"></span>
              {errors.clientName}
            </p>
          )}
        </div>

        {/* Domain */}
        <div>
          <label className="block text-[11px] font-semibold text-[#6B6B6B] uppercase tracking-[0.06em] mb-1.5">
            Domain
          </label>
          <input
            type="text"
            value={domain}
            onChange={(e) => {
              setDomain(e.target.value);
              if (errors.domain) setErrors({ ...errors, domain: null });
            }}
            placeholder="client.ourplatform.com"
            disabled={isSubmitting}
            className={`w-full h-9 px-3 text-[13px] bg-[#FAFAF8] border rounded-[6px] font-mono text-[#1C1C1C] placeholder-[#9B9B9B]/60 focus:outline-none focus:ring-0 transition-all ${
              errors.domain 
                ? 'border-[#DC2626] focus:border-[#DC2626]' 
                : 'border-[#E4E2DC] focus:border-[#1C1C1C]'
            }`}
          />
          {errors.domain && (
            <p className="mt-1.5 text-[11px] text-[#DC2626] font-sans flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-[#DC2626]"></span>
              {errors.domain}
            </p>
          )}
        </div>

        {/* Docker Image */}
        <div>
          <label className="block text-[11px] font-semibold text-[#6B6B6B] uppercase tracking-[0.06em] mb-1.5">
            Docker Image
          </label>
          <input
            type="text"
            value={dockerImage}
            onChange={(e) => {
              setDockerImage(e.target.value);
              if (errors.dockerImage) setErrors({ ...errors, dockerImage: null });
            }}
            placeholder="nginx:latest"
            disabled={isSubmitting}
            className={`w-full h-9 px-3 text-[13px] bg-[#FAFAF8] border rounded-[6px] font-mono text-[#1C1C1C] placeholder-[#9B9B9B]/60 focus:outline-none focus:ring-0 transition-all ${
              errors.dockerImage 
                ? 'border-[#DC2626] focus:border-[#DC2626]' 
                : 'border-[#E4E2DC] focus:border-[#1C1C1C]'
            }`}
          />
          {errors.dockerImage && (
            <p className="mt-1.5 text-[11px] text-[#DC2626] font-sans flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-[#DC2626]"></span>
              {errors.dockerImage}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full h-9 text-white text-[13px] rounded-[6px] font-medium flex items-center justify-center gap-2 transition-all select-none border border-transparent shrink-0 ${
            isSubmitting
              ? 'bg-[#1C1C1C]/75 cursor-not-allowed'
              : 'bg-[#1C1C1C] hover:bg-[#2C2C2C] active:bg-black cursor-pointer'
          }`}
        >
          {isSubmitting ? (
            <>
              {/* White Spinner */}
              <svg className="animate-spin h-3.5 w-3.5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Deploying...
            </>
          ) : (
            <>
              {/* Rocket icon */}
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.41a14.98 14.98 0 00-6.16 12.12 14.98 14.98 0 0012.12-6.16z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.63 8.41a6 6 0 00-7.38 5.84h4.8m2.58-5.84a14.97 14.97 0 00-6.16 12.12" />
              </svg>
              Deploy Client
            </>
          )}
        </button>

        {/* General API error info */}
        {apiError && (
          <div className="bg-[#FEE2E2] border border-[#FEE2E2]/60 text-[#991B1B] p-3 rounded-[6px] text-[11.5px] font-mono select-text mt-3 flex gap-2">
            <svg className="w-3.5 h-3.5 shrink-0 text-[#991B1B] mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <span className="font-bold">Error:</span> {apiError}
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
