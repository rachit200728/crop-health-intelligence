import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import FieldCard from '../../components/farms/FieldCard';
import AddFieldModal from '../../components/farms/AddFieldModal';
import type { Field } from '../../types/farm';
import './FarmManagement.css';

const initialFields: Field[] = [
    { id: 1, name: 'North field', crop: 'Wheat', areaAcres: 6.5, health: 71, risk: 'high', lastScan: 'today' },
    { id: 2, name: 'East plot', crop: 'Wheat', areaAcres: 3.2, health: 82, risk: 'medium', lastScan: 'today' },
    { id: 3, name: 'South field', crop: 'Rice', areaAcres: 8.0, health: 91, risk: 'low', lastScan: 'yesterday' },
    { id: 4, name: 'West plot', crop: 'Maize', areaAcres: 4.1, health: 94, risk: 'low', lastScan: 'yesterday' },
    { id: 5, name: 'River bank', crop: 'Sugarcane', areaAcres: 5.7, health: 88, risk: 'low', lastScan: '3 days ago' },
];

export default function FarmManagement() {
    const [fields, setFields] = useState<Field[]>(initialFields);
    const [query, setQuery] = useState('');
    const [showModal, setShowModal] = useState(false);

    const q = query.trim().toLowerCase();
    const visible = fields.filter(
        (f) => f.name.toLowerCase().includes(q) || f.crop.toLowerCase().includes(q),
    );
    const totalArea = fields.reduce((sum, f) => sum + f.areaAcres, 0);

    function handleAdd(data: { name: string; crop: string; areaAcres: number }) {
        const newField: Field = {
            id: Date.now(),
            ...data,
            health: null,
            risk: null,
            lastScan: 'never',
        };
        setFields([newField, ...fields]);
        setShowModal(false);
    }

    function handleDelete(id: number) {
        const target = fields.find((f) => f.id === id);
        if (!target) return;
        if (window.confirm(`Delete "${target.name}"? This cannot be undone.`)) {
            setFields(fields.filter((f) => f.id !== id));
        }
    }

    return (
        <div className="farms">
            <div className="farms-toolbar">
                <div>
                    <h2 className="farms-title">Your fields</h2>
                    <p className="farms-sub">
                        {fields.length} fields · {totalArea.toFixed(1)} acres in total
                    </p>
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
                    <button className="farms-add" onClick={() => setShowModal(true)}>
                        <Plus size={16} />
                        Add field
                    </button>
                </div>
            </div>

            {visible.length > 0 ? (
                <div className="farms-grid">
                    {visible.map((field) => (
                        <FieldCard key={field.id} field={field} onDelete={handleDelete} />
                    ))}
                </div>
            ) : (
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