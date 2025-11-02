import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Spinner, Container, Alert, Badge, Modal, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = ({ showAlert, user }) => {
  const [popularMovies, setPopularMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [featuredCategories, setFeaturedCategories] = useState([]);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [userRating, setUserRating] = useState(0);
  const [userReview, setUserReview] = useState('');
  const [userRatings, setUserRatings] = useState({});

  useEffect(() => {
    fetchPopularMovies();
    setupFeaturedCategories();
    loadUserRatings();
  }, []);

  // Load user ratings from localStorage
  const loadUserRatings = () => {
    const savedRatings = localStorage.getItem('movieRatings');
    if (savedRatings) {
      setUserRatings(JSON.parse(savedRatings));
    }
  };

  // Save user ratings to localStorage
  const saveUserRatings = (ratings) => {
    localStorage.setItem('movieRatings', JSON.stringify(ratings));
    setUserRatings(ratings);
  };

  // Real online movies data with Google search links
  const onlineMovies = [
    {
      id: "avengers_endgame",
      title: "Avengers: Endgame",
      release_date: "2019",
      type: "movie",
      poster_path: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_.jpg",
      vote_average: "8.4",
      overview: "After the devastating events of Avengers: Infinity War, the universe is in ruins.",
      genre_ids: [28, 12, 878],
      googleSearch: "https://www.google.com/search?q=Avengers+Endgame+movie"
    },
    {
      id: "spider_man_no_way_home",
      title: "Spider-Man: No Way Home",
      release_date: "2021",
      type: "movie",
      poster_path: "https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNTRjYi00OGExLWE2YzgtOGRmYjAxZTU3NzBiXkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_.jpg",
      vote_average: "8.2",
      overview: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help.",
      genre_ids: [28, 12, 878],
      googleSearch: "https://www.google.com/search?q=Spider+Man+No+Way+Home+movie"
    },
    {
      id: "black_panther",
      title: "Black Panther",
      release_date: "2018",
      type: "movie",
      poster_path: "https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_.jpg",
      vote_average: "7.3",
      overview: "T'Challa, heir to the hidden but advanced kingdom of Wakanda, must step forward to lead his people into a new future.",
      genre_ids: [28, 12, 878],
      googleSearch: "https://www.google.com/search?q=Black+Panther+movie"
    },
    {
      id: "the_batman",
      title: "The Batman",
      release_date: "2022",
      type: "movie",
      poster_path: "https://m.media-amazon.com/images/M/MV5BMDdmMTBiNTYtMDIzNi00NGVlLWIzMDYtZTk3MTQ3NGQxZGEwXkEyXkFqcGdeQXVyMzMwOTU5MDk@._V1_.jpg",
      vote_average: "7.8",
      overview: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.",
      genre_ids: [80, 9648, 53],
      googleSearch: "https://www.google.com/search?q=The+Batman+2022+movie"
    },
    {
      id: "joker",
      title: "Joker",
      release_date: "2019",
      type: "movie",
      poster_path: "https://m.media-amazon.com/images/M/MV5BNGVjNWI4ZGUtNzE0MS00YTJmLWE0ZDctN2ZiYTk2YmI3NTYyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg",
      vote_average: "8.4",
      overview: "In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society.",
      genre_ids: [80, 53, 18],
      googleSearch: "https://www.google.com/search?q=Joker+2019+movie"
    },
    {
      id: "dune",
      title: "Dune",
      release_date: "2021",
      type: "movie",
      poster_path: "https://m.media-amazon.com/images/M/MV5BN2FjNmEyNWMtYzM0ZS00NjIyLTg5YzYtYThlMGVjNzE1OGViXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg",
      vote_average: "8.0",
      overview: "Feature adaptation of Frank Herbert's science fiction novel about the son of a noble family entrusted with the protection of the most valuable asset and most vital element in the galaxy.",
      genre_ids: [878, 12],
      googleSearch: "https://www.google.com/search?q=Dune+2021+movie"
    },
    {
      id: "top_gun_maverick",
      title: "Top Gun: Maverick",
      release_date: "2022",
      type: "movie",
      poster_path: "https://m.media-amazon.com/images/M/MV5BOWQwOTA1ZDQtNzk3Yi00ZmVmLWFiZGYtNjdjNThiYjJhNzRjXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg",
      vote_average: "8.2",
      overview: "After thirty years, Maverick is still pushing the envelope as a top naval aviator, but must confront ghosts of his past when he leads TOP GUN's elite graduates on a mission.",
      genre_ids: [28, 18],
      googleSearch: "https://www.google.com/search?q=Top+Gun+Maverick+movie"
    },
    {
      id: "avatar_2",
      title: "Avatar: The Way of Water",
      release_date: "2022",
      type: "movie",
      poster_path: "https://m.media-amazon.com/images/M/MV5BYjhiNjBlODctY2ZiOC00YjVlLWFlNzAtNTVhNzM1YjI1NzMxXkEyXkFqcGdeQXVyMjQxNTE1MDA@._V1_.jpg",
      vote_average: "7.6",
      overview: "Jake Sully lives with his newfound family formed on the planet of Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Na'vi race to protect their planet.",
      genre_ids: [878, 12, 14],
      googleSearch: "https://www.google.com/search?q=Avatar+The+Way+of+Water+movie"
    },
    {
      id: "oppenheimer",
      title: "Oppenheimer",
      release_date: "2023",
      type: "movie",
      poster_path: "https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_.jpg",
      vote_average: "8.3",
      overview: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
      genre_ids: [18, 36],
      googleSearch: "https://www.google.com/search?q=Oppenheimer+movie"
    },
    {
      id: "barbie",
      title: "Barbie",
      release_date: "2023",
      type: "movie",
      poster_path: "https://m.media-amazon.com/images/M/MV5BNjU3N2QxNzYtMjk1NC00MTc4LTk1NTQtMmUxNTljM2I0NDA5XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_.jpg",
      vote_average: "6.9",
      overview: "Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land. However, when they get a chance to go to the real world, they soon discover the joys and perils of living among humans.",
      genre_ids: [35, 12, 14],
      googleSearch: "https://www.google.com/search?q=Barbie+2023+movie"
    },
    {
      id: "john_wick_4",
      title: "John Wick: Chapter 4",
      release_date: "2023",
      type: "movie",
      poster_path: "https://m.media-amazon.com/images/M/MV5BMDExZGMyOTMtMDgyYi00NGIwLWJhMTEtOTdkZGFjNmZiODE4XkEyXkFqcGdeQXVyMTMxMTIwMTE0._V1_.jpg",
      vote_average: "7.7",
      overview: "John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe.",
      genre_ids: [28, 80, 53],
      googleSearch: "https://www.google.com/search?q=John+Wick+4+movie"
    },
    {
      id: "mission_impossible",
      title: "Mission: Impossible - Dead Reckoning",
      release_date: "2023",
      type: "movie",
      poster_path: "https://m.media-amazon.com/images/M/MV5BYzFiZjc1YzctMDY3Zi00NGE5LTlmNWEtN2Q3OWFjYjY1NGM2XkEyXkFqcGdeQXVyMTUyMTUzNjQ0._V1_.jpg",
      vote_average: "7.8",
      overview: "Ethan Hunt and his IMF team must track down a terrifying new weapon that threatens all of humanity if it falls into the wrong hands.",
      genre_ids: [28, 53],
      googleSearch: "https://www.google.com/search?q=Mission+Impossible+Dead+Reckoning+movie"
    }
  ];

  const fetchPopularMovies = async () => {
    try {
      setLoading(true);
      // Use online movies data directly
      setPopularMovies(onlineMovies);
    } catch (error) {
      console.error('Error fetching popular movies:', error);
      // Fallback to online movies data
      setPopularMovies(onlineMovies);
      showAlert('Showing latest online movies', 'info');
    } finally {
      setLoading(false);
    }
  };

  const setupFeaturedCategories = () => {
    const categories = [
      {
        title: "🏆 Recent Blockbusters",
        description: "Latest box office hits and popular films",
        movies: onlineMovies.filter(movie => 
          parseInt(movie.release_date) >= 2022
        )
      },
      {
        title: "🚀 Superhero Movies",
        description: "Marvel, DC, and action-packed adventures",
        movies: onlineMovies.filter(movie => 
          movie.title.includes("Avengers") || 
          movie.title.includes("Spider-Man") ||
          movie.title.includes("Black Panther") ||
          movie.title.includes("Batman")
        )
      },
      {
        title: "🎬 2023 Releases",
        description: "Brand new movies from this year",
        movies: onlineMovies.filter(movie => 
          movie.release_date === "2023"
        )
      },
      {
        title: "⭐ Highly Rated",
        description: "Movies with top ratings",
        movies: onlineMovies.filter(movie => 
          parseFloat(movie.vote_average) >= 8.0
        )
      }
    ];
    setFeaturedCategories(categories);
  };

  const renderStars = (rating, interactive = false, onStarClick = null) => {
    const stars = [];
    const numericRating = parseFloat(rating) / 2; // Convert 10-point to 5-point scale
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span 
          key={i} 
          className={i <= numericRating ? 'text-warning' : 'text-muted'}
          style={interactive ? { cursor: 'pointer', fontSize: '1.5rem' } : {}}
          onClick={interactive ? () => onStarClick(i * 2) : null}
        >
          {i <= numericRating ? '⭐' : '☆'}
        </span>
      );
    }
    return stars;
  };

  const getRatingColor = (rating) => {
    const numRating = parseFloat(rating);
    if (numRating >= 8.0) return 'success';
    if (numRating >= 7.0) return 'warning';
    return 'secondary';
  };

  const handleGoogleSearch = (movieTitle, googleSearchUrl) => {
    window.open(googleSearchUrl, '_blank');
  };

  const handleRateMovie = (movie) => {
    if (!user) {
      showAlert('Please login to rate movies', 'warning');
      return;
    }
    setSelectedMovie(movie);
    setUserRating(userRatings[movie.id]?.rating || 0);
    setUserReview(userRatings[movie.id]?.review || '');
    setShowRatingModal(true);
  };

  const handleSubmitRating = () => {
    if (!userRating) {
      showAlert('Please select a rating', 'warning');
      return;
    }

    const newRating = {
      movieId: selectedMovie.id,
      movieTitle: selectedMovie.title,
      rating: userRating,
      review: userReview,
      timestamp: new Date().toISOString(),
      userName: user.name
    };

    const updatedRatings = {
      ...userRatings,
      [selectedMovie.id]: newRating
    };

    saveUserRatings(updatedRatings);
    showAlert(`Thanks for rating ${selectedMovie.title}!`, 'success');
    setShowRatingModal(false);
    setUserRating(0);
    setUserReview('');
  };

  const getUserRating = (movieId) => {
    return userRatings[movieId]?.rating || null;
  };

  const getAverageUserRating = (movieId) => {
    // In a real app, this would calculate from all users
    const userRating = getUserRating(movieId);
    return userRating ? (parseFloat(userRating) / 2).toFixed(1) : null;
  };

  return (
    <Container>
      {/* Hero Section */}
      <div className="text-center mb-5 py-5 hero-section text-white rounded">
        <h1 className="display-4 fw-bold mb-4">
          {user ? `Welcome back, ${user.name}!` : 'Welcome to MovieSearch'}
        </h1>
        <p className="lead mb-4">
          {user 
            ? 'Rate movies, write reviews, and discover new films!'
            : 'Find the latest movies, get details, and search directly on Google!'
          }
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/search">
            <Button variant="light" size="lg" className="fw-semibold">
              🔍 Search Movies
            </Button>
          </Link>
          {user ? (
            <>
              <Button 
                variant="outline-light" 
                size="lg" 
                className="fw-semibold"
                onClick={() => window.open('https://www.google.com/search?q=latest+movies+2024', '_blank')}
              >
                🎬 Latest on Google
              </Button>
              <Link to="/my-reviews">
                <Button variant="outline-light" size="lg" className="fw-semibold">
                  📝 My Reviews
                </Button>
              </Link>
            </>
          ) : (
            <Button 
              variant="outline-light" 
              size="lg" 
              className="fw-semibold"
              onClick={() => window.open('https://www.google.com/search?q=popular+movies', '_blank')}
            >
              🌐 Search on Google
            </Button>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <Row className="mb-5">
        <Col md={3} className="text-center mb-3">
          <Card className="border-0 bg-light">
            <Card.Body>
              <h3 className="text-primary mb-1">{onlineMovies.length}</h3>
              <p className="text-muted mb-0">Latest Movies</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="text-center mb-3">
          <Card className="border-0 bg-light">
            <Card.Body>
              <h3 className="text-success mb-1">{Object.keys(userRatings).length}</h3>
              <p className="text-muted mb-0">Your Ratings</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="text-center mb-3">
          <Card className="border-0 bg-light">
            <Card.Body>
              <h3 className="text-warning mb-1">7.8+</h3>
              <p className="text-muted mb-0">Avg Rating</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="text-center mb-3">
          <Card className="border-0 bg-light">
            <Card.Body>
              <h3 className="text-info mb-1">Google</h3>
              <p className="text-muted mb-0">Direct Search</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Featured Categories */}
      {featuredCategories.map((category, index) => (
        <div key={index} className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3 className="mb-1">{category.title}</h3>
              <p className="text-muted mb-0">{category.description}</p>
            </div>
            <Button 
              variant="outline-primary" 
              size="sm"
              onClick={() => window.open('https://www.google.com/search?q=' + encodeURIComponent(category.title + ' movies'), '_blank')}
            >
              🔍 Search on Google
            </Button>
          </div>
          <Row>
            {category.movies.slice(0, 4).map((movie) => (
              <Col key={movie.id} xs={12} sm={6} md={3} className="mb-4">
                <Card className="h-100 shadow-sm movie-card">
                  <div className="position-relative">
                    <Card.Img 
                      variant="top" 
                      src={movie.poster_path}
                      alt={movie.title}
                      style={{ height: '300px', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x450/333333/FFFFFF?text=No+Image';
                      }}
                    />
                    <Badge 
                      bg={getRatingColor(movie.vote_average)}
                      className="position-absolute top-0 end-0 m-2"
                    >
                      {movie.vote_average}
                    </Badge>
                    {getUserRating(movie.id) && (
                      <Badge 
                        bg="info" 
                        className="position-absolute top-0 start-0 m-2"
                      >
                        Your: {getUserRating(movie.id)}/10
                      </Badge>
                    )}
                  </div>
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="fs-6 fw-bold" title={movie.title}>
                      {movie.title}
                    </Card.Title>
                    <Card.Text className="text-muted small">
                      {movie.release_date} • Rating: {movie.vote_average}/10
                    </Card.Text>
                    <div className="mb-2">
                      <div className="d-flex align-items-center">
                        {renderStars(movie.vote_average)}
                        <small className="ms-2 text-muted">
                          {movie.vote_average}/10
                        </small>
                      </div>
                      {getUserRating(movie.id) && (
                        <div className="d-flex align-items-center mt-1">
                          <small className="text-info">
                            <strong>Your rating:</strong> {getUserRating(movie.id)}/10
                          </small>
                        </div>
                      )}
                    </div>
                    <div className="mt-auto d-grid gap-2">
                      <Button 
                        variant="primary" 
                        size="sm"
                        onClick={() => handleGoogleSearch(movie.title, movie.googleSearch)}
                      >
                        🔍 Search on Google
                      </Button>
                      <Button 
                        variant={getUserRating(movie.id) ? "outline-success" : "outline-primary"} 
                        size="sm"
                        onClick={() => handleRateMovie(movie)}
                      >
                        {getUserRating(movie.id) ? '✏️ Update Rating' : '⭐ Rate Movie'}
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      ))}

      {/* All Popular Movies Section */}
      <div className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="mb-1">🎬 All Latest Movies</h2>
            <p className="text-muted mb-0">Rate movies and search directly on Google</p>
          </div>
          <div className="d-flex gap-2">
            <Badge bg="primary" className="fs-6">
              {popularMovies.length} Movies
            </Badge>
            {user && (
              <Badge bg="success" className="fs-6">
                {Object.keys(userRatings).length} Rated
              </Badge>
            )}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" role="status" className="me-2" />
            Loading latest movies...
          </div>
        ) : (
          <Row>
            {popularMovies.map((movie) => (
              <Col key={movie.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
                <Card className="h-100 shadow-sm movie-card">
                  <div className="position-relative">
                    <Card.Img 
                      variant="top" 
                      src={movie.poster_path}
                      alt={movie.title}
                      style={{ height: '300px', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x450/333333/FFFFFF?text=No+Image';
                      }}
                    />
                    <Badge 
                      bg={getRatingColor(movie.vote_average)}
                      className="position-absolute top-0 end-0 m-2"
                    >
                      {movie.vote_average}
                    </Badge>
                    {getUserRating(movie.id) && (
                      <Badge 
                        bg="info" 
                        className="position-absolute top-0 start-0 m-2"
                      >
                        Your: {getUserRating(movie.id)}/10
                      </Badge>
                    )}
                  </div>
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="fs-6 fw-bold" title={movie.title}>
                      {movie.title}
                    </Card.Title>
                    <Card.Text className="text-muted small">
                      {movie.release_date} • Rating: {movie.vote_average}/10
                    </Card.Text>
                    <Card.Text className="small text-muted">
                      {movie.overview.slice(0, 100)}...
                    </Card.Text>
                    <div className="mb-2">
                      <div className="d-flex align-items-center">
                        {renderStars(movie.vote_average)}
                        <small className="ms-2 text-muted">
                          {movie.vote_average}/10
                        </small>
                      </div>
                      {getUserRating(movie.id) && (
                        <div className="d-flex align-items-center mt-1">
                          <small className="text-info">
                            <strong>Your rating:</strong> {getUserRating(movie.id)}/10
                          </small>
                        </div>
                      )}
                    </div>
                    <div className="mt-auto d-grid gap-2">
                      <Button 
                        variant="primary" 
                        size="sm"
                        onClick={() => handleGoogleSearch(movie.title, movie.googleSearch)}
                      >
                        🔍 Search on Google
                      </Button>
                      <Button 
                        variant={getUserRating(movie.id) ? "outline-success" : "outline-primary"} 
                        size="sm"
                        onClick={() => handleRateMovie(movie)}
                      >
                        {getUserRating(movie.id) ? '✏️ Update Rating' : '⭐ Rate Movie'}
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>

      {/* Rating Modal */}
      <Modal show={showRatingModal} onHide={() => setShowRatingModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Rate {selectedMovie?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedMovie && (
            <div className="text-center">
              <img 
                src={selectedMovie.poster_path} 
                alt={selectedMovie.title}
                style={{ height: '200px', objectFit: 'cover', borderRadius: '8px' }}
                className="mb-3"
              />
              <h5>{selectedMovie.title}</h5>
              <p className="text-muted">{selectedMovie.release_date}</p>
              
              <div className="mb-4">
                <h6>Your Rating:</h6>
                <div className="d-flex justify-content-center mb-2">
                  {renderStars(userRating, true, setUserRating)}
                </div>
                <div className="text-warning fw-bold">
                  {userRating}/10
                </div>
              </div>

              <Form.Group className="mb-3">
                <Form.Label>Your Review (Optional)</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Share your thoughts about this movie..."
                  value={userReview}
                  onChange={(e) => setUserReview(e.target.value)}
                />
              </Form.Group>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowRatingModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmitRating}>
            Submit Rating
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Call to Action */}
      <Card className="bg-dark text-white text-center mb-5">
        <Card.Body className="py-5">
          <h3 className="mb-3">Join Our Movie Community!</h3>
          <p className="lead mb-4">
            Rate movies, write reviews, and share your opinions with other film enthusiasts!
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            {!user ? (
              <Link to="/login">
                <Button variant="primary" size="lg" className="fw-semibold">
                  👤 Login to Rate Movies
                </Button>
              </Link>
            ) : (
              <Button 
                variant="primary" 
                size="lg" 
                className="fw-semibold"
                onClick={() => window.open('https://www.google.com/search?q=latest+movies+2024+trailers', '_blank')}
              >
                🎥 Search Trailers
              </Button>
            )}
            <Button 
              variant="outline-light" 
              size="lg" 
              className="fw-semibold"
              onClick={() => window.open('https://www.google.com/search?q=upcoming+movies+2024', '_blank')}
            >
              📅 Upcoming Movies
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Home;