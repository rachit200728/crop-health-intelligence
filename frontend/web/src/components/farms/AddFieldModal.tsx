import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { X } from 'lucide-react';
import type { NewField } from '../../services/fieldService';
import { getErrorMessage } from '../../utils/errors';
import './AddFieldModal.css';

const crops = ['Wheat', 'Rice', 'Maize', 'Sugarcane', 'Potato', 'Tomato', 'Cotton'];

interface AddFieldModalProps {
    onClose: () => void;
    onAdd: (field: NewField) => Promise<void>;
}

export default function AddFieldModal({ onClose, onAdd }: AddFieldModalProps) {
    const [name, setName] = useState('');
    const [crop, setCrop] = useState(crops[0]);
    const [area, setArea] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        function onKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape') onClose();
        }
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [onClose]);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (submitting) return;

        const areaNumber = Number(area);
        if (!name.trim()) {
            setError('Please enter a field name.');
            return;
        }
        if (!area || Number.isNaN(areaNumber) || areaNumber <= 0) {
            setError('Area must be a number greater than 0.');
            return;
        }

        setError('');
        setSubmitting(true);
        try {
            await onAdd({ name: name.trim(), crop, areaAcres: areaNumber });
        } catch (err) {
            setError(getErrorMessage(err));
            setSubmitting(false);
        }
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal-box"
                role="dialog"
                aria-modal="true"
                aria-label="Add field"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-head">
                    <h2>Add field</h2>
                    <button className="modal-close" onClick={onClose} aria-label="Close">
                        <X size={18} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <label>
                        Field name
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. North field"
                            autoFocus
                        />
                    </label>

                    <label>
                        Crop
                        <select value={crop} onChange={(e) => setCrop(e.target.value)}>
                            {crops.map((c) => (
                                <option key={c} value={c}>
                                    {c}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label>
                        Area (acres)
                        <input
                            type="number"
                            min="0"
                            step="0.1"
                            value={area}
                            onChange={(e) => setArea(e.target.value)}
                            placeholder="e.g. 4.5"
                        />
                    </label>

                    {error && <p className="modal-error">{error}</p>}

                    <button type="submit" className="modal-submit" disabled={submitting}>
                        {submitting ? 'Adding...' : 'Add field'}
                    </button>
                </form>
            </div>
        </div>
    );
}