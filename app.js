let loading = false;
let oData;
let oData1;
let breeds = [];
let lovedCats = JSON.parse(localStorage.getItem("lovedCats") || "[]");
let likedCats = JSON.parse(localStorage.getItem("likedCats") || "[]");
let dislikedCats = JSON.parse(localStorage.getItem("dislikedCats") || "[]");
const loCats = document.getElementById("loCats");
const liCats = document.getElementById("liCats");
const diCats = document.getElementById("diCats");
const getCat = document.getElementById("getCat");
const getCatBtn = document.getElementById("getCatBtn");
const desc = document.getElementById("desc");

async function getBreeds() {
  try {
    const response = await fetch("https://api.thecatapi.com/v1/breeds", {
      headers: {
        "x-api-key":
          "live_ZD37cnryEgEg2O9FlOb27TAjq4H5thBEJlJDn7e7fHoo4QtluJHn1hpEiXpIfzWw",
      },
    });
    const data = await response.json();
    console.log(data);
    oData = data;

    for (let i = 0; i < data.length; i++) {
      const breed = data[i];
      let option = document.createElement("option");

      //skip any breeds that don't have an image
      if (!breed.image) continue;

      //use the current array index
      option.value = i;
      option.innerHTML = `${breed.name}`;
      document.getElementById("breed_selector").appendChild(option);
    }
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

function showBreedImage(index) {
  getCat.src = oData[index].image.url;
  desc.innerHTML = `Cat breed: <strong>${oData[index].name}</strong>`;
}

async function skipCurrentCat() {
  oData1 = await getCatImg();
}

async function getCatImg() {
  try {
    const response = await fetch(
      "https://api.thecatapi.com/v1/images/search?has_breeds=1",
      {
        headers: {
          "x-api-key":
            "live_ZD37cnryEgEg2O9FlOb27TAjq4H5thBEJlJDn7e7fHoo4QtluJHn1hpEiXpIfzWw",
        },
      },
    );
    const data = await response.json();

    oData1 = data[0];
    getCat.src = oData1.url;
    desc.innerHTML = `Cat breed: <strong>${oData1.breeds[0].name}</strong>`;
    return oData1;
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

async function goLeft() {
  dislikedCats.push(oData1.breeds[0].name);
  oData1 = await getCatImg();
  localStorage.setItem("dislikedCats", JSON.stringify(dislikedCats));
  diCats.textContent = `${dislikedCats.join(", ")}`;
}

async function goRight() {
  likedCats.push(oData1.breeds[0].name);
  oData1 = await getCatImg();
  localStorage.setItem("likedCats", JSON.stringify(likedCats));
  liCats.textContent = `${likedCats.join(", ")}`;
}

async function loveThisCat() {
  lovedCats.push(oData1.breeds[0].name);
  oData1 = await getCatImg();
  localStorage.setItem("lovedCats", JSON.stringify(lovedCats));
  loCats.textContent = `${lovedCats.join(", ")}`;
}

function resetLocalStorage() {
  let confirmReset = confirm(
    "Are you sure you want to reset all data? This will reset all the cats you've chosen.",
  );
  if (confirmReset) {
    console.log("Confirmed reset.");
    localStorage.setItem("likedCats", "");
    localStorage.setItem("dislikedCats", "");
    localStorage.setItem("lovedCats", "");
    location.reload();
  } else {
    console.log("Did not confirm reset.");
  }
}

function updateLists(element, arr, empty) {
  if (arr.length > 0) {
    element.textContent = `${arr.join(", ")}`;
  } else {
    element.innerHTML = empty;
  }
}

updateLists(
  liCats,
  likedCats,
  "No liked cats yet. Press the <strong>thumbs up</strong> to see stuff here.",
);
updateLists(
  diCats,
  dislikedCats,
  'No disliked cats yet. Press the <strong>"thumbs down"</strong> to see stuff here.',
);
updateLists(
  loCats,
  lovedCats,
  'No loved cats yet. Press the <strong>"heart"</strong> to see stuff here.',
);
getCatImg();
getBreeds();
