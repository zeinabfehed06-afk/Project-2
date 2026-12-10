const cards = document.getElementById("matcha-cards");

function renderCards() {
    for (const matcha of matchas) {
        cards.innerHTML += `
            <div class="col-12 md:col-6 lg:col-3">
                <article class="card matcha-card">
                    <img src="${matcha.image}" alt="${matcha.title}">

                    <div class="card-body">
                        <p class="category">${matcha.category}</p>

                        <h3>${matcha.title}</h3>

                        <p class="description">${matcha.description}</p>

                        <div class="card-buttons">
                            <a href="detail.html?id=${matcha.id}"
                                class="btn-solid theme-primary">
                                DETAILS
                            </a>

                            <button type="button"
                                class="btn-outline theme-primary save-button"
                                data-id="${matcha.id}"
                                aria-pressed="false">
                                ♡ SAVE
                            </button>
                        </div>
                    </div>
                </article>
            </div>
        `;
    }
}

if (cards) {
    renderCards();
}
const themeButton = document.getElementById("theme-button");
const savedCount = document.getElementById("saved-count");

let savedItems = JSON.parse(localStorage.getItem("savedItems") || "[]");


function setTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);

    if (theme === "dark") {
        themeButton.textContent = "☀ Light mode";
        themeButton.setAttribute("aria-pressed", "true");
    } else {
        themeButton.textContent = "☾ Dark mode";
        themeButton.setAttribute("aria-pressed", "false");
    }

    localStorage.setItem("theme", theme);
}


function toggleTheme() {
    const theme = document.documentElement.getAttribute("data-bs-theme");

    if (theme === "light") {
        setTheme("dark");
    } else {
        setTheme("light");
    }
}

setTheme(localStorage.getItem("theme") || "light");

themeButton.addEventListener("click", toggleTheme);


function updateSavedCount() {
    savedCount.textContent = savedItems.length;
}

function updateSaveButton(button) {
    const id = Number(button.dataset.id);

    if (savedItems.includes(id)) {
        button.textContent = "♥ SAVED";
        button.classList.add("saved");
        button.setAttribute("aria-pressed", "true");
    } else {
        button.textContent = "♡ SAVE";
        button.classList.remove("saved");
        button.setAttribute("aria-pressed", "false");
    }
}


function toggleSave(event) {
    const button = event.currentTarget;
    const id = Number(button.dataset.id);

    if (savedItems.includes(id)) {
        const index = savedItems.indexOf(id);
        savedItems.splice(index, 1);
    } else {
        savedItems.push(id);
    }

    localStorage.setItem("savedItems", JSON.stringify(savedItems));

    updateSaveButton(button);
    updateSavedCount();
}

const saveButtons = document.querySelectorAll(".save-button");

for (const button of saveButtons) {
    updateSaveButton(button);
    button.addEventListener("click", toggleSave);
}

updateSavedCount();

function showDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    let selectedMatcha = matchas[0];

    for (const matcha of matchas) {
        if (matcha.id === id) {
            selectedMatcha = matcha;
        }
    }

    document.getElementById("detail-title").textContent = selectedMatcha.title;

    document.getElementById("detail-description").textContent = selectedMatcha.description;

    document.getElementById("detail-image").src = selectedMatcha.image;

    document.getElementById("detail-image").alt = selectedMatcha.title;

    document.getElementById("detail-category").textContent = selectedMatcha.category;

    document.getElementById("detail-ingredients").textContent = selectedMatcha.ingredients;

    document.getElementById("detail-temperature").textContent = selectedMatcha.temperature;
}

function toggleReadMore() {
    const extraText = document.getElementById("extra-text");
    const readMore = document.getElementById("read-more");

    if (extraText.hidden) {
        extraText.hidden = false;
        readMore.textContent = "Show less";
        readMore.setAttribute("aria-expanded", "true");
    } else {
        extraText.hidden = true;
        readMore.textContent = "Read more";
        readMore.setAttribute("aria-expanded", "false");
    }
}

const readMore = document.getElementById("read-more");

if (readMore) {
    showDetails();
    readMore.addEventListener("click", toggleReadMore);
}

function updateCharacterCount() {
    const message = document.getElementById("message");

    document.getElementById("character-count").textContent =
        message.value.length + " / 500 characters";
}

const message = document.getElementById("message");

if (message) {
    message.addEventListener("input", updateCharacterCount);
}

function submitForm(event) {
    event.preventDefault();

    document.getElementById("confirmation").showModal();

    document.getElementById("contact-form").reset();

    updateCharacterCount();
}

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", submitForm);
}