import { Pencil, Trash2 } from 'lucide-react';
import {
  getHostedProviderById,
  getModelOption,
  getProviderById,
} from '../../data/providers';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

const numberFormatter = new Intl.NumberFormat('en-US');

export function WorkloadCard({ workload, onEdit, onRemove }) {
  const provider = getProviderById(workload.provider);
  const hostedProvider = workload.hostedProvider
    ? getHostedProviderById(workload.hostedProvider)
    : null;
  const modelOption = getModelOption(workload.provider, workload.modelTier);

  const displayTitle =
    workload.name ||
    `${workload.taskType} · ${provider ? provider.name : workload.provider}`;

  return (
    <Card className="p-5 hover:border-slate-300 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-semibold text-slate-900 truncate">
              {displayTitle}
            </h3>
            {modelOption && (
              <Badge tone="blue">{modelOption.tierLabel}</Badge>
            )}
            {modelOption?.isPlaceholder && (
              <Badge tone="amber">Verify model</Badge>
            )}
          </div>

          <p className="mt-1 text-sm text-slate-600">
            <span>{provider?.name || workload.provider}</span>
            {hostedProvider && <span> ({hostedProvider.name})</span>}
            {modelOption && (
              <span className="text-slate-400"> · </span>
            )}
            {modelOption && (
              <span className="font-medium text-slate-800">{modelOption.modelName}</span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button variant="secondary" size="sm" onClick={() => onEdit(workload)}>
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            Edit
          </Button>
          <Button
            variant="dangerGhost"
            size="sm"
            onClick={() => onRemove(workload)}
            aria-label={`Remove ${displayTitle}`}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Remove
          </Button>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4 border-t border-slate-100">
        <div>
          <dt className="text-xs text-slate-500">Requests / mo</dt>
          <dd className="mt-0.5 text-sm font-semibold text-slate-900 tabular-nums">
            {numberFormatter.format(workload.requestsPerMonth)}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-slate-500">Avg input tokens</dt>
          <dd className="mt-0.5 text-sm font-semibold text-slate-900 tabular-nums">
            {numberFormatter.format(workload.avgInputTokens)}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-slate-500">Avg output tokens</dt>
          <dd className="mt-0.5 text-sm font-semibold text-slate-900 tabular-nums">
            {numberFormatter.format(workload.avgOutputTokens)}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-slate-500">Task type</dt>
          <dd className="mt-0.5 text-sm font-medium text-slate-800 truncate">
            {workload.taskType}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-slate-500">Quality target</dt>
          <dd className="mt-0.5 text-sm font-medium text-slate-800 truncate">
            {workload.qualityRequirement}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-slate-500">Cache / Batch</dt>
          <dd className="mt-0.5 text-sm font-medium text-slate-800 tabular-nums">
            {workload.repeatedPrefixPercent}% / {workload.batchEligiblePercent}%
          </dd>
        </div>
      </dl>
    </Card>
  );
}
