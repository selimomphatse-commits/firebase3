import React, { useState } from 'react';
import { Card, Form, Button, Alert, Row, Col, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Login = ({ onLogin, showAlert, user }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.email || !formData.password) {
      showAlert('Please fill in all fields', 'warning');
      return;
    }

    setLoading(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create user object with proper structure matching your app
      const user = {
        id: 'user_' + Math.random().toString(36).substr(2, 9),
        name: formData.email.split('@')[0] || 'Movie Enthusiast',
        email: formData.email,
        loginTime: new Date().toISOString(),
        reviewCount: 0,
        favoriteGenres: ['Action', 'Drama', 'Comedy'],
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.email.split('@')[0])}&background=6366f1&color=fff&size=128`
      };
      
      // Call the parent login function
      onLogin(user);
      showAlert(`Welcome back, ${user.name}!`, 'success');
      setLoginSuccess(true);
      
    } catch (error) {
      console.error('Login error:', error);
      showAlert('Login failed. Please try again.', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (userType = 'default') => {
    const demoUsers = {
      critic: {
        id: 'demo_critic_1',
        name: 'Movie Critic',
        email: 'critic@moviereview.com',
        loginTime: new Date().toISOString(),
        reviewCount: 47,
        favoriteGenres: ['Drama', 'Thriller', 'Documentary'],
        avatar: 'https://ui-avatars.com/api/?name=Movie+Critic&background=10b981&color=fff&size=128'
      },
      buff: {
        id: 'demo_buff_1',
        name: 'Film Buff',
        email: 'filmbuff@moviereview.com',
        loginTime: new Date().toISOString(),
        reviewCount: 23,
        favoriteGenres: ['Action', 'Sci-Fi', 'Adventure'],
        avatar: 'https://ui-avatars.com/api/?name=Film+Buff&background=8b5cf6&color=fff&size=128'
      },
      cinephile: {
        id: 'demo_cinephile_1',
        name: 'Cinema Lover',
        email: 'cinema@moviereview.com',
        loginTime: new Date().toISOString(),
        reviewCount: 15,
        favoriteGenres: ['Romance', 'Comedy', 'Drama'],
        avatar: 'https://ui-avatars.com/api/?name=Cinema+Lover&background=f59e0b&color=000&size=128'
      },
      default: {
        id: 'demo_user_1',
        name: 'Movie Explorer',
        email: 'demo@moviereview.com',
        loginTime: new Date().toISOString(),
        reviewCount: 8,
        favoriteGenres: ['All Genres'],
        avatar: 'https://ui-avatars.com/api/?name=Movie+Explorer&background=6366f1&color=fff&size=128'
      }
    };
    
    const selectedUser = demoUsers[userType] || demoUsers.default;
    onLogin(selectedUser);
    showAlert(`Welcome, ${selectedUser.name}! Demo login successful.`, 'success');
    setLoginSuccess(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogout = () => {
    setLoginSuccess(false);
    setFormData({ email: '', password: '' });
    // Note: Actual logout would be handled by parent component
  };

  // If user is logged in, show success message and options
  if (user || loginSuccess) {
    const currentUser = user || {
      name: formData.email.split('@')[0] || 'User',
      email: formData.email
    };

    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6} xl={5}>
            <div className="text-center mb-5">
              <h1 className="display-5 fw-bold mb-3 gradient-text">🎉 Login Successful!</h1>
              <p className="lead text-muted">You're now signed in to MovieReview</p>
            </div>

            <Card className="shadow-lg border-0 movie-card">
              <Card.Body className="p-5 text-center">
                <div className="mb-4">
                  <img 
                    src={currentUser.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=6366f1&color=fff&size=128`}
                    alt={currentUser.name}
                    className="rounded-circle mb-3"
                    style={{ width: '100px', height: '100px' }}
                  />
                  <h3 className="fw-bold mb-2">{currentUser.name}</h3>
                  <p className="text-muted mb-4">{currentUser.email}</p>
                </div>

                <Alert variant="success" className="mb-4">
                  <strong>✅ Successfully logged in!</strong>
                  <div className="mt-2">
                    You can now access all features of MovieReview.
                  </div>
                </Alert>

                <div className="d-grid gap-3">
                  <Link to="/" className="btn btn-primary btn-lg py-3">
                    <span className="me-2">🏠</span>
                    Go to Homepage
                  </Link>
                  
                  <Link to="/search" className="btn btn-outline-primary btn-lg py-3">
                    <span className="me-2">🔍</span>
                    Search Movies
                  </Link>

                  <Link to="/profile" className="btn btn-outline-secondary btn-lg py-3">
                    <span className="me-2">👤</span>
                    View My Profile
                  </Link>

                  <div className="mt-4 pt-3 border-top">
                    <p className="text-muted mb-3">
                      Want to try a different account?
                    </p>
                    <Button 
                      variant="outline-light" 
                      onClick={handleLogout}
                      className="text-dark"
                    >
                      <span className="me-2">🔄</span>
                      Switch Account
                    </Button>
                  </div>
                </div>
              </Card.Body>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-4 border-0 bg-light">
              <Card.Body className="p-4">
                <h6 className="fw-semibold mb-3 text-center">🚀 Quick Actions:</h6>
                <Row>
                  <Col md={6}>
                    <div className="d-flex align-items-center mb-3">
                      <span className="me-3 text-primary">⭐</span>
                      <div>
                        <strong>Rate Movies</strong>
                        <div className="text-muted small">Share your ratings</div>
                      </div>
                    </div>
                    <div className="d-flex align-items-center">
                      <span className="me-3 text-success">📝</span>
                      <div>
                        <strong>Write Reviews</strong>
                        <div className="text-muted small">Post your thoughts</div>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="d-flex align-items-center mb-3">
                      <span className="me-3 text-warning">❤️</span>
                      <div>
                        <strong>Save Favorites</strong>
                        <div className="text-muted small">Build your collection</div>
                      </div>
                    </div>
                    <div className="d-flex align-items-center">
                      <span className="me-3 text-info">👥</span>
                      <div>
                        <strong>Join Community</strong>
                        <div className="text-muted small">Connect with others</div>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }

  // Original login form (shown when not logged in)
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6} xl={5}>
          <div className="text-center mb-5">
            <h1 className="display-5 fw-bold mb-3 gradient-text">🎬 Welcome Back</h1>
            <p className="lead text-muted">Sign in to access your movie reviews and personalized recommendations</p>
          </div>

          <Card className="shadow-lg border-0 movie-card">
            <Card.Body className="p-5">
              {/* Demo Accounts Quick Access */}
              <div className="mb-4">
                <h6 className="text-muted mb-3">Quick Demo Access:</h6>
                <div className="row g-2">
                  <div className="col-6">
                    <Button 
                      variant="outline-primary" 
                      onClick={() => handleDemoLogin('critic')}
                      className="w-100 d-flex align-items-center justify-content-center"
                      size="sm"
                    >
                      <span className="me-2">⭐</span>
                      Critic
                    </Button>
                  </div>
                  <div className="col-6">
                    <Button 
                      variant="outline-success" 
                      onClick={() => handleDemoLogin('buff')}
                      className="w-100 d-flex align-items-center justify-content-center"
                      size="sm"
                    >
                      <span className="me-2">🎬</span>
                      Film Buff
                    </Button>
                  </div>
                  <div className="col-6">
                    <Button 
                      variant="outline-warning" 
                      onClick={() => handleDemoLogin('cinephile')}
                      className="w-100 d-flex align-items-center justify-content-center"
                      size="sm"
                    >
                      <span className="me-2">❤️</span>
                      Cinephile
                    </Button>
                  </div>
                  <div className="col-6">
                    <Button 
                      variant="outline-info" 
                      onClick={() => handleDemoLogin('default')}
                      className="w-100 d-flex align-items-center justify-content-center"
                      size="sm"
                    >
                      <span className="me-2">🚀</span>
                      Explorer
                    </Button>
                  </div>
                </div>
              </div>

              <div className="position-relative my-4">
                <hr className="my-4" />
                <span className="position-absolute top-50 start-50 translate-middle bg-dark px-3 text-muted small">
                  or sign in with email
                </span>
              </div>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">📧 Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="py-3"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">🔒 Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className="py-3"
                  />
                  <Form.Text className="text-muted">
                    💡 For demo purposes, any email and password combination will work
                  </Form.Text>
                </Form.Group>

                <div className="d-grid">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    size="lg"
                    disabled={loading}
                    className="fw-semibold py-3"
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Signing In...
                      </>
                    ) : (
                      <>
                        <span className="me-2">🎭</span>
                        Sign In to MovieReview
                      </>
                    )}
                  </Button>
                </div>
              </Form>

              <div className="text-center mt-4 pt-3 border-top">
                <p className="text-muted mb-3">
                  New to MovieReview? No account needed for demo!
                </p>
                <div className="d-flex gap-2 justify-content-center">
                  <Link to="/" className="btn btn-outline-secondary">
                    <span className="me-2">🏠</span>
                    Continue as Guest
                  </Link>
                  <Button 
                    variant="outline-light" 
                    onClick={handleDemoLogin}
                    className="text-dark"
                  >
                    <span className="me-2">👤</span>
                    Quick Demo
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Features List */}
          <Card className="mt-4 border-0 bg-light">
            <Card.Body className="p-4">
              <h6 className="fw-semibold mb-3 text-center">🎯 What You Get with MovieReview:</h6>
              <Row>
                <Col md={6}>
                  <div className="d-flex align-items-center mb-3">
                    <span className="me-3 text-primary">🔍</span>
                    <div>
                      <strong>Smart Search</strong>
                      <div className="text-muted small">Find movies by title, genre, or actor</div>
                    </div>
                  </div>
                  <div className="d-flex align-items-center mb-3">
                    <span className="me-3 text-success">⭐</span>
                    <div>
                      <strong>Rate & Review</strong>
                      <div className="text-muted small">Share your thoughts on any movie</div>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="me-3 text-warning">📊</span>
                    <div>
                      <strong>Personal Stats</strong>
                      <div className="text-muted small">Track your viewing history</div>
                    </div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="d-flex align-items-center mb-3">
                    <span className="me-3 text-info">🎭</span>
                    <div>
                      <strong>Discover</strong>
                      <div className="text-muted small">Get personalized recommendations</div>
                    </div>
                  </div>
                  <div className="d-flex align-items-center mb-3">
                    <span className="me-3 text-danger">❤️</span>
                    <div>
                      <strong>Favorites</strong>
                      <div className="text-muted small">Save your beloved movies</div>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="me-3 text-purple">👥</span>
                    <div>
                      <strong>Community</strong>
                      <div className="text-muted small">Connect with fellow movie lovers</div>
                    </div>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Demo Instructions */}
          <Card className="mt-3 border-0 bg-dark text-light">
            <Card.Body className="p-3 text-center">
              <small>
                <strong>💡 Demo Tip:</strong> Use any email/password or click demo buttons above
              </small>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;