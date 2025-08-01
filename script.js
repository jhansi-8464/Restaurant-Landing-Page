document.addEventListener('DOMContentLoaded', () => {
    const reservationForm = document.querySelector('.reservation-form');
    const messageDiv = document.getElementById('reservation-message');
  
    if (reservationForm) {
      reservationForm.addEventListener('submit', function (e) {
        e.preventDefault(); // Prevent actual form submission
  
        // Show success message
        messageDiv.textContent = '🎉 Reservation Successful! We look forward to serving you.';
        messageDiv.style.color = 'green';
        messageDiv.style.fontWeight = 'bold';
        messageDiv.style.marginTop = '1em';
  
        // Optional: Clear the form
        reservationForm.reset();
  
        // Optional: Hide message after a few seconds
        setTimeout(() => {
          messageDiv.textContent = '';
        }, 5000); // 5 seconds
      });
    }
  });