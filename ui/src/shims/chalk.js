// Browser shim for chalk — provides a recursive proxy that supports
// chalk's full chainable API: chalk.bold.hex('#fff')('text')
// Every property access returns another proxy, every call returns another proxy.
function createChalkProxy() {
  function identity(...args) { return args.join(''); }
  return new Proxy(identity, {
    get(_, prop) {
      if (prop === 'level') return 0;
      if (prop === Symbol.toPrimitive) return () => '';
      if (prop === Symbol.iterator) return undefined;
      if (prop === 'then') return undefined;
      if (prop === 'prototype') return {};
      if (prop === 'constructor') return createChalkProxy;
      return createChalkProxy();
    },
    apply(_, __, args) { return createChalkProxy(); },
    construct() { return createChalkProxy(); },
  });
}

export const Chalk = createChalkProxy();
export default createChalkProxy();
