// @tabler/icons-react@2.18.0 points at "dist/tabler-icons-react.d.ts" in its
// package.json but ships no .d.ts files at all, which breaks `npm run build`
// with TS7016. This shim restores the build until the package is upgraded.
declare module '@tabler/icons-react';
