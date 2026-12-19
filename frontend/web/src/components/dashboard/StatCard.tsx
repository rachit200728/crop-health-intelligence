import type { LucideIcon } from 'lucide-react';
import './StatCard.css';

interface StatCardProps {
    label: string;
    value: string;
    icon: LucideIcon;
    change?: string;
    highlight?: boolean;
}

export default function StatCard({ label, value, icon: Icon, change, highlight }: StatCardProps) {
    return (
        <div className={highlight ? 'card stat-card highlight' : 'card stat-card'}>
            <span className="stat-icon">
                <Icon size={18} strokeWidth={1.75} />
            </span>
            <div className="stat-text">
                <span className="stat-label">{label}</span>
                <span className="stat-value">{value}</span>
            </div>
            {change && <span className="stat-change">{change}</span>}
        </div>
    );
}