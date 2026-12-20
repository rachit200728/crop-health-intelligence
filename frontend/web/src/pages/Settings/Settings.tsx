import { useState } from 'react';
import { Check } from 'lucide-react';
import ToggleSwitch from '../../components/settings/ToggleSwitch';
import { defaultSettings, useSettings } from '../../hooks/useSettings';
import type { AppSettings } from '../../types/settings';
import './Settings.css';

const unitOptions = [
    { label: 'Metric (°C, km/h)', value: 'metric' },
    { label: 'Imperial (°F, mph)', value: 'imperial' },
] as const;

const levelOptions = [
    { label: 'All', value: 'low' },
    { label: 'Medium and up', value: 'medium' },
    { label: 'High only', value: 'high' },
] as const;

const toggles = [
    { key: 'highRisk', title: 'High-risk alerts', hint: 'Notify me when a high-risk disease is reported near my fields.' },
    { key: 'weeklySummary', title: 'Weekly summary', hint: 'A short report of crop health every Monday.' },
    { key: 'weather', title: 'Weather warnings', hint: 'Heavy rain or humidity that can raise disease risk.' },
] as const;

export default function Settings() {
    const { saved, save } = useSettings();
    const [draft, setDraft] = useState<AppSettings>(saved);
    const [error, setError] = useState('');
    const [justSaved, setJustSaved] = useState(false);

    const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

    function update<K extends keyof AppSettings>(key: K, value: AppSettings[K]) {
        setDraft({ ...draft, [key]: value });
        setJustSaved(false);
    }

    function handleSave() {
        const email = draft.email.trim();
        if (!draft.name.trim()) {
            setError('Please enter your name.');
            return;
        }
        if (email && !/^\S+@\S+\.\S+$/.test(email)) {
            setError('Please enter a valid email address.');
            return;
        }
        setError('');
        save({ ...draft, name: draft.name.trim(), email });
        setJustSaved(true);
    }

    function handleReset() {
        setDraft(defaultSettings);
        setError('');
        setJustSaved(false);
    }

    return (
        <div className="settings">
            <section className="card set-section">
                <h2>Profile</h2>
                <div className="set-fields">
                    <label>
                        Name
                        <input
                            type="text"
                            value={draft.name}
                            onChange={(e) => update('name', e.target.value)}
                        />
                    </label>
                    <label>
                        Email (optional)
                        <input
                            type="email"
                            value={draft.email}
                            onChange={(e) => update('email', e.target.value)}
                            placeholder="you@example.com"
                        />
                    </label>
                </div>
            </section>

            <section className="card set-section">
                <h2>Preferences</h2>

                <p className="set-label">Units</p>
                <div className="set-segment">
                    {unitOptions.map((o) => (
                        <button
                            key={o.value}
                            type="button"
                            className={draft.units === o.value ? 'set-seg-btn active' : 'set-seg-btn'}
                            onClick={() => update('units', o.value)}
                        >
                            {o.label}
                        </button>
                    ))}
                </div>

                <p className="set-label">Show alerts for</p>
                <div className="set-segment">
                    {levelOptions.map((o) => (
                        <button
                            key={o.value}
                            type="button"
                            className={draft.alertLevel === o.value ? 'set-seg-btn active' : 'set-seg-btn'}
                            onClick={() => update('alertLevel', o.value)}
                        >
                            {o.label}
                        </button>
                    ))}
                </div>
            </section>

            <section className="card set-section">
                <h2>Notifications</h2>
                <ul className="set-toggles">
                    {toggles.map((t) => (
                        <li key={t.key} className="set-toggle-row">
                            <div>
                                <p className="set-toggle-title">{t.title}</p>
                                <p className="set-toggle-hint">{t.hint}</p>
                            </div>
                            <ToggleSwitch
                                label={t.title}
                                checked={draft.notifications[t.key]}
                                onChange={(next) =>
                                    update('notifications', { ...draft.notifications, [t.key]: next })
                                }
                            />
                        </li>
                    ))}
                </ul>
            </section>

            <div className="set-footer">
                <div className="set-status">
                    {error && <span className="set-error">{error}</span>}
                    {!error && justSaved && (
                        <span className="set-saved">
                            <Check size={14} /> Settings saved
                        </span>
                    )}
                    {!error && !justSaved && dirty && <span className="set-unsaved">Unsaved changes</span>}
                </div>

                <div className="set-buttons">
                    <button type="button" className="set-reset" onClick={handleReset}>
                        Reset to defaults
                    </button>
                    <button type="button" className="set-save" onClick={handleSave} disabled={!dirty}>
                        Save changes
                    </button>
                </div>
            </div>
        </div>
    );
}