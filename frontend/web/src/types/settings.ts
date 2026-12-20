import type { Severity } from './detection';

export interface AppSettings {
    name: string;
    email: string;
    units: 'metric' | 'imperial';
    alertLevel: Severity;
    notifications: {
        highRisk: boolean;
        weeklySummary: boolean;
        weather: boolean;
    };
}