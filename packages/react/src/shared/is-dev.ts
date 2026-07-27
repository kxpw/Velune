/**
 * True outside production builds; gates dev-only warnings. Consumer bundlers
 * statically replace `process.env.NODE_ENV`, so gated branches are dropped
 * from production bundles.
 */
export const isDev = process.env.NODE_ENV !== "production";
