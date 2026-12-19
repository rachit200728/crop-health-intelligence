import { Leaf, Search, Bell } from 'lucide-react';
import './Header.css';

export default function Header() {
    return (
        <header className="header">
            <div className="header-left">
                <span className="brand-mark">
                    <Leaf size={22} strokeWidth={1.75} />
                </span>
                <div>
                    <h1>Hello, Rachit!</h1>
                    <p className="header-sub">Monitor crop health and disease risk across your farms</p>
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