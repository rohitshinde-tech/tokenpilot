import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

const ROUTE_META = {
  '/': {
    title: 'Overview',
    subtitle: 'Monitor defined AI workloads and prepare for cost analysis',
  },
  '/workloads': {
    title: 'Workloads',
    subtitle: 'Define your monthly LLM usage, model tiers, and optimization signals',
  },
  '/reports': {
    title: 'Reports',
    subtitle: 'Cost breakdowns and shareable optimization reports',
  },
  '/settings': {
    title: 'Settings',
    subtitle: 'Workspace preferences and estimation defaults',
  },
};

export function AppLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const meta = ROUTE_META[location.pathname] || {
    title: 'TokenPilot',
    subtitle: 'LLM Cost Optimizer',
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      <Sidebar
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="lg:pl-64 flex min-h-screen flex-col min-w-0">
        <Header
          title={meta.title}
          subtitle={meta.subtitle}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
