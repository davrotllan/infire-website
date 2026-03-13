document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("course-video");
  const source = document.getElementById("course-video-source");
  const title = document.getElementById("course-video-title");
  const description = document.getElementById("course-video-description");
  const currentIndexEl = document.getElementById("current-video-index");
  const totalEl = document.getElementById("total-video-count");
  const prevBtn = document.getElementById("prev-video-btn");
  const nextBtn = document.getElementById("next-video-btn");
  const playlist = Array.from(document.querySelectorAll(".playlist-item"));

  if (!video || !source || playlist.length === 0) return;

  let currentIndex = 0;

  function updateButtons() {
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === playlist.length - 1;
    prevBtn.style.opacity = currentIndex === 0 ? "0.55" : "1";
    nextBtn.style.opacity = currentIndex === playlist.length - 1 ? "0.55" : "1";
  }

  function setActiveItem(index, autoplay = true) {
    const item = playlist[index];
    if (!item) return;

    currentIndex = index;

    const newSrc = item.dataset.videoSrc;
    const newTitle = item.dataset.videoTitle;
    const newDescription = item.dataset.videoDescription;
    const newPoster = item.dataset.videoPoster;

    playlist.forEach((btn, i) => {
      btn.classList.toggle("is-active", i === index);
      btn.setAttribute("aria-pressed", i === index ? "true" : "false");
    });

    source.src = newSrc;
    video.poster = newPoster || "";
    video.load();

    title.textContent = newTitle || "";
    description.textContent = newDescription || "";
    currentIndexEl.textContent = String(index + 1);
    totalEl.textContent = String(playlist.length);

    updateButtons();

    if (autoplay) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }
  }

  playlist.forEach((item, index) => {
    item.addEventListener("click", () => setActiveItem(index, true));
  });

  prevBtn?.addEventListener("click", () => {
    if (currentIndex > 0) setActiveItem(currentIndex - 1, true);
  });

  nextBtn?.addEventListener("click", () => {
    if (currentIndex < playlist.length - 1) {
      setActiveItem(currentIndex + 1, true);
    }
  });

  video.addEventListener("ended", () => {
    if (currentIndex < playlist.length - 1) {
      setActiveItem(currentIndex + 1, true);
    }
  });

  setActiveItem(0, false);
});
