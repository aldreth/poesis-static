// Opens gallery images in a modal. Each gallery link still points at the
// full image, so without JavaScript the link simply opens the picture.
const links = [...document.querySelectorAll(".gallery a")];

if (links.length && "HTMLDialogElement" in window) {
  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Collage viewer");
  dialog.innerHTML = `
    <figure class="lightbox__figure">
      <img class="lightbox__image" alt="" />
      <figcaption class="lightbox__caption">
        <span class="lightbox__title"></span>
        <span class="lightbox__count"></span>
      </figcaption>
    </figure>
    <button class="lightbox__button lightbox__close" type="button" aria-label="Close">×</button>
    <button class="lightbox__button lightbox__prev" type="button" aria-label="Previous collage">‹</button>
    <button class="lightbox__button lightbox__next" type="button" aria-label="Next collage">›</button>
  `;
  document.body.append(dialog);

  const image = dialog.querySelector(".lightbox__image");
  const title = dialog.querySelector(".lightbox__title");
  const count = dialog.querySelector(".lightbox__count");
  let current = 0;
  let opener = null;

  const show = (index) => {
    current = (index + links.length) % links.length;
    const link = links[current];
    const thumb = link.querySelector("img");
    image.src = link.href;
    image.alt = thumb ? thumb.alt : "";
    title.textContent = link.closest("li")?.querySelector("p")?.textContent ?? "";
    count.textContent = `${current + 1} of ${links.length}`;
  };

  links.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      opener = link;
      show(index);
      dialog.showModal();
      document.documentElement.classList.add("has-lightbox");
    });
  });

  dialog.querySelector(".lightbox__close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".lightbox__prev").addEventListener("click", () => show(current - 1));
  dialog.querySelector(".lightbox__next").addEventListener("click", () => show(current + 1));

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  // Clicking the dark backdrop (outside the picture and buttons) closes it
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.classList.contains("lightbox__figure")) {
      dialog.close();
    }
  });

  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("has-lightbox");
    image.removeAttribute("src");
    opener?.focus();
  });
}
