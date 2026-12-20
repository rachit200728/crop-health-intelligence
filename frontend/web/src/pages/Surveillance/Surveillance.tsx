import { useState } from 'react';
import { Bell, MapPin, Bug, ShieldAlert } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import AlertRow from '../../components/surveillance/AlertRow';
import type { AlertFilter, DiseaseAlert } from '../../types/surveillance';
import './Surveillance.css';

const alerts: DiseaseAlert[] = [
    { id: 1, disease: 'Leaf blight', crop: 'Wheat', region: 'North Block', severity: 'high', cases: 48, reported: '2 hours ago' },
    { id: 2, disease: 'Brown spot', crop: 'Rice', region: 'River Block', severity: 'high', cases: 31, reported: '5 hours ago' },
    { id: 3, disease: 'Powdery mildew', crop: 'Wheat', region: 'East Block', severity: 'medium', cases: 22, reported: 'Yesterday' },
    { id: 4, disease: 'Late blight', crop: 'Potato', region: 'Hill Block', severity: 'medium', cases: 17, reported: 'Yesterday' },
    { id: 5, disease: 'Rust', crop: 'Wheat', region: 'South Block', severity: 'low', cases: 9, reported: '2 days ago' },
    { id: 6, disease: 'Leaf curl', crop: 'Tomato', region: 'Valley Block', severity: 'low', cases: 6, reported: '3 days ago' },
];

const filters: { label: string; value: AlertFilter }[] = [
    { label: 'All', value: 'all' },
    { label: 'High', value: 'high' },
    { label: 'Medium', value: 'medium' },
    { label: 'Low', value: 'low' },
];

export default function Surveillance() {
    const [filter, setFilter] = useState<AlertFilter>('all');

    const visible = alerts.filter((a) => filter === 'all' || a.severity === filter);
    const maxCases = Math.max(...alerts.map((a) => a.cases));
    const regions = new Set(alerts.map((a) => a.region)).size;
    const totalCases = alerts.reduce((sum, a) => sum + a.cases, 0);
    const highCount = alerts.filter((a) => a.severity === 'high').length;

    return (
        <div className="surveillance">
            <section className="surv-stats">
                <StatCard label="Active alerts" value={String(alerts.length)} icon={Bell} />
                <StatCard label="Regions affected" value={String(regions)} icon={MapPin} />
                <StatCard label="Total cases" value={String(totalCases)} icon={Bug} />
                <StatCard label="High severity" value={String(highCount)} icon={ShieldAlert} highlight />
            </section>

            <div className="surv-toolbar">
                <div className="surv-tabs">
                    {filters.map((f) => (
                        <button
                            key={f.value}
                            className={filter === f.value ? 'surv-tab active' : 'surv-tab'}
                            onClick={() => setFilter(f.value)}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>
                <span className="surv-sample">Sample data</span>
            </div>

            {visible.length > 0 ? (
                <ul className="surv-list">
                    {visible.map((a) => (
                        <AlertRow key={a.id} alert={a} maxCases={maxCases} />
                    ))}
                </ul>
            ) : (
                <div className="card surv-empty">No alerts for this filter.</div>
            )}
        </div>
    );
}