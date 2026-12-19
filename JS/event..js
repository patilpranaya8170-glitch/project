
document.addEventListener("DOMContentLoaded", () => {
    let currentIndex = 0;
    const images = document.querySelectorAll(".carousel-image");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    if (images.length === 0) return;

    function showSlide(index) {
        images.forEach((img, i) => {
            const isActive = i === index;
            img.classList.toggle("active", isActive);
            img.setAttribute("aria-hidden", String(!isActive));
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % images.length;
        showSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showSlide(currentIndex);
    }

    // Initialize initial active state
    showSlide(currentIndex);

    nextBtn?.addEventListener("click", nextSlide);
    prevBtn?.addEventListener("click", prevSlide);
});