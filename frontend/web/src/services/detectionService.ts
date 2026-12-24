import { api } from './api';
import type { DetectionResult } from '../types/detection';

export async function analyzeLeaf(file: File): Promise<DetectionResult> {
    const form = new FormData();
    form.append('image', file);
    const { data } = await api.post<DetectionResult>('/api/detect', form);
    return data;
}