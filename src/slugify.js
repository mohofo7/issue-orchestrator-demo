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
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
