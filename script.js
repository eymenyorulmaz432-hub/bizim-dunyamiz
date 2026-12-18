
/* SAYFALAR VE MENÜ */

const pageIds = [
    "welcomePage",
    "menuPage",
    "memoriesPage",
    "lettersPage",
    "songsPage",
    "birthdayPage",
    "calendarPage"
];

const pages = Object.fromEntries(
    pageIds.map(id => [id, document.getElementById(id)])
);

function showPage(page) {
    document.querySelectorAll(".page").forEach(item => {
        item.classList.add("hidden");
    });

    page.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("enterButton").addEventListener("click", () => {
    showPage(pages.menuPage);
});

document.querySelectorAll(".menu-card").forEach(card => {
    card.addEventListener("click", () => {
        const target = card.dataset.page;

        if (pages[target + "Page"]) {
            showPage(pages[target + "Page"]);
        }
    });
});

["memories", "letters", "songs", "birthday", "calendar"].forEach(name => {
    const button = document.getElementById(name + "Back");

    if (button) {
        button.addEventListener("click", () => {
            showPage(pages.menuPage);
        });
    }
});


/* CLOUDINARY */

const cloudName = "he77uvrb";

function cloudinaryImage(number) {
    return `https://res.cloudinary.com/${cloudName}/image/upload/${number}.jpg`;
}

function cloudinaryVideo(number) {
    return `https://res.cloudinary.com/${cloudName}/video/upload/v${number}.mp4`;
}


/* FOTOĞRAFLAR */

const gallery = document.getElementById("gallery");
const photos = [];

for (let i = 3; i <= 42; i++) {
    photos.push(cloudinaryImage(i));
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
    currentPhotoIndex =
        (currentPhotoIndex + 1) % photos.length;

    updateLightbox();
}

function prevPhoto() {
    currentPhotoIndex =
        (currentPhotoIndex - 1 + photos.length) % photos.length;

    updateLightbox();
}

document.getElementById("closeLightbox")
    .addEventListener("click", closeLightbox);

document.getElementById("nextPhoto")
    .addEventListener("click", nextPhoto);

document.getElementById("prevPhoto")
    .addEventListener("click", prevPhoto);

lightbox.addEventListener("click", e => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", e => {
    if (!lightbox.classList.contains("hidden")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") nextPhoto();
        if (e.key === "ArrowLeft") prevPhoto();
    }
});


/* VİDEOLAR */

const videosGrid = document.getElementById("videosGrid");

for (let i = 1; i <= 16; i++) {
    const card = document.createElement("div");
    card.className = "video-card";

    const video = document.createElement("video");
    video.src = cloudinaryVideo(i);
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

letters.forEach(letter => {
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

function closeLetterModal() {
    letterModal.classList.add("hidden");
    document.body.style.overflow = "";

    document.querySelectorAll(".envelope").forEach(envelope => {
        envelope.classList.remove("opening");
    });
}

document.getElementById("closeLetter")
    .addEventListener("click", closeLetterModal);

letterModal.addEventListener("click", e => {
    if (e.target === letterModal) {
        closeLetterModal();
    }
});

document.addEventListener("keydown", e => {
    if (
        e.key === "Escape" &&
        !letterModal.classList.contains("hidden")
    ) {
        closeLetterModal();
    }
});


/* BİZİM TAKVİMİMİZ */

const specialEvents = [
    { name: "Yılbaşı", month: 1, day: 1, type: "annual" },
    { name: "Ecrin'in doğum günü", month: 1, day: 4, type: "annual" },
    { name: "23 Nisan", month: 4, day: 23, type: "annual" },
    { name: "İşçi Bayramı", month: 5, day: 1, type: "annual" },
    { name: "19 Mayıs", month: 5, day: 19, type: "annual" },
    {
        name: "İlk tanıştığımız gün",
        month: 7,
        day: 16,
        year: 2025,
        type: "milestone"
    },
    { name: "Eymen'in doğum günü", month: 8, day: 4, type: "annual" },
    {
        name: "Sevgili olduğumuz gün",
        month: 9,
        day: 8,
        year: 2025,
        type: "milestone"
    },
    { name: "10 Kasım", month: 11, day: 10, type: "annual" }
];

const monthNames = [
    "Ocak", "Şubat", "Mart", "Nisan",
    "Mayıs", "Haziran", "Temmuz", "Ağustos",
    "Eylül", "Ekim", "Kasım", "Aralık"
];

const calendarDays = document.getElementById("calendarDays");
const calendarMonthTitle = document.getElementById("calendarMonthTitle");
const calendarEvents = document.getElementById("calendarEvents");

let shownMonth = new Date();
shownMonth = new Date(
    shownMonth.getFullYear(),
    shownMonth.getMonth(),
    1
);

const pad2 = n => String(n).padStart(2, "0");

function eventOccursInMonth(ev, year, month) {
    if (ev.month !== month + 1) return false;

    return ev.type === "annual" || ev.year <= year;
}

function renderCalendar() {
    const year = shownMonth.getFullYear();
    const month = shownMonth.getMonth();

    calendarMonthTitle.textContent =
        `${monthNames[month]} ${year}`;

    calendarDays.innerHTML = "";

    const firstDay =
        (new Date(year, month, 1).getDay() + 6) % 7;

    const daysInMonth =
        new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        const blank = document.createElement("span");
        blank.className = "calendar-day empty";

        calendarDays.appendChild(blank);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const cell = document.createElement("span");

        cell.className = "calendar-day";
        cell.textContent = day;

        const event = specialEvents.find(ev =>
            ev.month === month + 1 &&
            ev.day === day &&
            (ev.type === "annual" || ev.year <= year)
        );

        if (event) {
            cell.classList.add("has-event");
            cell.title = event.name;
        }

        const today = new Date();

        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            cell.classList.add("today");
        }

        calendarDays.appendChild(cell);
    }

    calendarEvents.innerHTML = "";

    const eventsThisMonth = specialEvents
        .filter(ev => eventOccursInMonth(ev, year, month))
        .sort((a, b) => a.day - b.day);

    if (!eventsThisMonth.length) {
        calendarEvents.innerHTML =
            '<p class="no-events">Bu ay için özel gün eklenmemiş.</p>';
    }

    eventsThisMonth.forEach(ev => {
        const row = document.createElement("article");
        row.className = "calendar-event";

        const date = document.createElement("span");
        date.className = "event-date";
        date.textContent =
            `${pad2(ev.day)} ${monthNames[month]}`;

        const name = document.createElement("strong");
        name.textContent = ev.name;

        const kind = document.createElement("small");

        if (ev.type === "milestone") {
            const years = year - ev.year;

            kind.textContent = years > 0
                ? `${years}. yıl dönümü`
                : "Hikâyemizin başlangıcı";
        } else {
            kind.textContent = "Her yıl";
        }

        row.append(date, name, kind);
        calendarEvents.appendChild(row);
    });
}

document.getElementById("prevMonth")
    .addEventListener("click", () => {
        shownMonth.setMonth(shownMonth.getMonth() - 1);
        renderCalendar();
    });

document.getElementById("nextMonth")
    .addEventListener("click", () => {
        shownMonth.setMonth(shownMonth.getMonth() + 1);
        renderCalendar();
    });


/* SIRADAKİ ÖZEL GÜN */

function nextOccurrence(ev, now) {
    let year = now.getFullYear();

    if (ev.type === "milestone" && year < ev.year) {
        year = ev.year;
    }

    let candidate = new Date(
        year,
        ev.month - 1,
        ev.day
    );

    if (
        candidate <
        new Date(now.getFullYear(), now.getMonth(), now.getDate())
    ) {
        candidate = new Date(
            year + 1,
            ev.month - 1,
            ev.day
        );
    }

    return candidate;
}

function updateCountdown() {
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    const upcoming = specialEvents
        .map(ev => ({
            ev,
            date: nextOccurrence(ev, now)
        }))
        .filter(x => x.date >= now)
        .sort((a, b) => a.date - b.date)[0];

    if (!upcoming) return;

    document.getElementById("nextEventName").textContent =
        upcoming.ev.name;

    document.getElementById("nextEventDate").textContent =
        `${upcoming.date.getDate()} ${monthNames[upcoming.date.getMonth()]} ${upcoming.date.getFullYear()}`;

    document.getElementById("countdownDays").textContent =
        Math.round((upcoming.date - now) / 86400000);
}


/* BİRLİKTE GEÇEN ZAMAN */

function elapsedText(start) {
    const now = new Date();

    let years = now.getFullYear() - start.getFullYear();

    const anniversary = new Date(
        now.getFullYear(),
        start.getMonth(),
        start.getDate()
    );

    if (anniversary > now) {
        years--;
    }

    const lastAnniversary = new Date(
        start.getFullYear() + Math.max(0, years),
        start.getMonth(),
        start.getDate()
    );

    const days = Math.floor(
        (now - lastAnniversary) / 86400000
    );

    return `${Math.max(0, years)} yıl ${Math.max(0, days)} gün`;
}

document.getElementById("metCounter").textContent =
    elapsedText(new Date(2025, 6, 16));

document.getElementById("togetherCounter").textContent =
    elapsedText(new Date(2025, 8, 8));

renderCalendar();
updateCountdown();


/* DOĞUM GÜNÜ - SİNEMATİK 17 */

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

const birthdayIntro = document.getElementById("birthdayIntro");
const birthdayExperience = document.getElementById("birthdayExperience");

document.getElementById("beginBirthday")
    .addEventListener("click", () => {
        birthdayIntro.classList.add("hidden");
        birthdayExperience.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        startBirthdayLetter();
    });


/* DOĞUM GÜNÜ MEKTUBU */

const birthdayLetterText = `Bugün senin günün...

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

const birthdayTypewriter =
    document.getElementById("birthdayTypewriter");

let typewriterTimer = null;
let typewriterIndex = 0;

function startBirthdayLetter() {
    clearInterval(typewriterTimer);

    typewriterIndex = 0;
    birthdayTypewriter.textContent = "";

    typewriterTimer = setInterval(() => {
        birthdayTypewriter.textContent +=
            birthdayLetterText.charAt(typewriterIndex++);

        if (typewriterIndex >= birthdayLetterText.length) {
            clearInterval(typewriterTimer);
        }
    }, 35);
}

document.getElementById("replayLetter")
    .addEventListener("click", startBirthdayLetter);


/* DİLEK TUTMA EFEKTİ */

const makeWishButton =
    document.getElementById("makeWishButton");

const wishMessage =
    document.getElementById("wishMessage");

makeWishButton.addEventListener("click", () => {
    makeWishButton.classList.add("hidden");
    wishMessage.classList.remove("hidden");

    createWishSparks();
});

function createWishSparks() {
    const symbols = ["✦", "✧", "·", "✧", "★"];

    for (let i = 0; i < 38; i++) {
        const spark = document.createElement("span");

        spark.className = "wish-spark";

        spark.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        spark.style.left = `${window.innerWidth / 2}px`;
        spark.style.top = `${window.innerHeight / 2}px`;

        spark.style.setProperty(
            "--x",
            `${(Math.random() - 0.5) * 550}px`
        );

        spark.style.setProperty(
            "--y",
            `${(Math.random() - 0.5) * 500}px`
        );

        spark.style.fontSize =
            `${12 + Math.random() * 17}px`;

        document.body.appendChild(spark);

        setTimeout(() => {
            spark.remove();
        }, 1900);
    }
}
