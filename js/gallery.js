//========================================
// WFMC Professional Gallery
//========================================

const galleryItems = document.querySelectorAll(".gallery-item");

const galleryImages = document.querySelectorAll(".gallery-image");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightbox-image");

const closeBtn = document.getElementById("close");

const nextBtn = document.getElementById("next");

const prevBtn = document.getElementById("prev");

const counter = document.getElementById("counter");

const thumbs = document.getElementById("thumbs");

let currentIndex = 0;

//========================================
// ساخت Thumbnail ها
//========================================

galleryImages.forEach((img, index) => {
  const thumb = document.createElement("img");

  thumb.src = img.src;

  thumb.dataset.index = index;

  thumbs.appendChild(thumb);
});

const thumbImages = document.querySelectorAll("#thumbs img");

//========================================
// نمایش تصویر
//========================================

function showImage(index) {
  currentIndex = index;

  lightboxImage.src = galleryImages[currentIndex].src;

  lightbox.classList.add("show");

  counter.innerHTML = currentIndex + 1 + " / " + galleryImages.length;

  thumbImages.forEach((t) => t.classList.remove("active"));

  thumbImages[currentIndex].classList.add("active");
}

//========================================
// کلیک روی تصاویر
//========================================

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    showImage(index);
  });
});

//========================================
// کلیک روی Thumbnail
//========================================

thumbImages.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    showImage(Number(thumb.dataset.index));
  });
});
//========================================
// تصویر بعدی
//========================================

function nextImage() {
  currentIndex++;

  if (currentIndex >= galleryImages.length) {
    currentIndex = 0;
  }

  showImage(currentIndex);
}

//========================================
// تصویر قبلی
//========================================

function prevImage() {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = galleryImages.length - 1;
  }

  showImage(currentIndex);
}

//========================================
// دکمه ها
//========================================

nextBtn.addEventListener("click", (e) => {
  e.stopPropagation();

  nextImage();
});

prevBtn.addEventListener("click", (e) => {
  e.stopPropagation();

  prevImage();
});

//========================================
// بستن
//========================================

closeBtn.addEventListener("click", () => {
  lightbox.classList.remove("show");
});

//========================================
// کلیک روی پس زمینه
//========================================

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("show");
  }
});

//========================================
// کیبورد
//========================================

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("show")) return;

  switch (e.key) {
    case "ArrowRight":
      nextImage();

      break;

    case "ArrowLeft":
      prevImage();

      break;

    case "Escape":
      lightbox.classList.remove("show");

      break;
  }
});
//========================================
// Filter Gallery
//========================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // حذف Active قبلی
    filterButtons.forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");

    const filter = button.dataset.filter;

    galleryItems.forEach((item) => {
      if (filter === "all") {
        item.style.display = "block";

        setTimeout(() => {
          item.style.opacity = "1";

          item.style.transform = "scale(1)";
        }, 100);
      } else if (item.classList.contains(filter)) {
        item.style.display = "block";

        setTimeout(() => {
          item.style.opacity = "1";

          item.style.transform = "scale(1)";
        }, 100);
      } else {
        item.style.opacity = "0";

        item.style.transform = "scale(.8)";

        setTimeout(() => {
          item.style.display = "none";
        }, 300);
      }
    });
  });
});

//========================================
// Pre Animation
//========================================

window.addEventListener("load", () => {
  galleryItems.forEach((item, index) => {
    item.style.opacity = "0";

    item.style.transform = "translateY(50px)";

    setTimeout(() => {
      item.style.transition = ".6s";

      item.style.opacity = "1";

      item.style.transform = "translateY(0px)";
    }, index * 120);
  });
});

//========================================
// Touch Swipe Mobile
//========================================

let startX = 0;

lightbox.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

lightbox.addEventListener("touchend", (e) => {
  let endX = e.changedTouches[0].clientX;

  if (startX - endX > 80) {
    nextImage();
  }

  if (endX - startX > 80) {
    prevImage();
  }
});

//========================================
// Double Click Zoom
//========================================

let zoom = false;

lightboxImage.addEventListener("dblclick", () => {
  if (!zoom) {
    lightboxImage.style.transform = "scale(2)";

    lightboxImage.style.cursor = "zoom-out";

    zoom = true;
  } else {
    lightboxImage.style.transform = "scale(1)";

    lightboxImage.style.cursor = "zoom-in";

    zoom = false;
  }
});
