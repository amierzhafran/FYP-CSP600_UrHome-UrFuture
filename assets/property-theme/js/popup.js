// Function to show the popup
function openPopup(imageSrc, link) {
    const popup = document.getElementById('popup-container');
    document.body.style.overflow = 'hidden'; // Disable scroll
    popup.style.display = 'flex';
    document.getElementById('popup-image-link').href = link;
    document.querySelector('.popup-image').src = imageSrc;
}

function closePopup() {
    const popup = document.getElementById('popup-container');
    popup.style.display = 'none';
    document.body.style.overflow = ''; // Re-enable scroll
}

