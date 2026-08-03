const checkbox = document.getElementById("toggle-visibility");

browser.storage.local.get({ badgeVisible: true }).then((result) => {
  checkbox.checked = result.badgeVisible;
});

checkbox.addEventListener("change", () => {
  browser.storage.local.set({ badgeVisible: checkbox.checked });
});
