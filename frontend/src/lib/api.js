const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000')
  .trim()
  .replace(/\/+$/, '')

function getNetworkErrorMessage() {
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(API_BASE_URL)) {
    return 'Unable to reach the FarmPulse AI backend server. Make sure the backend is running on port 5000.'
  }
  return 'Unable to reach the FarmPulse AI backend server. Please wait a moment and try again (the server may be waking up).'
}

async function request(path, options = {}) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    })
  } catch {
    throw new Error(getNetworkErrorMessage())
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    throw new Error(data?.message || `Request failed with status ${response.status}.`)
  }

  return data
}

export function registerUser({ name, email, password, role }) {
  return request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password, role }),
  })
}

export function loginUser({ email, password }) {
  return request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function fetchCurrentUser(token) {
  return request('/api/auth/me', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export async function analyzeCropLeaf({ imageFile, cropName, description }) {
  const formData = new FormData()
  formData.append('image', imageFile)
  formData.append('cropName', cropName)
  if (description) {
    formData.append('description', description)
  }

  let response
  try {
    response = await fetch(`${API_BASE_URL}/api/crop-doctor/analyze`, {
      method: 'POST',
      body: formData,
    })
  } catch {
    throw new Error(getNetworkErrorMessage())
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    throw new Error(data?.message || `Upload failed with status ${response.status}.`)
  }

  return data
}

export function generateCropPlan(payload) {
  return request('/api/crop-planner/generate', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function lookupMarketPrices(payload) {
  return request('/api/market-intelligence/lookup', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function fetchStudentHubCatalog() {
  return request('/api/student-hub/catalog', { method: 'GET' })
}

export function fetchStudentProjects({ search = '', category = 'all', status = 'all' } = {}) {
  const params = new URLSearchParams()
  if (search.trim()) params.append('search', search.trim())
  if (category && category !== 'all') params.append('category', category)
  if (status && status !== 'all') params.append('status', status)
  const qs = params.toString()
  return request(`/api/student-hub/projects${qs ? `?${qs}` : ''}`, { method: 'GET' })
}

export function fetchMyStudentProjects(token) {
  return request('/api/student-hub/my-projects', {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  })
}

export function submitStudentProject(token, payload) {
  return request('/api/student-hub/projects', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  })
}

export function updateStudentProjectStatus(token, id, status) {
  return request(`/api/student-hub/projects/${id}/status`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ status }),
  })
}

export function deleteStudentProject(token, id) {
  return request(`/api/student-hub/projects/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  })
}

export function fetchCompanies({ search = '', industry = 'all', location = '' } = {}) {
  const params = new URLSearchParams()
  if (search.trim()) params.append('search', search.trim())
  if (industry && industry !== 'all') params.append('industry', industry)
  if (location.trim()) params.append('location', location.trim())
  const qs = params.toString()
  return request(`/api/company-intelligence/companies${qs ? `?${qs}` : ''}`, {
    method: 'GET',
  })
}

export function fetchCompanyOpportunities() {
  return request('/api/company-intelligence/opportunities', { method: 'GET' })
}

export function createCompanyOpportunity(token, payload) {
  return request('/api/company-intelligence/opportunities', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  })
}

export function deleteCompanyOpportunity(token, id) {
  return request(`/api/company-intelligence/opportunities/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  })
}

