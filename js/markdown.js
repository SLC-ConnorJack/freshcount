// markdown.js
// Date handling and markdown rules. These functions do not touch the page.

// Checked from top to bottom: the first rule the item meets is used.
// Change the numbers here to change the store's markdown policy.
const MARKDOWN_RULES = [
  { minDays: 3,         action: "Fresh",     css: "fresh",    percentOff: 0 },
  { minDays: 1,         action: "Mark down", css: "markdown", percentOff: 30 },
  { minDays: 0,         action: "Sell today", css: "today",   percentOff: 50 },
  { minDays: -Infinity, action: "Pull",      css: "pull",     percentOff: null }
];

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Turns "2026-12-11" into a Date at local midnight.
function parseLocalDate(isoText) {
  const [year, month, day] = isoText.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function todayLocal() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

// Whole days until the best-before date (negative once it has passed).
function daysLeft(bestBeforeText) {
  return Math.round((parseLocalDate(bestBeforeText) - todayLocal()) / MS_PER_DAY);
}

function ruleFor(days) {
  return MARKDOWN_RULES.find(rule => days >= rule.minDays);
}

// Price after markdown
function markdownPrice(price, rule) {
  if (rule.percentOff === null) {
    return null;
  }
  return Math.round(price * (100 - rule.percentOff)) / 100;
}

function money(amount) {
  return "$" + amount.toFixed(2);
}

// Date "YYYY-MM-DD"
function toIsoDate(date) {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return date.getFullYear() + "-" + m + "-" + d;
}
