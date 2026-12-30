// بايثون حقيقي (CPython على WebAssembly). ملفاته جوه py/ عشان الصفحة ماتعتمدش على أي موقع تاني.
const Py = {
  api: null, failed: '',
  call(name, ...args) { return JSON.parse(this.api[name](...args)); },
  ready: (async () => {
    try {
      const p = await loadPyodide({ indexURL: new URL('py/', document.baseURI).href });
      const ns = p.toPy({ __name__: 'harness' }); p.runPython(DATA.harness, { globals: ns });
      Py.api = Object.fromEntries(['run_tests', 'run_steps', 'run_free', 'methods_used'].map(k => [k, ns.get(k)]));
      pyStatus();
    } catch (e) { Py.failed = String(e).slice(0, 200); pyStatus(); }
  })(),
};
