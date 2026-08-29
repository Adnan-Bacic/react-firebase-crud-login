import store from '../configureStore';
import * as actions from '../actions';
import * as errors from './error';
import { auth, firestore } from '../../firebase/config';

export const setUserData = (userData) => {
  store.dispatch(actions.user.setUserData(userData));
};

export const registerUser = async (email, password, name) => {
  try {
    await auth().createUserWithEmailAndPassword(email, password);

    // firestore, set specific id equal to current user
    await firestore().collection('users').doc(auth().currentUser.uid).set({
      email: email,
      name: name,
    });

    return true;
  } catch (err) {
    errors.setError(err);
    return err;
  }
};

export const loginuser = async (email, password) => {
  try {
    await auth().signInWithEmailAndPassword(email, password);
    store.dispatch(actions.user.loginUser());
    return true;
  } catch (err) {
    errors.setError(err);
    return err;
  }
};

export const signOutUser = async () => {
  try {
    await auth().signOut();
    store.dispatch(actions.user.signOutUser());
    return true;
  } catch (err) {
    errors.setError(err);
    return err;
  }
};

const getUserProfileById = async (userId) => {
  try {
    if (!userId) {
      throw new Error('Invalid query');
    }

    const doc = await firestore().collection('users').doc(userId).get();

    if (!doc.exists) {
      throw new Error('No user info');
    }

    return doc.data();
  } catch (err) {
    errors.setError(err);
    return err;
  }
};

export const getProfileData = async () => {
  try {
    const userId = auth()?.currentUser?.uid;
    const profileData = await getUserProfileById(userId);

    store.dispatch(actions.user.getProfileData(profileData));
    return true;
  } catch (err) {
    errors.setError(err);
    return err;
  }
};

export const getUserInfoById = async (userId) => {
  try {
    const profileData = await getUserProfileById(userId);
    const data = {
      ...profileData,
      uid: userId,
    };

    store.dispatch(actions.user.getViewedUserProfileData(data));
    return true;
  } catch (err) {
    errors.setError(err);
    return err;
  }
};
