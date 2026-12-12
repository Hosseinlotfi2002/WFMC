//======================================
// WFMC Video Gallery
//======================================

const modal = document.getElementById("videoModal");

const video = document.getElementById("modalVideo");

const source = document.getElementById("videoSource");

const closeVideo = document.getElementById("closeVideo");

const youtubeLink = document.getElementById("youtubeLink");

const aparatLink = document.getElementById("aparatLink");

const playButtons = document.querySelectorAll(".play-button");

//======================================
// Open Video
//======================================

playButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.stopPropagation();

    source.src = button.dataset.video;

    youtubeLink.href = button.dataset.youtube;

    aparatLink.href = button.dataset.aparat;

    video.load();

    video.play();

    modal.classList.add("show");
  });
});

//======================================
// Close Video
//======================================

function closePlayer() {
  modal.classList.remove("show");

  video.pause();

  video.currentTime = 0;
}

closeVideo.addEventListener("click", closePlayer);

//======================================
// Click Outside
//======================================

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closePlayer();
  }
});

//======================================
// ESC Close
//======================================

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePlayer();
  }
});

//======================================
// Pause When Leaving Page
//======================================

window.addEventListener("blur", () => {
  video.pause();
});

//======================================
// Auto Stop End
//======================================

video.addEventListener("ended", () => {
  video.currentTime = 0;
});

//======================================
// Prevent Right Click
//======================================

video.addEventListener("contextmenu", (e) => {
  e.preventDefault();
});
