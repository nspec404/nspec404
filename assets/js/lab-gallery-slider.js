const galleryImageRoot = document.currentScript.dataset.galleryImageRoot;

document.addEventListener("DOMContentLoaded", function () {

  document
    .querySelectorAll(".gallery-card[data-gallery-base]")
    .forEach(function (card) {


      const imageBox =
        card.querySelector(".gallery-image");

      const track =
        card.querySelector(".gallery-track");

      const dotsWrap =
        card.querySelector(".gallery-dots-wrap");


      const baseName =
        card.dataset.galleryBase;


      const imageCount =
        parseInt(
          card.dataset.galleryCount || "1",
          10
        );


      const altText =
        card.dataset.galleryAlt || baseName;


      let currentIndex = 0;



      /* =====================================================
         CREATE IMAGES
      ====================================================== */

      for (
        let i = 1;
        i <= imageCount;
        i++
      ) {

        const slide =
          document.createElement("div");

        slide.className =
          "gallery-slide";


        const image =
          document.createElement("img");


        const number =
          String(i).padStart(2, "0");


        image.src =
          galleryImageRoot +
          baseName +
          "-" +
          number +
          ".jpg";


        image.alt =
          altText +
          " " +
          number;


        image.loading =
          i === 1
            ? "eager"
            : "lazy";


        image.decoding =
          "async";


        slide.appendChild(image);

        track.appendChild(slide);

      }



      /* =====================================================
         SINGLE IMAGE
      ====================================================== */

      if (imageCount <= 1) {

        dotsWrap.style.display = "none";

        return;

      }



      /* =====================================================
         PREVIOUS
      ====================================================== */

      const previousButton =
        document.createElement("button");

      previousButton.type =
        "button";

      previousButton.className =
        "gallery-arrow gallery-prev";

      previousButton.innerHTML =
        "&#10094;";

      previousButton.setAttribute(
        "aria-label",
        "Previous photo"
      );



      /* =====================================================
         NEXT
      ====================================================== */

      const nextButton =
        document.createElement("button");

      nextButton.type =
        "button";

      nextButton.className =
        "gallery-arrow gallery-next";

      nextButton.innerHTML =
        "&#10095;";

      nextButton.setAttribute(
        "aria-label",
        "Next photo"
      );



      imageBox.appendChild(
        previousButton
      );

      imageBox.appendChild(
        nextButton
      );



      /* =====================================================
         DOTS
      ====================================================== */

      const dots =
        document.createElement("div");

      dots.className =
        "gallery-dots";


      const dotButtons = [];


      for (
        let i = 0;
        i < imageCount;
        i++
      ) {

        const dot =
          document.createElement("button");

        dot.type =
          "button";

        dot.className =
          "gallery-dot";


        dot.setAttribute(
          "aria-label",
          "Show photo " + (i + 1)
        );


        dot.addEventListener(
          "click",
          function () {

            showSlide(i);

          }
        );


        dots.appendChild(dot);

        dotButtons.push(dot);

      }


      dotsWrap.appendChild(dots);



      /* =====================================================
         SHOW SLIDE
      ====================================================== */

      function showSlide(index) {

        if (index < 0) {

          currentIndex =
            imageCount - 1;

        }

        else if (index >= imageCount) {

          currentIndex = 0;

        }

        else {

          currentIndex =
            index;

        }


        track.style.transform =
          "translateX(-" +
          currentIndex * 100 +
          "%)";


        dotButtons.forEach(
          function (dot, index) {

            dot.classList.toggle(
              "active",
              index === currentIndex
            );

          }
        );

      }



      previousButton.addEventListener(
        "click",
        function () {

          showSlide(
            currentIndex - 1
          );

        }
      );


      nextButton.addEventListener(
        "click",
        function () {

          showSlide(
            currentIndex + 1
          );

        }
      );


      showSlide(0);

    });

});
