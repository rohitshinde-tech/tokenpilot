import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

export function NotFound() {
  return (
    <div className="max-w-lg mx-auto py-8">
      <Card className="p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
          404 · Page not found
        </p>
        <h1 className="mt-1.5 text-xl font-bold text-slate-900">
          We couldn&apos;t find that route
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          The page you requested does not exist in TokenPilot. Return to Overview or
          continue managing your workloads.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link to="/">
            <Button variant="primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Overview
            </Button>
          </Link>
          <Link to="/workloads">
            <Button variant="secondary">Go to Workloads</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
