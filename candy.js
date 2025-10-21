const candies = [
    {
        candyName: "Candy Crystals",
        candyType: "Rock Candy",
        price: 49.99
    },
    {
        candyName: "Candy Cigarettes",
        candyType: "Old-Fashioned Candy",
        price: 21.99
    },
    {
        candyName: "Haribo Gummy Bears",
        candyType: "Gummy Candy",
        price: 35.99
    },
    {
        candyName: "Sour Patch Kids",
        candyType: "Sour Candy",
        price: 29.99
    },
    {
        candyName: "Jelly Belly Jelly Beans",
        candyType: "Jelly Beans",
        price: 86.99
    },
    {
        candyName: "Assorted Salt Water Taffy",
        candyType: "Salt Water Taffy",
        price: 25.99
    },
    {
        candyName: "Dubble Bubble",
        candyType: "Gum & Bubblegum Candy",
        price: 26.99
    },
    {
        candyName: "Peppermint Starlight Mints",
        candyType: "Mints & Peppermint Candy",
        price: 31.99
    },
    {
        candyName: "Chocolate Caramel Squares",
        candyType: "Chocolate Candy",
        price: 36.99
    },
    {
        candyName: "Dum Dums",
        candyType: "Lollipops & Suckers",
        price: 99.99
    }
];

const act = () => {
    let action = document.querySelector("#choice").value;
    let candyInQuestion;
    switch (action) {
        case "C":
            createACandy();
            break;
        case "A":
            readACandy();
            break;
        case "U":
            candyInQuestion = findACandy();
            alert(candyInQuestion);
            console.log(candyInQuestion);
            updateACandy(candyInQuestion);
            break;
        case "D":
            candyInQuestion = findACandy();
            deleteACandy(candyInQuestion);
            break;
    }
};

const createACandy = () => {
    setCandyInfo();
    let name = prompt("Candy name?");
    let type = prompt("Candy type?");
    let cost = prompt("Candy price?");
    candies.push({
        candyName: name,
        candyType: type,
        price: parseFloat(cost)
    });
    listCandies();
    console.log(candies);
};

const listCandies = () => {
    let displayOfCandies = document.querySelector(".inventory");
    const inventoryHeader = document.createElement("h2");
    inventoryHeader.innerText = "Current Inventory of Candies";
    displayOfCandies.appendChild(inventoryHeader);
    let allCandies = `<ol>`;
    candies.forEach((candy) => {
        allCandies += `<li>${candy.candyName}</li>`;
    });
    allCandies += `</ol>`;
    displayOfCandies.innerHTML += allCandies;
}

const setCandyInfo = () => {
    const displayOfCandies = document.querySelector(".inventory");
    if (displayOfCandies) {
        displayOfCandies.innerHTML = "";
    }
}

const readACandy = () => {
    let candyDetails = document.querySelector(".selection");
    let candyID = prompt("Which candy?");
}

listCandies();