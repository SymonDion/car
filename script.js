function uploadCar() {
    const fileInput = document.getElementById("fileInput");
    const gallery = document.querySelector(".gallery-container");
    if (fileInput.files.length === 0) {
        alert("Please select a file");
        return;
    }
    const file = fileInput.files[0];
    const reader = new FileReader();
    reader.onload = function (event) {
        const fileURL = event.target.result;
        const container = document.createElement("div");
        let fileType;
        if (file.type.startsWith("image/")) {
            fileType = "image";
            const img = document.createElement("img");
            img.src = fileURL;
            container.appendChild(img);
        } else {
            fileType = "video";
            const video = document.createElement("video");
            video.src = fileURL;
            video.controls = true;
            container.appendChild(video);
        }
        gallery.appendChild(container);
        // SAVE to localStorage
        const existingData = JSON.parse(localStorage.getItem("uploads")) || [];
        existingData.push({ type: fileType, data: fileURL });
        localStorage.setItem("uploads", JSON.stringify(existingData));
    };
    reader.readAsDataURL(file);
    fileInput.value = "";
}
