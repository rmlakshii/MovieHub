
import { useState } from "react";
import "./App.css";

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

function App() {

    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("all");
    const [sort, setSort] = useState("default");
    const [selectedMovie, setSelectedMovie] = useState(null);

    let filteredMovies = movies.filter((movie) => {

        const matchesSearch =
            movie.title.toLowerCase().includes(search.toLowerCase()) ||
            movie.genre.toLowerCase().includes(search.toLowerCase());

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

    return (
        <div className="app">

            <header className="navbar">
                <h1 className="logo">
                    Movie<span>Hub</span>
                </h1>

                <nav>
                    <a href="#home">Home</a>
                    <a href="#movies">Movies</a>
                    <a href="#movies">Explore</a>
                </nav>
            </header>

            <section className="hero" id="home">
                <div className="hero-content">
                    <h2>Your Next Movie Adventure Starts Here</h2>
                    <p>
                        Discover movies, explore stories and enjoy
                        the cinema experience.
                    </p>

                    <a href="#movies" className="hero-btn">
                        Explore Movies
                    </a>
                </div>
            </section>

            <main className="movies-section" id="movies">

                <h2>Explore Movies</h2>

                <div className="movie-controls">

                    <input
                        type="text"
                        placeholder="Search movies..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={genre}
                        onChange={(e) => setGenre(e.target.value)}
                    >
                        <option value="all">All Genres</option>
                        <option value="Sci-Fi">Sci-Fi</option>
                        <option value="Action">Action</option>
                        <option value="Adventure">Adventure</option>
                        <option value="Romance">Romance</option>
                    </select>

                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                    >
                        <option value="default">Default Order</option>
                        <option value="az">Name: A-Z</option>
                        <option value="newest">Newest First</option>
                    </select>

                </div>

                <p className="movie-count">
                    {filteredMovies.length} movies found
                </p>

                <div className="movie-grid">

                    {filteredMovies.map((movie) => (

                        <div className="movie-card" key={movie.id}>

                            <img
                                src={movie.image}
                                alt={movie.title}
                            />

                            <div className="movie-info">
                                <h3>{movie.title}</h3>
                                <p>{movie.genre}</p>
                                <span>{movie.year}</span>

                                <button
                                    onClick={() => setSelectedMovie(movie)}
                                >
                                    View Details
                                </button>
                            </div>

                        </div>

                    ))}

                </div>

                {filteredMovies.length === 0 && (
                    <p className="no-movies">
                        No movies found. Try another search.
                    </p>
                )}

            </main>

            {selectedMovie && (

                <div
                    className="modal"
                    onClick={() => setSelectedMovie(null)}
                >

                    <div
                        className="modal-content"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="close-button"
                            onClick={() => setSelectedMovie(null)}
                        >
                            &times;
                        </button>

                        <img
                            src={selectedMovie.image}
                            alt={selectedMovie.title}
                        />

                        <div>
                            <h2>{selectedMovie.title}</h2>
                            <p>Genre: {selectedMovie.genre}</p>
                            <p>Year: {selectedMovie.year}</p>
                            <p>{selectedMovie.description}</p>
                        </div>

                    </div>

                </div>

            )}

            <footer>
                <p>© 2026 MovieHub. All Rights Reserved.</p>
            </footer>

        </div>
    );
}

export default App;
