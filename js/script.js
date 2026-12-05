// "use strict";

// // // How to use it 1st step ROW
// // const imgEl = document.querySelector(".step-img");
// // const stepDescriptionEl = document.querySelector(".step-description");
// // const mapPinEl = document.querySelector(".map-pin");

// // // How to use it 2cond Step
// // const imgDoctorReviewEl = document.querySelector(
// //   ".second-step-img-doctor-review"
// // );
// // const secondStepReviewTextEl = document.querySelector(
// //   ".second-step-description"
// // );
// // const secondStepReviewStarEl = document.querySelector(".review-star");

// // // How to use it 3rd Step
// // const thirdStepReviewCallendarImgEl = document.querySelector(
// //   ".third-step-img-callendar"
// // );
// // const thirdStepDescriptionEl = document.querySelector(
// //   ".third-step-description"
// // );
// // const callendarIconEl = document.querySelector(".calendar-icon");

// // // const headerEl = document.querySelector(".header");
// // const headerEl = document.querySelector("body");

// // const sectionHeroEl = document.querySelector(".section-hero");
// // // const sectionHowEl = document.querySelector(".section-how");
// // const sectionHowEl = document.querySelector(".third-step-review-how-it-work");

// // // This is For Sticky
// // const obs = new IntersectionObserver(
// //   function (entries) {
// //     const ent = entries[0];
// //     console.log(ent);

// //     if (ent.isIntersecting === false) {
// //       headerEl.classList.add("sticky");
// //     }
// //     if (ent.isIntersecting) document.body.classList.remove("sticky");
// //   },
// //   {
// //     // In the viewport
// //     root: null,
// //     threshold: 0,
// //     rootMargin: "-80px",
// //   }
// // );

// // // This is for first Img-Box
// // const obsHowToUseItFisrtRow = new IntersectionObserver(
// //   function (entries) {
// //     const ent = entries[0];
// //     console.log(ent);

// //     if (ent.isIntersecting === false) {
// //       imgEl.classList.add("animate__animated", "animate__zoomIn");
// //       stepDescriptionEl.classList.add("animate__animated", "animate__fadeIn");
// //       mapPinEl.classList.add("animate__animated", "animate__zoomIn");
// //     }
// //     // if (ent.isIntersecting) document.body.classList.remove("sticky");
// //   },
// //   {
// //     // In the viewport
// //     root: null,
// //     threshold: 0.1,
// //   }
// // );

// // // This is for Second Img-Box
// // const obsHowToUseItSecondtRow = new IntersectionObserver(
// //   function (entries) {
// //     const ent = entries[0];
// //     console.log(ent);

// //     if (ent.isIntersecting === false) {
// //       imgDoctorReviewEl.classList.add("animate__animated", "animate__zoomIn");
// //       secondStepReviewTextEl.classList.add(
// //         "animate__animated",
// //         "animate__fadeIn"
// //       );
// //       secondStepReviewStarEl.classList.add(
// //         "animate__animated",
// //         "animate__zoomIn"
// //       );
// //     }
// //     // if (ent.isIntersecting) document.body.classList.remove("sticky");
// //   },
// //   {
// //     // In the viewport
// //     root: null,
// //     threshold: 0,
// //   }
// // );

// // //this is for third step
// // const obsHowToUseItThirdtRow = new IntersectionObserver(
// //   function (entries) {
// //     const ent = entries[0];
// //     console.log(ent);

// //     if (ent.isIntersecting === false) {
// //       thirdStepReviewCallendarImgEl.classList.add(
// //         "animate__animated",
// //         "animate__zoomIn"
// //       );

// //       thirdStepDescriptionEl.classList.add(
// //         "animate__animated",
// //         "animate__fadeIn"
// //       );
// //       callendarIconEl.classList.add("animate__animated", "animate__zoomIn");
// //     }
// //     // if (ent.isIntersecting) document.body.classList.remove("sticky");
// //   },
// //   {
// //     // In the viewport
// //     root: null,
// //     threshold: 0,
// //   }
// // );

// // NEW JS file

// // const sectionHeroEl = document.querySelector(".section-hero");
// // const iconSearchEl = document.querySelector(".step-icon-search");
// // const iconreviewEl = document.querySelector(".step-icon-reviews");
// // const iconappointmentEl = document.querySelector(".step-icon-appoitment");

// // const iconSearch = new IntersectionObserver(
// //   function (entries) {
// //     const ent = entries[0];
// //     console.log(ent);

// //     if (ent.isIntersecting === false) {
// //       iconSearchEl.classList.add("animate__animated", "animate__zoomIn");
// //       iconreviewEl.classList.add("animate__animated", "animate__zoomIn");
// //       iconappointmentEl.classList.add("animate__animated", "animate__zoomIn");

// //       // thirdStepDescriptionEl.classList.add(
// //       //   "animate__animated",
// //       //   "animate__fadeIn"
// //       // );
// //       // callendarIconEl.classList.add("animate__animated", "animate__zoomIn");
// //     }
// //     // if (ent.isIntersecting) document.body.classList.remove("sticky");
// //   },
// //   {
// //     // In the viewport
// //     root: null,
// //     threshold: 0.5,
// //     rootMargin: "+100px",
// //   }
// // );

// // obs.observe(sectionHeroEl);
// // obsHowToUseItFisrtRow.observe(sectionHeroEl);
// // obsHowToUseItSecondtRow.observe(sectionHeroEl);

// // iconSearch.observe(sectionHeroEl);

// // const classes = ["female-doctor-smilling", "medical-office", "doctor-kid"];

// // blueFrameEl.classList.add("opacity_1").delay(1);

// // IMAGE BACKROUND CHANGE

// // THIS IS NOT WORKING

// // function sleep(ms) {
// //   return new Promise((resolve) => setTimeout(resolve, ms));
// // }
// // sleep(4000).then(() => {});

// // blackroundImgEl.addEventListener("click", function () {
// //   if (blackroundImgEl.classList.contains("female-doctor-smilling")) {
// //     blackroundImgEl.classList.remove("female-doctor-smilling");
// //     blackroundImgEl.classList.add("medical-office");
// //   } else if (blackroundImgEl.classList.contains("medical-office")) {
// //     blackroundImgEl.classList.remove("medical-office");
// //     blackroundImgEl.classList.add("doctor-kid");
// //   } else {
// //     blackroundImgEl.classList.remove("doctor-kid");
// //     blackroundImgEl.classList.add("female-doctor-smilling");
// //   }
// // });

// // for (let i = 0; i < Infinity; i++) {
// //   sleep(5000).then(() => {
// //     backRoundPhotoEl.click();
// //   });
// // }
// // var body = document.getElementsByTagName("body")[0];

// // THIS IS WORKING

// // const backRoundPhotoEl = document.getElementsByClassName("back-photo")[0];
// // var images = [
// //   'url("../img/hero-img-cleaned.jpg")',
// //   'url("../img/medical-office.jpg")',
// //   'url("../img/doctor-kid.jpg")',
// // ];
// // var current = 0;

// const blueFrameEl = document.querySelector(".blue-frame");
// const blackFrameEl = document.querySelector(".black-frame");
// const blackroundImgEl = document.querySelector(".back-photo");

// setTimeout(function () {
//   blueFrameEl.classList.add("opacity_1").delay(1);
// }, 1500);

// setTimeout(function () {
//   blackFrameEl.classList.add("opacity_1").delay(1);
// }, 1500);

// const cp_pre_El = document.getElementsByClassName("pre_animate-blue")[0];
// // const cp_pre_El = document.querySelector(".cp_pre");
// const cp_meta_El = document.getElementsByClassName("blue-frame")[0];
// // const cp_meta_El = document.querySelector(".cp_meta");

// function nextImage() {
//   cp_pre_El.style.animation = "none";
//   cp_meta_El.style.animation = "none";
//   blueFrameEl.classList.remove("opacity_1");
//   blueFrameEl.classList.add("opacity_0");
//   blackFrameEl.classList.remove("opacity_1");
//   blackFrameEl.classList.add("opacity_0");

//   if (blackroundImgEl.classList.contains("female-doctor-smilling")) {
//     blackroundImgEl.classList.remove("female-doctor-smilling");
//     blackroundImgEl.classList.add("medical-office");

//     //Animation after photo changed

//     cp_pre_El.style.animation = "pre-animation 0.5s 1";
//     cp_meta_El.style.animation = "meta_animation 1s 1 0.5s";

//     setTimeout(function () {
//       blueFrameEl.classList.remove("opacity_0");
//       blueFrameEl.classList.add("opacity_1").delay(1);
//     }, 1500);
//     // blueFrameEl.classList.add("opacity_1");
//   } else if (blackroundImgEl.classList.contains("medical-office")) {
//     // cp_pre_El.style.animation = "none";
//     // cp_meta_El.style.animation = "none";
//     blackroundImgEl.classList.remove("medical-office");
//     blackroundImgEl.classList.add("doctor-kid");

//     // cp_pre_El.style.animation = "";
//     // cp_meta_El.style.animation = "";
//   } else if (blackroundImgEl.classList.contains("doctor-kid")) {
//     // cp_pre_El.style.animation = "none";
//     // cp_meta_El.style.animation = "none";
//     blackroundImgEl.classList.remove("doctor-kid");
//     blackroundImgEl.classList.add("female-doctor-smilling");

//     // cp_pre_El.style.animation = "";
//     // cp_meta_El.style.animation = "";
//   }

//   // else {
//   // blackroundImgEl.classList.remove("doctor-kid");
//   // blackroundImgEl.classList.add("female-doctor-smilling");
//   // }

//   // backRoundPhotoEl.style.backgroundSize = "cover";
//   // backRoundPhotoEl.style.backgroundPosition = "center";
//   // backRoundPhotoEl.style.backgroundImage = "linear-gradient(rgba(7, 7, 7, 0.247), rgba(7, 7, 7, 0.247))";

//   // backRoundPhotoEl.style.backgroundImage =
//   // images[(current = ++current % images.length)];
//   setTimeout(nextImage, 4000);
// }

// setTimeout(nextImage, 4000);
