import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { WorkloadsProvider } from './hooks/useWorkloads';
import { ComingSoon } from './pages/ComingSoon';
import { NotFound } from './pages/NotFound';
import { Overview } from './pages/Overview';
import { Workloads } from './pages/Workloads';

export function App() {
  return (
    <WorkloadsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Overview />} />
            <Route path="/workloads" element={<Workloads />} />
            <Route path="/reports" element={<ComingSoon section="reports" />} />
            <Route path="/settings" element={<ComingSoon section="settings" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </WorkloadsProvider>
  );
}

export default App;
