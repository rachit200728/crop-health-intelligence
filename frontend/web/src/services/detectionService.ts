import { api } from './api';
import type { DetectionResult } from '../types/detection';

export async function analyzeLeaf(file: File, fieldId?: number): Promise<DetectionResult> {
    const form = new FormData();
    form.append('image', file);
    if (fieldId !== undefined) {
        form.append('field_id', String(fieldId));
    }
    const { data } = await api.post<DetectionResult>('/api/detect', form);
    return data;
}