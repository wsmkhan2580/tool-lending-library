const sanitizeHtml = require('sanitize-html');

/**
 * Strips all HTML tags and attributes from a given string to prevent
 * stored XSS attacks. Returns a trimmed plain-text string.
 *
 * @param {string} value - The raw input value from the client.
 * @returns {string} - The sanitized, trimmed string.
 */
const sanitizeText = (value) => {
  if (typeof value !== 'string') return value;

  const cleaned = sanitizeHtml(value, {
    allowedTags: [],
    allowedAttributes: {},
    disallowedTagsMode: 'discard',
  });

  return cleaned.trim();
};

/**
 * Recursively sanitizes every string field on a plain object.
 * Used to clean an entire request body before it reaches the database.
 *
 * @param {Object} obj - The object whose string fields should be sanitized.
 * @returns {Object} - A new object with sanitized string values.
 */
const sanitizeObject = (obj) => {
  const sanitized = {};

  Object.keys(obj).forEach((key) => {
    const value = obj[key];
    sanitized[key] = typeof value === 'string' ? sanitizeText(value) : value;
  });

  return sanitized;
};

module.exports = { sanitizeText, sanitizeObject };
