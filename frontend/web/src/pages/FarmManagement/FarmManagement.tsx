import { useEffect, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import FieldCard from '../../components/farms/FieldCard';
import AddFieldModal from '../../components/farms/AddFieldModal';
import { createField, deleteField, getFields } from '../../services/fieldService';
import type { NewField } from '../../services/fieldService';
import { getErrorMessage } from '../../utils/error';
import type { Field } from '../../types/farm';
import './FarmManagement.css';

type LoadStatus = 'loading' | 'ready' | 'error';

export default function FarmManagement() {
    const [fields, setFields] = useState<Field[]>([]);
    const [status, setStatus] = useState<LoadStatus>('loading');
    const [loadError, setLoadError] = useState('');
    const [attempt, setAttempt] = useState(0);
    const [actionError, setActionError] = useState('');
    const [query, setQuery] = useState('');
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        let cancelled = false;
        getFields()
            .then((data) => {
                if (cancelled) return;
                setFields(data);
                setStatus('ready');
            })
            .catch((err) => {
                if (cancelled) return;
                setLoadError(getErrorMessage(err));
                setStatus('error');
            });
        return () => {
            cancelled = true;
        };
    }, [attempt]);

    function handleRetry() {
        setStatus('loading');
        setAttempt((n) => n + 1);
    }

    async function handleAdd(data: NewField) {
        const created = await createField(data);
        setFields((prev) => [created, ...prev]);
        setActionError('');
        setShowModal(false);
    }

    async function handleDelete(id: number) {
        const target = fields.find((f) => f.id === id);
        if (!target) return;
        if (!window.confirm(`Delete "${target.name}"? This cannot be undone.`)) return;
        try {
            await deleteField(id);
            setFields((prev) => prev.filter((f) => f.id !== id));
            setActionError('');
        } catch (err) {
            setActionError(getErrorMessage(err));
        }
    }

    const q = query.trim().toLowerCase();
    const visible = fields.filter(
        (f) => f.name.toLowerCase().includes(q) || f.crop.toLowerCase().includes(q),
    );
    const totalArea = fields.reduce((sum, f) => sum + f.areaAcres, 0);

    let subtitle = '';
    if (status === 'loading') subtitle = 'Loading your fields...';
    if (status === 'ready') {
        subtitle = `${fields.length} fields · ${totalArea.toFixed(1)} acres in total`;
    }

    return (
        <div className="farms">
            <div className="farms-toolbar">
                <div>
                    <h2 className="farms-title">Your fields</h2>
                    <p className="farms-sub">{subtitle}</p>
                </div>

                <div className="farms-actions">
                    <div className="farms-search">
                        <Search size={16} />
                        <input
                            type="text"
                            placeholder="Search by name or crop"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                    <button
                        className="farms-add"
                        onClick={() => setShowModal(true)}
                        disabled={status !== 'ready'}
                    >
                        <Plus size={16} />
                        Add field
                    </button>
                </div>
            </div>

            {actionError && (
                <p className="farms-banner" role="alert">
                    {actionError}
                </p>
            )}

            {status === 'loading' && (
                <div className="farms-grid">
                    {[1, 2, 3].map((n) => (
                        <div key={n} className="card farms-skeleton" />
                    ))}
                </div>
            )}

            {status === 'error' && (
                <div className="card farms-error">
                    <p>{loadError}</p>
                    <button className="farms-retry" onClick={handleRetry}>
                        Try again
                    </button>
                </div>
            )}

            {status === 'ready' && visible.length > 0 && (
                <div className="farms-grid">
                    {visible.map((field) => (
                        <FieldCard key={field.id} field={field} onDelete={handleDelete} />
                    ))}
                </div>
            )}

            {status === 'ready' && visible.length === 0 && (
                <div className="card farms-empty">
                    {fields.length === 0
                        ? 'No fields yet. Click "Add field" to create your first one.'
                        : `No fields match "${query}".`}
                </div>
            )}

            {showModal && <AddFieldModal onClose={() => setShowModal(false)} onAdd={handleAdd} />}
        </div>
    );
}