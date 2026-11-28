const MONTHS = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12",
};

/**
 * Parses an ISO date ("YYYY-MM-DD") or English calendar date ("November 27, 2026")
 * into strict "YYYY-MM-DD" without timezone drift. Returns null if unparseable.
 */
export function parseIsoDate(raw) {
  if (!raw || typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const m = trimmed.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (m) {
    const monthNum = MONTHS[m[1].toLowerCase()];
    if (monthNum) return `${m[3]}-${monthNum}-${m[2].padStart(2, "0")}`;
  }
  return null;
}
