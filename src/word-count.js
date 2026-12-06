/**
 * Counts the words in a string.
 * @param {string} text
 * @returns {number}
 */
export function wordCount(text) {
  return text.split(" ").filter(Boolean).length;
}
