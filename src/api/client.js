const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

function getToken() {
  return localStorage.getItem('token');
}

export async function apiRequest(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...options.headers,
  };

  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}

export const api = {
  login: (email, password) =>
    apiRequest('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => apiRequest('/me'),
  projects: () => apiRequest('/projects'),
  project: (id) => apiRequest(`/projects/${id}`),
  createProject: (body) =>
    apiRequest('/projects', { method: 'POST', body: JSON.stringify(body) }),
  tasks: (projectId) =>
    apiRequest(projectId ? `/tasks?project_id=${projectId}` : '/tasks'),
  createTask: (body) =>
    apiRequest('/tasks', { method: 'POST', body: JSON.stringify(body) }),
  updateTask: (id, body) =>
    apiRequest(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  users: () => apiRequest('/users'),
};
