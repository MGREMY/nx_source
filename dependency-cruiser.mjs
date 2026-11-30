/** @type {import('dependency-cruiser').IConfiguration} */
export default {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'no-packages-to-apps',
      comment:
        'Published packages and tools are app-agnostic: they never import from an application',
      severity: 'error',
      from: { path: '^(packages|tools)/' },
      to: { path: '^apps/' },
    },
    {
      name: 'no-deep-import-between-entry-points',
      comment:
        'A secondary entry point (e.g. ng-primitives/button) only uses another one through its public API ' +
        '(@mgremy/<package>/<entry-point>), never through its src/lib internals',
      severity: 'error',
      from: { path: '^packages/([^/]+)/([^/]+)/' },
      to: { path: '^packages/$1/[^/]+/src/lib/', pathNot: '^packages/$1/$2/' },
    },
    {
      name: 'no-app-deep-import-into-packages',
      comment:
        'Applications use the packages through their public API (@mgremy/...), never their internals',
      severity: 'error',
      from: { path: '^apps/' },
      to: { path: ['^packages/[^/]+/src/lib/', '^packages/[^/]+/[^/]+/src/lib/'] },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '(^|/)(dist|tmp|node_modules)/' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.base.json' },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default', 'types'],
    },
  },
};
