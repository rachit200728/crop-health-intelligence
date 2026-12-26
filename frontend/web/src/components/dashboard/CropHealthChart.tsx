import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { TrendPoint } from '../../types/dashboard';
import './CropHealthChart.css';

interface CropHealthChartProps {
    trend: TrendPoint[];
    avgHealth: number | null;
    affectedAreaPct: number | null;
}

export default function CropHealthChart({ trend, avgHealth, affectedAreaPct }: CropHealthChartProps) {
    const hasData = trend.some((p) => p.health !== null);
    const onTrack = avgHealth !== null && avgHealth >= 80;

    return (
        <div className="card chart-card">
            <div className="chart-head">
                <div className="chart-title">
                    <h2>Crop health</h2>
                    {avgHealth !== null && (
                        <span className={onTrack ? 'status-pill' : 'status-pill warn'}>
                            <span className="status-dot" />
                            {onTrack ? 'On track' : 'Needs attention'}
                        </span>
                    )}
                </div>
                <span className="chart-range">Last 8 weeks</span>
            </div>

            <div className="chart-metrics">
                <div className="metric">
                    <span className="metric-label">Avg health</span>
                    <span className="metric-value">{avgHealth !== null ? `${avgHealth}%` : '–'}</span>
                </div>
                <div className="metric">
                    <span className="metric-label">Affected area</span>
                    <span className="metric-value">{affectedAreaPct !== null ? `${affectedAreaPct}%` : '–'}</span>
                </div>
            </div>

            <div className="chart-area">
                {hasData ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={trend} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="healthFill" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#4f7560" stopOpacity={0.25} />
                                    <stop offset="100%" stopColor="#4f7560" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <YAxis hide domain={[50, 100]} />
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
                                connectNulls
                                stroke="#3f5f4d"
                                strokeWidth={2}
                                fill="url(#healthFill)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : (
                    <p className="chart-empty">No scans yet. Analyze a leaf photo and your trend will appear here.</p>
                )}
            </div>
        </div>
    );
}