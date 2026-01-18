let currentIdx = 0;
const images = document.querySelectorAll(".column img");

function openLightbox(index) {
    currentIdx = index;
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    lightbox.style.display = "flex";
    lightboxImg.src = images[currentIdx].src;
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function changeSlide(n) {
    currentIdx += n;
    if (currentIdx >= images.length) currentIdx = 0;
    if (currentIdx < 0) currentIdx = images.length - 1;
    document.getElementById("lightbox-img").src = images[currentIdx].src;
}

function filterSelection(category) {
    const columns = document.querySelectorAll(".column");
    columns.forEach(col => {
        if (category === 'all' || col.classList.contains(category)) {
            col.style.display = "block";
        } else {
            col.style.display = "none";
        }
    });
    const btns = document.querySelectorAll(".btn");
    btns.forEach(btn => btn.classList.remove("active"));
    event.currentTarget.classList.add("active");
}

function searchImages() {
    let input = document.getElementById('myInput').value.toLowerCase();
    let columns = document.querySelectorAll('.column');
    columns.forEach(col => {
        let img = col.querySelector('img');
        if (img) {
            let altText = img.getAttribute('alt').toLowerCase();
            if (altText.includes(input)) {
                col.style.display = "block";
            } else {
                col.style.display = "none";
            }
        }
    });
}