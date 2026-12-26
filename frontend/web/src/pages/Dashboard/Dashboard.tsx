import { Sprout, HeartPulse, Bug, ShieldAlert } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import CropHealthChart from '../../components/dashboard/CropHealthChart';
import DiseaseRiskCard from '../../components/dashboard/DiseaseRiskCard';
import WeatherCard from '../../components/dashboard/WeatherCard';
import FieldReports from '../../components/dashboard/FieldReports';
import { getDashboard } from '../../services/dashboardService';
import { useFetch } from '../../hooks/useFetch';
import { RISK_LABEL } from '../../utils/risk';
import './Dashboard.css';

export default function Dashboard() {
    const { data, status, error: loadError, retry } = useFetch(getDashboard);

    const d = status === 'ready' ? data : null;
    const dash = '–';

    const stats = [
        { label: 'Fields monitored', value: d ? String(d.fieldsMonitored) : dash, icon: Sprout },
        {
            label: 'Avg crop health',
            value: d && d.avgHealth !== null ? `${d.avgHealth}%` : dash,
            icon: HeartPulse,
        },
        { label: 'Fields at risk', value: d ? String(d.fieldsAtRisk) : dash, icon: Bug },
        {
            label: 'Risk level',
            value: d && d.riskLevel ? RISK_LABEL[d.riskLevel] : dash,
            icon: ShieldAlert,
            highlight: true,
        },
    ];

    return (
        <div className="dashboard">
            <section className="stats-row">
                {stats.map((stat) => (
                    <StatCard key={stat.label} {...stat} />
                ))}
            </section>

            {status === 'loading' && (
                <>
                    <section className="main-row">
                        <div className="card chart-card dash-skeleton" />
                        <div className="card dash-skeleton" />
                        <div className="card dash-skeleton" />
                    </section>
                    <section className="reports-row">
                        <div className="card dash-skeleton" />
                    </section>
                </>
            )}

            {status === 'error' && (
                <div className="card dash-error">
                    <p>{loadError}</p>
                    <button className="dash-retry" onClick={retry}>
                        Try again
                    </button>
                </div>
            )}

            {d && (
                <>
                    <section className="main-row">
                        <CropHealthChart
                            trend={d.trend}
                            avgHealth={d.avgHealth}
                            affectedAreaPct={d.affectedAreaPct}
                        />
                        <DiseaseRiskCard score={d.riskScore} level={d.riskLevel} threats={d.threats} />
                        <WeatherCard />
                    </section>

                    <section className="reports-row">
                        <FieldReports reports={d.reports} />
                    </section>
                </>
            )}
        </div>
    );
}