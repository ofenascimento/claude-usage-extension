let badgeVisible = true;

browser.storage.local.get({ badgeVisible: true }).then((result) => {
  badgeVisible = result.badgeVisible;
  applyVisibility();
});

browser.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.badgeVisible) {
    badgeVisible = changes.badgeVisible.newValue;
    applyVisibility();
  }
});

function applyVisibility() {
  const badge = document.getElementById("claude-usage-badge");
  if (badge) {
    badge.style.display = badgeVisible ? "block" : "none";
  }
}
