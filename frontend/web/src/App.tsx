import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import DiseaseDetection from './pages/DiseaseDetection/DiseaseDetection';
import FarmManagement from './pages/FarmManagement/FarmManagement';
import Surveillance from './pages/Surveillance/Surveillance';
import Settings from './pages/Settings/Settings';
import PlaceholderPage from './components/common/PlaceholderPage';
import './App.css';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/detection" element={<DiseaseDetection />} />
        <Route path="/farms" element={<FarmManagement />} />
        <Route path="/surveillance" element={<Surveillance />} />
        <Route path="/settings" element={<Settings />} />
        <Route
          path="*"
          element={<PlaceholderPage title="Page not found" description="This page doesn't exist. Use the menu to go back." />}
        />
      </Route>
    </Routes>
  );
}