import type { Severity } from './detection';

export interface TrendPoint {
    week: string;
    health: number | null;
}

export interface Threat {
    name: string;
    field: string;
    level: Severity;
}

export interface Report {
    id: number;
    field: string;
    finding: string;
    level: Severity;
    time: string;
}

export interface DashboardData {
    fieldsMonitored: number;
    scannedFields: number;
    avgHealth: number | null;
    fieldsAtRisk: number;
    riskScore: number | null;
    riskLevel: Severity | null;
    affectedAreaPct: number | null;
    trend: TrendPoint[];
    threats: Threat[];
    reports: Report[];
}