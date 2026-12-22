import { wordCount } from "./word-count.js";

const WORDS_PER_MINUTE = 200;

/**
 * Estimates the minutes needed to read a string, rounded up, at 200 words per minute.
 * @param {string} text
 * @returns {number}
 */
export function readingTime(text) {
  return Math.ceil(wordCount(text) / WORDS_PER_MINUTE);
}
