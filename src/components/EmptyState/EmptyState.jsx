import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

/**
 * EmptyState Component
 * Displays a friendly message when no books match the current filters,
 * or when the library has no books at all.
 *
 * @param {Object} props
 * @param {string} [props.title='No Books Found'] - Heading text
 * @param {string} [props.message] - Description text
 * @param {boolean} [props.isFiltered=false] - Whether the empty state is due to active filters
 * @param {Function} [props.onClearFilters] - Callback to clear all filters
 */
const EmptyState = ({
  title = 'No Books Found',
  message = 'There are no books in the library yet. Check back later!',
  isFiltered = false,
  onClearFilters,
}) => {
  const navigate = useNavigate();

  return (
    <div className="text-center py-5 my-4 bg-white rounded-4 shadow-sm p-4">
      <div className="mb-3" style={{ fontSize: '4.5rem' }}>
        {isFiltered ? '🔍' : '📭'}
      </div>

      <h3 className="fw-bold text-dark mb-2">{title}</h3>

      <p
        className="text-muted mb-4 mx-auto"
        style={{ maxWidth: '450px' }}
      >
        {isFiltered
          ? 'No books match your current search or filter. Try adjusting your criteria.'
          : message}
      </p>

      {/* Show "Clear Filters" if empty state is from filtering */}
      {isFiltered && onClearFilters ? (
        <Button
          variant="primary"
          size="lg"
          onClick={onClearFilters}
          className="rounded-pill px-4 shadow-sm fw-semibold"
        >
          🔄 Clear All Filters
        </Button>
      ) : (
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate('/')}
          className="rounded-pill px-4 shadow-sm fw-semibold"
        >
          🏠 Back to Home
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
