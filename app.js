document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("input");
  const preview = document.getElementById("preview");
  const copyBtn = document.getElementById("copyBtn");
  const downloadBtn = document.getElementById("downloadBtn");

  function renderMarkdown(md) {
    return md
      .replace(/^### (.*$)/gim, "<h3>$1</h3>")
      .replace(/^## (.*$)/gim, "<h2>$1</h2>")
      .replace(/^# (.*$)/gim, "<h1>$1</h1>")
      .replace(/\*\*(.*)\*\*/gim, "<strong>$1</strong>")
      .replace(/\*(.*)\*/gim, "<em>$1</em>")
      .replace(/`([^`]+)`/gim, "<code>$1</code>")
      .replace(/\n$/gim, "<br/>");
  }

  input.addEventListener("input", () => {
    preview.innerHTML = renderMarkdown(input.value);
  });

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(input.value);
  });

  downloadBtn.addEventListener("click", () => {
    const blob = new Blob([input.value], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "document.md";
    a.click();

    URL.revokeObjectURL(url);
  });
});
