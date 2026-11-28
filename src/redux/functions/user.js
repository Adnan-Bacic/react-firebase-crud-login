import store from '../configureStore';
import * as actions from '../actions';
import { auth, firestore } from '../../firebase/config';

export const setUserData = (userData) => {
  store.dispatch(actions.user.setUserData(userData));
};

export const registerUser = async (email, password, name) => {
  await auth().createUserWithEmailAndPassword(email, password);

  // firestore, set specific id equal to current user
  await firestore().collection('users').doc(auth().currentUser.uid).set({
    email: email,
    name: name,
  });
};

export const loginuser = async (email, password) => {
  await auth().signInWithEmailAndPassword(email, password);
  store.dispatch(actions.user.loginUser());
};

export const signOutUser = async () => {
  await auth().signOut();
  store.dispatch(actions.user.signOutUser());
};

const getUserProfileById = async (userId) => {
  if (!userId) {
    throw new Error('Invalid query');
  }

  const doc = await firestore().collection('users').doc(userId).get();

  if (!doc.exists) {
    throw new Error('No user info');
  }

  return doc.data();
};

export const getProfileData = async () => {
  const userId = auth()?.currentUser?.uid;
  const profileData = await getUserProfileById(userId);

  store.dispatch(actions.user.getProfileData(profileData));
};

export const getUserInfoById = async (userId) => {
  const profileData = await getUserProfileById(userId);
  const data = {
    ...profileData,
    uid: userId,
  };

  store.dispatch(actions.user.getViewedUserProfileData(data));
};
