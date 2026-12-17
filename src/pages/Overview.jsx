import { ArrowRight, Layers, Plus, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertBanner } from '../components/common/AlertBanner';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { getHostedProviderById, getModelOption, getProviderById } from '../data/providers';
import { useWorkloads } from '../hooks/useWorkloads';

const numberFormatter = new Intl.NumberFormat('en-US');

const WORKFLOW_STEPS = [
  {
    step: '1',
    title: 'Add workload',
    description:
      'Enter each LLM feature with its provider, model tier, token volume, task profile, and caching or batch eligibility.',
  },
  {
    step: '2',
    title: 'Review usage',
    description:
      'Verify monthly request volumes, input/output token shapes, and quality requirements across every saved line.',
  },
  {
    step: '3',
    title: 'Analyze costs',
    description:
      'Deterministic pricing comparison, model right-sizing, and optimization reports will evaluate these saved workloads next.',
  },
];

export function Overview() {
  const navigate = useNavigate();
  const {
    workloads,
    drafts,
    isLoading,
    storageError,
    workloadCount,
    totalMonthlyRequests,
    dismissStorageError,
  } = useWorkloads();

  const handleAddWorkload = () => {
    navigate('/workloads', { state: { openNewDraft: true } });
  };

  const handleDescribeWorkload = () => {
    navigate('/workloads');
  };

  return (
    <div className="space-y-8">
      {storageError && (
        <AlertBanner
          tone="error"
          title="Storage notice"
          message={storageError}
          onDismiss={dismissStorageError}
        />
      )}

      {/* Hero / Intro section */}
      <Card className="p-6 sm:p-8">
        <div className="max-w-2xl">
          <Badge tone="blue">Workload intake · Day 1</Badge>
          <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Understand and reduce your LLM costs
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            TokenPilot helps engineering teams map their current AI workloads—model tiers,
            monthly request volumes, token shapes, and caching or batch flexibility—into a
            structured baseline ready for cost optimization.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button variant="primary" size="lg" onClick={handleAddWorkload}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add workload
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={handleDescribeWorkload}
              title="AI-assisted intake is planned for a future release; opens the workload form"
            >
              <Sparkles className="h-4 w-4 text-blue-700" aria-hidden="true" />
              Describe your workload
            </Button>
          </div>

          {drafts.length > 0 && (
            <p className="mt-3 text-xs text-slate-500">
              You have {drafts.length} unsaved workload{' '}
              {drafts.length === 1 ? 'draft' : 'drafts'} in progress.{' '}
              <Link
                to="/workloads"
                className="font-medium text-blue-700 hover:text-blue-800 underline underline-offset-2"
              >
                Continue editing
              </Link>
            </p>
          )}
        </div>
      </Card>

      {/* Three summary cards */}
      <section aria-label="Workload summary">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Workload lines
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
              {isLoading ? '—' : numberFormatter.format(workloadCount)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Saved AI workload definitions
            </p>
          </Card>

          <Card className="p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Monthly requests
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
              {isLoading ? '—' : numberFormatter.format(totalMonthlyRequests)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Combined monthly request volume
            </p>
          </Card>

          <Card className="p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Optimization status
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-lg font-semibold text-slate-900">
                Not calculated yet
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Cost modeling arrives in the next milestone
            </p>
          </Card>
        </div>
      </section>

      {/* Empty state or saved workloads snapshot */}
      {isLoading ? (
        <Card className="p-8 text-center">
          <p className="text-sm text-slate-500">Loading saved workloads…</p>
        </Card>
      ) : workloadCount === 0 ? (
        <Card className="p-8 text-center border-dashed">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">
            No workloads added yet
          </h2>
          <p className="mt-1.5 max-w-md mx-auto text-sm text-slate-600">
            Start by adding your first LLM workload line—such as a support chatbot,
            document classifier, or code assistant—to capture its monthly token profile.
          </p>
          <div className="mt-5">
            <Button variant="primary" onClick={handleAddWorkload}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add your first workload
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Saved workloads
              </h2>
              <p className="text-xs text-slate-500">
                Snapshot of your defined workload lines stored locally in this browser.
              </p>
            </div>
            <Link
              to="/workloads"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800"
            >
              Manage workloads
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="divide-y divide-slate-100">
            {workloads.map((workload) => {
              const provider = getProviderById(workload.provider);
              const hosted = workload.hostedProvider
                ? getHostedProviderById(workload.hostedProvider)
                : null;
              const model = getModelOption(workload.provider, workload.modelTier);
              const title =
                workload.name ||
                `${workload.taskType} · ${provider?.name || workload.provider}`;

              return (
                <li
                  key={workload.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {title}
                    </p>
                    <p className="text-xs text-slate-500">
                      {provider?.name || workload.provider}
                      {hosted ? ` (${hosted.name})` : ''} ·{' '}
                      {model ? `${model.tierLabel} (${model.modelName})` : workload.modelTier}{' '}
                      · {workload.qualityRequirement}
                    </p>
                  </div>
                  <div className="text-xs font-medium text-slate-700 tabular-nums shrink-0">
                    {numberFormatter.format(workload.requestsPerMonth)} req/mo
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      {/* Three-step explanation */}
      <section aria-labelledby="how-it-works-heading">
        <div className="mb-3">
          <h2
            id="how-it-works-heading"
            className="text-sm font-semibold uppercase tracking-wider text-slate-500"
          >
            How TokenPilot works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {WORKFLOW_STEPS.map((item) => (
            <Card key={item.step} className="p-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-900 text-xs font-semibold text-white tabular-nums">
                  {item.step}
                </span>
                <h3 className="text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
