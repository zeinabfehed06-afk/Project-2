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