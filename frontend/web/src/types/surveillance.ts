import type { Severity } from './detection';

export interface DiseaseAlert {
    id: number;
    disease: string;
    crop: string;
    region: string;
    severity: Severity;
    cases: number;
    reported: string;
}

export type AlertFilter = 'all' | Severity;