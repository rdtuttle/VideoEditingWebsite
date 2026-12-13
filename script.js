// Keep a direct Vimeo link available when JavaScript is disabled.
document.querySelectorAll(".preview").forEach((preview) => {
  preview.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const player = document.createElement("iframe");
    player.title = preview.getAttribute("aria-label").slice(5);
    player.allow = "autoplay; fullscreen; picture-in-picture";
    player.allowFullscreen = true;
    player.src = "https://player.vimeo.com/video" + preview.pathname + "?autoplay=1&title=0&byline=0&portrait=0";
    preview.replaceWith(player);
    const fallback = document.createElement("a");
    fallback.href = preview.href;
    fallback.className = "vimeo-link";
    fallback.textContent = "Watch on Vimeo ↗";
    fallback.target = "_blank";
    fallback.rel = "noopener noreferrer";
    player.closest("article").append(fallback);
    player.focus();
  });
});
