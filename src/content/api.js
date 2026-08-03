const ORGS_URL = "https://claude.ai/api/organizations";

let cachedOrgId = null;
let usageData = null;

function getOrgId() {
  if (cachedOrgId) return Promise.resolve(cachedOrgId);

  return fetch(ORGS_URL, { credentials: "include" })
    .then((res) => res.json())
    .then((orgs) => {
      if (Array.isArray(orgs) && orgs.length > 0) {
        cachedOrgId = orgs[0].uuid;
        return cachedOrgId;
      }
      throw new Error("No organization found");
    });
}

function fetchUsage(onDone) {
  getOrgId()
    .then((id) => {
      const usageUrl = "https://claude.ai/api/organizations/" + id + "/usage";
      return fetch(usageUrl, { credentials: "include" });
    })
    .then((res) => res.json())
    .then((data) => {
      usageData = data;
      renderBadge();
    })
    .catch(() => {
      /* silently ignore, next interval will retry */
    })
    .finally(() => {
      if (onDone) onDone();
    });
}