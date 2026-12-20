export type Severity = 'high' | 'medium' | 'low';

export type AnalysisStatus = 'idle' | 'loading' | 'done' | 'error';

export interface DetectionResult {
    disease: string;
    crop: string;
    confidence: number;
    severity: Severity;
    description: string;
    actions: string[];
}