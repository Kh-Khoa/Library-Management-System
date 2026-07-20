import { Alert, Button } from 'react-bootstrap';

/**
 * ErrorMessage Component
 * Displays an error alert with an optional retry button.
 *
 * @param {Object} props
 * @param {string} props.message - The error message to display
 * @param {Function} [props.onRetry] - Callback when user clicks "Try Again"
 */
const ErrorMessage = ({ message, onRetry }) => {
  return (
    <Alert variant="danger" className="shadow-sm my-4 text-center">
      <Alert.Heading className="fs-5">
        ⚠️ Something Went Wrong
      </Alert.Heading>
      <p className="mb-3">{message}</p>
      {onRetry && (
        <Button
          variant="outline-danger"
          onClick={onRetry}
          className="rounded-pill px-4 fw-semibold"
        >
          🔄 Try Again
        </Button>
      )}
    </Alert>
  );
};

export default ErrorMessage;
