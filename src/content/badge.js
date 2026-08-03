function ensureBadge() {
  let badge = document.getElementById("claude-usage-badge");
  if (badge) return badge;

  badge = document.createElement("div");
  badge.id = "claude-usage-badge";
  badge.classList.add("cub-pos-bottom-right"); 
  
  const label = document.createElement("div");
  label.className = "cub-floating-label";
  label.textContent = "Current session";
  badge.appendChild(label);

  const percentRow = document.createElement("div");
  percentRow.className = "cub-percent-row";
  percentRow.innerHTML = '<span class="cub-percent-value"></span>';

  const track = document.createElement("div");
  track.className = "cub-track";
  const fill = document.createElement("div");
  fill.className = "cub-fill";
  track.appendChild(fill);

  const reset = document.createElement("div");
  reset.className = "cub-reset";

  const refreshRow = document.createElement("div");
  refreshRow.className = "cub-refresh-row";

  const refreshBtn = document.createElement("button");
  refreshBtn.className = "cub-refresh-btn";
  refreshBtn.setAttribute("aria-label", "Atualizar");
  refreshBtn.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" height="14px" viewBox="0 -960 960 960" width="14px" fill="currentColor">
    <path d="M480-160q-134 0-227-93t-93-227q0-134 93-227t227-93q69 0 132 28.5T720-690v-110h80v280H520v-80h168q-32-56-87.5-88T480-720q-100 0-170 70t-70 170q0 100 70 170t170 70q77 0 139-44t87-116h84q-28 106-114 173t-196 67Z"/>
  </svg>
`;
  refreshBtn.addEventListener("click", () => {
    refreshBtn.classList.add("cub-loading");
    fetchUsage(() => {
      refreshBtn.classList.remove("cub-loading");
    });
  });

  refreshRow.appendChild(reset);
  refreshRow.appendChild(refreshBtn);

  badge.appendChild(percentRow);
  badge.appendChild(track);
  badge.appendChild(refreshRow);

  document.documentElement.appendChild(badge);
  return badge;
}

function renderBadge() {
  if (!usageData || !usageData.five_hour) return;

  const badge = ensureBadge();
  const percent = Math.round(usageData.five_hour.utilization);

  badge.querySelector(".cub-percent-value").textContent = percent + "%";
  badge.querySelector(".cub-fill").style.width = percent + "%";
  badge.querySelector(".cub-reset").textContent = formatCountdown(
    usageData.five_hour.resets_at
  );

  badge.classList.remove("cub-ok", "cub-warning", "cub-critical");
  badge.classList.add(severityClass(percent));

  applyVisibility();
  applyPosition();
}

function renderBadge() {
  if (!usageData || !usageData.five_hour) return;

  const badge = ensureBadge();
  const percent = Math.round(usageData.five_hour.utilization);

  badge.querySelector(".cub-percent-value").textContent = percent + "%";
  badge.querySelector(".cub-fill").style.width = percent + "%";
  badge.querySelector(".cub-reset").textContent = formatCountdown(
    usageData.five_hour.resets_at
  );

  badge.classList.remove("cub-ok", "cub-warning", "cub-critical");
  badge.classList.add(severityClass(percent));

  applyVisibility();
}
