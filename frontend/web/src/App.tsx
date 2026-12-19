import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard/Dashboard';
import './App.css';

export default function App() {
  return (
    <div className="app-frame">
      <Header />
      <div className="app-body">
        <Sidebar />
        <main className="app-main">
          <Dashboard />
        </main>
      </div>
    </div>
  );
}