const playButton = document.querySelector("#play");
playButton.addEventListener("click", () => {
  const player = document.createElement("iframe");
  player.title = "Toy car assembly demonstration";
  player.src = "https://www.youtube-nocookie.com/embed/uQEDsGZp1uM?autoplay=1";
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  player.allowFullscreen = true;
  player.referrerPolicy = "strict-origin-when-cross-origin";
  playButton.replaceWith(player);
  player.focus();
});

const copyButton = document.querySelector("#copy");
const citation = document.querySelector("#bibtex");
const copyStatus = document.querySelector("#copy-status");
if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copyStatus.textContent = "BibTeX copied.";
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(citation);
      copyStatus.textContent = "BibTeX selected. Use your browser’s copy command.";
    }
  });
}
