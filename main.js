const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const methodSelect = document.getElementById("method");
const resultsDiv = document.getElementById("results");
const API_URL = "https://api.unsplash.com/search/photos?query=";
const ACCESS_KEY = "i2HBUtpvN4s5jL_Wh4YYB5so9yNUl_bgWZYk99p5qDk";

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (!query) {
    alert("Please enter a search term!");
    return;
  }

  const method = methodSelect.value;
  resultsDiv.innerHTML = "<p>Loading...</p>";

  if (method === "xhr") {
    fetchWithXHR(query);
  } else if (method === "promise") {
    fetchWithPromise(query);
  } else {
    fetchWithAsync(query);
  }
});

// Using XMLHttpRequest
function fetchWithXHR(query) {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", `${API_URL}${query}&client_id=${ACCESS_KEY}`);
  xhr.onload = function () {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      displayImages(data.results);
    } else {
      resultsDiv.innerHTML = "<p>Error fetching images (XHR)</p>";
    }
  };
  xhr.send();
}

// Using Fetch with Promises
function fetchWithPromise(query) {
  fetch(`${API_URL}${query}&client_id=${ACCESS_KEY}`)
    .then(response => {
      if (!response.ok) throw new Error("Network error");
      return response.json();
    })
    .then(data => displayImages(data.results))
    .catch(() => resultsDiv.innerHTML = "<p>Error fetching images (Promise)</p>");
}

// Using Fetch with Async/Await
async function fetchWithAsync(query) {
  try {
    const response = await fetch(`${API_URL}${query}&client_id=${ACCESS_KEY}`);
    if (!response.ok) throw new Error("Network error");
    const data = await response.json();
    displayImages(data.results);
  } catch {
    resultsDiv.innerHTML = "<p>Error fetching images (Async/Await)</p>";
  }
}

function displayImages(images) {
  resultsDiv.innerHTML = "";
  if (!images.length) {
    resultsDiv.innerHTML = "<p>No results found.</p>";
    return;
  }

  images.forEach(img => {
    const imageEl = document.createElement("img");
    imageEl.src = img.urls.small;
    imageEl.alt = img.alt_description || "Image";
    resultsDiv.appendChild(imageEl);
  });
}