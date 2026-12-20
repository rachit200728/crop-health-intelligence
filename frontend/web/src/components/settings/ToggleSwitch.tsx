import './ToggleSwitch.css';

interface ToggleSwitchProps {
    checked: boolean;
    onChange: (next: boolean) => void;
    label: string;
}

export default function ToggleSwitch({ checked, onChange, label }: ToggleSwitchProps) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-label={label}
            className={checked ? 'toggle on' : 'toggle'}
            onClick={() => onChange(!checked)}
        >
            <span className="toggle-knob" />
        </button>
    );
}