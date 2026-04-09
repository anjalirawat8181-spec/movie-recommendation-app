const Movie = require("../models/Movie");

// GET + FILTER
exports.getMovies = async (req, res) => {
  try {
    const { rating } = req.query;

    let filter = {};
    if (rating) filter.rating = rating;

    const movies = await Movie.find(filter).sort({ rating: -1 });

    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST
exports.createMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PATCH
exports.updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(movie);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE
exports.deleteMovie = async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};