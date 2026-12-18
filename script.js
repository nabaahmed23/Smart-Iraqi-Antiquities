const sitesContainer = document.getElementById("sitesContainer");
const searchInput = document.getElementById("searchInput");

function displaySites(sites) {
    sitesContainer.innerHTML = "";

    if (sites.length === 0) {
        sitesContainer.innerHTML = "<p>لم يتم العثور على أثر.</p>";
        return;
    }

    sites.forEach(site => {
        const card = document.createElement("div");
        card.className = "site-card";
        card.style.cursor = "pointer";

card.addEventListener("click", function () {
    window.location.href = "details.html?id=" + site.id;
});

        const image = document.createElement("img");
        image.src = site.image;
        image.alt = site.name;
        image.className = "site-image";

        image.onerror = function () {
            console.log("لم يتم العثور على الصورة: " + site.image);
        };

        const title = document.createElement("h3");
        title.textContent = site.name;

        const english = document.createElement("p");
        english.textContent = site.englishName;

        const governorate = document.createElement("p");
        governorate.textContent = "المحافظة: " + site.governorate;

        const period = document.createElement("p");
        period.textContent = "الحضارة: " + site.period;

        const description = document.createElement("p");
        description.textContent = site.description;

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(english);
        card.appendChild(governorate);
        card.appendChild(period);
        card.appendChild(description);

        sitesContainer.appendChild(card);
    });
}

searchInput.addEventListener("input", function () {
    const searchText = this.value.trim().toLowerCase();

   const filteredSites = antiquities.filter(site =>
    site.name.toLowerCase().includes(searchText) ||
    site.englishName.toLowerCase().includes(searchText) ||
    site.governorate.toLowerCase().includes(searchText)
);

    displaySites(filteredSites);
});

displaySites(antiquities);