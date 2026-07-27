declare module "*.css";

// Consumer bundlers statically replace `process.env.NODE_ENV`, letting them
// drop dev-only warning branches. Declare the global here because this
// browser-targeted tsconfig does not load node type definitions.
declare const process: { env: { NODE_ENV?: string } };
