const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to handle API responses
async function handleResponse(res) {
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(error.error || `API Error: ${res.status}`);
  }
  return res.json();
}

export const api = {
  // OCR
  extractPrescription: async (file) => {
    const formData = new FormData();
    formData.append('prescription', file);
    
    const res = await fetch(`${API_URL}/ocr/extract`, {
      method: 'POST',
      body: formData
    });
    return handleResponse(res);
  },

  // Medicines
  searchMedicines: async (query) => {
    const res = await fetch(`${API_URL}/medicines/search?query=${encodeURIComponent(query)}`);
    return handleResponse(res);
  },

  getAllMedicines: async () => {
    const res = await fetch(`${API_URL}/medicines`);
    return handleResponse(res);
  },

  // Pharmacies
  getPharmacies: async (locality, lat, lng) => {
    const params = new URLSearchParams();
    if (locality) params.append('locality', locality);
    if (lat) params.append('lat', lat);
    if (lng) params.append('lng', lng);
    
    const res = await fetch(`${API_URL}/pharmacies?${params}`);
    return handleResponse(res);
  },

  // Stock
  checkAvailability: async (medicineIds, locality) => {
    const res = await fetch(`${API_URL}/stock/availability`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ medicineIds, locality })
    });
    return handleResponse(res);
  },

  // Admin
  getAdminStats: async (token) => {
    const res = await fetch(`${API_URL}/admin/stats`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return handleResponse(res);
  },

  updateStock: async (token, data) => {
    const res = await fetch(`${API_URL}/admin/stocks`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    return handleResponse(res);
  }
};