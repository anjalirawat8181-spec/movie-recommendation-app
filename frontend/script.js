const API = "http://localhost:5000/movies";

// 📌 FETCH & DISPLAY MOVIES
async function fetchMovies() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("movieList");
  list.innerHTML = "";

  // ✅ Empty state
  if (data.length === 0) {
    list.innerHTML = "<p>No movies found 😢</p>";
    return;
  }

  data.forEach(movie => {
    const li = document.createElement("li");

    li.innerHTML = `
      <b>${movie.title}</b>
      <p>🎭 Genre: ${movie.genre}</p>
      <p>⭐ Rating: ${movie.rating}</p>
      <p>👍 Recommended: ${movie.recommendation ? "Yes" : "No"}</p>

      <button onclick="deleteMovie('${movie._id}')">🗑 Delete</button>
      <button onclick="editMovie('${movie._id}', '${movie.title}', '${movie.genre}', ${movie.rating}, ${movie.recommendation})">✏️ Edit</button>
    `;

    list.appendChild(li);
  });
}

// 📌 ADD MOVIE
document.getElementById("movieForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const movie = {
    title: title.value,
    genre: genre.value,
    rating: rating.value,
    recommendation: recommendation.value === "true"
  };

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(movie)
  });

  document.getElementById("movieForm").reset();
  fetchMovies();
});

// 📌 DELETE MOVIE
async function deleteMovie(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  fetchMovies();
}

// 📌 EDIT MOVIE (fills form)
function editMovie(id, titleVal, genreVal, ratingVal, recVal) {
  document.getElementById("title").value = titleVal;
  document.getElementById("genre").value = genreVal;
  document.getElementById("rating").value = ratingVal;
  document.getElementById("recommendation").value = recVal;

  // Change form behavior to UPDATE
  document.getElementById("movieForm").onsubmit = async (e) => {
    e.preventDefault();

    const updatedMovie = {
      title: title.value,
      genre: genre.value,
      rating: rating.value,
      recommendation: recommendation.value === "true"
    };

    await fetch(`${API}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedMovie)
    });

    document.getElementById("movieForm").reset();

    // Reset form back to ADD mode
    document.getElementById("movieForm").onsubmit = addMovie;

    fetchMovies();
  };
}

// 📌 FILTER MOVIES
async function filterMovies() {
  const rating = document.getElementById("filterRating").value;

  const res = await fetch(`${API}?rating=${rating}`);
  const data = await res.json();

  const list = document.getElementById("movieList");
  list.innerHTML = "";

  if (data.length === 0) {
    list.innerHTML = "<p>No matching movies 😢</p>";
    return;
  }

  data.forEach(movie => {
    const li = document.createElement("li");

    li.innerHTML = `
      <b>${movie.title}</b>
      <p>⭐ Rating: ${movie.rating}</p>
    `;

    list.appendChild(li);
  });
}

// 📌 INITIAL LOAD
fetchMovies();