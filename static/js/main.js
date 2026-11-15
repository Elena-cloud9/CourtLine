const swiperEvents  = new Swiper('.events-slider', {
  slidesPerView: 3,
  spaceBetween: 20,

  navigation: {
    nextEl: '.arrow.next',
    prevEl: '.arrow.prev',
  },

  breakpoints: {
    320: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 }
  }
});
//карусель фото

const swiperPhoto = new Swiper('.gallery-slider', {
    loop: true,
    centeredSlides: true,
    slidesPerView: 3,
    spaceBetween: 30,

    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    breakpoints: {
        320: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        }
    }
});


//карусель отзывов//

document.addEventListener("DOMContentLoaded", () => {

    const track = document.getElementById('track');
    if (!track) return;

    let position = 0;
    const speed = 0.5;

    function autoScroll(){
        position -= speed;

        if (Math.abs(position) >= track.scrollWidth / 2) {
            position = 0;
        }

        track.style.transform = `translateX(${position}px)`;
        requestAnimationFrame(autoScroll);
    }

    autoScroll();
});

document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // Универсальная функция открытия модалок
    // =========================================

    function initModal(buttonId, modalId, closeSelector) {

        const button = document.getElementById(buttonId);
        const modal = document.getElementById(modalId);

        if (!button || !modal) return;

        const closeBtn = modal.querySelector(closeSelector);

        button.addEventListener("click", () => {
            modal.style.display = "flex";
        });

        if (closeBtn) {
            closeBtn.addEventListener("click", () => {
                modal.style.display = "none";
            });
        }

        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });
    }

    // =========================================
    // Подробнее о тренерах
    // =========================================

    const modal = document.getElementById("modal");
    const title = document.getElementById("modalTitle");
    const text = document.getElementById("modalText");

    if (modal && title && text) {

        document.querySelectorAll(".open-modal").forEach(btn => {

            btn.addEventListener("click", () => {

                title.textContent = btn.dataset.title;
                text.innerHTML = btn.dataset.text;

                modal.style.display = "flex";
            });

        });

        const close = modal.querySelector(".close");

        if (close) {
            close.addEventListener("click", () => {
                modal.style.display = "none";
            });
        }

        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });
    }

    // =========================================
    // Подробнее о групповых тренировках
    // =========================================

    const modaldetails = document.getElementById("modaldetails");
    const titledetails = document.getElementById("modalTitledetails");
    const textdetails = document.getElementById("modalTextdetails");

    if (modaldetails && titledetails && textdetails) {

        document.querySelectorAll(".price-format-btn-secondary").forEach(btn => {

            btn.addEventListener("click", () => {

                titledetails.textContent =
                    btn.dataset.titledetails;

                textdetails.innerHTML =
                    btn.dataset.textdetails;

                modaldetails.style.display = "flex";
            });

        });

        const close = modaldetails.querySelector(".close");

        if (close) {
            close.addEventListener("click", () => {
                modaldetails.style.display = "none";
            });
        }

        modaldetails.addEventListener("click", (e) => {
            if (e.target === modaldetails) {
                modaldetails.style.display = "none";
            }
        });
    }

    // =========================================
    // Подробнее о турнирах
    // =========================================
    const modaltournaments = document.getElementById("modaltournaments");
    const titletour = document.getElementById("modalTitletour");
    const texttour = document.getElementById("modalTexttour");

    if (modaltournaments && titletour &&  texttour) {

        document.querySelectorAll(".tournaments-details-btn").forEach(btn => {

            btn.addEventListener("click", () => {

                titletour.textContent =
                    btn.dataset.titletour;

                texttour.innerHTML =
                    btn.dataset.texttour;

                modaltournaments.style.display = "flex";
            });

        });

        const close = modaltournaments.querySelector(".close");

        if (close) {
            close.addEventListener("click", () => {
                modaltournaments.style.display = "none";
            });
        }

        modaltournaments.addEventListener("click", (e) => {
            if (e.target === modaltournaments) {
                modaltournaments.style.display = "none";
            }
        });
    }

    // =========================================
    // Пробная тренировка
    // =========================================
const formModal = document.getElementById("formModal");
const formModalSource = document.getElementById("formModalSource");
const coachSelect = document.getElementById("coachSelect");
const formClose = document.querySelector(".form-close");

document.querySelectorAll(".open-form").forEach(btn => {
    btn.addEventListener("click", () => {
        formModal.style.display = "flex";
        coachSelect.value = btn.dataset.coach;
        formModalSource.value = `Пробная тренировка - ${btn.dataset.coach}`;
    });
});

if (formClose) {
    formClose.addEventListener("click", () => {
        formModal.style.display = "none";
    });
}

formModal.addEventListener("click", (e) => {
    if (e.target === formModal) {
        formModal.style.display = "none";
    }
});

    // =========================================
    // Сертификаты
    // =========================================

    document.querySelectorAll(".option")
        .forEach(option => {

            option.addEventListener("click", () => {

                const modalId =
                    option.dataset.modal;

                const modal =
                    document.getElementById(modalId);

                if (modal) {
                    modal.style.display = "flex";
                }

            });

        });

    document.querySelectorAll(".modal .close")
        .forEach(close => {

            close.addEventListener("click", () => {

                const modal =
                    close.closest(".modal");

                if (modal) {
                    modal.style.display = "none";
                }

            });

        });

    // =========================================
    // Hero-кнопки
    // =========================================

const heroModal = document.getElementById("modalhero");
const modalSource = document.getElementById("modalSource");

const sources = [
    {
        selector: "#openHeroModal",
        source: "Пробная тренировка"
    },
    {
        selector: ".individual-left-btn",
        source: "Индивидуальные тренировки"
    },
    {
        selector: ".main-group-btn",
        source: "Групповые тренировки"
    },
    {
        selector: ".month-btn",
        source: "Абонементы"
    },
    {
        selector: ".main-padel-btn",
        source: "Падел"
    }
];
sources.forEach(item => {

    document.querySelectorAll(item.selector).forEach(btn => {

        btn.addEventListener("click", () => {

            if (modalSource) {
                modalSource.value = item.source;
            }

            if (heroModal) {
                heroModal.style.display = "flex";
            }

        });

    });

});

    // =========================================
    // Простые модалки
    // =========================================

    initModal(
        "openModall",
        "modall",
        ".close"
    );

    initModal(
        "openModalll",
        "modalin",
        ".close"
    );

    initModal(
        "modalco",
        "modalcourt",
        ".close"
    );

    initModal(
        "modalco2",
        "modalcourt",
        ".close"
    );

    initModal(
        "modalform",
        "modalformat",
        ".close"
    );

    initModal(
        "modalform2",
        "modalformat2",
        ".close"
    );

    initModal(
        "modalsubsc",
        "modalsubscription",
        ".close"
    );

    initModal(
        "modalsubsc2",
        "modalsubscription2",
        ".close"
    );

    initModal(
        "modalsubsc3",
        "modalsubscription3",
        ".close"
    );

    initModal(
        "modalto",
        "modaltour",
        ".close"
    );

    initModal(
        "modalTeamm",
        "ModalTeam",
        ".close"
    );

    initModal(
        "modalTeamm2",
        "ModalTeam",
        ".close"
    );

    initModal(
        "ModalCampp",
        "ModalCamp",
        ".close"
    );

     initModal(
        "ModalCampp2",
        "ModalCamp2",
        ".close"
    );

     initModal(
        "ModalCampp3",
        "ModalCamp3",
        ".close"
    );

    initModal(
        "ModalZvenigorodd",
        "ModalZvenigorod",
        ".close"
    );

    initModal(
        "ModalZvenigorodd2",
        "ModalZvenigorod",
        ".close"
    );

    initModal(
        "ModalCampDay11",
        "ModalCampDay1",
        ".close"
    );

    initModal(
        "ModalCampDay22",
        "ModalCampDay2",
        ".close"
    );

    initModal(
        "ModalCampDay33",
        "ModalCampDay3",
        ".close"
    );

     initModal(
        "ModalLivingg",
        "ModalLiving",
        ".close"
    );
    initModal(
        "ModalLivingg2",
        "ModalLiving",
        ".close"
    );
    initModal(
        "ModalLivingg3",
        "ModalLiving",
        ".close"
    );
    initModal(
        "ModalLivingg4",
        "ModalLiving",
        ".close"
    );
    initModal(
        "ModalLivingg5",
        "ModalLiving",
        ".close"
    );

});


//кнопки кортов

function changeCourt(court) {

    const courttitle = document.getElementById("courts-title");
    const courtaddress = document.getElementById("courts-address");
    const courtimg = document.getElementById("court-img");

    if (court === "msc-shosse") {
        courttitle.innerText = 'Московское шоссе,395';
        courtaddress.innerHTML = `
            Московское шоссе,395<br>
            Крытые корты<br>
            Время: 7:00 - 24:00
        `;
        courtimg.src = "/static/photo/msc-shosse.jpg";
    }

    if (court === "novo-sad") {
        courttitle.innerText = 'Ново-Садовая,8A';
        courtaddress.innerHTML = `
            Ново-Садовая,8A<br>
            Открытые корты<br>
            Время: 8:00 - 23:00
        `;
        courtimg.src = "/static/photo/novo-sad.jpg";
    }

    if (court === "stachan") {
        courttitle.innerText = 'Стаханковский пр-д,17';
        courtaddress.innerHTML = `
            Стаханковский пр-д,17<br>
            Крытые корты<br>
            Время: 6:00 - 00:00
        `;
        courtimg.src = "/static/photo/stachan.jpg";
    }

    if (court === "molodogvar") {
        courttitle.innerText = 'Молодогвардейская,218';
        courtaddress.innerHTML = `
            Молодогвардейская,218<br>
            Крытые корты<br>
            Время: 6:00 - 00:00
        `;
        courtimg.src = "/static/photo/molodov.jpg";
    }

    if (court === "karbyshev") {
        courttitle.innerText = 'Карбышева,61';
        courtaddress.innerHTML = `
            Карбышева,61<br>
            Крытые корты<br>
            Время: 6:00 - 00:00
        `;
        courtimg.src = "/static/photo/karvyshev.jpg";
    }

    if (court === "kracnoar") {
        courttitle.innerText = 'Красноармейская,138';
        courtaddress.innerHTML = `
            Красноармейская,138<br>
            Крытые корты<br>
            Время: 6:00 - 00:00
        `;
        courtimg.src = "/static/photo/kracnoar.jpg";
    }

    if (court === "goodOK") {
        courttitle.innerText = 'ГудОК Красноармейская,131';
        courtaddress.innerHTML = `
            ГудОК Красноармейская,131<br>
            Крытые корты<br>
            Время: 6:00 - 00:00
        `;
        courtimg.src = "/static/photo/goodok.jpg";
    }
}


//частые вопросы
const faqItems = document.querySelectorAll('.FAQ-question');

if (faqItems.length > 0) {
    faqItems.forEach(item => {
        item.addEventListener('click', () => {

            faqItems.forEach(el => {
                if (el !== item) el.classList.remove('active');
            });

            item.classList.toggle('active');
        });
    });
}

//фото галерея мероприятия
document.addEventListener("DOMContentLoaded", () => {

    const mainImage = document.getElementById("mainImage");
    const thumbs = document.querySelectorAll(".thumb");

    thumbs.forEach((thumb) => {

        thumb.addEventListener("click", () => {

            mainImage.src = thumb.src;

            thumbs.forEach(item => item.classList.remove("active"));

            thumb.classList.add("active");

        });

    });

});

//отсчет до поездки Звенигород
// отсчет до поездки Звенигород
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

if (daysEl && hoursEl && minutesEl && secondsEl) {

    const targetDate = new Date("May 25, 2027 00:00:00").getTime();

    function updateTimer() {

        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance <= 0) {
            daysEl.textContent = "00";
            hoursEl.textContent = "00";
            minutesEl.textContent = "00";
            secondsEl.textContent = "00";

            clearInterval(timer);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, "0");
        hoursEl.textContent = String(hours).padStart(2, "0");
        minutesEl.textContent = String(minutes).padStart(2, "0");
        secondsEl.textContent = String(seconds).padStart(2, "0");
    }

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
}

//бургер
const burger = document.querySelector(".burger");
const nav = document.querySelector("nav");

if (burger && nav) {

    burger.addEventListener("click", () => {
        burger.classList.toggle("active");
        nav.classList.toggle("active");
    });

    document.querySelectorAll("nav a").forEach(link => {
        link.addEventListener("click", () => {
            burger.classList.remove("active");
            nav.classList.remove("active");
        });
    });

}