// Preloaded supercar images & videos
const supercars = [
    {
        name: "Lamborghini Aventador",
        type: "image",
        src: "img/FB_IMG_1752908629853.jpg"
    },
    {
        name: "Ferrari LaFerrari",
        type: "image",
        src: "img/FB_IMG_1752853134041.jpg"
    },
    {
        name: "Bugatti Chiron",
        type: "image",
        src: "img/FB_IMG_1752925256418.jpg"
    },
    {
        name: "McLaren P1",
        type: "image",
        src: "img/FB_IMG_1753180953241.jpg"
    },
    {
        name: "Porsche 918 Spyder",
        type: "image",
        src: "img/FB_IMG_1752924727656.jpg"
    },
    {
        name: "Lamborghini Huracán",
        type: "video",
        src: "https://cdn.pixabay.com/video/2023/01/26/148924-794557260_large.mp4"
    },
    {
        name: "Koenigsegg Jesko",
        type: "image",
        src: "img/FB_IMG_1753120905442.jpg"
    },
    {
        name: "Ferrari F8 Tributo",
        type: "image",
        src: "img/FB_IMG_1753125573329.jpg"
    }
];
window.onload = () => {
    const gallery = document.getElementById("exploreGallery");
    supercars.forEach(car => {
        const card = document.createElement("div");
        card.classList.add("card");
        let media;
        if (car.type === "image") {
            media = document.createElement("img");
            media.src = car.src;
        } else {
            media = document.createElement("video");
            media.src = car.src;
            media.controls = true;
        }
        const info = document.createElement("div");
        info.classList.add("card-info");
        const title = document.createElement("h3");
        title.innerText = car.name;
        info.appendChild(title);
        card.appendChild(media);
        card.appendChild(info);
        gallery.appendChild(card);
    });
};