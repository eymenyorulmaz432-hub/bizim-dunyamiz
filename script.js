/* SAYFALAR */

const welcomePage = document.getElementById("welcomePage");
const menuPage = document.getElementById("menuPage");
const memoriesPage = document.getElementById("memoriesPage");
const lettersPage = document.getElementById("lettersPage");
const songsPage = document.getElementById("songsPage");
const birthdayPage = document.getElementById("birthdayPage");

function showPage(page) {
    document.querySelectorAll(".page").forEach(item => {
        item.classList.add("hidden");
    });

    page.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}


/* GİRİŞ VE MENÜ */

document.getElementById("enterButton").addEventListener("click", () => {
    showPage(menuPage);
});

document.querySelectorAll(".menu-card").forEach(card => {
    card.addEventListener("click", () => {
        const target = card.dataset.page;

        if (target === "memories") {
            showPage(memoriesPage);
        } else if (target === "letters") {
            showPage(lettersPage);
        } else if (target === "songs") {
            showPage(songsPage);
        } else if (target === "birthday") {
            showPage(birthdayPage);
        }
    });
});


/* GERİ DÖNÜŞ BUTONLARI */

document.getElementById("memoriesBack").addEventListener("click", () => {
    showPage(menuPage);
});

document.getElementById("lettersBack").addEventListener("click", () => {
    showPage(menuPage);
});

document.getElementById("songsBack").addEventListener("click", () => {
    showPage(menuPage);
});

document.getElementById("birthdayBack").addEventListener("click", () => {
    showPage(menuPage);
});


/* FOTOĞRAFLAR */

const gallery = document.getElementById("gallery");

const photos = [];

for (let i = 3; i <= 42; i++) {
    photos.push(`fotoğraflar/${i}.jpg`);
}

let currentPhotoIndex = 0;

photos.forEach((photo, index) => {
    const item = document.createElement("div");
    item.className = "gallery-item";

    const img = document.createElement("img");
    img.src = photo;
    img.alt = `Anımız ${index + 1}`;
    img.loading = "lazy";

    img.addEventListener("error", () => {
        item.remove();
    });

    item.addEventListener("click", () => {
        openLightbox(index);
    });

    item.appendChild(img);
    gallery.appendChild(item);
});


/* FOTOĞRAF BÜYÜTME */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const photoCounter = document.getElementById("photoCounter");

function openLightbox(index) {
    currentPhotoIndex = index;
    updateLightbox();
    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function updateLightbox() {
    lightboxImage.src = photos[currentPhotoIndex];
    photoCounter.textContent =
        `${currentPhotoIndex + 1} / ${photos.length}`;
}

function closeLightbox() {
    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
}

function nextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
    updateLightbox();
}

function prevPhoto() {
    currentPhotoIndex =
        (currentPhotoIndex - 1 + photos.length) % photos.length;
    updateLightbox();
}

document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
document.getElementById("nextPhoto").addEventListener("click", nextPhoto);
document.getElementById("prevPhoto").addEventListener("click", prevPhoto);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", event => {
    if (lightbox.classList.contains("hidden")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") nextPhoto();
    if (event.key === "ArrowLeft") prevPhoto();
});


/* VİDEOLAR */

const videosGrid = document.getElementById("videosGrid");

for (let i = 1; i <= 16; i++) {
    const card = document.createElement("div");
    card.className = "video-card";

    const video = document.createElement("video");
    video.src = `videolar/${i}.mp4`;
    video.controls = true;
    video.preload = "metadata";

    video.addEventListener("error", () => {
        card.remove();
    });

    card.appendChild(video);
    videosGrid.appendChild(card);
}


/* MEKTUPLAR */

const letters = [
    { title: "", content: "" },
    { title: "", content: "" },
    { title: "", content: "" },
    { title: "", content: "" }
];

const lettersGrid = document.getElementById("lettersGrid");
const letterModal = document.getElementById("letterModal");
const letterTitle = document.getElementById("letterTitle");
const letterContent = document.getElementById("letterContent");

letters.forEach((letter, index) => {
    const envelope = document.createElement("div");
    envelope.className = "envelope";

    envelope.innerHTML = `
        <div class="envelope-back"></div>
        <div class="envelope-paper"></div>
        <div class="envelope-front"></div>
        <div class="envelope-flap"></div>
        <div class="envelope-seal">♥</div>
    `;

    envelope.addEventListener("click", () => {
        if (envelope.classList.contains("opening")) return;

        envelope.classList.add("opening");

        setTimeout(() => {
            letterTitle.textContent = letter.title;
            letterContent.textContent = letter.content;
            letterModal.classList.remove("hidden");
            document.body.style.overflow = "hidden";
        }, 1100);
    });

    lettersGrid.appendChild(envelope);
});


/* MEKTUP KAPATMA */

function closeLetterModal() {
    letterModal.classList.add("hidden");
    document.body.style.overflow = "";

    document.querySelectorAll(".envelope").forEach(envelope => {
        envelope.classList.remove("opening");
    });
}

document.getElementById("closeLetter").addEventListener("click", closeLetterModal);

letterModal.addEventListener("click", event => {
    if (event.target === letterModal) {
        closeLetterModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !letterModal.classList.contains("hidden")) {
        closeLetterModal();
    }
});


/* =====================================================
   DOĞUM GÜNÜ - 17 YAŞININ BAŞLANGICI
===================================================== */


/* ARKA PLAN YILDIZLARI */

const birthdayStars = document.getElementById("birthdayStars");

for (let i = 0; i < 65; i++) {
    const star = document.createElement("span");

    star.className = "birthday-star-particle";

    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;

    star.style.setProperty(
        "--duration",
        `${2 + Math.random() * 5}s`
    );

    star.style.setProperty(
        "--delay",
        `${Math.random() * 5}s`
    );

    birthdayStars.appendChild(star);
}


/* SİNEMATİK AÇILIŞ */

const birthdayIntro = document.getElementById("birthdayIntro");
const birthdayExperience = document.getElementById("birthdayExperience");
const beginBirthday = document.getElementById("beginBirthday");

beginBirthday.addEventListener("click", () => {
    birthdayIntro.classList.add("hidden");
    birthdayExperience.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    startBirthdayLetter();
});


/* DOĞUM GÜNÜ MEKTUBU - YAZI ANİMASYONU */

/*
    Mektubun yazısını değiştirmek istersen
    aşağıdaki birthdayLetterText metnini düzenle.
*/

const birthdayLetterText =
`Bugün senin günün...

17 yaşına adım attığın bu özel günde,
dilerim hayat sana kalbin kadar güzel
sürprizler ve unutulmaz anılar getirir.

Yeni yaşında bol bol gülmeni,
hayallerinin peşinden gitmeni ve
her zaman kendin olmaktan mutluluk duymanı
istiyorum.

Bu yeni bölümün sana çok güzel şeyler
getirmesi dileğiyle...

İyi ki doğdun. ♥`;

const birthdayTypewriter = document.getElementById("birthdayTypewriter");
const replayLetter = document.getElementById("replayLetter");

let typewriterTimer = null;
let typewriterIndex = 0;

function startBirthdayLetter() {
    clearInterval(typewriterTimer);

    typewriterIndex = 0;
    birthdayTypewriter.textContent = "";

    typewriterTimer = setInterval(() => {
        birthdayTypewriter.textContent +=
            birthdayLetterText.charAt(typewriterIndex);

        typewriterIndex++;

        if (typewriterIndex >= birthdayLetterText.length) {
            clearInterval(typewriterTimer);
        }
    }, 35);
}

replayLetter.addEventListener("click", () => {
    startBirthdayLetter();
});


/* DİLEK SAHNESİ */

const makeWishButton = document.getElementById("makeWishButton");
const wishMessage = document.getElementById("wishMessage");

makeWishButton.addEventListener("click", () => {
    makeWishButton.classList.add("hidden");
    wishMessage.classList.remove("hidden");

    createWishSparks();
});


/* ALTIN PARÇACIK ANİMASYONU */

function createWishSparks() {
    const symbols = ["✦", "✧", "·", "✧", "★"];

    for (let i = 0; i < 38; i++) {
        const spark = document.createElement("span");

        spark.className = "wish-spark";
        spark.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        const startX = window.innerWidth / 2;
        const startY = window.innerHeight / 2;

        spark.style.left = `${startX}px`;
        spark.style.top = `${startY}px`;

        const x = (Math.random() - 0.5) * 550;
        const y = (Math.random() - 0.5) * 500;

        spark.style.setProperty("--x", `${x}px`);
        spark.style.setProperty("--y", `${y}px`);

        spark.style.fontSize = `${12 + Math.random() * 17}px`;

        document.body.appendChild(spark);

        setTimeout(() => {
            spark.remove();
        }, 1900);
    }
}