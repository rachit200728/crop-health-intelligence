import { useLocation } from 'react-router-dom';
import { Leaf, Search, Bell } from 'lucide-react';
import './Header.css';

const pages: Record<string, { title: string; subtitle: string }> = {
    '/': { title: 'Hello, Rachit!', subtitle: 'Monitor crop health and disease risk across your farms' },
    '/detection': { title: 'Disease detection', subtitle: 'Upload a leaf photo to identify crop diseases' },
    '/farms': { title: 'Farm management', subtitle: 'Manage your fields and crops' },
    '/surveillance': { title: 'Surveillance', subtitle: 'Disease alerts reported across regions' },
    '/settings': { title: 'Settings', subtitle: 'Your profile, preferences and notifications' },
};

export default function Header() {
    const { pathname } = useLocation();
    const page = pages[pathname] ?? pages['/'];

    return (
        <header className="header">
            <div className="header-left">
                <span className="brand-mark">
                    <Leaf size={22} strokeWidth={1.75} />
                </span>
                <div>
                    <h1>{page.title}</h1>
                    <p className="header-sub">{page.subtitle}</p>
                </div>
            </div>

            <div className="header-right">
                <div className="search">
                    <input type="text" placeholder="Search..." />
                    <button className="search-btn" aria-label="Search">
                        <Search size={16} />
                    </button>
                </div>
                <button className="icon-btn" aria-label="Notifications">
                    <Bell size={18} strokeWidth={1.75} />
                </button>
            </div>
        </header>
    );
}