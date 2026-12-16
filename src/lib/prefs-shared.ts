export const LANG_KEY = "antaress-lang";
export const A11Y_KEY = "antaress-a11y";

export type A11y = {
  size: 0 | 1 | 2;
  contrast: "normal" | "high" | "mono";
  images: boolean;
  motion: boolean;
};

export const defaultA11y: A11y = { size: 0, contrast: "normal", images: true, motion: true };

/**
 * Выполняется до первой отрисовки: применяет сохранённые ВРУЧНУЮ настройки, чтобы страница
 * не мигала. Язык браузера и системная тема здесь не читаются.
 */
export const bootScript = `(function(){try{var d=document.documentElement,l=localStorage.getItem("${LANG_KEY}");
if(l==="ru"){d.lang="ru";d.setAttribute("data-booting","");setTimeout(function(){d.removeAttribute("data-booting")},2500)}
var a=JSON.parse(localStorage.getItem("${A11Y_KEY}")||"null");if(a){if(a.size)d.setAttribute("data-size",a.size);
if(a.contrast&&a.contrast!=="normal")d.setAttribute("data-contrast",a.contrast);
if(a.images===false)d.setAttribute("data-noimg","");if(a.motion===false)d.setAttribute("data-nomotion","")}}catch(e){}})()`;
