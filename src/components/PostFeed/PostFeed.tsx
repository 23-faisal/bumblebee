import React from "react";
import PostInput from "./PostInput";

const PostFeed = () => {
  return (
    <div className="flex-1 max-w-2xl   p-3">
      <div className="py-4 px-3 text-lg sm:text-xl sticky top-0 z-50 bg-white bg-opacity-80 backdrop-blur-sm">
        Home
      </div>
      <PostInput />
    </div>
  );
};

export default PostFeed;
