import { useState } from 'react';
import { useEffect } from 'react';
import { getDeploymentStatus } from '../api';

/**
 * Custom hook to poll status and logs of a deployment.
 * Polling occurs every 2500ms and stops when status is "Completed" or "Failed".
 *
 * @param {string|number} id - Deployment ID
 * @param {string} initialStatus - Initial status of the deployment
 * @param {Array|string} initialLogs - Initial logs of the deployment
 * @returns {Object} { status, logs, isPolling }
 */
export function useDeploymentStatus(id, initialStatus, initialLogs) {
  const [status, setStatus] = useState(initialStatus);
  const [logs, setLogs] = useState(initialLogs || []);

  // Sync props to state during rendering to avoid useEffect state update cascades
  const [prevProps, setPrevProps] = useState({ id, initialStatus, initialLogs });
  if (id !== prevProps.id || initialStatus !== prevProps.initialStatus || JSON.stringify(initialLogs) !== JSON.stringify(prevProps.initialLogs)) {
    setPrevProps({ id, initialStatus, initialLogs });
    setStatus(initialStatus);
    setLogs(initialLogs || []);
  }

  // Derive isPolling during render based on the current status
  const isPolling = !!id && (status === 'Pending' || status === 'Running');

  useEffect(() => {
    // If we've completed, failed, or don't have an ID, do not poll
    if (!id || status === 'Completed' || status === 'Failed') {
      return;
    }

    const poll = async () => {
      try {
        const data = await getDeploymentStatus(id);
        if (data) {
          if (data.status) {
            setStatus(data.status);
          }
          if (data.logs) {
            setLogs(data.logs);
          }
        }
      } catch (error) {
        console.error(`Error polling status for deployment ${id}:`, error);
      }
    };

    // Poll immediately or every 2500ms
    const intervalId = setInterval(poll, 2500);

    return () => {
      clearInterval(intervalId);
    };
  }, [id, status]);

  return { status, logs, isPolling };
}
