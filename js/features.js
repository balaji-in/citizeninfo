// Central feature flags for Telangana Citizens Information
// Flip a flag to `true` to re-enable a feature across navigation, drawers, routes, and search fallbacks.

export const FEATURES = {
  askTci: false
};

export function isFeatureEnabled(name) {
  return Boolean(FEATURES[name]);
}
