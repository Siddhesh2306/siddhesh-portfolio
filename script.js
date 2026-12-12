
// WhatsApp Contact Form Integration

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get Form Values
    const name = document.getElementById("contactName").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    // Your WhatsApp Number
    const whatsappNumber = "918369376156";

    // WhatsApp Message
    const whatsappMessage =
        `Hello Siddhesh!\n\n` +
        `Name: ${name}\n` +
        `Phone Number: ${phone}\n\n` +
        `Message:\n${message}`;

    // WhatsApp URL
    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(whatsappMessage);

    // Open WhatsApp
    window.open(whatsappURL, "_blank");

});
