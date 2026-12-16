export type User = {
  id: string;
  name: string;
  avatar: string;
};

export type Comment = {
  id: string;
  userId: string;
  text: string;
  createdAt: number;
};

export type Post = {
  id: string;
  userId: string;
  imageSrc: string;
  caption: string;
  likedBy: string[]; // user ids, so one like per user
  comments: Comment[];
  createdAt: number;
};