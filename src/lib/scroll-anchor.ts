/**
 * Смена языка или размера текста меняет высоту секций. Чтобы страница не «прыгала»,
 * запоминаем секцию под шапкой до изменения и возвращаем её на то же место после.
 */
let saved: { el: Element; top: number } | null = null;

export function holdPosition() {
  const el = [...document.querySelectorAll("main > section")].find(
    (s) => s.getBoundingClientRect().bottom > window.innerHeight / 3,
  );
  saved = el ? { el, top: el.getBoundingClientRect().top } : null;
}

export function restorePosition() {
  if (!saved) return;
  const delta = saved.el.getBoundingClientRect().top - saved.top;
  saved = null;
  if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: "instant" });
}

/** Ставит секцию из адреса (#about) ровно под шапку. */
export function alignToHash() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
}
