function cekLayar() {
    if (window.innerWidth < 768) {
        document.body.classList.add("mobile");
    } else {
        document.body.classList.remove("mobile");
    }
}

window.addEventListener("load", cekLayar);
window.addEventListener("resize", cekLayar);