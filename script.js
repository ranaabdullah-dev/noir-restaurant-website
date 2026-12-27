

const bookingForm = document.getElementById("bookingForm");

const bookingDate = document.getElementById("bookingDate");

bookingDate.min = new Date().toISOString().split("T")[0];

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const email = document.getElementById("customerEmail").value;
    const date = bookingDate.value;
    const time = document.getElementById("bookingTime").value;
    const guests = document.getElementById("guestCount").value;

    const phoneNumber = "923266499000";

    const message = `Hello NOIR! I would like to reserve a table.

Name: ${name}
Email: ${email}
Date: ${date}
Time: ${time}
Guests: ${guests}`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

    document.getElementById("bookingMessage").textContent =
        "Your booking details are ready to send on WhatsApp!";
});
