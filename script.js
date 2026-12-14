// Menu sur mobile.
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav)
  menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

// Sélection des situations et affichage du panneau.
(() => {
  const explorer = document.querySelector(".situations-explorer");
  if (!explorer) return;

  const panel = document.querySelector("#situation-panel");
  const buttons = [...explorer.querySelectorAll(".situation-choice")];
  if (!panel || !buttons.length) return;
  const contents = [...panel.querySelectorAll(".situation-content")];
  const mobile = window.matchMedia("(max-width: 700px)");

    let selected = 0;

  function positionPanel() {
    if (mobile.matches) {
      buttons[selected].insertAdjacentElement("afterend", panel);
    } else {
      explorer
        .querySelector(".situations-choices")
        .insertAdjacentElement("afterend", panel);
    }
  }

  function selectSituation(index) {
    selected = index;

    buttons.forEach((button, i) => {
      const active = i === index;
      button.classList.toggle("is-selected", active);
      button.setAttribute("aria-pressed", String(active));
    });

   contents.forEach((content) => {
  content.hidden = Number(content.dataset.content) !== index;
});

    positionPanel();

    panel.classList.remove("is-changing");
    requestAnimationFrame(() => {
      panel.classList.add("is-changing");
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      selectSituation(Number(button.dataset.situation));
    });
  });

  mobile.addEventListener("change", positionPanel);
  positionPanel();
})();

document.addEventListener("click", event => {
  const booking = event.target.closest(
    '[data-cal-link="maximesalle/bilan-offert"]'
  );

  if (booking && typeof gtag === "function") {
    gtag("event", "clic_bilan_offert");
  }
});
