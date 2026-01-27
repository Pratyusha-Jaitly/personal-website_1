import { getInitialTheme, setTheme, toggleTheme } from "./modules/theme.js";
import { initPhotoEffects } from "./modules/photoEffects.js";

function initThemeUI() {
  const initial = getInitialTheme();
  setTheme(initial);

  const topToggle = document.getElementById("themeToggle");
  const railToggle = document.getElementById("railTheme");

  const handler = () => {
    toggleTheme();
  };

  if (topToggle) topToggle.addEventListener("click", handler);
  if (railToggle) railToggle.addEventListener("click", handler);
}

function initHomeModules() {
  const photo = document.getElementById("effectPhoto");
  const pills = document.getElementById("effectPills");
  initPhotoEffects(photo, pills);
}

initThemeUI();
initHomeModules();
