import store from '../configureStore';
import * as actions from '../actions';
import { firestore } from '../../firebase/config';

export const getAllItemsByUser = async (email) => {
  const ref = firestore().collection('items').where('createdBy', '==', email);

  const data = await ref.get();

  const arr = [];

  if (data.empty) {
    throw new Error('No items for this user');
  }

  data.forEach((doc) => {
    const result = doc.data();
    result.id = doc.id;
    arr.push(result);
  });

  store.dispatch(actions.users.getAllItemsByUser(arr));
};

export const getAllItemsByUserUid = async (uid) => {
  const ref = firestore().collection('items').where('uid', '==', uid);

  const data = await ref.get();

  const arr = [];

  if (data.empty) {
    throw new Error('No items for this user');
  }

  data.forEach((doc) => {
    const result = doc.data();
    result.id = doc.id;
    arr.push(result);
  });

  store.dispatch(actions.users.getAllItemsByUserUid(arr));
};

export const getAllUsers = async () => {
  const ref = firestore().collection('users');

  const arr = [];

  const data = await ref.get();

  if (data.empty) {
    throw new Error('No users');
  }

  data.forEach((doc) => {
    const result = doc.data();
    result.id = doc.id;
    arr.push(result);
  });
  
  store.dispatch(actions.users.getAllUsers(arr));
};
