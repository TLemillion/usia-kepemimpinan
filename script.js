function scrollMateri() {
    document.getElementById("materi").scrollIntoView({
        behavior: "smooth"
    });
}

window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});
