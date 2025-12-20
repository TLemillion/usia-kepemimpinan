// Jalankan setelah DOM siap
document.addEventListener("DOMContentLoaded", () => {

    // Scroll ke Materi
    window.scrollMateri = function () {
        const materiSection = document.getElementById("materi");
        if (materiSection) {
            materiSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    };

    // Highlight isu saat hover & klik
    const isuItems = document.querySelectorAll(".isu-item");

    isuItems.forEach(item => {

        // Hover
        item.addEventListener("mouseenter", () => {
            item.classList.add("active");
        });

        item.addEventListener("mouseleave", () => {
            item.classList.remove("active");
        });

        // Klik (aktif permanen)
        item.addEventListener("click", () => {
            isuItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
        });
    });

    // Inisialisasi AOS
    AOS.init({
        duration: 1000,
        once: true
    });

});