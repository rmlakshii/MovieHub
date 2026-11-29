
const mongoose = require("mongoose");
require("dotenv").config();

const Movie = require("./models/Movie");

const movies = [
    {
        title: "Interstellar",
        genre: "Sci-Fi",
        year: 2014,
        description: "A team travels through a wormhole to find a new home for humanity."
    },
    {
        title: "Inception",
        genre: "Action",
        year: 2010,
        description: "A skilled thief enters people's dreams to steal secrets."
    },
    {
        title: "The Matrix",
        genre: "Sci-Fi",
        year: 1999,
        description: "A computer hacker discovers the truth about his reality."
    },
    {
        title: "Avatar",
        genre: "Adventure",
        year: 2009,
        description: "A human becomes part of the world of Pandora."
    },
    {
        title: "Titanic",
        genre: "Romance",
        year: 1997,
        description: "A love story unfolds aboard the famous ocean liner."
    }
];

async function seedMovies() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await Movie.deleteMany({});
        await Movie.insertMany(movies);

        console.log("Five movies added successfully!");

    } catch (error) {
        console.error(error);
    } finally {
        await mongoose.disconnect();
    }
}

seedMovies();
