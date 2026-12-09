import digitalSafetyPosts from "./digital-safety.json";
import indianNewsPosts from "./indian-news.json";
import luxuryPosts from "./luxury.json";
import technicalPosts from "./technical.json";

const blogData = {
  posts: [
    ...digitalSafetyPosts,
    ...indianNewsPosts,
    ...luxuryPosts,
    ...technicalPosts,
  ],
};

export default blogData;
