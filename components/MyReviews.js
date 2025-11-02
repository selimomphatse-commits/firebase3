import React, { useState, useEffect } from 'react';
import { Card, Button, Alert, Spinner, Row, Col, Badge, Container, Modal, Form } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const MyReviews = ({ user, showAlert }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'recent', 'high-rated', 'low-rated'
  const [sortBy, setSortBy] = useState('newest'); // 'newest', 'oldest', 'highest', 'lowest'
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [editingReview, setEditingReview] = useState(null);
  const [editForm, setEditForm] = useState({ rating: 5, comment: '' });
  const navigate = useNavigate();

  // Demo reviews data
  const demoReviews = [
    {
      id: 'review_1',
      movieId: 'tt0111161',
      movieTitle: 'The Shawshank Redemption',
      moviePoster: 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg',
      rating: 5,
      comment: 'An absolute masterpiece! The storytelling is phenomenal and the character development is incredible. One of the best movies ever made.',
      userId: user?.id || 'user_1',
      userName: user?.name || 'Movie Critic',
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15'),
      movieYear: '1994',
      movieGenre: 'Drama'
    },
    {
      id: 'review_2',
      movieId: 'tt0468569',
      movieTitle: 'The Dark Knight',
      moviePoster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg',
      rating: 4,
      comment: 'Heath Ledger\'s performance as Joker is legendary. The action sequences are thrilling and the plot keeps you engaged throughout.',
      userId: user?.id || 'user_1',
      userName: user?.name || 'Movie Critic',
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-10'),
      movieYear: '2008',
      movieGenre: 'Action, Crime, Drama'
    },
    {
      id: 'review_3',
      movieId: 'tt1375666',
      movieTitle: 'Inception',
      moviePoster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
      rating: 5,
      comment: 'Mind-bending concept executed perfectly. Christopher Nolan delivers another cinematic masterpiece that makes you think.',
      userId: user?.id || 'user_1',
      userName: user?.name || 'Movie Critic',
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-01-05'),
      movieYear: '2010',
      movieGenre: 'Action, Adventure, Sci-Fi'
    },
    {
      id: 'review_4',
      movieId: 'tt0133093',
      movieTitle: 'The Matrix',
      moviePoster: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
      rating: 3,
      comment: 'Revolutionary visual effects and interesting concept, but some parts feel dated now. Still a classic in sci-fi genre.',
      userId: user?.id || 'user_1',
      userName: user?.name || 'Movie Critic',
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
      movieYear: '1999',
      movieGenre: 'Action, Sci-Fi'
    },
    {
      id: 'review_5',
      movieId: 'tt0109830',
      movieTitle: 'Forrest Gump',
      moviePoster: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg',
      rating: 4,
      comment: 'Tom Hanks delivers an unforgettable performance. Heartwarming story that takes you through decades of American history.',
      userId: user?.id || 'user_1',
      userName: user?.name || 'Movie Critic',
      createdAt: new Date('2023-12-28'),
      updatedAt: new Date('2023-12-28'),
      movieYear: '1994',
      movieGenre: 'Drama, Romance'
    }
  ];

  useEffect(() => {
    if (user) {
      fetchUserReviews();
    }
  }, [user]);

  const fetchUserReviews = async () => {
    try {
      setLoading(true);
      // Try to fetch from API first
      const response = await axios.get(`/api/reviews/user/${user.id}`);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching user reviews:', error);
      // Fallback to demo data
      setReviews(demoReviews);
      showAlert('Using demo reviews data', 'info');
    } finally {
      setLoading(false);
    }
  };

  // Filter and sort reviews
  const filteredAndSortedReviews = reviews
    .filter(review => {
      // Search filter
      const matchesSearch = review.movieTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           review.comment.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Rating filter
      const matchesFilter = 
        filter === 'all' ||
        (filter === 'high-rated' && review.rating >= 4) ||
        (filter === 'low-rated' && review.rating <= 2) ||
        (filter === 'recent' && isRecent(review.createdAt));
      
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'highest':
          return b.rating - a.rating;
        case 'lowest':
          return a.rating - b.rating;
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

  const isRecent = (date) => {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return new Date(date) > sevenDaysAgo;
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      // Remove from local state first for immediate UI update
      setReviews(prev => prev.filter(review => review.id !== reviewId));
      
      // Try API call
      await axios.delete(`/api/reviews/${reviewId}`, {
        data: { userId: user.id }
      });
      
      showAlert('Review deleted successfully!', 'success');
    } catch (error) {
      console.error('Error deleting review:', error);
      showAlert('Review deleted (demo mode)', 'info');
    } finally {
      setShowDeleteModal(false);
      setReviewToDelete(null);
    }
  };

  const handleUpdateReview = async (reviewId, updatedData) => {
    try {
      setReviews(prev => 
        prev.map(review => 
          review.id === reviewId 
            ? { 
                ...review, 
                ...updatedData, 
                updatedAt: new Date(),
                isUpdated: true
              }
            : review
        )
      );
      
      // Try API call
      await axios.put(`/api/reviews/${reviewId}`, {
        ...updatedData,
        userId: user.id
      });
      
      showAlert('Review updated successfully!', 'success');
      setEditingReview(null);
      setEditForm({ rating: 5, comment: '' });
    } catch (error) {
      console.error('Error updating review:', error);
      showAlert('Review updated (demo mode)', 'info');
    }
  };

  const startEditReview = (review) => {
    setEditingReview(review.id);
    setEditForm({
      rating: review.rating,
      comment: review.comment
    });
  };

  const cancelEdit = () => {
    setEditingReview(null);
    setEditForm({ rating: 5, comment: '' });
  };

  const confirmDelete = (review) => {
    setReviewToDelete(review);
    setShowDeleteModal(true);
  };

  const renderStars = (rating, interactive = false, onRatingChange = null) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          className={`star ${i <= rating ? 'text-warning' : 'text-muted'} ${
            interactive ? 'interactive' : ''
          }`}
          style={{
            cursor: interactive ? 'pointer' : 'default',
            fontSize: interactive ? '1.8rem' : '1.2rem',
            marginRight: '2px'
          }}
          onClick={() => interactive && onRatingChange && onRatingChange(i)}
        >
          ⭐
        </span>
      );
    }
    return <div className="d-inline-flex">{stars}</div>;
  };

  const getRatingColor = (rating) => {
    if (rating >= 4) return 'success';
    if (rating >= 3) return 'warning';
    return 'danger';
  };

  const getReviewStats = () => {
    const total = reviews.length;
    const average = total > 0 
      ? (reviews.reduce((sum, review) => sum + review.rating, 0) / total).toFixed(1)
      : 0;
    const highRated = reviews.filter(r => r.rating >= 4).length;
    const recent = reviews.filter(r => isRecent(r.createdAt)).length;

    return { total, average, highRated, recent };
  };

  const stats = getReviewStats();

  if (!user) {
    return (
      <Container>
        <Alert variant="warning" className="text-center mt-4">
          <div className="py-4">
            <h4>🔐 Please Log In</h4>
            <p className="mb-3">You need to be logged in to view and manage your reviews.</p>
            <Link to="/login">
              <Button variant="primary" size="lg" className="me-2">
                Login to Continue
              </Button>
            </Link>
            <Link to="/search">
              <Button variant="outline-primary" size="lg">
                Browse Movies
              </Button>
            </Link>
          </div>
        </Alert>
      </Container>
    );
  }

  return (
    <Container>
      {/* Header Section */}
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold mb-3">📝 My Reviews</h1>
        <p className="lead text-muted">Manage and view all your movie reviews in one place</p>
        
        {/* Stats Cards */}
        <Row className="g-3 mb-4">
          <Col xs={6} md={3}>
            <Card className="text-center border-0 bg-primary text-white">
              <Card.Body>
                <h4 className="fw-bold mb-1">{stats.total}</h4>
                <small>Total Reviews</small>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={6} md={3}>
            <Card className="text-center border-0 bg-success text-white">
              <Card.Body>
                <h4 className="fw-bold mb-1">{stats.average}</h4>
                <small>Average Rating</small>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={6} md={3}>
            <Card className="text-center border-0 bg-warning text-dark">
              <Card.Body>
                <h4 className="fw-bold mb-1">{stats.highRated}</h4>
                <small>High Rated (4+ stars)</small>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={6} md={3}>
            <Card className="text-center border-0 bg-info text-white">
              <Card.Body>
                <h4 className="fw-bold mb-1">{stats.recent}</h4>
                <small>Recent (7 days)</small>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>

      {/* Filters and Search */}
      <Card className="mb-4 shadow-sm">
        <Card.Body>
          <Row className="g-3 align-items-end">
            <Col md={4}>
              <Form.Label className="fw-semibold">Search Reviews</Form.Label>
              <Form.Control
                type="text"
                placeholder="Search by movie title or review content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Col>
            <Col md={3}>
              <Form.Label className="fw-semibold">Filter by</Form.Label>
              <Form.Select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Reviews</option>
                <option value="recent">Recent Reviews</option>
                <option value="high-rated">High Rated (4-5 stars)</option>
                <option value="low-rated">Low Rated (1-2 stars)</option>
              </Form.Select>
            </Col>
            <Col md={3}>
              <Form.Label className="fw-semibold">Sort by</Form.Label>
              <Form.Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Rated</option>
                <option value="lowest">Lowest Rated</option>
              </Form.Select>
            </Col>
            <Col md={2}>
              <div className="d-grid">
                <Button 
                  variant="outline-primary"
                  onClick={() => navigate('/search')}
                >
                  🔍 Find Movies
                </Button>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" role="status" className="me-2" />
          Loading your reviews...
        </div>
      ) : filteredAndSortedReviews.length === 0 ? (
        <Card className="text-center py-5">
          <Card.Body>
            <div className="py-4">
              <h4 className="text-muted mb-3">
                {searchTerm || filter !== 'all' ? 'No matching reviews found' : 'No reviews yet'}
              </h4>
              <p className="text-muted mb-4">
                {searchTerm || filter !== 'all' 
                  ? 'Try adjusting your search or filter criteria'
                  : 'Start sharing your thoughts on movies you\'ve watched!'
                }
              </p>
              <div className="d-flex gap-2 justify-content-center flex-wrap">
                <Button 
                  variant="primary" 
                  onClick={() => {
                    setSearchTerm('');
                    setFilter('all');
                    setSortBy('newest');
                  }}
                >
                  {searchTerm || filter !== 'all' ? 'Clear Filters' : 'Browse Movies'}
                </Button>
                <Link to="/search">
                  <Button variant="outline-primary">
                    🔍 Search Movies
                  </Button>
                </Link>
              </div>
            </div>
          </Card.Body>
        </Card>
      ) : (
        <>
          {/* Results Count */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="text-muted">
              Showing {filteredAndSortedReviews.length} of {reviews.length} reviews
            </span>
            <Badge bg="light" text="dark" className="fs-6">
              {searchTerm && `Search: "${searchTerm}"`}
              {filter !== 'all' && ` • Filter: ${filter}`}
              {` • Sorted: ${sortBy}`}
            </Badge>
          </div>

          {/* Reviews List */}
          <Row>
            {filteredAndSortedReviews.map((review) => (
              <Col key={review.id} xs={12} className="mb-4">
                <Card className="h-100 shadow-sm border-0">
                  <Card.Body className="p-4">
                    <Row className="g-3">
                      {/* Movie Poster */}
                      <Col xs={12} md={2}>
                        <Link to={`/movie/${review.movieId}`}>
                          <Card.Img
                            variant="top"
                            src={review.moviePoster || 'https://via.placeholder.com/200x300/333333/FFFFFF?text=No+Image'}
                            alt={review.movieTitle}
                            style={{ height: '200px', objectFit: 'cover', cursor: 'pointer' }}
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/200x300/333333/FFFFFF?text=No+Image';
                            }}
                          />
                        </Link>
                      </Col>

                      {/* Review Content */}
                      <Col xs={12} md={8}>
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <div>
                            <Link 
                              to={`/movie/${review.movieId}`}
                              className="text-decoration-none"
                            >
                              <h5 className="mb-1 text-dark">{review.movieTitle}</h5>
                            </Link>
                            <div className="d-flex align-items-center gap-2 mb-2">
                              <Badge bg="outline-secondary" text="dark" className="border">
                                {review.movieYear}
                              </Badge>
                              {review.movieGenre && (
                                <Badge bg="outline-info" text="dark" className="border">
                                  {review.movieGenre.split(',')[0]}
                                </Badge>
                              )}
                              {review.isUpdated && (
                                <Badge bg="warning" text="dark">
                                  Edited
                                </Badge>
                              )}
                            </div>
                          </div>
                          <Badge bg={getRatingColor(review.rating)} className="fs-6">
                            {review.rating}/5
                          </Badge>
                        </div>

                        {/* Rating Stars */}
                        <div className="mb-3">
                          {renderStars(review.rating)}
                        </div>

                        {/* Review Comment */}
                        {editingReview === review.id ? (
                          <Form.Group className="mb-3">
                            <Form.Label className="fw-semibold">Edit Your Review</Form.Label>
                            <div className="mb-3">
                              <Form.Label>Rating: {editForm.rating} stars</Form.Label>
                              <div>
                                {renderStars(editForm.rating, true, (rating) => 
                                  setEditForm({...editForm, rating})
                                )}
                              </div>
                            </div>
                            <Form.Control
                              as="textarea"
                              rows={3}
                              value={editForm.comment}
                              onChange={(e) => setEditForm({...editForm, comment: e.target.value})}
                              placeholder="Share your thoughts about this movie..."
                            />
                            <div className="d-flex gap-2 mt-3">
                              <Button 
                                variant="primary" 
                                size="sm"
                                onClick={() => handleUpdateReview(review.id, editForm)}
                              >
                                Save Changes
                              </Button>
                              <Button 
                                variant="outline-secondary" 
                                size="sm"
                                onClick={cancelEdit}
                              >
                                Cancel
                              </Button>
                            </div>
                          </Form.Group>
                        ) : (
                          <>
                            {review.comment && (
                              <p className="text-dark mb-3" style={{ lineHeight: '1.6' }}>
                                {review.comment}
                              </p>
                            )}
                            <small className="text-muted">
                              Reviewed on {new Date(review.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                              {review.updatedAt && review.updatedAt !== review.createdAt && (
                                <span> • Updated on {new Date(review.updatedAt).toLocaleDateString()}</span>
                              )}
                            </small>
                          </>
                        )}
                      </Col>

                      {/* Actions */}
                      <Col xs={12} md={2}>
                        <div className="d-flex flex-column gap-2 h-100">
                          <Link to={`/movie/${review.movieId}`}>
                            <Button variant="outline-primary" size="sm" className="w-100">
                              View Movie
                            </Button>
                          </Link>
                          {editingReview !== review.id && (
                            <>
                              <Button
                                variant="outline-warning"
                                size="sm"
                                className="w-100"
                                onClick={() => startEditReview(review)}
                              >
                                ✏️ Edit
                              </Button>
                              <Button
                                variant="outline-danger"
                                size="sm"
                                className="w-100"
                                onClick={() => confirmDelete(review)}
                              >
                                🗑️ Delete
                              </Button>
                            </>
                          )}
                        </div>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to delete your review for:</p>
          <h6 className="text-center text-danger mb-3">
            "{reviewToDelete?.movieTitle}"
          </h6>
          <p className="text-muted text-center">
            This action cannot be undone.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="danger" 
            onClick={() => handleDeleteReview(reviewToDelete?.id)}
          >
            Yes, Delete Review
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default MyReviews;