
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Movie = require("./models/Movie");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to MovieHub API!");
});

// Get all movies from MongoDB
app.get("/api/movies", async (req, res) => {
    try {
        const movies = await Movie.find();

        res.json(movies.map(movie => ({
            id: movie._id.toString(),
            title: movie.title,
            genre: movie.genre,
            year: movie.year,
            image: movie.image,
            description: movie.description
        })));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get one movie
app.get("/api/movies/:id", async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        res.json(movie);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Add a movie
app.post("/api/movies", async (req, res) => {
    try {
        const movie = new Movie(req.body);
        const savedMovie = await movie.save();

        res.status(201).json(savedMovie);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update a movie
app.put("/api/movies/:id", async (req, res) => {
    try {
        const updatedMovie = await Movie.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedMovie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        res.json(updatedMovie);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete a movie
app.delete("/api/movies/:id", async (req, res) => {
    try {
        const deletedMovie = await Movie.findByIdAndDelete(
            req.params.id
        );

        if (!deletedMovie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        res.json({ message: "Movie deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Connect MongoDB before starting server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`MovieHub backend running on port ${PORT}`);
        });
    })
    .catch(error => {
        console.error("MongoDB connection failed:", error.message);
    });
