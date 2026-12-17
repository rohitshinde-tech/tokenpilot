import { Info, Save, Trash2, X } from 'lucide-react';
import {
  HOSTED_OPEN_WEIGHT_PROVIDERS,
  MODEL_TIERS,
  PROVIDERS,
  QUALITY_REQUIREMENTS,
  TASK_TYPES,
  getProviderById,
} from '../../data/providers';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
      {message}
    </p>
  );
}

const inputBaseClass = (hasError) =>
  `block w-full rounded-lg border px-3 py-2 text-sm text-slate-900 bg-white placeholder:text-slate-400 transition-colors ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
      : 'border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100'
  } focus:outline-none`;

export function WorkloadLineForm({
  draft,
  errors = {},
  indexLabel,
  onChange,
  onSave,
  onCancel,
  onRequestRemove,
}) {
  const selectedProvider = getProviderById(draft.provider);
  const selectedQuality = QUALITY_REQUIREMENTS.find(
    (item) => item.value === draft.qualityRequirement
  );

  const handleField = (field) => (event) => {
    onChange(draft.id, { [field]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(draft.id);
  };

  return (
    <Card className="p-5 sm:p-6 border-blue-200 ring-1 ring-blue-100">
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <h3 className="text-base font-semibold text-slate-900">
              {draft.isNew ? 'New workload line' : 'Edit workload line'}
            </h3>
            {indexLabel && <Badge tone="blue">{indexLabel}</Badge>}
          </div>

          <div className="flex items-center gap-2">
            {!draft.isNew && onRequestRemove && (
              <Button
                variant="dangerGhost"
                size="sm"
                onClick={() => onRequestRemove(draft)}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => onCancel(draft.id)}>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Cancel
            </Button>
          </div>
        </div>

        <div className="mt-5 space-y-6">
          {/* Optional workload label */}
          <div>
            <label
              htmlFor={`wl-name-${draft.id}`}
              className="block text-sm font-medium text-slate-800"
            >
              Workload name <span className="font-normal text-slate-500">(optional)</span>
            </label>
            <input
              id={`wl-name-${draft.id}`}
              type="text"
              maxLength={80}
              value={draft.name}
              onChange={handleField('name')}
              placeholder="e.g. Customer support chat, Nightly document classifier"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `wl-name-err-${draft.id}` : undefined}
              className={`mt-1.5 ${inputBaseClass(Boolean(errors.name))}`}
            />
            <FieldError id={`wl-name-err-${draft.id}`} message={errors.name} />
          </div>

          {/* Section 1: Provider and Model */}
          <fieldset className="space-y-4">
            <legend className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Provider &amp; model tier
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`wl-provider-${draft.id}`}
                  className="block text-sm font-medium text-slate-800"
                >
                  Provider category <span className="text-red-600">*</span>
                </label>
                <select
                  id={`wl-provider-${draft.id}`}
                  value={draft.provider}
                  onChange={handleField('provider')}
                  aria-invalid={Boolean(errors.provider)}
                  aria-describedby={
                    errors.provider ? `wl-provider-err-${draft.id}` : undefined
                  }
                  className={`mt-1.5 ${inputBaseClass(Boolean(errors.provider))}`}
                >
                  <option value="">Select provider</option>
                  {PROVIDERS.map((provider) => (
                    <option key={provider.id} value={provider.id}>
                      {provider.name}
                    </option>
                  ))}
                </select>
                <FieldError
                  id={`wl-provider-err-${draft.id}`}
                  message={errors.provider}
                />
              </div>

              {selectedProvider?.requiresHostedProvider && (
                <div>
                  <label
                    htmlFor={`wl-hosted-${draft.id}`}
                    className="block text-sm font-medium text-slate-800"
                  >
                    Hosted provider <span className="text-red-600">*</span>
                  </label>
                  <select
                    id={`wl-hosted-${draft.id}`}
                    value={draft.hostedProvider}
                    onChange={handleField('hostedProvider')}
                    aria-invalid={Boolean(errors.hostedProvider)}
                    aria-describedby={
                      errors.hostedProvider ? `wl-hosted-err-${draft.id}` : undefined
                    }
                    className={`mt-1.5 ${inputBaseClass(Boolean(errors.hostedProvider))}`}
                  >
                    <option value="">Select hosted provider</option>
                    {HOSTED_OPEN_WEIGHT_PROVIDERS.map((host) => (
                      <option key={host.id} value={host.id}>
                        {host.name}
                      </option>
                    ))}
                  </select>
                  <FieldError
                    id={`wl-hosted-err-${draft.id}`}
                    message={errors.hostedProvider}
                  />
                </div>
              )}
            </div>

            {/* Model tier choices */}
            <div>
              <span className="block text-sm font-medium text-slate-800">
                Model choice <span className="text-red-600">*</span>
              </span>
              <div
                role="radiogroup"
                aria-label="Model tier"
                aria-invalid={Boolean(errors.modelTier)}
                className="mt-1.5 grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                {MODEL_TIERS.map((tier) => {
                  const providerModel = selectedProvider?.models.find(
                    (m) => m.tierId === tier.id
                  );
                  const isSelected = draft.modelTier === tier.id;

                  return (
                    <label
                      key={tier.id}
                      className={`relative flex cursor-pointer flex-col rounded-lg border p-3 transition-colors ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                          : errors.modelTier
                            ? 'border-red-300 bg-white hover:bg-slate-50'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`wl-tier-${draft.id}`}
                        value={tier.id}
                        checked={isSelected}
                        onChange={handleField('modelTier')}
                        className="sr-only"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {tier.label}
                        </span>
                        <span
                          className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                            isSelected
                              ? 'border-blue-700 bg-blue-700'
                              : 'border-slate-300 bg-white'
                          }`}
                          aria-hidden="true"
                        >
                          {isSelected && (
                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                          )}
                        </span>
                      </div>
                      <span className="mt-1 text-xs text-slate-600 leading-snug">
                        {providerModel
                          ? providerModel.modelName
                          : 'Choose provider to preview model'}
                      </span>
                      {providerModel?.isPlaceholder && (
                        <span className="mt-1.5 text-[11px] font-medium text-amber-700">
                          Verify model before release
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
              <FieldError
                id={`wl-tier-err-${draft.id}`}
                message={errors.modelTier}
              />
            </div>
          </fieldset>

          {/* Section 2: Usage details */}
          <fieldset className="space-y-4 pt-2 border-t border-slate-100">
            <legend className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Monthly usage volume
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor={`wl-requests-${draft.id}`}
                  className="block text-sm font-medium text-slate-800"
                >
                  Requests per month <span className="text-red-600">*</span>
                </label>
                <input
                  id={`wl-requests-${draft.id}`}
                  type="number"
                  min="1"
                  step="any"
                  inputMode="numeric"
                  value={draft.requestsPerMonth}
                  onChange={handleField('requestsPerMonth')}
                  placeholder="e.g. 100000"
                  aria-invalid={Boolean(errors.requestsPerMonth)}
                  aria-describedby={
                    errors.requestsPerMonth ? `wl-req-err-${draft.id}` : undefined
                  }
                  className={`mt-1.5 tabular-nums ${inputBaseClass(
                    Boolean(errors.requestsPerMonth)
                  )}`}
                />
                <FieldError
                  id={`wl-req-err-${draft.id}`}
                  message={errors.requestsPerMonth}
                />
              </div>

              <div>
                <label
                  htmlFor={`wl-input-tokens-${draft.id}`}
                  className="block text-sm font-medium text-slate-800"
                >
                  Avg input tokens / req <span className="text-red-600">*</span>
                </label>
                <input
                  id={`wl-input-tokens-${draft.id}`}
                  type="number"
                  min="0"
                  step="any"
                  inputMode="numeric"
                  value={draft.avgInputTokens}
                  onChange={handleField('avgInputTokens')}
                  placeholder="e.g. 1200"
                  aria-invalid={Boolean(errors.avgInputTokens)}
                  aria-describedby={
                    errors.avgInputTokens ? `wl-in-err-${draft.id}` : undefined
                  }
                  className={`mt-1.5 tabular-nums ${inputBaseClass(
                    Boolean(errors.avgInputTokens)
                  )}`}
                />
                <FieldError
                  id={`wl-in-err-${draft.id}`}
                  message={errors.avgInputTokens}
                />
              </div>

              <div>
                <label
                  htmlFor={`wl-output-tokens-${draft.id}`}
                  className="block text-sm font-medium text-slate-800"
                >
                  Avg output tokens / req <span className="text-red-600">*</span>
                </label>
                <input
                  id={`wl-output-tokens-${draft.id}`}
                  type="number"
                  min="0"
                  step="any"
                  inputMode="numeric"
                  value={draft.avgOutputTokens}
                  onChange={handleField('avgOutputTokens')}
                  placeholder="e.g. 350"
                  aria-invalid={Boolean(errors.avgOutputTokens)}
                  aria-describedby={
                    errors.avgOutputTokens ? `wl-out-err-${draft.id}` : undefined
                  }
                  className={`mt-1.5 tabular-nums ${inputBaseClass(
                    Boolean(errors.avgOutputTokens)
                  )}`}
                />
                <FieldError
                  id={`wl-out-err-${draft.id}`}
                  message={errors.avgOutputTokens}
                />
              </div>
            </div>
          </fieldset>

          {/* Section 3: Task & Quality */}
          <fieldset className="space-y-4 pt-2 border-t border-slate-100">
            <legend className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Task profile &amp; quality target
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`wl-task-${draft.id}`}
                  className="block text-sm font-medium text-slate-800"
                >
                  Task type <span className="text-red-600">*</span>
                </label>
                <select
                  id={`wl-task-${draft.id}`}
                  value={draft.taskType}
                  onChange={handleField('taskType')}
                  aria-invalid={Boolean(errors.taskType)}
                  aria-describedby={
                    errors.taskType ? `wl-task-err-${draft.id}` : undefined
                  }
                  className={`mt-1.5 ${inputBaseClass(Boolean(errors.taskType))}`}
                >
                  <option value="">Select task type</option>
                  {TASK_TYPES.map((task) => (
                    <option key={task} value={task}>
                      {task}
                    </option>
                  ))}
                </select>
                <FieldError id={`wl-task-err-${draft.id}`} message={errors.taskType} />
              </div>

              <div>
                <label
                  htmlFor={`wl-quality-${draft.id}`}
                  className="block text-sm font-medium text-slate-800"
                >
                  Quality requirement <span className="text-red-600">*</span>
                </label>
                <select
                  id={`wl-quality-${draft.id}`}
                  value={draft.qualityRequirement}
                  onChange={handleField('qualityRequirement')}
                  aria-invalid={Boolean(errors.qualityRequirement)}
                  aria-describedby={
                    errors.qualityRequirement
                      ? `wl-quality-err-${draft.id}`
                      : `wl-quality-help-${draft.id}`
                  }
                  className={`mt-1.5 ${inputBaseClass(Boolean(errors.qualityRequirement))}`}
                >
                  <option value="">Select quality requirement</option>
                  {QUALITY_REQUIREMENTS.map((quality) => (
                    <option key={quality.value} value={quality.value}>
                      {quality.value}
                    </option>
                  ))}
                </select>
                {selectedQuality && !errors.qualityRequirement && (
                  <p
                    id={`wl-quality-help-${draft.id}`}
                    className="mt-1.5 text-xs text-slate-500"
                  >
                    {selectedQuality.description}
                  </p>
                )}
                <FieldError
                  id={`wl-quality-err-${draft.id}`}
                  message={errors.qualityRequirement}
                />
              </div>
            </div>
          </fieldset>

          {/* Section 4: Caching & Batch eligibility */}
          <fieldset className="space-y-4 pt-2 border-t border-slate-100">
            <legend className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Prompt caching &amp; batch eligibility
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`wl-prefix-${draft.id}`}
                  className="block text-sm font-medium text-slate-800"
                >
                  Repeated input prefix (%) <span className="text-red-600">*</span>
                </label>
                <input
                  id={`wl-prefix-${draft.id}`}
                  type="number"
                  min="0"
                  max="100"
                  step="any"
                  inputMode="numeric"
                  value={draft.repeatedPrefixPercent}
                  onChange={handleField('repeatedPrefixPercent')}
                  placeholder="0–100"
                  aria-invalid={Boolean(errors.repeatedPrefixPercent)}
                  aria-describedby={
                    errors.repeatedPrefixPercent
                      ? `wl-prefix-err-${draft.id}`
                      : `wl-prefix-help-${draft.id}`
                  }
                  className={`mt-1.5 tabular-nums ${inputBaseClass(
                    Boolean(errors.repeatedPrefixPercent)
                  )}`}
                />
                <p
                  id={`wl-prefix-help-${draft.id}`}
                  className="mt-1.5 flex items-start gap-1.5 text-xs text-slate-500 leading-relaxed"
                >
                  <Info className="h-3.5 w-3.5 mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>
                    Percentage of input tokens (0–100%) that stay identical across requests,
                    such as system instructions or shared context eligible for prompt caching.
                  </span>
                </p>
                <FieldError
                  id={`wl-prefix-err-${draft.id}`}
                  message={errors.repeatedPrefixPercent}
                />
              </div>

              <div>
                <label
                  htmlFor={`wl-batch-${draft.id}`}
                  className="block text-sm font-medium text-slate-800"
                >
                  Requests able to wait up to 24h (%) <span className="text-red-600">*</span>
                </label>
                <input
                  id={`wl-batch-${draft.id}`}
                  type="number"
                  min="0"
                  max="100"
                  step="any"
                  inputMode="numeric"
                  value={draft.batchEligiblePercent}
                  onChange={handleField('batchEligiblePercent')}
                  placeholder="0–100"
                  aria-invalid={Boolean(errors.batchEligiblePercent)}
                  aria-describedby={
                    errors.batchEligiblePercent
                      ? `wl-batch-err-${draft.id}`
                      : `wl-batch-help-${draft.id}`
                  }
                  className={`mt-1.5 tabular-nums ${inputBaseClass(
                    Boolean(errors.batchEligiblePercent)
                  )}`}
                />
                <p
                  id={`wl-batch-help-${draft.id}`}
                  className="mt-1.5 flex items-start gap-1.5 text-xs text-slate-500 leading-relaxed"
                >
                  <Info className="h-3.5 w-3.5 mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>
                    Percentage of monthly requests (0–100%) that are non-urgent and can be
                    queued for asynchronous batch processing within 24 hours.
                  </span>
                </p>
                <FieldError
                  id={`wl-batch-err-${draft.id}`}
                  message={errors.batchEligiblePercent}
                />
              </div>
            </div>
          </fieldset>
        </div>

        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-4 border-t border-slate-200">
          <Button variant="secondary" onClick={() => onCancel(draft.id)}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            <Save className="h-4 w-4" aria-hidden="true" />
            {draft.isNew ? 'Save workload line' : 'Save changes'}
          </Button>
        </div>
      </form>
    </Card>
  );
}
