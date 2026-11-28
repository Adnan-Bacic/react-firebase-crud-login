import React, { useState } from 'react';
import PropTypes from 'prop-types';
import * as functions from '../../redux/functions';
import { Error } from '../../components';

const DeleteItem = ({ id, createdBy }) => {
  const [error, setError] = useState(null);

  const deleteHandler = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      await functions.items.deleteItem(id, createdBy);
    } catch (err) {
      setError(err);
    }
  };

  return (
    <>
      <Error
        error={error}
        onClose={() => {
          setError(null);
        }}
      />
      <form onSubmit={deleteHandler}>
        <button type="submit" className="btn btn-danger w-100">Delete</button>
      </form>
    </>
  );
};

DeleteItem.propTypes = {
  id: PropTypes.string.isRequired,
  createdBy: PropTypes.string.isRequired,
};

export default DeleteItem;
