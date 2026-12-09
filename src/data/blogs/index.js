const digitalSafetyPosts = require("./digital-safety.json");
const technicalPosts = require("./technical.json");
const indianNewsPosts = require("./indian-news.json");
const luxuryPosts = require("./luxury.json");

module.exports = {
  posts: [...digitalSafetyPosts, ...technicalPosts, ...indianNewsPosts, ...luxuryPosts],
};
