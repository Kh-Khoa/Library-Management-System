import { useState, useEffect } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import Layout from '../../components/Layout/Layout';
import BookCard from '../../components/BookCard/BookCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import CategoryFilter from '../../components/CategoryFilter/CategoryFilter';
import Loading from '../../components/Loading/Loading';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import EmptyState from '../../components/EmptyState/EmptyState';
import api from '../../services/api';
import './BookList.css';

/**
 * Sort options for the book list.
 * Each option has a value (used in state) and a display label.
 */
const SORT_OPTIONS = [
  { value: 'default', label: '📊 Default' },
  { value: 'title-asc', label: '🔤 Title A → Z' },
  { value: 'title-desc', label: '🔤 Title Z → A' },
  { value: 'price-asc', label: '💰 Price Low → High' },
  { value: 'price-desc', label: '💰 Price High → Low' },
];

/**
 * BookList Page Component (Member 2)
 *
 * Fetches all books from the API and provides:
 * - Search by title or author (live filtering)
 * - Category filter dropdown
 * - Sort dropdown (title / price)
 * - Responsive card grid (4 / 2 / 1 columns)
 * - Loading, error, and empty states
 */
const BookList = () => {
  // --- State ---
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('default');

  // --- Fetch books on mount ---
  useEffect(() => {
    fetchBooks();
  }, []);

  /**
   * Fetches the full book list from GET /books.
   * Handles loading and error states.
   */
  const fetchBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/books');
      setBooks(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          'Unable to load books. Please check if the server is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  // --- Filtering Logic ---
  const filteredBooks = books
    .filter((book) => {
      // Search: match title OR author (case-insensitive)
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term);

      // Category: "All" means no filter
      const matchesCategory =
        selectedCategory === 'All' || book.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      // Sort based on selected option
      switch (sortOption) {
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        case 'price-asc':
          return Number(a.price) - Number(b.price);
        case 'price-desc':
          return Number(b.price) - Number(a.price);
        default:
          return 0;
      }
    });

  // --- Helper: check if any filters are active ---
  const hasActiveFilters =
    searchTerm.trim() !== '' || selectedCategory !== 'All';

  // --- Clear all filters ---
  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSortOption('default');
  };

  return (
    <Layout>
      {/* ===== Page Header ===== */}
      <section className="book-list-header">
        <Container>
          <h1>📖 Book Collection</h1>
          <p>
            Browse, search, and discover books in our library. Use the filters
            below to find exactly what you're looking for.
          </p>
        </Container>
      </section>

      {/* ===== Controls Bar (Search + Filter + Sort) ===== */}
      {!loading && !error && books.length > 0 && (
        <section className="book-list-controls">
          <Container>
            <Row className="g-3 align-items-center">
              {/* Search */}
              <Col lg={5} md={12}>
                <SearchBar
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                />
              </Col>

              {/* Category Filter */}
              <Col lg={3} md={6} sm={6}>
                <CategoryFilter
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                />
              </Col>

              {/* Sort Dropdown */}
              <Col lg={3} md={6} sm={6}>
                <Form.Select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  aria-label="Sort books"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Form.Select>
              </Col>

              {/* Results Count */}
              <Col lg={1} md={12} className="text-lg-end">
                <span className="results-info">
                  <strong>{filteredBooks.length}</strong>{' '}
                  {filteredBooks.length === 1 ? 'book' : 'books'}
                </span>
              </Col>
            </Row>

            {/* Active filter indicators */}
            {hasActiveFilters && (
              <div className="d-flex flex-wrap align-items-center gap-2 mt-3">
                <span className="text-muted small fw-semibold">
                  Active Filters:
                </span>

                {searchTerm.trim() !== '' && (
                  <span className="active-filter-badge">
                    🔍 "{searchTerm}"
                    <button
                      className="clear-btn"
                      onClick={() => setSearchTerm('')}
                      title="Clear search"
                    >
                      ×
                    </button>
                  </span>
                )}

                {selectedCategory !== 'All' && (
                  <span className="active-filter-badge">
                    📂 {selectedCategory}
                    <button
                      className="clear-btn"
                      onClick={() => setSelectedCategory('All')}
                      title="Clear category filter"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
            )}
          </Container>
        </section>
      )}

      {/* ===== Main Content ===== */}
      <section className="py-4">
        <Container>
          {/* Loading State */}
          {loading && <Loading message="Loading books..." />}

          {/* Error State */}
          {!loading && error && (
            <ErrorMessage message={error} onRetry={fetchBooks} />
          )}

          {/* Empty State — no books in the database at all */}
          {!loading && !error && books.length === 0 && (
            <EmptyState
              title="Library is Empty"
              message="There are no books in the library yet. Add some books to get started!"
            />
          )}

          {/* Empty State — filters produced no results */}
          {!loading &&
            !error &&
            books.length > 0 &&
            filteredBooks.length === 0 && (
              <EmptyState
                isFiltered
                onClearFilters={handleClearFilters}
              />
            )}

          {/* Book Grid */}
          {!loading && !error && filteredBooks.length > 0 && (
            <Row className="g-4">
              {filteredBooks.map((book) => (
                <Col key={book.id} xl={3} lg={3} md={6} sm={6} xs={12}>
                  <BookCard book={book} />
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>
    </Layout>
  );
};

export default BookList;
