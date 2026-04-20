document.getElementById('contactForm').addEventListener('submit', function (event) {
    event.preventDefault(); // Stop page reload

    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const message = document.getElementById('userMessage').value;

    console.log("Form Submitted:", { name, email, message });


    const feedback = document.getElementById('formFeedback');
    feedback.classList.remove('d-none');

    this.reset();

    setTimeout(() => {
        feedback.classList.add('d-none');
    }, 5000);
});
document.getElementById('sendMessageBtn').addEventListener('click', function(event) {
    event.preventDefault();

    Swal.fire({
        title: 'Message Sent!',
        text: 'Thank you, Krisno will get back to you soon.',
        icon: 'success',
        confirmButtonColor: '#0d6efd', // Match your Bootstrap Primary color
        confirmButtonText: 'Great!'
    });
});
document.getElementById('sendMessageBtn').addEventListener('click', function() {
    alert("Message Sent Successfully!");
    // This line handles the "Link" part
    window.location.href = "index.html"; 
});