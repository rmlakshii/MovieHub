
const movies = [
    {
        id: 1,
        title: "Interstellar",
        genre: "Sci-Fi",
        year: 2014,
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        description: "A team of explorers travels beyond this galaxy to find a new home for humanity."
    },
    {
        id: 2,
        title: "Inception",
        genre: "Action",
        year: 2010,
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        description: "A skilled thief enters people's dreams to steal secrets."
    },
    {
        id: 3,
        title: "The Matrix",
        genre: "Sci-Fi",
        year: 1999,
        image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
        description: "A computer hacker discovers the truth about his reality."
    },
    {
        id: 4,
        title: "Avatar",
        genre: "Adventure",
        year: 2026,
        image: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
        description: "Explore an extraordinary world filled with adventure."
    },
    {
        id: 5,
        title: "Titanic",
        genre: "Romance",
        year: 1997,
        image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
        description: "A romantic story aboard the famous Titanic."
    }
];

const movieList = document.getElementById("movieList");
const searchInput = document.getElementById("movieSearch");
const genreFilter = document.getElementById("genreFilter");
const sortMovies = document.getElementById("sortMovies");
const movieCount = document.getElementById("movieCount");
const noMovies = document.getElementById("noMovies");

function displayMovies() {

    const search = searchInput.value.toLowerCase().trim();
    const genre = genreFilter.value;
    const sort = sortMovies.value;

    let filteredMovies = movies.filter(function(movie) {

        const matchesSearch =
            movie.title.toLowerCase().includes(search) ||
            movie.genre.toLowerCase().includes(search);

        const matchesGenre =
            genre === "all" || movie.genre === genre;

        return matchesSearch && matchesGenre;
    });

    if (sort === "az") {
        filteredMovies.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    }

    if (sort === "newest") {
        filteredMovies.sort((a, b) =>
            b.year - a.year
        );
    }

    movieList.innerHTML = "";

    filteredMovies.forEach(function(movie) {

        const card = document.createElement("div");

        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p>${movie.genre}</p>
                <span>${movie.year}</span>
                <button class="details-btn">View Details</button>
            </div>
        `;

        card.querySelector(".details-btn").addEventListener("click", function() {
            alert(
                "Movie: " + movie.title +
                "\nGenre: " + movie.genre +
                "\nYear: " + movie.year +
                "\n\n" + movie.description
            );
        });

        movieList.appendChild(card);
    });

    movieCount.textContent =
        filteredMovies.length + " movies found";

    noMovies.hidden = filteredMovies.length !== 0;
}

searchInput.addEventListener("input", displayMovies);
genreFilter.addEventListener("change", displayMovies);
sortMovies.addEventListener("change", displayMovies);

displayMovies();

console.log("MovieHub Movies page loaded!");
