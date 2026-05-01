const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, options);
  if (!res.ok) throw new Error('API request failed');
  return res.json();
}

async function post(path, body) {
  return request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
}

export const api = {
  health: () => request('/health'),
  matchExplanation: (payload) => post('/ai/match-explanation', payload),
  apartmentAnalysis: (payload) => post('/ai/apartment-analysis', payload),
  chat: (payload) => post('/ai/chat', payload)
};
