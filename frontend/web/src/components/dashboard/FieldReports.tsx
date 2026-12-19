import { ChevronRight } from 'lucide-react';
import './FieldReport.css';

type Risk = 'high' | 'medium' | 'low';

interface Report {
    id: number;
    field: string;
    finding: string;
    level: Risk;
    time: string;
}

const reports: Report[] = [
    { id: 1, field: 'North field', finding: 'Leaf blight spreading on wheat', level: 'high', time: 'Today, 10:42' },
    { id: 2, field: 'East plot', finding: 'Early powdery mildew signs', level: 'medium', time: 'Today, 08:15' },
    { id: 3, field: 'South field', finding: 'Rust spots on a few plants', level: 'low', time: 'Yesterday, 17:30' },
    { id: 4, field: 'West plot', finding: 'No issues found in routine scan', level: 'low', time: 'Yesterday, 09:05' },
];

export default function FieldReports() {
    return (
        <div className="card reports-card">
            <div className="reports-head">
                <h2>Recent field reports</h2>
                <button className="view-all">
                    View all <ChevronRight size={14} />
                </button>
            </div>

            <ul className="reports-list">
                {reports.map((r) => (
                    <li key={r.id} className="report">
                        <span className={`bar ${r.level}`} />
                        <div className="report-text">
                            <span className="report-field">{r.field}</span>
                            <span className="report-finding">{r.finding}</span>
                        </div>
                        <span className="report-time">{r.time}</span>
                        <span className={`report-level ${r.level}`}>{r.level}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}