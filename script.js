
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

// SAVE PHOTO POSITIONS

const galleryPhotos = document.querySelectorAll(
    ".gallery-space .floating-photo"
);

const storageKey = "photographyGalleryPositions";

// Restore saved positions when the page loads
function restorePhotoPositions() {
    const savedPositions = JSON.parse(
        localStorage.getItem(storageKey) || "{}"
    );

    galleryPhotos.forEach(photo => {
        const photoID = photo.className;
        const saved = savedPositions[photoID];

        if (saved) {
            photo.style.left = saved.left;
            photo.style.top = saved.top;
        }
    });
}

// Save current positions
function savePhotoPositions() {
    const positions = {};

    galleryPhotos.forEach(photo => {
        positions[photo.className] = {
            left: photo.style.left,
            top: photo.style.top
        };
    });

    localStorage.setItem(
        storageKey,
        JSON.stringify(positions)
    );
}

// Save whenever you finish dragging a photo
galleryPhotos.forEach(photo => {
    photo.addEventListener("pointerup", savePhotoPositions);
    photo.addEventListener("pointercancel", savePhotoPositions);
});

// Restore positions immediately
restorePhotoPositions();
