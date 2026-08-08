// =====================================
// WEDDING INVITATION
// VINDY & RIZKY
// =====================================


// ================================
// HIDE LOADING
// ================================

window.addEventListener("load", function () {

    const loading = document.getElementById("loading");

    if (loading) {
        loading.style.display = "none";
    }

});



// ================================
// MUSIC BUTTON
// ================================

const weddingMusic = document.getElementById("music");

const musicButton = document.getElementById("musicButton");


let musicStatus = false;


if (musicButton && weddingMusic) {

    musicButton.addEventListener("click", function () {


        if (musicStatus === false) {


            weddingMusic.play();

            musicButton.innerHTML = "⏸";

            musicStatus = true;
            musicButton.classList.add("playing");


        } else {


            weddingMusic.pause();

            musicButton.innerHTML = "🎵";

            musicStatus = false;
            musicButton.classList.remove("playing");


        }


    });

}




// ================================
// COUNTDOWN
// ================================


const targetDate = new Date(
    "November 7, 2026 10:00:00"
).getTime();



function countdownWedding() {


    const now = new Date().getTime();


    const distance = targetDate - now;



    if (distance < 0) return;



    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );


    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );


    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );


    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );



    if(document.getElementById("days")) {

        document.getElementById("days").innerHTML = days;

        document.getElementById("hours").innerHTML = hours;

        document.getElementById("minutes").innerHTML = minutes;

        document.getElementById("seconds").innerHTML = seconds;

    }

}



setInterval(countdownWedding, 1000);

countdownWedding();




// ================================
// COPY REKENING
// ================================


const copyButton = document.querySelector(".copy-rekening");


if(copyButton){


    copyButton.addEventListener("click", function(){


        navigator.clipboard.writeText(
            "2711667603"
        );


        copyButton.innerHTML =
        "Berhasil Disalin";


        setTimeout(function(){

            copyButton.innerHTML =
            "Salin Nomor Rekening";

        },3000);


    });


}

// ================================
// OPEN INVITATION
// ================================

const openInvitation =
document.getElementById("openInvitation");


const opening =
document.querySelector(".opening");



if(openInvitation && opening){


    openInvitation.addEventListener("click", function(){


        opening.classList.add("hide");
        document.body.classList.add("invitation-open");


        if(weddingMusic){

            weddingMusic.play();

            musicStatus = true;

        }


    });


}
// ================================
// LIGHTBOX GALLERY
// ================================

document.addEventListener("DOMContentLoaded", function () {

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxClose = document.getElementById("lightboxClose");

    if (!lightbox || !lightboxImg) {
        console.log("Lightbox HTML belum ditemukan");
        return;
    }

    const galleryImages = document.querySelectorAll(".gallery img");

    galleryImages.forEach(function (img) {

        img.style.cursor = "pointer";

        img.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();

            lightboxImg.src = img.src;
            lightbox.classList.add("active");

        });

    });

    if (lightboxClose) {

        lightboxClose.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();

            lightbox.classList.remove("active");

        });

    }

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            lightbox.classList.remove("active");

        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            lightbox.classList.remove("active");

        }

    });

});

// ================================
// CLOSE LIGHTBOX WITH ESC
// ================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && lightbox) {

        lightbox.classList.remove("active");

    }

});

// ================================
// SHARE INVITATION
// ================================

const shareButton = document.getElementById("shareButton");

if (shareButton) {

    shareButton.addEventListener("click", async function () {

        const shareData = {
            title: "The Wedding of Vindy & Rizky",
            text: "Dengan penuh kebahagiaan, kami mengundang Anda untuk hadir di pernikahan Vindy & Rizky.",
            url: window.location.href
        };

        if (navigator.share) {

            try {

                await navigator.share(shareData);

            } catch (error) {

                console.log("Share dibatalkan");

            }

        } else {

            const whatsappText =
                "The Wedding of Vindy & Rizky\n\n" +
                "Dengan penuh kebahagiaan, kami mengundang Anda untuk hadir di pernikahan kami.\n\n" +
                window.location.href;

            window.open(
                "https://wa.me/?text=" +
                encodeURIComponent(whatsappText),
                "_blank"
            );

        }

    });

}
// ================================
// FALLING PETALS
// ================================

const petalsContainer =
document.getElementById("petalsContainer");

if (petalsContainer) {

    function createPetal(){

        const petal =
        document.createElement("span");

        petal.classList.add("petal");

        petal.style.left =
        Math.random() * 100 + "%";

        petal.style.animationDuration =
        (5 + Math.random() * 5) + "s";

        petal.style.animationDelay =
        Math.random() * 2 + "s";

        const size =
        8 + Math.random() * 8;

        petal.style.width =
        size + "px";

        petal.style.height =
        size * 1.4 + "px";

        petalsContainer.appendChild(petal);

        setTimeout(function(){

            petal.remove();

        },10000);

    }


    setInterval(createPetal, 700);

}
// ================================
// GUEST NAME
// ================================

const guest = document.getElementById("guest");

if (guest) {

    const params = new URLSearchParams(window.location.search);

    const guestName = params.get("to");

    if (guestName) {
        guest.textContent = guestName;
    }

}
// ========================================
// RSVP + WISHES
// ========================================

const scriptURL = "https://script.google.com/macros/s/AKfycbzKTyng16DDNDpcYt1l2rqlPSO5p5VGHPgjdRh207tTdytAv7ObZWfa_NItScjCZjupVw/exec";

const rsvpForm = document.getElementById("rsvpForm");
const wishesList = document.getElementById("wishesList");


// ========================================
// KIRIM RSVP
// ========================================

if (rsvpForm) {

    rsvpForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const attendance =
            document.getElementById("attendance").value;

        const message =
            document.getElementById("message").value.trim();


        if (!name) {
            alert("Silakan masukkan nama Anda.");
            return;
        }


        if (!attendance) {
            alert("Silakan pilih kehadiran Anda.");
            return;
        }


        if (!message) {
            alert("Silakan tuliskan ucapan dan doa.");
            return;
        }


        const button =
            rsvpForm.querySelector("button[type='submit']");

        if (button) {
            button.disabled = true;
            button.textContent = "Mengirim...";
        }


        const data = {
            name: name,
            attendance: attendance,
            message: message
        };


        try {

            await fetch(scriptURL, {

                method: "POST",

                mode: "no-cors",

                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },

                body: JSON.stringify(data)

            });


            alert("Terima kasih atas ucapan dan konfirmasi kehadirannya ❤️");


            rsvpForm.reset();


            // Tunggu sebentar lalu tampilkan ucapan terbaru
            setTimeout(loadWishes, 1000);


        } catch (error) {

            console.error("RSVP Error:", error);

            alert(
                "Maaf, ucapan belum berhasil dikirim. Silakan coba lagi."
            );

        }


        if (button) {
            button.disabled = false;
            button.textContent = "Kirim Ucapan";
        }

    });

}


// ========================================
// MENAMPILKAN WISHES
// ========================================

async function loadWishes() {

    if (!wishesList) return;


    try {

        const response =
            await fetch(scriptURL);

        const wishes =
            await response.json();


        wishesList.innerHTML = "";


        if (!Array.isArray(wishes) || wishes.length === 0) {

            wishesList.innerHTML = `
                <p class="no-wishes">
                    Belum ada ucapan.
                </p>
            `;

            return;

        }


        wishes.reverse().forEach(function(wish, index) {

            const item =
                document.createElement("div");

            item.className = "wish-item";
            item.style.animationDelay = (index * 0.08) + "s";


            const name =
                document.createElement("strong");

            name.textContent =
                wish.name || "Tamu Undangan";


            const attendance =
                document.createElement("small");

            attendance.textContent =
                wish.attendance || "";


            const message =
                document.createElement("p");

            message.textContent =
                wish.message || "";


            item.appendChild(name);
            item.appendChild(attendance);
            item.appendChild(message);


            wishesList.appendChild(item);

        });


    } catch (error) {

        console.error("Gagal mengambil Wishes:", error);

    }

}


// ========================================
// LOAD WISHES SAAT HALAMAN DIBUKA
// ========================================

loadWishes();
// ========================================
// RSVP SUMMARY
// ========================================

async function loadRSVPSummary() {

    const totalGuests =
        document.getElementById("totalGuests");

    const attendingGuests =
        document.getElementById("attendingGuests");

    const notAttendingGuests =
        document.getElementById("notAttendingGuests");


    if (
        !totalGuests ||
        !attendingGuests ||
        !notAttendingGuests
    ) {
        return;
    }


    try {

        const response =
            await fetch(scriptURL);

        const wishes =
            await response.json();


        if (!Array.isArray(wishes)) {
            return;
        }


        const total = wishes.length;

        const attending =
            wishes.filter(function(item) {

                return item.attendance === "Hadir";

            }).length;


        const notAttending =
            wishes.filter(function(item) {

                return item.attendance === "Tidak Hadir";

            }).length;


        totalGuests.textContent = total;
        attendingGuests.textContent = attending;
        notAttendingGuests.textContent = notAttending;


    } catch (error) {

        console.error(
            "Gagal mengambil data RSVP:",
            error
        );

    }

}


loadRSVPSummary();
// ========================================
// SMOOTH SCROLL NAVIGATION
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId =
            this.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target =
            document.querySelector(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});