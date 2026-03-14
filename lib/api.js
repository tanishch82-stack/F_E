import axios from 'axios';
import { browser } from '$app/environment';

const API_BASE_URL = browser ? '/api' : 'http://127.0.0.1:8000/api';

const apiClient = axios.create({
	baseURL: API_BASE_URL,
	headers: {
		'Content-Type': 'application/json'
	}
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
	if (browser) {
		const token = localStorage.getItem('authToken');
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
	}
	return config;
});

// Handle responses
apiClient.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response?.status === 401) {
			if (browser) {
				localStorage.removeItem('authToken');
				window.location.href = '/';
			}
		}
		return Promise.reject(error);
	}
);

// Authentication endpoints
export const authAPI = {
	login: (officerId, password) =>
		apiClient.post('/auth/login', { officer_id: officerId, password }),
	logout: () => apiClient.post('/auth/logout')
};

// Border and entry data endpoints
export const bordersAPI = {
	getVehicles: () => apiClient.get('/border/vehicles'),
	getFlights: () => apiClient.get('/border/flights'),
	getShips: () => apiClient.get('/border/ships')
};

// Document endpoints
export const documentsAPI = {
	getRequirements: (nationality, caseType) =>
		apiClient.get('/documents/requirements', {
			params: { nationality, case_type: caseType }
		}),
	uploadDocument: (formData) => apiClient.post('/documents/upload', formData, {
		headers: { 'Content-Type': 'multipart/form-data' }
	}),
	validateDocument: (documentId) =>
		apiClient.post(`/documents/${documentId}/validate`),
	getDocumentStatus: (documentId) =>
		apiClient.get(`/documents/${documentId}/status`)
};

export default apiClient;
