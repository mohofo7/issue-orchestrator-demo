import { wordCount } from "./word-count.js";

const DEFAULT_WORDS_PER_MINUTE = 200;

/**
 * Estimates the minutes needed to read a string, rounded up.
 * @param {string} text
 * @param {number} [wordsPerMinute=200] reading speed to use; must be a finite number greater than 0
 * @returns {number}
 * @throws {RangeError} if wordsPerMinute is not a finite number greater than 0
 */
export function readingTime(text, wordsPerMinute = DEFAULT_WORDS_PER_MINUTE) {
  if (!Number.isFinite(wordsPerMinute) || wordsPerMinute <= 0) {
    throw new RangeError("wordsPerMinute must be a finite number greater than 0");
  }
  return Math.ceil(wordCount(text) / wordsPerMinute);
}
