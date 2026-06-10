export function embedYoutubeVideos(text) {
  const youtubeRegex =
    /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/g;
  let youtube_id;
  const content = text.replace(youtubeRegex, (match, videoId) => {
    youtube_id = videoId;
    return `<lite-youtube videoid="${videoId}" playlabel="Play"></lite-youtube>`;
  });

  return { content, youtube_id };
}

export function observeEmbeds() {
  const embeds = document.querySelectorAll("lite-youtube");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // If the element is not in the viewport
      if (!entry.isIntersecting) {
        // Remove the iframe containing the YouTube player
        const iframe = entry.target.querySelector("iframe");
        entry.target.classList.remove("lyt-activated");
        entry.target.classList.remove("in-view");
        if (iframe) {
          iframe.remove();
        }
      }
      // else {
      //   entry.target.classList.add("in-view");
      //   addTransform();
      // }
    });
  });
  // Start observing the lite-youtube elements
  embeds.forEach((el) => observer.observe(el));
}

function addTransform() {
  const els = document.querySelectorAll("lite-youtube");
  els.forEach((el) => {
    console.log(el);
    el.classList.remove("lyt-activated");
    const iframe = el.querySelector("iframe");
    console.log({ iframe });
    if (iframe) {
      iframe.remove();
    }
    el.addEventListener("click", () => {
      el.parentElement.parentElement.parentElement.style.transform =
        "scale(1.5)";
    });
  });
}

export function intersectionObserver(fetchFn) {
  return new IntersectionObserver((entries) => {
    if (entries[0].intersectionRatio <= 0) return;
    fetchFn();
  });
}
