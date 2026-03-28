import {
  getDocs,
  query,
  orderBy,
  doc,
  getDoc,
  collection,
} from 'firebase/firestore';
import { db } from './firebase';
import { Post, Comment } from '../types/post';

export const postFetch = async () => {
  const postsCol = collection(db, 'posts');

  const q = query(postsCol, orderBy('createdAt', 'desc'));
  const snaphot = await getDocs(q);

  return snaphot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Post[];
};

export const singlePostFetch = async (id: string) => {
  const docRef = doc(db, 'posts', id);
  const snaphot = await getDoc(docRef);

  if (!snaphot.exists()) {
    return null;
  }

  return {
    id: snaphot.id,
    ...snaphot.data(),
  } as Post;
};


export const commentsFetch = async (postId: string) => {
  const commentsCol = collection(db, 'posts', postId, 'comments');
  const q = query(commentsCol, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  })) as Comment[];
};