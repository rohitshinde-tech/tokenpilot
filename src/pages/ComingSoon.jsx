import { Clock, FileBarChart2, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const SECTION_DETAILS = {
  reports: {
    title: 'Optimization Reports',
    icon: FileBarChart2,
    description:
      'Deterministic monthly cost estimates, model tier downgrade opportunities, prompt caching impact, and shareable team reports are planned for upcoming development days.',
    plannedFeatures: [
      'Provider-by-provider monthly cost breakdown',
      'Caching and 24-hour batch discount modeling',
      'Shareable optimization summary links',
    ],
  },
  settings: {
    title: 'Workspace Settings',
    icon: Settings,
    description:
      'Workspace defaults, currency preferences, custom model pricing overrides, and cloud persistence options will be introduced in a future release.',
    plannedFeatures: [
      'Custom enterprise rate cards and negotiated discounts',
      'Default optimization aggressiveness presets',
      'Export and cloud workspace sync',
    ],
  },
};

export function ComingSoon({ section = 'reports' }) {
  const detail = SECTION_DETAILS[section] || SECTION_DETAILS.reports;
  const Icon = detail.icon;

  return (
    <div className="max-w-2xl">
      <Card className="p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 border border-slate-200">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">{detail.title}</h1>
              <Badge tone="neutral">
                <Clock className="h-3 w-3 mr-1" aria-hidden="true" />
                Coming soon
              </Badge>
            </div>
            <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
              {detail.description}
            </p>

            <div className="mt-5 rounded-lg bg-slate-50 border border-slate-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Planned for upcoming releases
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700 list-disc list-inside">
                {detail.plannedFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/workloads">
                <Button variant="primary">Configure workloads</Button>
              </Link>
              <Link to="/">
                <Button variant="secondary">Back to Overview</Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
