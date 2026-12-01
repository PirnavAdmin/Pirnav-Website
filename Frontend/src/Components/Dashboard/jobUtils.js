import { createElement, Fragment } from "react";

/**
 * Splits delimited skill strings into clean, non-empty pill labels.
 */
export function splitJobSkills(raw = "") {
  if (!raw || typeof raw !== "string") return [];
  return raw
    .split(/\r?\n|,|;/)
    .map((item) => item.replace(/^[\s\-*•\d.)]+/, "").trim())
    .filter(Boolean);
}

/**
 * Splits key responsibilities by line while stripping leading bullet/number markers.
 */
export function splitJobResponsibilities(raw = "") {
  if (!raw || typeof raw !== "string") return [];
  return raw
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*(?:[-*•]+|\d+[.)])\s*/, "").trim())
    .filter(Boolean);
}

/**
 * Strips light markdown markers for plain summaries (cards, meta snippets).
 */
export function stripFormattingMarkers(text = "") {
  if (!text || typeof text !== "string") return "";
  return text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/(^|\s)\*(.*?)\*(?=\s|$)/g, "$1$2")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .trim();
}

/**
 * Renders **bold**, __underline__, and *italic* inline markers safely as React nodes (no HTML injection).
 */
export function renderSafeFormattedText(text = "") {
  if (!text || typeof text !== "string") return null;
  const tokenRegex = /(\*\*[^*]+\*\*|__[^_]+__|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return createElement("strong", { key: index }, part.slice(2, -2));
    }
    if (part.startsWith("__") && part.endsWith("__") && part.length > 4) {
      return createElement("u", { key: index }, part.slice(2, -2));
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return createElement("em", { key: index }, part.slice(1, -1));
    }
    return createElement(Fragment, { key: index }, part);
  });
}

export function formatJobTypeLabel(value = "") {
  const normalized = String(value || "").trim().toLowerCase();
  const labels = {
    "full-time": "Full-Time",
    "part-time": "Part-Time",
    hybrid: "Hybrid",
    remote: "Remote",
    contract: "Contract",
    internship: "Internship",
  };
  return labels[normalized] || (value ? String(value).trim() : "Full-Time");
}

export function formatDeadlineDate(value) {
  if (!value) return "";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function toDateInputValue(value) {
  if (!value) return "";
  const raw = String(value);
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) {
    return raw.slice(0, 10);
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toISOString().slice(0, 10);
}
