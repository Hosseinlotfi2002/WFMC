const menuBtn = document.getElementById("menuToggle");

const menu =
  document.getElementById("wfmcMenu") || document.getElementById("wfmc-menu");

if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (icon) {
      icon.classList.toggle("fa-bars");
      icon.classList.toggle("fa-times");
    }
  });
}

const items = document.querySelectorAll(".wfmc-item");

items.forEach((item) => {
  item.addEventListener("click", function () {
    items.forEach((i) => i.classList.remove("active"));

    this.classList.add("active");

    if (window.innerWidth < 992 && menu) {
      menu.classList.remove("show");

      const icon = menuBtn.querySelector("i");

      if (icon) {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    }
  });
});

//loader//
(function () {
  const loader = document.getElementById("wfmc-loader");

  if (!loader) return;

  window.addEventListener("pageshow", () => {
    loader.classList.remove("show");
  });

  window.addEventListener("load", () => {
    loader.classList.remove("show");
  });

  document.addEventListener("click", function (e) {
    const link = e.target.closest("a");

    if (!link) return;

    const href = link.getAttribute("href");

    if (!href) return;

    if (href.startsWith("#")) return;

    if (link.target == "_blank") return;

    if (link.origin !== location.origin) return;

    e.preventDefault();

    loader.classList.add("show");

    const progress = loader.querySelector(".loader-progress");

    progress.classList.remove("animate");

    void progress.offsetWidth;

    progress.classList.add("animate");

    setTimeout(() => {
      location.href = link.href;
    }, 1000);
  });
})();
//loader//

//menu mobile//
const wfmcContainer = document.getElementById("wfmcContainer");

function mobileMenuDirection() {
  if (!wfmcContainer) return;

  if (window.innerWidth < 992) {
    // در موبایل flex-row-reverse را حذف کن
    wfmcContainer.classList.remove("flex-row-reverse");
  } else {
    // در دسکتاپ flex-row-reverse را برگردان
    wfmcContainer.classList.add("flex-row-reverse");
  }
}

// هنگام باز شدن صفحه
mobileMenuDirection();

// هنگام تغییر سایز صفحه
window.addEventListener("resize", mobileMenuDirection);
//menu mobile//
