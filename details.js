const siteDetails = document.getElementById("siteDetails");
const languageBtn = document.getElementById("languageBtn");

const params = new URLSearchParams(window.location.search);
const siteId = params.get("id");

const site = antiquities.find(item => item.id === siteId);

let currentLanguage = "ar";

function renderDetails() {
    siteDetails.innerHTML = "";

    if (!site) {
        siteDetails.textContent = "لم يتم العثور على معلومات الأثر.";
        return;
    }

    const isEnglish = currentLanguage === "en";
    const translation = englishTranslations[site.id];

    const card = document.createElement("div");
    card.className = "details-card";

    const image = document.createElement("img");
    image.src = site.image;
    image.alt = site.name;
    image.className = "site-image";
    card.appendChild(image);

    function addSection(title, content) {
        const section = document.createElement("section");

        const heading = document.createElement("h2");
        heading.textContent = title;

        const paragraph = document.createElement("p");
        paragraph.textContent = content || "المعلومات غير متوفرة حالياً.";

        section.appendChild(heading);
        section.appendChild(paragraph);
        card.appendChild(section);
    }

    if (isEnglish && translation) {
        addSection("Site Name", translation.name);
        addSection("Governorate", translation.governorate);
        addSection("Civilization and Historical Period", translation.period);
        addSection("Historical and Cultural Background", translation.historicalBackground);
        addSection("What Can Visitors See?", translation.whatToSee);
        addSection("Visitor Information", translation.visitInfo);
        addSection("Field Preparation", translation.fieldPreparation);
        addSection("Archaeological Rules and Regulations", translation.rules);
    } else {
        addSection("اسم الأثر: " + site.name, site.englishName);
        addSection("المحافظة", site.governorate);
        addSection("الحضارة والفترة التاريخية", site.period);
        addSection("الخلفية التاريخية والحضارية", site.historicalBackground);
        addSection("ماذا يشاهد السائح؟", site.whatToSee);
        addSection("المعلومات اللوجستية والتنظيمية", site.visitInfo);
        addSection("الاستعداد الميداني", site.fieldPreparation);
        addSection("الآداب والقوانين الخاصة بالآثار", site.rules);
    }

    siteDetails.replaceChildren(card);

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";
}

languageBtn.addEventListener("click", function () {
    currentLanguage = currentLanguage === "ar" ? "en" : "ar";

    languageBtn.textContent =
        currentLanguage === "ar" ? "English" : "العربية";

    renderDetails();
});

renderDetails();