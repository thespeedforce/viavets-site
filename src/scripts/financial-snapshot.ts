const STORAGE_KEY = "via-financial-snapshot-v1";

const INCOME = ["dues", "canteen", "food", "hall", "gaming", "fundraisers", "donations", "grants", "investments", "other"];
const EXPENSE = [
  "payroll",
  "payroll_tax",
  "cogs",
  "utilities",
  "insurance",
  "occupancy",
  "repairs",
  "property_tax",
  "licenses",
  "gaming_payouts",
  "pos",
  "professional",
  "programs",
  "other",
];

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function num(form: HTMLFormElement, name: string) {
  const field = form.elements.namedItem(name);
  if (!(field instanceof HTMLInputElement)) return 0;
  const value = Number.parseFloat(field.value);
  return Number.isFinite(value) ? value : 0;
}

function sum(form: HTMLFormElement, prefix: string, keys: string[]) {
  return keys.reduce((total, key) => total + num(form, `${prefix}${key}`), 0);
}

export function initSnapshot() {
  const form = document.querySelector<HTMLFormElement>("#snapshot-form");
  if (!form) return;

  const steps = [...form.querySelectorAll<HTMLElement>("[data-step]")];
  const label = document.querySelector<HTMLElement>("#snap-step-label");
  const numEl = document.querySelector<HTMLElement>("#snap-step-num");
  const bar = document.querySelector<HTMLElement>("#snap-bar");
  const fill = document.querySelector<HTMLElement>("#snap-fill");
  const saved = document.querySelector<HTMLElement>("#snap-saved");
  const back = document.querySelector<HTMLButtonElement>("#snap-back");
  const next = document.querySelector<HTMLButtonElement>("#snap-next");
  const submit = document.querySelector<HTMLButtonElement>("#snap-submit");
  let index = 0;
  let timer = 0;

  const titles = steps.map((step) => step.dataset.step || "Section");

  function show(nextIndex: number, moveFocus = false) {
    document.documentElement.removeAttribute("data-snap");
    index = Math.max(0, Math.min(steps.length - 1, nextIndex));
    steps.forEach((step, stepIndex) => {
      step.hidden = stepIndex !== index;
    });
    if (numEl) numEl.textContent = String(index + 1);
    if (label) label.textContent = titles[index] || "";
    if (bar) bar.setAttribute("aria-valuenow", String(index + 1));
    if (fill) fill.style.width = `${((index + 1) / steps.length) * 100}%`;
    if (back) back.hidden = index === 0;
    if (next) next.hidden = index === steps.length - 1;
    if (submit) submit.hidden = index !== steps.length - 1;
    if (moveFocus) {
      const heading = steps[index]?.querySelector("h2");
      if (heading instanceof HTMLElement) heading.focus();
    }
  }

  function paintTotals() {
    const incLy = sum(form, "inc_ly_", INCOME);
    const incYtd = sum(form, "inc_ytd_", INCOME);
    const expLy = sum(form, "exp_ly_", EXPENSE);
    const expYtd = sum(form, "exp_ytd_", EXPENSE);
    const nets = [
      ["#inc-ly-total", incLy],
      ["#inc-ytd-total", incYtd],
      ["#exp-ly-total", expLy],
      ["#exp-ytd-total", expYtd],
      ["#net-ly", incLy - expLy],
      ["#net-ytd", incYtd - expYtd],
    ] as const;
    for (const [selector, value] of nets) {
      const node = document.querySelector(selector);
      if (node) node.textContent = money.format(value);
    }
  }

  function payload() {
    const data: Record<string, string> = { step: String(index) };
    for (const field of form.elements) {
      if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) continue;
      if (!field.name || field.type === "file" || field.type === "password" || field.name === "bot-field" || field.name === "_gotcha") continue;
      if (field instanceof HTMLInputElement && (field.type === "checkbox" || field.type === "radio")) {
        data[`${field.name}::${field.value}`] = field.checked ? "1" : "";
      } else {
        data[field.name] = field.value;
      }
    }
    return data;
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload()));
      if (saved) saved.textContent = "Progress saved on this device.";
    } catch {
      if (saved) saved.textContent = "This browser could not save a draft.";
    }
  }

  function restore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw) as Record<string, string>;
      for (const field of form.elements) {
        if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) continue;
        if (!field.name || field.type === "file") continue;
        if (field instanceof HTMLInputElement && (field.type === "checkbox" || field.type === "radio")) {
          field.checked = data[`${field.name}::${field.value}`] === "1";
        } else if (data[field.name] != null) {
          field.value = data[field.name];
        }
      }
      const savedStep = Number.parseInt(data.step || "0", 10);
      if (Number.isFinite(savedStep)) index = savedStep;
      revealInsurance();
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  function revealInsurance() {
    const rows = [...form.querySelectorAll<HTMLElement>("[data-ins]")];
    rows.forEach((row, rowIndex) => {
      const filled = [...row.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select")].some((field) => field.value.trim() !== "");
      row.hidden = rowIndex > 0 && !filled;
    });
  }

  form.addEventListener("input", () => {
    paintTotals();
    window.clearTimeout(timer);
    timer = window.setTimeout(persist, 300);
  });

  document.querySelector("#add-insurance")?.addEventListener("click", () => {
    const hidden = form.querySelector<HTMLElement>("[data-ins][hidden]");
    if (hidden) hidden.hidden = false;
  });

  document.querySelector("#snap-clear")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    form.reset();
    paintTotals();
    show(0, true);
    if (saved) saved.textContent = "Draft removed from this device.";
  });

  back?.addEventListener("click", () => {
    show(index - 1, true);
    persist();
  });

  next?.addEventListener("click", () => {
    const current = steps[index];
    const fields = current ? [...current.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea")] : [];
    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        return;
      }
    }
    show(index + 1, true);
    persist();
  });

  form.addEventListener("submit", () => {
    if (!form.checkValidity()) return;
    localStorage.removeItem(STORAGE_KEY);
  });

  restore();
  paintTotals();
  show(index);
}
