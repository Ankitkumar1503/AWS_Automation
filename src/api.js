const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * Fetches the list of all active/past deployments.
 * Tries GET /api/deployments first, and falls back to GET /api/deploy.
 * @returns {Promise<Array>} List of deployments
 */
export async function fetchDeployments() {
  try {
    const response = await fetch(`${API_BASE}/api/deployments`);
    if (response.ok) {
      return await response.json();
    }
  } catch (e) {
    console.warn("GET /api/deployments failed, trying GET /api/deploy fallback", e);
  }

  const fallbackResponse = await fetch(`${API_BASE}/api/deploy`);
  if (!fallbackResponse.ok) {
    throw new Error(`Failed to fetch deployments: ${fallbackResponse.statusText}`);
  }
  return fallbackResponse.json();
}

/**
 * Deploys a new client.
 * Calls POST /api/deploy with body: { clientName, domain, dockerImage }
 * @param {Object} data - { clientName, domain, dockerImage }
 * @returns {Promise<Object>} The created deployment object
 */
export async function deployClient(data) {
  const response = await fetch(`${API_BASE}/api/deploy`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || errorData.error || `Deployment failed with status ${response.status}`);
  }
  return response.json();
}

/**
 * Fetches the live status and logs of a specific deployment.
 * Calls GET /api/status/:id
 * @param {string|number} id - Deployment ID
 * @returns {Promise<Object>} Status update object containing status and logs
 */
export async function getDeploymentStatus(id) {
  const response = await fetch(`${API_BASE}/api/status/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch status for deployment ${id}: ${response.statusText}`);
  }
  return response.json();
}
