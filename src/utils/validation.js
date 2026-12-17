import {
  HOSTED_OPEN_WEIGHT_PROVIDERS,
  PROVIDERS,
  QUALITY_REQUIREMENTS,
  TASK_TYPES,
  getProviderById,
} from '../data/providers.js';

const VALID_PROVIDER_IDS = new Set(PROVIDERS.map((p) => p.id));
const VALID_HOSTED_PROVIDER_IDS = new Set(
  HOSTED_OPEN_WEIGHT_PROVIDERS.map((h) => h.id)
);
const VALID_TASK_TYPES = new Set(TASK_TYPES);
const VALID_QUALITY_REQUIREMENTS = new Set(
  QUALITY_REQUIREMENTS.map((q) => q.value)
);

function parseNumberField(rawValue) {
  if (rawValue === '' || rawValue === null || rawValue === undefined) {
    return { empty: true, value: NaN };
  }
  const str = String(rawValue).trim();
  if (str === '') {
    return { empty: true, value: NaN };
  }
  const num = Number(str);
  return { empty: false, value: num };
}

/**
 * Validates a single workload line and returns normalized values when valid.
 */
export function validateWorkloadLine(line) {
  const errors = {};
  const data = line || {};

  const trimmedName = typeof data.name === 'string' ? data.name.trim() : '';
  if (trimmedName.length > 80) {
    errors.name = 'Workload label must be 80 characters or fewer.';
  }

  if (!data.provider || !VALID_PROVIDER_IDS.has(data.provider)) {
    errors.provider = 'Select a provider category.';
  }

  const providerConfig = getProviderById(data.provider);
  if (providerConfig?.requiresHostedProvider) {
    if (
      !data.hostedProvider ||
      !VALID_HOSTED_PROVIDER_IDS.has(data.hostedProvider)
    ) {
      errors.hostedProvider = 'Select a hosted open-weight provider.';
    }
  }

  const validTiers = new Set(
    (providerConfig?.models || []).map((model) => model.tierId)
  );
  if (!data.modelTier || (providerConfig && !validTiers.has(data.modelTier))) {
    errors.modelTier = 'Select a model tier (Flagship, Mid-tier, or Smallest).';
  }

  // Requests per month (> 0)
  const reqParsed = parseNumberField(data.requestsPerMonth);
  if (reqParsed.empty) {
    errors.requestsPerMonth = 'Enter monthly request volume.';
  } else if (!Number.isFinite(reqParsed.value)) {
    errors.requestsPerMonth = 'Enter a valid number.';
  } else if (reqParsed.value < 0) {
    errors.requestsPerMonth = 'Requests per month cannot be negative.';
  } else if (reqParsed.value === 0) {
    errors.requestsPerMonth = 'Requests per month must be greater than 0.';
  }

  // Average input tokens per request (>= 0)
  const inputParsed = parseNumberField(data.avgInputTokens);
  if (inputParsed.empty) {
    errors.avgInputTokens = 'Enter average input tokens per request.';
  } else if (!Number.isFinite(inputParsed.value)) {
    errors.avgInputTokens = 'Enter a valid number.';
  } else if (inputParsed.value < 0) {
    errors.avgInputTokens = 'Average input tokens cannot be negative.';
  }

  // Average output tokens per request (>= 0)
  const outputParsed = parseNumberField(data.avgOutputTokens);
  if (outputParsed.empty) {
    errors.avgOutputTokens = 'Enter average output tokens per request.';
  } else if (!Number.isFinite(outputParsed.value)) {
    errors.avgOutputTokens = 'Enter a valid number.';
  } else if (outputParsed.value < 0) {
    errors.avgOutputTokens = 'Average output tokens cannot be negative.';
  }

  // Task type
  if (!data.taskType || !VALID_TASK_TYPES.has(data.taskType)) {
    errors.taskType = 'Select a task type.';
  }

  // Quality requirement
  if (
    !data.qualityRequirement ||
    !VALID_QUALITY_REQUIREMENTS.has(data.qualityRequirement)
  ) {
    errors.qualityRequirement = 'Select a quality requirement.';
  }

  // Prompt caching: repeated prefix percentage (0 - 100)
  const prefixParsed = parseNumberField(data.repeatedPrefixPercent);
  if (prefixParsed.empty) {
    errors.repeatedPrefixPercent = 'Enter a percentage between 0 and 100.';
  } else if (!Number.isFinite(prefixParsed.value)) {
    errors.repeatedPrefixPercent = 'Enter a valid percentage.';
  } else if (prefixParsed.value < 0 || prefixParsed.value > 100) {
    errors.repeatedPrefixPercent = 'Percentage must be between 0 and 100.';
  }

  // Batch eligibility: requests able to wait up to 24h (0 - 100)
  const batchParsed = parseNumberField(data.batchEligiblePercent);
  if (batchParsed.empty) {
    errors.batchEligiblePercent = 'Enter a percentage between 0 and 100.';
  } else if (!Number.isFinite(batchParsed.value)) {
    errors.batchEligiblePercent = 'Enter a valid percentage.';
  } else if (batchParsed.value < 0 || batchParsed.value > 100) {
    errors.batchEligiblePercent = 'Percentage must be between 0 and 100.';
  }

  const isValid = Object.keys(errors).length === 0;

  return {
    isValid,
    errors,
    sanitized: isValid
      ? {
          id: data.id,
          name: trimmedName,
          provider: data.provider,
          hostedProvider: providerConfig?.requiresHostedProvider
            ? data.hostedProvider
            : '',
          modelTier: data.modelTier,
          requestsPerMonth: reqParsed.value,
          avgInputTokens: inputParsed.value,
          avgOutputTokens: outputParsed.value,
          taskType: data.taskType,
          qualityRequirement: data.qualityRequirement,
          repeatedPrefixPercent: prefixParsed.value,
          batchEligiblePercent: batchParsed.value,
          updatedAt: new Date().toISOString(),
        }
      : null,
  };
}
