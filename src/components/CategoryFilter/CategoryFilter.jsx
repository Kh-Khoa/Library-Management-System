import { Form } from 'react-bootstrap';

/**
 * List of book categories for the filter dropdown.
 * "All" shows every book regardless of category.
 */
const CATEGORIES = [
  'All',
  'Programming',
  'Database',
  'AI',
  'Networking',
  'Science',
  'Business',
  'History',
  'Fiction',
  'Education',
  'Technology',
  'Self-help',
  'Other',
];

/**
 * CategoryFilter Component
 * Dropdown select for filtering books by category.
 *
 * @param {Object} props
 * @param {string} props.selectedCategory - Currently selected category
 * @param {Function} props.onCategoryChange - Callback receiving the new category
 */
const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  return (
    <Form.Select
      value={selectedCategory}
      onChange={(e) => onCategoryChange(e.target.value)}
      aria-label="Filter by category"
    >
      {CATEGORIES.map((category) => (
        <option key={category} value={category}>
          {category === 'All' ? '📂 All Categories' : category}
        </option>
      ))}
    </Form.Select>
  );
};

export default CategoryFilter;
