"use strict";

AOS.init();

const blueFrameEl = document.querySelector(".blue-frame");
const blackFrameEl = document.querySelector(".black-frame");
// const blackroundImgEl = document.querySelector(".back-photo");
const preanimateblueEl = document.getElementsByClassName("pre_animate-blue")[0];
// const metaAnimateBlueEl = document.getElementsByClassName("blue-frame")[0];
const preAnimateBlackEl =
  document.getElementsByClassName("pre_animate-black")[0];
// const metaAnimateBlackEl = document.getElementsByClassName("black-frame")[0];
const headingprimaryEl = document.getElementsByClassName("heading-primary")[0];

const dot_El = document.querySelectorAll(".active-dot");

// let dot_clicked = false;

let flash_working = false;

// dot_El[0].onclick = function () {
//   dot_clicked = true;
// };

// dot_El[1].onclick = function () {
//   dot_clicked = true;
// };

// dot_El[2].onclick = function () {
//   dot_clicked = true;
// };

// dot_El[3].onclick = function () {
//   dot_clicked = true;
// };

// dot_El[4].onclick = function () {
//   dot_clicked = true;
// };

// dot_El[5].onclick = function () {
//   dot_clicked = true;
// };

// Remove All Dots

function removeAllDots() {
  dot_El[0].classList.remove("blue-color");
  dot_El[1].classList.remove("blue-color");
  dot_El[2].classList.remove("blue-color");
  dot_El[3].classList.remove("blue-color");
  dot_El[5].classList.remove("blue-color");
}

function settingAnimationPlatesToNone() {
  preanimateblueEl.style.animation = "none";
  blueFrameEl.style.animation = "none";
  preAnimateBlackEl.style.animation = "none";
  blackFrameEl.style.animation = "none";
  headingprimaryEl.style.animation = "none";
}

function settingAnimationPlatesToNull() {
  setTimeout(() => {
    preanimateblueEl.style.animation = null;
    blueFrameEl.style.animation = null;
    preAnimateBlackEl.style.animation = null;
    blackFrameEl.style.animation = null;
    headingprimaryEl.style.animation = null;
  }, 1500);
}

function addingRemovingOpacity_to_plates() {
  // setTimeout(function () {
  // }, 3000);

  blueFrameEl.classList.remove("opacity_0");
  blueFrameEl.classList.add("opacity_1");
  blackFrameEl.classList.remove("opacity_0");
  blackFrameEl.classList.add("opacity_1");
}

function animation_plates() {
  // blueFrameEl.classList.remove("visibility_hidden");
  // blackFrameEl.classList.remove("visibility_hidden");

  // preanimateblueEl.classList.remove("visibility_hidden");
  // preAnimateBlackEl.classList.remove("visibility_hidden");

  // headingprimaryEl.classList.remove("visibility_hidden");

  blueFrameEl.classList.remove("opacity_0");
  blueFrameEl.classList.remove("opacity_1");
  blackFrameEl.classList.remove("opacity_0");
  blackFrameEl.classList.remove("opacity_1");
  // Restarting Animations On Every Photo Changinge

  settingAnimationPlatesToNone();

  preanimateblueEl.offsetHeight;
  blueFrameEl.offsetHeight;
  preAnimateBlackEl.offsetHeight;
  blackFrameEl.offsetHeight;
  headingprimaryEl.offsetHeight;

  blueFrameEl.classList.remove("opacity_1");
  blueFrameEl.classList.add("opacity_0");
  blackFrameEl.classList.remove("opacity_1");
  blackFrameEl.classList.add("opacity_0");

  settingAnimationPlatesToNull();
  // addingRemovingOpacity_to_plates();

  // setTimeout(animation_plates_circuit, 12000);
}

const throttle = (callback, duration) => {
  let oldtime;
  return (...args) => {
    const now = new Date().getTime();
    if (now - oldtime < duration) {
      return;
    }
    oldtime = now;
    return callback(...args);
  };
};

// This functio is stope everithing for time
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const image_1El = document.querySelector(".image-01");
const image_2El = document.querySelector(".image-02");
const image_3El = document.querySelector(".image-03");
const image_4El = document.querySelector(".image-04");
const image_5El = document.querySelector(".image-05");
const image_6El = document.querySelector(".image-06");

////////////////////////////////////////////////////////////
////////////// Functionality///////////////////////////////
///////////////////////////////////////////////////////////

const remove_images = function () {
  // REMOVING AUTO IMAGE AND ADD MY_IMAGE

  image_1El.classList.remove("image-01");
  image_2El.classList.remove("image-02");
  image_3El.classList.remove("image-03");
  image_4El.classList.remove("image-04");
  image_5El.classList.remove("image-05");
  image_6El.classList.remove("image-06");

  // Restart The animation MYIMAGE

  image_1El.classList.remove("my-image-01");
  image_2El.classList.remove("my-image-02");
  image_3El.classList.remove("my-image-03");
  image_4El.classList.remove("my-image-04");
  image_5El.classList.remove("my-image-05");
  image_6El.classList.remove("my-image-06");
  return;
};

const restart_myImage_animation = function () {
  image_1El.classList.add("my-image-01");
  image_2El.classList.add("my-image-02");
  image_3El.classList.add("my-image-03");
  image_4El.classList.add("my-image-04");
  image_5El.classList.add("my-image-05");
  image_6El.classList.add("my-image-06");

  image_1El.style.animation = "none";
  image_2El.style.animation = "none";
  image_3El.style.animation = "none";
  image_4El.style.animation = "none";
  image_5El.style.animation = "none";
  image_6El.style.animation = "none";

  image_1El.offsetHeight;
  image_2El.offsetHeight;
  image_3El.offsetHeight;
  image_4El.offsetHeight;
  image_5El.offsetHeight;
  image_6El.offsetHeight;

  image_1El.style.animation = null;
  image_2El.style.animation = null;
  image_3El.style.animation = null;
  image_4El.style.animation = null;
  image_5El.style.animation = null;
  image_6El.style.animation = null;

  image_1El.classList.remove("my-image-01");
  image_2El.classList.remove("my-image-02");
  image_3El.classList.remove("my-image-03");
  image_4El.classList.remove("my-image-04");
  image_5El.classList.remove("my-image-05");
  image_6El.classList.remove("my-image-06");
  return;
};

function add_auto_images() {
  image_1El.classList.remove("image-01");
  image_2El.classList.remove("image-02");
  image_3El.classList.remove("image-03");
  image_4El.classList.remove("image-04");
  image_5El.classList.remove("image-05");
  image_6El.classList.remove("image-06");

  image_1El.classList.add("image-01");
  image_2El.classList.add("image-02");
  image_3El.classList.add("image-03");
  image_4El.classList.add("image-04");
  image_5El.classList.add("image-05");
  image_6El.classList.add("image-06");

  image_1El.style.animation = "none";
  image_2El.style.animation = "none";
  image_3El.style.animation = "none";
  image_4El.style.animation = "none";
  image_5El.style.animation = "none";
  image_6El.style.animation = "none";

  image_1El.offsetHeight;
  image_2El.offsetHeight;
  image_3El.offsetHeight;
  image_4El.offsetHeight;
  image_5El.offsetHeight;
  image_6El.offsetHeight;

  image_1El.style.animation = null;
  image_2El.style.animation = null;
  image_3El.style.animation = null;
  image_4El.style.animation = null;
  image_5El.style.animation = null;
  image_6El.style.animation = null;

  image_1El.classList.remove("image-01");
  image_2El.classList.remove("image-02");
  image_3El.classList.remove("image-03");
  image_4El.classList.remove("image-04");
  image_5El.classList.remove("image-05");
  image_6El.classList.remove("image-06");

  image_1El.classList.add("image-01");
  image_2El.classList.add("image-02");
  image_3El.classList.add("image-03");
  image_4El.classList.add("image-04");
  image_5El.classList.add("image-05");
  image_6El.classList.add("image-06");

  return;
}

// Αυτό τρέχει στο ξεκίνημα της σελίδας.
const auto_dots = function () {
  dot_El[0].classList.remove("blue-color");
  dot_El[1].classList.remove("blue-color");
  dot_El[2].classList.remove("blue-color");
  dot_El[3].classList.remove("blue-color");
  dot_El[4].classList.remove("blue-color");
  dot_El[5].classList.remove("blue-color");

  dot_El[0].classList.add("blue-color");

  headingprimaryEl.innerHTML =
    "Find a doctor, within a few steps. See rates, reviews and schedule your appointment totaly free! ";

  add_auto_images();

  // Dots

  sleep(3000).then(() => {
    if (dot_El[0].classList.contains("blue-color")) {
      blueFrameEl.classList.remove("opacity_0");
      blueFrameEl.classList.add("opacity_1");
      blackFrameEl.classList.remove("opacity_0");
      blackFrameEl.classList.add("opacity_1");
    }
  });

  animation_plates();

  sleep(12000).then(() => {
    if (dot_El[0].classList.contains("blue-color")) {
      dot_El[0].classList.remove("blue-color");
      dot_El[1].classList.remove("blue-color");
      dot_El[2].classList.remove("blue-color");
      dot_El[3].classList.remove("blue-color");
      dot_El[4].classList.remove("blue-color");
      dot_El[5].classList.remove("blue-color");

      dot_El[1].classList.add("blue-color");

      headingprimaryEl.innerHTML =
        "See doctor's profile and medical office's photos.Find out what it will cost you, before you choose.";

      // setTimeout(function () {
      // }, 3000);

      sleep(3000).then(() => {
        if (dot_El[1].classList.contains("blue-color")) {
          blueFrameEl.classList.remove("opacity_0");
          blueFrameEl.classList.add("opacity_1");
          blackFrameEl.classList.remove("opacity_0");
          blackFrameEl.classList.add("opacity_1");
        }
      });

      animation_plates();
    }
  });

  sleep(24000).then(() => {
    if (dot_El[1].classList.contains("blue-color")) {
      dot_El[0].classList.remove("blue-color");
      dot_El[1].classList.remove("blue-color");
      dot_El[2].classList.remove("blue-color");
      dot_El[3].classList.remove("blue-color");
      dot_El[4].classList.remove("blue-color");
      dot_El[5].classList.remove("blue-color");

      dot_El[2].classList.add("blue-color");

      headingprimaryEl.innerHTML =
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, excepturi quis maiores similique ";

      // setTimeout(function () {
      //   addingRemovingOpacity_to_plates();
      // }, 3000);

      sleep(3000).then(() => {
        if (dot_El[2].classList.contains("blue-color")) {
          blueFrameEl.classList.remove("opacity_0");
          blueFrameEl.classList.add("opacity_1");
          blackFrameEl.classList.remove("opacity_0");
          blackFrameEl.classList.add("opacity_1");
        }
      });

      animation_plates();
    }
  });

  sleep(36000).then(() => {
    if (dot_El[2].classList.contains("blue-color")) {
      dot_El[0].classList.remove("blue-color");
      dot_El[1].classList.remove("blue-color");
      dot_El[2].classList.remove("blue-color");
      dot_El[3].classList.remove("blue-color");
      dot_El[4].classList.remove("blue-color");
      dot_El[5].classList.remove("blue-color");

      dot_El[3].classList.add("blue-color");

      headingprimaryEl.innerHTML =
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, excepturi quis maiores similique ";

      sleep(3000).then(() => {
        if (dot_El[3].classList.contains("blue-color")) {
          blueFrameEl.classList.remove("opacity_0");
          blueFrameEl.classList.add("opacity_1");
          blackFrameEl.classList.remove("opacity_0");
          blackFrameEl.classList.add("opacity_1");
        }
      });

      animation_plates();
    }
  });

  sleep(48000).then(() => {
    if (dot_El[3].classList.contains("blue-color")) {
      dot_El[0].classList.remove("blue-color");
      dot_El[1].classList.remove("blue-color");
      dot_El[2].classList.remove("blue-color");
      dot_El[3].classList.remove("blue-color");
      dot_El[4].classList.remove("blue-color");
      dot_El[5].classList.remove("blue-color");

      dot_El[4].classList.add("blue-color");

      headingprimaryEl.innerHTML =
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, excepturi quis maiores similique ";

      sleep(3000).then(() => {
        if (dot_El[4].classList.contains("blue-color")) {
          blueFrameEl.classList.remove("opacity_0");
          blueFrameEl.classList.add("opacity_1");
          blackFrameEl.classList.remove("opacity_0");
          blackFrameEl.classList.add("opacity_1");
        }
      });

      animation_plates();
    }
  });

  sleep(60000).then(() => {
    if (dot_El[4].classList.contains("blue-color")) {
      dot_El[0].classList.remove("blue-color");
      dot_El[1].classList.remove("blue-color");
      dot_El[2].classList.remove("blue-color");
      dot_El[3].classList.remove("blue-color");
      dot_El[4].classList.remove("blue-color");
      dot_El[5].classList.remove("blue-color");

      dot_El[5].classList.add("blue-color");

      headingprimaryEl.innerHTML =
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, excepturi quis maiores similique ";

      sleep(3000).then(() => {
        if (dot_El[5].classList.contains("blue-color")) {
          blueFrameEl.classList.remove("opacity_0");
          blueFrameEl.classList.add("opacity_1");
          blackFrameEl.classList.remove("opacity_0");
          blackFrameEl.classList.add("opacity_1");
        }
      });

      animation_plates();
    }
  });

  sleep(72000).then(() => {
    if (dot_El[5].classList.contains("blue-color")) {
      dot_El[0].classList.remove("blue-color");
      dot_El[1].classList.remove("blue-color");
      dot_El[2].classList.remove("blue-color");
      dot_El[3].classList.remove("blue-color");
      dot_El[4].classList.remove("blue-color");
      dot_El[5].classList.remove("blue-color");

      animation_plates();
      setTimeout(auto_dots, 0);
    }
  });
};

window.onload = function () {
  removeAllDots();
  auto_dots();
  animation_plates();
};

/////////////////////////////////////
/////////////////////////////////////
/////////////////////////////////////
/////////////////////////////////////

dot_El[0].addEventListener(
  "click",

  throttle(() => {
    // ένα Boolean είναι το FlashWorking
    if (!flash_working) {
      flash_working = true;
      sleep(12000).then(() => {
        flash_working = false;
      });

      if (!dot_El[0].classList.contains("blue-color")) {
        remove_images();
        restart_myImage_animation();

        dot_El[1].classList.remove("blue-color");
        dot_El[2].classList.remove("blue-color");
        dot_El[3].classList.remove("blue-color");
        dot_El[4].classList.remove("blue-color");
        dot_El[5].classList.remove("blue-color");

        dot_El[0].classList.add("blue-color");

        headingprimaryEl.innerHTML =
          "Find a doctor, within a few steps. See rates, reviews and schedule your appointment totaly free! ";

        add_auto_images();
        animation_plates();
        removeAllDots();
        auto_dots();
      }
    }
  }, 12000)
);

dot_El[1].addEventListener(
  "click",

  // With throtle function we reject second clicks

  throttle(() => {
    // headingprimaryEl.innerHTML = "2nd TextHere";

    if (!flash_working) {
      flash_working = true;
      sleep(12000).then(() => {
        flash_working = false;
      });

      if (!dot_El[1].classList.contains("blue-color")) {
        remove_images();
        restart_myImage_animation();

        dot_El[0].classList.remove("blue-color");
        dot_El[2].classList.remove("blue-color");
        dot_El[3].classList.remove("blue-color");
        dot_El[4].classList.remove("blue-color");
        dot_El[5].classList.remove("blue-color");

        dot_El[1].classList.add("blue-color");

        headingprimaryEl.innerHTML =
          "See doctor's profile and medical office's photos.Find out what it will cost you, before you choose.";

        // restart animation before adding it

        image_2El.classList.add("my-image-02");
        image_2El.style.animation = "none";
        image_2El.offsetHeight;
        image_2El.style.animation = null;
        image_2El.classList.remove("my-image-02");
        image_2El.classList.add("my-image-02");

        animation_plates();
        sleep(3000).then(() => {
          if (dot_El[1].classList.contains("blue-color")) {
            blueFrameEl.classList.remove("opacity_0");
            blueFrameEl.classList.add("opacity_1");
            blackFrameEl.classList.remove("opacity_0");
            blackFrameEl.classList.add("opacity_1");
          }
        });

        sleep(12000).then(() => {
          image_2El.classList.remove("my-image-02");
          if (dot_El[1].classList.contains("blue-color")) {
            add_auto_images();
            removeAllDots();
            auto_dots();
          }
        });
      }
    }
  }, 12000)
);

dot_El[2].addEventListener(
  "click",
  // With throtle function we reject second clicks
  throttle(() => {
    if (!flash_working) {
      flash_working = true;
      sleep(12000).then(() => {
        flash_working = false;
      });

      if (!dot_El[2].classList.contains("blue-color")) {
        remove_images();
        restart_myImage_animation();

        // Remove Dot Colors from the other DOTS

        dot_El[1].classList.remove("blue-color");
        dot_El[0].classList.remove("blue-color");
        dot_El[3].classList.remove("blue-color");
        dot_El[4].classList.remove("blue-color");
        dot_El[5].classList.remove("blue-color");

        dot_El[2].classList.add("blue-color");

        headingprimaryEl.innerHTML =
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, excepturi quis maiores similique  ";

        image_3El.classList.add("my-image-03");
        image_3El.style.animation = "none";
        image_3El.offsetHeight;
        image_3El.style.animation = null;
        image_3El.classList.remove("my-image-03");
        image_3El.classList.add("my-image-03");

        animation_plates();
        sleep(3000).then(() => {
          if (dot_El[2].classList.contains("blue-color")) {
            blueFrameEl.classList.remove("opacity_0");
            blueFrameEl.classList.add("opacity_1");
            blackFrameEl.classList.remove("opacity_0");
            blackFrameEl.classList.add("opacity_1");
          }
        });

        sleep(12000).then(() => {
          image_3El.classList.remove("my-image-03");
          if (dot_El[2].classList.contains("blue-color")) {
            add_auto_images();
            removeAllDots();
            auto_dots();
            // flash_working = false;
          }
        });
      }
    }
  }, 12000)
);

dot_El[3].addEventListener(
  "click",

  // With throtle function we reject second clicks

  throttle(() => {
    // Που χρησιμεύει το FlashWorking

    if (!flash_working) {
      flash_working = true;
      sleep(12000).then(() => {
        flash_working = false;
      });

      if (!dot_El[3].classList.contains("blue-color")) {
        remove_images();
        restart_myImage_animation();

        dot_El[1].classList.remove("blue-color");
        dot_El[2].classList.remove("blue-color");
        dot_El[0].classList.remove("blue-color");
        dot_El[4].classList.remove("blue-color");
        dot_El[5].classList.remove("blue-color");

        dot_El[3].classList.add("blue-color");

        headingprimaryEl.innerHTML =
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, excepturi quis maiores similique ";

        // restart animation before adding it

        image_4El.classList.add("my-image-04");
        image_4El.style.animation = "none";
        image_4El.offsetHeight;
        image_4El.style.animation = null;
        image_4El.classList.remove("my-image-04");
        image_4El.classList.add("my-image-04");

        animation_plates();
        sleep(3000).then(() => {
          if (dot_El[3].classList.contains("blue-color")) {
            blueFrameEl.classList.remove("opacity_0");
            blueFrameEl.classList.add("opacity_1");
            blackFrameEl.classList.remove("opacity_0");
            blackFrameEl.classList.add("opacity_1");
          }
        });

        sleep(12000).then(() => {
          image_4El.classList.remove("my-image-04");

          if (dot_El[3].classList.contains("blue-color")) {
            add_auto_images();
            removeAllDots();
            auto_dots();
            // flash_working = false;
          }
        });
      }
    }
  }, 12000)
);

dot_El[4].addEventListener(
  "click",

  // With throtle function we reject second clicks

  throttle(() => {
    if (!flash_working) {
      flash_working = true;
      sleep(12000).then(() => {
        flash_working = false;
      });

      if (!dot_El[4].classList.contains("blue-color")) {
        remove_images();
        restart_myImage_animation();

        dot_El[1].classList.remove("blue-color");
        dot_El[2].classList.remove("blue-color");
        dot_El[3].classList.remove("blue-color");
        dot_El[0].classList.remove("blue-color");
        dot_El[5].classList.remove("blue-color");

        dot_El[4].classList.add("blue-color");

        headingprimaryEl.innerHTML =
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, excepturi quis maiores similique ";

        // restart animation before adding it

        image_5El.classList.add("my-image-05");
        image_5El.style.animation = "none";
        image_5El.offsetHeight;
        image_5El.style.animation = null;
        image_5El.classList.remove("my-image-05");
        image_5El.classList.add("my-image-05");

        animation_plates();
        sleep(3000).then(() => {
          if (dot_El[4].classList.contains("blue-color")) {
            blueFrameEl.classList.remove("opacity_0");
            blueFrameEl.classList.add("opacity_1");
            blackFrameEl.classList.remove("opacity_0");
            blackFrameEl.classList.add("opacity_1");
          }
        });

        sleep(12000).then(() => {
          image_5El.classList.remove("my-image-05");

          if (dot_El[4].classList.contains("blue-color")) {
            add_auto_images();
            removeAllDots();
            auto_dots();
            // flash_working = false;
          }
        });
      }
    }
  }, 12000)
);

dot_El[5].addEventListener(
  "click",

  // With throtle function we reject second clicks

  throttle(() => {
    if (!flash_working) {
      flash_working = true;
      sleep(12000).then(() => {
        flash_working = false;
      });

      if (!dot_El[5].classList.contains("blue-color")) {
        remove_images();
        restart_myImage_animation();

        dot_El[1].classList.remove("blue-color");
        dot_El[2].classList.remove("blue-color");
        dot_El[3].classList.remove("blue-color");
        dot_El[4].classList.remove("blue-color");
        dot_El[0].classList.remove("blue-color");

        dot_El[5].classList.add("blue-color");

        headingprimaryEl.innerHTML =
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, excepturi quis maiores similique ";

        // restart animation before adding it

        image_6El.classList.add("my-image-06");
        image_6El.style.animation = "none";
        image_6El.offsetHeight;
        image_6El.style.animation = null;
        image_6El.classList.remove("my-image-06");
        image_6El.classList.add("my-image-06");

        animation_plates();

        sleep(3000).then(() => {
          if (dot_El[5].classList.contains("blue-color")) {
            blueFrameEl.classList.remove("opacity_0");
            blueFrameEl.classList.add("opacity_1");
            blackFrameEl.classList.remove("opacity_0");
            blackFrameEl.classList.add("opacity_1");
          }
        });

        sleep(12000).then(() => {
          image_6El.classList.remove("my-image-06");
          if (dot_El[5].classList.contains("blue-color")) {
            add_auto_images();
            removeAllDots();
            auto_dots();
            // flash_working = false;
          }
        });
      }
    }
  }, 12000)
);

// Αργίτερα κάνε αλλαγή με AJAX ώστε να φορτώνεις μόνο το JS file κια όχι όλη τη σελίδα.
document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "visible") {
    document.location.reload();
    // window.location.reload();
  }
});

// window.addEvent("scroll", function (e) {

// });

if (window.innerWidth < 907) {
  // document.getElementById("aos").link.parentNode.removeChild(link);
  document.getElementById("aos").removeAttribute("href");
}

// OPEN CLOSE NAVIGATION
const btnNavEl = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".header");

btnNavEl.addEventListener("click", function () {
  headerEl.classList.toggle("nav-open");
});

// Smooth Scrolling Animation for Safari
// Για να δουλέψει στο Safari χρειάζεται και αυτό στο html
//https://unpkg.com/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js

const allLinks = document.querySelectorAll("a:link");
allLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const href = link.getAttribute("href");

    // Scroll back to top
    if (href === "#")
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    if (href !== "#" && href.startsWith("#")) {
      const sectionEL = document.querySelector(href);
      sectionEL.scrollIntoView({ behavior: "smooth" });
    }

    // Clossing mobile navigation
    if (link.classList.contains("main-nav-link"))
      headerEl.classList.toggle("nav-open");
  });
});

////////  STICKY NAVIGATION ////////////
const sectionHEroEL = document.querySelector(".section-hero");
const obs = new IntersectionObserver(
  function (entries) {
    const ent = entries[0];

    if (ent.isIntersecting === false) {
      // document.querySelector(".header").classList.add("sticky");
      document.body.classList.add("sticky");
    }

    if (ent.isIntersecting === true) {
      // document.querySelector(".header").classList.add("sticky");
      document.body.classList.remove("sticky");
    }
  },
  {
    // In the viewport
    root: null,
    threshold: 0,
    rootMargin: "-80px", // No rem here
  }
);
obs.observe(sectionHEroEL);

///////////////////////////////////////////////////////////
// Fixing flexbox gap property missing in some Safari versions
function checkFlexGap() {
  var flex = document.createElement("div");
  flex.style.display = "flex";
  flex.style.flexDirection = "column";
  flex.style.rowGap = "1px";

  flex.appendChild(document.createElement("div"));
  flex.appendChild(document.createElement("div"));

  document.body.appendChild(flex);
  var isSupported = flex.scrollHeight === 1;
  flex.parentNode.removeChild(flex);
  // console.log(isSupported);

  if (!isSupported) document.body.classList.add("no-flexbox-gap");
}
checkFlexGap();
