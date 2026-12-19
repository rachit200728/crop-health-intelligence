import './DiseaseRiskCard.css';

type Risk = 'high' | 'medium' | 'low';

interface Threat {
    name: string;
    field: string;
    level: Risk;
}

const score = 62;

const threats: Threat[] = [
    { name: 'Leaf blight', field: 'North field', level: 'high' },
    { name: 'Powdery mildew', field: 'East plot', level: 'medium' },
    { name: 'Rust', field: 'South field', level: 'low' },
];

export default function DiseaseRiskCard() {
    return (
        <div className="card risk-card">
            <h2>Disease risk</h2>

            <svg viewBox="0 0 200 110" className="gauge" role="img" aria-label={`Risk score ${score} percent`}>
                <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    pathLength="100"
                    className="gauge-track"
                />
                <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    pathLength="100"
                    strokeDasharray={`${score} 100`}
                    className="gauge-fill"
                />
                <text x="100" y="88" textAnchor="middle" className="gauge-value">
                    {score}%
                </text>
                <text x="100" y="106" textAnchor="middle" className="gauge-label">
                    Moderate risk
                </text>
            </svg>

            <ul className="threat-list">
                {threats.map((t) => (
                    <li key={t.name} className="threat">
                        <span className={`risk-dot ${t.level}`} />
                        <div className="threat-text">
                            <span className="threat-name">{t.name}</span>
                            <span className="threat-field">{t.field}</span>
                        </div>
                        <span className="threat-level">{t.level}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}