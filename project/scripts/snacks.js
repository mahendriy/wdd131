/* Snack shelf: filtering, searching, favorites, and the surprise pick. */

(function () {
    "use strict";

    var data = window.MADASNACK_DATA;
    var grid = document.querySelector("#snack-grid");

    if (!data || !Array.isArray(data.snacks) || !grid) {
        return;
    }

    var snacks = data.snacks;
    var status = document.querySelector("#snack-status");
    var search = document.querySelector("#snack-search");
    var filterButtons = document.querySelectorAll("[data-filter]");
    var savedList = document.querySelector("#saved-snacks");
    var savedEmpty = document.querySelector("#saved-empty");
    var savedCount = document.querySelector("#saved-count");
    var surpriseButton = document.querySelector("#surprise-button");
    var surpriseResult = document.querySelector("#surprise-result");
    var storageKey = "madasnack:saved-snacks";

    var activeFilter = "all";
    var searchTerm = "";
    var savedIds = loadSaved();

    function loadSaved() {
        try {
            var raw = localStorage.getItem(storageKey);
            var parsed = raw ? JSON.parse(raw) : [];
            if (!Array.isArray(parsed)) {
                return [];
            }
            return parsed.filter(function (id) {
                return snacks.some(function (snack) {
                    return snack.id === id;
                });
            });
        } catch (error) {
            return [];
        }
    }

    function saveSaved() {
        try {
            localStorage.setItem(storageKey, JSON.stringify(savedIds));
        } catch (error) {
            return;
        }
    }

    function getVisibleSnacks() {
        var term = searchTerm.trim().toLowerCase();

        return snacks.filter(function (snack) {
            var matchesFilter = activeFilter === "all" || snack.category === activeFilter;
            var haystack = [snack.name, snack.categoryLabel, snack.description, snack.tags.join(" ")]
                .join(" ")
                .toLowerCase();
            var matchesSearch = term === "" || haystack.indexOf(term) !== -1;
            return matchesFilter && matchesSearch;
        });
    }

    function renderSnackCard(snack) {
        var isSaved = savedIds.indexOf(snack.id) !== -1;
        var label = isSaved ? `Remove ${snack.name} from saved snacks` : `Save ${snack.name}`;

        return `
            <article class="snack-card" id="snack-${snack.id}">
                <div class="snack-card-top">
                    <a class="snack-card-media" href="recipes.html?recipe=${snack.recipeId}">
                        <img src="images/${snack.image}-480.webp"
                             srcset="images/${snack.image}-480.webp 480w, images/${snack.image}-740.webp 740w"
                             sizes="(min-width: 700px) 360px, 100vw"
                             width="${snack.width}" height="${snack.height}"
                             alt="${snack.alt}" loading="lazy" decoding="async">
                    </a>
                    <button class="favorite-button" type="button" data-favorite="${snack.id}"
                            aria-pressed="${isSaved}" aria-label="${label}">
                        <span class="favorite-icon" aria-hidden="true"></span>
                    </button>
                </div>
                <div class="snack-card-body">
                    <span class="tag">${snack.categoryLabel}</span>
                    <h3><a href="recipes.html?recipe=${snack.recipeId}">${snack.name}</a></h3>
                    <p>${snack.description}</p>
                    <a class="card-link" href="recipes.html?recipe=${snack.recipeId}">Get the recipe</a>
                </div>
            </article>
        `;
    }

    function renderEmptyState() {
        return `
            <div class="empty-state">
                <h2>No snacks match that search.</h2>
                <p>Try a different word, or clear the filters to see the whole shelf.</p>
                <button class="button button--secondary" type="button" data-reset>Clear filters</button>
            </div>
        `;
    }

    function renderSnacks() {
        var visible = getVisibleSnacks();

        grid.innerHTML = visible.length
            ? visible.map(renderSnackCard).join("")
            : renderEmptyState();

        if (status) {
            status.textContent = visible.length === 1
                ? `Showing 1 snack`
                : `Showing ${visible.length} of ${snacks.length} snacks`;
        }
    }

    function updateSavedCount() {
        if (!savedCount) {
            return;
        }
        savedCount.textContent = savedIds.length === 1
            ? `1 saved snack`
            : `${savedIds.length} saved snacks`;
    }

    function renderSaved() {
        if (!savedList) {
            return;
        }

        var savedSnacks = snacks.filter(function (snack) {
            return savedIds.indexOf(snack.id) !== -1;
        });

        savedList.innerHTML = savedSnacks.map(function (snack) {
            return `
                <li class="saved-item">
                    <span>${snack.name}</span>
                    <button class="saved-remove" type="button" data-remove="${snack.id}"
                            aria-label="Remove ${snack.name} from saved snacks">&times;</button>
                </li>
            `;
        }).join("");

        if (savedEmpty) {
            savedEmpty.hidden = savedSnacks.length > 0;
        }
    }

    function toggleSaved(id) {
        var snack = snacks.find(function (item) {
            return item.id === id;
        });

        if (!snack) {
            return;
        }

        if (savedIds.indexOf(id) !== -1) {
            savedIds = savedIds.filter(function (savedId) {
                return savedId !== id;
            });
        } else {
            savedIds = savedIds.concat(id);
        }

        saveSaved();

        var button = grid.querySelector('[data-favorite="' + id + '"]');
        if (button) {
            var isSaved = savedIds.indexOf(id) !== -1;
            button.setAttribute("aria-pressed", String(isSaved));
            button.setAttribute("aria-label", isSaved
                ? `Remove ${snack.name} from saved snacks`
                : `Save ${snack.name}`);
        }

        renderSaved();
        updateSavedCount();
    }

    function resetFilters() {
        activeFilter = "all";
        searchTerm = "";
        if (search) {
            search.value = "";
        }
        filterButtons.forEach(function (button) {
            button.setAttribute("aria-pressed", String(button.dataset.filter === "all"));
        });
        renderSnacks();
    }

    function scrollToElement(element) {
        var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        element.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "center"
        });
    }

    function highlightCard(card) {
        card.classList.add("is-highlighted");
        scrollToElement(card);
        window.setTimeout(function () {
            card.classList.remove("is-highlighted");
        }, 2400);
    }

    function showSurprise() {
        var pool = getVisibleSnacks();

        if (pool.length === 0) {
            resetFilters();
            pool = snacks;
        }

        var pick = pool[Math.floor(Math.random() * pool.length)];

        if (surpriseResult) {
            surpriseResult.innerHTML = `
                <p><strong>Try ${pick.name}.</strong> ${pick.description}</p>
                <a class="card-link" href="#snack-${pick.id}">Jump to the card</a>
            `;
            surpriseResult.hidden = false;
        }

        var card = document.getElementById("snack-" + pick.id);
        if (card) {
            highlightCard(card);
        }
    }

    function handleHashHighlight() {
        var id = window.location.hash.slice(1);
        if (!id) {
            return;
        }

        var target = document.getElementById(id);
        if (!target || !target.classList.contains("snack-card")) {
            return;
        }

        highlightCard(target);
    }

    function initFilters() {
        filterButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                activeFilter = button.dataset.filter;
                filterButtons.forEach(function (item) {
                    item.setAttribute("aria-pressed", String(item === button));
                });
                renderSnacks();
            });
        });
    }

    function initSearch() {
        if (!search) {
            return;
        }
        search.addEventListener("input", function () {
            searchTerm = search.value;
            renderSnacks();
        });
    }

    function initGrid() {
        grid.addEventListener("click", function (event) {
            var favorite = event.target.closest("[data-favorite]");
            if (favorite) {
                toggleSaved(favorite.dataset.favorite);
                return;
            }

            if (event.target.closest("[data-reset]")) {
                resetFilters();
            }
        });
    }

    function initSavedList() {
        if (!savedList) {
            return;
        }
        savedList.addEventListener("click", function (event) {
            var remove = event.target.closest("[data-remove]");
            if (remove) {
                toggleSaved(remove.dataset.remove);
                var savedTitle = document.querySelector("#saved-title");
                if (savedTitle) {
                    savedTitle.focus();
                }
            }
        });
    }

    filterButtons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.filter === "all"));
    });

    initFilters();
    initSearch();
    initGrid();
    initSavedList();

    if (surpriseButton) {
        surpriseButton.addEventListener("click", showSurprise);
    }

    renderSnacks();
    renderSaved();
    updateSavedCount();
    handleHashHighlight();
}());
