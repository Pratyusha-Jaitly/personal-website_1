function initExpandableCards() {
    const grid = document.getElementById("interestGrid");
    if (!grid) return;
  
    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-toggle]");
      if (!btn) return;
  
      const card = btn.closest(".icard");
      if (!card) return;
  
      const id = btn.getAttribute("aria-controls");
      const panel = id ? document.getElementById(id) : null;
  
      const isOpen = card.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
  
      if (panel) panel.setAttribute("aria-hidden", String(!isOpen));
    });
  }
  
  initExpandableCards();
  
