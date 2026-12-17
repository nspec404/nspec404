document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  const openButton = document.getElementById("publications-search-open");
  const searchPanel = document.getElementById("site-search-panel");
  const closeButton = document.getElementById("site-search-close");
  const searchInput = document.getElementById("site-search-input");

  // 공통 검색 패널이 없는 경우에는 다른 페이지 기능에 영향을 주지 않습니다.
  if (!openButton || !searchPanel) return;

  let previousOverflow = "";
  let openedHere = false;

  function closeSearch() {
    if (!openedHere) return;
    openedHere = false;
    searchPanel.setAttribute("aria-hidden", "true");
    openButton.setAttribute("aria-expanded", "false");
    document.body.style.overflow = previousOverflow;
    openButton.focus();
  }

  openButton.addEventListener("click", function () {
    if (openedHere) return;
    previousOverflow = document.body.style.overflow;
    openedHere = true;
    searchPanel.setAttribute("aria-hidden", "false");
    openButton.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (searchInput) {
      window.setTimeout(function () {
        if (openedHere) searchInput.focus();
      }, 50);
    }
  });

  if (closeButton) closeButton.addEventListener("click", closeSearch);

  searchPanel.addEventListener("click", function (event) {
    if (event.target === searchPanel) closeSearch();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeSearch();
  });
});
