/**
 * Centralized provider, model tier, task type, and quality configuration.
 *
 * IMPORTANT FOR RELEASE:
 * - Model names and tiers evolve frequently. Entries flagged with
 *   `needsVerification: true` or `isPlaceholder: true` MUST be verified
 *   against official provider documentation before production release.
 * - Pricing is intentionally omitted on Day 1. Deterministic cost calculation
 *   will be added in a subsequent milestone.
 */

export const MODEL_TIERS = [
  { id: 'flagship', label: 'Flagship' },
  { id: 'mid-tier', label: 'Mid-tier' },
  { id: 'smallest', label: 'Smallest' },
];

export const HOSTED_OPEN_WEIGHT_PROVIDERS = [
  { id: 'groq', name: 'Groq' },
  { id: 'together-ai', name: 'Together AI' },
  { id: 'fireworks-ai', name: 'Fireworks AI' },
  { id: 'deepinfra', name: 'DeepInfra' },
];

export const PROVIDERS = [
  {
    id: 'openai',
    name: 'OpenAI',
    requiresHostedProvider: false,
    models: [
      {
        tierId: 'flagship',
        tierLabel: 'Flagship',
        modelName: 'GPT-4o',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify current OpenAI flagship model ID before release.',
      },
      {
        tierId: 'mid-tier',
        tierLabel: 'Mid-tier',
        modelName: 'Select model (verify OpenAI mid-tier)',
        isPlaceholder: true,
        needsVerification: true,
        verificationNote: 'Placeholder — confirm active OpenAI mid-tier model before release.',
      },
      {
        tierId: 'smallest',
        tierLabel: 'Smallest',
        modelName: 'GPT-4o mini',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify current OpenAI smallest/mini model ID before release.',
      },
    ],
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    requiresHostedProvider: false,
    models: [
      {
        tierId: 'flagship',
        tierLabel: 'Flagship',
        modelName: 'Select model (verify Claude flagship tier)',
        isPlaceholder: true,
        needsVerification: true,
        verificationNote: 'Placeholder — confirm active Claude Opus/flagship model before release.',
      },
      {
        tierId: 'mid-tier',
        tierLabel: 'Mid-tier',
        modelName: 'Claude 3.5 Sonnet',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify current Claude Sonnet release before production launch.',
      },
      {
        tierId: 'smallest',
        tierLabel: 'Smallest',
        modelName: 'Claude 3.5 Haiku',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify current Claude Haiku release before production launch.',
      },
    ],
  },
  {
    id: 'google-gemini',
    name: 'Google Gemini',
    requiresHostedProvider: false,
    models: [
      {
        tierId: 'flagship',
        tierLabel: 'Flagship',
        modelName: 'Gemini 2.5 Pro',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify current Gemini Pro model ID before release.',
      },
      {
        tierId: 'mid-tier',
        tierLabel: 'Mid-tier',
        modelName: 'Gemini 2.5 Flash',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify current Gemini Flash model ID before release.',
      },
      {
        tierId: 'smallest',
        tierLabel: 'Smallest',
        modelName: 'Gemini 2.0 Flash-Lite',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify current Gemini Flash-Lite model ID before release.',
      },
    ],
  },
  {
    id: 'mistral',
    name: 'Mistral',
    requiresHostedProvider: false,
    models: [
      {
        tierId: 'flagship',
        tierLabel: 'Flagship',
        modelName: 'Mistral Large',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify current Mistral Large version ID before release.',
      },
      {
        tierId: 'mid-tier',
        tierLabel: 'Mid-tier',
        modelName: 'Select model (verify Mistral mid-tier)',
        isPlaceholder: true,
        needsVerification: true,
        verificationNote: 'Placeholder — confirm active Mistral mid-tier model before release.',
      },
      {
        tierId: 'smallest',
        tierLabel: 'Smallest',
        modelName: 'Mistral Small',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify current Mistral Small version ID before release.',
      },
    ],
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    requiresHostedProvider: false,
    models: [
      {
        tierId: 'flagship',
        tierLabel: 'Flagship',
        modelName: 'DeepSeek-R1',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify current DeepSeek reasoning/flagship model ID before release.',
      },
      {
        tierId: 'mid-tier',
        tierLabel: 'Mid-tier',
        modelName: 'DeepSeek-V3',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify current DeepSeek chat/general model ID before release.',
      },
      {
        tierId: 'smallest',
        tierLabel: 'Smallest',
        modelName: 'Select model (verify DeepSeek smallest tier)',
        isPlaceholder: true,
        needsVerification: true,
        verificationNote: 'Placeholder — confirm whether a smaller distilled/lite tier is offered.',
      },
    ],
  },
  {
    id: 'hosted-open-weight',
    name: 'Hosted open-weight provider',
    requiresHostedProvider: true,
    models: [
      {
        tierId: 'flagship',
        tierLabel: 'Flagship',
        modelName: 'Llama 3.3 70B',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify host availability and larger open-weight flagship options before release.',
      },
      {
        tierId: 'mid-tier',
        tierLabel: 'Mid-tier',
        modelName: 'Select model (verify open-weight mid-tier)',
        isPlaceholder: true,
        needsVerification: true,
        verificationNote: 'Placeholder — confirm target host mid-tier model (e.g., Qwen / Llama variant) before release.',
      },
      {
        tierId: 'smallest',
        tierLabel: 'Smallest',
        modelName: 'Llama 3.1 8B',
        isPlaceholder: false,
        needsVerification: true,
        verificationNote: 'Verify host availability for 8B/small open-weight models before release.',
      },
    ],
  },
];

export const TASK_TYPES = [
  'Chat',
  'Classification / extraction',
  'Summarisation',
  'Code generation',
  'RAG / Q&A',
  'Agentic / multi-step',
];

export const QUALITY_REQUIREMENTS = [
  {
    value: 'Must stay frontier',
    description: 'Highest reasoning accuracy; minimal tolerance for quality degradation.',
  },
  {
    value: 'Good enough is fine',
    description: 'Balanced cost and capability for reliable production quality.',
  },
  {
    value: 'Cheapest that works',
    description: 'Prioritize lowest viable tier that meets basic task requirements.',
  },
];

export function getProviderById(providerId) {
  return PROVIDERS.find((provider) => provider.id === providerId) || null;
}

export function getHostedProviderById(hostedProviderId) {
  return (
    HOSTED_OPEN_WEIGHT_PROVIDERS.find((host) => host.id === hostedProviderId) ||
    null
  );
}

export function getModelOption(providerId, tierId) {
  const provider = getProviderById(providerId);
  if (!provider) return null;
  return provider.models.find((model) => model.tierId === tierId) || null;
}

export function createEmptyWorkloadLine(id = '') {
  return {
    id,
    name: '',
    provider: '',
    hostedProvider: '',
    modelTier: '',
    requestsPerMonth: '',
    avgInputTokens: '',
    avgOutputTokens: '',
    taskType: '',
    qualityRequirement: '',
    repeatedPrefixPercent: '0',
    batchEligiblePercent: '0',
  };
}
