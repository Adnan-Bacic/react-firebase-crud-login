import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import * as functions from '../../redux/functions';
import UsersItem from './UsersItem';
import { Spinner, LineContainer, Error } from '../../components';

const Users = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const users = useSelector((state) => { return state.users; });

  useEffect(() => {
    const getFirebaseData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        await functions.users.getAllUsers();
      } catch (err) {
        setError(err);
      }

      setIsLoading(false);
    };

    getFirebaseData();
  }, []);

  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1>Users</h1>
          </div>
        </div>
      </div>
      <LineContainer />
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
      {users.usersList && (
        <div className="container">
          <div className="row">
            {users.usersList.map((item) => {
              return (
                <UsersItem
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  email={item.email}
                />
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default Users;
