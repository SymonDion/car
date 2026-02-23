// Show / hide edit section
function toggleEdit() {
    const edit = document.getElementById("editSection");
    edit.style.display = edit.style.display === "block" ? "none" : "block";
}
// Save profile info
function saveProfile() {
    const name = document.getElementById("nameInput").value;
    const bio = document.getElementById("bioInput").value;
    if (name.trim() !== "") {
        document.getElementById("username").innerText = name;
        localStorage.setItem("username", name);
    }
    if (bio.trim() !== "") {
        document.getElementById("bio").innerText = bio;
        localStorage.setItem("bio", bio);
    }
    toggleEdit();
}
// Load saved profile data
window.onload = () => {
    const savedName = localStorage.getItem("username");
    const savedBio = localStorage.getItem("bio");
    const savedUploads = JSON.parse(localStorage.getItem("uploads")) || [];
    if (savedName) document.getElementById("username").innerText = savedName;
    if (savedBio) document.getElementById("bio").innerText = savedBio;
    // Load user car uploads
    const gallery = document.getElementById("userUploads");
    savedUploads.forEach(item => {
        const container = document.createElement("div");
        if (item.type === "image") {
            const img = document.createElement("img");
            img.src = item.data;
            container.appendChild(img);
        } else {
            const video = document.createElement("video");
            video.src = item.data;
            video.controls = true;
            container.appendChild(video);
        }
        gallery.appendChild(container);
    });
};