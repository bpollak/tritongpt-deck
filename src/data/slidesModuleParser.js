// Node only (the publish endpoint, the local save API, and the deck check).
// Reads the slide list out of the text of src/data/slides.js without loading
// the modules it imports. The slide manager needs each slide's id, slug, and
// audiences; values that come from an import are replaced with an inert stub.
import vm from 'node:vm';

const createStub = () => {
  const stub = new Proxy(() => {}, {
    get: (target, key) => {
      if (key === Symbol.toPrimitive) return () => '';
      if (key === Symbol.iterator) return function* empty() {};
      return stub;
    },
    apply: () => stub
  });

  return stub;
};

const IMPORT_PATTERN = /^[ \t]*import\s+(?:([^'";]+?)\s+from\s+)?['"][^'"]+['"]\s*;?[ \t]*$/gm;

const getImportedNames = (clause) => clause
  .replace(/[{}]/g, ',')
  .split(',')
  .map((part) => part.trim().split(/\s+as\s+/).pop().trim())
  .filter((name) => /^[A-Za-z_$][\w$]*$/.test(name));

export const parseSlidesModuleSource = (source) => {
  try {
    const importedNames = new Set();
    const script = String(source)
      .replace(IMPORT_PATTERN, (statement, clause) => {
        if (clause) getImportedNames(clause).forEach((name) => importedNames.add(name));
        return '';
      })
      .replace(/export\s+const\s+slides\s*=\s*/, 'const slides = globalThis.__slides = ')
      .replace(/^[ \t]*export\s+default\s+/gm, 'globalThis.__default = ')
      .replace(/^[ \t]*export\s*\{[^}]*\}\s*;?[ \t]*$/gm, '')
      .replace(/^([ \t]*)export\s+(?=(?:const|let|var|function|class|async)\b)/gm, '$1');

    const context = { globalThis: {}, __stub: createStub() };
    const preamble = importedNames.size > 0
      ? `const ${[...importedNames].map((name) => `${name} = __stub`).join(', ')};\n`
      : '';

    vm.createContext(context);
    vm.runInContext(`${preamble}${script}`, context, { timeout: 2000 });

    if (!Array.isArray(context.globalThis.__slides)) {
      throw new Error('slides export is not an array');
    }

    return context.globalThis.__slides;
  } catch {
    throw new Error('Could not parse src/data/slides.js — expected `export const slides = [...]`');
  }
};
