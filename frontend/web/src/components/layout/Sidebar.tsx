import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ScanSearch, Sprout, Radar, Settings } from 'lucide-react';
import './Sidebar.css';

const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Disease Detection', path: '/detection', icon: ScanSearch },
    { label: 'Farm Management', path: '/farms', icon: Sprout },
    { label: 'Surveillance', path: '/surveillance', icon: Radar },
];

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <nav className="sidebar-nav">
                {navItems.map(({ label, path, icon: Icon }) => (
                    <NavLink
                        key={path}
                        to={path}
                        end={path === '/'}
                        title={label}
                        aria-label={label}
                        className="nav-item"
                    >
                        <Icon size={18} strokeWidth={1.75} />
                    </NavLink>
                ))}
            </nav>

            <NavLink to="/settings" title="Settings" aria-label="Settings" className="nav-item">
                <Settings size={18} strokeWidth={1.75} />
            </NavLink>
        </aside>
    );
}