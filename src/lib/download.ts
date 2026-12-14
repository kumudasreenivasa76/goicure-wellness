// Small helpers for saving files from the browser (CSV exports, receipts).

type Cell = string | number | null | undefined;

const escapeCell = (value: Cell) => {
  const text = value === null || value === undefined ? "" : String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

export const toCsv = (header: string[], rows: Cell[][]) =>
  [header, ...rows].map((row) => row.map(escapeCell).join(",")).join("\r\n");

export const downloadFile = (filename: string, content: string, type = "text/plain") => {
  // The BOM makes Excel open CSV files with the right characters.
  const blob = new Blob(["﻿", content], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

export const downloadCsv = (filename: string, header: string[], rows: Cell[][]) =>
  downloadFile(filename, toCsv(header, rows), "text/csv");

export const money = (amount: number) =>
  `$${Math.round(amount).toLocaleString("en-US")}`;

/** Reads CSV text into rows of cells. Handles quoted cells, commas and line breaks inside quotes. */
export const parseCsv = (text: string): string[][] => {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const input = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (quoted) {
      if (ch === '"' && input[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === "," || ch === ";" || ch === "\t") { row.push(cell); cell = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && input[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some((c) => c.trim() !== "")) rows.push(row);
      row = [];
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c.trim() !== "")) rows.push(row);
  return rows.map((r) => r.map((c) => c.trim()));
};
