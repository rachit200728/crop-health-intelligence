import { Trash2 } from 'lucide-react';
import type { Field } from '../../types/farm';
import './FieldCard.css';

interface FieldCardProps {
    field: Field;
    onDelete: (id: number) => void;
}

export default function FieldCard({ field, onDelete }: FieldCardProps) {
    return (
        <div className="card field-card">
            <div className="field-top">
                <div>
                    <p className="field-name">{field.name}</p>
                    <p className="field-meta">
                        {field.crop} · {field.areaAcres} acres
                    </p>
                </div>
                <button
                    className="field-delete"
                    onClick={() => onDelete(field.id)}
                    aria-label={`Delete ${field.name}`}
                >
                    <Trash2 size={16} strokeWidth={1.75} />
                </button>
            </div>

            {field.health !== null && field.risk !== null ? (
                <>
                    <div className="field-health-row">
                        <span>Crop health</span>
                        <span className="field-health-value">{field.health}%</span>
                    </div>
                    <div className="field-health-track">
                        <div className="field-health-fill" style={{ width: `${field.health}%` }} />
                    </div>
                    <div className="field-bottom">
                        <span className="field-scan">Scanned {field.lastScan}</span>
                        <span className={`field-risk ${field.risk}`}>{field.risk} risk</span>
                    </div>
                </>
            ) : (
                <p className="field-unscanned">Not scanned yet</p>
            )}
        </div>
    );
}