import { Timestamp } from "firebase/firestore"

export type Post = {
  id: string
  title: string
  content: string
  createdAt: Timestamp
}


export type Comment = {
  id: string;
  content: string;
  author: string;
  createdAt: Timestamp;
};