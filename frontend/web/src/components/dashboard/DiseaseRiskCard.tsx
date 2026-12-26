import { RISK_LABEL } from '../../utils/risk';
import type { Threat } from '../../types/dashboard';
import type { Severity } from '../../types/detection';
import './DiseaseRiskCard.css';

interface DiseaseRiskCardProps {
    score: number | null;
    level: Severity | null;
    threats: Threat[];
}

export default function DiseaseRiskCard({ score, level, threats }: DiseaseRiskCardProps) {
    const label = level ? `${RISK_LABEL[level]} risk` : 'No scans yet';

    return (
        <div className="card risk-card">
            <h2>Disease risk</h2>

            <svg
                viewBox="0 0 200 110"
                className="gauge"
                role="img"
                aria-label={score === null ? 'No risk score yet' : `Risk score ${score} percent`}
            >
                <path d="M 20 100 A 80 80 0 0 1 180 100" pathLength="100" className="gauge-track" />
                <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    pathLength="100"
                    strokeDasharray={`${score ?? 0} 100`}
                    className="gauge-fill"
                />
                <text x="100" y="88" textAnchor="middle" className="gauge-value">
                    {score === null ? '–' : `${score}%`}
                </text>
                <text x="100" y="106" textAnchor="middle" className="gauge-label">
                    {label}
                </text>
            </svg>

            {threats.length > 0 ? (
                <ul className="threat-list">
                    {threats.map((t) => (
                        <li key={`${t.name}-${t.field}`} className="threat">
                            <span className={`risk-dot ${t.level}`} />
                            <div className="threat-text">
                                <span className="threat-name">{t.name}</span>
                                <span className="threat-field">{t.field}</span>
                            </div>
                            <span className="threat-level">{t.level}</span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="threat-empty">
                    {score === null
                        ? 'Scan a leaf photo to see disease threats.'
                        : 'No disease threats in your latest scans.'}
                </p>
            )}
        </div>
    );
}