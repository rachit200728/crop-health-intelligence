import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import './App.css';

export default function App() {
  return (
    <div className="app-frame">
      <Header />
      <div className="app-body">
        <Sidebar />
        <main className="app-main">
          <div className="card">Dashboard cards coming next</div>
        </main>
      </div>
    </div>
  );
}