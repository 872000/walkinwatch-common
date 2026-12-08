export * from './clinic';
export * from './services';
export * from './websockets';
// Explicit re-export so bundlers (Rollup/Vite) can statically trace the
// named import through the CommonJS build; export * alone is opaque.
export { WEBSOCKET_EVENT } from './websockets';
