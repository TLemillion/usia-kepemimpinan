document.addEventListener("DOMContentLoaded", () => {

    // Scroll ke Materi
    window.scrollMateri = function () {
        const materi = document.getElementById("materi");
        if (materi) {
            materi.scrollIntoView({ behavior: "smooth" });
        }
    };

    // Highlight isu saat hover / klik
    const isuItems = document.querySelectorAll(".isu-item");

    isuItems.forEach(item => {
        item.addEventListener("mouseenter", () => {
            item.classList.add("active");
        });

        item.addEventListener("mouseleave", () => {
            item.classList.remove("active");
        });

        item.addEventListener("click", () => {
            isuItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
        });
    });

    // AOS
    AOS.init({
        duration: 1000,
        once: true
    });

});