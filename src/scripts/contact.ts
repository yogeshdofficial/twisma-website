import { $, $$, fill, ui } from "./dom";

const form = $<HTMLFormElement>("[data-contact-form]");

if (form) {
  const copy = ui.contact;
  const summaryError = $<HTMLElement>("[data-form-error]", form)!;
  const success = $<HTMLElement>("[data-form-success]", form)!;
  const summaryBox = $<HTMLTextAreaElement>("[data-summary]", form)!;
  const copyButton = $<HTMLButtonElement>("[data-copy]", form)!;
  const copyStatus = $<HTMLElement>("[data-copy-status]", form)!;
  const waButton = $<HTMLAnchorElement>("[data-wa-button]", form);
  const names: Record<string, string> = { en: "English", hi: "Hindi", ta: "Tamil" };

  const value = (name: string): string => String(new FormData(form).get(name) ?? "").trim();

  const check = (name: string): string => {
    const v = value(name);
    if (name === "name") return v.length < 2 ? copy.errors.nameRequired : "";
    if (name === "email") {
      if (!v) return copy.errors.emailRequired;
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : copy.errors.emailInvalid;
    }
    if (name === "phone") {
      if (!v) return "";
      const digits = v.replace(/\D/g, "");
      return /^[+()\-\s\d]+$/.test(v) && digits.length >= 7 && digits.length <= 15
        ? ""
        : copy.errors.phoneInvalid;
    }
    if (name === "message") return v.length > 2000 ? copy.errors.messageLong : "";
    return "";
  };

  const show = (name: string, message: string): boolean => {
    const control = form.elements.namedItem(name) as HTMLInputElement | null;
    const error = control ? $<HTMLElement>("[data-error]", control.closest("[data-field]")!) : null;
    if (!control || !error) return !message;
    control.setAttribute("aria-invalid", String(Boolean(message)));
    error.textContent = message;
    error.classList.toggle("hidden", !message);
    return !message;
  };

  const fields = ["name", "email", "phone", "message"];
  const touched = new Set<string>();
  fields.forEach((name) => {
    const control = form.elements.namedItem(name) as HTMLElement | null;
    control?.addEventListener("blur", () => {
      touched.add(name);
      show(name, check(name));
    });
    // Once a field has been flagged, re-check as the visitor types so errors clear promptly.
    control?.addEventListener("input", () => {
      if (touched.has(name) || control.getAttribute("aria-invalid") === "true")
        show(name, check(name));
    });
  });

  const buildSummary = (): string => {
    const lines = [
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      value("phone") ? `Phone: ${value("phone")}` : "",
      value("service") ? `Needs: ${value("service")}` : "",
      `Website language: ${names[ui.lang] ?? ui.lang}`,
    ].filter(Boolean);
    const message = value("message");
    return message ? `${lines.join("\n")}\n\n${message}` : lines.join("\n");
  };

  // WhatsApp carries whatever the visitor has typed so far.
  const waText = (): string => {
    const name = value("name");
    if (!name) return copy.waDefault;
    const parts = [fill(copy.waNamed, { name })];
    if (value("service")) parts.push(fill(copy.waNeed, { service: value("service") }));
    if (value("message")) parts.push(value("message"));
    return parts.join(" ");
  };
  waButton?.addEventListener("click", () => {
    waButton.href = `${form.dataset.wa}?text=${encodeURIComponent(waText())}`;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    success.hidden = true;
    const results = fields.map((name) => [name, show(name, check(name))] as const);
    const firstBad = results.find(([, ok]) => !ok)?.[0];
    if (firstBad) {
      summaryError.textContent = copy.fixErrors;
      summaryError.classList.remove("hidden");
      (form.elements.namedItem(firstBad) as HTMLElement).focus();
      return;
    }
    summaryError.classList.add("hidden");

    const body = buildSummary();
    const email = form.dataset.email ?? ui.email;
    summaryBox.value = body;
    $("[data-success-body]", form)!.textContent = fill(copy.successBody, { email });
    success.hidden = false;
    success.focus({ preventScroll: false });
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      `Website enquiry from ${value("name")}`,
    )}&body=${encodeURIComponent(body)}`;
  });

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(summaryBox.value);
      copyStatus.textContent = copy.copied;
    } catch {
      summaryBox.select();
      copyStatus.textContent = copy.copyFailed;
    }
  });

  // Any edit after sending invalidates the shown summary.
  $$<HTMLElement>("input, select, textarea", form).forEach((control) =>
    control.addEventListener("input", () => {
      if (!success.hidden && control !== summaryBox) success.hidden = true;
    }),
  );
}
