// Get the modal
var modal = document.getElementById('modal');

// Get the buttons
var riButton = document.getElementById('riButton');
var ppamButton = document.getElementById('ppamButton');

// Function to show the modal and then redirect
function showModalAndRedirect(event, url) {
	event.preventDefault(); // Stop the default link action
	modal.classList.add('show'); // Show the modal

	// After 2 seconds, hide the modal and redirect
	setTimeout(function () {
		modal.classList.remove('show'); // Hide the modal
		window.location.href = url; // Redirect to the URL
	}, 1000); // Show the modal for 1 second
}

// Attach event listeners to the buttons
riButton.addEventListener('click', function (event) {
	showModalAndRedirect(event, './rumahidaman');
});
ppamButton.addEventListener('click', function (event) {
	showModalAndRedirect(event, './ppam');
});
