import { MapPin } from 'lucide-react';
import type { DiseaseAlert } from '../../types/surveillance';
import './AlertRow.css';

interface AlertRowProps {
    alert: DiseaseAlert;
    maxCases: number;
}

export default function AlertRow({ alert, maxCases }: AlertRowProps) {
    const width = Math.round((alert.cases / maxCases) * 100);

    return (
        <li className="card surv-alert">
            <span className={`surv-bar ${alert.severity}`} />

            <div className="surv-main">
                <p className="surv-disease">{alert.disease}</p>
                <p className="surv-meta">
                    <MapPin size={13} />
                    {alert.region} · {alert.crop}
                </p>
            </div>

            <div className="surv-cases">
                <span className="surv-cases-value">{alert.cases} cases</span>
                <div className="surv-cases-track">
                    <div className="surv-cases-fill" style={{ width: `${width}%` }} />
                </div>
            </div>

            <span className="surv-time">{alert.reported}</span>
            <span className={`surv-level ${alert.severity}`}>{alert.severity}</span>
        </li>
    );
}