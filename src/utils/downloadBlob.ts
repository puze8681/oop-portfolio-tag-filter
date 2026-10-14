export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  // WebKit may still be reading the object URL when click() returns.
  window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
}
