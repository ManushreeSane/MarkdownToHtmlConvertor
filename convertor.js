const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertMarkdown() {
  let text = markdownInput.value;

  // Headings (level 3 first so ### doesn't collide with ## or #)
  text = text.replace(/^[ \t]*###[ \t]+(.+)$/gm, "<h3>$1</h3>");
  text = text.replace(/^[ \t]*##[ \t]+(.+)$/gm, "<h2>$1</h2>");
  text = text.replace(/^[ \t]*#[ \t]+(.+)$/gm, "<h1>$1</h1>");

  // Blockquotes (must start at beginning of line with optional spaces/tabs)
  text = text.replace(/^[ \t]*>[ \t]+(.+)$/gm, "<blockquote>$1</blockquote>");

  // Images: ![alt-text](image-source)
  text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">');

  // Links: [link text](URL)
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  // Bold: **text** or __text__ (before italic so single * or _ doesn't break pairs)
  text = text.replace(/(\*\*|__)(.+?)\1/g, "<strong>$2</strong>");

  // Italic: *text* or _text_
  text = text.replace(/(\*|_)(.+?)\1/g, "<em>$2</em>");

  return text;
}

markdownInput.addEventListener("input", () => {
  const converted = convertMarkdown();
  htmlOutput.textContent = converted;
  preview.innerHTML = converted;
});