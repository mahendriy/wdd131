/* Shared behavior for every MadaSnack page:
   the mobile menu, the footer year, and the home page's daily snack. */

(function () {
    "use strict";

    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector("#primary-nav");

    function openNav() {
        if (!header || !toggle) {
            return;
        }
        header.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        var label = toggle.querySelector(".nav-toggle-text");
        if (label) {
            label.textContent = "Close";
        }
    }

    function closeNav() {
        if (!header || !toggle) {
            return;
        }
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        var label = toggle.querySelector(".nav-toggle-text");
        if (label) {
            label.textContent = "Menu";
        }
    }

    function initNav() {
        if (!header || !toggle || !nav) {
            return;
        }

        toggle.addEventListener("click", function () {
            if (header.classList.contains("is-open")) {
                closeNav();
            } else {
                openNav();
            }
        });

        nav.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                closeNav();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && header.classList.contains("is-open")) {
                closeNav();
                toggle.focus();
            }
        });

        document.addEventListener("click", function (event) {
            if (!header.contains(event.target)) {
                closeNav();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 760) {
                closeNav();
            }
        });
    }

    function setYear() {
        var year = document.querySelector("#year");
        if (year) {
            year.textContent = new Date().getFullYear();
        }
    }

    function getDayOfYear(date) {
        var start = new Date(date.getFullYear(), 0, 0);
        var difference = date - start;
        return Math.floor(difference / 86400000);
    }

    function renderDailySnack() {
        var container = document.querySelector("#daily-snack");
        var data = window.MADASNACK_DATA;

        if (!container || !data || !Array.isArray(data.snacks) || data.snacks.length === 0) {
            return;
        }

        var index = getDayOfYear(new Date()) % data.snacks.length;
        var snack = data.snacks[index];

        container.innerHTML = `
            <img src="images/${snack.image}-480.webp"
                 srcset="images/${snack.image}-480.webp 480w, images/${snack.image}-740.webp 740w"
                 sizes="(min-width: 760px) 220px, 100vw"
                 width="${snack.width}" height="${snack.height}"
                 alt="${snack.alt}" loading="lazy" decoding="async">
            <div>
                <p class="eyebrow eyebrow--light">Today's snack</p>
                <h3>${snack.name}</h3>
                <p>${snack.description}</p>
                <a class="button button--mango" href="snacks.html#snack-${snack.id}">Meet this snack</a>
            </div>
        `;
    }

    initNav();
    setYear();
    renderDailySnack();
}());
