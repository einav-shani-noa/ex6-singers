function createCard(singer) {
    const article = document.createElement("article");

    const title = document.createElement("h2");
    title.textContent = singer.name;

    const text = document.createElement("p");
    text.textContent = singer.description;

    const img = document.createElement("img");
    img.src = singer.pic;
    img.alt = singer.name;
    img.width = 200;
    img.height = 200;

    article.append(title, text, img);

    return article;
}

function showCards(container, list) {
    container.replaceChildren();
    for (const singer of list) {
        const card = createCard(singer);
        container.appendChild(card);
    }
}

const scards = document.getElementById("cards");
const currentYear = new Date().getFullYear();

// הצגה ראשונית בטעינת הדף
showCards(scards, singers);

const btnAll = document.getElementById("btnAll");
btnAll.addEventListener("click", () => {
    showCards(scards, singers);
});

const btnFemale = document.getElementById("btnFemale");
btnFemale.addEventListener("click", () => {
    const females = singers.filter((singer) => singer.gender === "female");
    showCards(scards, females);
});

const btnMale = document.getElementById("btnMale");
btnMale.addEventListener("click", () => {
    const males = singers.filter((singer) => singer.gender === "male");
    showCards(scards, males);
});

const btnYoung = document.getElementById("btnYoung");
btnYoung.addEventListener("click", () => {
    const young = singers.filter((singer) => currentYear - singer.year < 30);
    showCards(scards, young);
});

const btnYoungFemale = document.getElementById("btnYoungFemale");
btnYoungFemale.addEventListener("click", () => {
    const youngF = singers.filter((singer) => currentYear - singer.year < 30 && singer.gender === "female");
    showCards(scards, youngF);
});

const btnYoungMale = document.getElementById("btnYoungMale");
btnYoungMale.addEventListener("click", () => {
    const youngM = singers.filter((singer) => currentYear - singer.year < 30 && singer.gender === "male");
    showCards(scards, youngM);
});
