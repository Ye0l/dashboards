import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ModernBento from './pages/ModernBento';
import DarkCommand from './pages/DarkCommand';
import MinimalClean from './pages/MinimalClean';
import ClassicErp from './pages/ClassicErp';
import AdminLte from './pages/AdminLte';
import DosTerminal from './pages/DosTerminal';
import DouzoneErp from './pages/DouzoneErp';
import Win98Classic from './pages/Win98Classic';
import SeniorFriendly from './pages/SeniorFriendly';
import ExcelStyle from './pages/ExcelStyle';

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
        <Route path="/dos-terminal" element={<DosTerminal />} />
        <Route path="/douzone-erp" element={<DouzoneErp />} />
        <Route path="/win98-classic" element={<Win98Classic />} />
        <Route path="/senior-friendly" element={<SeniorFriendly />} />
        <Route path="/excel-style" element={<ExcelStyle />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
