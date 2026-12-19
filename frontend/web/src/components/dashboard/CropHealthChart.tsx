import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import './CropHealthChart.css';

const data = [
    { week: 'W1', health: 78 },
    { week: 'W2', health: 81 },
    { week: 'W3', health: 79 },
    { week: 'W4', health: 84 },
    { week: 'W5', health: 86 },
    { week: 'W6', health: 83 },
    { week: 'W7', health: 88 },
    { week: 'W8', health: 87 },
];

export default function CropHealthChart() {
    return (
        <div className="card chart-card">
            <div className="chart-head">
                <div className="chart-title">
                    <h2>Crop health</h2>
                    <span className="status-pill">
                        <span className="status-dot" />
                        On track
                    </span>
                </div>
                <span className="chart-range">Last 8 weeks</span>
            </div>

            <div className="chart-metrics">
                <div className="metric">
                    <span className="metric-label">Avg health</span>
                    <span className="metric-value">87%</span>
                </div>
                <div className="metric">
                    <span className="metric-label">Affected area</span>
                    <span className="metric-value">6.4%</span>
                </div>
            </div>

            <div className="chart-area">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="healthFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#4f7560" stopOpacity={0.25} />
                                <stop offset="100%" stopColor="#4f7560" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <YAxis hide domain={[60, 100]} />
                        <XAxis
                            dataKey="week"
                            interval={0}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fill: '#8a8a85' }}
                        />
                        <Tooltip
                            formatter={(value) => `${value}%`}
                            contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="health"
                            stroke="#3f5f4d"
                            strokeWidth={2}
                            fill="url(#healthFill)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}