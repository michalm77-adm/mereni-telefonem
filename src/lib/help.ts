import { HELP } from "./help-texts";

/**
 * Help bubbles: a short explanation above any button, link or field.
 * Mouse = hover for 350 ms, keyboard = focus, touch = hold a button for 0.55 s or tap a field.
 * Esc, scrolling or a click elsewhere closes it. Texts live in help-texts.ts.
 *
 * Lookup order for an element: data-help="<key>" (also on a parent), data-testid ("#<id>"), aria-label
 * (exact, then without the trailing words, e.g. "Smazat fotku IMG_1.jpg" → "Smazat fotku"), button/link text
 * (counts in brackets removed, "Kóty (3)" → "Kóty"), text of the surrounding label.
 */

const CONTROLS = 'button, a[href], input:not([type=hidden]), select, textarea, [role=button], [tabindex]:not([tabindex="-1"])';

function norm(text: string | null | undefined): string {
  return (text ?? "")
    .replace(/\s+/g, " ")
    .replace(/\s*\(\d+\)\s*$/, "")
    .trim();
}

/** Text of a label without the text typed into its field. */
function labelText(label: HTMLLabelElement): string {
  let text = "";
  label.childNodes.forEach((n) => {
    if (n.nodeType === Node.TEXT_NODE) text += n.textContent;
    else if (n instanceof HTMLElement && !n.matches("input, select, textarea")) text += n.textContent;
  });
  return norm(text).replace(/:$/, "");
}

function byWords(text: string): string {
  const words = text.split(" ");
  for (let n = words.length; n > 0; n--) {
    const key = words.slice(0, n).join(" ");
    if (HELP[key]) return HELP[key];
  }
  return "";
}

export function helpFor(el: Element | null): string {
  if (!el || !(el instanceof HTMLElement || el instanceof SVGElement)) return "";
  if (el instanceof HTMLInputElement && (el.type === "file" || el.type === "hidden")) return "";
  const own = el.closest<HTMLElement | SVGElement>("[data-help]");
  if (own) return HELP[own.dataset.help ?? ""] ?? "";
  const tid = el.getAttribute("data-testid");
  if (tid && HELP[`#${tid}`]) return HELP[`#${tid}`];
  const aria = norm(el.getAttribute("aria-label"));
  if (aria) {
    const t = HELP[aria] || byWords(aria);
    if (t) return t;
  }
  if (el.matches("button, a, [role=button]")) {
    const t = norm(el.textContent);
    if (HELP[t]) return HELP[t];
  }
  const label = el.closest("label");
  if (label) return HELP[labelText(label)] ?? "";
  return "";
}

/** Visible controls without help (for the test that keeps every control explained). */
export function helpMissing(): string[] {
  const out: string[] = [];
  document.querySelectorAll<HTMLElement>(CONTROLS).forEach((el) => {
    if (el.closest("#help-tip, .sr-only")) return;
    if (el instanceof HTMLInputElement && (el.type === "file" || el.type === "hidden")) return;
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return;
    if (!helpFor(el)) out.push(`${el.tagName.toLowerCase()} "${norm(el.getAttribute("aria-label") || el.textContent || el.getAttribute("data-testid")).slice(0, 60)}"`);
  });
  return out;
}

export function installHelp(): void {
  const tip = document.createElement("div");
  tip.id = "help-tip";
  tip.setAttribute("role", "tooltip");
  tip.hidden = true;
  let current: Element | null = null;
  let timer = 0;
  let press = 0;
  let pressShown = false;

  const control = (t: EventTarget | null): Element | null => (t instanceof Element ? t.closest(CONTROLS) : null);

  function show(el: Element) {
    const text = helpFor(el);
    if (!text) {
      hide();
      return;
    }
    if (!tip.isConnected) document.body.append(tip);
    tip.textContent = text;
    tip.hidden = false;
    current = el;
    el.setAttribute("aria-describedby", "help-tip");
    const a = el.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    const x = Math.min(Math.max(6, a.left + a.width / 2 - w / 2), Math.max(6, vw - w - 6));
    let y = a.top - h - 10;
    const below = y < 4;
    if (below) y = a.bottom + 10;
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
    tip.classList.toggle("below", below);
    tip.style.setProperty("--ax", `${Math.min(w - 14, Math.max(14, a.left + a.width / 2 - x))}px`);
  }

  function hide() {
    window.clearTimeout(timer);
    tip.hidden = true;
    current?.removeAttribute("aria-describedby");
    current = null;
  }

  document.addEventListener("pointerover", (e) => {
    if (e.pointerType === "touch") return;
    const el = control(e.target);
    if (!el || el === current) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => show(el), 350);
  });
  document.addEventListener("pointerout", (e) => {
    if (e.pointerType === "touch") return;
    const el = control(e.target);
    if (!el || control(e.relatedTarget) === el) return;
    window.clearTimeout(timer);
    if (current === el && document.activeElement !== el) hide();
  });
  document.addEventListener("focusin", (e) => {
    const el = control(e.target);
    if (el && (el.matches("input, select, textarea") || el.matches(":focus-visible"))) show(el);
  });
  document.addEventListener("focusout", (e) => {
    if (current && e.target === current) hide();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hide();
  }, true);
  window.addEventListener("scroll", hide, true);
  window.addEventListener("resize", hide);
  window.addEventListener("hashchange", hide);
  // Touch: hold a button to read its help (a short tap still clicks).
  document.addEventListener("pointerdown", (e) => {
    const el = control(e.target);
    if (current && el !== current) hide();
    if (e.pointerType === "touch" && el && el.matches("button, a, [role=button]")) {
      pressShown = false;
      window.clearTimeout(press);
      press = window.setTimeout(() => {
        pressShown = true;
        show(el);
      }, 550);
    }
  }, true);
  for (const t of ["pointerup", "pointercancel"] as const) document.addEventListener(t, () => window.clearTimeout(press), true);
  document.addEventListener("click", (e) => {
    if (!pressShown) return;
    pressShown = false;
    e.preventDefault();
    e.stopPropagation();
  }, true);
  document.addEventListener("contextmenu", (e) => {
    if (pressShown) e.preventDefault();
  });

  (window as unknown as { __helpFor: typeof helpFor; __helpMissing: typeof helpMissing }).__helpFor = helpFor;
  (window as unknown as { __helpMissing: typeof helpMissing }).__helpMissing = helpMissing;
}
