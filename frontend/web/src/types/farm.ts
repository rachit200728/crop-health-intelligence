import type { Severity } from './detection';

export interface Field {
    id: number;
    name: string;
    crop: string;
    areaAcres: number;
    health: number | null;
    risk: Severity | null;
    lastScan: string;
}