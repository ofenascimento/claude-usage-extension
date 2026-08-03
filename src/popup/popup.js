const checkbox = document.getElementById("toggle-visibility");
const positionCards = document.querySelectorAll(".position-card");

browser.storage.local
  .get({ badgeVisible: true, badgePosition: "bottom-right" })
  .then((result) => {
    checkbox.checked = result.badgeVisible;
    setActiveCard(result.badgePosition);
  });

checkbox.addEventListener("change", () => {
  browser.storage.local.set({ badgeVisible: checkbox.checked });
});

positionCards.forEach((card) => {
  card.addEventListener("click", () => {
    const position = card.dataset.position;
    browser.storage.local.set({ badgePosition: position });
    setActiveCard(position);
  });
});

function setActiveCard(position) {
  positionCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.position === position);
  });
}