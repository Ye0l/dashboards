import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ModernBento from './pages/ModernBento';
import DarkCommand from './pages/DarkCommand';
import MinimalClean from './pages/MinimalClean';
import ClassicErp from './pages/ClassicErp';
import AdminLte from './pages/AdminLte';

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
      </Routes>
    </HashRouter>
  );
}

export default App;
