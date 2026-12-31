/* eslint-disable */
// Packages that ship only an ES module have no entry for require(): use their import entry then.
module.exports = (request, options) => {
  try {
    return options.defaultResolver(request, options);
  } catch (error) {
    try {
      return options.defaultResolver(request, {
        ...options,
        conditions: [...(options.conditions || []), 'import'],
      });
    } catch (second) {
      throw error;
    }
  }
};
