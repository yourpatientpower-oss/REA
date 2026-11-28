export function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  trigger(filename, blob);
}

/* A Word-compatible document (HTML saved as .doc). Opens in Word, Google Docs and Pages. */
export function downloadDoc(filename: string, text: string) {
  const esc = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>Appeal letter</title></head><body style="font-family:Calibri,Arial,sans-serif;font-size:12pt;line-height:1.5">${esc
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
    .join("")}</body></html>`;
  trigger(filename, new Blob(["﻿", html], { type: "application/msword" }));
}

function trigger(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function printLetter(text: string) {
  const w = window.open("", "_blank", "width=800,height=900");
  if (!w) return false;
  const esc = text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  w.document.write(`<!doctype html><title>Appeal letter</title><style>body{font:12pt/1.55 Georgia,serif;max-width:6.5in;margin:1in auto;white-space:pre-wrap}</style><body>${esc}</body>`);
  w.document.close();
  w.focus();
  w.print();
  return true;
}
