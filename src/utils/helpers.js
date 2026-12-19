/**
 * Combines multiple CSS class strings filtering out falsy values.
 * @param {...string} classes - List of class names to merge.
 * @returns {string} - Merged class string.
 */
export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

/**
 * Formats a raw date string into a standard readable format.
 * @param {string} dateString - Date string to parse.
 * @returns {string} - Formatted date.
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const options = { year: 'numeric', month: 'long' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};
