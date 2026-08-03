function formatCountdown(resetsAt) {
  const diffMs = new Date(resetsAt).getTime() - Date.now();
  if (diffMs <= 0) return "Resetting…";

  const totalMinutes = Math.floor(diffMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0) {
    return "Resets in " + hours + " hr " + minutes + " min";
  }
  return "Resets in " + minutes + " min";
}

function severityClass(percent) {
  if (percent >= 90) return "cub-critical";
  if (percent >= 70) return "cub-warning";
  return "cub-ok";
}
