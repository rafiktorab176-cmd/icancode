document.addEventListener("copy", (e) => {
  if (e.target.closest("input, textarea, [contenteditable='true']")) return;
  e.preventDefault();
});

document.addEventListener("cut", (e) => {
  if (e.target.closest("input, textarea, [contenteditable='true']")) return;
  e.preventDefault();
});

document.addEventListener("contextmenu", (e) => {
  if (e.target.closest("input, textarea, [contenteditable='true']")) return;
  e.preventDefault();
});
