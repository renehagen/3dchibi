const form = document.querySelector("[data-order-form]");
const note = document.querySelector("[data-form-note]");
const preview = document.querySelector("[data-message-preview]");
const output = document.querySelector("[data-message-output]");
const copyButton = document.querySelector("[data-copy-message]");
const orderEmail = "3dchibi@wixif.nl";

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const type = String(data.get("type") || "").trim();
    const idea = String(data.get("idea") || "").trim();

    if (!name || !type || !idea) {
      note.textContent = "Vul de velden in, dan maken we je bericht klaar.";
      return;
    }

    const message =
      `Hoi 3DChibi,\n\nIk ben ${name} en ik wil graag een ${type} laten maken.\n\nMijn idee:\n${idea}\n\nGroetjes,\n${name}`
    const subject = encodeURIComponent(`Bestelling 3DChibi - ${type}`);
    const body = encodeURIComponent(message);

    if (preview && output) {
      preview.hidden = false;
      output.value = message;
    }

    note.textContent = "Je e-mail wordt geopend. Geen pop-up? Kopieer het bericht hieronder.";
    window.location.href = `mailto:${orderEmail}?subject=${subject}&body=${body}`;
  });
}

if (copyButton && output) {
  copyButton.addEventListener("click", async () => {
    await navigator.clipboard.writeText(output.value);
    note.textContent = "Bericht gekopieerd.";
  });
}
