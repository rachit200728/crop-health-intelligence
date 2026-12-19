import { Sprout, HeartPulse, Bug, ShieldAlert } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import CropHealthChart from '../../components/dashboard/CropHealthChart';
import DiseaseRiskCard from '../../components/dashboard/DiseaseRiskCard';
import WeatherCard from '../../components/dashboard/WeatherCard';
import FieldReports from '../../components/dashboard/FieldReports';
import './Dashboard.css';

const stats = [
    { label: 'Fields monitored', value: '24', icon: Sprout, change: '+3' },
    { label: 'Avg crop health', value: '87%', icon: HeartPulse, change: '+2.4%' },
    { label: 'Active diseases', value: '6', icon: Bug, change: '-2' },
    { label: 'Risk level', value: 'Moderate', icon: ShieldAlert, highlight: true },
];

export default function Dashboard() {
    return (
        <div className="dashboard">
            <section className="stats-row">
                {stats.map((stat) => (
                    <StatCard key={stat.label} {...stat} />
                ))}
            </section>

            <section className="main-row">
                <CropHealthChart />
                <DiseaseRiskCard />
                <WeatherCard/>
            </section>

            <section className="reports-row">
                <FieldReports />
            </section>
        </div>
    );
}