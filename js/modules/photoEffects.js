const EFFECT_CLASSES = [
  "fx-none",
  "fx-grayscale",
  "fx-sepia",
  "fx-contrast",
  "fx-blur",
  "fx-hue"
];

function setPressed(pillsEl, activeButton) {
  pillsEl.querySelectorAll("button[data-fx]").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn === activeButton ? "true" : "false");
  });
}

export function initPhotoEffects(photoEl, pillsEl) {
  if (!photoEl || !pillsEl) return;

  pillsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-fx]");
    if (!btn) return;

    const fx = btn.dataset.fx;
    if (!fx) return;

    EFFECT_CLASSES.forEach((c) => photoEl.classList.remove(c));
    photoEl.classList.add(fx);

    setPressed(pillsEl, btn);
  });
}
