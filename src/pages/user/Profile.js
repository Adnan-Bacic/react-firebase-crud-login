import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import * as functions from '../../redux/functions';
import { Spinner, LineContainer, Error } from '../../components';

const Profile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const user = useSelector((state) => { return state.user; });

  useEffect(() => {
    const getCurrentUser = async () => {
      if (user.userData === null) {
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        await functions.user.getProfileData();
      } catch (err) {
        setError(err);
      }

      setIsLoading(false);
    };

    getCurrentUser();
  }, [user.userData]);

  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1>Profile</h1>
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
      {(user.profileData && user.userData) && (
        <div className="container">
          <div className="row">
            <div className="col-12">
              <p>
                {`Name: ${user.profileData.name}`}
              </p>
              <p>
                {`Email: ${user.profileData.email}`}
              </p>
              <p>{`Uid: ${user.userData.uid}`}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Profile;
