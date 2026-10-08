// Forces TypeScript to load @types/jest ambient globals (describe/it/expect/jest)
// for the jest-expo screen tests. Needed under pnpm's isolated node_modules,
// where @types/* are not auto-included unless explicitly referenced.
/// <reference types="jest" />
