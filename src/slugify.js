/**
 * Turns text into a URL slug: "Hello, World!" -> "hello-world".
 * Accented letters become their plain versions: "Café" -> "cafe".
 * @param {string} text
 * @returns {string}
 */
export function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
