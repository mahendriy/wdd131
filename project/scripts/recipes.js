/* Recipe finder: a master list, a detail panel, and a saved recipe box. */

(function () {
    "use strict";

    var data = window.MADASNACK_DATA;
    var indexList = document.querySelector("#recipe-index");
    var detail = document.querySelector("#recipe-detail");

    if (!data || !Array.isArray(data.recipes) || !indexList || !detail) {
        return;
    }

    var recipes = data.recipes;
    var savedList = document.querySelector("#recipe-box-list");
    var savedEmpty = document.querySelector("#recipe-box-empty");
    var savedCount = document.querySelector("#recipe-box-count");
    var liveStatus = document.querySelector("#recipe-status");
    var storageKey = "madasnack:recipe-box";

    var savedIds = loadSaved();
    var activeId = getInitialId();

    function loadSaved() {
        try {
            var raw = localStorage.getItem(storageKey);
            var parsed = raw ? JSON.parse(raw) : [];
            if (!Array.isArray(parsed)) {
                return [];
            }
            return parsed.filter(function (id) {
                return recipes.some(function (recipe) {
                    return recipe.id === id;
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

    function getInitialId() {
        var params = new URLSearchParams(window.location.search);
        var requested = params.get("recipe");

        if (requested && recipes.some(function (recipe) {
            return recipe.id === requested;
        })) {
            return requested;
        }

        return recipes[0].id;
    }

    function getRecipe(id) {
        return recipes.find(function (recipe) {
            return recipe.id === id;
        });
    }

    function renderIndex() {
        indexList.innerHTML = recipes.map(function (recipe) {
            return `
                <button class="recipe-index-button" type="button" data-recipe="${recipe.id}"
                        aria-pressed="${recipe.id === activeId}">
                    <strong>${recipe.name}</strong>
                    <span>${recipe.category} &middot; ${recipe.timeShort}</span>
                </button>
            `;
        }).join("");
    }

    function updateIndexState() {
        indexList.querySelectorAll("[data-recipe]").forEach(function (button) {
            button.setAttribute("aria-pressed", String(button.dataset.recipe === activeId));
        });
    }

    function renderDetail() {
        var recipe = getRecipe(activeId);

        if (!recipe) {
            detail.innerHTML = `<p>Choose a recipe to see the ingredients and method.</p>`;
            return;
        }

        var isSaved = savedIds.indexOf(recipe.id) !== -1;
        var saveLabel = isSaved ? "Remove from recipe box" : "Save to recipe box";

        detail.innerHTML = `
            <article class="recipe-card">
                <img src="images/${recipe.image}-740.webp"
                     srcset="images/${recipe.image}-480.webp 480w, images/${recipe.image}-740.webp 740w"
                     sizes="(min-width: 900px) 700px, 100vw"
                     width="${recipe.width}" height="${recipe.height}"
                     alt="${recipe.alt}" loading="lazy" decoding="async">
                <p class="eyebrow">${recipe.category}</p>
                <h2>${recipe.name}</h2>
                <p class="recipe-intro">${recipe.intro}</p>
                <ul class="recipe-meta">
                    <li><strong>Time</strong> ${recipe.time}</li>
                    <li><strong>Serves</strong> ${recipe.servings}</li>
                    <li><strong>Level</strong> ${recipe.difficulty}</li>
                </ul>
                <div class="recipe-columns">
                    <section class="recipe-section" aria-labelledby="ingredients-title">
                        <h3 id="ingredients-title">Ingredients</h3>
                        <ul>${recipe.ingredients.map(function (item) {
                            return `<li>${item}</li>`;
                        }).join("")}</ul>
                    </section>
                    <section class="recipe-section" aria-labelledby="steps-title">
                        <h3 id="steps-title">Method</h3>
                        <ol>${recipe.steps.map(function (item) {
                            return `<li>${item}</li>`;
                        }).join("")}</ol>
                    </section>
                </div>
                <section class="recipe-section" aria-labelledby="tips-title">
                    <h3 id="tips-title">Cook's notes</h3>
                    <ul>${recipe.tips.map(function (item) {
                        return `<li>${item}</li>`;
                    }).join("")}</ul>
                </section>
                <div class="recipe-actions">
                    <button class="button ${isSaved ? "button--secondary" : "button--primary"}"
                            type="button" data-save="${recipe.id}" aria-pressed="${isSaved}">
                        ${saveLabel}
                    </button>
                    <button class="button button--ghost" type="button" data-print>Print recipe</button>
                </div>
            </article>
        `;
    }

    function renderSaved() {
        if (!savedList) {
            return;
        }

        var savedRecipes = recipes.filter(function (recipe) {
            return savedIds.indexOf(recipe.id) !== -1;
        });

        savedList.innerHTML = savedRecipes.map(function (recipe) {
            return `
                <li class="recipe-box-item">
                    <h3>${recipe.name}</h3>
                    <div class="recipe-box-actions">
                        <button class="button button--small button--secondary" type="button"
                                data-open="${recipe.id}" aria-label="Open ${recipe.name}">Open</button>
                        <button class="button button--small button--ghost" type="button"
                                data-remove="${recipe.id}" aria-label="Remove ${recipe.name} from recipe box">Remove</button>
                    </div>
                </li>
            `;
        }).join("");

        if (savedEmpty) {
            savedEmpty.hidden = savedRecipes.length > 0;
        }

        if (savedCount) {
            savedCount.textContent = savedRecipes.length === 1
                ? `1 saved recipe`
                : `${savedRecipes.length} saved recipes`;
        }
    }

    function selectRecipe(id, updateUrl) {
        var recipe = getRecipe(id);

        if (!recipe) {
            return;
        }

        activeId = id;
        updateIndexState();
        renderDetail();

        if (liveStatus) {
            liveStatus.textContent = `Showing ${recipe.name}.`;
        }

        if (updateUrl !== false) {
            try {
                var url = new URL(window.location.href);
                url.searchParams.set("recipe", id);
                window.history.replaceState({}, "", url);
            } catch (error) {
                return;
            }
        }
    }

    function toggleSaved(id, focusButton) {
        var recipe = getRecipe(id);

        if (!recipe) {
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
        renderDetail();
        renderSaved();

        if (liveStatus) {
            liveStatus.textContent = savedIds.indexOf(id) !== -1
                ? `${recipe.name} added to your recipe box.`
                : `${recipe.name} removed from your recipe box.`;
        }

        if (focusButton) {
            var newButton = detail.querySelector('[data-save="' + id + '"]');
            if (newButton) {
                newButton.focus();
            }
        } else {
            var boxTitle = document.querySelector("#recipe-box-title");
            if (boxTitle) {
                boxTitle.focus();
            }
        }
    }

    function focusDetailHeading() {
        var heading = detail.querySelector("h2");
        if (heading) {
            heading.setAttribute("tabindex", "-1");
            heading.focus();
        }
    }

    function scrollToDetail() {
        var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        detail.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "start"
        });
    }

    function initEvents() {
        indexList.addEventListener("click", function (event) {
            var button = event.target.closest("[data-recipe]");
            if (button) {
                selectRecipe(button.dataset.recipe);
            }
        });

        detail.addEventListener("click", function (event) {
            var save = event.target.closest("[data-save]");
            if (save) {
                toggleSaved(save.dataset.save, true);
                return;
            }

            if (event.target.closest("[data-print]")) {
                window.print();
            }
        });

        if (!savedList) {
            return;
        }

        savedList.addEventListener("click", function (event) {
            var open = event.target.closest("[data-open]");
            if (open) {
                selectRecipe(open.dataset.open);
                scrollToDetail();
                focusDetailHeading();
                return;
            }

            var remove = event.target.closest("[data-remove]");
            if (remove) {
                toggleSaved(remove.dataset.remove, false);
            }
        });
    }

    renderIndex();
    renderDetail();
    renderSaved();
    initEvents();
}());
