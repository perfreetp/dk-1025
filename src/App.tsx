import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { HomePage } from './pages/HomePage';
import { SourcesPage } from './pages/SourcesPage';
import { DemandsPage } from './pages/DemandsPage';
import { WorkbenchPage } from './pages/WorkbenchPage';
import { WarehousePage } from './pages/WarehousePage';
import { SettlementPage } from './pages/SettlementPage';
import { ProfilePage } from './pages/ProfilePage';
import { DashboardPage } from './pages/DashboardPage';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sources" element={<SourcesPage />} />
          <Route path="/demands" element={<DemandsPage />} />
          <Route path="/workbench" element={<WorkbenchPage />} />
          <Route path="/warehouse" element={<WarehousePage />} />
          <Route path="/settlement" element={<SettlementPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
