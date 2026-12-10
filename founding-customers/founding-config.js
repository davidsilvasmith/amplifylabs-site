// Founding Customer Program configuration.
// Keep checkoutEnabled=false until Stripe merchant identity, affiliation, payout/tax setup,
// single 20-deposit cap, and legal/fulfillment readiness are independently verified.
// The waitlistEndpoint is a public Apps Script web-app URL (not a credential).
window.AMPLIFY_FOUNDING_CONFIG = Object.freeze({
  mode: "waitlist_only",
  checkoutEnabled: false,
  checkoutUrl: "",
  maxTotalDeposits: 20,
  waitlistEndpoint: "https://script.google.com/macros/s/AKfycbz6ZdpEmWEVfrV1it_muwZR1d8vexqxoH_gXgiaxKKDEpJ9XZ3oi7T499TnJ8lj-B2jnw/exec"
});
