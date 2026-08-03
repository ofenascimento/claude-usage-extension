let badgeVisible = true;
let badgePosition = "bottom-right";

browser.storage.local
  .get({ badgeVisible: true, badgePosition: "bottom-right" })
  .then((result) => {
    badgeVisible = result.badgeVisible;
    badgePosition = result.badgePosition;
    applyVisibility();
    applyPosition();
  });

browser.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;

  if (changes.badgeVisible) {
    badgeVisible = changes.badgeVisible.newValue;
    applyVisibility();
  }

  if (changes.badgePosition) {
    badgePosition = changes.badgePosition.newValue;
    applyPosition();
  }
});

function applyVisibility() {
  const badge = document.getElementById("claude-usage-badge");
  if (badge) {
    badge.style.display = badgeVisible ? "block" : "none";
  }
}

function applyPosition() {
  const badge = document.getElementById("claude-usage-badge");
  if (badge) {
    badge.classList.remove(
      "cub-pos-top-left",
      "cub-pos-top-right",
      "cub-pos-bottom-left",
      "cub-pos-bottom-right"
    );
    badge.classList.add("cub-pos-" + badgePosition);
  }
}