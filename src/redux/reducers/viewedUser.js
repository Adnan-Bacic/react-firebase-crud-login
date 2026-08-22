import * as types from '../types';

const defaultState = {
  profileData: null,
};

export const viewedUserReducer = (state = defaultState, action) => {
  switch (action.type) {
  case types.GET_VIEWED_USER_PROFILE_DATA:
    return {
      ...state,
      profileData: action.payloadProfileData,
    };

  default:
    return {
      ...state,
    };
  }
};
