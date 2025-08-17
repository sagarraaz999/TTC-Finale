function updateClock() {
      const now = new Date();
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const date = now.toLocaleDateString(undefined, options);
      const time = now.toLocaleTimeString();
      document.getElementById('clock').innerHTML = `${date} - ${time}`;
    }

    setInterval(updateClock, 1000); // Update every second
    updateClock();
    ////////////////////////////////////////////
function submitForm(event) {
    event.preventDefault(); // Prevent form submission

    const email = document.getElementById("inputEmail").value.trim();
    const phone = document.getElementById("inputMobile").value.trim();

    // Email validation: must be gmail or yahoo
    const emailPattern = /^[\w.-]+@(gmail\.com|yahoo\.com)$/i;

    // Phone validation: exactly 11 digits, numbers only
    const phonePattern = /^\d{11}$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid Gmail or Yahoo email address.");
      return;
    }

    if (!phonePattern.test(phone)) {
      alert("Phone number must be numeric and exactly 11 digits.");
      return;
    }

    // If all validations pass
    alert("Form submitted successfully!");
    // You can uncomment below line to allow actual submission
    // event.target.submit();
}