import { documentStorageUrl } from "@/config/documents";
import { asset } from "./asset";

/** Превращает запись из конфигурации в рабочую ссылку. */
export function documentHref(url: string): string {
  if (!url.startsWith("storage:")) return asset(url);
  const key = url.slice("storage:".length).replace(/^\//, "");
  return `${documentStorageUrl.replace(/\/$/, "")}/${key}`;
}
