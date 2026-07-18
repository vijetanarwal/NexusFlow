import { Routes, Route } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import Dashboard from './pages/Dashboard';
import Workflows from './pages/Workflows';
import Connections from './pages/Connections';
import Executions from './pages/Executions';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/workflows" element={<Workflows />} />
        <Route path="/connections" element={<Connections />} />
        <Route path="/executions" element={<Executions />} />
      </Route>
    </Routes>
  );
}