const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

/** Путь к файлу из public/ с учётом basePath GitHub Pages. Внешние ссылки не меняет. */
export function asset(path: string): string {
  return /^https?:/.test(path) ? path : `${basePath}${path}`;
}
