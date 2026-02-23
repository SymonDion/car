function showSignup() {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("signupBox").classList.remove("hidden");
}
function showLogin() {
    document.getElementById("signupBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}
function signup() {
    const user = document.getElementById("signupUser").value;
    const pass = document.getElementById("signupPass").value;
    if (user.trim() === "" || pass.trim() === "") {
        alert("Please fill in all fields!");
        return;
    }
    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);
    alert("Signup successful! You can now login.");
    showLogin();
}
function login() {
    const user = document.getElementById("loginUser").value;
    const pass = document.getElementById("loginPass").value;
    const storedUser = localStorage.getItem("user");
    const storedPass = localStorage.getItem("pass");
    if (user === storedUser && pass === storedPass) {
        alert("Login successful!");
        // redirect to homepage or profile
        window.location.href = "profile.html";
    } else {
        alert("Incorrect username or password!");
    }
}
