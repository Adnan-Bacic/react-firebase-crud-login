import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import * as functions from '../../redux/functions';
import { Spinner, LineContainer, Error } from '../../components';

const EditItem = () => {
  const [specificItem, setSpecificItem] = useState({
    title: '',
    subtitle: '',
    body: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const items = useSelector((state) => { return state.items; });
  const user = useSelector((state) => { return state.user; });

  const params = useParams();

  useEffect(() => {
    const getOneItem = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await functions.items.getSingleItem(params.id);
        setSpecificItem(res);
      } catch (err) {
        setError(err);
      }

      setIsLoading(false);
    };

    getOneItem();
  }, [params.id]);

  const onChangeHandler = (e) => {
    setSpecificItem({
      ...specificItem,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      await functions.items.editItem(params.id, specificItem.title, specificItem.subtitle, specificItem.body, user.userData.email);
    } catch (err) {
      setError(err);
    }
  };

  return (
    <>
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
      {isLoading && (
        <Spinner />
      )}
      {items.singleItem && (
        <div className="container">
          <div className="row">
            <div className="col-12 mx-auto">
              <div className="bg-body-tertiary mt-3 p-5 rounded-3">
                <h1 className="display-4">{items.singleItem?.title}</h1>
                <p className="lead">{items.singleItem?.subtitle}</p>
                <hr />
                <p>{items.singleItem?.body}</p>
                <hr />
                <p>
                  {`Made by: ${items.singleItem?.createdBy}`}
                </p>
                <p className="lead">
                  <Link to="/">Go back to frontpage</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      <LineContainer />
          
      {isLoading && (
        <Spinner />
      )}
      {user?.userData?.email === items.singleItem?.createdBy && (
        <div className="container">
          <div className="row">
            <div className="col-12 mx-auto">
              <h1>Edit item</h1>
              <form onSubmit={submitHandler}>
                <div className="mb-3">
                  <label className="form-label" htmlFor="title">Title</label>
                  <input type="text" name="title" value={specificItem?.title} onChange={onChangeHandler} className="form-control" id="title" />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="subtitle">Subtitle</label>
                  <input type="text" name="subtitle" value={specificItem?.subtitle} onChange={onChangeHandler} className="form-control" id="subtitle" />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="body">Body</label>
                  <input type="text" name="body" value={specificItem?.body} onChange={onChangeHandler} className="form-control" id="body" />
                </div>
                <button type="submit" className="btn btn-primary w-100">Submit</button>
                <p className="lead">
                  <Link to="/">Go back to frontpage</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EditItem;
