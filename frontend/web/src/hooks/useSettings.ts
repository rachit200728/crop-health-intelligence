import { useState } from 'react';
import type { AppSettings } from '../types/settings';

const STORAGE_KEY = 'crop-health-settings';

export const defaultSettings: AppSettings = {
    name: 'Rachit',
    email: '',
    units: 'metric',
    alertLevel: 'medium',
    notifications: {
        highRisk: true,
        weeklySummary: true,
        weather: false,
    },
};

function load(): AppSettings {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultSettings;
        return { ...defaultSettings, ...JSON.parse(raw) };
    } catch {
        return defaultSettings;
    }
}

export function useSettings() {
    const [saved, setSaved] = useState<AppSettings>(load);

    function save(next: AppSettings) {
        setSaved(next);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
            // Storage unavailable: settings still apply until the page is closed.
        }
    }

    return { saved, save };
}