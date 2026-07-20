import { Card, Badge, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

/**
 * BookCard Component
 * Displays a single book as a Bootstrap Card with image, metadata, and action button.
 *
 * @param {Object} props
 * @param {Object} props.book - Book data object
 * @param {number|string} props.book.id - Book ID
 * @param {string} props.book.title - Book title
 * @param {string} props.book.author - Author name
 * @param {string} props.book.category - Book category
 * @param {string} props.book.publisher - Publisher name
 * @param {number} props.book.price - Book price in USD
 * @param {string} props.book.image - Cover image URL
 */
const BookCard = ({ book }) => {
  const navigate = useNavigate();
  const { id, title, author, category, publisher, price, image } = book;

  /** Fallback image if the cover URL fails to load */
  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src =
      'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&q=80';
  };

  return (
    <Card className="book-card h-100 border-0 shadow-sm overflow-hidden">
      {/* Book Cover Image */}
      <div className="book-card-img-wrapper">
        <Card.Img
          variant="top"
          src={image || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&q=80'}
          alt={`${title} cover`}
          className="book-card-img"
          onError={handleImageError}
        />

        {/* Category badge overlay */}
        <Badge bg="primary" className="book-card-badge">
          {category || 'General'}
        </Badge>
      </div>

      {/* Card Body */}
      <Card.Body className="d-flex flex-column p-3">
        {/* Title */}
        <Card.Title className="book-card-title fw-bold mb-1" title={title}>
          {title}
        </Card.Title>

        {/* Author */}
        <Card.Text className="text-muted small mb-2">
          by <span className="fw-semibold text-primary">{author}</span>
        </Card.Text>

        {/* Publisher */}
        <Card.Text className="text-muted small mb-2">
          📖 {publisher || 'Unknown Publisher'}
        </Card.Text>

        {/* Spacer pushes price and button to bottom */}
        <div className="mt-auto">
          {/* Price */}
          <div className="d-flex align-items-center justify-content-between mb-3">
            <span className="book-card-price fw-bold">
              ${Number(price).toFixed(2)}
            </span>
          </div>

          {/* View Detail Button */}
          <Button
            variant="outline-primary"
            className="w-100 rounded-pill fw-semibold"
            onClick={() => navigate(`/books/${id}`)}
          >
            View Detail 🔍
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default BookCard;
