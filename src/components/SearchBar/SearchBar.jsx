import { Form, InputGroup } from 'react-bootstrap';

/**
 * SearchBar Component
 * Input field for searching books by title or author.
 * Updates the parent state on every keystroke (controlled component).
 *
 * @param {Object} props
 * @param {string} props.searchTerm - Current search value
 * @param {Function} props.onSearchChange - Callback receiving the new search string
 */
const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <InputGroup>
      <InputGroup.Text className="bg-white border-end-0">
        🔍
      </InputGroup.Text>
      <Form.Control
        type="text"
        placeholder="Search by title or author..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="border-start-0 shadow-none"
        aria-label="Search books"
      />
    </InputGroup>
  );
};

export default SearchBar;
