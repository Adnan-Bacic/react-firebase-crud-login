import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import * as functions from '../../redux/functions';
import { Spinner, Error } from '../../components';

const AddItem = () => {
  const [values, setValues] = useState({
    title: '',
    subtitle: '',
    body: '',
  });

  const [error, setError] = useState(null);

  const user = useSelector((state) => { return state.user; });

  const onChangeHandler = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      await functions.items.addItem(values.title, values.subtitle, values.body, user.userData.email, user.userData.uid);
    } catch (err) {
      setError(err);
    }
  };

  return (
    <>
      {!user.userData && (
        <Spinner />
      )}
      {error && (
        <div className="container">
          <div className="row">
            <div className="col-12">
              <Error
                error={error}
                onClose={() => {
                  setError(null);
                }}
              />
            </div>
          </div>
        </div>
      )}
      {user?.userData && (
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h2>Add item</h2>
              <form onSubmit={submitHandler}>
                <div className="mb-3">
                  <label className="form-label" htmlFor="title">Title</label>
                  <input type="text" name="title" value={values?.title} onChange={onChangeHandler} className="form-control" id="title" />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="subtitle">Subtitle</label>
                  <input type="text" name="subtitle" value={values?.subtitle} onChange={onChangeHandler} className="form-control" id="subtitle" />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="body">Body</label>
                  <input type="text" name="body" value={values?.body} onChange={onChangeHandler} className="form-control" id="body" />
                </div>
                <button type="submit" className="btn btn-primary btn-lg w-100">Submit</button>
              </form>
            
            </div>
          </div>
        </div>
      )}
      {!user?.userData && (
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h2>You must be logged in to create items</h2>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddItem;
