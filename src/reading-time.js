import { wordCount } from "./word-count.js";

const DEFAULT_WORDS_PER_MINUTE = 200;

/**
 * Estimates the minutes needed to read a string, rounded up.
 * @param {string} text
 * @param {number} [wordsPerMinute=200] reading speed to use
 * @returns {number}
 */
export function readingTime(text, wordsPerMinute = DEFAULT_WORDS_PER_MINUTE) {
  return Math.ceil(wordCount(text) / wordsPerMinute);
}
