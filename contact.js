function sendMessage() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const successMsg = document.getElementById("successMsg");
    if (name === "" || email === "" || message === "") {
        successMsg.style.color = "red";
        successMsg.innerText = "Please fill in all fields!";
        return;
    }
    successMsg.style.color = "#00ff88";
    successMsg.innerText = "Message sent successfully! We will reply soon.";
    // Clear fields
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
}