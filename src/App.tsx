import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ModernBento from './pages/ModernBento';
import DarkCommand from './pages/DarkCommand';
import MinimalClean from './pages/MinimalClean';
import ClassicErp from './pages/ClassicErp';
import AdminLte from './pages/AdminLte';
import RetroBi from './pages/RetroBi';
import GreenbarLedger from './pages/GreenbarLedger';
import RetroWeb from './pages/RetroWeb';
import PrintReport from './pages/PrintReport';
import CorporateIntranet from './pages/CorporateIntranet';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/modern-bento" element={<ModernBento />} />
        <Route path="/dark-command" element={<DarkCommand />} />
        <Route path="/minimal-clean" element={<MinimalClean />} />
        <Route path="/classic-erp" element={<ClassicErp />} />
        <Route path="/admin-lte" element={<AdminLte />} />
        <Route path="/retro-bi" element={<RetroBi />} />
        <Route path="/greenbar-ledger" element={<GreenbarLedger />} />
        <Route path="/retro-web" element={<RetroWeb />} />
        <Route path="/print-report" element={<PrintReport />} />
        <Route path="/corporate-intranet" element={<CorporateIntranet />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
