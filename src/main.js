import "./style.css";

const apiBreedsUrl = "https://api.thedogapi.com/v1/breeds"; //"name" y "image"
const apiImagesUrl = "https://api.thedogapi.com/v1/images";
const apiKey = import.meta.env.VITE_API_KEY;

const searchBar = document.getElementById("searchBar");

let limit = 1;
let page = 1;
let order = "ASC"; //o DESC
let pagination = `?limit=${limit}&page=${page}&order=${order}`;

async function getBreed(urlContinuation) {
  try {
    const response = await fetch(
      `${apiBreedsUrl}/search?q=${urlContinuation}`,
      {
        method: "GET",
        headers: {
          "x-api-key": apiKey,
          Accept: "application/json",
        },
      },
    );

    const datos = await response.json();

    if (!response.ok) {
      console.log(response.status);
    }

    console.log("Breed data: ", datos);

    return datos;
  } catch (e) {
    console.error(e);
  }
}

async function getImage(urlContinuation) {
  try {
    const response = await fetch(`${apiImagesUrl}/${urlContinuation}`, {
      method: "GET",
      headers: {
        "x-api-key": apiKey,
        Accept: "application/json",
      },
    });

    const datos = await response.json();

    if (!response.ok) {
      console.log(response.status);
    }

    console.log("Image data: ", datos);

    return datos;
  } catch (e) {
    console.error(e);
  }
}

searchBar.addEventListener("input", function () {
  let userSearch = searchBar.value;
  if (userSearch !== "") {
    showDog(userSearch);
  }
});

async function showDog(dogUser) {
  const breeds = await getBreed(dogUser);

  const firstBreed = breeds[0];
  document.getElementById("breedName").textContent = firstBreed.name;

  const imageId = firstBreed.reference_image_id ?? firstBreed.image?.id;

  if (!imageId) return;

  const image = await getImage(imageId);
  if (image?.url) {
    document.getElementById("breedImage").src = image.url;
  }
}

/* para hacer múltiples perros se podria meter todo en un div
e ir iterando hasta x numero para poder mostrarlos todos,
mientras creamos un "img" y un "p" por cada uno */
