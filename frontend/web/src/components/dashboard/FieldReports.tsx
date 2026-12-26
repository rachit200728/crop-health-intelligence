import { ChevronRight } from 'lucide-react';
import type { Report } from '../../types/dashboard';
import './FieldReport.css';

interface FieldReportsProps {
    reports: Report[];
}

export default function FieldReports({ reports }: FieldReportsProps) {
    return (
        <div className="card reports-card">
            <div className="reports-head">
                <h2>Recent field reports</h2>
                <button className="view-all">
                    View all <ChevronRight size={14} />
                </button>
            </div>

            {reports.length > 0 ? (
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
            ) : (
                <p className="reports-empty">No scans yet. Analyze a leaf photo and the report will appear here.</p>
            )}
        </div>
    );
}