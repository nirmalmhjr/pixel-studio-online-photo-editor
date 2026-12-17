export interface User {
  avatar: string;
  id: string;
  name: string;
}

export interface Comment {
  createdAt: number;
  id: string;
  text: string;
  userId: string;
}

export interface Post {
  caption: string;
  comments: Comment[];
  createdAt: number;
  id: string;
  imageSrc: string;
  likedBy: string[]; // user ids, so one like per user
  userId: string;
}
