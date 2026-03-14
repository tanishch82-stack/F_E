import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';
import { authAPI, bordersAPI, documentsAPI } from './api';

// User authentication store
export const user = writable({
	isAuthenticated: false,
	id: null,
	name: null,
	token: null
});

// Auth helper function
export async function authenticateUser(officerId, password) {
	try {
		const response = await authAPI.login(officerId, password);
		const token = response.data.access_token;
		
		if (browser) {
			localStorage.setItem('authToken', token);
		}
		
		user.set({
			isAuthenticated: true,
			id: officerId,
			name: officerId,
			token
		});
		
		return true;
	} catch (error) {
		console.error('Authentication failed:', error);
		return false;
	}
}

// Logout function
export function logoutUser() {
	if (browser) {
		localStorage.removeItem('authToken');
	}
	user.set({
		isAuthenticated: false,
		id: null,
		name: null,
		token: null
	});
}

// Border type selection store
export const borderType = writable(null);

// Vehicle entries store
export const vehicleEntries = writable([]);

// Flight entries store
export const flightEntries = writable([]);

// Ship entries store
export const shipEntries = writable([]);

// Data loading functions
export async function loadVehicles() {
	try {
		const response = await bordersAPI.getVehicles();
		vehicleEntries.set(response.data);
	} catch (error) {
		console.error('Error loading vehicles:', error);
		// Fallback to mock data
		vehicleEntries.set([
			{ id: 1, name: 'Carlos Méndez', licensePlate: 'ABC-1234', status: 'Cleared' },
			{ id: 2, name: 'Sarah Johnson', licensePlate: 'XYZ-9876', status: 'Cleared' },
			{ id: 3, name: 'Wei Zhang', licensePlate: 'DEF-5678', status: 'Flagged' },
			{ id: 4, name: 'Amara Osei', licensePlate: 'GHI-3210', status: 'Cleared' },
			{ id: 5, name: 'Ivan Petrov', licensePlate: 'JKL-6543', status: 'Flagged' },
			{ id: 6, name: 'Maria Silva', licensePlate: 'MNO-8765', status: 'Cleared' }
		]);
	}
}

export async function loadFlights() {
	try {
		const response = await bordersAPI.getFlights();
		flightEntries.set(response.data);
	} catch (error) {
		console.error('Error loading flights:', error);
		// Fallback to mock data
		flightEntries.set([
			{ id: 1, name: 'James Wilson', flightNumber: 'AI-101', airline: 'Air India', seat: '12A', status: 'Cleared' },
			{ id: 2, name: 'Emma Taylor', flightNumber: 'BA-256', airline: 'British Airways', seat: '8C', status: 'Cleared' },
			{ id: 3, name: 'Ahmed Hassan', flightNumber: 'EK-512', airline: 'Emirates', seat: '15B', status: 'Flagged' },
			{ id: 4, name: 'Lisa Chen', flightNumber: 'SQ-88', airline: 'Singapore Airlines', seat: '1A', status: 'Cleared' },
			{ id: 5, name: 'Raj Kumar', flightNumber: 'AI-202', airline: 'Air India', seat: '22D', status: 'Flagged' },
			{ id: 6, name: 'Sophie Martin', flightNumber: 'AF-456', airline: 'Air France', seat: '5F', status: 'Cleared' }
		]);
	}
}

export async function loadShips() {
	try {
		const response = await bordersAPI.getShips();
		shipEntries.set(response.data);
	} catch (error) {
		console.error('Error loading ships:', error);
		// Fallback to mock data
		shipEntries.set([
			{ id: 1, name: 'Robert Johnson', vessel: 'Ocean Navigator', port: 'Port Authority A', cargo: 'Electronics', status: 'Cleared' },
			{ id: 2, name: 'Yuki Tanaka', vessel: 'Asia Bridge', port: 'Port Authority B', cargo: 'Textiles', status: 'Cleared' },
			{ id: 3, name: 'Maria Santos', vessel: 'Trade Master', port: 'Port Authority C', cargo: 'Chemicals', status: 'Flagged' },
			{ id: 4, name: 'Hans Mueller', vessel: 'EU Commerce', port: 'Port Authority D', cargo: 'Machinery', status: 'Cleared' },
			{ id: 5, name: 'Priya Sharma', vessel: 'Eastern Horizon', port: 'Port Authority A', cargo: 'Spices', status: 'Flagged' },
			{ id: 6, name: 'Giovanni Romano', vessel: 'Mediterranean', port: 'Port Authority B', cargo: 'Ceramics', status: 'Cleared' }
		]);
	}
}

// Dashboard stats store - will be updated based on border type
export const dashboardStats = writable({
	title: 'Land Border Dashboard',
	subtitle: 'Ground crossing activity overview.',
	checkType: 'Vehicles Checked',
	vehiclesChecked: 1247,
	successRate: 96.8,
	flaggedToday: 12,
	avgProcessing: '2m 14s'
});

// Document submission store
export const documentForm = writable({
	nationality: '',
	caseType: ''
});

// Document tracking store
export const documentStatus = writable({
	documents: [],
	completedCount: 0,
	totalCount: 0
});
