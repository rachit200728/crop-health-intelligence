import { useEffect, useState } from 'react';
import { Bell, MapPin, Bug, ShieldAlert } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import AlertRow from '../../components/surveillance/AlertRow';
import { getAlerts } from '../../services/alertServices';
import { getErrorMessage } from '../../utils/error';
import type { AlertFilter, DiseaseAlert } from '../../types/surveillance';
import './Surveillance.css';

type LoadStatus = 'loading' | 'ready' | 'error';

const filters: { label: string; value: AlertFilter }[] = [
    { label: 'All', value: 'all' },
    { label: 'High', value: 'high' },
    { label: 'Medium', value: 'medium' },
    { label: 'Low', value: 'low' },
];

export default function Surveillance() {
    const [alerts, setAlerts] = useState<DiseaseAlert[]>([]);
    const [status, setStatus] = useState<LoadStatus>('loading');
    const [loadError, setLoadError] = useState('');
    const [attempt, setAttempt] = useState(0);
    const [filter, setFilter] = useState<AlertFilter>('all');

    useEffect(() => {
        let cancelled = false;
        getAlerts()
            .then((data: DiseaseAlert[]) => {
                if (cancelled) return;
                setAlerts(data);
                setStatus('ready');
            })
            .catch((err: unknown) => {
                if (cancelled) return;
                setLoadError(getErrorMessage(err));
                setStatus('error');
            });
        return () => {
            cancelled = true;
        };
    }, [attempt]);

    function handleRetry() {
        setStatus('loading');
        setAttempt((n) => n + 1);
    }

    const ready = status === 'ready';
    const dash = '–';

    const visible = alerts.filter((a) => filter === 'all' || a.severity === filter);
    const maxCases = Math.max(1, ...alerts.map((a) => a.cases));
    const regions = new Set(alerts.map((a) => a.region)).size;
    const totalCases = alerts.reduce((sum, a) => sum + a.cases, 0);
    const highCount = alerts.filter((a) => a.severity === 'high').length;

    return (
        <div className="surveillance">
            <section className="surv-stats">
                <StatCard label="Active alerts" value={ready ? String(alerts.length) : dash} icon={Bell} />
                <StatCard label="Regions affected" value={ready ? String(regions) : dash} icon={MapPin} />
                <StatCard label="Total cases" value={ready ? String(totalCases) : dash} icon={Bug} />
                <StatCard
                    label="High severity"
                    value={ready ? String(highCount) : dash}
                    icon={ShieldAlert}
                    highlight
                />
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

            {status === 'loading' && (
                <ul className="surv-list">
                    {[1, 2, 3].map((n) => (
                        <li key={n} className="card surv-skeleton" />
                    ))}
                </ul>
            )}

            {status === 'error' && (
                <div className="card surv-error">
                    <p>{loadError}</p>
                    <button className="surv-retry" onClick={handleRetry}>
                        Try again
                    </button>
                </div>
            )}

            {ready && visible.length > 0 && (
                <ul className="surv-list">
                    {visible.map((a) => (
                        <AlertRow key={a.id} alert={a} maxCases={maxCases} />
                    ))}
                </ul>
            )}

            {ready && visible.length === 0 && (
                <div className="card surv-empty">
                    {alerts.length === 0 ? 'No alerts reported right now.' : 'No alerts for this filter.'}
                </div>
            )}
        </div>
    );
}