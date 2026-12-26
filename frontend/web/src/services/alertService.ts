import { api } from './api';
import type { DiseaseAlert } from '../types/surveillance';

export async function getAlerts(): Promise<DiseaseAlert[]> {
    const { data } = await api.get<DiseaseAlert[]>('/api/alerts');
    return data;
}