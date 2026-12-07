
Fancybox.bind("[data-fancybox='d-gallery']", {

});


document.addEventListener("DOMContentLoaded", function () {
    const container = document.getElementById("myCarousel");
    const options = {
        infinite: true, // or true for looping
        slidesPerPage: 1
    };

    new Carousel(container, options);
});




document.addEventListener("DOMContentLoaded", function () {
    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
        document.querySelector('.desktop_only')?.remove();
    } else {
        document.querySelector('.mobile_only')?.remove();
    }
});

lightbox.option({
    'resizeDuration': 200,
    'wrapAround': true,
    'disableScrolling': true,
    'fitImagesInViewport': true
});