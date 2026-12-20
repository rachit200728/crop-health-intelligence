import { api } from './api';
import type { Field } from '../types/farm';

export interface NewField {
    name: string;
    crop: string;
    areaAcres: number;
}

export async function getFields(): Promise<Field[]> {
    const { data } = await api.get<Field[]>('/api/fields');
    return data;
}

export async function createField(field: NewField): Promise<Field> {
    const { data } = await api.post<Field>('/api/fields', field);
    return data;
}

export async function deleteField(id: number): Promise<void> {
    await api.delete(`/api/fields/${id}`);
}