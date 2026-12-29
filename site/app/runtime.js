// Shared runtime handles: app root, lazy engine proxy, map and results hooks.
const app = document.getElementById('app');
let engineModPromise = null;
const engine = new Proxy({}, {
  get(_target, prop) {
    return async (...args) => {
      if (!engineModPromise) engineModPromise = import('./engine.js');
      const mod = await engineModPromise;
      return mod[prop](...args);
    };
  },
});
let mapMod = null;
let resultsApi = null;
let mapUi = null;
const hooks = { render: null };
function setMapMod(mod) { mapMod = mod; }
function setResultsApi(api) { resultsApi = api; }
function setMapUi(ui) { mapUi = ui; }
export { app, engine, mapMod, setMapMod, resultsApi, setResultsApi, mapUi, setMapUi, hooks };
