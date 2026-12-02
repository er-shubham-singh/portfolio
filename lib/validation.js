export const PROJECT_TYPES = [
  "Full Stack Web App / E-Commerce",
  "Business Panel / Real-Time Dashboard",
  "3D Web App / Virtual 3D Tour",
  "AI Agent / WhatsApp Automation",
  "Marketplace Growth & Brand Identity",
  "Other",
];

export const BUDGET_RANGES = [
  "₹10,000 – ₹25,000 ($150 – $350)",
  "₹25,000 – ₹60,000 ($350 – $800)",
  "₹60,000 – ₹1,50,000 ($800 – $2,000)",
  "₹1,50,000+ ($2,000+)",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactInput(payload) {
  const errors = {};
  const name = typeof payload?.name === "string" ? payload.name.trim() : "";
  const email = typeof payload?.email === "string" ? payload.email.trim() : "";
  const projectType =
    typeof payload?.projectType === "string" ? payload.projectType.trim() : "";
  const budgetRange =
    typeof payload?.budgetRange === "string" ? payload.budgetRange.trim() : "";
  const message =
    typeof payload?.message === "string" ? payload.message.trim() : "";

  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 80) {
    errors.name = "Name must be 80 characters or fewer.";
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!PROJECT_TYPES.includes(projectType)) {
    errors.projectType = "Please select a project type.";
  }

  if (!BUDGET_RANGES.includes(budgetRange)) {
    errors.budgetRange = "Please select an estimated budget range.";
  }

  if (message.length < 15) {
    errors.message = "Tell me a bit more about your project (at least 15 characters).";
  } else if (message.length > 2000) {
    errors.message = "Message must be 2,000 characters or fewer.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: { name, email, projectType, budgetRange, message },
  };
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
