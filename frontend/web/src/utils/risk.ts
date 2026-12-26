import type { Severity } from '../types/detection';

export const RISK_LABEL: Record<Severity, string> = {
    high: 'High',
    medium: 'Moderate',
    low: 'Low',
};