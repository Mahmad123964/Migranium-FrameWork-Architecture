/**
 * Classifies a host URL as 'staging', 'production', or 'unknown' by hostname, so the production
 * guard below never relies on a single env var alone.
 *
 * Replace 'example.test' with the real application domain when adopting this framework.
 */
function classifyHost(url: string | undefined): 'staging' | 'production' | 'unknown' {
  if (!url) return 'unknown';
  try {
    const hostname = new URL(url).hostname;
    if (!hostname.endsWith('example.test')) return 'unknown';
    return hostname.includes('staging') ? 'staging' : 'production';
  } catch {
    return 'unknown';
  }
}

export type EnvironmentClassification = {
  isProduction: boolean;
  isConsistent: boolean;
  reason: string;
};

/**
 * Classifies the current run's target environment from BASE_URL and API_BASE_URL (not TEST_ENV
 * alone - TEST_ENV only controls which .env file dotenv loads; a real safety check must look at
 * where requests are actually going). Any mismatch, or either URL failing to classify at all,
 * fails SAFE: treated as production (mutations blocked) rather than assumed safe.
 */
export function getEnvironmentClassification(): EnvironmentClassification {
  const baseUrl = process.env.BASE_URL;
  const apiBaseUrl = process.env.API_BASE_URL;
  const testEnv = process.env.TEST_ENV;

  const baseUrlClass = classifyHost(baseUrl);
  const apiBaseClass = classifyHost(apiBaseUrl);

  if (baseUrlClass === 'unknown' || apiBaseClass === 'unknown') {
    return {
      isProduction: true,
      isConsistent: false,
      reason:
        `Could not classify BASE_URL ("${baseUrl}") or API_BASE_URL ("${apiBaseUrl}") as staging or ` +
        'production - failing safe by treating this run as production. Mutations are blocked.',
    };
  }

  if (baseUrlClass !== apiBaseClass) {
    return {
      isProduction: true,
      isConsistent: false,
      reason:
        `BASE_URL points to "${baseUrlClass}" but API_BASE_URL points to "${apiBaseClass}" - these ` +
        'must target the same environment. Failing safe by treating this run as production. Mutations are blocked.',
    };
  }

  if (testEnv && testEnv !== baseUrlClass) {
    return {
      isProduction: true,
      isConsistent: false,
      reason:
        `TEST_ENV="${testEnv}" does not match the environment detected from BASE_URL/API_BASE_URL ` +
        `("${baseUrlClass}") - failing safe by treating this run as production. Mutations are blocked.`,
    };
  }

  return {
    isProduction: baseUrlClass === 'production',
    isConsistent: true,
    reason: `Detected "${baseUrlClass}" environment from BASE_URL and API_BASE_URL.`,
  };
}

/** Use as: test.skip(...productionMutationGuard()) */
export function productionMutationGuard(): [boolean, string] {
  const classification = getEnvironmentClassification();
  return [
    classification.isProduction,
    `Mutation-gated test blocked: ${classification.reason} Run against staging or an isolated QA tenant instead.`,
  ];
}
