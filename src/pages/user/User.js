import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import * as functions from '../../redux/functions';
import { Spinner, Error } from '../../components';

const User = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const params = useParams();
  const viewedUser = useSelector((state) => { return state.viewedUser; });

  useEffect(() => {
    const getUserInfo = async () => {
      setIsLoading(true);
      setError(null);

      try {
        await functions.user.getUserInfoById(params.id);
      } catch (err) {
        setError(err);
      }

      setIsLoading(false);
    };

    getUserInfo();
  }, [params.id]);

  if(isLoading){
    return(
        <Spinner></Spinner>
    )
  }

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
      {viewedUser.profileData && (
        <div className='container'>
          <div className='row'>
            <div className='col-12'>
              <h2>{viewedUser.profileData.name}</h2>
              <p>{viewedUser.profileData.email}</p>
              <p>{`Uid: ${viewedUser.profileData.uid}`}</p>
            </div>
          </div>
        </div>
      )}
      </>
  );
};

export default User;