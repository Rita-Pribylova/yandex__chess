document.querySelectorAll("[data-scroll-to]").forEach((button) => {
  button.addEventListener("click", function () {
    const targetId = this.getAttribute("data-scroll-to");
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // Выбираем элементы
  const carouselWrapper = document.querySelector(".carousel__items");
  const carouselItems = document.querySelectorAll(".carousel__item");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const counterElement = document.getElementById("carousel__indicator-counter");

  let currentSlide = 2;
  const totalSlides = carouselItems.length;
  const visibleSlides = 3;

  function updateCounter() {
    counterElement.innerHTML = `${currentSlide + 1} <span>/ ${totalSlides}</span>`;
  }

  function goToSlide(n) {
    if (n < 0) {
      currentSlide = totalSlides - 1;
    } else if (n >= totalSlides) {
      currentSlide = 2;
    } else {
      currentSlide = n;
    }

    const shift = currentSlide - (visibleSlides - 1);
    carouselWrapper.style.transform = `translateX(-${shift * 33.333}%)`;
    updateCounter();
  }

  let autoScrollInterval;
  function startAutoScroll() {
    autoScrollInterval = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 4000);
  }

  function stopAutoScroll() {
    clearInterval(autoScrollInterval);
  }

  prevBtn.addEventListener("click", function () {
    stopAutoScroll();
    goToSlide(currentSlide - 1);
    startAutoScroll();
  });

  nextBtn.addEventListener("click", function () {
    stopAutoScroll();
    goToSlide(currentSlide + 1);
    startAutoScroll();
  });

  goToSlide(currentSlide);
  startAutoScroll();
});
