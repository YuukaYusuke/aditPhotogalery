document.getElementById("contact-form").addEventListener("submit", function (event) {
    event.preventDefault(); // Stop form submission
  
    const formData = new FormData(this);
  
    fetch("./backend/contact.php", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.text())
      .then((data) => {
        if (data.includes("Message sent successfully")) {
          alert("✅ Your message has been sent successfully!");
          document.getElementById("contact-form").reset(); // Reset form
        } else {
          alert("❌ Failed to send your message. Please try again.");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("❌ An error occurred. Please try again later.");
      });
  });
  