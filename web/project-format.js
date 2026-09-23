/* Shared data validation; no network access or execution of imported content. */
function validateProject(input) {
  const fail = (message) => { throw new Error(message); };
  const object = (value) => value && typeof value === "object" && !Array.isArray(value);
  if (!object(input) || !object(input.canvas) || !Array.isArray(input.elements)) fail("Invalid project structure");
  const finite = (value, min, max) => typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;
  for (const key of ["width", "height"]) if (!finite(input.canvas[key], 1, 20000)) fail("Invalid canvas dimensions");
  if (input.elements.length > 1000) fail("Too many elements");
  // Prevent paths/network resources and CSS loading in a portable local project.
  const walk = (value, resourceField = false) => {
    if (resourceField && typeof value === "string" && (/url\s*\(|@import|expression\s*\(/i.test(value))) fail("External CSS resources are not supported");
    if (Array.isArray(value)) value.forEach((child) => walk(child, resourceField));
    else if (object(value)) Object.entries(value).forEach(([key, child]) => {
      if (["__proto__", "constructor", "prototype"].includes(key)) fail("Invalid property");
      walk(child, resourceField || ["style", "tokens", "canvas"].includes(key));
    });
  };
  walk(input);
  const ids = new Set();
  for (const element of input.elements) {
    if (!object(element) || typeof element.id !== "string" || !/^[\w-]{1,120}$/.test(element.id) || ids.has(element.id)) fail("Invalid or duplicate element ID");
    ids.add(element.id);
    if (!["text", "pill", "shape", "image", "mark"].includes(element.type)) fail("Unsupported element type");
    for (const key of ["x", "y"]) if (!finite(element[key], -100000, 100000)) fail("Invalid position");
    for (const key of ["width", "height"]) if (!finite(element[key], 1, 20000)) fail("Invalid element dimensions");
    if (!finite(element.layer, 0, 100000)) fail("Invalid layer");
    if (element.rotation !== undefined && !finite(element.rotation, -36000, 36000)) fail("Invalid rotation");
    if (!object(element.style)) fail("Missing style");
    if (element.text !== undefined && (typeof element.text !== "string" || element.text.length > 50000)) fail("Invalid text");
    if (element.type === "image" && (typeof element.src !== "string" || !/^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(element.src))) fail("Embed images as PNG, JPEG, WebP or GIF data URLs");
  }
  const protectedIds = input.constraints?.protectedElements || [];
  if (!Array.isArray(protectedIds) || protectedIds.some((id) => !ids.has(id))) fail("Invalid protected object");
  const copy = JSON.parse(JSON.stringify(input));
  copy.tokens ||= {};
  copy.tokens.fonts ||= { body: "Arial, sans-serif" };
  copy.tokens.fonts.body ||= "Arial, sans-serif";
  copy.tokens.spacing ||= { step: 8 };
  if (!finite(copy.tokens.spacing.step, 1, 1000)) copy.tokens.spacing.step = 8;
  return copy;
}
if (typeof module !== "undefined") module.exports = { validateProject };
