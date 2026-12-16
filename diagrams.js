const viewer = document.querySelector("dialog");
if (viewer && viewer.showModal) {
  document.querySelectorAll(".diagram").forEach(link => {
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const enlarged = link.querySelector("img").cloneNode(false);
      const caption = viewer.querySelector("figcaption");
      caption.textContent = link.dataset.caption;
      viewer.querySelector("figure").replaceChildren(enlarged, caption);
      viewer.showModal();
    });
  });
  viewer.querySelector("button").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
}
