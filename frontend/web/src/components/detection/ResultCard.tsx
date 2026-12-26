import { Check, Loader2, ScanSearch } from 'lucide-react';
import type { AnalysisStatus, DetectionResult } from '../../types/detection';
import './ResultCard.css';

interface ResultCardProps {
    hasFile: boolean;
    status: AnalysisStatus;
    result: DetectionResult | null;
    errorMessage: string;
    savedTo: string | null;
    onAnalyze: () => void;
}

export default function ResultCard({ hasFile, status, result, errorMessage, savedTo, onAnalyze }: ResultCardProps) {
    if (status === 'done' && result) {
        return (
            <div className="card result-card">
                <div className="result-head">
                    <h2>Result</h2>
                    <span className="demo-tag">Demo result</span>
                </div>

                <div className="result-main">
                    <div>
                        <p className="result-disease">{result.disease}</p>
                        <p className="result-crop">{result.crop}</p>
                    </div>
                    <span className={`severity-pill ${result.severity}`}>{result.severity} severity</span>
                </div>

                <div className="confidence">
                    <div className="confidence-row">
                        <span>Confidence</span>
                        <span className="confidence-value">{result.confidence}%</span>
                    </div>
                    <div className="confidence-track">
                        <div className="confidence-fill" style={{ width: `${result.confidence}%` }} />
                    </div>
                </div>

                <p className="result-description">{result.description}</p>

                <h3>Recommended actions</h3>
                <ul className="actions-list">
                    {result.actions.map((action) => (
                        <li key={action}>{action}</li>
                    ))}
                </ul>

                {savedTo && (
                    <p className="saved-note">
                        <Check size={14} /> Saved to {savedTo}
                    </p>
                )}

                <button className="analyze-btn secondary" onClick={onAnalyze}>
                    Analyze again
                </button>
            </div>
        );
    }

    return (
        <div className="card result-card result-waiting">
            <h2>Result</h2>

            <p className="waiting-text">
                {status === 'loading' && 'Analyzing your photo...'}
                {status === 'error' && (errorMessage || 'Something went wrong. Please try again.')}
                {status === 'idle' &&
                    (hasFile
                        ? 'Photo ready. Click Analyze to detect disease.'
                        : 'Upload a leaf photo to see the detected disease, confidence and recommended actions.')}
            </p>

            <button
                className="analyze-btn"
                onClick={onAnalyze}
                disabled={!hasFile || status === 'loading'}
            >
                {status === 'loading' ? (
                    <Loader2 size={16} className="spin" />
                ) : (
                    <ScanSearch size={16} />
                )}
                {status === 'loading' ? 'Analyzing' : 'Analyze photo'}
            </button>
        </div>
    );
}