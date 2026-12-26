import type { Field } from '../../types/farm';
import './FieldPicker.css';

interface FieldPickerProps {
    fields: Field[];
    status: 'loading' | 'ready' | 'error';
    value: number | null;
    onChange: (id: number | null) => void;
}

export default function FieldPicker({ fields, status, value, onChange }: FieldPickerProps) {
    let hint = "The result updates that field's health, risk and last scan.";
    if (status === 'error') {
        hint = "Couldn't load your fields. You can still analyze a photo without saving it.";
    } else if (status === 'ready' && fields.length === 0) {
        hint = 'You have no fields yet. Add one on the Farm Management page.';
    }

    return (
        <div className="card picker-card">
            <label className="picker-label" htmlFor="field-picker">
                Which field is this leaf from?
            </label>
            <select
                id="field-picker"
                className="picker-select"
                value={value ?? ''}
                disabled={status !== 'ready'}
                onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
            >
                <option value="">{status === 'loading' ? 'Loading fields...' : "Don't save to a field"}</option>
                {fields.map((f) => (
                    <option key={f.id} value={f.id}>
                        {f.name} · {f.crop}
                    </option>
                ))}
            </select>
            <p className="picker-hint">{hint}</p>
        </div>
    );
}