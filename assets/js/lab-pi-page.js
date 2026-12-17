document.addEventListener("DOMContentLoaded", function () {
  const portrait = document.querySelector(".pi-portrait img");
  if (portrait) {
    const showPortraitFallback = () => {
      portrait.hidden = true;
      portrait.parentElement.classList.add("is-unavailable");
    };

    portrait.addEventListener("error", showPortraitFallback, { once: true });
    if (portrait.complete && portrait.naturalWidth === 0) {
      showPortraitFallback();
    }
  }

  const searchOpen =
    document.getElementById("pi-search-open");

  const searchPanel =
    document.getElementById("site-search-panel");

  const searchClose =
    document.getElementById("site-search-close");

  const searchInput =
    document.getElementById("site-search-input");


  if (searchOpen && searchPanel) {

    searchOpen.addEventListener("click", function () {

      searchPanel.setAttribute("aria-hidden", "false");

      document.body.style.overflow = "hidden";

      if (searchInput) {

        setTimeout(function () {
          searchInput.focus();
        }, 50);

      }

    });

  }


  if (searchClose && searchPanel) {

    searchClose.addEventListener("click", function () {

      searchPanel.setAttribute("aria-hidden", "true");

      document.body.style.overflow = "";

    });

  }


  if (searchPanel) {

    searchPanel.addEventListener("click", function (event) {

      if (event.target === searchPanel) {

        searchPanel.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

      }

    });

  }


  document.addEventListener("keydown", function (event) {

    if (
      event.key === "Escape" &&
      searchPanel &&
      searchPanel.getAttribute("aria-hidden") === "false"
    ) {

      searchPanel.setAttribute("aria-hidden", "true");

      document.body.style.overflow = "";

    }

  });

});
