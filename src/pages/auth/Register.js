import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import * as functions from '../../redux/functions';
import { Error } from '../../components';

const Register = () => {
  const [userInfo, setUserInfo] = useState(null);
  const [error, setError] = useState(null);

  const history = useHistory();

  const onChangeHandler = (e) => {
    const { target } = e;
    const { value } = target;
    const { name } = target;

    setUserInfo({
      ...userInfo,
      [name]: value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await functions.user.registerUser(userInfo.email, userInfo.password, userInfo.name);
      history.push('/');
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
          <Error
            error={error}
            onClose={() => {
              setError(null);
            }}
          />
          <h1>Register</h1>
          <form onSubmit={submitHandler}>
            <div className="mb-3">
              <label className="form-label" htmlFor="name">Name</label>
              <input type="text" name="name" onChange={onChangeHandler} className="form-control" id="name" />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="email">E-mail</label>
              <input type="email" name="email" onChange={onChangeHandler} className="form-control" id="email" />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="password">Password</label>
              <input type="password" name="password" onChange={onChangeHandler} className="form-control" id="password" />
            </div>
            <button type="submit" className="btn btn-primary w-100">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
