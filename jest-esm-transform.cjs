/* eslint-disable */
// Turns the ES-module packages that transformIgnorePatterns lets in into CommonJS.
const crypto = require('crypto');
const ts = require('typescript');

const META =
  "({ url: require('url').pathToFileURL(__filename).href, " +
  'filename: __filename, dirname: __dirname })';
const compilerOptions = {
  module: ts.ModuleKind.CommonJS,
  target: ts.ScriptTarget.ES2022,
  esModuleInterop: true,
  allowJs: true,
};

module.exports = {
  getCacheKey: (source, filename) =>
    crypto.createHash('sha1').update(ts.version).update(filename).update(source).digest('hex'),
  process: (source, filename) => ({
    code: ts.transpileModule(source.replace(/\bimport\.meta\b/g, META), {
      compilerOptions,
      fileName: filename.replace(/\.mjs$/, '.js'),
    }).outputText,
  }),
};
