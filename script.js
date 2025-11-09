document.addEventListener("DOMContentLoaded", () => {
  const bookForm = document.getElementById("bookForm");
  if (bookForm) {
    bookForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Your booking request has been received! We'll email you shortly.");
      bookForm.reset();
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for contacting us! We'll respond shortly.");
      contactForm.reset();
    });
  }
});
