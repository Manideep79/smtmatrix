const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function submitDemoEnquiry(payload) {
  const endpoint = `${API_BASE_URL}/api/demo-request`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(
      data?.message || 'Unable to submit your request right now. Please try again.'
    );
    error.status = response.status;
    error.fieldErrors = data?.errors || {};
    throw error;
  }

  return data;
}
