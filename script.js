
// MOVIE DATA

const movies = [
    {
        title: "Interstellar",
        genre: "Sci-Fi",
        year: 2014,
        duration: 169,
        status: "Now Showing",
        description: "A team of explorers travels beyond this galaxy to discover a new home for humanity."
    },
    {
        title: "Inception",
        genre: "Action",
        year: 2010,
        duration: 148,
        status: "Now Showing",
        description: "A skilled thief enters people's dreams to steal secrets."
    },
    {
        title: "The Matrix",
        genre: "Sci-Fi",
        year: 1999,
        duration: 136,
        status: "Now Showing",
        description: "A computer hacker discovers the truth about his reality."
    },
    {
        title: "Avatar",
        genre: "Adventure",
        year: 2026,
        duration: 192,
        status: "Upcoming",
        description: "Discover an extraordinary world filled with adventure."
    },
    {
        title: "Titanic",
        genre: "Romance",
        year: 1997,
        duration: 195,
        status: "Upcoming",
        description: "A romantic story aboard the famous Titanic."
    }
];


// ELEMENTS

const searchInput = document.getElementById("movieSearch");
const searchButton = document.getElementById("searchButton");
const genreFilter = document.getElementById("genreFilter");
const sortMovies = document.getElementById("sortMovies");

const allMovieCards = document.querySelectorAll(".movie-card");


// FILTER AND SORT MOVIES

function updateMovies() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedGenre = genreFilter.value;
    const selectedSort = sortMovies.value;

    const movieSections = [
        document.getElementById("nowShowingMovies"),
        document.getElementById("upcomingMovies")
    ];

    movieSections.forEach(function(section) {

        const cards = Array.from(section.querySelectorAll(".movie-card"));

        cards.sort(function(a, b) {

            const nameA = a.querySelector("h3").textContent;
            const nameB = b.querySelector("h3").textContent;

            const yearA = Number(a.dataset.year);
            const yearB = Number(b.dataset.year);

            if (selectedSort === "az") {
                return nameA.localeCompare(nameB);
            }

            if (selectedSort === "newest") {
                return yearB - yearA;
            }

            return 0;
        });

        cards.forEach(function(card) {

            section.appendChild(card);

            const title = card.querySelector("h3").textContent.toLowerCase();
            const genre = card.dataset.genre;
            const genreText = card.querySelector(".movie-info p").textContent.toLowerCase();

            const matchesSearch =
                title.includes(searchValue) ||
                genreText.includes(searchValue);

            const matchesGenre =
                selectedGenre === "all" ||
                genre === selectedGenre;

            card.style.display =
                matchesSearch && matchesGenre ? "block" : "none";

        });

    });

}


// SEARCH BUTTON

searchButton.addEventListener("click", updateMovies);


// SEARCH WHILE TYPING

searchInput.addEventListener("input", updateMovies);


// SEARCH USING ENTER

searchInput.addEventListener("keyup", function(event) {

    if (event.key === "Enter") {
        updateMovies();
    }

});


// GENRE FILTER

genreFilter.addEventListener("change", updateMovies);


// SORT MOVIES

sortMovies.addEventListener("change", updateMovies);


// MOVIE DETAILS

allMovieCards.forEach(function(card) {

    const button = card.querySelector(".details-btn");

    button.addEventListener("click", function() {

        const movieName = card.querySelector("h3").textContent;

        const movie = movies.find(function(item) {
            return item.title === movieName;
        });

        if (movie) {

            alert(
                "MOVIE DETAILS\n\n" +
                "Title: " + movie.title + "\n" +
                "Genre: " + movie.genre + "\n" +
                "Year: " + movie.year + "\n" +
                "Duration: " + movie.duration + " minutes\n" +
                "Status: " + movie.status + "\n\n" +
                movie.description
            );

        }

    });

});


console.log("MovieHub loaded successfully!");
console.log("Total movies:", movies.length);
