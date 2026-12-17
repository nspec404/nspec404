document.addEventListener("DOMContentLoaded", function () {

  const openButton =
    document.getElementById("news-search-open");

  const searchPanel =
    document.getElementById("site-search-panel");

  const closeButton =
    document.getElementById("site-search-close");

  const searchInput =
    document.getElementById("site-search-input");


  /* OPEN */

  if (openButton && searchPanel) {

    openButton.addEventListener("click", function () {

      searchPanel.setAttribute(
        "aria-hidden",
        "false"
      );

      document.body.style.overflow = "hidden";


      if (searchInput) {

        setTimeout(function () {

          searchInput.focus();

        }, 50);

      }

    });

  }



  /* CLOSE */

  if (closeButton && searchPanel) {

    closeButton.addEventListener("click", function () {

      searchPanel.setAttribute(
        "aria-hidden",
        "true"
      );

      document.body.style.overflow = "";

    });

  }



  /* CLICK OUTSIDE */

  if (searchPanel) {

    searchPanel.addEventListener("click", function (event) {

      if (event.target === searchPanel) {

        searchPanel.setAttribute(
          "aria-hidden",
          "true"
        );

        document.body.style.overflow = "";

      }

    });

  }



  /* ESC */

  document.addEventListener("keydown", function (event) {

    if (
      event.key === "Escape" &&
      searchPanel &&
      searchPanel.getAttribute("aria-hidden") === "false"
    ) {

      searchPanel.setAttribute(
        "aria-hidden",
        "true"
      );

      document.body.style.overflow = "";

    }

  });

});
