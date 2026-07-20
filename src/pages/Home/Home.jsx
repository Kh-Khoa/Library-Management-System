import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Button, Row, Col, Card, Badge, Spinner } from 'react-bootstrap';
import Layout from '../../components/Layout/Layout';
import BookCard from '../../components/BookCard/BookCard';
import api from '../../services/api';
import '../../pages/BookList/BookList.css';

// Featured books list for Home page (original — by Member 1)
const FEATURED_BOOKS = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Classic Literature',
    coverUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&q=80',
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    category: 'Fiction',
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&q=80',
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    category: 'Dystopian',
    coverUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&q=80',
  },
];

/**
 * Home Page
 * Displays hero section, featured books collection, and latest books from API.
 *
 * Improved by Member 2:
 *   - Added "Latest Books" section that fetches the first 4 books from API
 *   - Added "View All Books" button navigating to /books
 */
function Home() {
  const navigate = useNavigate();

  // --- Latest books from API (added by Member 2) ---
  const [latestBooks, setLatestBooks] = useState([]);
  const [loadingLatest, setLoadingLatest] = useState(true);

  useEffect(() => {
    let isMounted = true;

    api
      .get('/books')
      .then((response) => {
        if (isMounted) {
          // Take only the first 4 books
          setLatestBooks(response.data.slice(0, 4));
        }
      })
      .catch(() => {
        // Silently fail — the section simply won't render
        if (isMounted) {
          setLatestBooks([]);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoadingLatest(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Layout>
      {/* Hero Section (original — Member 1) */}
      <section className="hero-section">
        <Container>
          <h1>📚 Welcome to Library Management</h1>
          <p>
            Discover, organize, and manage your book collection effortlessly.
            Your personal digital library awaits.
          </p>
          <Button
            className="hero-btn"
            size="lg"
            onClick={() => navigate('/books')}
          >
            Browse All Books →
          </Button>
        </Container>
      </section>

      {/* Featured Books Section (original — Member 1) */}
      <section className="py-5 bg-light">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold">📖 Featured Books</h2>
            <p className="text-muted">Discover our curated book collection and view full details</p>
          </div>

          <Row className="g-4 justify-content-center">
            {FEATURED_BOOKS.map((book) => (
              <Col key={book.id} md={4} sm={6}>
                <Card className="h-100 shadow-sm border-0 hover-lift text-center overflow-hidden">
                  <div style={{ height: '220px', overflow: 'hidden' }}>
                    <Card.Img
                      variant="top"
                      src={book.coverUrl}
                      alt={book.title}
                      style={{ height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <Card.Body className="d-flex flex-column justify-content-between p-4">
                    <div>
                      <Badge bg="primary" className="mb-2 px-3 py-2">
                        {book.category}
                      </Badge>
                      <Card.Title className="fw-bold fs-5 mt-1">{book.title}</Card.Title>
                      <Card.Text className="text-muted small">by {book.author}</Card.Text>
                    </div>
                    <Button
                      variant="outline-primary"
                      className="mt-3 rounded-pill fw-semibold"
                      onClick={() => navigate(`/books/${book.id}`)}
                    >
                      View Detail 🔍
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ===== Latest Books Section (added by Member 2) ===== */}
      <section className="latest-books-section">
        <Container>
          <div className="text-center mb-5">
            <h2 className="section-heading fw-bold">📚 Latest Books</h2>
            <p className="section-subheading text-muted">
              Fresh additions to our library collection
            </p>
          </div>

          {/* Loading state */}
          {loadingLatest && (
            <div className="text-center py-4">
              <Spinner animation="border" variant="primary" />
              <p className="mt-2 text-muted">Loading latest books...</p>
            </div>
          )}

          {/* Book cards grid — only first 4 books */}
          {!loadingLatest && latestBooks.length > 0 && (
            <>
              <Row className="g-4 justify-content-center">
                {latestBooks.map((book) => (
                  <Col key={book.id} xl={3} lg={3} md={6} sm={6} xs={12}>
                    <BookCard book={book} />
                  </Col>
                ))}
              </Row>

              {/* View All Books button */}
              <div className="text-center mt-5">
                <Button
                  variant="primary"
                  size="lg"
                  className="rounded-pill px-5 fw-semibold shadow-sm"
                  onClick={() => navigate('/books')}
                >
                  View All Books 📖
                </Button>
              </div>
            </>
          )}

          {/* Empty state — server offline, show nothing intrusive */}
          {!loadingLatest && latestBooks.length === 0 && (
            <div className="text-center py-4">
              <p className="text-muted">
                Unable to load latest books. Please check if the server is running.
              </p>
              <Button
                variant="outline-primary"
                className="rounded-pill px-4"
                onClick={() => navigate('/books')}
              >
                Go to Book List →
              </Button>
            </div>
          )}
        </Container>
      </section>
    </Layout>
  );
}

export default Home;
