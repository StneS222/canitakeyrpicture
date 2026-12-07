
const photos = document.querySelectorAll(".floating-photo");

let topLayer = 20;

photos.forEach(photo => {

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let originalX = 0;
    let originalY = 0;

    photo.addEventListener("pointerdown", (event) => {

        dragging = true;

        // Bring only this photograph to the front
        photo.style.zIndex = ++topLayer;

        const rect = photo.getBoundingClientRect();

        originalX = rect.left;
        originalY = rect.top;

        startX = event.clientX;
        startY = event.clientY;

        photo.setPointerCapture(event.pointerId);
    });

    photo.addEventListener("pointermove", (event) => {

        if (!dragging) return;

        const changeX = event.clientX - startX;
        const changeY = event.clientY - startY;

        photo.style.left = `${originalX + changeX}px`;
        photo.style.top = `${originalY + changeY}px`;

    });

    function stopDragging() {
        dragging = false;
    }

    photo.addEventListener("pointerup", stopDragging);
    photo.addEventListener("pointercancel", stopDragging);

});
