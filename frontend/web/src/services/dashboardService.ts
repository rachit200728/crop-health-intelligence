import { api } from './api';
import type { DashboardData } from '../types/dashboard';

export async function getDashboard(): Promise<DashboardData> {
    const { data } = await api.get<DashboardData>('/api/dashboard');
    return data;
}