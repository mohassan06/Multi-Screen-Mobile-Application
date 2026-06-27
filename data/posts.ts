export type Post = {
  id: number;
  username: string;
  location: string;
  image: any;
  likes: number;
  caption: string;
  comments: string[];
  time: string;
  isMyPost: boolean;
};

export const posts: Post[] = [
  {
    id: 1,
    username: "ootd_everyday",
    location: "Calgary",
    image: require("../assets/images/Main-post.jpg"),
    likes: 8,
    caption: "Fresh outfit photo for today.",
    comments: ["Nice photo", "Looks clean"],
    time: "1 day ago",
    isMyPost: true,
  },
  {
    id: 2,
    username: "street_style",
    location: "Downtown",
    image: require("../assets/images/second-post.jpg"),
    likes: 14,
    caption: "Enjoy the ride 💪🔥",
    comments: ["Cool shot", "I like this one"],
    time: "3 hours ago",
    isMyPost: false,
  },
];
