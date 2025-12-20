// Scroll ke Materi
function scrollMateri() {
    document.getElementById("materi").scrollIntoView({
        behavior: "smooth"
    });
}

// Highlight isu saat hover / klik
document.addEventListener("DOMContentLoaded", () => {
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
});
AOS.init({
    duration: 1000,
    once: true
});

function scrollMateri() {
    document.getElementById("materi").scrollIntoView({
        behavior: "smooth"
    });
}