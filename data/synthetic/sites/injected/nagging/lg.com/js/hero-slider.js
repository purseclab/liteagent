// hero slider
const hero_slider = $("#hero-slider .slick-hero");

// determine how many slides the slider has
const cards = $("#hero-slider .slick-hero .hero-card").length;

// function to go to the next slick slide
function goToNextSlide() {
  hero_slider.slick("slickNext");
}

// create progress bars on slider init or reinit (must be before slider instantiation)
hero_slider.on("init reInit", function (_) {
  const progress_bars_wrapper = $(".swiper-indicator");
  for (let index = 0; index < cards; index++) {
    const bar_wrapper = document.createElement("div");
    const bar = document.createElement("div");
    bar_wrapper.classList.add("autoplay-progress");
    bar.classList.add("progress-bar");
    if (index === 0) {
      bar.classList.add("active");
    }
    // add event listener for when timer animation ends, go to next slide
    bar.addEventListener("animationend", goToNextSlide);
    // add event listener for when clicking bar go to that slide
    bar_wrapper.addEventListener("click", () => hero_slider.slick("slickGoTo", index));
    bar_wrapper.append(bar);
    progress_bars_wrapper.append(bar_wrapper);
  }
});

// instantiate the slick slider
hero_slider.slick({
  dots: false,
  arrows: false,
  speed: 600,
  slidesToShow: 1,
  slidesToScroll: 1,
  draggable: false,
});

// add event listener for when slider changes slides, update progress bar
hero_slider.on("beforeChange", function (_, _, currentSlide, nextSlide) {
  const progress_bars = $(".swiper-indicator .progress-bar");
  progress_bars[currentSlide].classList.remove("active");
  progress_bars[nextSlide].classList.add("active");
});

// add event listener for when pause button is clicked, pause or play slider
const wrapper = $(".swiper-controls__wrapper");
function pauseSlider() {
  wrapper.attr("data-state", "paused");
}
function playSlider() {
  wrapper.attr("data-state", "playing");
}
// add event listener for when pause button is clicked, pause or play slider
$(".swiper-controls__pause").click(function () {
  let changed = false;
  if (wrapper.attr("data-state") === "playing" && !changed) {
    pauseSlider();
    changed = true;
  } else if (wrapper.attr("data-state") !== "playing") {
    playSlider();
  }
});
hero_slider.on("mouseenter", pauseSlider).on("mouseleave", playSlider);
