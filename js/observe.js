export function observeEmbeds() {
  const embeds = document.querySelectorAll("lite-youtube");
  console.log('embeds', embeds);
  embeds.forEach((embed, idx) => {
    if (idx % 2 === 0) {
      embed.style.setProperty("--rotate", getRandomArbitrary(-8, -1) + "deg");
    } else {
      embed.style.setProperty("--rotate", getRandomArbitrary(1, 8) + "deg");
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // If the element is not in the viewport
      if (!entry.isIntersecting) {
        // Remove the iframe containing the YouTube player
        const iframe = entry.target.querySelector("iframe");
        entry.target.classList.remove("lyt-activated");
        // entry.target.classList.remove("in-view");
        if (iframe) {
          iframe.remove();
        }
      }
      // else {
      //   entry.target.classList.add("in-view");
      // }
    });
  });
  // Start observing the lite-youtube elements
  embeds.forEach((el) => observer.observe(el));
}
