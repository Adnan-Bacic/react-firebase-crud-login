import store from '../configureStore';
import * as actions from '../actions';
import { auth, firestore } from '../../firebase/config';

export const getAllItems = async () => {
  const ref = firestore().collection('items');
  
  const arr = [];

  const data = await ref.get();

  if (data.empty) {
    throw new Error('No data to show');
  }

  data.forEach((doc) => {
    const result = doc.data();
    result.id = doc.id;
    arr.push(result);
  });

  store.dispatch(actions.items.getAllItems(arr));
};

export const getSingleItem = async (id) => {
  const ref = firestore().collection('items').doc(id);

  const doc = await ref.get();

  if (!doc.exists) {
    throw new Error('No item with this id');
  }

  store.dispatch(actions.items.getSingleItem(doc.data()));
  return doc.data();
};

export const addItem = async (title, subtitle, body, createdBy, uid) => {
  const ref = firestore().collection('items');

  const item = {
    title: title,
    subtitle: subtitle,
    body: body,
    createdBy: createdBy,
    uid: uid,
  };
  
  const createdItem = await ref.add(item);

  const itemWithCreatedItemId = {
    ...item,
    id: createdItem.id,
  };

  store.dispatch(actions.items.addItem(itemWithCreatedItemId));
};

export const deleteItem = async (id, createdBy) => {
  if (auth()?.currentUser?.email !== createdBy) {
    throw new Error('You cannot delete other peoples posts');
  }
  
  const ref = firestore().collection('items');
    
  await ref.doc(id).delete();

  store.dispatch(actions.items.deleteItem(id));
};

export const editItem = async (id, title, subtitle, body, createdBy) => {
  if (auth()?.currentUser?.email !== createdBy) {
    throw new Error('You cannot edit other peoples posts');
  }

  const ref = firestore().collection('items').doc(id);

  const item = {
    title: title,
    subtitle: subtitle,
    body: body,
  };
  
  await ref.update(item);

  store.dispatch(actions.items.editItem(item));
};
