import { Spinner } from 'react-bootstrap';

/**
 * Loading Component
 * Displays a centered Bootstrap spinner with an optional message.
 *
 * @param {Object} props
 * @param {string} [props.message='Loading...'] - Text displayed below the spinner
 * @param {string} [props.variant='primary'] - Bootstrap color variant
 */
const Loading = ({ message = 'Loading...', variant = 'primary' }) => {
  return (
    <div className="text-center py-5 my-5">
      <Spinner
        animation="border"
        variant={variant}
        role="status"
        style={{ width: '3rem', height: '3rem' }}
      />
      <p className="mt-3 text-muted fw-semibold">{message}</p>
    </div>
  );
};

export default Loading;
