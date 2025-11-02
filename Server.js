const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:3002'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enhanced mock movie data for development - RETURN ARRAY DIRECTLY
const mockMovies = [
  {
    id: 1,
    title: "The Avengers",
    poster_path: "/cezWGskPY5x7GaglTTRN4Fugfb8.jpg",
    release_date: "2012-05-04",
    vote_average: 7.9,
    overview: "Earth's mightiest heroes must come together and learn to fight as a team.",
    genre_ids: [28, 12, 878]
  },
  {
    id: 2,
    title: "Inception",
    poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    release_date: "2010-07-16",
    vote_average: 8.4,
    overview: "A thief who steals corporate secrets through dream-sharing technology.",
    genre_ids: [28, 878, 9648]
  },
  {
    id: 3,
    title: "The Dark Knight",
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    release_date: "2008-07-18",
    vote_average: 9.0,
    overview: "Batman faces the Joker, a criminal mastermind seeking to undermine order in Gotham.",
    genre_ids: [28, 80, 18]
  },
  {
    id: 4,
    title: "Pulp Fiction",
    poster_path: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    release_date: "1994-09-10",
    vote_average: 8.9,
    overview: "The lives of two mob hitmen, a boxer, and others intertwine in four tales of violence.",
    genre_ids: [80, 53]
  },
  {
    id: 5,
    title: "Forrest Gump",
    poster_path: "/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    release_date: "1994-06-23",
    vote_average: 8.8,
    overview: "The presidencies of Kennedy and Johnson through the eyes of an Alabama man.",
    genre_ids: [35, 18, 10749]
  }
];

// Routes - RETURN ARRAY DIRECTLY
app.get('/api/movies/popular', (req, res) => {
  console.log('GET /api/movies/popular - Returning mock data');
  try {
    // Return array directly - this is what frontend expects
    res.json(mockMovies);
  } catch (error) {
    console.error('Error in /api/movies/popular:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

app.get('/api/movies/search', (req, res) => {
  try {
    const { query } = req.query;
    console.log(`GET /api/movies/search - Query: ${query}`);
    
    if (!query || query.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        error: 'Query parameter is required' 
      });
    }

    const filteredMovies = mockMovies.filter(movie =>
      movie.title.toLowerCase().includes(query.toLowerCase().trim())
    );

    // Return array directly
    res.json(filteredMovies);
  } catch (error) {
    console.error('Error in /api/movies/search:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

app.get('/api/movies/:id', (req, res) => {
  try {
    const movieId = parseInt(req.params.id);
    console.log(`GET /api/movies/${movieId}`);
    
    if (isNaN(movieId)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid movie ID' 
      });
    }
    
    const movie = mockMovies.find(m => m.id === movieId);
    
    if (movie) {
      res.json(movie);
    } else {
      res.status(404).json({ 
        success: false, 
        error: 'Movie not found' 
      });
    }
  } catch (error) {
    console.error('Error in /api/movies/:id:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running!',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: '🎬 Movie Review Backend Server is running!',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: [
      'GET /api/movies/popular - Get popular movies',
      'GET /api/movies/search?query= - Search movies',
      'GET /api/movies/:id - Get movie by ID',
      'GET /api/health - Health check'
    ]
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({ 
    success: false,
    error: 'Internal server error',
    message: error.message 
  });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false,
    error: 'Route not found',
    path: req.originalUrl 
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
  console.log(`📍 Local: http://localhost:${PORT}`);
  console.log(`🎬 Movies API: http://localhost:${PORT}/api/movies/popular`);
  console.log(`❤️  Health: http://localhost:${PORT}/api/health`);
});