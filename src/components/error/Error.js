import React from 'react';
import PropTypes from 'prop-types';

const Error = ({ error, onClose }) => {
  if (!error) {
    return null;
  }

  // firebase errors have a .code property. errors we throw ourselves don't, so fall back to a generic one
  const code = error.code || 'An error occurred';

  return (
    <div className="alert alert-danger alert-dismissible fade show">
      {onClose && (
        <button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
      )}
      <h2>{error.name}</h2>
      <p>{`${code}: ${error.message}`}</p>
    </div>
  );
};

Error.propTypes = {
  error: PropTypes.shape({
    name: PropTypes.string,
    code: PropTypes.string,
    message: PropTypes.string,
  }),
  onClose: PropTypes.func,
};

Error.defaultProps = {
  error: null,
  onClose: null,
};

export default Error;
